#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { syncEngine } = require('./sync-engine');

const ROOT_DIR = path.resolve(__dirname, '..');
const EPISODE = process.argv[2] || 'episode23';
const EPISODE_DIR = path.join(ROOT_DIR, 'episodes', EPISODE);
const HAS_EPISODE_DIR = fs.existsSync(EPISODE_DIR);

const TRANSCRIPT_PATH = HAS_EPISODE_DIR
  ? path.join(EPISODE_DIR, 'transcript.json')
  : path.join(ROOT_DIR, 'data', 'transcript.json');
const TIMELINE_PATH = HAS_EPISODE_DIR
  ? path.join(EPISODE_DIR, 'timeline.json')
  : path.join(ROOT_DIR, 'data', 'timeline.json');
const TIMELINE_JS_PATH = HAS_EPISODE_DIR
  ? path.join(EPISODE_DIR, 'timeline-data.js')
  : path.join(ROOT_DIR, 'src', 'timeline-data.js');
const INDEX_HTML_PATH = HAS_EPISODE_DIR ? path.join(EPISODE_DIR, 'index.html') : null;

const FPS = 30;
const WIDTH = 1080;
const HEIGHT = 1920;

// Pemetaan huruf vokal Bahasa Indonesia ke viseme mulut Rive (1-5)
// 0 = tertutup / diam
// 1 = A (terbuka lebar)
// 2 = I (menyeringai / sempit)
// 3 = U (membulat kecil)
// 4 = E (setengah terbuka)
// 5 = O (membulat lebar)
const VOWEL_TO_VISEME = {
  a: 1,
  i: 2,
  u: 3,
  e: 4,
  o: 5,
};

const VALID_CAMERAS = new Set(['wide', 'medium', 'closeup']);
const VALID_CHARACTERS = new Set([
  'raka',
  'bu-sari',
  'dimas',
  'pak-darto',
  'mbah-ijah',
  'gembul',
  'ayah-raka',
  'bima',
  'ilham',
  'ibu-ilham',
  'pak-harjo',
  'pak-agus',
  'ayah-dimas',
]);

function roundTime(seconds) {
  return Math.round(seconds * 1000) / 1000;
}

/**
 * Ekstrak urutan nilai viseme (1-5) dari satu kata berdasarkan huruf vokal.
 */
function extractWordVisemes(rawWord) {
  const cleaned = rawWord.toLowerCase().replace(/[^a-z]/g, '');
  if (!cleaned) {
    return [];
  }

  const visemes = [];
  for (const ch of cleaned) {
    const mapped = VOWEL_TO_VISEME[ch];
    if (mapped !== undefined) {
      // Hindari duplikat berturut-turut yang identik agar gerakan bibir lebih natural
      if (visemes[visemes.length - 1] !== mapped) {
        visemes.push(mapped);
      }
    }
  }

  // Fallback jika kata tidak mengandung huruf vokal standar (mis. singkatan)
  if (visemes.length === 0) {
    visemes.push(4);
  }

  return visemes;
}

/**
 * Hasilkan keyframe viseme dari sebuah segmen transkrip.
 */
function generateSegmentVisemes(segment) {
  const { start, end, text } = segment;
  const duration = Math.max(0, end - start);
  const words = text
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (words.length === 0 || duration <= 0) {
    return [];
  }

  // Bobot durasi tiap kata berdasarkan panjang karakter + jeda tanda baca
  const wordSpecs = words.map((word) => {
    const visemes = extractWordVisemes(word);
    const hasLongPause = /[.!?…]$/.test(word) || word.includes('...');
    const hasShortPause = /[,;:]$/.test(word);
    const weight = Math.max(2, word.replace(/[^a-zA-Z]/g, '').length) + (hasLongPause ? 2 : hasShortPause ? 1 : 0);
    return { word, visemes, weight, hasLongPause, hasShortPause };
  });

  const totalWeight = wordSpecs.reduce((sum, item) => sum + item.weight, 0);
  const keyframes = [];
  let cursor = start;

  for (let i = 0; i < wordSpecs.length; i += 1) {
    const spec = wordSpecs[i];
    const slotDuration = (spec.weight / totalWeight) * duration;
    const isLastWord = i === wordSpecs.length - 1;

    // Sisipkan jeda singkat (mulut menutup) untuk tanda baca atau antar-kata
    const pauseRatio = spec.hasLongPause ? 0.28 : spec.hasShortPause ? 0.18 : isLastWord ? 0.05 : 0.1;
    const speakDuration = Math.max(0.04, slotDuration * (1 - pauseRatio));
    const stepDuration = speakDuration / spec.visemes.length;

    for (let v = 0; v < spec.visemes.length; v += 1) {
      keyframes.push({
        time: roundTime(cursor + v * stepDuration),
        mouth: spec.visemes[v],
        word: spec.word,
      });
    }

    // Tutup mulut sejenak jika ada tanda baca di tengah kalimat
    if ((spec.hasLongPause || spec.hasShortPause) && !isLastWord) {
      keyframes.push({
        time: roundTime(cursor + speakDuration),
        mouth: 0,
        word: '',
      });
    }

    cursor += slotDuration;
  }

  // Pastikan mulut kembali ke 0 tepat saat segmen berakhir (jeda antar-kalimat)
  keyframes.push({
    time: roundTime(end),
    mouth: 0,
    word: '',
  });

  return keyframes;
}

function validateTranscript(raw) {
  if (!Array.isArray(raw) || raw.length === 0) {
    throw new Error('data/transcript.json harus berisi array segmen yang tidak kosong.');
  }

  return raw.map((seg, idx) => {
    if (typeof seg.start !== 'number' || typeof seg.end !== 'number' || seg.end <= seg.start) {
      throw new Error(`Segmen #${idx} memiliki start/end tidak valid.`);
    }
    if (typeof seg.text !== 'string' || seg.text.trim().length === 0) {
      throw new Error(`Segmen #${idx} memiliki text kosong.`);
    }

    const emotion = Number.isInteger(seg.emotion) ? Math.max(0, Math.min(3, seg.emotion)) : 0;
    const camera = VALID_CAMERAS.has(seg.camera) ? seg.camera : 'wide';
    const character = VALID_CHARACTERS.has(seg.character) ? seg.character : 'raka';

    const actors = Array.isArray(seg.actors)
      ? seg.actors
          .filter((a) => a && VALID_CHARACTERS.has(a.id))
          .map((a) => ({
            id: a.id,
            x: typeof a.x === 'number' ? a.x : 540,
            y: typeof a.y === 'number' ? a.y : 880,
            scale: typeof a.scale === 'number' ? a.scale : 1.35,
            walk: Boolean(a.walk),
            walkSpeed: typeof a.walkSpeed === 'number' ? a.walkSpeed : 6.2,
            flipX: Boolean(a.flipX),
            phaseOffset: typeof a.phaseOffset === 'number' ? a.phaseOffset : 0,
            emotion: Number.isInteger(a.emotion) ? Math.max(0, Math.min(3, a.emotion)) : undefined,
          }))
      : null;

    return {
      id: idx,
      beat: typeof seg.beat === 'number' ? seg.beat : idx + 1,
      section: typeof seg.section === 'string' ? seg.section : '',
      start: roundTime(seg.start),
      end: roundTime(seg.end),
      text: seg.text.trim(),
      character,
      actors,
      emotion,
      camera,
      scene: typeof seg.scene === 'string' ? seg.scene : null,
      overlay: seg.overlay && typeof seg.overlay === 'object' ? seg.overlay : null,
      action: typeof seg.action === 'string' ? seg.action : null,
    };
  });
}

function buildTimeline() {
  if (!fs.existsSync(TRANSCRIPT_PATH)) {
    throw new Error(`File transkrip tidak ditemukan: ${TRANSCRIPT_PATH}`);
  }

  const rawTranscript = JSON.parse(fs.readFileSync(TRANSCRIPT_PATH, 'utf8'));
  const segments = validateTranscript(rawTranscript).sort((a, b) => a.start - b.start);

  const maxEnd = segments.reduce((max, seg) => Math.max(max, seg.end), 0);
  const totalDuration = roundTime(Math.max(8, Math.ceil(maxEnd * 10) / 10));

  const visemes = [{ time: 0, mouth: 0, word: '' }];

  for (const segment of segments) {
    const segVisemes = generateSegmentVisemes(segment);
    visemes.push(...segVisemes);
  }

  // Pastikan keyframe akhir menutup mulut di akhir durasi
  const lastViseme = visemes[visemes.length - 1];
  if (!lastViseme || lastViseme.time < totalDuration || lastViseme.mouth !== 0) {
    visemes.push({ time: totalDuration, mouth: 0, word: '' });
  }

  // Deduplikasi keyframe pada timestamp yang sama (ambil nilai terbaru)
  const dedupedVisemes = [];
  for (const kf of visemes) {
    const prev = dedupedVisemes[dedupedVisemes.length - 1];
    if (prev && prev.time === kf.time) {
      dedupedVisemes[dedupedVisemes.length - 1] = kf;
    } else {
      dedupedVisemes.push(kf);
    }
  }

  const timeline = {
    meta: {
      width: WIDTH,
      height: HEIGHT,
      fps: FPS,
      duration: totalDuration,
      generatedAt: new Date().toISOString(),
    },
    segments,
    visemes: dedupedVisemes,
  };

  fs.mkdirSync(path.dirname(TIMELINE_PATH), { recursive: true });
  fs.writeFileSync(TIMELINE_PATH, `${JSON.stringify(timeline, null, 2)}\n`, 'utf8');

  // Tulis juga ke timeline-data.js agar bisa dimuat sinkron oleh HyperFrames & file://
  fs.mkdirSync(path.dirname(TIMELINE_JS_PATH), { recursive: true });
  const jsBanner = '// Auto-generated by scripts/generate-timeline.js — jangan edit manual\n';
  fs.writeFileSync(TIMELINE_JS_PATH, `${jsBanner}window.__TIMELINE_DATA__ = ${JSON.stringify(timeline, null, 2)};\n`, 'utf8');

  if (HAS_EPISODE_DIR) {
    syncEngine(EPISODE);
    if (INDEX_HTML_PATH && fs.existsSync(INDEX_HTML_PATH)) {
      const html = fs.readFileSync(INDEX_HTML_PATH, 'utf8');
      const updated = html.replace(/data-duration="[^"]*"/g, `data-duration="${totalDuration}"`);
      if (updated !== html) {
        fs.writeFileSync(INDEX_HTML_PATH, updated, 'utf8');
      }
    }
  }

  console.log(
    `[generate-timeline] (${HAS_EPISODE_DIR ? EPISODE : 'legacy'}) Berhasil membuat ` +
      `${path.relative(ROOT_DIR, TIMELINE_PATH)} & ${path.relative(ROOT_DIR, TIMELINE_JS_PATH)} ` +
      `(${segments.length} segmen, ${dedupedVisemes.length} keyframe viseme, durasi ${totalDuration}s @ ${FPS}fps).`
  );
}

try {
  buildTimeline();
} catch (error) {
  console.error('[generate-timeline] Gagal:', error.message);
  process.exit(1);
}
