/* "they said it's normal" → "normal?? I want to understand" → outro */
MOTION.scene({ id: 's8',
  draw(t, lt, ctx) {
    const { X, P, E } = ctx;
    BG(ctx, t, 8);
    const tN = WS(ctx, 'l11', -1), tK = WS(ctx, 'l12', 0), tU = WS(ctx, 'l12', 2);
    const tEnd = VO(ctx, 'l12').words.slice(-1)[0].e || tU + 0.8;
    const outro = E.cubicInOut(CL((t - tEnd - 0.4) / 0.7));
    HEADER(ctx, t, 1 - outro);
    // asking: phone/chat bubbles
    const a1 = POP(ctx, t, WS(ctx, 'l11', 3) - 0.1) * (1 - CL((t - tK + 0.3) / 0.3));
    if (a1 > 0.01) {
      X.save(); X.translate(640, 520); X.scale(a1, a1);
      X.fillStyle = P.sky; rr(X, -260, -80, 520, 160, 50); X.fill();
      X.beginPath(); X.moveTo(180, 70); X.lineTo(250, 130); X.lineTo(120, 75); X.fill();
      ctx.text(X, 'سألت عن الموضوع', 0, 0, { family: 'display', size: 62, color: '#fff' });
      X.restore();
    }
    // "عادي." reply bubble with a shrug-like flat gesture
    const a2 = POP(ctx, t, tN - 0.1) * (1 - CL((t - tK + 0.1) / 0.25));
    if (a2 > 0.01) {
      X.save(); X.translate(420, 800); X.scale(a2, a2);
      X.fillStyle = '#fff'; X.shadowColor = 'rgba(31,42,68,.18)'; X.shadowBlur = 26; rr(X, -220, -90, 440, 180, 60); X.fill(); X.shadowColor = 'transparent';
      X.beginPath(); X.moveTo(-160, 80); X.lineTo(-230, 150); X.lineTo(-90, 85); X.fill();
      ctx.text(X, 'عادي', 0, 0, { family: 'display', size: 110, color: P.mut });
      X.restore();
    }
    // "كيف عادي؟؟" slam
    const k1 = ctx.at(t, tK - 0.08, tK + 0.3, 'backOut') * (1 - outro);
    if (k1 > 0.01) {
      X.save(); X.translate(540, 640); X.scale(1.8 - 0.8 * k1, 1.8 - 0.8 * k1); X.rotate(Math.sin((t - tK) * 18) * 0.06 * Math.exp(-(t - tK) * 3));
      X.globalAlpha = CL(k1 * 2);
      ctx.text(X, 'كيف عادي؟؟', 0, 0, { family: 'display', size: 170, color: P.acc, stroke: { width: 12, color: '#fff' } });
      X.restore();
      [[200, 420, P.hi], [880, 460, P.sky], [170, 880, P.pink], [900, 860, P.lav]].forEach(([x, y, c], i) => QMARK(ctx, x, y + Math.sin(t * 4 + i) * 16, 150, c, POP(ctx, t, tK + i * 0.08) * (1 - outro), Math.sin(t * 3 + i) * 0.3));
      const k2 = ctx.at(t, tU - 0.08, tU + 0.4, 'expoOut') * (1 - outro);
      if (k2 > 0) {
        const L = ctx.text.layout(X, 'ابغى افهم', { family: 'display', size: 130 });
        ctx.text.drawLayout(X, L, 540, 830, { perWord: i => { const q = ctx.at(t, WS(ctx, 'l12', 2 + i) - 0.08, WS(ctx, 'l12', 2 + i) + 0.4, 'expoOut'); return { clipUp: 1, dy: (1 - q) * 150, color: P.ink, alpha: 1 - outro }; } });
        X.fillStyle = P.hi; X.globalAlpha = 1 - outro; rr(X, 540 - 260 * k2, 1000, 520 * k2, 16, 8); X.fill(); X.globalAlpha = 1;
      }
    }
    // outro: plot + title
    if (outro > 0) {
      X.save(); X.globalAlpha = outro;
      PLOT(ctx, 540, 760, 560, 440, outro, { highlight: 4 });
      PIN(ctx, 540, 860 - 200 * (1 - E.bounceOut(CL((t - tEnd - 0.9) / 0.5))), 100, P.acc, CL((t - tEnd - 0.9) / 0.1));
      QMARK(ctx, 760, 520, 150, P.acc, POP(ctx, t, tEnd + 1.2), Math.sin(t * 3) * 0.2);
      const L = ctx.text.layout(X, 'الأراضي السكنية', { family: 'display', size: 140, maxWidth: 950 });
      ctx.text.drawLayout(X, L, 540, 1110, { perWord: i => { const q = ctx.at(t, tEnd + 0.6 + i * 0.15, tEnd + 1.2 + i * 0.15, 'expoOut'); return { clipUp: 1, dy: (1 - q) * 160, color: i ? P.acc : P.ink }; } });
      X.restore();
    }
    if (outro < 0.5) CAPTION(ctx, t, ['l11', 'l12']);
  } });
