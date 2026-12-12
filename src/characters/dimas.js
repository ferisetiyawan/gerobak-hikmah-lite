/* Rigged SVG Module: Dimas (character/dimas.md)
 * Skala 5.3 | Flat 2D Explainer Style | No Outlines (stroke="none")
 */
(function (global) {
  'use strict';

  const SVG_NS = 'http://www.w3.org/2000/svg';

  const EXPRESSIONS = {
    netral: {
      label: 'Netral Percaya Diri',
      eyebrows: [
        'M184,154 C190,149 198,149 204,154',
        'M224,154 C230,149 238,149 244,154',
      ],
      eyesMode: 'dot',
      eyeRadius: 6.5,
      blushOpacity: 0.35,
      mouthType: 'line',
      mouthPath: 'M202,202 C210,208 220,208 226,201',
      tears: false,
      headTilt: -1,
      headDrop: 0,
      shoulderDrop: 0,
      handsBehind: false,
    },
    pamer: {
      label: 'Pamer / Sombong',
      eyebrows: [
        'M184,157 C190,154 198,154 204,157',
        'M224,148 C230,141 238,141 244,148',
      ],
      eyesMode: 'half-closed',
      eyeRadius: 6.5,
      blushOpacity: 0.3,
      mouthType: 'line',
      mouthPath: 'M202,204 C212,207 222,203 228,197',
      tears: false,
      headTilt: -3,
      headDrop: -2,
      shoulderDrop: 0,
      handsBehind: false,
    },
    senang: {
      label: 'Senang',
      eyebrows: [
        'M184,150 C190,144 198,144 204,150',
        'M224,150 C230,144 238,144 244,150',
      ],
      eyesMode: 'dot',
      eyeRadius: 6.5,
      blushOpacity: 0.42,
      mouthType: 'line',
      mouthPath: 'M199,199 C209,212 221,212 230,199',
      tears: false,
      headTilt: 0,
      headDrop: 0,
      shoulderDrop: 0,
      handsBehind: false,
    },
    kesepian: {
      label: 'Kesepian',
      eyebrows: [
        'M184,157 C190,156 198,153 204,150',
        'M224,150 C230,153 238,156 244,157',
      ],
      eyesMode: 'look-down',
      eyeRadius: 6.2,
      blushOpacity: 0.22,
      mouthType: 'line',
      mouthPath: 'M203,204 C210,204 218,204 225,204',
      tears: false,
      headTilt: 3,
      headDrop: 5,
      shoulderDrop: 6,
      handsBehind: false,
    },
    kaget: {
      label: 'Kaget',
      eyebrows: [
        'M184,144 C190,137 198,137 204,144',
        'M224,144 C230,137 238,137 244,144',
      ],
      eyesMode: 'dot',
      eyeRadius: 8.2,
      blushOpacity: 0.35,
      mouthType: 'fill',
      mouthPath: 'M214,195 C221,195 224,200 224,205 C224,211 220,215 214,215 C208,215 204,211 204,205 C204,200 207,195 214,195 Z',
      tears: false,
      headTilt: 0,
      headDrop: -3,
      shoulderDrop: 0,
      handsBehind: false,
    },
    menyesal: {
      label: 'Menyesal',
      eyebrows: [
        'M184,158 C191,156 198,152 204,148',
        'M224,148 C230,152 237,156 244,158',
      ],
      eyesMode: 'look-down',
      eyeRadius: 6.2,
      blushOpacity: 0.48,
      mouthType: 'line',
      mouthPath: 'M203,206 C210,202 218,202 225,206',
      tears: false,
      headTilt: 5,
      headDrop: 10,
      shoulderDrop: 4,
      handsBehind: true,
    },
    menangis: {
      label: 'Menangis',
      eyebrows: [
        'M184,158 C191,156 198,152 204,148',
        'M224,148 C230,152 237,156 244,158',
      ],
      eyesMode: 'dot',
      eyeRadius: 6.5,
      blushOpacity: 0.45,
      mouthType: 'line',
      mouthPath: 'M201,208 C210,197 220,197 227,208',
      tears: true,
      headTilt: 3,
      headDrop: 6,
      shoulderDrop: 4,
      handsBehind: false,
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

  function createDimasRig(container) {
    const svg = el('svg', {
      viewBox: '0 0 400 560',
      width: '400',
      height: '560',
      class: 'character-svg character-dimas',
      role: 'img',
      'aria-label': 'Dimas (Scale 5.3)',
    });

    const legBack = el('g', { class: 'leg-back', style: 'transform-origin: 196px 370px;' }, [
      el('path', {
        d: 'M186,368 C176,412 174,462 176,506 C177,517 192,520 200,519 C208,518 210,508 207,498 C202,460 204,414 212,370 Z',
        fill: '#627187',
        stroke: 'none',
      }),
      el('path', {
        d: 'M170,507 C170,498 184,496 198,500 C208,502 208,516 196,519 C182,522 170,516 170,507 Z',
        fill: '#627187',
        stroke: 'none',
      }),
    ]);

    const legFront = el('g', { class: 'leg-front', style: 'transform-origin: 220px 370px;' }, [
      el('path', {
        d: 'M232,370 C238,416 238,464 234,506 C233,516 216,518 210,508 C206,496 210,456 208,372 Z',
        fill: '#7a8aa0',
        stroke: 'none',
      }),
      el('path', {
        d: 'M210,509 C210,500 226,496 242,500 C252,503 252,517 240,520 C224,522 210,518 210,509 Z',
        fill: '#7a8aa0',
        stroke: 'none',
      }),
    ]);

    const armBack = el('g', { class: 'arm-back', style: 'transform-origin: 174px 250px;' }, [
      el('path', {
        d: 'M168,244 C142,268 132,314 140,352 C143,362 159,360 159,348 C155,316 162,282 180,260 Z',
        fill: '#dfdcd0',
        stroke: 'none',
      }),
      el('circle', { cx: 150, cy: 358, r: 14, fill: '#dfb284', stroke: 'none' }),
    ]);

    const torso = el('g', { class: 'torso', style: 'transform-origin: 202px 370px;' }, [
      el('path', {
        d: 'M166,234 C182,226 224,226 238,234 C256,262 262,326 254,370 C248,384 156,384 150,370 C142,326 148,262 166,234 Z',
        fill: '#f4f2ea',
        stroke: 'none',
      }),
      el('path', {
        d: 'M166,234 C172,231 180,229 188,228 C172,268 170,334 180,382 C168,382 154,380 150,370 C142,326 148,262 166,234 Z',
        fill: '#dfdcd0',
        stroke: 'none',
      }),
      el('path', {
        d: 'M192,230 L212,256 L230,230',
        fill: 'none',
        stroke: '#c9c4b6',
        'stroke-width': 5,
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
      }),
    ]);

    const armFront = el('g', { class: 'arm-front', style: 'transform-origin: 236px 250px;' }, [
      el('path', {
        d: 'M242,244 C270,270 278,318 270,356 C268,367 250,365 250,352 C254,320 248,284 228,260 Z',
        fill: '#f4f2ea',
        stroke: 'none',
      }),
      el('circle', { cx: 260, cy: 362, r: 14.5, fill: '#efc59a', stroke: 'none' }),
    ]);

    const hair = el('g', { class: 'hair' }, [
      el('path', {
        d: 'M128,166 C126,120 158,92 202,92 C248,92 276,122 271,164 C264,144 246,124 218,120 C192,134 162,146 134,158 C131,162 130,165 128,166 Z',
        fill: '#1f1f1f',
        stroke: 'none',
      }),
    ]);

    const blushLeft = el('ellipse', { cx: 182, cy: 190, rx: 13, ry: 7.5, fill: '#e07a5f', opacity: 0.35, stroke: 'none' });
    const blushRight = el('ellipse', { cx: 248, cy: 190, rx: 13, ry: 7.5, fill: '#e07a5f', opacity: 0.35, stroke: 'none' });
    const blush = el('g', { class: 'blush' }, [blushLeft, blushRight]);

    const eyeLeftDot = el('circle', { cx: 194, cy: 172, r: 6.5, fill: '#2b2b2b', stroke: 'none' });
    const eyeRightDot = el('circle', { cx: 234, cy: 172, r: 6.5, fill: '#2b2b2b', stroke: 'none' });
    const eyeLeftArc = el('path', { d: 'M186,172 C191,177 198,177 203,172', fill: 'none', stroke: '#2b2b2b', 'stroke-width': 3.4, 'stroke-linecap': 'round', opacity: 0 });
    const eyeRightArc = el('path', { d: 'M226,172 C231,177 238,177 243,172', fill: 'none', stroke: '#2b2b2b', 'stroke-width': 3.4, 'stroke-linecap': 'round', opacity: 0 });
    const tearLeft = el('path', { d: 'M193,182 C189,192 189,202 194,204 C199,206 201,196 196,182 Z', fill: '#7fc8f8', opacity: 0, stroke: 'none' });
    const tearRight = el('path', { d: 'M234,182 C230,192 230,202 235,204 C240,206 242,196 237,182 Z', fill: '#7fc8f8', opacity: 0, stroke: 'none' });
    const eyes = el('g', { class: 'eyes', style: 'transform-origin: 214px 172px;' }, [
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
    const mouth = el('g', { class: 'mouth', style: 'transform-origin: 214px 202px;' }, [mouthShape]);

    const headGroup = el('g', { class: 'head-group', style: 'transform-origin: 200px 234px;' }, [
      el('circle', { cx: 200, cy: 168, r: 71, fill: '#efc59a', stroke: 'none' }),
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
      if (isBlink) {
        eyeLeftDot.setAttribute('opacity', '0');
        eyeRightDot.setAttribute('opacity', '0');
        eyeLeftArc.setAttribute('opacity', '1');
        eyeRightArc.setAttribute('opacity', '1');
        eyeLeftArc.setAttribute('d', 'M186,172 C191,177 198,177 203,172');
        eyeRightArc.setAttribute('d', 'M226,172 C231,177 238,177 243,172');
        return;
      }

      if (expr.eyesMode === 'half-closed') {
        eyeLeftDot.setAttribute('opacity', '0.35');
        eyeRightDot.setAttribute('opacity', '0.35');
        eyeLeftArc.setAttribute('opacity', '1');
        eyeRightArc.setAttribute('opacity', '1');
        eyeLeftArc.setAttribute('d', 'M186,170 L202,170');
        eyeRightArc.setAttribute('d', 'M226,170 L242,170');
      } else {
        eyeLeftDot.setAttribute('opacity', '1');
        eyeRightDot.setAttribute('opacity', '1');
        eyeLeftArc.setAttribute('opacity', '0');
        eyeRightArc.setAttribute('opacity', '0');
        const eyeY = expr.eyesMode === 'look-down' ? 176 : 172;
        eyeLeftDot.setAttribute('cy', String(eyeY));
        eyeRightDot.setAttribute('cy', String(eyeY));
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
        global.gsap.to(torso, {
          y: expr.shoulderDrop,
          duration: 0.28,
          ease: 'power2.out',
        });
        global.gsap.to(armFront, {
          rotation: expr.handsBehind ? 18 : 0,
          x: expr.handsBehind ? -18 : 0,
          duration: 0.3,
          ease: 'power2.out',
        });
        global.gsap.to(armBack, {
          rotation: expr.handsBehind ? -14 : 0,
          x: expr.handsBehind ? 14 : 0,
          duration: 0.3,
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
        .to(torso, { scaleY: 1.014, y: -2, duration: 1.5, ease: 'sine.inOut' }, 0)
        .to(headGroup, { y: -2.5, rotation: -1.1, duration: 1.5, ease: 'sine.inOut' }, 0)
        .to(armFront, { rotation: -1.8, duration: 1.5, ease: 'sine.inOut' }, 0)
        .to(armBack, { rotation: 1.8, duration: 1.5, ease: 'sine.inOut' }, 0);

      blinkTimeline = global.gsap.timeline({ repeat: -1, repeatDelay: 3.3 });
      blinkTimeline
        .call(() => applyEyeMode(true), null, 0)
        .to({}, { duration: 0.13 })
        .call(() => applyEyeMode(false));
    }

    return {
      id: 'dimas',
      name: 'Dimas',
      scale: 5.3,
      svg,
      expressions: Object.entries(EXPRESSIONS).map(([id, v]) => ({ id, label: v.label })),
      parts: { root, torso, headGroup, hair, eyebrows, eyes, blush, mouth, armFront, armBack, legFront, legBack },
      setExpression,
      setIdle,
    };
  }

  global.CharacterDimas = {
    create: createDimasRig,
    expressions: EXPRESSIONS,
  };
})(window);
