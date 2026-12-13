#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { syncEngine } = require('./sync-engine');

const ROOT_DIR = path.resolve(__dirname, '..');
const epName = process.argv[2];

if (!epName || !/^[a-z0-9_-]+$/i.test(epName)) {
  console.error('Penggunaan: npm run new:episode <nama-episode>  (contoh: npm run new:episode episode24)');
  process.exit(1);
}

const epDir = path.join(ROOT_DIR, 'episodes', epName);
if (fs.existsSync(epDir)) {
  console.error(`[new-episode] Folder sudah ada: episodes/${epName}`);
  process.exit(1);
}

fs.mkdirSync(path.join(epDir, 'output'), { recursive: true });

const starterTranscript = [
  {
    beat: 1,
    section: 'HOOK',
    start: 0.0,
    end: 3.0,
    character: 'raka',
    text: 'Hook pembuka cerita di Gang Melati.',
    emotion: 2,
    camera: 'closeup',
    overlay: { type: 'question', text: 'Ada apa di Gang Melati?', position: 'top' },
    scene: 'hook',
  },
  {
    beat: 2,
    section: 'ESKALASI',
    start: 3.2,
    end: 6.4,
    character: 'dimas',
    text: 'Raka dan Dimas mulai menyelidiki kejadian aneh ini.',
    emotion: 1,
    camera: 'medium',
    overlay: null,
    scene: 'eskalasi',
  },
  {
    beat: 3,
    section: 'LOOP',
    start: 6.6,
    end: 9.0,
    character: 'gembul',
    text: 'Dan sejak hari itu…',
    emotion: 1,
    camera: 'closeup',
    overlay: null,
    scene: 'loop',
  },
];

const starterScenes = `/* ${epName} — Scene & Prop Renderer (1080x1920 @ 30fps)
 * Gunakan window.GangMelatiCharacters.drawCharacter(ctx, id, options)
 */
(function (global) {
  'use strict';

  const W = 1080;
  const H = 1920;

  function renderBeat(ctx, beat, time) {
    const GM = global.GangMelatiCharacters;
    ctx.clearRect(0, 0, W, H);

    // Latar malam sederhana (silakan kustomisasi per beat)
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#0a1228');
    bg.addColorStop(1, '#1a243d');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    if (beat === 1) {
      GM.drawCharacter(ctx, 'raka', { time, mouth: 2, emotion: 2, scale: 1.5, x: W * 0.5, y: 920, clear: false });
      return;
    }
    if (beat === 2) {
      GM.drawCharacter(ctx, 'dimas', { time, mouth: 1, emotion: 1, walk: true, flipX: true, scale: 1.3, x: 380, y: 920, clear: false });
      GM.drawCharacter(ctx, 'raka', { time: time + 0.5, mouth: 0, emotion: 0, walk: true, flipX: true, scale: 1.3, x: 640, y: 940, clear: false });
      return;
    }
    GM.drawCharacter(ctx, 'gembul', { time, mouth: 0, emotion: 1, walk: true, scale: 1.4, x: W * 0.5, y: 960, clear: false });
  }

  global.EpisodeScenes = { renderBeat };
})(window);
`;

const starterHtml = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=1080, initial-scale=1.0" />
  <title>Kisah Gang Melati — ${epName}</title>
  <link rel="stylesheet" href="./.engine/styles.css" />
  <script>
    window.__RIVE_READY__ = false;
  </script>
</head>
<body>
  <main
    id="stage"
    class="stage"
    data-composition-id="root"
    data-start="0"
    data-duration="9"
    data-width="1080"
    data-height="1920"
    data-fps="30"
  >
    <section id="bg-layer" class="layer bg-layer clip" data-start="0" data-duration="9" data-track-index="0" aria-hidden="true">
      <div id="bg-sky" class="bg-plane bg-sky"></div>
      <div id="bg-moon-glow" class="bg-plane bg-moon-glow"></div>
    </section>

    <section id="character-layer" class="layer character-layer clip" data-start="0" data-duration="9" data-track-index="1">
      <div id="character-rig" class="character-rig">
        <canvas id="rive-canvas" width="1080" height="1920"></canvas>
      </div>
    </section>

    <section id="atmosphere-layer" class="layer atmosphere-layer clip" data-start="0" data-duration="9" data-track-index="2" aria-hidden="true">
      <canvas id="particles-canvas" width="1080" height="1920"></canvas>
      <div class="mist-band"></div>
      <div class="vignette"></div>
    </section>

    <section id="subtitle-layer" class="layer subtitle-layer clip" data-start="0" data-duration="9" data-track-index="3">
      <div id="overlay-top" class="overlay-top" aria-hidden="true"></div>
      <div id="overlay-pill" class="overlay-pill" aria-hidden="true"></div>
      <div class="subtitle-safe-area">
        <div id="subtitle-box" class="subtitle-box">
          <p id="subtitle-text" class="subtitle-text"></p>
        </div>
      </div>
    </section>
  </main>

  <script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script>
  <script src="https://unpkg.com/@rive-app/canvas@2.24.0"></script>
  <script src="./timeline-data.js"></script>
  <script src="./.engine/characters.js"></script>
  <script src="./.engine/backgrounds.js"></script>
  <script src="./scenes.js"></script>
  <script src="./.engine/app.js"></script>
</body>
</html>
`;

fs.writeFileSync(path.join(epDir, 'transcript.json'), `${JSON.stringify(starterTranscript, null, 2)}\n`, 'utf8');
fs.writeFileSync(path.join(epDir, 'scenes.js'), starterScenes, 'utf8');
fs.writeFileSync(path.join(epDir, 'index.html'), starterHtml, 'utf8');

syncEngine(epName);
execFileSync(process.execPath, [path.join(__dirname, 'generate-timeline.js'), epName], { stdio: 'inherit' });

console.log(`[new-episode] Selesai! Episode baru siap di episodes/${epName}`);
console.log(`  Preview : npm run preview ${epName}`);
console.log(`  Render  : npm run render ${epName}`);
