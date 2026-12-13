#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const path = require('node:path');

const ROOT_DIR = path.resolve(__dirname, '..');
const SRC_DIR = path.join(ROOT_DIR, 'src');
const SHARED_FILES = ['styles.css', 'characters.js', 'backgrounds.js', 'app.js'];

function syncEngine(episodeName) {
  const ep = episodeName || 'episode23';
  const epDir = path.join(ROOT_DIR, 'episodes', ep);

  if (!fs.existsSync(epDir)) {
    throw new Error(`Folder episode tidak ditemukan: episodes/${ep}`);
  }

  const engineDir = path.join(epDir, '.engine');
  fs.mkdirSync(engineDir, { recursive: true });

  for (const file of SHARED_FILES) {
    const srcPath = path.join(SRC_DIR, file);
    const dstPath = path.join(engineDir, file);
    if (!fs.existsSync(srcPath)) {
      throw new Error(`File engine inti tidak ditemukan: src/${file}`);
    }
    fs.copyFileSync(srcPath, dstPath);
  }

  return engineDir;
}

if (require.main === module) {
  const ep = process.argv[2] || 'episode23';
  try {
    const dir = syncEngine(ep);
    console.log(`[sync-engine] Engine inti disinkronkan -> ${path.relative(ROOT_DIR, dir)}`);
  } catch (err) {
    console.error('[sync-engine] Gagal:', err.message);
    process.exit(1);
  }
}

module.exports = { syncEngine };
