/* second group jumps the queue and bypasses the rules */
MOTION.scene({ id: 's3',
  draw(t, lt, ctx) {
    const { X, P, E } = ctx;
    BG(ctx, t, 3); HEADER(ctx, t);
    const tG = WS(ctx, 'l5', 1), tJ = WS(ctx, 'l5', 3), tH = WS(ctx, 'l5', 4), tR = WS(ctx, 'l5', 6);
    const cols = [P.clay, P.sky, P.lav, P.hi, P.leaf, P.pink];
    // the honest queue
    X.save(); X.strokeStyle = P.mut; X.setLineDash([18, 16]); X.lineWidth = 5; X.beginPath(); X.moveTo(120, 1010); X.lineTo(960, 1010); X.stroke(); X.restore();
    for (let i = 0; i < 9; i++) { const x = 860 - i * 88; PERSON(X, x, 960 + Math.sin(t * 6 + i) * 4, 78, cols[(i * 5) % 6], 1); }
    // plot goal at front (top-right)
    X.save(); X.translate(820, 560); X.scale(0.42, 0.42); PLOT(ctx, 0, 0, 520, 420, 1, { highlight: 1, dims: false }); X.restore();
    // second group (dark, sneaky) enters from left
    const ek = E.cubicOut(CL((t - tG + 0.3) / 0.7));
    for (let j = 0; j < 3; j++) {
      const baseX = -120 + 260 * ek - j * 95;
      const jk = CL((t - tJ - j * 0.18) / 0.9);
      const jx = LERP(baseX, 760 + j * 40, E.cubicInOut(jk)), jy = 1180 - Math.sin(Math.PI * jk) * 520 + (560 - 1180 + 120) * E.cubicInOut(jk) * 0;
      const yy = LERP(1180, 690, E.cubicInOut(jk)) - Math.sin(Math.PI * jk) * 380;
      PERSON(X, jx, yy, 84, P.ink, CL(ek * 2));
      // masks
      X.save(); X.fillStyle = P.acc; X.globalAlpha = CL(ek * 2); rr(X, jx - 24, yy - 62, 48, 14, 7); X.fill(); X.restore();
      if (jk > 0 && jk < 1) { const q = CL(jk * 1.2); ctx.drawPath(X, [[baseX, 1100], [400, 520], [760 + j * 40, 640]], q, { width: 6, color: P.acc, smooth: true }); }
    }
    // warning triangle on "يتحايلون"
    const wk = POP(ctx, t, tH - 0.05);
    if (wk > 0.01) { X.save(); X.translate(250, 520); X.scale(wk, wk); X.rotate(0.08 * Math.sin(t * 9));
      X.fillStyle = P.hi; X.beginPath(); X.moveTo(0, -110); X.lineTo(115, 85); X.lineTo(-115, 85); X.closePath(); X.fill();
      X.strokeStyle = P.ink; X.lineWidth = 8; X.lineJoin = 'round'; X.stroke();
      ctx.text(X, '!', 0, 25, { family: 'display', size: 150, color: P.ink }); X.restore(); }
    // rules document torn on "الأنظمة"
    const dk = POP(ctx, t, tR - 0.1), tear = E.expoOut(CL((t - tR - 0.25) / 0.5));
    if (dk > 0.01) {
      [-1, 1].forEach(sd => { X.save(); X.translate(540 + sd * 50 * tear, 1210 + 20 * tear); X.rotate(sd * 0.25 * tear); X.scale(dk, dk);
        X.beginPath(); X.rect(sd < 0 ? -150 : 0, -90, 150, 180); X.clip();
        X.fillStyle = '#fff'; X.shadowColor = 'rgba(31,42,68,.2)'; X.shadowBlur = 20; rr(X, -150, -90, 300, 180, 20); X.fill(); X.shadowColor = 'transparent';
        X.fillStyle = P.lav; for (let l = 0; l < 4; l++) rr(X, -110, -50 + l * 32, 220 - (l % 2) * 60, 12, 6), X.fill();
        X.restore(); });
      if (tear > 0) { X.save(); X.strokeStyle = P.acc; X.lineWidth = 14; X.lineCap = 'round'; X.globalAlpha = tear;
        X.beginPath(); X.moveTo(440, 1120); X.lineTo(640, 1300); X.moveTo(640, 1120); X.lineTo(440, 1300); X.stroke(); X.restore(); }
    }
    CAPTION(ctx, t, ['l5']);
  } });
