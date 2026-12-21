/* EG home, «Як ми працюємо»: small black 3D trucks with the EG logo drive from Kyiv along the delivery routes.
   Pure CSS 3D (div faces inside the map's preserve-3d layer), no libraries. Desktop only: home.js loads it
   after it builds the 3D map (.m3d). Pauses while the section is off screen or the tab is hidden. */
const CSS = `
#buy .m3d .ar1,#buy .m3d .tp .ar0{display:none}
#buy .m3d .pl .ar0{display:inline!important;stroke:#3a3a38;stroke-opacity:.55;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
#buy .m3d .pl .deco path{fill:none;stroke:#3a3a38;stroke-opacity:.16;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
#buy .m3d .pl .deco circle{fill:#ECECE8;stroke:#3a3a38;stroke-opacity:.22;stroke-width:1.1}
#buy .m3d .pl .via circle{fill:#ECECE8;stroke:#3a3a38;stroke-opacity:.75;stroke-width:1.6}
.eg-trk{position:absolute;left:0;top:0;transform-style:preserve-3d;pointer-events:none}
.eg-trk i{position:absolute;display:block;opacity:var(--o,1)}
.eg-lbls{position:absolute;inset:0;pointer-events:none}
.eg-pr{position:absolute;left:0;top:0;width:0;height:0}
.eg-lbl{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none}
.eg-lbl span{position:absolute;left:0;bottom:0;white-space:nowrap;font-family:var(--bd);font-weight:500;color:#111;line-height:1;
 text-shadow:0 0 2px #ECECE8,0 0 3px #ECECE8,1px 1px 0 #ECECE8,-1px -1px 0 #ECECE8,1px -1px 0 #ECECE8,-1px 1px 0 #ECECE8}
.eg-lbl.k span{font-weight:600;color:#F3001B}
.eg-trk .sh{background:rgba(0,0,0,.22);filter:blur(3px);border-radius:3px}`;

/* photos on the pins: 70% «Топ продажів» devices (the ones badged so in products.json), 30% the rest.
   Drawn from a shuffled deck of 10 (7 top + 3 other), so the share holds over any short run, not only on average. */
const TOP = ['p-vykhor','p-mini','p-s2','p-s1m'], REST = ['p-kratos','p-s1d','p-cerber','p-kairos','p-s1v','p-petd'];
const shuf = a => a.map(x => [Math.random(), x]).sort((m, n) => m[0] - n[0]).map(m => m[1]);
let deck = [];
const pick = () => { if (!deck.length) { const t = shuf(TOP), r = shuf(REST);
    deck = shuf([0, 1, 2, 3, 4, 5, 6].map(i => t[i % t.length]).concat(r.slice(0, 3))); }
  return deck.pop(); };
const BCSS = `
.eg-bub{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none}
.eg-bub>div{position:absolute;left:0;bottom:0;width:70px;height:70px;display:flex;align-items:center;justify-content:center;
 background:#0A0A0A;border-radius:50% 50% 50% 0;box-shadow:0 0 0 2px #F3001B;transform-origin:50% 50%}
.eg-bub img{display:block;width:60px;height:60px;border-radius:50%;object-fit:cover;transform:rotate(45deg)}`;
export default function start(w) {
  const root = w.getRootNode(), tp = w.querySelector('svg.tp');
  if (!tp) return;
  const pl = w.querySelector('svg.pl') || tp;
  const paths = [...pl.querySelectorAll('.ar0')];
  /* cities sit on the board, not floating above it (from this angle they looked off the map) */
  tp.style.setProperty('--z', '1px');
  const pn = w.querySelector('svg.pn'); if (pn) pn.style.display = 'none';
  /* city names always face the viewer: a zero-size probe sits on the city point inside the 3D map,
     and a flat label in a normal overlay follows the probe's projected screen position (so it can't
     sink into the tilted board, and stays upright whatever the mouse tilt) */
  const mp = w.parentNode, ov = document.createElement('div'); ov.className = 'eg-lbls'; mp.appendChild(ov);
  const lbls = [...tp.querySelectorAll('text')].map(t => {
    const an = t.getAttribute('text-anchor') || 'start', kyiv = t.classList.contains('kt');
    const pr = document.createElement('i'); pr.className = 'eg-pr'; w.appendChild(pr);
    const e = document.createElement('div'); e.className = 'eg-lbl' + (kyiv ? ' k' : '');
    e.innerHTML = `<span style="transform:translate(${an === 'end' ? -100 : an === 'middle' ? -50 : 0}%,20%)">${t.textContent}</span>`;
    ov.appendChild(e); t.style.display = 'none'; return { e, pr, x: +t.getAttribute('x'), y: +t.getAttribute('y'), fs: kyiv ? 24 : 22 }; });
  let lk = '';
  const placeLabels = force => { const rx = parseFloat(w.style.getPropertyValue('--rx')) || 50, rz = parseFloat(w.style.getPropertyValue('--rz')) || -9;
    const key = rx.toFixed(2) + rz.toFixed(2) + w.clientWidth + (root.host && root.host.style.zoom); if (!force && key === lk) return; lk = key; const g = geo(), m = mp.getBoundingClientRect(), Kz = parseFloat(root.host && root.host.style.zoom) || 1;  /* the block may be CSS-zoomed on wide screens */
    lbls.forEach(l => l.pr.style.transform = `translate3d(${(g.ox + l.x * g.s).toFixed(1)}px,${(g.oy + l.y * g.s).toFixed(1)}px,0)`);
    lbls.forEach(l => { const r = l.pr.getBoundingClientRect();
      l.e.style.transform = `translate(${((r.left - m.left) / Kz).toFixed(1)}px,${((r.top - m.top) / Kz).toFixed(1)}px)`; l.e.style.fontSize = (l.fs * g.s * 0.95).toFixed(1) + 'px'; }); };
  if (!paths.length) return;
  /* roads, not flight arcs: a small tree. Cities are grouped by direction from Kyiv; each group shares
     a gently bending trunk that forks at a junction into smooth branches. Branches leave the junction
     along the trunk and fan out in angle order, so roads join but never cross. */
  const K = { x: 465.6, y: 169.1 };
  const cs = paths.map((p, i) => { const q = p.getPointAtLength(p.getTotalLength()), dx = q.x - K.x, dy = q.y - K.y;
    return { p, i, x: q.x, y: q.y, a: Math.atan2(dy, dx), d: Math.hypot(dx, dy) }; }).sort((m, n) => m.a - n.a);
  let gi = 0; const gaps = cs.map((c, j) => { const n = cs[(j + 1) % cs.length]; let g = n.a - c.a; if (g <= 0) g += 2 * Math.PI; return g; });
  const start = (gaps.indexOf(Math.max(...gaps)) + 1) % cs.length;      /* begin after the widest empty sector */
  const ord = cs.slice(start).concat(cs.slice(0, start)), groups = [[ord[0]]];
  for (let j = 1; j < ord.length; j++) { const g = groups[groups.length - 1], c = ord[j];
    let da = c.a - g[0].a; while (da < 0) da += 2 * Math.PI;
    let step = c.a - g[g.length - 1].a; while (step < 0) step += 2 * Math.PI;
    if (step > 0.5 || da > 1.0 || g.length >= 5) groups.push([c]); else g.push(c); }
  /* PCB look: every trace runs at 0/45/90 degrees with rounded corners; each group shares a trunk that
     forks at a via; a branch tries both bend orders and keeps the one that crosses nothing already laid */
  const f1 = v => v.toFixed(1), R8 = Math.PI / 4;
  const snap = a => Math.round(a / R8) * R8;
  const oct = (A, B, diagFirst) => { const dx = B.x - A.x, dy = B.y - A.y, m = Math.min(Math.abs(dx), Math.abs(dy));
    const D = { x: Math.sign(dx) * m, y: Math.sign(dy) * m }, S = { x: dx - D.x, y: dy - D.y };
    const f = diagFirst ? D : S; const M = { x: A.x + f.x, y: A.y + f.y };
    return Math.hypot(M.x - A.x, M.y - A.y) < 1 || Math.hypot(B.x - M.x, B.y - M.y) < 1 ? [A, B] : [A, M, B]; };
  /* all ways to split one 0/45/90 route: straight part split around the diagonal, or the reverse */
  const cands = (A, B) => { const dx = B.x - A.x, dy = B.y - A.y, m = Math.min(Math.abs(dx), Math.abs(dy));
    const D = { x: Math.sign(dx) * m, y: Math.sign(dy) * m }, S = { x: dx - D.x, y: dy - D.y }, out = [];
    for (const [P, Q] of [[S, D], [D, S]]) for (let t = 0; t <= 1.001; t += 0.125) {
      const p1 = { x: A.x + P.x * t, y: A.y + P.y * t }, p2 = { x: p1.x + Q.x, y: p1.y + Q.y };
      const pts = [A, p1, p2, B].filter((p, i, a) => !i || Math.hypot(p.x - a[i - 1].x, p.y - a[i - 1].y) > 0.5);
      out.push(pts); }
    return out; };
  /* inside Ukraine, with a small margin, tested on the country outline itself */
  const ua = pl.querySelector('.ua');
  /* country mask rasterised once (1 px = 1 map unit): a lookup instead of thousands of hit tests */
  let mask = null; try { const cv = document.createElement('canvas'); cv.width = 1080; cv.height = 756; const cx = cv.getContext('2d');
    cx.translate(20, 20); cx.fill(new Path2D(ua.getAttribute('d'))); mask = cx.getImageData(0, 0, 1080, 756).data; } catch (e) {}
  const inUA = (x, y) => { if (!mask) return true; const ix = Math.round(x) + 20, iy = Math.round(y) + 20;
    return ix >= 0 && iy >= 0 && ix < 1080 && iy < 756 && mask[(iy * 1080 + ix) * 4 + 3] > 127; };
  const inside = (x, y, m) => inUA(x, y) && (!m || (inUA(x + m, y) && inUA(x - m, y) && inUA(x, y + m) && inUA(x, y - m)));
  const outN = (pts, m) => { let n = 0; for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i], L = Math.hypot(b.x - a.x, b.y - a.y);
    for (let k = 1; k < L / 4; k++) { const u = k * 4 / L; if (!inside(a.x + (b.x - a.x) * u, a.y + (b.y - a.y) * u, m)) n++; } } return n; };
  const segs = [], X = (p, q, r, t) => { const d = (q.x - p.x) * (t.y - r.y) - (q.y - p.y) * (t.x - r.x); if (Math.abs(d) < 1e-9) return false;
    const u = ((r.x - p.x) * (t.y - r.y) - (r.y - p.y) * (t.x - r.x)) / d, v = ((r.x - p.x) * (q.y - p.y) - (r.y - p.y) * (q.x - p.x)) / d;
    return u > 0.02 && u < 0.98 && v > 0.02 && v < 0.98; };
  const hits = pts => { let n = 0; for (let i = 1; i < pts.length; i++) for (const s of segs) if (X(pts[i - 1], pts[i], s[0], s[1])) n++; return n; };
  const near = (pts, skip) => { let n = 0; for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i], L = Math.hypot(b.x - a.x, b.y - a.y);
    for (let k = 0; k <= L / 4; k++) { if (i === 1 && k * 4 < skip) continue; const u = Math.min(1, k * 4 / L), p = { x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u };
      if (Math.hypot(p.x - pts[pts.length - 1].x, p.y - pts[pts.length - 1].y) < 8) continue;
      for (const s of segs) { const vx = s[1].x - s[0].x, vy = s[1].y - s[0].y, L2 = vx * vx + vy * vy || 1, w = Math.max(0, Math.min(1, ((p.x - s[0].x) * vx + (p.y - s[0].y) * vy) / L2));
        if (Math.hypot(p.x - s[0].x - w * vx, p.y - s[0].y - w * vy) < 11) { n++; break; } } } } return n; };
  const lay = pts => { for (let i = 1; i < pts.length; i++) segs.push([pts[i - 1], pts[i]]); };
  /* polyline -> path with rounded corners (radius 7) so trucks turn smoothly */
  const draw = pts => { let d = `M${f1(pts[0].x)} ${f1(pts[0].y)}`;
    for (let i = 1; i < pts.length - 1; i++) { const p = pts[i - 1], c = pts[i], n = pts[i + 1];
      const l1 = Math.hypot(c.x - p.x, c.y - p.y), l2 = Math.hypot(n.x - c.x, n.y - c.y), r = Math.min(11, l1 / 2, l2 / 2);
      d += `L${f1(c.x - (c.x - p.x) / l1 * r)} ${f1(c.y - (c.y - p.y) / l1 * r)}Q${f1(c.x)} ${f1(c.y)} ${f1(c.x + (n.x - c.x) / l2 * r)} ${f1(c.y + (n.y - c.y) / l2 * r)}`; }
    const z = pts[pts.length - 1]; return d + `L${f1(z.x)} ${f1(z.y)}`; };
  const vias = [];
  groups.forEach(g => {
    let sx = 0, sy = 0; g.forEach(c => { sx += Math.cos(c.a); sy += Math.sin(c.a); });
    const ua = snap(Math.atan2(sy, sx)), dmin = Math.min(...g.map(c => c.d)), tl = g.length > 1 ? dmin * 0.45 : 0;
    const J = { x: K.x + Math.cos(ua) * tl, y: K.y + Math.sin(ua) * tl }, trunk = tl ? [K, J] : [K];
    if (tl) { lay(trunk); vias.push(J); }
    g.forEach(c => { const C = { x: c.x, y: c.y };
      let best = null, bs = 1e9;
      for (const r of cands(J, C)) { const sc = outN(r, 5) * 1000 + hits(r) * 100 + near(r, 14) * 20 + r.length; if (sc < bs) { bs = sc; best = r; } }
      lay(best);
      const pts = tl ? [K].concat(best) : best;
      c.p.setAttribute('d', draw(pts)); vias.push(C); });
  });
  /* vias: pads where traces fork and where they land in a city */
  const NS = 'http://www.w3.org/2000/svg', vg = document.createElementNS(NS, 'g'); vg.setAttribute('class', 'via');
  vg.innerHTML = vias.map(v => `<circle cx="${f1(v.x)}" cy="${f1(v.y)}" r="3.6"/>`).join('') + `<circle cx="${K.x}" cy="${K.y}" r="6"/>`;
  pl.appendChild(vg);

  /* faint decorative traces that fill the board evenly: grown from the real routes, 0/45/90 only,
     inside the border, never touching other traces. Seeded random, so the pattern is the same every visit. */
  let seed = 20261218; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  const dseg = (p, a, b) => { const vx = b.x - a.x, vy = b.y - a.y, L2 = vx * vx + vy * vy || 1, u = Math.max(0, Math.min(1, ((p.x - a.x) * vx + (p.y - a.y) * vy) / L2));
    return Math.hypot(p.x - a.x - u * vx, p.y - a.y - u * vy); };
  const clear = (pts, skip) => { for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i], L = Math.hypot(b.x - a.x, b.y - a.y);
      for (let k = 0; k <= L / 4; k++) { if (i === 1 && k * 4 < skip) continue; const u = Math.min(1, k * 4 / L), p = { x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u };
        if (!inside(p.x, p.y, 6)) return false; for (const s of segs) if (dseg(p, s[0], s[1]) < 13) return false; } }
    return true; };
  const seeds = []; segs.forEach(([a, b]) => { const L = Math.hypot(b.x - a.x, b.y - a.y); for (let k = 12; k < L - 12; k += 18) seeds.push({ x: a.x + (b.x - a.x) * k / L, y: a.y + (b.y - a.y) * k / L }); });
  const deco = [], dvia = [];
  for (let it = 0; it < 2600 && seeds.length; it++) {
    const o = seeds[Math.floor(rnd() * seeds.length)], d1 = Math.floor(rnd() * 8) * R8, l1 = 16 + rnd() * 46;
    const p1 = { x: o.x + Math.cos(d1) * l1, y: o.y + Math.sin(d1) * l1 }, pts = [o, p1];
    if (rnd() < 0.65) { const d2 = d1 + (rnd() < 0.5 ? R8 : -R8), l2 = 12 + rnd() * 40; pts.push({ x: p1.x + Math.cos(d2) * l2, y: p1.y + Math.sin(d2) * l2 }); }
    if (!clear(pts, 17)) continue;
    lay(pts); deco.push(pts); dvia.push(pts[pts.length - 1]);
    for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i], L = Math.hypot(b.x - a.x, b.y - a.y);
      for (let k = 14; k < L; k += 16) seeds.push({ x: a.x + (b.x - a.x) * k / L, y: a.y + (b.y - a.y) * k / L }); }
  }
  /* islands: where growth could not reach (far south, Crimea), start short traces of their own */
  for (let gy = 0; gy < 716; gy += 34) for (let gx = 0; gx < 1040; gx += 34) {
    const o = { x: gx + (rnd() - 0.5) * 16, y: gy + (rnd() - 0.5) * 16 };
    if (!inside(o.x, o.y, 8) || segs.some(s => dseg(o, s[0], s[1]) < 24)) continue;
    for (let tr = 0; tr < 6; tr++) { const d1 = Math.floor(rnd() * 8) * R8, l1 = 16 + rnd() * 34, p1 = { x: o.x + Math.cos(d1) * l1, y: o.y + Math.sin(d1) * l1 }, pts = [o, p1];
      if (rnd() < 0.6) { const d2 = d1 + (rnd() < 0.5 ? R8 : -R8), l2 = 10 + rnd() * 28; pts.push({ x: p1.x + Math.cos(d2) * l2, y: p1.y + Math.sin(d2) * l2 }); }
      if (!clear(pts, 0)) continue; lay(pts); deco.push(pts); dvia.push(o, pts[pts.length - 1]); break; } }
  const dg = document.createElementNS(NS, 'g'); dg.setAttribute('class', 'deco');
  dg.innerHTML = `<path d="${deco.map(draw).join('')}"/>` + dvia.map(v => `<circle cx="${f1(v.x)}" cy="${f1(v.y)}" r="2.3"/>`).join('');
  pl.insertBefore(dg, pl.querySelector('.ar0'));
  const st = document.createElement('style'); st.textContent = CSS + BCSS; (root.head || root).appendChild(st);

  const Z = 0;                                    /* trucks drive on the map surface (cities too) */
  const SPEED = 35;                               /* map units per second */
  const EVERY = (navigator.hardwareConcurrency || 8) <= 4 ? 1.1 : 0.6;   /* seconds between departures */
  const MAX = 9;

  const geo = () => { const W = w.clientWidth, H = w.clientHeight, s = Math.min(W / 1040, H / 716);
    return { s, ox: (W - 1040 * s) / 2 + 20 * s, oy: (H - 716 * s) / 2 + 20 * s }; };
  /* one face: a x b div centred on the origin, then placed by transform */
  const face = (p, a, b, tf, bg, rad, cls) => { const f = document.createElement('i');
    f.style.cssText = `width:${a}px;height:${b}px;left:${-a / 2}px;top:${-b / 2}px;transform:${tf};background:${bg || 'none'}` + (rad ? `;border-radius:${rad}` : '');
    if (cls) f.className = cls; p.appendChild(f); return f; };
  const side = s => `rotateX(-90deg)${s < 0 ? ' rotateY(180deg)' : ''}`;

  function wheel(p, x, y, r) {
    for (const dy of [-0.9, 0.9]) face(p, 2 * r, 2 * r, `translate3d(${x}px,${y + dy}px,${r}px) rotateX(90deg)`,
      'radial-gradient(circle,#8a8d90 0 26%,#1a1a1a 30% 58%,#060606 62%)', '50%');
    face(p, 2 * r * 0.9, 1.8, `translate3d(${x}px,${y}px,${2 * r - 0.1}px)`, '#0a0a0a', '1px');
  }
  function truck() {
    const e = document.createElement('div'); e.className = 'eg-trk';
    const W = 12, c0 = 3;                          /* width; body height above the road */
    face(e, 42, 17, 'translate3d(1px,0,0.4px)', '', '', 'sh');
    for (const x of [15, -9, -14.6]) for (const s of [1, -1]) wheel(e, x, s * (W / 2 - 0.5), 2.7);
    face(e, 36, W - 3, `translate3d(1px,0,${c0 - 0.4}px)`, '#050505');
    /* cargo box, logo on both sides */
    const cl = 26, ch = 13, cx = -5;
    face(e, cl, W, `translate3d(${cx}px,0,${c0 + ch}px)`, 'linear-gradient(#ff2a40,#e0001a)', '2.2px');
    for (const s of [1, -1]) face(e, cl, ch, `translate3d(${cx}px,${s * W / 2}px,${c0 + ch / 2}px) ${side(s)}`,
      'linear-gradient(180deg,#f3001b,#c80016)', '2px 2px 1px 1px');
    face(e, ch, W, `translate3d(${cx + cl / 2}px,0,${c0 + ch / 2}px) rotateY(90deg)`, '#b80014', '2px 1px 1px 2px');
    face(e, ch, W, `translate3d(${cx - cl / 2}px,0,${c0 + ch / 2}px) rotateY(90deg)`, 'linear-gradient(90deg,#d8001a,#b80014)', '2px 1px 1px 2px');
    face(e, ch - 2, 0.5, `translate3d(${cx - cl / 2 - 0.1}px,0,${c0 + ch / 2}px) rotateY(90deg)`, '#9a000f');
    /* cab: rounded nose, windscreen, side windows, bumper, headlights */
    const kl = 9, kh = 10, kx = 13.6;
    face(e, kl, W, `translate3d(${kx}px,0,${c0 + kh}px)`, '#252525', '1px 3.5px 3.5px 1px');
    for (const s of [1, -1]) face(e, kl, kh, `translate3d(${kx}px,${s * W / 2}px,${c0 + kh / 2}px) ${side(s)}`,
      'linear-gradient(160deg,#9aa1a7,#4b5257) center 28%/5px 3.4px no-repeat,linear-gradient(180deg,#191919,#0b0b0b)', '2.5px 2.5px 1px 1px');
    face(e, kh, W, `translate3d(${kx + kl / 2}px,0,${c0 + kh / 2}px) rotateY(90deg)`,
      'linear-gradient(90deg,#11161a 0 7%,#7d868d 7% 44%,#0e0e0e 44%)', '3px 1px 1px 3px');
    face(e, 2.2, W - 0.6, `translate3d(${kx + kl / 2 + 0.2}px,0,${c0 + 0.9}px) rotateY(90deg)`, '#3a3a3a', '1px');
    for (const s of [1, -1]) face(e, 1.4, 1.6, `translate3d(${kx + kl / 2 + 0.25}px,${s * (W / 2 - 1.8)}px,${c0 + 2.8}px) rotateY(90deg)`, '#fff4d6', '0.6px');
    return e;
  }

  const live = []; let t = 0, next = 0, order = [], gap = 60;
  /* trucks keep their distance: a new one leaves Kyiv only when the start is clear, and a truck waits
     while another one is right in front of it (on a shared trunk they queue instead of driving through) */
  function spawn() {
    if (live.length >= MAX) return true;
    if (live.some(v => v.s < gap)) return false;
    if (!order.length) order = paths.map((_, i) => i).sort(() => Math.random() - 0.5);
    const p = paths[order.pop()], L = p.getTotalLength(), el = truck();
    w.appendChild(el); const v = { p, L, el, s: 0 };
    /* pin bubble with a random device above the truck: a probe on the truck gives its screen position */
    const pr = document.createElement('i'); pr.className = 'eg-pr'; pr.style.transform = 'translate3d(0,0,26px)'; el.appendChild(pr);
    const b = document.createElement('div'); b.className = 'eg-bub';
    b.innerHTML = `<div><img src="${new URL(pick() + '.webp', import.meta.url).href}" alt=""></div>`;
    ov.appendChild(b); v.b = b; v.pr = pr;
    live.push(v); return true;
  }
  function step(dt) {
    t += dt; placeLabels();
    const g = geo(), k = Math.max(0.55, g.s) * 1.3 * 0.7;
    gap = 42 * k / g.s + 12 + 14;                       /* truck length on the map + a little air */
    if (t >= next && spawn()) next = t + EVERY;
    for (let i = 0; i < live.length; i++) {
      const v = live[i];
      let s1 = Math.min(v.L, v.s + SPEED * dt);
      const q = v.p.getPointAtLength(s1), q2 = v.p.getPointAtLength(Math.min(v.L, s1 + 2));
      const hx = q2.x - q.x, hy = q2.y - q.y;
      for (let j = 0; j < i; j++) { const o = live[j]; if (!o.pos) continue;
        const dx = o.pos.x - q.x, dy = o.pos.y - q.y;
        if (Math.hypot(dx, dy) < gap && dx * hx + dy * hy > 0) { s1 = v.s; break; } }
      v.s = s1;
    }
    for (let i = live.length - 1; i >= 0; i--) {
      const v = live[i], u = v.s / v.L;
      if (u >= 1) { v.el.remove(); if (v.b) v.b.remove(); live.splice(i, 1); continue; }
      const d = v.s, a = v.p.getPointAtLength(d), b = v.p.getPointAtLength(Math.min(v.L, d + 2)), a0 = v.p.getPointAtLength(Math.max(0, d - 2));
      v.pos = a;
      /* heading eases toward the road direction (about 0.3 s lag) instead of snapping at corners */
      const tgt = Math.atan2(b.y - a0.y, b.x - a0.x) * 180 / Math.PI;
      if (v.ang === undefined) v.ang = tgt; else { const dd = ((tgt - v.ang + 540) % 360) - 180; v.ang += dd * (1 - Math.exp(-dt / 0.3)); }
      const ang = v.ang;
      /* arrive/leave: grow out of the city point and shrink into it. Opacity goes on the faces (--o),
         never on the truck itself: opacity on a preserve-3d group flattens it into a flat card. */
      const f = Math.min(1, u / 0.1, (1 - u) / 0.1), e = 1 - Math.pow(1 - f, 3), kk = k * (0.15 + 0.85 * e);
      v.el.style.transform = `translate3d(${(g.ox + a.x * g.s).toFixed(1)}px,${(g.oy + a.y * g.s).toFixed(1)}px,${Z}px) rotateZ(${ang.toFixed(1)}deg) scale3d(${kk.toFixed(3)},${kk.toFixed(3)},${kk.toFixed(3)})`;
      const o = Math.min(1, f * 2.5);
      if (v.b) { const r = v.pr.getBoundingClientRect(), m = mp.getBoundingClientRect(), Kz = parseFloat(root.host && root.host.style.zoom) || 1;
        v.b.style.transform = `translate(${((r.left - m.left) / Kz).toFixed(1)}px,${((r.top - m.top) / Kz - 4).toFixed(1)}px)`;
        v.b.firstChild.style.transform = 'translate(-50%,-14px) rotate(-45deg)' + ` scale(${(0.3 + 0.7 * e).toFixed(2)})`; v.b.style.opacity = o.toFixed(2);
        v.b.style.zIndex = Math.max(1, Math.round(r.top - m.top)); }   /* lower on screen = closer to the viewer = in front */
      if (v.o !== o) { v.el.style.setProperty('--o', o.toFixed(2)); v.o = o; }
    }
  }
  placeLabels(true); addEventListener('resize', () => placeLabels(true));
  for (let i = 0; i < 40; i++) step(0.1);        /* the map is already busy when the section opens */

  let on = false, raf = 0, last = 0;
  const loop = n => { step(Math.min(0.05, (n - last) / 1000)); last = n; raf = requestAnimationFrame(loop); };
  const run = v => { v = v && !document.hidden; if (v === on) return; on = v;
    if (on) { last = performance.now(); raf = requestAnimationFrame(loop); } else cancelAnimationFrame(raf); };
  let vis = false;
  new IntersectionObserver(es => { vis = es[es.length - 1].isIntersecting; run(vis); }).observe(w.parentNode || w);
  document.addEventListener('visibilitychange', () => run(vis));
  window.__egTrucks = { step, live };                   /* for previews/recording */
}
