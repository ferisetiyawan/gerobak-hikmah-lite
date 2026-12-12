/* Gang Melati 2D Flat Vector Character Rigs (No Outlines, Pure Canvas 2D)
 * Disesuaikan dengan palet warna, siluet, proporsi, dan ekspresi di folder character/*.md
 */
(function (global) {
  'use strict';

  const CHARACTER_SPECS = {
    raka: {
      id: 'raka',
      name: 'Raka',
      role: 'Tokoh Utama (11 thn)',
      group: 'main',
      scale: 5.0,
      colors: {
        skin: '#d9a374',
        skinShade: '#c8925f',
        hair: '#2b2b2b',
        shirt: '#d8402f',
        shirtShade: '#b83223',
        lightning: '#ffd23f',
        pants: '#2f4b7c',
        pantsShade: '#233a61',
        eye: '#2b2b2b',
        blush: 'rgba(224, 122, 95, 0.35)',
        mouthOpen: '#7a2a22',
        tear: '#7fc8f8',
      },
    },
    'bu-sari': {
      id: 'bu-sari',
      name: 'Bu Sari',
      role: 'Ibu Raka (Penjahit)',
      group: 'main',
      scale: 6.3,
      colors: {
        skin: '#d9a374',
        skinShade: '#c8925f',
        hijab: '#d4a017',
        hijabShade: '#bf9015',
        brooch: '#c2452d',
        shirt: '#5f8f7a',
        shirtShade: '#4e7866',
        trim: '#f2d14b',
        pants: '#4b5a7a',
        pantsShade: '#3c4964',
        eye: '#2b2b2b',
        blush: 'rgba(224, 122, 95, 0.32)',
        mouthOpen: '#7a2a22',
        tear: '#7fc8f8',
      },
    },
    dimas: {
      id: 'dimas',
      name: 'Dimas',
      role: 'Teman & Rival Raka (11 thn)',
      group: 'main',
      scale: 5.3,
      colors: {
        skin: '#efc59a',
        skinShade: '#dfb284',
        hair: '#1f1f1f',
        shirt: '#f4f2ea',
        shirtShade: '#dfdcd0',
        collar: '#c9c4b6',
        pants: '#7a8aa0',
        pantsShade: '#627187',
        eye: '#2b2b2b',
        blush: 'rgba(224, 122, 95, 0.30)',
        mouthOpen: '#7a2a22',
        tear: '#7fc8f8',
      },
    },
    'pak-darto': {
      id: 'pak-darto',
      name: 'Pak Darto',
      role: 'Penjual Es Dawet',
      group: 'main',
      scale: 6.5,
      colors: {
        skin: '#c8925f',
        skinShade: '#b27d4c',
        hair: '#e8e4dc',
        peci: '#1d1d1d',
        mustache: '#f2efe8',
        shirt: '#8a5a35',
        shirtShade: '#704728',
        dots: '#d9b27a',
        pants: '#4a4038',
        pantsShade: '#38302a',
        eye: '#2b2b2b',
        blush: 'rgba(224, 122, 95, 0.25)',
        mouthOpen: '#7a2a22',
        tear: '#7fc8f8',
      },
    },
    'mbah-ijah': {
      id: 'mbah-ijah',
      name: 'Mbah Ijah',
      role: 'Sesepuh Gang Melati (75 thn)',
      group: 'main',
      scale: 5.7,
      colors: {
        skin: '#c8925f',
        skinShade: '#b27d4c',
        hair: '#eeeae2',
        bun: '#e2ddd2',
        wrinkle: '#7a5a40',
        shirt: '#8e5a9e',
        shirtShade: '#734682',
        trim: '#f2d14b',
        pants: '#6b4a2a',
        pantsShade: '#54391f',
        glasses: '#5a3a1f',
        cane: '#7a5232',
        eye: '#2b2b2b',
        blush: 'rgba(224, 122, 95, 0.32)',
        mouthOpen: '#7a2a22',
        tear: '#7fc8f8',
      },
    },
    gembul: {
      id: 'gembul',
      name: 'Si Gembul',
      role: 'Kucing Maskot Gang Melati',
      group: 'main',
      scale: 3.4,
      colors: {
        fur: '#f19a3e',
        furShade: '#d9772a',
        leg: '#e88a35',
        legBack: '#cf7426',
        tail: '#e07b24',
        muzzle: '#fbe3c4',
        earInner: '#f6b9a8',
        nose: '#d9606a',
        eye: '#2b2b2b',
        tongue: '#e86a7a',
        collar: '#c8102e',
        bell: '#ffd23f',
      },
    },
    'ayah-raka': {
      id: 'ayah-raka',
      name: 'Ayah Raka',
      role: 'Pendukung — Suami Bu Sari',
      group: 'supporting',
      scale: 6.4,
      colors: {
        skin: '#d9a374',
        skinShade: '#c8925f',
        hair: '#2b2b2b',
        shirt: '#8a5a2b',
        shirtShade: '#704720',
        motif: '#f0c987',
        pants: '#3b3b46',
        pantsShade: '#2c2c35',
        eye: '#2b2b2b',
        blush: 'rgba(224, 122, 95, 0.28)',
        mouthOpen: '#7a2a22',
        tear: '#7fc8f8',
      },
    },
    bima: {
      id: 'bima',
      name: 'Bima',
      role: 'Pendukung — Adik Dimas (6 thn)',
      group: 'supporting',
      scale: 4.1,
      colors: {
        skin: '#efc59a',
        skinShade: '#dfb284',
        hair: '#1f1f1f',
        shirt: '#f39c34',
        shirtShade: '#d88522',
        turtle: '#6fbf73',
        pants: '#3d6fb5',
        pantsShade: '#2e5894',
        eye: '#2b2b2b',
        blush: 'rgba(224, 122, 95, 0.35)',
        mouthOpen: '#7a2a22',
        tear: '#7fc8f8',
      },
    },
    ilham: {
      id: 'ilham',
      name: 'Ilham',
      role: 'Pendukung — Anak Baru (11 thn)',
      group: 'supporting',
      scale: 5.1,
      colors: {
        skin: '#c8925f',
        skinShade: '#b27d4c',
        hair: '#241a14',
        shirt: '#4caf6a',
        shirtShade: '#3b9255',
        stripe: '#e8f5e0',
        pants: '#5a4a3a',
        pantsShade: '#45382b',
        eye: '#2b2b2b',
        blush: 'rgba(224, 122, 95, 0.30)',
        mouthOpen: '#7a2a22',
        tear: '#7fc8f8',
      },
    },
    'ibu-ilham': {
      id: 'ibu-ilham',
      name: 'Ibu Ilham',
      role: 'Pendukung — Ibu Ilham',
      group: 'supporting',
      scale: 6.2,
      colors: {
        skin: '#c8925f',
        skinShade: '#b27d4c',
        hijab: '#7b4fa0',
        hijabShade: '#653e85',
        shirt: '#9a7bc0',
        shirtShade: '#8164a6',
        pants: '#4a3f5a',
        pantsShade: '#393046',
        eye: '#2b2b2b',
        blush: 'rgba(224, 122, 95, 0.30)',
        mouthOpen: '#7a2a22',
        tear: '#7fc8f8',
      },
    },
    'pak-harjo': {
      id: 'pak-harjo',
      name: 'Pak Harjo',
      role: 'Pendukung — Pemilik Warung',
      group: 'supporting',
      scale: 6.4,
      colors: {
        skin: '#b98250',
        skinShade: '#a16d3e',
        hair: '#9a958c',
        shirt: '#f1efe6',
        shirtShade: '#dcd9ce',
        strap: '#e2dfd4',
        pants: '#4e5f7e',
        pantsShade: '#3d4b64',
        belt: '#3a4a66',
        eye: '#2b2b2b',
        blush: 'rgba(224, 122, 95, 0.22)',
        mouthOpen: '#7a2a22',
        tear: '#7fc8f8',
      },
    },
    'pak-agus': {
      id: 'pak-agus',
      name: 'Pak Agus',
      role: 'Pendukung — Putra Mbah Ijah',
      group: 'supporting',
      scale: 6.3,
      colors: {
        skin: '#c8925f',
        skinShade: '#b27d4c',
        hair: '#262626',
        mustache: '#262626',
        shirt: '#6b6f5a',
        shirtShade: '#55594a',
        pants: '#3b3f4a',
        pantsShade: '#2d3039',
        eye: '#2b2b2b',
        blush: 'rgba(224, 122, 95, 0.25)',
        mouthOpen: '#7a2a22',
        tear: '#7fc8f8',
      },
    },
    'ayah-dimas': {
      id: 'ayah-dimas',
      name: 'Ayah Dimas',
      role: 'Pendukung — Pengusaha',
      group: 'supporting',
      scale: 7.0,
      colors: {
        skin: '#efc59a',
        skinShade: '#dfb284',
        hair: '#1f1f1f',
        mustache: '#1f1f1f',
        shirt: '#5a6270',
        shirtShade: '#464d59',
        innerShirt: '#f4f2ea',
        tie: '#b5282e',
        pants: '#2d3038',
        pantsShade: '#202229',
        eye: '#2b2b2b',
        blush: 'rgba(224, 122, 95, 0.24)',
        mouthOpen: '#7a2a22',
        tear: '#7fc8f8',
      },
    },
  };

  function drawRoundedTube(ctx, x1, y1, x2, y2, width, color) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.restore();
  }

  function drawCurvedTube(ctx, x1, y1, cx, cy, x2, y2, width, color) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo(cx, cy, x2, y2);
    ctx.stroke();
    ctx.restore();
  }

  function isBlinking(timeSec, blinkOffset) {
    // Kedip natural setiap ~3.4 detik selama 0.14 detik (deterministik, unik per karakter)
    const offset = typeof blinkOffset === 'number' ? blinkOffset : 0;
    const cycle = (((timeSec + offset) % 3.4) + 3.4) % 3.4;
    return cycle > 2.85 && cycle < 2.99;
  }

  /**
   * Gambar mulut berdasarkan viseme (0-5) dan emosi (0-3).
   * 0 = tertutup, 1 = A (lebar), 2 = I (sempit), 3 = U (bulat kecil), 4 = E (setengah), 5 = O (bulat besar)
   */
  function drawMouth(ctx, x, y, mouth, emotion, colors) {
    const m = Math.max(0, Math.min(5, Math.round(mouth || 0)));
    ctx.save();
    ctx.translate(x, y);

    if (m === 0) {
      ctx.strokeStyle = colors.eye;
      ctx.lineWidth = 4.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      if (emotion === 1) {
        // Senyum ramah / percaya diri
        ctx.moveTo(-14, -2);
        ctx.quadraticCurveTo(0, 12, 14, -2);
      } else if (emotion === 2) {
        // Kaget / mulut bulat kecil
        ctx.fillStyle = colors.mouthOpen;
        ctx.arc(0, 2, 8.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        return;
      } else if (emotion === 3) {
        // Sedih / murung
        ctx.moveTo(-13, 6);
        ctx.quadraticCurveTo(0, -6, 13, 6);
      } else {
        // Netral datar sedikit hangat
        ctx.moveTo(-12, 0);
        ctx.quadraticCurveTo(0, 3, 12, 0);
      }
      ctx.stroke();
      ctx.restore();
      return;
    }

    ctx.fillStyle = colors.mouthOpen;
    if (m === 1) {
      // A — terbuka lebar setengah bulan
      ctx.beginPath();
      ctx.moveTo(-18, -4);
      ctx.quadraticCurveTo(0, -8, 18, -4);
      ctx.quadraticCurveTo(16, 22, 0, 22);
      ctx.quadraticCurveTo(-16, 22, -18, -4);
      ctx.closePath();
      ctx.fill();
    } else if (m === 2) {
      // I — melebar horizontal tipis
      ctx.beginPath();
      ctx.ellipse(0, 2, 17, 6.5, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (m === 3) {
      // U — membulat kecil
      ctx.beginPath();
      ctx.ellipse(0, 3, 8.5, 9.5, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (m === 4) {
      // E — setengah terbuka oval
      ctx.beginPath();
      ctx.ellipse(0, 3, 14, 9.5, 0, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // O — bulat terbuka besar
      ctx.beginPath();
      ctx.ellipse(0, 4, 13, 15, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  /**
   * Gambar wajah standar explainer-style (2 mata titik, alis lengkung, blush oval, tanpa hidung).
   */
  function drawHumanFace(ctx, spec, options) {
    const { colors } = spec;
    const { mouth = 0, emotion = 0, time = 0, blinkOffset = 0 } = options;
    const blinking = isBlinking(time, blinkOffset);

    // Rona pipi oval semi-transparan (digeser jelas ke arah hadap kiri -X pada ruang lokal)
    const walkShift = options.walk ? -10 : 0;
    ctx.fillStyle = colors.blush;
    ctx.beginPath();
    ctx.ellipse(-52 + walkShift, 24, 15, 9, 0, 0, Math.PI * 2);
    ctx.ellipse(22 + walkShift, 24, 15, 9, 0, 0, Math.PI * 2);
    ctx.fill();

    // Mata (titik hitam solid, atau lengkung saat kedip/senang)
    ctx.fillStyle = colors.eye;
    ctx.strokeStyle = colors.eye;
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';

    const leftEyeX = -40 + walkShift;
    const rightEyeX = 10 + walkShift;
    const eyeY = -2;
    const eyeRadius = emotion === 2 ? 9.5 : 8;

    if (blinking) {
      ctx.beginPath();
      ctx.moveTo(leftEyeX - 10, eyeY);
      ctx.quadraticCurveTo(leftEyeX, eyeY + 7, leftEyeX + 10, eyeY);
      ctx.moveTo(rightEyeX - 10, eyeY);
      ctx.quadraticCurveTo(rightEyeX, eyeY + 7, rightEyeX + 10, eyeY);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(leftEyeX, eyeY, eyeRadius, 0, Math.PI * 2);
      ctx.arc(rightEyeX, eyeY, eyeRadius, 0, Math.PI * 2);
      ctx.fill();
    }

    // Kerutan bawah mata khusus Mbah Ijah
    if (spec.id === 'mbah-ijah') {
      ctx.strokeStyle = colors.wrinkle;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(leftEyeX - 10, eyeY + 14);
      ctx.quadraticCurveTo(leftEyeX, eyeY + 18, leftEyeX + 9, eyeY + 14);
      ctx.moveTo(rightEyeX - 9, eyeY + 14);
      ctx.quadraticCurveTo(rightEyeX, eyeY + 18, rightEyeX + 10, eyeY + 14);
      ctx.stroke();
    }

    // Alis tipis melengkung sesuai emosi (khusus Pak Harjo lebih tebal & menukik)
    const isHarjo = spec.id === 'pak-harjo';
    ctx.strokeStyle = colors.eye;
    ctx.lineWidth = isHarjo ? 7.5 : 4.2;
    ctx.beginPath();
    if (emotion === 1) {
      // Senang / satu alis sedikit naik (khas Raka/Dimas)
      ctx.moveTo(leftEyeX - 12, eyeY - 22);
      ctx.quadraticCurveTo(leftEyeX, eyeY - 30, leftEyeX + 12, eyeY - 22);
      ctx.moveTo(rightEyeX - 12, eyeY - 26);
      ctx.quadraticCurveTo(rightEyeX, eyeY - 34, rightEyeX + 12, eyeY - 24);
    } else if (emotion === 2) {
      // Kaget — alis naik tinggi
      ctx.moveTo(leftEyeX - 12, eyeY - 28);
      ctx.quadraticCurveTo(leftEyeX, eyeY - 38, leftEyeX + 12, eyeY - 28);
      ctx.moveTo(rightEyeX - 12, eyeY - 28);
      ctx.quadraticCurveTo(rightEyeX, eyeY - 38, rightEyeX + 12, eyeY - 28);
    } else if (emotion === 3) {
      // Sedih — ujung dalam alis terangkat
      ctx.moveTo(leftEyeX - 12, eyeY - 19);
      ctx.quadraticCurveTo(leftEyeX, eyeY - 24, leftEyeX + 12, eyeY - 28);
      ctx.moveTo(rightEyeX - 12, eyeY - 28);
      ctx.quadraticCurveTo(rightEyeX, eyeY - 24, rightEyeX + 12, eyeY - 19);
    } else if (isHarjo) {
      // Pak Harjo netral: alis tebal menukik ke tengah (galak)
      ctx.moveTo(leftEyeX - 14, eyeY - 27);
      ctx.lineTo(leftEyeX + 12, eyeY - 17);
      ctx.moveTo(rightEyeX - 12, eyeY - 17);
      ctx.lineTo(rightEyeX + 14, eyeY - 27);
    } else {
      // Netral
      ctx.moveTo(leftEyeX - 11, eyeY - 22);
      ctx.quadraticCurveTo(leftEyeX, eyeY - 27, leftEyeX + 11, eyeY - 22);
      ctx.moveTo(rightEyeX - 11, eyeY - 22);
      ctx.quadraticCurveTo(rightEyeX, eyeY - 27, rightEyeX + 11, eyeY - 22);
    }
    ctx.stroke();

    // Air mata biru (#7fc8f8) saat emosi sedih/menangis (emotion === 3)
    if (emotion === 3) {
      const tearDrop = (Math.sin(time * 3.5) + 1) * 4;
      ctx.fillStyle = colors.tear;
      ctx.beginPath();
      ctx.ellipse(leftEyeX - 4, eyeY + 18 + tearDrop * 0.5, 4.5, 8, 0, 0, Math.PI * 2);
      ctx.ellipse(rightEyeX + 4, eyeY + 18 + tearDrop * 0.5, 4.5, 8, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Kacamata bulat coklat khusus Mbah Ijah
    if (spec.id === 'mbah-ijah') {
      ctx.strokeStyle = colors.glasses;
      ctx.lineWidth = 4.5;
      ctx.fillStyle = 'rgba(207, 232, 245, 0.22)';
      ctx.beginPath();
      ctx.arc(leftEyeX, eyeY, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(rightEyeX, eyeY, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(leftEyeX + 22, eyeY - 2);
      ctx.lineTo(rightEyeX - 22, eyeY - 2);
      ctx.stroke();
    }

    // Mulut (dengan kumis di atasnya untuk Pak Darto, Pak Agus, & Ayah Dimas)
    const hasMustache = spec.id === 'pak-darto' || spec.id === 'pak-agus' || spec.id === 'ayah-dimas';
    const mouthY = hasMustache ? 40 : 34;
    const mouthX = -15 + walkShift;
    drawMouth(ctx, mouthX, mouthY, mouth, emotion, colors);

    if (spec.id === 'pak-darto') {
      // Kumis putih tebal melengkung seperti dua sayap kecil
      ctx.fillStyle = colors.mustache;
      ctx.beginPath();
      ctx.moveTo(mouthX, 24);
      ctx.quadraticCurveTo(mouthX - 20, 15, mouthX - 38, 31);
      ctx.quadraticCurveTo(mouthX - 20, 38, mouthX, 30);
      ctx.quadraticCurveTo(mouthX + 20, 38, mouthX + 38, 31);
      ctx.quadraticCurveTo(mouthX + 20, 15, mouthX, 24);
      ctx.closePath();
      ctx.fill();
    } else if (spec.id === 'pak-agus' || spec.id === 'ayah-dimas') {
      // Kumis hitam tipis / pendek
      ctx.strokeStyle = colors.mustache;
      ctx.lineWidth = spec.id === 'ayah-dimas' ? 6.5 : 4.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(mouthX - 20, 29);
      ctx.quadraticCurveTo(mouthX, 22, mouthX + 20, 29);
      ctx.stroke();
    }
  }

  /**
   * Gambar karakter manusia (Raka, Bu Sari, Dimas, Pak Darto, Mbah Ijah, dll).
   * Mendukung mode `walk: true` (siklus jalan deterministik dari `time`) dan `flipX: true`.
   */
  function drawHumanCharacter(ctx, spec, options) {
    const { colors } = spec;
    const {
      time = 0,
      mouth = 0,
      emotion = 0,
      action = false,
      walk = false,
      walkSpeed = 6.2,
      flipX = false,
      clear = false,
    } = options;
    void clear;

    // Animasi idle / jalan deterministik (karakter menghadap kiri = -X di ruang lokal)
    const stridePhase = time * walkSpeed;
    const stride = walk ? Math.sin(stridePhase) : 0;
    const strideVel = walk ? Math.cos(stridePhase) : 0;
    const walkBounce = walk ? -Math.abs(strideVel) * 8 : 0;
    const breath = walk ? Math.sin(stridePhase * 2) * 2.5 : Math.sin(time * 2.4) * 4;
    const headTilt = walk ? stride * 0.035 : Math.sin(time * 1.2) * 0.035;
    const armSway = Math.sin(time * 2.1) * 8;
    const scaleFactor = (spec.scale / 5.5) * 1.15;

    ctx.save();
    if (flipX) {
      ctx.scale(-1, 1);
    }
    ctx.translate(0, walkBounce);
    if (walk) {
      // Condong sedikit ke depan (ke arah -X lokal = arah jalan)
      ctx.rotate(-0.055);
    }
    ctx.scale(scaleFactor, scaleFactor);

    // 1. Kaki jauh/belakang (diangkat saat melangkah maju ke -X, menapak saat mendorong ke +X)
    const backFootX = walk ? 0 + stride * 34 : 32;
    const backFootY = walk ? 295 - Math.max(0, -strideVel) * 22 : 295;
    drawRoundedTube(ctx, walk ? -6 : 24, 165, backFootX, backFootY, 34, colors.pantsShade);
    ctx.fillStyle = colors.pantsShade;
    ctx.beginPath();
    ctx.ellipse(backFootX - 14, backFootY + 9, 24, 15, 0, 0, Math.PI * 2);
    ctx.fill();

    // 2. Kaki dekat/depan (diangkat saat melangkah maju ke -X, menapak saat mendorong ke +X)
    const frontFootX = walk ? 0 - stride * 34 : -32;
    const frontFootY = walk ? 295 - Math.max(0, strideVel) * 22 : 295;
    drawRoundedTube(ctx, walk ? 6 : -24, 165, frontFootX, frontFootY, 34, colors.pants);
    ctx.fillStyle = colors.pants;
    ctx.beginPath();
    ctx.ellipse(frontFootX - 14, frontFootY + 9, 24, 15, 0, 0, Math.PI * 2);
    ctx.fill();

    // 3. Lengan jauh/belakang (di sisi bahu depan -X saat jalan, mengayun berlawanan dengan kaki dekat)
    const backShoulderX = walk ? -26 : 48;
    const backHandX = walk ? -22 - stride * 48 : action ? 84 : 82 + armSway * 0.5;
    const backHandY = walk ? 148 - Math.abs(stride) * 14 + breath : action ? 115 : 155 + breath;
    const backElbowX = walk ? -24 - stride * 22 : 92;
    drawCurvedTube(ctx, backShoulderX, 40 + breath, backElbowX, 96 + breath, backHandX, backHandY, 30, colors.shirtShade);
    ctx.fillStyle = colors.skinShade;
    ctx.beginPath();
    ctx.arc(backHandX, backHandY + 4, 17, 0, Math.PI * 2);
    ctx.fill();

    // 4. Jilbab bagian belakang khusus Bu Sari & Ibu Ilham (menjuntai ke bahu)
    const hasHijab = spec.id === 'bu-sari' || spec.id === 'ibu-ilham';
    if (hasHijab) {
      ctx.fillStyle = colors.hijabShade;
      ctx.beginPath();
      ctx.ellipse(16, -24 + breath, 106, 118, 0.12, 0, Math.PI * 2);
      ctx.fill();
    }

    // 5. Torso (rounded bell-shaped torso, flat tanpa outline)
    const torsoBottom = hasHijab || spec.id === 'mbah-ijah' ? 196 : 176;
    ctx.fillStyle = colors.shirt;
    ctx.beginPath();
    ctx.moveTo(-54, 22 + breath);
    ctx.quadraticCurveTo(0, 6 + breath, 54, 22 + breath);
    ctx.quadraticCurveTo(76, torsoBottom * 0.65, 68, torsoBottom);
    ctx.quadraticCurveTo(0, torsoBottom + 18, -68, torsoBottom);
    ctx.quadraticCurveTo(-76, torsoBottom * 0.65, -54, 22 + breath);
    ctx.closePath();
    ctx.fill();

    // Sisi jauh torso (flat shading satu tone lebih gelap)
    ctx.fillStyle = colors.shirtShade;
    ctx.beginPath();
    ctx.moveTo(28, 18 + breath);
    ctx.quadraticCurveTo(50, 20 + breath, 54, 22 + breath);
    ctx.quadraticCurveTo(76, torsoBottom * 0.65, 68, torsoBottom);
    ctx.quadraticCurveTo(50, torsoBottom + 6, 36, torsoBottom + 4);
    ctx.quadraticCurveTo(44, torsoBottom * 0.6, 28, 18 + breath);
    ctx.closePath();
    ctx.fill();

    // Detail pakaian khas tiap karakter (geser ke sisi dada -X saat jalan)
    const chestShift = walk ? -16 : 0;
    if (spec.id === 'raka') {
      // Petir kuning bergerigi (#ffd23f) di dada
      ctx.fillStyle = colors.lightning;
      ctx.beginPath();
      ctx.moveTo(-6 + chestShift, 56 + breath);
      ctx.lineTo(18 + chestShift, 56 + breath);
      ctx.lineTo(2 + chestShift, 92 + breath);
      ctx.lineTo(22 + chestShift, 92 + breath);
      ctx.lineTo(-14 + chestShift, 142 + breath);
      ctx.lineTo(-2 + chestShift, 102 + breath);
      ctx.lineTo(-22 + chestShift, 102 + breath);
      ctx.closePath();
      ctx.fill();
    } else if (spec.id === 'bu-sari') {
      // Dua garis kuning vertikal di tunik hijau sage
      ctx.fillStyle = colors.trim;
      ctx.fillRect(-26 + chestShift, 46 + breath, 7, 146);
      ctx.fillRect(16 + chestShift, 46 + breath, 7, 146);
    } else if (spec.id === 'dimas') {
      // Garis kerah V abu muda di kemeja putih
      ctx.strokeStyle = colors.collar;
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(-24 + chestShift, 24 + breath);
      ctx.lineTo(-2 + chestShift, 54 + breath);
      ctx.lineTo(20 + chestShift, 24 + breath);
      ctx.stroke();
    } else if (spec.id === 'pak-darto') {
      // Tujuh bintik krem kecil tersebar di kemeja coklat
      ctx.fillStyle = colors.dots;
      const dotCoords = [
        [-34, 62],
        [10, 58],
        [-14, 92],
        [30, 102],
        [-38, 126],
        [6, 134],
        [-16, 158],
      ];
      dotCoords.forEach(([dx, dy]) => {
        ctx.beginPath();
        ctx.arc(dx, dy + breath, 5.5, 0, Math.PI * 2);
        ctx.fill();
      });
    } else if (spec.id === 'mbah-ijah') {
      // Garis V kuning & 3 kancing kuning di kardigan ungu
      ctx.strokeStyle = colors.trim;
      ctx.lineWidth = 7;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(-36, 22 + breath);
      ctx.lineTo(-2, 82 + breath);
      ctx.lineTo(32, 22 + breath);
      ctx.stroke();

      ctx.fillStyle = colors.trim;
      [104, 134, 164].forEach((by) => {
        ctx.beginPath();
        ctx.arc(-2, by + breath, 6, 0, Math.PI * 2);
        ctx.fill();
      });
    } else if (spec.id === 'ayah-raka') {
      // Motif batik bunga kecil 4 kelopak krem (#f0c987)
      ctx.fillStyle = colors.motif;
      const flowers = [
        [-28, 66],
        [16, 72],
        [-8, 108],
        [32, 126],
        [-32, 144],
        [10, 156],
      ];
      flowers.forEach(([fx, fy]) => {
        const y = fy + breath;
        ctx.beginPath();
        ctx.arc(fx, y - 5, 4, 0, Math.PI * 2);
        ctx.arc(fx, y + 5, 4, 0, Math.PI * 2);
        ctx.arc(fx - 5, y, 4, 0, Math.PI * 2);
        ctx.arc(fx + 5, y, 4, 0, Math.PI * 2);
        ctx.fill();
      });
    } else if (spec.id === 'bima') {
      // Tempelan kura-kura hijau kecil (#6fbf73) di dada kaos oranye
      const ty = 92 + breath;
      ctx.fillStyle = colors.turtle;
      ctx.beginPath();
      ctx.ellipse(-2, ty, 20, 14, 0, 0, Math.PI * 2);
      ctx.arc(20, ty - 4, 8, 0, Math.PI * 2);
      ctx.arc(-14, ty + 13, 5, 0, Math.PI * 2);
      ctx.arc(10, ty + 13, 5, 0, Math.PI * 2);
      ctx.fill();
    } else if (spec.id === 'ilham') {
      // Satu garis horizontal putih kehijauan (#e8f5e0) melintang di dada
      ctx.fillStyle = colors.stripe;
      ctx.fillRect(-62, 82 + breath, 124, 18);
    } else if (spec.id === 'pak-harjo') {
      // Tali bahu kaos dalam & ikat pinggang biru tua (#3a4a66)
      ctx.fillStyle = colors.strap;
      ctx.fillRect(-34, 16 + breath, 12, 34);
      ctx.fillRect(18, 16 + breath, 12, 34);
      ctx.fillStyle = colors.belt;
      ctx.fillRect(-66, torsoBottom - 16, 132, 14);
    } else if (spec.id === 'pak-agus') {
      // Garis kancing vertikal + saku kiri warna lebih gelap (#55594a)
      ctx.fillStyle = colors.shirtShade;
      ctx.fillRect(-4, 24 + breath, 6, torsoBottom - 28 - breath);
      ctx.beginPath();
      ctx.roundRect(14, 64 + breath, 28, 30, 5);
      ctx.fill();
    } else if (spec.id === 'ayah-dimas') {
      // Kerah kemeja dalam putih + dasi merah (#b5282e) di atas jas abu-abu
      ctx.fillStyle = colors.innerShirt;
      ctx.beginPath();
      ctx.moveTo(-24, 18 + breath);
      ctx.lineTo(20, 18 + breath);
      ctx.lineTo(-2, 86 + breath);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = colors.tie;
      ctx.beginPath();
      ctx.moveTo(-7, 26 + breath);
      ctx.lineTo(3, 26 + breath);
      ctx.lineTo(8, 118 + breath);
      ctx.lineTo(-2, 134 + breath);
      ctx.lineTo(-12, 118 + breath);
      ctx.closePath();
      ctx.fill();
    }

    // 6. Lengan depan
    if (spec.id === 'bu-sari' && !walk) {
      // Tangan bertaut lembut di depan pinggang
      drawCurvedTube(ctx, -48, 38 + breath, -76, 108 + breath, -14, 128 + breath, 30, colors.shirt);
      ctx.fillStyle = colors.skin;
      ctx.beginPath();
      ctx.arc(-10, 130 + breath, 17, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Lengan dekat/depan (saat jalan terpasang di bahu dekat +X agar tidak menutupi dada)
      const frontShoulderX = walk ? 20 : -48;
      const frontHandX = walk ? 16 + stride * 48 : action ? -74 : -84 - armSway * 0.5;
      const frontHandY = walk ? 148 - Math.abs(stride) * 14 + breath : action ? 114 : 156 + breath;
      const frontElbowX = walk ? 20 + stride * 22 : -94;
      drawCurvedTube(ctx, frontShoulderX, 42 + breath, frontElbowX, 98 + breath, frontHandX, frontHandY, 30, colors.shirt);
      ctx.fillStyle = colors.skin;
      ctx.beginPath();
      ctx.arc(frontHandX, frontHandY + 4, 17, 0, Math.PI * 2);
      ctx.fill();

      // Tongkat kayu khusus Mbah Ijah di tangan kanan
      if (spec.id === 'mbah-ijah') {
        drawRoundedTube(ctx, frontHandX - 4, frontHandY + 4, frontHandX - 18, 304, 11, colors.cane);
        drawRoundedTube(ctx, frontHandX - 18, frontHandY + 4, frontHandX + 10, frontHandY + 4, 11, colors.cane);
      }
    }

    // 7. Kepala bulat besar (~1/3 tinggi badan)
    ctx.save();
    ctx.translate(0, -76 + breath * 1.1);
    ctx.rotate(headTilt);

    // Sanggul belakang khusus Mbah Ijah
    if (spec.id === 'mbah-ijah') {
      ctx.fillStyle = colors.bun;
      ctx.beginPath();
      ctx.arc(72, -56, 36, 0, Math.PI * 2);
      ctx.fill();
    }

    // Lingkaran kepala / jilbab luar
    if (hasHijab) {
      ctx.fillStyle = colors.hijab;
      ctx.beginPath();
      ctx.arc(0, 0, 104, 0, Math.PI * 2);
      ctx.fill();

      // Lipatan dalam jilbab
      ctx.fillStyle = colors.hijabShade;
      ctx.beginPath();
      ctx.ellipse(-6, 6, 78, 84, 0, 0, Math.PI * 2);
      ctx.fill();

      // Wajah oval di tengah jilbab
      ctx.fillStyle = colors.skin;
      ctx.beginPath();
      ctx.ellipse(-6, 10, 68, 74, 0, 0, Math.PI * 2);
      ctx.fill();

      // Bros merah kecil di bawah dagu (khusus Bu Sari)
      if (colors.brooch) {
        ctx.fillStyle = colors.brooch;
        ctx.beginPath();
        ctx.arc(-4, 96, 11, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      ctx.fillStyle = colors.skin;
      ctx.beginPath();
      ctx.arc(0, 0, 94, 0, Math.PI * 2);
      ctx.fill();
    }

    // Rambut / penutup kepala per karakter
    if (spec.id === 'raka') {
      // Rambut hitam jabrik tajam seperti mahkota (5-6 ujung runcing + poni jabrik)
      ctx.fillStyle = colors.hair;
      ctx.beginPath();
      ctx.moveTo(-92, -16);
      ctx.lineTo(-114, -56);
      ctx.lineTo(-76, -58);
      ctx.lineTo(-92, -112);
      ctx.lineTo(-44, -84);
      ctx.lineTo(-24, -142);
      ctx.lineTo(12, -96);
      ctx.lineTo(52, -136);
      ctx.lineTo(58, -82);
      ctx.lineTo(106, -96);
      ctx.lineTo(84, -46);
      ctx.lineTo(108, -22);
      ctx.lineTo(88, 6);
      ctx.quadraticCurveTo(64, -42, 26, -42);
      ctx.lineTo(8, -24);
      ctx.lineTo(-8, -46);
      ctx.lineTo(-36, -24);
      ctx.lineTo(-46, -48);
      ctx.lineTo(-78, -28);
      ctx.closePath();
      ctx.fill();
    } else if (spec.id === 'dimas' || spec.id === 'ilham' || spec.id === 'ayah-dimas') {
      // Rambut rapi disisir ke samping (tidak jabrik)
      ctx.fillStyle = colors.hair;
      ctx.beginPath();
      ctx.arc(0, -10, 96, Math.PI * 1.04, Math.PI * 1.98);
      ctx.quadraticCurveTo(96, -12, 86, 12);
      ctx.quadraticCurveTo(64, -36, 20, -48);
      ctx.quadraticCurveTo(-34, -34, -88, -8);
      ctx.closePath();
      ctx.fill();
    } else if (spec.id === 'ayah-raka' || spec.id === 'pak-agus') {
      // Rambut pendek rapi melengkung halus
      ctx.fillStyle = colors.hair;
      ctx.beginPath();
      ctx.arc(0, -10, 96, Math.PI * 1.05, Math.PI * 1.95);
      ctx.quadraticCurveTo(54, -46, 0, -48);
      ctx.quadraticCurveTo(-54, -46, -92, -14);
      ctx.closePath();
      ctx.fill();
    } else if (spec.id === 'bima') {
      // Poni lembut + satu jambul kecil mencuat di ubun-ubun
      ctx.fillStyle = colors.hair;
      ctx.beginPath();
      ctx.arc(0, -10, 95, Math.PI * 1.04, Math.PI * 1.96);
      ctx.quadraticCurveTo(44, -42, 0, -40);
      ctx.quadraticCurveTo(-44, -42, -92, -10);
      ctx.closePath();
      ctx.fill();

      // Satu jambul kecil di puncak kepala
      ctx.beginPath();
      ctx.moveTo(-14, -98);
      ctx.quadraticCurveTo(-4, -138, 18, -124);
      ctx.quadraticCurveTo(8, -106, 12, -96);
      ctx.closePath();
      ctx.fill();
    } else if (spec.id === 'pak-harjo') {
      // Kepala botak dengan rambut abu pendek hanya di sisi kiri & kanan
      ctx.fillStyle = colors.hair;
      ctx.beginPath();
      ctx.ellipse(-86, -14, 16, 26, -0.15, 0, Math.PI * 2);
      ctx.ellipse(86, -14, 16, 26, 0.15, 0, Math.PI * 2);
      ctx.fill();
    } else if (spec.id === 'pak-darto') {
      // Rambut putih di sisi kiri & kanan + peci hitam bulat rendah
      ctx.fillStyle = colors.hair;
      ctx.beginPath();
      ctx.ellipse(-86, -22, 18, 28, -0.15, 0, Math.PI * 2);
      ctx.ellipse(86, -22, 18, 28, 0.15, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = colors.peci;
      ctx.beginPath();
      ctx.moveTo(-84, -42);
      ctx.quadraticCurveTo(-80, -112, 0, -112);
      ctx.quadraticCurveTo(80, -112, 84, -42);
      ctx.quadraticCurveTo(0, -54, -84, -42);
      ctx.closePath();
      ctx.fill();
    } else if (spec.id === 'mbah-ijah') {
      // Rambut putih halus menutup bagian atas kepala
      ctx.fillStyle = colors.hair;
      ctx.beginPath();
      ctx.arc(0, -10, 95, Math.PI * 1.02, Math.PI * 1.98);
      ctx.quadraticCurveTo(46, -54, 0, -56);
      ctx.quadraticCurveTo(-46, -54, -94, -10);
      ctx.closePath();
      ctx.fill();
    }

    // Wajah (mata, alis, blush, mulut, ekspresi)
    drawHumanFace(ctx, spec, options);

    ctx.restore();
    ctx.restore();
  }

  /**
   * Gambar Si Gembul (kucing oranye belang gendut, maskot Gang Melati).
   * Menghadap kanan (+X) di ruang lokal; mendukung `walk: true` dan `flipX: true`.
   */
  function drawGembul(ctx, spec, options) {
    const { colors } = spec;
    const { time = 0, mouth = 0, emotion = 0, walk = false, walkSpeed = 8.5, flipX = false, blinkOffset = 1.1 } = options;
    const stridePhase = time * walkSpeed;
    const stride = walk ? Math.sin(stridePhase) : 0;
    const strideVel = walk ? Math.cos(stridePhase) : 0;
    const bounce = walk ? -Math.abs(strideVel) * 8 : 0;
    const breath = Math.sin(time * 2.6) * 4;
    const tailWag = Math.sin(time * 3.2) * 18;
    const blinking = isBlinking(time, blinkOffset);

    ctx.save();
    if (flipX) {
      ctx.scale(-1, 1);
    }
    ctx.translate(0, 120 + bounce);
    ctx.scale(1.18, 1.18);

    // Ekor tebal melengkung ke atas di belakang
    drawCurvedTube(ctx, -132, 34 + breath, -210, -24 + tailWag, -172, -102 + tailWag * 0.6, 28, colors.tail);

    // Dua kaki belakang (maju ke +X saat diangkat, mendorong ke -X saat menapak)
    const backPaw1X = walk ? -88 - stride * 28 : -88;
    const backPaw1Y = walk ? 152 - Math.max(0, -strideVel) * 16 : 152;
    const backPaw2X = walk ? 46 + stride * 28 : 46;
    const backPaw2Y = walk ? 152 - Math.max(0, strideVel) * 16 : 152;
    drawRoundedTube(ctx, -84, 72, backPaw1X, backPaw1Y, 34, colors.legBack);
    drawRoundedTube(ctx, 42, 72, backPaw2X, backPaw2Y, 34, colors.legBack);

    // Badan bulat oval gemuk seperti roti tawar
    ctx.fillStyle = colors.fur;
    ctx.beginPath();
    ctx.ellipse(-20, 36 + breath, 142, 92, 0, 0, Math.PI * 2);
    ctx.fill();

    // Tiga belang oranye tua melengkung di punggung
    ctx.strokeStyle = colors.furShade;
    ctx.lineWidth = 18;
    ctx.lineCap = 'round';
    [-72, -32, 8].forEach((sx) => {
      ctx.beginPath();
      ctx.moveTo(sx, -46 + breath);
      ctx.quadraticCurveTo(sx - 12, -10 + breath, sx + 4, 20 + breath);
      ctx.stroke();
    });

    // Dua kaki depan
    const frontPaw1X = walk ? -58 + stride * 28 : -58;
    const frontPaw1Y = walk ? 158 - Math.max(0, strideVel) * 16 : 158;
    const frontPaw2X = walk ? 74 - stride * 28 : 74;
    const frontPaw2Y = walk ? 158 - Math.max(0, -strideVel) * 16 : 158;
    drawRoundedTube(ctx, -56, 78, frontPaw1X, frontPaw1Y, 34, colors.leg);
    drawRoundedTube(ctx, 72, 78, frontPaw2X, frontPaw2Y, 34, colors.leg);

    // Kepala bulat agak lebar di depan kanan
    ctx.save();
    ctx.translate(106, -16 + breath * 1.1);

    // Telinga segitiga (luar oranye, dalam pink)
    const earDrop = emotion === 3 ? 12 : 0;
    ctx.fillStyle = colors.fur;
    ctx.beginPath();
    ctx.moveTo(-48, -46);
    ctx.lineTo(-68, -110 + earDrop);
    ctx.lineTo(-10, -68);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(48, -46);
    ctx.lineTo(68, -110 + earDrop);
    ctx.lineTo(10, -68);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = colors.earInner;
    ctx.beginPath();
    ctx.moveTo(-42, -52);
    ctx.lineTo(-56, -92 + earDrop);
    ctx.lineTo(-20, -66);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(42, -52);
    ctx.lineTo(56, -92 + earDrop);
    ctx.lineTo(20, -66);
    ctx.closePath();
    ctx.fill();

    // Bulatan kepala
    ctx.fillStyle = colors.fur;
    ctx.beginPath();
    ctx.ellipse(0, 0, 82, 72, 0, 0, Math.PI * 2);
    ctx.fill();

    // Moncong krem oval
    ctx.fillStyle = colors.muzzle;
    ctx.beginPath();
    ctx.ellipse(6, 26, 46, 30, 0, 0, Math.PI * 2);
    ctx.fill();

    // Hidung segitiga pink kecil (satu-satunya tokoh yang punya hidung)
    ctx.fillStyle = colors.nose;
    ctx.beginPath();
    ctx.moveTo(-4, 10);
    ctx.lineTo(16, 10);
    ctx.lineTo(6, 22);
    ctx.closePath();
    ctx.fill();

    // Mata titik hitam / lengkung
    ctx.fillStyle = colors.eye;
    ctx.strokeStyle = colors.eye;
    ctx.lineWidth = 4.5;
    ctx.lineCap = 'round';
    const eyeR = emotion === 2 ? 10 : 8;
    if (blinking || emotion === 1) {
      ctx.beginPath();
      ctx.moveTo(-36, -6);
      ctx.quadraticCurveTo(-24, -14, -12, -6);
      ctx.moveTo(22, -6);
      ctx.quadraticCurveTo(34, -14, 46, -6);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(-24, -8, eyeR, 0, Math.PI * 2);
      ctx.arc(34, -8, eyeR, 0, Math.PI * 2);
      ctx.fill();
    }

    // Mulut / lidah pink saat bicara (mouth > 0)
    if (mouth > 0) {
      const openH = 6 + mouth * 2.4;
      ctx.fillStyle = colors.tongue;
      ctx.beginPath();
      ctx.ellipse(6, 34, 12, openH, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Kalung merah tipis + lonceng kuning bulat di leher
    drawCurvedTube(ctx, -54, 58, 0, 74, 54, 58, 12, colors.collar);
    ctx.fillStyle = colors.bell;
    ctx.beginPath();
    ctx.arc(6, 76, 14, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
    ctx.restore();
  }

  /**
   * Render satu karakter ke canvas 2D (opsional `clear: false` untuk scene multi-karakter).
   */
  function drawCharacter(ctx, characterId, options) {
    const opts = options || {};
    const id = CHARACTER_SPECS[characterId] ? characterId : 'raka';
    const spec = CHARACTER_SPECS[id];
    const width = ctx.canvas.width;
    const height = ctx.canvas.height;
    const centerX = opts.x !== undefined ? opts.x : width * 0.5;
    const centerY = opts.y !== undefined ? opts.y : height * 0.48;
    const customScale = opts.scale !== undefined ? opts.scale : 1;

    ctx.save();
    if (opts.clear !== false) {
      ctx.clearRect(0, 0, width, height);
    }
    ctx.translate(centerX, centerY);
    ctx.scale(customScale, customScale);

    if (id === 'gembul') {
      drawGembul(ctx, spec, opts);
    } else {
      drawHumanCharacter(ctx, spec, opts);
    }
    ctx.restore();
  }

  /**
   * Render beberapa karakter sekaligus dalam satu frame (mis. Raka jalan bareng Dimas).
   */
  function drawSceneCharacters(ctx, actors, globalTime) {
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    for (let i = 0; i < actors.length; i += 1) {
      const actor = actors[i];
      drawCharacter(ctx, actor.id, {
        ...actor,
        time: (typeof actor.time === 'number' ? actor.time : globalTime) + (actor.phaseOffset || 0),
        clear: false,
      });
    }
  }

  global.GangMelatiCharacters = {
    specs: CHARACTER_SPECS,
    ids: Object.keys(CHARACTER_SPECS),
    drawCharacter,
    drawSceneCharacters,
  };
})(window);
