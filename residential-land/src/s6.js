/* bribe: envelope with money slides under the table → forbidden */
MOTION.scene({ id: 's6',
  draw(t, lt, ctx) {
    const { X, P, E } = ctx;
    const tR = WS(ctx, 'l9', 4), tL = WS(ctx, 'l9', 1);
    const shk = Math.max(0, 1 - (t - tR) * 4) * (t > tR ? 1 : 0);
    X.save(); X.translate(Math.sin(t * 90) * 14 * shk, Math.cos(t * 77) * 10 * shk);
    BG(ctx, t, 6); HEADER(ctx, t);
    // desk
    X.fillStyle = P.clay; rr(X, 90, 900, 900, 40, 20); X.fill();
    X.fillStyle = P.clay; X.globalAlpha = 0.7; X.fillRect(150, 940, 30, 300); X.fillRect(900, 940, 30, 300); X.globalAlpha = 1;
    // plot paper on the desk (the prize)
    X.save(); X.translate(780, 780); X.rotate(0.08); X.scale(0.36, 0.36); PLOT(ctx, 0, 0, 520, 420, 1, { highlight: 4, dims: false }); X.restore();
    // envelope slides across desk
    const sk = E.cubicInOut(CL((t - tL) / 1.0));
    const ex = LERP(-150, 430, sk);
    const open = E.cubicOut(CL((t - tL - 0.9) / 0.4));
    for (let m = 0; m < 3; m++) { const mk = E.backOut(CL((t - tL - 1.0 - m * 0.12) / 0.4)); if (mk > 0.01) MONEY(X, ex - 40 + m * 40, 790 - 100 * mk - m * 20, 60, -0.3 + m * 0.3, P); }
    ENVELOPE(X, ex, 830, 110, P, open);
    // big word + prohibition sign
    const rk = ctx.at(t, tR - 0.08, tR + 0.25, 'backOut');
    if (rk > 0.01) {
      X.save(); X.translate(540, 470); X.scale(2.2 - 1.2 * rk, 2.2 - 1.2 * rk); X.globalAlpha = CL(rk * 2);
      ctx.text(X, 'رشوة', 0, 0, { family: 'display', size: 220, color: P.bad, stroke: { width: 14, color: '#fff' } });
      X.restore();
      const nk = ctx.at(t, tR + 0.15, tR + 0.6, 'expoOut');
      X.save(); X.strokeStyle = P.bad; X.lineWidth = 26; X.globalAlpha = nk; X.lineCap = 'round';
      X.beginPath(); X.arc(430, 830, 190, -Math.PI / 2, -Math.PI / 2 + 6.283 * nk); X.stroke();
      if (nk > 0.5) { const q = (nk - 0.5) * 2; X.beginPath(); X.moveTo(430 - 134, 830 - 134); X.lineTo(430 - 134 + 268 * q, 830 - 134 + 268 * q); X.stroke(); }
      X.restore();
    }
    // "they did it" arrows pointing to the jumpers (small dark people)
    const hk = POP(ctx, t, WS(ctx, 'l9', 7) - 0.1);
    for (let j = 0; j < 3; j++) PERSON(X, 760 + j * 80, 1170, 70, P.ink, hk);
    if (hk > 0.01) { X.save(); X.fillStyle = P.bad; X.globalAlpha = CL(hk); for (let j = 0; j < 3; j++) rr(X, 760 + j * 80 - 20, 1170 - 56, 40, 12, 6), X.fill(); X.restore(); }
    X.restore();
    CAPTION(ctx, t, ['l9']);
  } });
