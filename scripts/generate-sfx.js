#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const path = require('node:path');

const ROOT_DIR = path.resolve(__dirname, '..');
const SAMPLE_RATE = 44100;

function createBuffer(durationSec) {
  return new Float32Array(Math.ceil(durationSec * SAMPLE_RATE));
}

function addSample(buf, idx, val) {
  if (idx >= 0 && idx < buf.length) {
    buf[idx] += val;
  }
}

/**
 * Denting lonceng kalung kucing (harmonik metalik cerah).
 */
function addBell(buf, startSec, amp) {
  const dur = 0.28;
  const startIdx = Math.floor(startSec * SAMPLE_RATE);
  const len = Math.floor(dur * SAMPLE_RATE);
  const freqs = [3120, 4680, 6240];
  for (let i = 0; i < len; i += 1) {
    const t = i / SAMPLE_RATE;
    const env = Math.exp(-t * 18) * (1 - Math.exp(-t * 450));
    let s = 0;
    for (let f = 0; f < freqs.length; f += 1) {
      s += Math.sin(2 * Math.PI * freqs[f] * t) / (f + 1);
    }
    addSample(buf, startIdx + i, s * env * (amp || 0.24));
  }
}

/**
 * Suara "meong" serak sintetis (formant pitch sweep).
 */
function addMeow(buf, startSec, amp) {
  const dur = 0.52;
  const startIdx = Math.floor(startSec * SAMPLE_RATE);
  const len = Math.floor(dur * SAMPLE_RATE);
  let phase = 0;
  for (let i = 0; i < len; i += 1) {
    const t = i / SAMPLE_RATE;
    const p = t / dur;
    const f0 = p < 0.35 ? 620 + (p / 0.35) * 320 : 940 - ((p - 0.35) / 0.65) * 400;
    const vib = Math.sin(2 * Math.PI * 19 * t) * 14;
    phase += (2 * Math.PI * (f0 + vib)) / SAMPLE_RATE;
    const env = Math.sin(Math.PI * p) * Math.exp(-p * 0.9);
    const tone = Math.sin(phase) * 0.65 + Math.sin(phase * 2) * 0.28 + Math.sin(phase * 3) * 0.12;
    addSample(buf, startIdx + i, tone * env * (amp || 0.28));
  }
}

/**
 * Gemerisik kertas dibuka (filtered noise burst).
 */
function addPaperRustle(buf, startSec, durSec, amp) {
  const startIdx = Math.floor(startSec * SAMPLE_RATE);
  const len = Math.floor(durSec * SAMPLE_RATE);
  let prev = 0;
  let seed = 1337;
  for (let i = 0; i < len; i += 1) {
    const t = i / SAMPLE_RATE;
    const p = t / durSec;
    seed = (seed * 16807) % 2147483647;
    const noise = (seed / 2147483647) * 2 - 1;
    // High-pass / band-pass sederhana untuk tekstur kertas
    const hp = noise - prev * 0.72;
    prev = noise;
    const env = Math.sin(Math.PI * p) * (0.6 + 0.4 * Math.sin(t * 48));
    addSample(buf, startIdx + i, hp * env * (amp || 0.22));
  }
}

/**
 * Langkah kaki pelan (low thud).
 */
function addFootstep(buf, startSec, amp) {
  const dur = 0.12;
  const startIdx = Math.floor(startSec * SAMPLE_RATE);
  const len = Math.floor(dur * SAMPLE_RATE);
  let phase = 0;
  for (let i = 0; i < len; i += 1) {
    const t = i / SAMPLE_RATE;
    const f = 140 - t * 650;
    phase += (2 * Math.PI * Math.max(45, f)) / SAMPLE_RATE;
    const env = Math.exp(-t * 32);
    addSample(buf, startIdx + i, Math.sin(phase) * env * (amp || 0.24));
  }
}

/**
 * Pintu kayu berderit (modulated FM creak).
 */
function addDoorCreak(buf, startSec, amp) {
  const dur = 0.68;
  const startIdx = Math.floor(startSec * SAMPLE_RATE);
  const len = Math.floor(dur * SAMPLE_RATE);
  let phase = 0;
  for (let i = 0; i < len; i += 1) {
    const t = i / SAMPLE_RATE;
    const p = t / dur;
    const f = 210 + Math.sin(p * Math.PI) * 115 + Math.sin(t * 58) * 18;
    phase += (2 * Math.PI * f) / SAMPLE_RATE;
    const env = Math.sin(Math.PI * p) * (0.7 + 0.3 * Math.sin(t * 34));
    const saw = Math.sin(phase) * 0.6 + Math.sin(phase * 2) * 0.35 + Math.sin(phase * 3) * 0.2;
    addSample(buf, startIdx + i, saw * env * (amp || 0.22));
  }
}

/**
 * Klik senter HP.
 */
function addClick(buf, startSec, amp) {
  const dur = 0.035;
  const startIdx = Math.floor(startSec * SAMPLE_RATE);
  const len = Math.floor(dur * SAMPLE_RATE);
  for (let i = 0; i < len; i += 1) {
    const t = i / SAMPLE_RATE;
    const env = Math.exp(-t * 140);
    const s = Math.sin(2 * Math.PI * 1950 * t) + Math.sin(2 * Math.PI * 3400 * t) * 0.5;
    addSample(buf, startIdx + i, s * env * (amp || 0.3));
  }
}

/**
 * SFX "deg" detak jantung sebelum reveal.
 */
function addHeartbeatDeg(buf, startSec, amp) {
  const dur = 0.36;
  const startIdx = Math.floor(startSec * SAMPLE_RATE);
  const len = Math.floor(dur * SAMPLE_RATE);
  let phase = 0;
  for (let i = 0; i < len; i += 1) {
    const t = i / SAMPLE_RATE;
    const f = 92 * Math.exp(-t * 4.5) + 38;
    phase += (2 * Math.PI * f) / SAMPLE_RATE;
    const env = Math.exp(-t * 10) * (1 - Math.exp(-t * 200));
    addSample(buf, startIdx + i, Math.sin(phase) * env * (amp || 0.62));
  }
}

/**
 * Rintihan pelan dari dalam warung.
 */
function addSoftGroan(buf, startSec, amp) {
  const dur = 0.72;
  const startIdx = Math.floor(startSec * SAMPLE_RATE);
  const len = Math.floor(dur * SAMPLE_RATE);
  let phase = 0;
  for (let i = 0; i < len; i += 1) {
    const t = i / SAMPLE_RATE;
    const p = t / dur;
    const f = 148 - p * 34;
    phase += (2 * Math.PI * f) / SAMPLE_RATE;
    const env = Math.sin(Math.PI * p) * 0.85;
    const s = Math.sin(phase) * 0.7 + Math.sin(phase * 2) * 0.25;
    addSample(buf, startIdx + i, s * env * (amp || 0.2));
  }
}

/**
 * Warm emotional chord pad (untuk reveal & twist hati).
 */
function addWarmChord(buf, startSec, durSec, freqs, amp) {
  const startIdx = Math.floor(startSec * SAMPLE_RATE);
  const len = Math.floor(durSec * SAMPLE_RATE);
  for (let i = 0; i < len; i += 1) {
    const t = i / SAMPLE_RATE;
    const p = t / durSec;
    const env = Math.sin(Math.PI * p);
    let s = 0;
    for (let f = 0; f < freqs.length; f += 1) {
      s += Math.sin(2 * Math.PI * freqs[f] * t);
    }
    addSample(buf, startIdx + i, (s / freqs.length) * env * (amp || 0.16));
  }
}

function writeWav(filePath, floatBuf) {
  const numSamples = floatBuf.length;
  const dataSize = numSamples * 2;
  const out = Buffer.alloc(44 + dataSize);

  out.write('RIFF', 0);
  out.writeUInt32LE(36 + dataSize, 4);
  out.write('WAVE', 8);
  out.write('fmt ', 12);
  out.writeUInt32LE(16, 16); // PCM
  out.writeUInt16LE(1, 20);  // AudioFormat = 1
  out.writeUInt16LE(1, 22);  // Mono
  out.writeUInt32LE(SAMPLE_RATE, 24);
  out.writeUInt32LE(SAMPLE_RATE * 2, 28);
  out.writeUInt16LE(2, 32);
  out.writeUInt16LE(16, 34);
  out.write('data', 36);
  out.writeUInt32LE(dataSize, 40);

  for (let i = 0; i < numSamples; i += 1) {
    const clamped = Math.max(-0.98, Math.min(0.98, floatBuf[i]));
    out.writeInt16LE(Math.round(clamped * 32767), 44 + i * 2);
  }

  fs.writeFileSync(filePath, out);
}

function generateEpisodeSfx(episodeName) {
  const ep = episodeName || 'episode23';
  const epDir = path.join(ROOT_DIR, 'episodes', ep);
  if (!fs.existsSync(epDir)) {
    throw new Error(`Folder episode tidak ditemukan: episodes/${ep}`);
  }

  let duration = 38;
  const tlPath = path.join(epDir, 'timeline.json');
  if (fs.existsSync(tlPath)) {
    const tl = JSON.parse(fs.readFileSync(tlPath, 'utf8'));
    if (tl.meta && typeof tl.meta.duration === 'number') {
      duration = tl.meta.duration;
    }
  }

  const buf = createBuffer(duration);

  // Beat 1: Lonceng cepat di 0.0s + "Meong" serak + kertas dibuka di 2.0s
  addBell(buf, 0.0, 0.25);
  addBell(buf, 0.16, 0.22);
  addBell(buf, 0.34, 0.18);
  addMeow(buf, 0.18, 0.28);
  addPaperRustle(buf, 2.05, 0.45, 0.24);

  // Beat 2: Kertas kedua
  addPaperRustle(buf, 3.45, 0.4, 0.2);

  // Beat 4: Langkah kaki mengendap + denting lonceng pelan
  [8.55, 8.95, 9.35, 9.75].forEach((t) => addFootstep(buf, t, 0.2));
  addBell(buf, 8.75, 0.1);
  addBell(buf, 9.55, 0.1);

  // Beat 6: Rintihan pelan
  addSoftGroan(buf, 14.55, 0.22);

  // Beat 7: Pintu berderit + klik senter + "deg" sebelum jeda 0.42s
  addDoorCreak(buf, 16.45, 0.24);
  addClick(buf, 17.25, 0.28);
  addHeartbeatDeg(buf, 19.85, 0.65);

  // Beat 8, 10, 11: Nada hangat haru
  addWarmChord(buf, 21.1, 2.6, [261.63, 329.63, 392.0], 0.12);
  addWarmChord(buf, 28.2, 3.2, [293.66, 369.99, 440.0], 0.13);
  addWarmChord(buf, 32.5, 2.8, [261.63, 329.63, 392.0, 493.88], 0.14);

  // Beat 12: Lonceng loop nyambung ke 0.0s
  addBell(buf, Math.max(0, duration - 1.4), 0.18);
  addBell(buf, Math.max(0, duration - 0.3), 0.22);

  const outPath = path.join(epDir, 'sfx.wav');
  writeWav(outPath, buf);
  console.log(`[generate-sfx] Berhasil membuat ${path.relative(ROOT_DIR, outPath)} (${duration}s @ ${SAMPLE_RATE}Hz).`);
}

if (require.main === module) {
  try {
    generateEpisodeSfx(process.argv[2] || 'episode23');
  } catch (err) {
    console.error('[generate-sfx] Gagal:', err.message);
    process.exit(1);
  }
}

module.exports = { generateEpisodeSfx };
