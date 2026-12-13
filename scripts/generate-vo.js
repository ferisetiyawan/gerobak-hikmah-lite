#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const ROOT_DIR = path.resolve(__dirname, '..');
const MODEL = process.env.GEMINI_TTS_MODEL || 'gemini-2.5-flash-preview-tts';
const VOICE_NAME = process.env.GEMINI_TTS_VOICE || 'Gacrux';

// Arahan ekspresi per bagian/beat agar intonasi natural & dramatis (bahasa Indonesia)
const SECTION_DIRECTIONS = {
  HOOK: 'Bacakan dengan nada mendesak, tempo cepat, sedikit kaget, dan langsung menarik perhatian:',
  'OPEN LOOP': 'Bacakan dengan nada penasaran dan sedikit merinding, tempo cepat:',
  ESKALASI: 'Bacakan dengan nada panik, cemas, dan tegang seperti sedang berbisik mengendap:',
  'RE-HOOK': 'Bacakan dengan nada tegang dan berhati-hati, tempo cepat lalu berhenti tegas di akhir:',
  REVEAL: 'Bacakan dengan nada terkejut lalu berubah iba dan prihatin:',
  EMOSI: 'Bacakan dengan nada sedih, lembut, dan menyentuh hati:',
  'TWIST HATI': 'Bacakan dengan nada hangat, tulus, dan penuh haru:',
  PAYOFF: 'Bacakan dengan nada terharu, lega, dan sedikit bergetar seperti menahan tangis bahagia:',
  LOOP: 'Bacakan dengan nada hangat tersenyum, ringan, dan menggantung cepat di akhir tanpa jeda:',
};

// Arahan spesifik per beat jika ingin lebih presisi (override section)
const BEAT_DIRECTIONS = {
  1: 'Bacakan dengan nada kaget, mendesak, tempo cepat, dan tekankan kata TOLONG:',
  3: 'Bacakan narasi singkat lalu ucapkan dialog dengan nada panik dan ketakutan:',
  4: 'Bacakan dengan suara setengah berbisik yang tegang dan mengendap-endap:',
  6: 'Bacakan dengan nada cemas dan merinding:',
  7: 'Bacakan dengan nada tegang, melambat sedikit di akhir seolah senter baru saja menyorot sesuatu:',
  8: 'Bacakan dengan nada terkejut pelan lalu langsung iba dan prihatin:',
  11: 'Bacakan dengan nada haru, lega, dan hangat saat mengucapkan permintaan maaf:',
  12: 'Bacakan dengan nada hangat, ringan, tempo cepat dan menggantung di akhir:',
};

function pcmToWavBuffer(pcmBuffer, sampleRate) {
  const dataSize = pcmBuffer.length;
  const header = Buffer.alloc(44);
  header.write('RIFF', 0);
  header.writeUInt32LE(36 + dataSize, 4);
  header.write('WAVE', 8);
  header.write('fmt ', 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(1, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(sampleRate * 2, 28);
  header.writeUInt16LE(2, 32);
  header.writeUInt16LE(16, 34);
  header.write('data', 36);
  header.writeUInt32LE(dataSize, 40);
  return Buffer.concat([header, pcmBuffer]);
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function synthesizeSegment(apiKey, seg) {
  const beatNum = seg.beat || (seg.id + 1);
  const direction =
    seg.voDirection ||
    BEAT_DIRECTIONS[beatNum] ||
    SECTION_DIRECTIONS[seg.section] ||
    'Bacakan dengan ekspresif, jelas, dan tempo cerita pendek Indonesia:';

  const promptText = `${direction} "${seg.text}"`;
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${encodeURIComponent(apiKey)}`;

  for (let attempt = 1; attempt <= 5; attempt += 1) {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: promptText }] }],
        generationConfig: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: {
                voiceName: VOICE_NAME,
              },
            },
          },
        },
      }),
    });

    if (res.status === 429 && attempt < 5) {
      const errText = await res.text();
      const match = errText.match(/retry in (\d+(?:\.\d+)?)s/i);
      const waitSec = match ? Math.ceil(parseFloat(match[1])) + 2 : 52;
      console.log(`    [rate-limit] Menunggu ${waitSec}s sebelum lanjut Beat ${beatNum} (percobaan ${attempt}/5)...`);
      await sleep(waitSec * 1000);
      continue;
    }

    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`Gemini TTS HTTP ${res.status}: ${errText}`);
    }

    const data = await res.json();
    const part = data.candidates?.[0]?.content?.parts?.[0];
    const inline = part?.inlineData;
    if (!inline || !inline.data) {
      throw new Error(`Response tidak berisi audio inlineData untuk beat ${beatNum}`);
    }

    const rateMatch = String(inline.mimeType || '').match(/rate=(\d+)/);
    const sampleRate = rateMatch ? Number(rateMatch[1]) : 24000;
    const pcmBuf = Buffer.from(inline.data, 'base64');
    return pcmToWavBuffer(pcmBuf, sampleRate);
  }

  throw new Error(`Melebihi batas percobaan rate-limit untuk Beat ${beatNum}`);
}

function getAudioDuration(filePath) {
  const out = execFileSync(
    'ffprobe',
    ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=noprint_wrappers=1:nokey=1', filePath],
    { encoding: 'utf8' }
  );
  return parseFloat(out.trim()) || 0;
}

function buildAtempoChain(ratio) {
  const filters = [];
  let r = ratio;
  while (r > 2.0) {
    filters.push('atempo=2.0');
    r /= 2.0;
  }
  while (r < 0.5) {
    filters.push('atempo=0.5');
    r /= 0.5;
  }
  filters.push(`atempo=${r.toFixed(4)}`);
  return filters.join(',');
}

async function generateVoiceover(episodeName) {
  const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY tidak ditemukan di environment.');
  }

  const ep = episodeName || 'episode23';
  const epDir = path.join(ROOT_DIR, 'episodes', ep);
  const transcriptPath = path.join(epDir, 'transcript.json');
  const timelinePath = path.join(epDir, 'timeline.json');

  if (!fs.existsSync(transcriptPath)) {
    throw new Error(`File tidak ditemukan: ${transcriptPath}`);
  }

  const segments = JSON.parse(fs.readFileSync(transcriptPath, 'utf8'));
  let totalDuration = 38;
  if (fs.existsSync(timelinePath)) {
    const tl = JSON.parse(fs.readFileSync(timelinePath, 'utf8'));
    if (tl.meta && typeof tl.meta.duration === 'number') {
      totalDuration = tl.meta.duration;
    }
  } else {
    totalDuration = Math.max(...segments.map((s) => s.end));
  }

  const tempDir = path.join(epDir, '.vo-tmp');
  fs.mkdirSync(tempDir, { recursive: true });

  console.log(`[generate-vo] Memulai sintesis ${segments.length} beat untuk ${ep} (Voice: ${VOICE_NAME}, Model: ${MODEL})...`);

  const fittedFiles = [];
  for (let i = 0; i < segments.length; i += 1) {
    const seg = segments[i];
    const beatNum = seg.beat || i + 1;
    const rawWav = path.join(tempDir, `beat-${String(beatNum).padStart(2, '0')}-raw.wav`);
    const trimWav = path.join(tempDir, `beat-${String(beatNum).padStart(2, '0')}-trim.wav`);
    const fitWav = path.join(tempDir, `beat-${String(beatNum).padStart(2, '0')}-fit.wav`);

    console.log(`  - Beat ${beatNum} (${seg.section || 'VO'}, ${seg.start}s-${seg.end}s): ${seg.text}`);
    if (!fs.existsSync(rawWav) || fs.statSync(rawWav).size < 100) {
      const wavBuf = await synthesizeSegment(apiKey, seg);
      fs.writeFileSync(rawWav, wavBuf);
    } else {
      console.log(`    [cache] Memakai audio Beat ${beatNum} yang sudah tersimpan.`);
    }

    // Pangkas keheningan awal & akhir agar masuk tepat di detik seg.start
    execFileSync('ffmpeg', [
      '-y',
      '-i', rawWav,
      '-af', 'silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.02,areverse,silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.04,areverse',
      '-ar', '44100',
      '-ac', '1',
      trimWav,
    ], { stdio: 'ignore' });

    const actualDur = getAudioDuration(trimWav);
    const slotDur = Math.max(0.4, seg.end - seg.start);

    // Sesuaikan tempo jika durasi bicara melebihi slot beat (maksimal sedikit cepat agar tetap natural)
    if (actualDur > slotDur && actualDur > 0.1) {
      const ratio = actualDur / slotDur;
      execFileSync('ffmpeg', [
        '-y',
        '-i', trimWav,
        '-af', buildAtempoChain(ratio),
        '-ar', '44100',
        '-ac', '1',
        fitWav,
      ], { stdio: 'ignore' });
    } else {
      fs.copyFileSync(trimWav, fitWav);
    }

    fittedFiles.push({
      file: fitWav,
      delayMs: Math.max(0, Math.round(seg.start * 1000)),
    });
  }

  // Gabungkan semua beat ke satu track sesuai timestamp masing-masing
  const ffmpegArgs = ['-y', '-f', 'lavfi', '-t', String(totalDuration), '-i', 'anullsrc=r=44100:cl=mono'];
  for (const item of fittedFiles) {
    ffmpegArgs.push('-i', item.file);
  }

  const filterParts = [];
  const mixInputs = ['[0:a]'];
  for (let i = 0; i < fittedFiles.length; i += 1) {
    const idx = i + 1;
    const tag = `b${idx}`;
    filterParts.push(`[${idx}:a]adelay=${fittedFiles[i].delayMs}|${fittedFiles[i].delayMs}[${tag}]`);
    mixInputs.push(`[${tag}]`);
  }
  filterParts.push(
    `${mixInputs.join('')}amix=inputs=${fittedFiles.length + 1}:duration=first:normalize=0,alimiter=limit=0.95[out]`
  );

  const outputMp3 = path.join(epDir, 'voiceover.mp3');
  ffmpegArgs.push(
    '-filter_complex', filterParts.join(';'),
    '-map', '[out]',
    '-t', String(totalDuration),
    '-c:a', 'libmp3lame',
    '-b:a', '192k',
    outputMp3
  );

  execFileSync('ffmpeg', ffmpegArgs, { stdio: 'ignore' });
  fs.rmSync(tempDir, { recursive: true, force: true });

  const finalDur = getAudioDuration(outputMp3);
  console.log(`[generate-vo] Berhasil membuat ${path.relative(ROOT_DIR, outputMp3)} (durasi ${finalDur.toFixed(2)}s, voice ${VOICE_NAME}).`);
}

if (require.main === module) {
  generateVoiceover(process.argv[2] || 'episode23').catch((err) => {
    console.error('[generate-vo] Gagal:', err.message);
    process.exit(1);
  });
}

module.exports = { generateVoiceover };
