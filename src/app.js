/* global gsap, rive */
(function () {
  'use strict';

  window.__RIVE_READY__ = false;
  window.__timelines = window.__timelines || {};

  const LOCAL_RIVE_PATH = '../assets/character.riv';
  const FALLBACK_RIVE_URL = 'https://cdn.rive.app/animations/vehicles.riv';
  const FALLBACK_STATE_MACHINE = 'bumpy';
  const TIMELINE_DATA_URL = '../data/timeline.json';

  const STAGE_WIDTH = 1080;
  const STAGE_HEIGHT = 1920;

  // Preset kamera 2.5D untuk karakter & parallax background
  const CAMERA_PRESETS = {
    wide: {
      char: { scale: 0.94, x: 0, y: 36 },
      far: { scale: 1.0, x: 0, y: 0 },
      mid: { scale: 1.02, x: 0, y: 12 },
    },
    medium: {
      char: { scale: 1.12, x: -18, y: -24 },
      far: { scale: 1.05, x: 14, y: -12 },
      mid: { scale: 1.1, x: 26, y: -18 },
    },
    closeup: {
      char: { scale: 1.32, x: 20, y: -115 },
      far: { scale: 1.1, x: -18, y: -26 },
      mid: { scale: 1.2, x: -38, y: -40 },
    },
  };

  // Fallback data jika fetch timeline.json gagal (mis. dibuka via file://)
  const FALLBACK_TIMELINE = {
    meta: { width: 1080, height: 1920, fps: 30, duration: 8 },
    segments: [
      {
        id: 0,
        start: 0.2,
        end: 2.4,
        text: 'Malam itu, lampu di lorong tua tiba-tiba padam.',
        emotion: 1,
        camera: 'wide',
      },
      {
        id: 1,
        start: 2.7,
        end: 5.2,
        text: 'Langkah kaki terdengar pelan mendekat dari balik pintu.',
        emotion: 2,
        camera: 'medium',
      },
      {
        id: 2,
        start: 5.6,
        end: 7.8,
        text: 'Saat kubuka... tak ada siapa-siapa di sana.',
        emotion: 3,
        camera: 'closeup',
      },
    ],
    visemes: [
      { time: 0, mouth: 0 },
      { time: 0.2, mouth: 1 },
      { time: 2.4, mouth: 0 },
      { time: 2.7, mouth: 1 },
      { time: 5.2, mouth: 0 },
      { time: 5.6, mouth: 1 },
      { time: 7.8, mouth: 0 },
      { time: 8, mouth: 0 },
    ],
  };

  const state = {
    mode: 'vector', // 'rive' jika assets/character.riv tersedia, 'vector' untuk rig Gang Melati
    riveInstance: null,
    riveCanvas: null,
    riveCtx: null,
    overrideCharacter: new URLSearchParams(window.location.search).get('character'),
    forceRiveDemo: new URLSearchParams(window.location.search).get('riveDemo') === '1',
    currentCharacter: 'raka',
    defaultActors: null,
    inputs: {
      mouth: null,
      emotion: null,
      action: null,
    },
    lastMouth: -1,
    lastEmotion: -1,
    lastSegmentId: -1,
  };

  // Proxy numerik yang dianimasikan oleh GSAP Timeline
  const riveProxy = {
    mouth: 0,
    emotion: 0,
    actionPulse: 0,
  };

  /**
   * Partikel cahaya deterministik (posisi murni fungsi dari waktu `t` detik)
   * sehingga hasil render frame-by-frame HyperFrames selalu konsisten.
   */
  function createParticleRenderer(canvas) {
    const ctx = canvas.getContext('2d');
    const PARTICLE_COUNT = 36;
    const particles = [];

    for (let i = 0; i < PARTICLE_COUNT; i += 1) {
      const seed = (i + 1) * 9301 + 49297;
      const rand1 = (Math.sin(seed) + 1) / 2;
      const rand2 = (Math.sin(seed * 1.37) + 1) / 2;
      const rand3 = (Math.sin(seed * 2.13) + 1) / 2;

      particles.push({
        baseX: rand1 * STAGE_WIDTH,
        baseY: rand2 * STAGE_HEIGHT,
        radius: 2 + rand3 * 5.5,
        speedY: 18 + rand1 * 34,
        driftX: 16 + rand2 * 28,
        phase: rand3 * Math.PI * 2,
        alpha: 0.14 + rand2 * 0.34,
      });
    }

    return function renderParticles(timeSec) {
      ctx.clearRect(0, 0, STAGE_WIDTH, STAGE_HEIGHT);
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        const y = ((p.baseY - timeSec * p.speedY) % STAGE_HEIGHT + STAGE_HEIGHT) % STAGE_HEIGHT;
        const x = p.baseX + Math.sin(timeSec * 0.9 + p.phase) * p.driftX;
        const twinkle = 0.55 + 0.45 * Math.sin(timeSec * 2.4 + p.phase);

        const grad = ctx.createRadialGradient(x, y, 0, x, y, p.radius * 3.2);
        grad.addColorStop(0, `rgba(255, 236, 179, ${(p.alpha * twinkle).toFixed(3)})`);
        grad.addColorStop(0.5, `rgba(174, 210, 255, ${(p.alpha * 0.45 * twinkle).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(174, 210, 255, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(x, y, p.radius * 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
    };
  }

  /**
   * Cek apakah aset lokal character.riv tersedia;
   * jika tidak ada, gunakan rig vektor Gang Melati (atau Rive CDN demo jika ?riveDemo=1).
   */
  async function resolveRiveSource() {
    if (state.forceRiveDemo) {
      return { mode: 'rive', src: FALLBACK_RIVE_URL, isFallback: true };
    }
    try {
      const response = await fetch(LOCAL_RIVE_PATH, { method: 'HEAD', cache: 'no-store' });
      if (response.ok) {
        return { mode: 'rive', src: LOCAL_RIVE_PATH, isFallback: false };
      }
    } catch (_err) {
      // Abaikan dan lanjut ke rig vektor Gang Melati
    }
    if (window.GangMelatiCharacters) {
      return { mode: 'vector', src: null, isFallback: false };
    }
    return { mode: 'rive', src: FALLBACK_RIVE_URL, isFallback: true };
  }

  /**
   * Muat data timeline hasil generate-timeline.js.
   * Prioritaskan window.__TIMELINE_DATA__ (sinkron dari src/timeline-data.js)
   * agar `hyperframes preview src` dan `file://` tidak terkena 404 pada `../data/timeline.json`.
   */
  async function loadTimelineData() {
    if (window.__TIMELINE_DATA__ && Array.isArray(window.__TIMELINE_DATA__.segments)) {
      return window.__TIMELINE_DATA__;
    }
    try {
      const response = await fetch(TIMELINE_DATA_URL, { cache: 'no-store' });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      return await response.json();
    } catch (err) {
      console.warn('[stage] Gagal memuat ../data/timeline.json, menggunakan fallback:', err.message);
      return FALLBACK_TIMELINE;
    }
  }

  /**
   * Dorong nilai `mouth`, `emotion`, dan trigger `action` ke State Machine Rive
   * atau render ulang karakter vektor Gang Melati pada frame deterministik `timeSec`.
   */
  function syncRiveInputs(forceTrigger, timeSec, activeSeg) {
    const mouthVal = Math.round(riveProxy.mouth);
    const emotionVal = Math.round(riveProxy.emotion);

    if (state.mode === 'vector' && state.riveCtx) {
      const t = typeof timeSec === 'number' ? timeSec : 0;

      // Mode cerita per-episode (window.EpisodeScenes / window.Eps23Scenes)
      const episodeScenes = window.EpisodeScenes || window.Eps23Scenes;
      if (!state.overrideCharacter && episodeScenes && typeof episodeScenes.renderBeat === 'function' && activeSeg && activeSeg.beat) {
        episodeScenes.renderBeat(state.riveCtx, activeSeg.beat, t, activeSeg.start, activeSeg.end);
        return;
      }

      if (window.GangMelatiCharacters) {
        const speakerId =
          state.overrideCharacter ||
          (activeSeg && activeSeg.character) ||
          state.currentCharacter ||
          'raka';
        state.currentCharacter = speakerId;

        const sceneActors =
          !state.overrideCharacter &&
          ((activeSeg && Array.isArray(activeSeg.actors) && activeSeg.actors.length > 0 && activeSeg.actors) ||
            state.defaultActors);

        if (sceneActors && typeof window.GangMelatiCharacters.drawSceneCharacters === 'function') {
          const renderedActors = sceneActors.map((actor) => {
            const isSpeaker = activeSeg && actor.id === speakerId;
            return {
              ...actor,
              mouth: isSpeaker ? mouthVal : 0,
              emotion: isSpeaker ? emotionVal : (actor.emotion !== undefined ? actor.emotion : 0),
              action: isSpeaker ? Boolean(activeSeg && activeSeg.action) : Boolean(actor.action),
            };
          });
          window.GangMelatiCharacters.drawSceneCharacters(state.riveCtx, renderedActors, t);
          return;
        }

        window.GangMelatiCharacters.drawCharacter(state.riveCtx, speakerId, {
          time: t,
          mouth: mouthVal,
          emotion: emotionVal,
          action: Boolean(activeSeg && activeSeg.action),
          scale: 1.55,
          y: STAGE_HEIGHT * 0.45,
        });
        return;
      }
    }

    if (state.inputs.mouth && mouthVal !== state.lastMouth) {
      state.inputs.mouth.value = mouthVal;
      state.lastMouth = mouthVal;
    }

    if (state.inputs.emotion && emotionVal !== state.lastEmotion) {
      state.inputs.emotion.value = emotionVal;
      state.lastEmotion = emotionVal;
    }

    if (forceTrigger && state.inputs.action && typeof state.inputs.action.fire === 'function') {
      state.inputs.action.fire();
    }
  }

  /**
   * Cari input State Machine Rive berdasarkan nama (case-insensitive).
   */
  function bindStateMachineInputs(riveInstance, stateMachineName) {
    if (!stateMachineName || typeof riveInstance.stateMachineInputs !== 'function') {
      return;
    }

    const inputs = riveInstance.stateMachineInputs(stateMachineName) || [];
    for (const input of inputs) {
      const key = String(input.name || '').toLowerCase();
      if (key === 'mouth') {
        state.inputs.mouth = input;
      } else if (key === 'emotion') {
        state.inputs.emotion = input;
      } else if (key === 'action' || key === 'bump') {
        // 'bump' adalah trigger bawaan demo vehicles.riv sebagai fallback uji coba
        if (!state.inputs.action || key === 'action') {
          state.inputs.action = input;
        }
      }
    }
  }

  /**
   * Inisialisasi Rive Canvas dengan resolusi penuh + flag __RIVE_READY__.
   */
  function initRive(canvas, sourceInfo) {
    return new Promise((resolve) => {
      if (typeof rive === 'undefined' || !rive.Rive) {
        console.warn('[stage] Runtime @rive-app/canvas tidak tersedia.');
        window.__RIVE_READY__ = true;
        resolve(null);
        return;
      }

      const initialStateMachines = sourceInfo.isFallback ? FALLBACK_STATE_MACHINE : 'State Machine 1';

      const riveInstance = new rive.Rive({
        src: sourceInfo.src,
        canvas,
        autoplay: true,
        stateMachines: initialStateMachines,
        layout: new rive.Layout({
          fit: rive.Fit.Contain,
          alignment: rive.Alignment.Center,
        }),
        onLoad: () => {
          riveInstance.resizeDrawingSurfaceToCanvas();

          const activeSM =
            (Array.isArray(riveInstance.stateMachineNames) && riveInstance.stateMachineNames[0]) ||
            initialStateMachines;

          bindStateMachineInputs(riveInstance, activeSM);
          state.riveInstance = riveInstance;
          syncRiveInputs(false);

          // Tandai siap untuk HyperFrames setelah State Machine & surface siap
          window.__RIVE_READY__ = true;
          resolve(riveInstance);
        },
        onLoadError: (err) => {
          console.warn('[stage] Gagal memuat file Rive:', err);
          // Tetap tandai siap agar pipeline render tidak hang
          window.__RIVE_READY__ = true;
          resolve(null);
        },
      });
    });
  }

  /**
   * Cari segmen aktif berdasarkan waktu timeline `t` (detik).
   * Selama jeda 0.42s sebelum reveal (20.58-21.0s), pertahankan beat 7 agar tidak flash kosong.
   */
  function findActiveSegment(segments, t) {
    for (let i = 0; i < segments.length; i += 1) {
      const seg = segments[i];
      if (t >= seg.start && t <= seg.end) {
        return seg;
      }
    }
    if (segments.length > 6 && t > segments[6].end && t < segments[7].start) {
      return segments[6];
    }
    return null;
  }

  function updateSingleOverlay(overlayTopEl, overlayPillEl, activeSeg, t) {
    if (!overlayTopEl || !overlayPillEl) {
      return;
    }
    const ov = activeSeg && activeSeg.overlay;
    if (!ov || !ov.text) {
      overlayTopEl.className = 'overlay-top';
      overlayTopEl.textContent = '';
      overlayPillEl.className = 'overlay-pill';
      overlayPillEl.innerHTML = '';
      return;
    }

    if (ov.type === 'subscribe') {
      overlayTopEl.className = 'overlay-top';
      overlayTopEl.textContent = '';
      overlayPillEl.className = 'overlay-pill is-visible';
      overlayPillEl.innerHTML = `<span>${ov.text}</span>`;
      return;
    }

    overlayPillEl.className = 'overlay-pill';
    overlayPillEl.innerHTML = '';
    overlayTopEl.className = `overlay-top is-visible type-${ov.type || 'question'}`;
    overlayTopEl.textContent = ov.text;

    if (ov.type === 'danger') {
      const shakeX = Math.sin(t * 36) * 5;
      const shakeY = Math.cos(t * 28) * 3;
      overlayTopEl.style.transform = `rotate(-3deg) translate(${shakeX.toFixed(1)}px, ${shakeY.toFixed(1)}px)`;
    } else {
      overlayTopEl.style.transform = '';
    }
  }

  /**
   * Bangun master GSAP timeline (paused) yang dikendalikan HyperFrames.
   */
  function buildMasterTimeline(timelineData, renderParticles) {
    const stageEl = document.getElementById('stage');
    const bgFarEl = document.getElementById('bg-far');
    const bgMidEl = document.getElementById('bg-mid');
    const bgGlowEl = document.getElementById('bg-moon-glow');
    const charRigEl = document.getElementById('character-rig');
    const subtitleBoxEl = document.getElementById('subtitle-box');
    const subtitleTextEl = document.getElementById('subtitle-text');
    const overlayTopEl = document.getElementById('overlay-top');
    const overlayPillEl = document.getElementById('overlay-pill');

    const duration = (timelineData.meta && timelineData.meta.duration) || 8;
    const segments = Array.isArray(timelineData.segments) ? timelineData.segments : [];
    const visemes = Array.isArray(timelineData.visemes) ? timelineData.visemes : [];

    // Sinkronkan atribut durasi HyperFrames di DOM
    stageEl.setAttribute('data-duration', String(duration));
    document.querySelectorAll('.clip').forEach((el) => {
      el.setAttribute('data-duration', String(duration));
    });

    const tl = gsap.timeline({
      paused: true,
      onUpdate: () => {
        const t = tl.time();
        renderParticles(t);

        const activeSeg = findActiveSegment(segments, t);
        updateSingleOverlay(overlayTopEl, overlayPillEl, activeSeg, t);
        if (activeSeg) {
          if (subtitleTextEl.textContent !== activeSeg.text) {
            subtitleTextEl.textContent = activeSeg.text;
          }
          if (state.lastSegmentId !== activeSeg.id) {
            state.lastSegmentId = activeSeg.id;
            syncRiveInputs(Boolean(activeSeg.action), t, activeSeg);
          } else {
            syncRiveInputs(false, t, activeSeg);
          }
        } else {
          state.lastSegmentId = -1;
          syncRiveInputs(false, t, null);
        }
      },
    });

    // Pastikan durasi total timeline penuh sampai akhir video
    tl.to({}, { duration }, 0);

    // Subtle ambient breathing glow di background
    tl.fromTo(
      bgGlowEl,
      { opacity: 0.72, scale: 1.0 },
      { opacity: 1.0, scale: 1.08, duration: duration / 2, yoyo: true, repeat: 1, ease: 'sine.inOut' },
      0
    );

    // Posisi kamera awal
    let prevPreset = CAMERA_PRESETS.wide;
    gsap.set(charRigEl, prevPreset.char);
    gsap.set(bgFarEl, prevPreset.far);
    gsap.set(bgMidEl, prevPreset.mid);

    // Jadwalkan kamera 2.5D, emosi Rive, dan animasi subtitle per segmen
    segments.forEach((seg) => {
      const preset = CAMERA_PRESETS[seg.camera] || CAMERA_PRESETS.wide;
      const moveDuration = Math.min(0.85, Math.max(0.35, (seg.end - seg.start) * 0.32));
      const fadeInDur = Math.min(0.22, (seg.end - seg.start) * 0.15);
      const fadeOutDur = Math.min(0.2, (seg.end - seg.start) * 0.14);

      // Transisi kamera 2.5D dengan fromTo agar deterministik saat seek
      tl.fromTo(
        charRigEl,
        { scale: prevPreset.char.scale, x: prevPreset.char.x, y: prevPreset.char.y },
        { scale: preset.char.scale, x: preset.char.x, y: preset.char.y, duration: moveDuration, ease: 'power2.inOut' },
        seg.start
      );
      tl.fromTo(
        bgFarEl,
        { scale: prevPreset.far.scale, x: prevPreset.far.x, y: prevPreset.far.y },
        { scale: preset.far.scale, x: preset.far.x, y: preset.far.y, duration: moveDuration, ease: 'power2.inOut' },
        seg.start
      );
      tl.fromTo(
        bgMidEl,
        { scale: prevPreset.mid.scale, x: prevPreset.mid.x, y: prevPreset.mid.y },
        { scale: preset.mid.scale, x: preset.mid.x, y: preset.mid.y, duration: moveDuration, ease: 'power2.inOut' },
        seg.start
      );

      // Set ekspresi emosi Rive (0-3)
      tl.set(riveProxy, { emotion: seg.emotion }, seg.start);

      // Animasi Subtitle masuk & keluar (tanpa fade-out di beat terakhir agar loop mulus)
      const isLastSegment = seg.beat === segments.length;
      tl.fromTo(
        subtitleBoxEl,
        { opacity: 0, y: 24, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: fadeInDur, ease: 'power3.out' },
        seg.start
      );
      if (!isLastSegment) {
        tl.fromTo(
          subtitleBoxEl,
          { opacity: 1, y: 0, scale: 1 },
          { opacity: 0, y: -12, scale: 0.98, duration: fadeOutDur, ease: 'power2.in' },
          Math.max(seg.start + fadeInDur, seg.end - fadeOutDur)
        );
      }

      prevPreset = preset;
    });

    // Jadwalkan lip-sync viseme mulut (0-5)
    visemes.forEach((kf) => {
      tl.set(riveProxy, { mouth: kf.mouth }, kf.time);
    });

    // Jika ada karakter berjalan (walk: true), tambahkan gerak parallax halus di background
    const hasWalkingScene = segments.some(
      (seg) => Array.isArray(seg.actors) && seg.actors.some((a) => a.walk)
    );
    if (hasWalkingScene) {
      tl.fromTo(
        '#bg-layer',
        { x: 45 },
        { x: -45, duration, ease: 'none' },
        0
      );
    }

    // Daftarkan ke HyperFrames global timeline registry
    window.__timelines.root = tl;

    // Render state frame 0
    tl.progress(0);
    renderParticles(0);
    return tl;
  }

  async function bootstrap() {
    const riveCanvas = document.getElementById('rive-canvas');
    const particlesCanvas = document.getElementById('particles-canvas');
    const renderParticles = createParticleRenderer(particlesCanvas);

    state.riveCanvas = riveCanvas;
    state.riveCtx = riveCanvas.getContext('2d');

    const [timelineData, riveSource] = await Promise.all([
      loadTimelineData(),
      resolveRiveSource(),
    ]);

    state.mode = riveSource.mode;
    if (timelineData.segments && timelineData.segments[0]) {
      if (timelineData.segments[0].character) {
        state.currentCharacter = timelineData.segments[0].character;
      }
      if (Array.isArray(timelineData.segments[0].actors) && timelineData.segments[0].actors.length > 0) {
        state.defaultActors = timelineData.segments[0].actors;
      }
    }

    buildMasterTimeline(timelineData, renderParticles);

    if (riveSource.mode === 'vector') {
      syncRiveInputs(false, 0, timelineData.segments ? timelineData.segments[0] : null);
      window.__RIVE_READY__ = true;
    } else {
      await initRive(riveCanvas, riveSource);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap, { once: true });
  } else {
    bootstrap();
  }
})();
