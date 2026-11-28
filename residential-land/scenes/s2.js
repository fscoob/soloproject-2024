(function(){
const CAPS = {"l1": ["الأراضي", "السكنية:"], "l2": ["اترك", "الحكم", "لك", "في", "الي", "اقوله"], "l3": ["تخيل", "ان", "فيه", "مجموعة", "بالألالالالالالالالالالاف،", "مستحقين", "دعم", "الاراضي", "المجانية،"], "l4": ["وينتظرون", "ادوارهم", "في", "تملك", "الاراضي", "المجانية", "والمقدمة", "من", "الدولة،"], "l5": ["تجي", "مجموعة", "ثانية،", "يتجاوزن", "ويتحايلون", "على", "الانظمة"], "l6": ["هل", "الاراضي", "السكنية", "المجانية", "تبع", "وزارة", "الاسكان،", "بمقابل", "مالي", "ام", "لا؟"], "l7": ["اذا", "كان", "بمقابل", "مالي", "كيف", "استفيد؟", "وكيف", "اقدم", "عليها؟"], "l8": ["مع", "العلم", "اني", "مستحق", "الدعم،"], "l9": ["ولا", "لازم", "اقوم", "بعملية", "الرشوة", "زي", "ما", "هم", "سوا؟!"], "l10": ["هل", "الجهات", "المعنية،", "او", "المختصة،", "او", "جهة", "الرقابة", "يدرون", "عن", "الكلام", "هذا؟؟"], "l11": ["حتى", "اني", "كمان", "سألت", "عن", "هذا", "الموضوع", "هذا.", "قالوا", "عادي."], "l12": ["كيف", "عادي؟؟", "ابغى", "افهم"]};
/* common helpers — prepended to every scene by build.py */
const W = 1080, H = 1920;
const CL = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const LERP = (a, b, k) => a + (b - a) * k;
const VO = (ctx, id) => ctx.timeline.vo.find(v => v.id === id);
const WS = (ctx, id, i) => { const w = VO(ctx, id).words; return w[i < 0 ? w.length + i : i].s; };
const POP = (ctx, t, s, d = 0.45) => ctx.E.backOut(CL((t - s) / d));
const OUT = (ctx, t, s, d = 0.3) => 1 - ctx.E.cubicIn(CL((t - s) / d));

function rr(X, x, y, w, h, r) { X.beginPath(); X.roundRect(x, y, w, h, r); }

/* ── background: soft cream + blueprint grid + drifting geometric shapes */
function BG(ctx, t, seed = 1, tint) {
  const { X, P } = ctx;
  X.fillStyle = P.bg; X.fillRect(0, 0, W, H);
  // blueprint grid
  X.save(); X.strokeStyle = P.sky; X.globalAlpha = 0.09; X.lineWidth = 2;
  const off = (t * 12) % 90;
  for (let x = -90 + off; x < W + 90; x += 90) { X.beginPath(); X.moveTo(x, 0); X.lineTo(x, H); X.stroke(); }
  for (let y = -90 + off; y < H + 90; y += 90) { X.beginPath(); X.moveTo(0, y); X.lineTo(W, y); X.stroke(); }
  X.restore();
  // shapes
  const cols = [P.acc, P.clay, P.hi, P.sky, P.pink, P.lav, P.leaf];
  const r = ctx.seeded(seed * 97 + 3);
  for (let i = 0; i < 14; i++) {
    const bx = r() * W, by = r() * H, sz = 30 + r() * 70, kind = Math.floor(r() * 5), col = cols[Math.floor(r() * cols.length)];
    const sp = 0.3 + r() * 0.6, ph = r() * 6.28;
    const x = bx + Math.sin(t * sp + ph) * 40, y = by + Math.cos(t * sp * 0.8 + ph) * 50, rot = t * sp * 0.6 + ph;
    X.save(); X.translate(x, y); X.rotate(rot); X.globalAlpha = 0.22;
    X.fillStyle = col; X.strokeStyle = col; X.lineWidth = 8;
    if (kind === 0) { X.beginPath(); X.arc(0, 0, sz / 2, 0, 6.283); X.fill(); }
    else if (kind === 1) { X.beginPath(); X.moveTo(0, -sz / 2); X.lineTo(sz / 2, sz / 2.4); X.lineTo(-sz / 2, sz / 2.4); X.closePath(); X.fill(); }
    else if (kind === 2) { rr(X, -sz / 2, -sz / 2, sz, sz, sz * 0.18); X.fill(); }
    else if (kind === 3) { X.beginPath(); X.arc(0, 0, sz / 2, 0, 6.283); X.stroke(); }
    else { X.globalAlpha = 0.3; for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) { X.beginPath(); X.arc((a - 1) * 18, (b - 1) * 18, 5, 0, 6.283); X.fill(); } }
    X.restore();
  }
}

/* ── persistent title chip at top */
function HEADER(ctx, t, a = 1) {
  const { X, P } = ctx; if (a <= 0) return;
  X.save(); X.globalAlpha = a;
  X.fillStyle = '#FFFFFF'; X.shadowColor = 'rgba(31,42,68,.15)'; X.shadowBlur = 20; X.shadowOffsetY = 6;
  rr(X, 330, 170, 420, 96, 48); X.fill(); X.shadowColor = 'transparent';
  X.fillStyle = P.acc; X.beginPath(); X.arc(690, 218, 30, 0, 6.283); X.fill();
  PLOTMINI(X, 690, 218, 30, '#FFFFFF');
  ctx.text(X, 'الأراضي السكنية', 505, 218, { family: 'display', size: 54, color: P.ink });
  X.restore();
}
function PLOTMINI(X, cx, cy, r, col) {
  X.save(); X.strokeStyle = col; X.lineWidth = 3.5; const s = r * 0.62;
  X.strokeRect(cx - s, cy - s, s * 2, s * 2); X.beginPath(); X.moveTo(cx, cy - s); X.lineTo(cx, cy + s); X.moveTo(cx - s, cy); X.lineTo(cx + s, cy); X.stroke(); X.restore();
}

/* ── land plot blueprint (the key icon). k: 0..1 build progress */
function PLOT(ctx, cx, cy, w, h, k, o = {}) {
  const { X, P, E } = ctx;
  const x0 = cx - w / 2, y0 = cy - h / 2;
  const kb = E.cubicInOut(CL(k / 0.45)), kl = CL((k - 0.35) / 0.35), kf = E.backOut(CL((k - 0.6) / 0.4));
  X.save();
  // paper card
  X.globalAlpha = CL(k * 3);
  X.fillStyle = '#FFFFFF'; X.shadowColor = 'rgba(31,42,68,.18)'; X.shadowBlur = 40; X.shadowOffsetY = 16;
  rr(X, x0 - 40, y0 - 40, w + 80, h + 80, 36); X.fill(); X.shadowColor = 'transparent';
  X.globalAlpha = 1;
  // lots fill
  const cols = o.cols || 3, rows = o.rows || 2, road = h * 0.16;
  const lw = w / cols, lh = (h - road) / rows;
  const fills = o.fills || [P.hi, P.clay, P.sky, P.pink, P.leaf, P.lav];
  let n = 0;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++, n++) {
    const kk = E.backOut(CL((k - 0.55 - n * 0.04) / 0.3)); if (kk <= 0.01) continue;
    const lx = x0 + c * lw, ly = y0 + r * (lh + road);
    const hl = o.highlight === n;
    X.save(); X.translate(lx + lw / 2, ly + lh / 2); X.scale(kk, kk);
    X.fillStyle = hl ? P.acc : fills[n % fills.length]; X.globalAlpha = hl ? 0.95 : 0.35;
    rr(X, -lw / 2 + 10, -lh / 2 + 10, lw - 20, lh - 20, 14); X.fill();
    if (hl) { X.globalAlpha = 1; HOUSE(X, 0, 4, Math.min(lw, lh) * 0.42, '#FFFFFF'); }
    X.restore();
  }
  // road
  X.globalAlpha = kl; X.fillStyle = '#E6E9F0'; X.fillRect(x0, y0 + lh, w, road);
  X.setLineDash([22, 18]); X.strokeStyle = '#FFFFFF'; X.lineWidth = 6; X.beginPath(); X.moveTo(x0 + 10, y0 + lh + road / 2); X.lineTo(x0 + w - 10, y0 + lh + road / 2); X.stroke(); X.setLineDash([]);
  X.globalAlpha = 1;
  // lot lines
  X.strokeStyle = P.ink; X.lineWidth = 5; X.lineCap = 'round';
  for (let c = 1; c < cols; c++) for (let r = 0; r < rows; r++) {
    const ly = y0 + r * (lh + road), q = E.cubicOut(CL((kl - c * 0.1) / 0.6));
    X.beginPath(); X.moveTo(x0 + c * lw, ly); X.lineTo(x0 + c * lw, ly + lh * q); X.stroke();
  }
  if (kl > 0) { X.beginPath(); X.moveTo(x0, y0 + lh); X.lineTo(x0 + w * E.cubicOut(kl), y0 + lh); X.moveTo(x0 + w, y0 + lh + road); X.lineTo(x0 + w - w * E.cubicOut(kl), y0 + lh + road); X.stroke(); }
  // boundary drawn
  const per = [[x0, y0], [x0 + w, y0], [x0 + w, y0 + h], [x0, y0 + h], [x0, y0]];
  ctx.drawPath(X, per, kb, { width: 9, color: P.ink, cap: 'round', tip: kb < 1 ? { r: 12, color: P.acc } : null });
  // corner nodes
  per.slice(0, 4).forEach(([px, py], i) => { const q = E.backOut(CL((kb - i * 0.25) / 0.25)); if (q <= 0.01) return; X.fillStyle = P.acc; X.beginPath(); X.arc(px, py, 14 * q, 0, 6.283); X.fill(); X.fillStyle = '#fff'; X.beginPath(); X.arc(px, py, 6 * q, 0, 6.283); X.fill(); });
  // dimension lines
  if (o.dims !== false) {
    const qd = E.cubicOut(CL((k - 0.7) / 0.3));
    if (qd > 0) {
      X.strokeStyle = P.sky; X.fillStyle = P.sky; X.lineWidth = 3; X.globalAlpha = qd;
      const dy = y0 - 22; X.beginPath(); X.moveTo(cx - w / 2 * qd, dy); X.lineTo(cx + w / 2 * qd, dy); X.stroke();
      [[cx - w / 2 * qd, 1], [cx + w / 2 * qd, -1]].forEach(([ax, s]) => { X.beginPath(); X.moveTo(ax, dy); X.lineTo(ax + 14 * s, dy - 8); X.lineTo(ax + 14 * s, dy + 8); X.fill(); });
      const dx = x0 - 22; X.beginPath(); X.moveTo(dx, cy - h / 2 * qd); X.lineTo(dx, cy + h / 2 * qd); X.stroke();
      [[cy - h / 2 * qd, 1], [cy + h / 2 * qd, -1]].forEach(([ay, s]) => { X.beginPath(); X.moveTo(dx, ay); X.lineTo(dx - 8, ay + 14 * s); X.lineTo(dx + 8, ay + 14 * s); X.fill(); });
    }
  }
  X.restore();
}
function HOUSE(X, x, y, s, col) {
  X.save(); X.fillStyle = col; X.beginPath();
  X.moveTo(x, y - s * 0.6); X.lineTo(x + s * 0.55, y - s * 0.1); X.lineTo(x + s * 0.4, y - s * 0.1); X.lineTo(x + s * 0.4, y + s * 0.45); X.lineTo(x - s * 0.4, y + s * 0.45); X.lineTo(x - s * 0.4, y - s * 0.1); X.lineTo(x - s * 0.55, y - s * 0.1); X.closePath(); X.fill();
  X.globalCompositeOperation = 'destination-out'; rr(X, x - s * 0.1, y + s * 0.12, s * 0.2, s * 0.33, 3); X.fill(); X.restore();
}
function PIN(ctx, x, y, s, col, k = 1) {
  const { X } = ctx; if (k <= 0.01) return;
  X.save(); X.translate(x, y); X.scale(k, k);
  X.fillStyle = 'rgba(31,42,68,.18)'; X.beginPath(); X.ellipse(0, 6, s * 0.35, s * 0.1, 0, 0, 6.283); X.fill();
  X.fillStyle = col; X.beginPath(); X.moveTo(0, 0); X.bezierCurveTo(-s * 0.55, -s * 0.6, -s * 0.5, -s * 1.25, 0, -s * 1.25); X.bezierCurveTo(s * 0.5, -s * 1.25, s * 0.55, -s * 0.6, 0, 0); X.fill();
  X.fillStyle = '#fff'; X.beginPath(); X.arc(0, -s * 0.82, s * 0.2, 0, 6.283); X.fill(); X.restore();
}
function PERSON(X, x, y, s, col, a = 1) {
  if (a <= 0.01) return;
  X.save(); X.globalAlpha *= a; X.fillStyle = col;
  X.beginPath(); X.arc(x, y - s * 0.62, s * 0.26, 0, 6.283); X.fill();
  X.beginPath(); X.moveTo(x - s * 0.42, y + s * 0.42); X.lineTo(x - s * 0.42, y + s * 0.05); X.quadraticCurveTo(x - s * 0.42, y - s * 0.3, x, y - s * 0.3); X.quadraticCurveTo(x + s * 0.42, y - s * 0.3, x + s * 0.42, y + s * 0.05); X.lineTo(x + s * 0.42, y + s * 0.42); X.closePath(); X.fill();
  X.restore();
}
function BUILDING(ctx, x, y, s, col, k = 1) {
  const { X } = ctx; if (k <= 0.01) return;
  X.save(); X.translate(x, y); X.scale(k, k); X.fillStyle = col;
  X.beginPath(); X.moveTo(-s * 0.6, -s * 0.3); X.lineTo(0, -s * 0.65); X.lineTo(s * 0.6, -s * 0.3); X.closePath(); X.fill();
  X.fillRect(-s * 0.55, -s * 0.26, s * 1.1, s * 0.08);
  for (let i = 0; i < 4; i++) X.fillRect(-s * 0.45 + i * s * 0.27, -s * 0.15, s * 0.12, s * 0.5);
  X.fillRect(-s * 0.62, s * 0.37, s * 1.24, s * 0.1);
  X.restore();
}
function CHECK(ctx, x, y, r, col, k = 1) {
  const { X } = ctx; if (k <= 0.01) return;
  X.save(); X.translate(x, y); X.scale(k, k); X.fillStyle = col; X.beginPath(); X.arc(0, 0, r, 0, 6.283); X.fill();
  X.strokeStyle = '#fff'; X.lineWidth = r * 0.22; X.lineCap = 'round'; X.lineJoin = 'round';
  X.beginPath(); X.moveTo(-r * 0.42, 0); X.lineTo(-r * 0.1, r * 0.32); X.lineTo(r * 0.45, -r * 0.3); X.stroke(); X.restore();
}
function QMARK(ctx, x, y, s, col, k = 1, rot = 0) {
  const { X } = ctx; if (k <= 0.01) return;
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(k, k);
  ctx.text(X, '؟', 0, 0, { family: 'display', size: s, color: col }); X.restore();
}
function MONEY(X, x, y, s, rot, P) {
  X.save(); X.translate(x, y); X.rotate(rot);
  X.fillStyle = P.leaf; rr(X, -s, -s * 0.5, s * 2, s, s * 0.1); X.fill();
  X.strokeStyle = 'rgba(255,255,255,.8)'; X.lineWidth = s * 0.06; rr(X, -s * 0.86, -s * 0.36, s * 1.72, s * 0.72, s * 0.08); X.stroke();
  X.fillStyle = '#fff'; X.beginPath(); X.arc(0, 0, s * 0.22, 0, 6.283); X.fill();
  X.fillStyle = P.leaf; X.font = `900 ${s * 0.3}px Inter`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('$', 0, s * 0.02);
  X.restore();
}
function ENVELOPE(X, x, y, s, P, open = 0) {
  X.save(); X.translate(x, y);
  X.fillStyle = '#FFE7B0'; rr(X, -s, -s * 0.62, s * 2, s * 1.24, s * 0.1); X.fill();
  X.strokeStyle = P.clay; X.lineWidth = s * 0.05; X.stroke();
  X.fillStyle = '#FFD983'; X.beginPath(); X.moveTo(-s, -s * 0.62); X.lineTo(0, -s * 0.62 + s * 0.7 * (1 - 2 * open)); X.lineTo(s, -s * 0.62); X.closePath(); X.fill(); X.stroke();
  X.restore();
}
function MAGNIFIER(X, x, y, s, col) {
  X.save(); X.translate(x, y); X.strokeStyle = col; X.lineWidth = s * 0.14; X.lineCap = 'round';
  X.fillStyle = 'rgba(255,255,255,.55)'; X.beginPath(); X.arc(0, 0, s * 0.5, 0, 6.283); X.fill(); X.stroke();
  X.lineWidth = s * 0.2; X.beginPath(); X.moveTo(s * 0.38, s * 0.38); X.lineTo(s * 0.85, s * 0.85); X.stroke(); X.restore();
}
function CARD(ctx, x, y, w, h, k, col) {
  const { X } = ctx; X.save(); X.translate(x, y); X.scale(k, k);
  X.fillStyle = '#fff'; X.shadowColor = 'rgba(31,42,68,.16)'; X.shadowBlur = 30; X.shadowOffsetY = 12;
  rr(X, -w / 2, -h / 2, w, h, 34); X.fill(); X.shadowColor = 'transparent';
  if (col) { X.fillStyle = col; rr(X, -w / 2, -h / 2, 18, h, [34, 0, 0, 34]); X.fill(); }
  X.restore();
}
function BURST(ctx, t, s, x, y, col, n = 10, R = 120) {
  const { X, E } = ctx; const q = CL((t - s) / 0.5); if (q <= 0 || q >= 1) return;
  X.save(); X.strokeStyle = col; X.lineCap = 'round'; X.lineWidth = 9 * (1 - q);
  for (let i = 0; i < n; i++) { const a = i / n * 6.283, r0 = R * 0.5 + R * E.cubicOut(q) * 0.6, r1 = r0 + 40 * (1 - q);
    X.beginPath(); X.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0); X.lineTo(x + Math.cos(a) * r1, y + Math.sin(a) * r1); X.stroke(); }
  X.restore();
}

/* ── synced caption: chunks of ≤4 words, spoken word in accent pill */
function CAPTION(ctx, t, lines) {
  const { X, P, E } = ctx;
  for (const id of lines) {
    const v = VO(ctx, id), disp = CAPS[id]; if (!v) continue;
    const ws = v.words, n = ws.length, chunks = [];
    { let a = 0, len = 0; for (let i = 0; i < n; i++) { const wl = disp[i].length;
        if (i > a && (i - a >= 4 || len + wl > 24 || wl > 14)) { chunks.push([a, i]); a = i; len = 0; }
        len += wl + 1; if (wl > 14) { chunks.push([a, i + 1]); a = i + 1; len = 0; } }
      if (a < n) chunks.push([a, n]); }
    const nextLine = ctx.timeline.vo[ctx.timeline.vo.indexOf(v) + 1];
    const lineEnd = nextLine ? nextLine.words[0].s - 0.08 : v.end + 0.8;
    chunks.forEach(([a, b], ci) => {
      const s0 = ws[a].s - 0.12, s1 = ci + 1 < chunks.length ? ws[chunks[ci + 1][0]].s - 0.12 : lineEnd;
      if (t < s0 || t >= s1) return;
      const str = disp.slice(a, b).join(' ');
      const size = str.length > 20 && b - a === 1 ? 50 : 66;
      const L = ctx.text.layout(X, str, { family: 'body', weight: 900, size, maxWidth: 800, lineHeight: 1.3 });
      const ki = E.backOut(CL((t - s0) / 0.3));
      const cw = Math.min(860, L.width + 90), chh = L.height + 50, cy = 1380;
      X.save(); X.translate(520, cy + chh / 2); X.scale(0.9 + 0.1 * ki, 0.9 + 0.1 * ki); X.globalAlpha = CL((t - s0) / 0.12);
      X.fillStyle = '#FFFFFF'; X.shadowColor = 'rgba(31,42,68,.18)'; X.shadowBlur = 26; X.shadowOffsetY = 10;
      rr(X, -cw / 2, -chh / 2, cw, chh, 30); X.fill(); X.shadowColor = 'transparent';
      X.fillStyle = P.hi; rr(X, -cw / 2, chh / 2 - 12, cw, 12, [0, 0, 30, 30]); X.fill();
      X.restore();
      X.save(); X.globalAlpha = CL((t - s0) / 0.12);
      ctx.text.drawLayout(X, L, 520, cy + 25, { perWord: (i, w, box) => {
        const wi = a + i, on = t >= ws[wi].s - 0.04, cur = on && (wi + 1 >= n || t < ws[wi + 1].s - 0.04);
        if (cur) { X.fillStyle = P.acc; rr(X, box.x - 14, box.y - 2, box.w + 28, box.h + 6, 18); X.fill(); }
        return { color: cur ? '#FFFFFF' : (on ? P.ink : P.mut), scale: cur ? 1.06 : 1 };
      } });
      X.restore();
    });
  }
}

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

})();
