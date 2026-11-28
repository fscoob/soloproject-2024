/* how do I benefit / apply? — I'm eligible */
MOTION.scene({ id: 's5',
  draw(t, lt, ctx) {
    const { X, P, E } = ctx;
    BG(ctx, t, 5); HEADER(ctx, t);
    const tB = WS(ctx, 'l7', 4), tA = WS(ctx, 'l7', 6), tE = WS(ctx, 'l8', 3);
    // clipboard form
    const ck = POP(ctx, t, ctx.scene.start + 0.05, 0.5);
    const eOut = 1 - 0.25 * E.cubicInOut(CL((t - tE + 0.6) / 0.5));
    X.save(); X.translate(540, 760); X.scale(ck * eOut, ck * eOut); X.rotate(-0.04 + Math.sin(lt * 1.3) * 0.02);
    X.fillStyle = P.lav; rr(X, -260, -330, 520, 660, 40); X.fill();
    X.fillStyle = '#fff'; rr(X, -225, -280, 450, 580, 26); X.fill();
    X.fillStyle = P.ink; rr(X, -90, -360, 180, 70, 20); X.fill();
    // plot thumbnail inside form
    X.save(); X.translate(0, -150); X.scale(0.28, 0.28); PLOT(ctx, 0, 0, 520, 420, 1, { highlight: 4, dims: false }); X.restore();
    // form rows fill
    for (let r = 0; r < 4; r++) {
      const y = 0 + r * 70, fk = E.cubicOut(CL((t - tA - r * 0.18) / 0.35));
      X.fillStyle = '#EEF0F6'; rr(X, -180, y, 300, 34, 17); X.fill();
      if (fk > 0) { X.fillStyle = [P.sky, P.clay, P.hi, P.pink][r]; rr(X, -180, y, 300 * fk, 34, 17); X.fill(); }
      X.strokeStyle = P.mut; X.lineWidth = 4; X.strokeRect(150, y - 2, 38, 38);
      if (fk >= 1) { X.strokeStyle = P.leaf; X.lineWidth = 7; X.lineCap = 'round'; X.beginPath(); X.moveTo(156, y + 18); X.lineTo(167, y + 30); X.lineTo(184, y + 4); X.stroke(); }
    }
    X.restore();
    // floating question marks for "كيف"
    [[WS(ctx, 'l7', 4), 210, 420, P.acc], [WS(ctx, 'l7', 5), 880, 560, P.sky], [WS(ctx, 'l7', 6), 220, 1080, P.pink], [WS(ctx, 'l7', 8), 870, 1060, P.hi]].forEach(([s, x, y, c], i) => {
      const q = POP(ctx, t, s - 0.05) * (1 - CL((t - tE + 0.4) / 0.3));
      QMARK(ctx, x, y + Math.sin(t * 3 + i) * 14, 170, c, q, Math.sin(t * 2 + i) * 0.25);
    });
    // eligible badge
    const bk = POP(ctx, t, tE - 0.1, 0.5);
    if (bk > 0.01) {
      X.save(); X.translate(540, 1090); X.scale(bk, bk); X.rotate(-0.06);
      X.fillStyle = P.leaf; X.shadowColor = 'rgba(31,42,68,.2)'; X.shadowBlur = 24; rr(X, -330, -80, 660, 160, 80); X.fill(); X.shadowColor = 'transparent';
      ctx.text(X, 'مستحق الدعم', -40, 0, { family: 'display', size: 84, color: '#fff' });
      X.restore();
      CHECK(ctx, 540 + 230, 1090 - 14, 56, P.clay, bk);
      BURST(ctx, t, tE + 0.15, 540, 1090, P.leaf, 14, 260);
    }
    CAPTION(ctx, t, ['l7', 'l8']);
  } });
