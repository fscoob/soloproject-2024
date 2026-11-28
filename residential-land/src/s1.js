MOTION.scene({ id: 's1',
  draw(t, lt, ctx) {
    const { X, P, E } = ctx;
    BG(ctx, t, 1);
    // plot blueprint builds
    const k = CL(lt / 1.6);
    const zoom = 1 + 0.04 * Math.sin(lt * 1.2);
    X.save(); X.translate(540, 700); X.scale(zoom, zoom); X.rotate(-0.05 * (1 - E.cubicOut(k))); X.translate(-540, -700);
    PLOT(ctx, 540, 700, 580, 440, k, { highlight: 4 });
    X.restore();
    // pin drops onto highlighted lot
    const pd = E.bounceOut(CL((lt - 1.05) / 0.5));
    PIN(ctx, 540, 830 - 260 * (1 - pd), 110, P.acc, CL((lt - 1.05) / 0.1));
    BURST(ctx, t, 1.45, 540, 830, P.hi, 12, 90);
    // title
    const ws = WS(ctx, 'l1', 0);
    const L = ctx.text.layout(X, 'الأراضي السكنية', { family: 'display', size: 150, maxWidth: 950 });
    ctx.text.drawLayout(X, L, 540, 1110, { perWord: i => { const q = ctx.at(t, ws - 0.15 + i * 0.16, ws + 0.5 + i * 0.16, 'expoOut'); return { clipUp: 1, dy: (1 - q) * 170, color: i ? P.acc : P.ink }; } });
    const ul = E.expoOut(CL((t - ws - 0.5) / 0.6));
    X.fillStyle = P.hi; rr(X, 540 - 330 * ul, 1290, 660 * ul, 16, 8); X.fill();
    // scales of justice icon on "الحكم لك"
    const sk = POP(ctx, t, WS(ctx, 'l2', 1) - 0.1);
    if (sk > 0.01) {
      X.save(); X.translate(860, 380); X.scale(sk * 0.7, sk * 0.7); X.rotate(0.12 * Math.sin(lt * 4));
      X.strokeStyle = P.clay; X.fillStyle = P.clay; X.lineWidth = 9; X.lineCap = 'round';
      X.beginPath(); X.moveTo(0, -70); X.lineTo(0, 70); X.moveTo(-110, -40); X.lineTo(110, -40); X.moveTo(-50, 70); X.lineTo(50, 70); X.stroke();
      [-110, 110].forEach(sx => { X.beginPath(); X.moveTo(sx, -40); X.lineTo(sx - 40, 30); X.moveTo(sx, -40); X.lineTo(sx + 40, 30); X.stroke(); X.beginPath(); X.arc(sx, 30, 42, 0, Math.PI); X.fill(); });
      X.restore();
    }
    CAPTION(ctx, t, ['l2']);
  } });
