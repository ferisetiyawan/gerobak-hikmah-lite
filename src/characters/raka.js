/* Rigged SVG Module: Raka (character/raka.md)
 * Skala 5.0 | Flat 2D Explainer Style | No Outlines (stroke="none")
 */
(function (global) {
  'use strict';

  const SVG_NS = 'http://www.w3.org/2000/svg';

  const EXPRESSIONS = {
    netral: {
      label: 'Netral',
      eyebrows: [
        'M156,177 C162,172 170,172 176,177',
        'M196,177 C202,172 210,172 216,177',
      ],
      eyesMode: 'dot',
      eyeRadius: 6.5,
      blushOpacity: 0.35,
      mouthType: 'line',
      mouthPath: 'M175,224 C183,225 191,225 199,224',
      tears: false,
      headTilt: 0,
      headDrop: 0,
    },
    senang: {
      label: 'Senang',
      eyebrows: [
        'M156,173 C162,167 170,167 176,173',
        'M196,173 C202,167 210,167 216,173',
      ],
      eyesMode: 'dot',
      eyeRadius: 6.5,
      blushOpacity: 0.42,
      mouthType: 'line',
      mouthPath: 'M172,221 C182,232 194,232 203,221',
      tears: false,
      headTilt: -1.5,
      headDrop: 0,
    },
    ketawa: {
      label: 'Ketawa Mengejek',
      eyebrows: [
        'M155,172 L177,181',
        'M195,181 L217,172',
      ],
      eyesMode: 'squint-arc',
      eyeRadius: 6.5,
      blushOpacity: 0.4,
      mouthType: 'fill',
      mouthPath: 'M169,218 C180,215 195,215 206,218 C205,237 195,244 187,244 C178,244 170,237 169,218 Z',
      tears: false,
      headTilt: 4,
      headDrop: -2,
    },
    sedih: {
      label: 'Sedih',
      eyebrows: [
        'M155,180 C162,179 169,175 176,170',
        'M196,170 C203,175 210,179 217,180',
      ],
      eyesMode: 'dot',
      eyeRadius: 6.5,
      blushOpacity: 0.25,
      mouthType: 'line',
      mouthPath: 'M174,230 C182,220 193,220 201,230',
      tears: false,
      headTilt: 2,
      headDrop: 3,
    },
    menangis: {
      label: 'Menangis',
      eyebrows: [
        'M155,180 C162,179 169,175 176,169',
        'M196,169 C203,175 210,179 217,180',
      ],
      eyesMode: 'dot',
      eyeRadius: 6.5,
      blushOpacity: 0.45,
      mouthType: 'line',
      mouthPath: 'M173,231 C182,219 194,219 202,231',
      tears: true,
      headTilt: 2,
      headDrop: 5,
    },
    kaget: {
      label: 'Kaget',
      eyebrows: [
        'M155,167 C162,160 170,160 177,167',
        'M195,167 C202,160 210,160 217,167',
      ],
      eyesMode: 'dot',
      eyeRadius: 8.2,
      blushOpacity: 0.35,
      mouthType: 'fill',
      mouthPath: 'M187,217 C194,217 197,222 197,227 C197,233 193,237 187,237 C181,237 177,233 177,227 C177,222 180,217 187,217 Z',
      tears: false,
      headTilt: -2,
      headDrop: -3,
    },
    marah: {
      label: 'Marah / Teriak',
      eyebrows: [
        'M155,171 L178,183',
        'M194,183 L217,171',
      ],
      eyesMode: 'dot',
      eyeRadius: 6.8,
      blushOpacity: 0.5,
      mouthType: 'fill',
      mouthPath: 'M169,218 C181,214 194,214 206,218 C207,238 197,245 187,245 C177,245 168,238 169,218 Z',
      tears: false,
      headTilt: -3,
      headDrop: 0,
    },
    malu: {
      label: 'Malu / Menyesal',
      eyebrows: [
        'M156,179 C163,177 170,174 176,170',
        'M196,170 C202,174 209,177 216,179',
      ],
      eyesMode: 'dot',
      eyeRadius: 6.2,
      blushOpacity: 0.65,
      mouthType: 'line',
      mouthPath: 'M176,225 C183,226 191,226 198,225',
      tears: false,
      headTilt: 5,
      headDrop: 9,
    },
  };

  function el(tag, attrs, children) {
    const node = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, String(v)));
    }
    if (Array.isArray(children)) {
      children.forEach((child) => node.appendChild(child));
    }
    return node;
  }

  function createRakaRig(container) {
    const svg = el('svg', {
      viewBox: '0 0 400 560',
      width: '400',
      height: '560',
      class: 'character-svg character-raka',
      role: 'img',
      'aria-label': 'Raka (Scale 5.0)',
    });

    const legBack = el('g', { class: 'leg-back', style: 'transform-origin: 204px 374px;' }, [
      el('path', {
        d: 'M214,372 C226,412 228,462 226,506 C225,517 210,520 202,519 C194,518 192,508 195,498 C200,460 198,414 190,374 Z',
        fill: '#233a61',
        stroke: 'none',
      }),
      el('path', {
        d: 'M194,507 C194,499 208,497 222,500 C231,502 232,515 222,519 C208,522 194,516 194,507 Z',
        fill: '#233a61',
        stroke: 'none',
      }),
    ]);

    const legFront = el('g', { class: 'leg-front', style: 'transform-origin: 180px 374px;' }, [
      el('path', {
        d: 'M168,374 C162,418 162,464 166,506 C167,516 184,518 190,508 C194,496 190,456 192,376 Z',
        fill: '#2f4b7c',
        stroke: 'none',
      }),
      el('path', {
        d: 'M150,509 C150,500 166,496 182,500 C192,503 192,517 180,520 C164,522 150,518 150,509 Z',
        fill: '#2f4b7c',
        stroke: 'none',
      }),
    ]);

    const armBack = el('g', { class: 'arm-back', style: 'transform-origin: 226px 266px;' }, [
      el('path', {
        d: 'M232,262 C258,284 268,326 260,362 C257,372 241,370 241,358 C245,328 238,296 220,276 Z',
        fill: '#b83223',
        stroke: 'none',
      }),
      el('circle', { cx: 250, cy: 368, r: 14, fill: '#c8925f', stroke: 'none' }),
    ]);

    const torso = el('g', { class: 'torso', style: 'transform-origin: 199px 374px;' }, [
      el('path', {
        d: 'M164,250 C178,242 220,242 234,250 C252,276 258,334 250,374 C244,388 154,388 148,374 C140,334 146,276 164,250 Z',
        fill: '#d8402f',
        stroke: 'none',
      }),
      el('path', {
        d: 'M214,245 C224,246 230,248 234,250 C252,276 258,334 250,374 C246,383 232,385 222,385 C232,342 230,282 214,245 Z',
        fill: '#b83223',
        stroke: 'none',
      }),
      el('path', {
        d: 'M188,274 L208,274 L194,306 L212,306 L178,354 L189,316 L172,316 Z',
        fill: '#ffd23f',
        stroke: 'none',
      }),
    ]);

    const armFront = el('g', { class: 'arm-front', style: 'transform-origin: 164px 266px;' }, [
      el('path', {
        d: 'M158,260 C130,284 122,328 130,366 C132,377 150,375 150,362 C146,332 152,298 172,276 Z',
        fill: '#d8402f',
        stroke: 'none',
      }),
      el('circle', { cx: 140, cy: 372, r: 14.5, fill: '#d9a374', stroke: 'none' }),
    ]);

    const hair = el('g', { class: 'hair' }, [
      el('path', {
        d: 'M132,182 C126,162 114,148 112,136 C126,138 136,144 144,144 C136,120 138,100 144,90 C158,104 166,118 172,126 C178,100 190,82 198,74 C208,94 214,110 218,124 C230,104 246,92 256,88 C254,106 248,122 246,134 C264,126 278,128 286,132 C272,146 264,158 260,168 C272,172 276,182 268,196 C262,174 248,154 226,150 C216,154 208,162 200,170 C194,158 188,150 180,148 C172,158 164,168 156,174 C152,162 146,156 140,154 C136,164 134,174 132,182 Z',
        fill: '#2b2b2b',
        stroke: 'none',
      }),
    ]);

    const blushLeft = el('ellipse', { cx: 152, cy: 212, rx: 13, ry: 7.5, fill: '#e07a5f', opacity: 0.35, stroke: 'none' });
    const blushRight = el('ellipse', { cx: 218, cy: 212, rx: 13, ry: 7.5, fill: '#e07a5f', opacity: 0.35, stroke: 'none' });
    const blush = el('g', { class: 'blush' }, [blushLeft, blushRight]);

    const eyeLeftDot = el('circle', { cx: 166, cy: 194, r: 6.5, fill: '#2b2b2b', stroke: 'none' });
    const eyeRightDot = el('circle', { cx: 206, cy: 194, r: 6.5, fill: '#2b2b2b', stroke: 'none' });
    const eyeLeftArc = el('path', { d: 'M158,195 C163,189 170,189 175,195', fill: 'none', stroke: '#2b2b2b', 'stroke-width': 3.4, 'stroke-linecap': 'round', opacity: 0 });
    const eyeRightArc = el('path', { d: 'M198,195 C203,189 210,189 215,195', fill: 'none', stroke: '#2b2b2b', 'stroke-width': 3.4, 'stroke-linecap': 'round', opacity: 0 });
    const tearLeft = el('path', { d: 'M165,204 C161,214 161,224 166,226 C171,228 173,218 168,204 Z', fill: '#7fc8f8', opacity: 0, stroke: 'none' });
    const tearRight = el('path', { d: 'M206,204 C202,214 202,224 207,226 C212,228 214,218 209,204 Z', fill: '#7fc8f8', opacity: 0, stroke: 'none' });
    const eyes = el('g', { class: 'eyes', style: 'transform-origin: 186px 194px;' }, [
      eyeLeftDot,
      eyeRightDot,
      eyeLeftArc,
      eyeRightArc,
      tearLeft,
      tearRight,
    ]);

    const browLeft = el('path', { d: EXPRESSIONS.netral.eyebrows[0], fill: 'none', stroke: '#2b2b2b', 'stroke-width': 3.2, 'stroke-linecap': 'round' });
    const browRight = el('path', { d: EXPRESSIONS.netral.eyebrows[1], fill: 'none', stroke: '#2b2b2b', 'stroke-width': 3.2, 'stroke-linecap': 'round' });
    const eyebrows = el('g', { class: 'eyebrows' }, [browLeft, browRight]);

    const mouthShape = el('path', { d: EXPRESSIONS.netral.mouthPath, fill: 'none', stroke: '#2b2b2b', 'stroke-width': 3.4, 'stroke-linecap': 'round' });
    const mouth = el('g', { class: 'mouth', style: 'transform-origin: 187px 224px;' }, [mouthShape]);

    const headGroup = el('g', { class: 'head-group', style: 'transform-origin: 200px 250px;' }, [
      el('circle', { cx: 200, cy: 190, r: 68, fill: '#d9a374', stroke: 'none' }),
      hair,
      blush,
      eyes,
      eyebrows,
      mouth,
    ]);

    const root = el('g', { class: 'root', style: 'transform-origin: 200px 520px;' }, [
      legBack,
      legFront,
      armBack,
      torso,
      armFront,
      headGroup,
    ]);

    svg.appendChild(root);
    if (container) {
      container.appendChild(svg);
    }

    let currentExpression = 'netral';
    let idleTimeline = null;
    let blinkTimeline = null;

    function applyEyeMode(isBlink) {
      const expr = EXPRESSIONS[currentExpression] || EXPRESSIONS.netral;
      const showArc = isBlink || expr.eyesMode === 'squint-arc';
      eyeLeftDot.setAttribute('opacity', showArc ? '0' : '1');
      eyeRightDot.setAttribute('opacity', showArc ? '0' : '1');
      eyeLeftArc.setAttribute('opacity', showArc ? '1' : '0');
      eyeRightArc.setAttribute('opacity', showArc ? '1' : '0');
      if (isBlink && expr.eyesMode !== 'squint-arc') {
        eyeLeftArc.setAttribute('d', 'M158,194 C163,199 170,199 175,194');
        eyeRightArc.setAttribute('d', 'M198,194 C203,199 210,199 215,194');
      } else {
        eyeLeftArc.setAttribute('d', 'M158,195 C163,189 170,189 175,195');
        eyeRightArc.setAttribute('d', 'M198,195 C203,189 210,189 215,195');
      }
    }

    function setExpression(name) {
      const expr = EXPRESSIONS[name] || EXPRESSIONS.netral;
      currentExpression = EXPRESSIONS[name] ? name : 'netral';

      browLeft.setAttribute('d', expr.eyebrows[0]);
      browRight.setAttribute('d', expr.eyebrows[1]);
      eyeLeftDot.setAttribute('r', String(expr.eyeRadius));
      eyeRightDot.setAttribute('r', String(expr.eyeRadius));
      blushLeft.setAttribute('opacity', String(expr.blushOpacity));
      blushRight.setAttribute('opacity', String(expr.blushOpacity));
      tearLeft.setAttribute('opacity', expr.tears ? '1' : '0');
      tearRight.setAttribute('opacity', expr.tears ? '1' : '0');

      mouthShape.setAttribute('d', expr.mouthPath);
      if (expr.mouthType === 'fill') {
        mouthShape.setAttribute('fill', '#7a2a22');
        mouthShape.setAttribute('stroke', 'none');
      } else {
        mouthShape.setAttribute('fill', 'none');
        mouthShape.setAttribute('stroke', '#2b2b2b');
      }

      applyEyeMode(false);

      if (global.gsap) {
        global.gsap.to(headGroup, {
          rotation: expr.headTilt,
          y: expr.headDrop,
          duration: 0.28,
          ease: 'power2.out',
        });
      }
    }

    function setIdle(enabled) {
      if (!global.gsap) {
        return;
      }
      if (idleTimeline) {
        idleTimeline.kill();
        idleTimeline = null;
      }
      if (blinkTimeline) {
        blinkTimeline.kill();
        blinkTimeline = null;
      }

      if (!enabled) {
        global.gsap.to([torso, headGroup, armFront, armBack], {
          y: 0,
          rotation: 0,
          scaleY: 1,
          duration: 0.25,
          ease: 'power2.out',
        });
        applyEyeMode(false);
        return;
      }

      idleTimeline = global.gsap.timeline({ repeat: -1, yoyo: true });
      idleTimeline
        .to(torso, { scaleY: 1.015, y: -2, duration: 1.35, ease: 'sine.inOut' }, 0)
        .to(headGroup, { y: -3, rotation: 1.4, duration: 1.35, ease: 'sine.inOut' }, 0)
        .to(armFront, { rotation: 2.2, duration: 1.35, ease: 'sine.inOut' }, 0)
        .to(armBack, { rotation: -2.0, duration: 1.35, ease: 'sine.inOut' }, 0);

      blinkTimeline = global.gsap.timeline({ repeat: -1, repeatDelay: 2.9 });
      blinkTimeline
        .call(() => applyEyeMode(true), null, 0)
        .to({}, { duration: 0.13 })
        .call(() => applyEyeMode(false));
    }

    return {
      id: 'raka',
      name: 'Raka',
      scale: 5.0,
      svg,
      expressions: Object.entries(EXPRESSIONS).map(([id, v]) => ({ id, label: v.label })),
      parts: { root, torso, headGroup, hair, eyebrows, eyes, blush, mouth, armFront, armBack, legFront, legBack },
      setExpression,
      setIdle,
    };
  }

  global.CharacterRaka = {
    create: createRakaRig,
    expressions: EXPRESSIONS,
  };
})(window);
