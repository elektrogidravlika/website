// Axonometric line drawing of an electric blasting network built from EG devices (replaces the three.js scene).
// Real dimensions in mm (small parts enlarged for legibility). Stages: 1 lay, 2 test, 3 protect, 4 fire.
// window.EG3D.setStage(n) highlights a stage (same API as the old 3D scene).
(() => {
const box = window.EGH_ROOT.getElementById('diag');
if (!box) return;
const NS = 'http://www.w3.org/2000/svg';
const X = [1, 0.13], Y = [0.56, -0.31], Z = [0, -1];
const P = (x, y, z = 0) => [x * X[0] + y * Y[0] + z * Z[0], x * X[1] + y * Y[1] + z * Z[1]];
const f = n => Math.round(n * 10) / 10;
const pts = a => a.map(p => f(p[0]) + ',' + f(p[1])).join(' ');
const all = [];
const track = a => { a.forEach(p => all.push(p)); return a; };
const layers = { grid: [], shadow: [], wire: [], dev: [], ann: [], lbl: [] };
const groups = {}; // stage -> list of svg snippets ids
let uid = 0;

function g(stage, layer, html, d = 0) { layers[layer].push({ d, h: `<g class="s${stage}">${html}</g>` }); }
function poly(a, cls) { return `<polygon class="${cls}" points="${pts(track(a))}"/>`; }

function box3(x, y, z, w, d, h) {
  const top = [P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x, y + d, z + h)];
  const front = [P(x, y, z), P(x + w, y, z), P(x + w, y, z + h), P(x, y, z + h)];
  const side = [P(x + w, y, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x + w, y, z + h)];
  return poly(front, 'ff') + poly(side, 'fs') + poly(top, 'ft');
}

function rrect(x, y, w, d, r, z) { // rounded rectangle outline at height z, CCW in world
  const o = [], c = [[x + w - r, y + r, -90], [x + w - r, y + d - r, 0], [x + r, y + d - r, 90], [x + r, y + r, 180]];
  c.forEach(([cx, cy, a0]) => { for (let i = 0; i <= 6; i++) { const a = (a0 + i * 15) * Math.PI / 180; o.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r, z]); } });
  return o;
}
function rbox(x, y, z, w, d, h, r, cls = '') { // rounded prism with shaded side wall and a panel line on top
  const bo = rrect(x, y, w, d, r, z), to = rrect(x, y, w, d, r, z + h);
  let s = '';
  for (let i = 0; i < bo.length; i++) {
    const j = (i + 1) % bo.length, a = bo[i], b = bo[j];
    const nx = b[1] - a[1], ny = -(b[0] - a[0]); // outward normal for CCW
    const L = Math.hypot(nx, ny) || 1, vf = -ny / L, vs = nx / L; // facing front (-y) / right (+x)
    if (vf <= 0.01 && vs <= 0.01) continue;
    const q = [P(...a), P(...b), P(...to[j]), P(...to[i])];
    const t = Math.max(0, vs) / (Math.max(0, vf) + Math.max(0, vs) + 1e-6), l = Math.round(16 + t * 10 + Math.max(0, vf) * 2);
    s += `<polygon class="rw" style="fill:rgb(${l},${l},${l});stroke:rgb(${l},${l},${l})" points="${pts(track(q))}"/>`;
  }
  const sil = hull(bo.concat(to).map(p => P(...p)));
  s += `<polygon class="${'rs ' + cls}" points="${pts(track(sil))}"/>`;
  s += poly(to.map(p => P(...p)), 'ft ' + cls);
  const ins = Math.min(4, r * .5), pi = rrect(x + ins, y + ins, w - 2 * ins, d - 2 * ins, Math.max(1, r - ins), z + h);
  s += poly(pi.map(p => P(...p)), 'pl2');
  return s;
}
function hull(p) {
  p = p.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo = [], up = [];
  for (const q of p) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
  for (const q of p.slice().reverse()) { while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
  return lo.slice(0, -1).concat(up.slice(0, -1));
}
function rim(c, ax, r, t) {
  const o = [];
  for (let i = 0; i < 40; i++) {
    const a = i / 40 * Math.PI * 2, u = Math.cos(a) * r, v = Math.sin(a) * r;
    o.push(ax === 'x' ? P(c[0] + t, c[1] + u, c[2] + v) : ax === 'y' ? P(c[0] + u, c[1] + t, c[2] + v) : P(c[0] + u, c[1] + v, c[2] + t));
  }
  return o;
}
// cylinder from c along axis for len; visible cap: x -> far end (+len), y -> near end (0), z -> top (+len)
function cyl(c, ax, r, len, cls = '') {
  const a = rim(c, ax, r, 0), b = rim(c, ax, r, len);
  const cap = ax === 'y' ? a : b;
  return poly(hull(a.concat(b)), 'cb ' + cls) + poly(cap, 'cc ' + cls);
}
function shadow(x, y, w, d, s = 1) {
  const a = [P(x - 4 * s, y - 2 * s), P(x + w + 10 * s, y - 2 * s), P(x + w + 10 * s, y + d + 6 * s), P(x - 4 * s, y + d + 6 * s)];
  return `<polygon class="sh" points="${pts(a)}"/>`;
}
function spline(p3) { // Catmull-Rom through 3D points (projected) -> path d
  const p = p3.map(q => P(q[0], q[1], q[2] || 0)); track(p);
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[i - 1] || p[i], p1 = p[i], p2 = p[i + 1], q = p[i + 2] || p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (q[0] - p1[0]) / 6, p2[1] - (q[1] - p1[1]) / 6];
    d += `C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d;
}
function wire(stage, p3, opt = {}) {
  const d = spline(p3), del = opt.delay || 0;
  g(stage, 'wire', `<path class="w${opt.dash ? ' wd' : ''}" d="${d}"/>` + (opt.dash ? '' : `<path class="pl" pathLength="100" style="animation-delay:${del}s" d="${d}"/>`));
}
function text3(x, y, z, s, size, cls = 'tx') { // text lying on a top face, running along +y
  const o = P(x, y, z);
  return `<text class="${cls}" font-size="${size}" transform="matrix(${Y[0]},${Y[1]},${X[0]},${X[1]},${f(o[0])},${f(o[1])})">${s}</text>`;
}
function label(stage, x, y, z, s) {
  const o = P(x, y, z); track([[o[0] - 50, o[1] - 30], [o[0] + 50, o[1]]]);
  const w = s.length * 7.4 + 22;
  g(stage, 'lbl', `<line class="ll" x1="${f(o[0])}" y1="${f(o[1])}" x2="${f(o[0])}" y2="${f(o[1] - 22)}"/><rect class="lr" x="${f(o[0] - w / 2)}" y="${f(o[1] - 44)}" width="${f(w)}" height="22" rx="11"/><text class="lt" x="${f(o[0])}" y="${f(o[1] - 29)}">${s}</text>`);
}
function dim(x1, y1, z1, x2, y2, z2, s, off) { // dimension line with ticks
  const a = P(x1, y1, z1), b = P(x2, y2, z2); track([a, b]);
  const m = [(a[0] + b[0]) / 2 + off[0], (a[1] + b[1]) / 2 + off[1]];
  layers.ann.push(`<g class="dm"><line x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(b[0])}" y2="${f(b[1])}"/><circle cx="${f(a[0])}" cy="${f(a[1])}" r="2"/><circle cx="${f(b[0])}" cy="${f(b[1])}" r="2"/><text x="${f(m[0])}" y="${f(m[1])}">${s}</text></g>`);
}

/* ground grid */
for (let x = -60; x <= 1100; x += 40) { const a = P(x, -150), b = P(x, 300); layers.grid.push(`<line x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(b[0])}" y2="${f(b[1])}"/>`); }
for (let y = -150; y <= 300; y += 40) { const a = P(-60, y), b = P(1100, y); layers.grid.push(`<line x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(b[0])}" y2="${f(b[1])}"/>`); }

/* ВИХОР: body 63×146×39 + back cover 10, lying face up, terminals at the near end */
{
  const x = 0, y = 0, W = 63, D = 146, H = 49;
  g(4, 'shadow', shadow(x, y, W, D));
  let s = rbox(x, y, 0, W, D, H, 9);
  s += cyl([x + 19, y, 22], 'y', 6.5, -14) + cyl([x + 44, y, 22], 'y', 6.5, -14);
  s += text3(x + 22, y + 34, H, 'МП «ВИХОР»', 11);
  for (let i = 0; i < 4; i++) { const o = P(x + 50, y + 112 + i * 7, H); s += `<circle class="led" cx="${f(o[0])}" cy="${f(o[1])}" r="2.2"/>`; }
  g(4, 'dev', s, y + D / 2);
  label(4, x + 32, y + 120, H + 6, 'ВИХОР');
  dim(x, y + D, H + 22, x, y, H + 22, '146 мм', [-28, -6]);
}
/* ЦЕРБЕР: ~70×100×24, lying face up; 3 channels: socket (line out), red ПІДКЛ., black ВІДКЛ.; cable from the near end to ВИХОР */
{
  const x = 150, y = 30, W = 70, D = 100, H = 24;
  g(4, 'shadow', shadow(x, y, W, D));
  let s = rbox(x, y, 0, W, D, H - 6, 12) + rbox(x + 6, y + 6, H - 6, W - 12, D - 12, 6, 7, 'pnl');
  [24.5, 45.5].forEach(cx => { const a = P(x + cx, y + 12, H), b = P(x + cx, y + D - 10, H); s += `<line class="sep" x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(b[0])}" y2="${f(b[1])}"/>`; });
  [14, 35, 56].forEach(cx => {
    s += cyl([x + cx, y + 20, H], 'z', 5, 4, 'tp') + cyl([x + cx, y + 46, H], 'z', 5.5, 5, 'rb') + cyl([x + cx, y + 80, H], 'z', 4.5, 7, 'tp');
  });
  g(4, 'dev', s, y + D / 2);
  label(4, x + 35, y + 70, H + 18, 'ЦЕРБЕР');
}
/* ВИХОР -> ЦЕРБЕР cable (from ЦЕРБЕР near end to ВИХОР terminals) */
wire(4, [[19, -14, 22], [30, -40, 0], [110, -40, 0], [185, -20, 0], [185, 30, 10]], { delay: 0 });
/* ПЕТД-200 reel: black spool with flanges, axis along y */
{
  const x = 330, y = 30, R = 30, L = 110;
  g(1, 'shadow', shadow(x - 38, y, 76, L));
  let s = cyl([x, y + L - 7, 38], 'y', 38, 7) + cyl([x, y + 7, 38], 'y', R, L - 14) + cyl([x, y, 38], 'y', 38, 7);
  const o = P(x, y, 38); s += `<circle class="hub" cx="${f(o[0])}" cy="${f(o[1])}" r="7"/><text class="tx2" x="${f(o[0])}" y="${f(o[1] + 22)}">EG</text>`;
  g(1, 'dev', s, y + L / 2);
  label(1, x, y + 60, 82, 'ПЕТД-200');
}
/* ЦЕРБЕР -> reel start, reel -> line to the protectors */
wire(4, [[206, 110, 31], [240, 112, 0], [285, 40, 0], [318, -4, 14], [330, -6, 38]], { delay: .3 });
wire(1, [[330, -6, 38], [360, -40, 0], [470, -46, 0], [560, 10, 0], [600, 150, 0]], { delay: .6 });
/* СЕНСОР-2: 105×53×28, lying face up, spring terminals at far end; dashed test leads to the line start */
{
  const x = 450, y = 150, W = 53, D = 105, H = 28;
  g(2, 'shadow', shadow(x, y, W, D));
  let s = rbox(x, y, 0, W, D, H, 12);
  s += poly(rrect(x + 11, y + 36, 31, 30, 4, H + .1).map(p => P(...p)), 'scr');
  s += cyl([x + 16, y + D - 10, H], 'z', 4.5, 8, 'tp') + cyl([x + 37, y + D - 10, H], 'z', 4.5, 8, 'tp');
  g(2, 'dev', s, y + D / 2);
  label(2, x + 26, y + 80, H + 16, 'СЕНСОР-2');
  wire(2, [[466, 245, 36], [430, 270, 0], [300, 160, 0], [300, 20, 0], [330, -6, 38]], { dash: 1 });
}
/* КРАТОС ×3 (Ø25×30, enlarged), standing: «ДО ЕВМ» pair from the top centre (series), «ДО ДЕТОНАТОРУ» pair from the side wall */
const KX = [620, 730, 840], KY = 130, KR = 19, KH = 23;
wire(3, [[600, 150, 0], [600, KY + 20, 30], [KX[0], KY, KH + 26], [KX[0], KY, KH]], { delay: .9 });
wire(3, [[KX[0], KY, KH], [KX[0] + 8, KY, KH + 30], [675, KY, KH + 40], [KX[1] - 8, KY, KH + 30], [KX[1], KY, KH]], { delay: 1.1 });
wire(3, [[KX[1], KY, KH], [KX[1] + 8, KY, KH + 30], [785, KY, KH + 40], [KX[2] - 8, KY, KH + 30], [KX[2], KY, KH]], { delay: 1.3 });
KX.forEach((x, i) => {
  g(3, 'shadow', shadow(x - KR, KY - KR, KR * 2, KR * 2, .6));
  const o = P(x, KY, KH);
  g(3, 'dev', cyl([x, KY, 0], 'z', KR, KH) + poly(rim([x, KY, 0], 'z', KR * .72, KH + .1), 'cr') + `<circle class="hole" cx="${f(o[0])}" cy="${f(o[1])}" r="1.8"/>`, KY);
  // detonator leads from the side wall -> ЕД (aluminium shell Ø7×60, enlarged)
  wire(3, [[x, KY - KR, KH * .55], [x - 4, KY - 45, 0], [x - 3, 40, 0], [x, 10, 8]], { delay: 1.5 + i * .2 });
  g(3, 'shadow', shadow(x - 8, -60, 16, 70, .4));
  g(3, 'dev', cyl([x, 10, 8], 'y', 8, -70, 'ed'), -25);
});
label(3, KX[1], KY, KH + 44, 'КРАТОС ×3');
{ const o = P(KX[2] + 10, -70, 0); layers.ann.push(`<text class="tx3" x="${f(o[0] + 14)}" y="${f(o[1] + 18)}">електродетонатори</text>`); track([[o[0] + 140, o[1] + 22]]); }
dim(KX[0] - KR, KY + KR + 4, 0, KX[0] + KR, KY + KR + 4, 0, 'Ø25', [-34, -2]);
/* СЕНСОР-1М: 70×50×22, brass pads on top; dashed check of a detonator before connecting */
{
  const x = 960, y = -40, W = 50, D = 70, H = 22;
  g(2, 'shadow', shadow(x, y, W, D));
  let s = rbox(x, y, 0, W, D, H, 13);
  s += cyl([x + 15, y + 48, H], 'z', 6, 1.5, 'br') + cyl([x + 35, y + 48, H], 'z', 6, 1.5, 'br');
  g(2, 'dev', s, y + D / 2);
  label(2, x + 25, y + 40, H + 14, 'СЕНСОР-1М');
  wire(2, [[KX[2] + 8, -40, 8], [920, -70, 0], [975, 8, 22]], { dash: 1 });
}

/* assemble */
const J = (k, sort) => (sort ? layers[k].slice().sort((a, b) => b.d - a.d) : layers[k]).map(e => e.h).join('');
const xs = all.map(p => p[0]), ys = all.map(p => p[1]);
const pad = 16, vx = Math.min(...xs) - pad, vy = Math.min(...ys) - pad, vw = Math.max(...xs) - vx + pad, vh = Math.max(...ys) - vy + pad;
const svg = `<svg class="iso" viewBox="${f(vx)} ${f(vy)} ${f(vw)} ${f(vh)}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Схема електричної вибухової мережі з приладів ЕГ">
<defs><filter id="isob" x="-20%" y="-40%" width="140%" height="180%"><feGaussianBlur stdDeviation="6"/></filter></defs>
<g class="grid">${layers.grid.join('')}</g><g class="shd" filter="url(#isob)">${J('shadow')}</g>${J('wire')}${J('dev', 1)}${layers.ann.join('')}${J('lbl')}</svg>`;
box.querySelectorAll('canvas,.lbls').forEach(e => e.remove());
box.insertAdjacentHTML('beforeend', svg);
const root = box.querySelector('svg');
function setStage(n) { root.dataset.stage = n || 0; }
window.EG3D = { setStage };
setStage(window.EG3D_pending || 0);
})();
