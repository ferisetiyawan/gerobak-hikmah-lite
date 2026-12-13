#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const path = require('node:path');

const ROOT_DIR = path.resolve(__dirname, '..');

function extractEpisodeNumber(epName) {
  const match = String(epName).match(/(\d+)/);
  return match ? match[1] : null;
}

function cleanHookSentence(text) {
  return String(text || '')
    .trim()
    .replace(/\s+/g, ' ');
}

function buildAutoMetadata(epName, segments, customMeta) {
  const epNum = extractEpisodeNumber(epName);
  const epLabel = epNum ? `Eps ${epNum}` : epName;

  const beat1 = segments[0] || { text: 'Ada kejadian ganjil di Gang Melati malam ini.' };
  const beat2 = segments[1] || null;
  const beat3 = segments[2] || null;

  const hookText = cleanHookSentence(beat1.text);
  const shortHook = hookText.length > 68 ? `${hookText.slice(0, 65).trim()}…` : hookText;

  const defaultTitles = [
    `${shortHook.replace(/\.$/, '')}… | Cerita Pendek #shorts`,
    `Misteri Baru di Gang Melati: Ada Apa Sebenarnya? #shorts`,
    `Kisah Gang Melati ${epLabel} | Cerita Pendek Indonesia #shorts`,
  ];

  const titles = Array.isArray(customMeta.titles) && customMeta.titles.length > 0
    ? customMeta.titles
    : defaultTitles;

  const openLoopLine = beat2 ? cleanHookSentence(beat2.text) : '';
  const teaseQuestion =
    (beat3 && beat3.overlay && beat3.overlay.text) ||
    'Tebak dulu sebelum nonton sampai habis: siapa pelakunya? 👀';

  const defaultDescription = [
    `${hookText}${openLoopLine ? ` ${openLoopLine}` : ''}`,
    '',
    teaseQuestion,
    '',
    `Kisah dari Gang Melati (${epLabel}): cerita pendek Indonesia tentang warga satu gang kampung. Episode lain ada di playlist Kisah Gang Melati: [TEMPEL TAUTAN PLAYLIST]`,
    '',
    'Animasi dibuat dengan bantuan AI.',
    '',
    '#shorts #ceritapendek #ceritamisteri #kisahgangmelati #ceritaharu #gerobakhikmah',
  ].join('\n');

  const description = customMeta.description || defaultDescription;

  const defaultTags = [
    'cerita pendek indonesia',
    'cerita misteri',
    'kisah gang melati',
    'gerobak hikmah',
    'cerita haru',
    'cerita menyentuh',
    'animasi indonesia',
    'shorts indonesia',
  ];

  const tags = Array.isArray(customMeta.tags) && customMeta.tags.length > 0
    ? customMeta.tags
    : defaultTags;

  const defaultPinnedComment = [
    'Kalau kamu di posisi ini, kamu bakal gimana? 👇',
    'A. Langsung cek & cari tahu',
    'B. Takut duluan tapi tetap penasaran',
    '',
    'Jawab A atau B di komentar ya! 🤍',
    'Episode lain Kisah Gang Melati: [TEMPEL TAUTAN PLAYLIST]',
  ].join('\n');

  const pinnedComment = customMeta.pinnedComment || defaultPinnedComment;

  return {
    episode: epName,
    episodeLabel: epLabel,
    generatedAt: new Date().toISOString(),
    titles,
    recommendedTitle: titles[0],
    description,
    tags,
    pinnedComment,
    uploadSettings: {
      madeForKids: false,
      comments: 'On',
      alteredOrSyntheticContent: true,
      playlist: 'Kisah Gang Melati',
    },
  };
}

function formatMarkdown(meta) {
  const lines = [
    `# Metadata Upload — ${meta.episode} (${meta.episodeLabel})`,
    '',
    '> Dibuat otomatis oleh `scripts/generate-metadata.js` (tanpa spoiler).',
    '',
    '## Pilihan Judul (Rekomendasi #1)',
    ...meta.titles.map((t, i) => `${i + 1}. \`${t}\``),
    '',
    '## Deskripsi Video',
    '```text',
    meta.description,
    '```',
    '',
    '## Tag / Keyword',
    '```text',
    meta.tags.join(', '),
    '```',
    '',
    '## Komentar Pin (5 Menit Pertama)',
    '```text',
    meta.pinnedComment,
    '```',
    '',
    '## Checklist Upload',
    `- Made for Kids: **${meta.uploadSettings.madeForKids ? 'ON' : 'OFF'}**`,
    `- Komentar: **${meta.uploadSettings.comments}**`,
    `- Altered or Synthetic Content: **${meta.uploadSettings.alteredOrSyntheticContent ? 'Ya' : 'Tidak'}**`,
    `- Playlist: **${meta.uploadSettings.playlist}**`,
    '',
  ];
  return lines.join('\n');
}

const SPOILER_WORDS = [
  'pak harjo',
  'terjatuh',
  'tak bisa bangun',
  'sendirian',
  'galak',
  'diculik ternyata',
  'pelakunya adalah',
  'sebenarnya',
  'ternyata',
];

function checkSpoilerFree(meta) {
  const haystack = `${meta.titles.join(' ')} ${meta.description}`.toLowerCase();
  const found = SPOILER_WORDS.filter((w) => haystack.includes(w));
  if (found.length > 0) {
    console.warn(`[generate-metadata] Peringatan: terdeteksi kata berpotensi spoiler: ${found.join(', ')}`);
  }
}

function generateMetadata(episodeName) {
  const ep = episodeName || 'episode23';
  const epDir = path.join(ROOT_DIR, 'episodes', ep);
  if (!fs.existsSync(epDir)) {
    throw new Error(`Folder episode tidak ditemukan: episodes/${ep}`);
  }

  const transcriptPath = path.join(epDir, 'transcript.json');
  if (!fs.existsSync(transcriptPath)) {
    throw new Error(`File tidak ditemukan: ${transcriptPath}`);
  }

  const segments = JSON.parse(fs.readFileSync(transcriptPath, 'utf8'));
  const customMetaPath = path.join(epDir, 'meta.json');
  const customMeta = fs.existsSync(customMetaPath)
    ? JSON.parse(fs.readFileSync(customMetaPath, 'utf8'))
    : {};

  const meta = buildAutoMetadata(ep, segments, customMeta);
  checkSpoilerFree(meta);
  const outDir = path.join(epDir, 'output');
  fs.mkdirSync(outDir, { recursive: true });

  const jsonPath = path.join(outDir, 'metadata.json');
  const mdPath = path.join(outDir, 'metadata.md');

  fs.writeFileSync(jsonPath, `${JSON.stringify(meta, null, 2)}\n`, 'utf8');
  fs.writeFileSync(mdPath, formatMarkdown(meta), 'utf8');

  console.log(`[generate-metadata] Berhasil membuat ${path.relative(ROOT_DIR, mdPath)}`);
  console.log(`  Judul #1: ${meta.recommendedTitle}`);
  return meta;
}

if (require.main === module) {
  try {
    generateMetadata(process.argv[2] || 'episode23');
  } catch (err) {
    console.error('[generate-metadata] Gagal:', err.message);
    process.exit(1);
  }
}

module.exports = { generateMetadata };
