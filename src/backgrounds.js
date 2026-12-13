/* Gang Melati — Bright Stylized 2D Vector Background & Prop Library (1080x1920)
 * Desain cerah, bersih, tanpa outline hitam, cocok untuk kartun 2D explainer Indonesia.
 */
(function (global) {
  'use strict';

  const W = 1080;
  const H = 1920;

  function drawPottedPlant(ctx, x, y, scale) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale || 1, scale || 1);

    // Daun hijau cerah berlapis
    ctx.fillStyle = '#3c8d56';
    ctx.beginPath();
    ctx.ellipse(-28, -56, 22, 46, -0.45, 0, Math.PI * 2);
    ctx.ellipse(28, -56, 22, 46, 0.45, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#55b56d';
    ctx.beginPath();
    ctx.ellipse(0, -72, 24, 52, 0, 0, Math.PI * 2);
    ctx.fill();

    // Pot terakota hangat
    ctx.fillStyle = '#c8643c';
    ctx.beginPath();
    ctx.moveTo(-40, -18);
    ctx.lineTo(40, -18);
    ctx.lineTo(30, 44);
    ctx.lineTo(-30, 44);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#dc7950';
    ctx.beginPath();
    ctx.roundRect(-46, -28, 92, 18, 8);
    ctx.fill();

    ctx.restore();
  }

  function drawCloud(ctx, x, y, scale) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale || 1, scale || 1);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
    ctx.beginPath();
    ctx.arc(-44, 10, 34, 0, Math.PI * 2);
    ctx.arc(0, -6, 46, 0, Math.PI * 2);
    ctx.arc(48, 10, 32, 0, Math.PI * 2);
    ctx.roundRect(-52, 6, 108, 38, 19);
    ctx.fill();
    ctx.restore();
  }

  function drawEsDawetCart(ctx, x, y, scale) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale || 1, scale || 1);

    // Tiang payung
    ctx.fillStyle = '#7a5232';
    ctx.fillRect(-6, -150, 12, 160);

    // Payung oranye-merah (#e45b3a) dengan strip krem (#fff6dc)
    ctx.fillStyle = '#e45b3a';
    ctx.beginPath();
    ctx.moveTo(-155, -130);
    ctx.quadraticCurveTo(0, -240, 155, -130);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#fff6dc';
    ctx.beginPath();
    ctx.moveTo(-55, -130);
    ctx.quadraticCurveTo(0, -225, 55, -130);
    ctx.closePath();
    ctx.fill();

    // Badan gerobak hijau cerah (#3f9d5a)
    ctx.fillStyle = '#3f9d5a';
    ctx.beginPath();
    ctx.roundRect(-122, 0, 244, 138, 14);
    ctx.fill();

    // Papan nama ES DAWET (#fff6dc + #c2452d)
    ctx.fillStyle = '#fff6dc';
    ctx.beginPath();
    ctx.roundRect(-92, 20, 184, 48, 8);
    ctx.fill();
    ctx.fillStyle = '#c2452d';
    ctx.font = '900 28px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('ES DAWET', 0, 54);

    // Toples kaca cendol hijau (#6fbf73)
    [-58, 52].forEach((jx) => {
      ctx.fillStyle = 'rgba(220, 245, 255, 0.72)';
      ctx.beginPath();
      ctx.roundRect(jx - 26, -54, 52, 54, 8);
      ctx.fill();
      ctx.fillStyle = '#6fbf73';
      ctx.beginPath();
      ctx.roundRect(jx - 20, -34, 40, 30, 5);
      ctx.fill();
    });

    // Roda gerobak (#3b3b3b)
    ctx.fillStyle = '#3b3b3b';
    ctx.beginPath();
    ctx.arc(-72, 148, 36, 0, Math.PI * 2);
    ctx.arc(72, 148, 36, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#9aa3b2';
    ctx.beginPath();
    ctx.arc(-72, 148, 12, 0, Math.PI * 2);
    ctx.arc(72, 148, 12, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  /**
   * Teras rumah Raka yang hangat, cerah oleh lampu teras & cahaya jendela kuning.
   */
  function drawTerasRumah(ctx, time, warmBoost) {
    // Langit malam biru indigo cerah (tidak gelap pekat)
    const sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, '#1a2b52');
    sky.addColorStop(0.5, '#273c6b');
    sky.addColorStop(1, '#23314d');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);

    // Dinding rumah krem hangat (bernuansa senja/malam lembut)
    ctx.fillStyle = '#485470';
    ctx.fillRect(0, 220, W, 1080);

    // Aksen dinding bawah bata/krem
    ctx.fillStyle = '#5c6885';
    ctx.fillRect(0, 960, W, 340);

    // Atap kanopi teras terakota
    ctx.fillStyle = '#9e4736';
    ctx.beginPath();
    ctx.moveTo(0, 220);
    ctx.lineTo(W, 220);
    ctx.lineTo(W, 130);
    ctx.lineTo(0, 130);
    ctx.closePath();
    ctx.fill();

    // Pintu kayu hangat
    ctx.fillStyle = '#6f482c';
    ctx.beginPath();
    ctx.roundRect(96, 360, 290, 940, [14, 14, 0, 0]);
    ctx.fill();
    ctx.fillStyle = '#825738';
    ctx.beginPath();
    ctx.roundRect(126, 405, 230, 360, 8);
    ctx.roundRect(126, 805, 230, 420, 8);
    ctx.fill();
    // Gagang pintu kuningan
    ctx.fillStyle = '#ffd23f';
    ctx.beginPath();
    ctx.arc(348, 845, 14, 0, Math.PI * 2);
    ctx.fill();

    // Jendela kanan memancarkan cahaya ruang tamu kuning cerah
    ctx.fillStyle = '#5a3a22';
    ctx.beginPath();
    ctx.roundRect(650, 410, 310, 340, 14);
    ctx.fill();
    ctx.fillStyle = '#ffe28a';
    ctx.beginPath();
    ctx.roundRect(674, 434, 124, 292, 6);
    ctx.roundRect(814, 434, 122, 292, 6);
    ctx.fill();

    // Lampu gantung teras + kolam cahaya keemasan cerah
    const glowAlpha = 0.42 + (warmBoost || 0) * 0.14 + Math.sin(time * 4) * 0.02;
    const lampGlow = ctx.createRadialGradient(540, 250, 20, 540, 420, 820);
    lampGlow.addColorStop(0, `rgba(255, 232, 150, ${glowAlpha.toFixed(3)})`);
    lampGlow.addColorStop(0.5, 'rgba(255, 204, 108, 0.18)');
    lampGlow.addColorStop(1, 'rgba(39, 60, 107, 0)');
    ctx.fillStyle = lampGlow;
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = '#3b4354';
    ctx.fillRect(534, 220, 12, 34);
    ctx.fillStyle = '#fff0a8';
    ctx.beginPath();
    ctx.arc(540, 270, 28, 0, Math.PI * 2);
    ctx.fill();

    // Lantai ubin teras krem hangat
    ctx.fillStyle = '#6c7388';
    ctx.fillRect(0, 1280, W, 640);
    ctx.fillStyle = '#7c8399';
    ctx.fillRect(0, 1280, W, 38);

    ctx.strokeStyle = 'rgba(40, 48, 70, 0.25)';
    ctx.lineWidth = 4;
    for (let y = 1350; y < H; y += 115) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }

    // Pot tanaman hijau & sandal warna cerah
    drawPottedPlant(ctx, 940, 1255, 1.35);

    ctx.fillStyle = '#4c8ed9';
    ctx.beginPath();
    ctx.ellipse(165, 1435, 48, 22, -0.25, 0, Math.PI * 2);
    ctx.ellipse(235, 1465, 48, 22, -0.12, 0, Math.PI * 2);
    ctx.fill();
  }

  /**
   * Gang Melati malam dengan rumah warna-warni, lampu jalan hangat, dan gerobak dawet.
   */
  function drawGangMelati(ctx, time, isDay) {
    const sky = ctx.createLinearGradient(0, 0, 0, H);
    if (isDay) {
      sky.addColorStop(0, '#62b8f5');
      sky.addColorStop(0.6, '#b8e3ff');
      sky.addColorStop(1, '#e8f5ff');
    } else {
      sky.addColorStop(0, '#16254a');
      sky.addColorStop(0.55, '#243a6b');
      sky.addColorStop(1, '#263452');
    }
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);

    if (isDay) {
      drawCloud(ctx, 220, 230, 1.15);
      drawCloud(ctx, 820, 310, 1.35);
    } else {
      // Bulan sabit / penuh lembut & bintang kecil
      ctx.fillStyle = 'rgba(255, 246, 200, 0.85)';
      ctx.beginPath();
      ctx.arc(210, 220, 48, 0, Math.PI * 2);
      ctx.fill();
    }

    // Rumah-rumah warga Gang Melati di latar (warna cerah pastel)
    ctx.fillStyle = isDay ? '#f0d8a8' : '#3a4b6e';
    ctx.fillRect(0, 430, 290, 850);
    ctx.fillStyle = isDay ? '#d86c4f' : '#703d3b';
    ctx.beginPath();
    ctx.moveTo(0, 430);
    ctx.lineTo(320, 430);
    ctx.lineTo(250, 310);
    ctx.lineTo(0, 310);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = isDay ? '#a6d1b6' : '#314c59';
    ctx.fillRect(770, 390, 310, 890);
    ctx.fillStyle = isDay ? '#c85c42' : '#6b3b38';
    ctx.beginPath();
    ctx.moveTo(740, 390);
    ctx.lineTo(1080, 390);
    ctx.lineTo(1080, 270);
    ctx.lineTo(800, 270);
    ctx.closePath();
    ctx.fill();

    // Jendela menyala hangat saat malam
    ctx.fillStyle = isDay ? '#dff2ff' : '#ffd978';
    ctx.beginPath();
    ctx.roundRect(70, 540, 130, 150, 10);
    ctx.roundRect(850, 500, 130, 150, 10);
    ctx.fill();

    // Lampu jalan hangat
    if (!isDay) {
      const flicker = Math.sin(time * 18) > 0.78 ? 0.32 : 0.68;
      ctx.fillStyle = '#404c63';
      ctx.fillRect(830, 250, 18, 1030);
      const glow = ctx.createRadialGradient(815, 260, 12, 815, 360, 560);
      glow.addColorStop(0, `rgba(255, 224, 130, ${flicker})`);
      glow.addColorStop(1, 'rgba(255, 224, 130, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, W, H);
    }

    // Jalan paving Gang Melati
    ctx.fillStyle = isDay ? '#a8b0be' : '#333e59';
    ctx.fillRect(0, 1240, W, 680);

    // Gerobak dawet Pak Darto di latar
    drawEsDawetCart(ctx, 210, 1080, 0.9);
    drawPottedPlant(ctx, 980, 1220, 1.1);
  }

  /**
   * Depan Warung Pak Harjo dengan atap seng/terakota, rolling door, dan detail roti.
   */
  function drawWarungPakHarjo(ctx, p, isDay) {
    const sky = ctx.createLinearGradient(0, 0, 0, H);
    if (isDay) {
      sky.addColorStop(0, '#72c2fa');
      sky.addColorStop(0.55, '#ccebff');
      sky.addColorStop(1, '#e8f4fa');
    } else {
      sky.addColorStop(0, '#18274a');
      sky.addColorStop(0.6, '#23365e');
      sky.addColorStop(1, '#202b47');
    }
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);

    if (isDay) {
      drawCloud(ctx, 260, 180, 1.2);
      drawCloud(ctx, 840, 240, 1.0);
    }

    // Dinding warung krem cerah
    ctx.fillStyle = isDay ? '#f2e2c4' : '#4a5570';
    ctx.beginPath();
    ctx.roundRect(56, 260, 968, 1080, [18, 18, 0, 0]);
    ctx.fill();

    // Kanopi bergaris warung (#c85a3a & #f5e6c8)
    ctx.fillStyle = '#c85a3a';
    ctx.beginPath();
    ctx.moveTo(36, 290);
    ctx.lineTo(1044, 290);
    ctx.lineTo(1010, 420);
    ctx.lineTo(70, 420);
    ctx.closePath();
    ctx.fill();

    // Rolling door
    ctx.fillStyle = isDay ? '#8996ab' : '#5c6980';
    ctx.fillRect(140, 440, 680, 880);
    ctx.strokeStyle = isDay ? '#6d7a8f' : '#444f63';
    ctx.lineWidth = 6;
    for (let y = 490; y < 1300; y += 52) {
      ctx.beginPath();
      ctx.moveTo(140, y);
      ctx.lineTo(820, y);
      ctx.stroke();
    }

    if (!isDay) {
      // Kertas "TUTUP" miring
      ctx.save();
      ctx.translate(480, 740);
      ctx.rotate(-0.11);
      ctx.fillStyle = '#fff8e6';
      ctx.beginPath();
      ctx.roundRect(-136, -64, 272, 128, 10);
      ctx.fill();
      ctx.fillStyle = '#c93428';
      ctx.font = '900 56px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('TUTUP', 0, 20);
      ctx.restore();

      // Dua bungkus roti tergantung
      [0, 1].forEach((idx) => {
        ctx.save();
        ctx.translate(210 + idx * 76, 580);
        ctx.fillStyle = 'rgba(230, 245, 255, 0.52)';
        ctx.beginPath();
        ctx.roundRect(-28, 0, 56, 86, 12);
        ctx.fill();
        ctx.fillStyle = '#e5aa58';
        ctx.beginPath();
        ctx.roundRect(-20, 24, 40, 48, 8);
        ctx.fill();
        ctx.restore();
      });

      // Celah papan di samping kanan bawah
      ctx.fillStyle = '#090d18';
      ctx.fillRect(835, 1080, 155, 240);
      ctx.fillStyle = '#735133';
      ctx.fillRect(835, 440, 155, 640);
    }

    // Trotoar depan warung
    ctx.fillStyle = isDay ? '#9aa5b5' : '#2d3752';
    ctx.fillRect(0, 1320, W, 600);

    if (p > 0.5 && !isDay) {
      ctx.fillStyle = 'rgba(255, 224, 140, 0.06)';
      ctx.fillRect(835, 1080, 155, 240);
    }
  }

  /**
   * Kilas balik pagi cerah keemasan di depan etalase warung Pak Harjo.
   */
  function drawKilasBalikPagi(ctx) {
    const sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, '#78c9ff');
    sky.addColorStop(0.55, '#ffe7a8');
    sky.addColorStop(1, '#f0c684');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);

    // Matahari pagi cerah & awan lembut
    const sunGlow = ctx.createRadialGradient(840, 250, 20, 840, 250, 420);
    sunGlow.addColorStop(0, 'rgba(255, 250, 205, 0.95)');
    sunGlow.addColorStop(1, 'rgba(255, 232, 150, 0)');
    ctx.fillStyle = sunGlow;
    ctx.fillRect(0, 0, W, H);

    drawCloud(ctx, 250, 240, 1.25);

    // Dinding warung hangat & etalase kaca bersih
    ctx.fillStyle = '#f5e4c6';
    ctx.fillRect(80, 440, 920, 820);
    ctx.fillStyle = '#d4f0ff';
    ctx.beginPath();
    ctx.roundRect(140, 560, 460, 520, 14);
    ctx.fill();

    // Meja kayu etalase
    ctx.fillStyle = '#8b5d38';
    ctx.beginPath();
    ctx.roundRect(110, 1080, 860, 66, 10);
    ctx.fill();

    // Lantai teras cerah
    ctx.fillStyle = '#c4a47c';
    ctx.fillRect(0, 1260, W, 660);
  }

  global.GangMelatiBackgrounds = {
    drawTerasRumah,
    drawGangMelati,
    drawWarungPakHarjo,
    drawKilasBalikPagi,
    drawPottedPlant,
    drawEsDawetCart,
  };
})(window);
