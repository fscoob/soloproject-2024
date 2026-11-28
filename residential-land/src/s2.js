/* crowd of thousands → queue waiting for plots handed by the state */
MOTION.scene({ id: 's2',
  setup(ctx) {
    const r = ctx.seeded(21); const P = ctx.P; const cols = [P.clay, P.sky, P.lav, P.hi, P.leaf, P.pink];
    this.ppl = [];
    for (let i = 0; i < 56; i++) { const c = i % 8, rw = Math.floor(i / 8);
      this.ppl.push({ gx: 155 + c * 110 + (rw % 2) * 20, gy: 520 + rw * 115, col: cols[Math.floor(r() * cols.length)], d: r() * 0.9, q: i }); }
  },
  draw(t, lt, ctx) {
    const { X, P, E } = ctx;
    BG(ctx, t, 2); HEADER(ctx, t, CL(lt / 0.3));
    const tK = WS(ctx, 'l3', 4), tM = WS(ctx, 'l3', 5), tQ = WS(ctx, 'l4', 0) - 0.2, tS = WS(ctx, 'l4', 7);
    const qk = E.cubicInOut(CL((t - tQ) / 0.9));
    // queue lane
    if (qk > 0) { X.save(); X.globalAlpha = qk; X.strokeStyle = P.mut; X.setLineDash([18, 16]); X.lineWidth = 5; X.beginPath(); X.moveTo(120, 1010); X.lineTo(960, 1010); X.stroke(); X.restore(); }
    // people
    this.ppl.forEach((p, i) => {
      const a = POP(ctx, t, ctx.scene.start + 0.15 + p.d * 1.4 + (i / 56) * 0.6, 0.35);
      // queue position: first 9 in a line, rest fade out behind
      const inQ = i < 9;
      const qx = 860 - i * 88, qy = 960;
      const x = LERP(p.gx, inQ ? qx : p.gx + (i % 2 ? 300 : -300), qk), y = LERP(p.gy, inQ ? qy : p.gy, qk);
      const fade = inQ ? 1 : 1 - qk;
      const bob = Math.sin(t * 6 + i) * 4;
      PERSON(X, x, y + bob, 78, p.col, a * fade);
      // eligible check
      const ck = POP(ctx, t, tM + (i % 14) * 0.05, 0.35) * (inQ ? 1 : 1 - qk);
      if (ck > 0.01 && i % 3 === 0) CHECK(ctx, x + 30, y - 70 + bob, 18, P.leaf, ck);
      // ticket numbers in queue
      if (inQ && qk > 0.7) { const tk = E.backOut(CL((t - tQ - 0.7 - i * 0.05) / 0.3));
        X.save(); X.translate(x, y + 75); X.scale(tk, tk); X.fillStyle = '#fff'; rr(X, -30, -20, 60, 40, 10); X.fill(); X.strokeStyle = p.col; X.lineWidth = 3; X.stroke();
        X.fillStyle = P.ink; X.font = '800 24px Inter'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(String(i + 1), 0, 1); X.restore(); }
    });
    // "thousands" big word with kashida stretch matching the drawn-out speech
    const kIn = CL((t - tK + 0.1) / 0.25), kOut = OUT(ctx, t, tQ - 0.3);
    if (kIn > 0 && kOut > 0) {
      X.save(); X.globalAlpha = kIn * kOut;
      X.fillStyle = 'rgba(255,249,238,.85)'; rr(X, 90, 300, 900, 210, 40); X.fill();
      ctx.text.drawKashida(X, 'بالآلاف', 540, 420, 820, { family: 'display', size: 170, color: P.acc }, ctx.at(t, tK, tM, 'cubicInOut'));
      X.restore();
    }
    // state building + plots on the right (front of the queue)
    const bk = POP(ctx, t, tQ + 0.4, 0.5);
    if (bk > 0.01) {
      X.save(); X.globalAlpha = CL(bk);
      CARD(ctx, 540, 520, 820, 330, bk, P.clay);
      BUILDING(ctx, 830, 520, 190, P.clay, bk);
      for (let j = 0; j < 3; j++) { const pk = E.backOut(CL((t - tQ - 0.7 - j * 0.15) / 0.35)); if (pk < 0.01) continue;
        X.save(); X.translate(300 + j * 170 - 60, 520); X.scale(pk * 0.24, pk * 0.24); PLOT(ctx, 0, 0, 520, 420, 1, { highlight: j + 1, dims: false }); X.restore(); }
      const sk = ctx.at(t, tS - 0.1, tS + 0.4, 'expoOut');
      if (sk > 0) ctx.text(X, 'من الدولة', 830, 670, { family: 'display', size: 54, color: P.clay, alpha: sk });
      X.restore();
      // arrows from plots to queue
      const ak = CL((t - tS) / 0.5);
      if (ak > 0) ctx.drawPath(X, [[300, 700], [520, 820], [800, 870]], ak, { width: 7, color: P.acc, tip: { r: 10, color: P.acc } });
    }
    CAPTION(ctx, t, ['l3', 'l4']);
  } });
