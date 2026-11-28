/* oversight bodies — do they know? */
MOTION.scene({ id: 's7',
  draw(t, lt, ctx) {
    const { X, P, E } = ctx;
    BG(ctx, t, 7); HEADER(ctx, t);
    const items = [
      [WS(ctx, 'l10', 1), 'الجهات المعنية', P.sky, 'b'],
      [WS(ctx, 'l10', 4), 'الجهات المختصة', P.lav, 'c'],
      [WS(ctx, 'l10', 7), 'جهة الرقابة', P.acc, 'e'],
    ];
    const tK = WS(ctx, 'l10', 8);
    const shrink = E.cubicInOut(CL((t - tK + 0.2) / 0.5));
    items.forEach(([s, label, c, ic], i) => {
      const k = POP(ctx, t, s - 0.12, 0.45);
      if (k < 0.01) return;
      const y = LERP(420 + i * 210, 380 + i * 150, shrink), sc = LERP(1, 0.78, shrink);
      X.save(); X.translate(540, y); X.scale(sc, sc);
      CARD(ctx, 0, 0, 780, 170, k, c);
      X.save(); X.scale(k, k);
      X.fillStyle = c; X.beginPath(); X.arc(260, 0, 56, 0, 6.283); X.fill();
      if (ic === 'b') BUILDING(ctx, 260, 6, 70, '#fff', 1);
      else if (ic === 'c') { X.fillStyle = '#fff'; rr(X, 228, -22, 64, 48, 8); X.fill(); X.strokeStyle = '#fff'; X.lineWidth = 6; rr(X, 246, -34, 28, 16, 5); X.stroke(); }
      else { X.fillStyle = '#fff'; X.beginPath(); X.ellipse(260, 0, 38, 22, 0, 0, 6.283); X.fill(); X.fillStyle = c; X.beginPath(); X.arc(260, 0, 12, 0, 6.283); X.fill(); }
      ctx.text(X, label, -40, 0, { family: 'display', size: 70, color: P.ink });
      X.restore(); X.restore();
    });
    // magnifier scanning a plot: "do they know?"
    const mk = CL((t - tK + 0.1) / 0.4);
    if (mk > 0) {
      X.save(); X.globalAlpha = mk; X.translate(540, 1030); X.scale(0.42, 0.42); PLOT(ctx, 0, 0, 620, 420, 1, { highlight: 4, dims: false }); X.restore();
      const a = (t - tK) * 2.2;
      X.save(); X.globalAlpha = mk; MAGNIFIER(X, 540 + Math.cos(a) * 110, 1010 + Math.sin(a * 1.3) * 50, 170, P.ink); X.restore();
      QMARK(ctx, 830, 960, 160, P.acc, POP(ctx, t, WS(ctx, 'l10', -1) - 0.1), Math.sin(t * 4) * 0.2);
      QMARK(ctx, 250, 980, 120, P.sky, POP(ctx, t, WS(ctx, 'l10', -1)), -Math.sin(t * 4) * 0.2);
    }
    CAPTION(ctx, t, ['l10']);
  } });
