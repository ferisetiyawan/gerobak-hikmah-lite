/* Kisah Gang Melati Eps 23: Kertas di Kalung Gembul
 * Deterministic 12-beat scene & prop renderer (1080x1920 @ 30fps)
 * Menggunakan rig karakter lokal di window.GangMelatiCharacters
 */
(function (global) {
  'use strict';

  const W = 1080;
  const H = 1920;

  function clamp01(v) {
    return Math.max(0, Math.min(1, v));
  }

  function lerp(a, b, t) {
    return a + (b - a) * clamp01(t);
  }

  function drawTerasMalam(ctx, time, warmLevel) {
    const sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, '#091024');
    sky.addColorStop(0.55, '#131d38');
    sky.addColorStop(1, '#1a2033');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);

    // Dinding teras & pintu rumah Raka
    ctx.fillStyle = '#232c44';
    ctx.fillRect(0, 180, W, 1180);
    ctx.fillStyle = '#1b2236';
    ctx.fillRect(80, 320, 320, 960);

    // Lampu teras kuning hangat di atas
    const glowAlpha = 0.28 + warmLevel * 0.14 + Math.sin(time * 4) * 0.02;
    const lampGlow = ctx.createRadialGradient(540, 220, 12, 540, 260, 760);
    lampGlow.addColorStop(0, `rgba(255, 222, 130, ${glowAlpha.toFixed(3)})`);
    lampGlow.addColorStop(0.45, 'rgba(255, 190, 90, 0.12)');
    lampGlow.addColorStop(1, 'rgba(10, 15, 30, 0)');
    ctx.fillStyle = lampGlow;
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = '#ffd978';
    ctx.beginPath();
    ctx.arc(540, 200, 26, 0, Math.PI * 2);
    ctx.fill();

    // Lantai ubin teras
    ctx.fillStyle = '#2b334b';
    ctx.fillRect(0, 1260, W, 660);
    ctx.strokeStyle = 'rgba(12, 16, 28, 0.45)';
    ctx.lineWidth = 4;
    for (let y = 1320; y < H; y += 110) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }
    for (let x = 140; x < W; x += 220) {
      ctx.beginPath();
      ctx.moveTo(x, 1260);
      ctx.lineTo(x + (x - 540) * 0.45, H);
      ctx.stroke();
    }

    // Sepasang sandal di sudut teras
    ctx.fillStyle = '#3b6ca8';
    ctx.beginPath();
    ctx.ellipse(170, 1460, 46, 20, -0.25, 0, Math.PI * 2);
    ctx.ellipse(230, 1490, 46, 20, -0.15, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawCollarNote(ctx, x, y, scale, mode) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    // Kertas pembungkus ikan kecoklatan terlipat
    ctx.fillStyle = '#e8d7b9';
    ctx.beginPath();
    ctx.roundRect(-52, -32, 104, 68, 8);
    ctx.fill();

    ctx.fillStyle = '#d3be9a';
    ctx.beginPath();
    ctx.moveTo(-52, -32);
    ctx.lineTo(0, 2);
    ctx.lineTo(52, -32);
    ctx.closePath();
    ctx.fill();

    if (mode === 'loop-T') {
      // Kertas rapi terbuka sebagian: tampak huruf "T" + hati kecil merah
      ctx.fillStyle = '#fff9ec';
      ctx.beginPath();
      ctx.roundRect(-56, -40, 112, 76, 8);
      ctx.fill();

      ctx.fillStyle = '#2b2b2b';
      ctx.font = '800 34px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('T', -12, 12);

      ctx.fillStyle = '#d8402f';
      ctx.beginPath();
      ctx.arc(20, -2, 8, 0, Math.PI * 2);
      ctx.arc(32, -2, 8, 0, Math.PI * 2);
      ctx.moveTo(12, 1);
      ctx.lineTo(26, 17);
      ctx.lineTo(40, 1);
      ctx.fill();
    } else {
      ctx.fillStyle = '#b93126';
      ctx.font = '900 18px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('TOLONG', 0, 22);
    }

    ctx.restore();
  }

  function drawPaperCloseup(ctx, variant, p) {
    // Latar meja kayu / tangan Raka
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#141928');
    bg.addColorStop(1, '#0b0e18');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    const zoom = variant === 'second-slanted' ? lerp(1.0, 1.14, p) : lerp(0.95, 1.06, p);
    ctx.save();
    ctx.translate(W / 2, H * 0.48);
    ctx.scale(zoom, zoom);

    // Kertas pertama di belakang (jika variant === 'second-slanted')
    if (variant === 'second-slanted') {
      ctx.save();
      ctx.translate(-170, -140);
      ctx.rotate(-0.14);
      ctx.fillStyle = '#d6c3a1';
      ctx.beginPath();
      ctx.roundRect(-240, -160, 480, 320, 14);
      ctx.fill();
      ctx.fillStyle = '#473c35';
      ctx.font = '800 62px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('TOLONG', 0, 18);
      ctx.restore();
    }

    // Kertas utama pembungkus ikan
    ctx.save();
    ctx.rotate(variant === 'second-slanted' ? 0.08 : -0.04);
    ctx.fillStyle = '#ebd9b9';
    ctx.beginPath();
    ctx.roundRect(-310, -210, 620, 420, 16);
    ctx.fill();

    // Garis lipatan kertas
    ctx.strokeStyle = 'rgba(140, 112, 74, 0.35)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-310, 0);
    ctx.lineTo(310, 0);
    ctx.moveTo(0, -210);
    ctx.lineTo(0, 210);
    ctx.stroke();

    // Noda minyak & sisik ikan kecil (detail tonton ulang beat 2)
    if (variant === 'second-slanted') {
      ctx.fillStyle = 'rgba(184, 146, 82, 0.32)';
      ctx.beginPath();
      ctx.ellipse(205, 125, 68, 42, 0.3, 0, Math.PI * 2);
      ctx.fill();

      // 3 sisik ikan perak kecil di sudut kertas
      ctx.fillStyle = '#cfd8e3';
      [[190, 118], [218, 134], [232, 110]].forEach(([sx, sy]) => {
        ctx.beginPath();
        ctx.ellipse(sx, sy, 12, 8, 0.4, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    // Tulisan pensil "TOLONG"
    ctx.save();
    if (variant === 'second-slanted') {
      ctx.rotate(0.16);
      ctx.globalAlpha = 0.82;
    }
    ctx.fillStyle = '#3a322d';
    ctx.font = '900 92px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('TOLONG', 0, 26);
    ctx.restore();

    ctx.restore();

    // Tangan Raka memegang sudut kertas (#d9a374)
    ctx.fillStyle = '#d9a374';
    ctx.beginPath();
    ctx.arc(-280, 190, 56, 0, Math.PI * 2);
    ctx.arc(285, 195, 56, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  function drawGangMelatiMalam(ctx, time) {
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#070b18');
    bg.addColorStop(0.6, '#121a30');
    bg.addColorStop(1, '#182032');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Siluet rumah kiri & kanan gang sempit
    ctx.fillStyle = '#0d1324';
    ctx.fillRect(0, 260, 220, 1220);
    ctx.fillRect(860, 220, 220, 1260);

    // Lampu jalan berkedip
    const flicker = Math.sin(time * 22) > 0.7 ? 0.25 : 0.65;
    ctx.fillStyle = '#2d3748';
    ctx.fillRect(820, 220, 18, 1220);
    const streetGlow = ctx.createRadialGradient(800, 240, 10, 800, 320, 520);
    streetGlow.addColorStop(0, `rgba(255, 214, 120, ${flicker})`);
    streetGlow.addColorStop(1, 'rgba(255, 214, 120, 0)');
    ctx.fillStyle = streetGlow;
    ctx.fillRect(0, 0, W, H);

    // Gerobak dawet Pak Darto terparkir di latar (#3f9d5a + payung #e45b3a)
    ctx.save();
    ctx.translate(230, 960);
    ctx.scale(0.85, 0.85);
    ctx.fillStyle = '#3f9d5a';
    ctx.beginPath();
    ctx.roundRect(-110, 0, 220, 130, 12);
    ctx.fill();
    ctx.fillStyle = '#3b3b3b';
    ctx.beginPath();
    ctx.arc(-65, 140, 34, 0, Math.PI * 2);
    ctx.arc(65, 140, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e45b3a';
    ctx.beginPath();
    ctx.moveTo(-140, -60);
    ctx.quadraticCurveTo(0, -160, 140, -60);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Jalan gang
    ctx.fillStyle = '#1c2338';
    ctx.fillRect(0, 1240, W, 680);
  }

  function drawWarungTutup(ctx, p) {
    ctx.fillStyle = '#0c1222';
    ctx.fillRect(0, 0, W, H);

    // Fasad warung Pak Harjo
    ctx.fillStyle = '#2a3347';
    ctx.fillRect(60, 260, 960, 1140);

    // Rolling door tertutup
    ctx.fillStyle = '#4f5a6e';
    ctx.fillRect(140, 440, 680, 880);
    ctx.strokeStyle = '#394254';
    ctx.lineWidth = 6;
    for (let y = 490; y < 1300; y += 52) {
      ctx.beginPath();
      ctx.moveTo(140, y);
      ctx.lineTo(820, y);
      ctx.stroke();
    }

    // Kertas "TUTUP" ditempel miring
    ctx.save();
    ctx.translate(480, 740);
    ctx.rotate(-0.12);
    ctx.fillStyle = '#f5eedc';
    ctx.fillRect(-130, -60, 260, 120);
    ctx.fillStyle = '#b93126';
    ctx.font = '900 54px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('TUTUP', 0, 20);
    ctx.restore();

    // Dua bungkus roti tergantung tak diambil di pengait kiri
    [0, 1].forEach((idx) => {
      ctx.save();
      ctx.translate(210 + idx * 74, 580);
      ctx.fillStyle = 'rgba(220, 235, 250, 0.35)';
      ctx.beginPath();
      ctx.roundRect(-28, 0, 56, 86, 12);
      ctx.fill();
      ctx.fillStyle = '#d9a45b';
      ctx.beginPath();
      ctx.roundRect(-20, 24, 40, 48, 8);
      ctx.fill();
      ctx.restore();
    });

    // Celah papan di samping kanan bawah tempat Gembul menyelinap
    ctx.fillStyle = '#05070e';
    ctx.fillRect(835, 1080, 155, 240);
    ctx.fillStyle = '#5a3f28';
    ctx.fillRect(835, 440, 155, 640);

    // Trotoar depan warung
    ctx.fillStyle = '#1b2234';
    ctx.fillRect(0, 1320, W, 600);

    // Sedikit zoom menuju celah papan saat p > 0.5
    if (p > 0.5) {
      ctx.fillStyle = 'rgba(255, 210, 120, 0.04)';
      ctx.fillRect(835, 1080, 155, 240);
    }
  }

  function renderBeat(ctx, beat, time, segStart, segEnd) {
    const GM = global.GangMelatiCharacters;
    const p = clamp01((time - segStart) / Math.max(0.01, segEnd - segStart));
    ctx.clearRect(0, 0, W, H);

    // BEAT 1: HOOK (0.0 - 3.4s)
    if (beat === 1) {
      if (time < 2.0) {
        drawTerasMalam(ctx, time, 1);
        const zoomScale = lerp(1.9, 2.32, time / 2.0);
        const bobY = Math.abs(Math.sin(time * 14)) * 22;
        GM.drawCharacter(ctx, 'gembul', {
          time,
          mouth: 2,
          emotion: 2,
          walk: true,
          walkSpeed: 10,
          scale: zoomScale,
          x: W * 0.45,
          y: 860 - bobY,
          clear: false,
        });
        // Kertas "TOLONG" terselip di kalung merah Gembul
        const swingX = Math.sin(time * 16) * 14;
        drawCollarNote(ctx, W * 0.53 + swingX, 955 - bobY, zoomScale * 0.55, 'tolong');
      } else {
        drawPaperCloseup(ctx, 'first', (time - 2.0) / 1.4);
      }
      return;
    }

    // BEAT 2: OPEN LOOP (3.4 - 6.0s)
    if (beat === 2) {
      drawPaperCloseup(ctx, 'second-slanted', p);
      return;
    }

    // BEAT 3: ESKALASI (6.0 - 8.4s)
    if (beat === 3) {
      drawTerasMalam(ctx, time, 0.6);
      GM.drawCharacter(ctx, 'dimas', {
        time,
        mouth: 5,
        emotion: 2,
        scale: 1.5,
        x: 340,
        y: 890,
        clear: false,
      });
      GM.drawCharacter(ctx, 'raka', {
        time,
        mouth: 0,
        emotion: 2,
        scale: 1.45,
        x: 740,
        y: 920,
        clear: false,
      });
      GM.drawCharacter(ctx, 'gembul', {
        time,
        mouth: 0,
        emotion: 0,
        scale: 0.95,
        x: 520,
        y: 1200,
        clear: false,
      });
      return;
    }

    // BEAT 4: ESKALASI JALAN MALAM (8.4 - 10.2s)
    if (beat === 4) {
      drawGangMelatiMalam(ctx, time);
      GM.drawCharacter(ctx, 'gembul', {
        time,
        mouth: 0,
        emotion: 0,
        walk: true,
        walkSpeed: 8.5,
        scale: 0.88,
        x: lerp(630, 910, p),
        y: 1170 - Math.abs(Math.sin(time * 12)) * 10,
        clear: false,
      });
      GM.drawCharacter(ctx, 'dimas', {
        time: time + 0.55,
        blinkOffset: 0.9,
        mouth: 0,
        emotion: 2,
        walk: true,
        walkSpeed: 5.5,
        flipX: true,
        scale: 1.15,
        x: lerp(160, 420, p),
        y: 930,
        clear: false,
      });
      GM.drawCharacter(ctx, 'raka', {
        time,
        blinkOffset: 1.8,
        mouth: 0,
        emotion: 0,
        walk: true,
        walkSpeed: 5.5,
        flipX: true,
        scale: 1.15,
        x: lerp(370, 630, p),
        y: 950,
        clear: false,
      });
      return;
    }

    // BEAT 5: RE-HOOK WARUNG TUTUP (10.2 - 14.4s)
    if (beat === 5) {
      drawWarungTutup(ctx, p);
      const gembulX = lerp(420, 885, clamp01(p * 1.15));
      const gembulScale = lerp(1.05, 0.72, p);
      GM.drawCharacter(ctx, 'gembul', {
        time,
        mouth: 0,
        emotion: 0,
        walk: true,
        walkSpeed: 9,
        scale: gembulScale,
        x: gembulX,
        y: 1190 - Math.abs(Math.sin(time * 11)) * 10,
        clear: false,
      });
      return;
    }

    // BEAT 6: RE-HOOK MENGINTIP PAPAN (14.4 - 16.4s)
    if (beat === 6) {
      ctx.fillStyle = '#080b14';
      ctx.fillRect(0, 0, W, H);
      // Celah papan kayu horizontal
      ctx.fillStyle = '#3b2818';
      ctx.fillRect(0, 0, W, 380);
      ctx.fillRect(0, 1280, W, 640);

      const dimasStepBack = p > 0.5 ? lerp(0, -90, (p - 0.5) * 2) : 0;
      GM.drawCharacter(ctx, 'dimas', {
        time,
        mouth: 5,
        emotion: 2,
        scale: 1.75 + dimasStepBack * 0.002,
        x: 340 + dimasStepBack,
        y: 950,
        clear: false,
      });
      GM.drawCharacter(ctx, 'raka', {
        time,
        mouth: 0,
        emotion: 2,
        scale: 1.8,
        x: 700,
        y: 970,
        clear: false,
      });
      return;
    }

    // BEAT 7: RE-HOOK SENTER MENYOROT TANGAN (16.4 - 21.0s, termasuk jeda 0.42s)
    if (beat === 7) {
      ctx.fillStyle = '#04060c';
      ctx.fillRect(0, 0, W, H);

      // Sorot senter HP bergerak lalu berhenti di tangan memegang pensil
      const beamX = lerp(280, 620, clamp01(p * 1.45));
      const beamY = lerp(620, 1080, clamp01(p * 1.45));

      ctx.save();
      const cone = ctx.createRadialGradient(beamX, beamY, 20, beamX, beamY, 360);
      cone.addColorStop(0, 'rgba(255, 244, 200, 0.92)');
      cone.addColorStop(0.55, 'rgba(210, 224, 255, 0.28)');
      cone.addColorStop(1, 'rgba(4, 6, 12, 0)');
      ctx.fillStyle = cone;
      ctx.beginPath();
      ctx.arc(beamX, beamY, 360, 0, Math.PI * 2);
      ctx.fill();

      // Clip isi ruangan hanya di dalam sorotan senter
      ctx.beginPath();
      ctx.arc(beamX, beamY, 310, 0, Math.PI * 2);
      ctx.clip();

      // Lantai semen & tumpukan kertas pembungkus ikan
      ctx.fillStyle = '#3a3f4a';
      ctx.fillRect(0, 820, W, 1100);
      ctx.fillStyle = '#e5d2b0';
      ctx.beginPath();
      ctx.roundRect(450, 1020, 190, 120, 10);
      ctx.fill();
      ctx.fillStyle = '#d3be9a';
      ctx.beginPath();
      ctx.roundRect(490, 1050, 180, 110, 10);
      ctx.fill();

      // Tangan Pak Harjo (#b98250) tergeletak memegang pensil kuning
      ctx.fillStyle = '#b98250';
      ctx.beginPath();
      ctx.roundRect(560, 1015, 240, 74, 36);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(570, 1052, 42, 0, Math.PI * 2);
      ctx.fill();

      // Pensil
      ctx.save();
      ctx.translate(545, 1070);
      ctx.rotate(-0.45);
      ctx.fillStyle = '#f2c13a';
      ctx.fillRect(-70, -10, 140, 20);
      ctx.fillStyle = '#2b2b2b';
      ctx.beginPath();
      ctx.moveTo(-70, -10);
      ctx.lineTo(-92, 0);
      ctx.lineTo(-70, 10);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      ctx.restore();
      return;
    }

    // BEAT 8: REVEAL PAK HARJO (21.0 - 24.4s)
    if (beat === 8) {
      // Lantai semen ruangan belakang redup
      ctx.fillStyle = '#1b202b';
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#2a303d';
      ctx.fillRect(0, 900, W, 1020);

      // Pak Harjo terbaring lemah di lantai (rotasi horizontal)
      ctx.save();
      ctx.translate(520, 980);
      ctx.rotate(-Math.PI * 0.46);
      GM.drawCharacter(ctx, 'pak-harjo', {
        time,
        mouth: 0,
        emotion: 3,
        scale: 1.55,
        x: 0,
        y: 0,
        clear: false,
      });
      ctx.restore();

      // Gembul menjilat tangan Pak Harjo
      GM.drawCharacter(ctx, 'gembul', {
        time,
        mouth: 3,
        emotion: 1,
        scale: 1.15,
        x: 720,
        y: 1120,
        clear: false,
      });
      return;
    }

    // BEAT 9: EMOSI KILAS BALIK DIJAUHI (24.4 - 28.0s)
    if (beat === 9) {
      // Kilas balik siang warna pudar
      ctx.fillStyle = '#9aa6b8';
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#737d8c';
      ctx.fillRect(0, 1220, W, 700);

      // Warung tutup di latar
      ctx.fillStyle = '#5c6573';
      ctx.fillRect(140, 420, 800, 800);
      ctx.fillStyle = '#474f5c';
      ctx.fillRect(220, 520, 640, 700);

      // Warga lewat tanpa menoleh (Bima & Dimas / warga gang)
      GM.drawCharacter(ctx, 'dimas', {
        time,
        mouth: 0,
        emotion: 0,
        walk: true,
        walkSpeed: 5.2,
        flipX: true,
        scale: 1.25,
        x: lerp(180, 920, p),
        y: 960,
        clear: false,
      });
      GM.drawCharacter(ctx, 'bima', {
        time,
        mouth: 0,
        emotion: 0,
        walk: true,
        walkSpeed: 5.5,
        flipX: true,
        scale: 1.25,
        x: lerp(60, 780, p),
        y: 1010,
        clear: false,
      });

      // Overlay pudar kilas balik
      ctx.fillStyle = 'rgba(210, 218, 228, 0.28)';
      ctx.fillRect(0, 0, W, H);
      return;
    }

    // BEAT 10: TWIST HATI KILAS BALIK IKAN (28.0 - 32.4s)
    if (beat === 10) {
      // Kilas balik pagi hangat keemasan
      const warmBg = ctx.createLinearGradient(0, 0, 0, H);
      warmBg.addColorStop(0, '#f5d796');
      warmBg.addColorStop(0.55, '#e8be76');
      warmBg.addColorStop(1, '#9e7c58');
      ctx.fillStyle = warmBg;
      ctx.fillRect(0, 0, W, H);

      // Etalase warung
      ctx.fillStyle = 'rgba(235, 248, 255, 0.45)';
      ctx.fillRect(140, 560, 460, 520);
      ctx.fillStyle = '#7a5232';
      ctx.fillRect(120, 1080, 840, 60);

      // Pak Harjo celingak-celinguk lalu menaruh piring ikan untuk Gembul
      GM.drawCharacter(ctx, 'pak-harjo', {
        time,
        mouth: 0,
        emotion: 1,
        action: true,
        scale: 1.45,
        x: 380,
        y: 880,
        clear: false,
      });

      // Piring kecil bertuliskan "untuk Gembul" (detail tonton ulang)
      ctx.save();
      ctx.translate(680, 1270);
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.ellipse(0, 0, 110, 34, 0, 0, Math.PI * 2);
      ctx.fill();
      // Ikan kecil
      ctx.fillStyle = '#8aa2b8';
      ctx.beginPath();
      ctx.ellipse(0, -10, 44, 16, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#3b3b3b';
      ctx.font = '700 20px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('untuk Gembul', 0, 22);
      ctx.restore();

      GM.drawCharacter(ctx, 'gembul', {
        time,
        mouth: 1,
        emotion: 1,
        scale: 1.05,
        x: 780,
        y: 1120,
        clear: false,
      });
      return;
    }

    // BEAT 11: PAYOFF WARGA & PELUK GEMBUL (32.4 - 35.8s)
    if (beat === 11) {
      // Cahaya kuning hangat masuk dari pintu belakang
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, '#2a241c');
      bg.addColorStop(0.5, '#4b3b24');
      bg.addColorStop(1, '#2f2923');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Pintu terbuka penuh cahaya hangat di latar
      ctx.fillStyle = '#ffe59c';
      ctx.fillRect(220, 240, 640, 960);

      // Cameo warga: Pak Darto, Bu Sari (selimut), Mbah Ijah (rantang)
      GM.drawCharacter(ctx, 'pak-darto', { time, mouth: 0, emotion: 1, scale: 1.15, x: 240, y: 820, clear: false });
      GM.drawCharacter(ctx, 'bu-sari', { time, mouth: 0, emotion: 1, scale: 1.15, x: 540, y: 830, clear: false });
      GM.drawCharacter(ctx, 'mbah-ijah', { time, mouth: 0, emotion: 1, scale: 1.15, x: 840, y: 850, clear: false });

      // Lantai depan
      ctx.fillStyle = '#3a342d';
      ctx.fillRect(0, 1140, W, 780);

      // Pak Harjo duduk memeluk Gembul sambil menangis kecil
      GM.drawCharacter(ctx, 'pak-harjo', {
        time,
        mouth: 3,
        emotion: 3,
        scale: 1.45,
        x: 450,
        y: 1020,
        clear: false,
      });
      GM.drawCharacter(ctx, 'gembul', {
        time,
        mouth: 0,
        emotion: 1,
        scale: 1.05,
        x: 610,
        y: 1120,
        clear: false,
      });
      return;
    }

    // BEAT 12: LOOP KE FRAME 0 (35.8 - 38.0s)
    drawTerasMalam(ctx, time, 1);
    const loopScale = lerp(1.75, 1.9, p);
    const loopBob = Math.abs(Math.sin(time * 14)) * 20;
    GM.drawCharacter(ctx, 'gembul', {
      time,
      mouth: 0,
      emotion: 1,
      walk: true,
      walkSpeed: 10,
      scale: loopScale,
      x: W * 0.45,
      y: 860 - loopBob,
      clear: false,
    });
    const loopSwing = Math.sin(time * 16) * 12;
    drawCollarNote(ctx, W * 0.53 + loopSwing, 955 - loopBob, loopScale * 0.55, 'loop-T');
  }

  global.EpisodeScenes = {
    renderBeat,
  };
  global.Eps23Scenes = global.EpisodeScenes;
})(window);
