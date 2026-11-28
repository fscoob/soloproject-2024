/* free plot from the housing ministry — free or paid? */
MOTION.scene({ id: 's4',
  draw(t, lt, ctx) {
    const { X, P, E } = ctx;
    BG(ctx, t, 4); HEADER(ctx, t);
    const tM = WS(ctx, 'l6', 5), tP = WS(ctx, 'l6', 7), tO = WS(ctx, 'l6', 9);
    const k = CL(lt / 1.2);
    const sway = Math.sin(lt * 1.5) * 0.02;
    X.save(); X.translate(540, 720); X.rotate(sway); X.translate(-540, -720);
    PLOT(ctx, 540, 720, 560, 440, k, { highlight: 1 });
    X.restore();
    // "free" stamp
    const fk = POP(ctx, t, WS(ctx, 'l6', 3) - 0.05);
    if (fk > 0.01) { X.save(); X.translate(330, 480); X.rotate(-0.2); X.scale(fk, fk);
      X.fillStyle = P.leaf; rr(X, -120, -48, 240, 96, 48); X.fill(); ctx.text(X, 'مجانية', 0, 0, { family: 'display', size: 62, color: '#fff' }); X.restore(); }
    // ministry badge
    const mk = POP(ctx, t, tM - 0.1);
    if (mk > 0.01) { X.save(); X.translate(780, 450); X.scale(mk, mk);
      X.fillStyle = '#fff'; X.shadowColor = 'rgba(31,42,68,.18)'; X.shadowBlur = 24; X.beginPath(); X.arc(0, 0, 105, 0, 6.283); X.fill(); X.shadowColor = 'transparent';
      BUILDING(ctx, 0, 6, 120, P.clay, 1); X.restore();
      ctx.text(X, 'وزارة الإسكان', 780, 600, { family: 'display', size: 50, color: P.clay, alpha: CL(mk) }); }
    // price tag swinging on "بمقابل مالي"
    const pk = CL((t - tP + 0.1) / 0.3);
    if (pk > 0) {
      const sw = Math.sin((t - tP) * 7) * 0.35 * Math.exp(-(t - tP) * 2.2);
      X.save(); X.translate(700, 880); X.rotate(0.3 + sw); X.globalAlpha = pk;
      X.strokeStyle = P.ink; X.lineWidth = 4; X.beginPath(); X.moveTo(0, 0); X.lineTo(0, 70); X.stroke();
      X.fillStyle = P.hi; X.beginPath(); X.moveTo(-70, 70); X.lineTo(70, 70); X.lineTo(70, 230); X.lineTo(0, 280); X.lineTo(-70, 230); X.closePath(); X.fill();
      X.fillStyle = '#fff'; X.beginPath(); X.arc(0, 100, 12, 0, 6.283); X.fill();
      MONEY(X, 0, 175, 48, 0, P); X.restore();
    }
    // free vs paid choice
    const ok = ctx.at(t, tO - 0.25, tO + 0.3, 'backOut');
    if (ok > 0.01) {
      const sel = Math.floor((t - tO) * 3) % 2;
      [[760, 'بمقابل', P.hi], [320, 'مجاناً', P.leaf]].forEach(([x, s, c], i) => {
        X.save(); X.translate(x, 1180); X.scale(ok * (sel === i ? 1.08 : 1), ok * (sel === i ? 1.08 : 1));
        X.fillStyle = c; rr(X, -170, -60, 340, 120, 60); X.fill(); ctx.text(X, s, 0, 0, { family: 'display', size: 64, color: P.ink }); X.restore();
      });
      QMARK(ctx, 540, 1180, 130, P.acc, ok, Math.sin(t * 5) * 0.2);
    }
    CAPTION(ctx, t, ['l6']);
  } });
