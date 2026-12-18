/* EG home, «Як ми працюємо»: small black 3D trucks with the EG logo drive from Kyiv along the delivery routes.
   Pure CSS 3D (div faces inside the map's preserve-3d layer), no libraries. Desktop only: home.js loads it
   after it builds the 3D map (.m3d). Pauses while the section is off screen or the tab is hidden. */
const LOGO = new URL('logo-on-dark.png', import.meta.url).href;
const CSS = `
#buy .m3d .ar1,#buy .m3d .tp .ar0{display:none}
#buy .m3d .pl .ar0{display:inline!important;stroke:#111;stroke-opacity:.3;stroke-width:1.3;stroke-linejoin:round}
.eg-trk{position:absolute;left:0;top:0;transform-style:preserve-3d;pointer-events:none}
.eg-trk i{position:absolute;display:block;opacity:var(--o,1)}
.eg-trk .sh{background:rgba(0,0,0,.22);filter:blur(3px);border-radius:3px}`;

export default function start(w) {
  const root = w.getRootNode(), tp = w.querySelector('svg.tp');
  if (!tp) return;
  const pl = w.querySelector('svg.pl') || tp;
  const paths = [...pl.querySelectorAll('.ar0')];
  /* road ends on the surface: the cities float above it, so mark their footprints (Kyiv = red hub) */
  const pn = w.querySelector('svg.pn');
  if (pn) pn.querySelectorAll('circle').forEach(c => { const kyiv = Math.abs(c.getAttribute('cx') - 465.6) < 1 && Math.abs(c.getAttribute('cy') - 169.1) < 1;
    c.setAttribute('r', kyiv ? 5 : 2.8); c.setAttribute('opacity', kyiv ? 1 : 0.6); if (kyiv) c.setAttribute('fill', '#F3001B'); });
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
  const f1 = v => v.toFixed(1);
  groups.forEach((g, gi) => {
    let sx = 0, sy = 0; g.forEach(c => { sx += Math.cos(c.a); sy += Math.sin(c.a); });
    const ux = sx / Math.hypot(sx, sy), uy = sy / Math.hypot(sx, sy), px = -uy, py = ux, sgn = gi % 2 ? 1 : -1;
    const dmin = Math.min(...g.map(c => c.d)), tl = g.length > 1 ? dmin * 0.5 : 0;
    const J = { x: K.x + ux * tl, y: K.y + uy * tl }, bend = tl * 0.12 * sgn;
    const trunk = tl ? `C${f1(K.x + ux * tl * 0.35 + px * bend)} ${f1(K.y + uy * tl * 0.35 + py * bend)} ${f1(J.x - ux * tl * 0.35 + px * bend)} ${f1(J.y - uy * tl * 0.35 + py * bend)} ${f1(J.x)} ${f1(J.y)}` : '';
    g.forEach(c => {
      const bx = c.x - J.x, by = c.y - J.y, bl = Math.hypot(bx, by), vx = bx / bl, vy = by / bl;
      /* leave the junction along the trunk, arrive with a slight S so the road looks driven, not drawn */
      const s2 = (tl ? 0.06 : 0.1) * bl * -sgn, wx = -vy, wy = vx;
      const q1x = J.x + (tl ? ux : vx) * bl * 0.38, q1y = J.y + (tl ? uy : vy) * bl * 0.38;
      const q2x = c.x - vx * bl * 0.32 + wx * s2, q2y = c.y - vy * bl * 0.32 + wy * s2;
      c.p.setAttribute('d', `M${f1(K.x)} ${f1(K.y)}${trunk}C${f1(q1x)} ${f1(q1y)} ${f1(q2x)} ${f1(q2y)} ${f1(c.x)} ${f1(c.y)}`);
    });
  });
  const st = document.createElement('style'); st.textContent = CSS; (root.head || root).appendChild(st);

  const Z = 0;                                    /* trucks drive on the map surface (cities float at 34px) */
  const SPEED = 70;                               /* map units per second */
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
    face(e, cl, W, `translate3d(${cx}px,0,${c0 + ch}px)`, 'linear-gradient(#2b2b2b,#202020)', '2.2px');
    for (const s of [1, -1]) face(e, cl, ch, `translate3d(${cx}px,${s * W / 2}px,${c0 + ch / 2}px) ${side(s)}`,
      `url(${LOGO}) center 50%/13px 3.95px no-repeat,linear-gradient(180deg,#1b1b1b,#0b0b0b)`, '2px 2px 1px 1px');
    face(e, ch, W, `translate3d(${cx + cl / 2}px,0,${c0 + ch / 2}px) rotateY(90deg)`, '#141414', '2px 1px 1px 2px');
    face(e, ch, W, `translate3d(${cx - cl / 2}px,0,${c0 + ch / 2}px) rotateY(90deg)`, 'linear-gradient(90deg,#1a1a1a,#121212)', '2px 1px 1px 2px');
    face(e, ch - 2, 0.5, `translate3d(${cx - cl / 2 - 0.1}px,0,${c0 + ch / 2}px) rotateY(90deg)`, '#2e2e2e');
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

  const live = []; let t = 0, next = 0, order = [];
  function spawn() {
    if (live.length >= MAX) return;
    if (!order.length) order = paths.map((_, i) => i).sort(() => Math.random() - 0.5);
    const p = paths[order.pop()], L = p.getTotalLength(), el = truck();
    w.appendChild(el); live.push({ p, L, el, t0: t, dur: L / SPEED });
  }
  function step(dt) {
    t += dt;
    if (t >= next) { spawn(); next = t + EVERY; }
    const g = geo(), k = Math.max(0.55, g.s) * 1.3;
    for (let i = live.length - 1; i >= 0; i--) {
      const v = live[i], u = (t - v.t0) / v.dur;
      if (u >= 1) { v.el.remove(); live.splice(i, 1); continue; }
      const d = u * v.L, a = v.p.getPointAtLength(d), b = v.p.getPointAtLength(Math.min(v.L, d + 2)), a0 = v.p.getPointAtLength(Math.max(0, d - 2));
      const ang = Math.atan2(b.y - a0.y, b.x - a0.x) * 180 / Math.PI;
      /* arrive/leave: grow out of the city point and shrink into it. Opacity goes on the faces (--o),
         never on the truck itself: opacity on a preserve-3d group flattens it into a flat card. */
      const f = Math.min(1, u / 0.1, (1 - u) / 0.1), e = 1 - Math.pow(1 - f, 3), kk = k * (0.15 + 0.85 * e);
      v.el.style.transform = `translate3d(${(g.ox + a.x * g.s).toFixed(1)}px,${(g.oy + a.y * g.s).toFixed(1)}px,${Z}px) rotateZ(${ang.toFixed(1)}deg) scale3d(${kk.toFixed(3)},${kk.toFixed(3)},${kk.toFixed(3)})`;
      const o = Math.min(1, f * 2.5);
      if (v.o !== o) { v.el.style.setProperty('--o', o.toFixed(2)); v.o = o; }
    }
  }
  for (let i = 0; i < 40; i++) step(0.1);        /* the map is already busy when the section opens */

  let on = false, raf = 0, last = 0;
  const loop = n => { step(Math.min(0.05, (n - last) / 1000)); last = n; raf = requestAnimationFrame(loop); };
  const run = v => { v = v && !document.hidden; if (v === on) return; on = v;
    if (on) { last = performance.now(); raf = requestAnimationFrame(loop); } else cancelAnimationFrame(raf); };
  let vis = false;
  new IntersectionObserver(es => { vis = es[es.length - 1].isIntersecting; run(vis); }).observe(w.parentNode || w);
  document.addEventListener('visibilitychange', () => run(vis));
  window.__egTrucks = { step };                   /* for previews/recording */
}
