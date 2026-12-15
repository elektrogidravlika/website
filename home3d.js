// Abstract animated scheme: one wire through four zones aligned with the stage columns below.
// 1 lay: coil unwinds into the line · 2 test: gauge settles on the resistance · 3 protect: lightning spike is flattened
// 4 fire: charge segments fill, then a burst. window.EG3D.setStage(n) highlights a zone (same API as before).
(() => {
const box = window.EGH_ROOT.getElementById('diag');
if (!box) return;
const Y = 165, f = n => Math.round(n * 10) / 10;

/* 1 — coil (Archimedean spiral) unwinding into the line, distance ticks */
let sp = '', cx = 120;
for (let i = 0; i <= 220; i++) {
  const t = i / 220, th = t * Math.PI * 7, r = 6 + 62 * t;
  sp += (i ? 'L' : 'M') + f(cx + r * Math.cos(th)) + ' ' + f(Y + r * Math.sin(th));
}
const spEnd = [cx + 68 * Math.cos(Math.PI * 7), Y + 68 * Math.sin(Math.PI * 7)]; // leftmost point (θ=7π)
const coilPath = sp + `C${f(spEnd[0] - 10)} ${f(Y + 80)} ${f(cx + 40)} ${Y + 84} 200 ${Y}L400 ${Y}`;
let ticks = '';
for (let x = 220; x <= 380; x += 20) ticks += `<line class="tk" x1="${x}" y1="${Y + 8}" x2="${x}" y2="${Y + (x % 80 === 60 ? 18 : 13)}"/>`;
const z1 = `<path class="b" d="${coilPath}"/><path class="hot p1" pathLength="100" d="${coilPath}"/>${ticks}
<text class="mn" x="220" y="${Y + 36}">0</text><text class="mn" x="380" y="${Y + 36}" text-anchor="end">120 м</text>`;

/* 2 — gauge over the wire, needle settles, readout */
let arc = '', gt = '';
const gx = 200, gy = Y, R = 92;
for (let i = 0; i <= 60; i++) { const a = (200 + i * 140 / 60) * Math.PI / 180; arc += (i ? 'L' : 'M') + f(gx + R * Math.cos(a)) + ' ' + f(gy + R * Math.sin(a)); }
for (let i = 0; i <= 14; i++) { const a = (200 + i * 10) * Math.PI / 180, l = i % 7 === 0 ? 14 : 7; gt += `<line class="tk" x1="${f(gx + R * Math.cos(a))}" y1="${f(gy + R * Math.sin(a))}" x2="${f(gx + (R - l) * Math.cos(a))}" y2="${f(gy + (R - l) * Math.sin(a))}"/>`; }
const z2 = `<path class="b" d="M0 ${Y}L400 ${Y}"/><path class="hot p2" pathLength="100" d="M0 ${Y}L400 ${Y}"/>
<path class="arc" d="${arc}"/>${gt}<g class="ndl"><line class="nd" x1="${gx}" y1="${gy}" x2="${gx}" y2="${gy - R + 18}"/></g><circle class="hub" cx="${gx}" cy="${gy}" r="7"/>
<text class="mn big ok" x="${gx}" y="${Y + 44}" text-anchor="middle">лінія в нормі</text>`;

/* 3 — lightning hits the line, spike before the shield, calm after it */
const bolt = `M118 18L150 84L132 88L176 152`;
const spike = `M0 ${Y}L80 ${Y}L96 ${Y - 4}L110 ${Y - 104}L124 ${Y - 6}L140 ${Y}L166 ${Y}`;
const calm = `M234 ${Y}L270 ${Y}C290 ${Y} 296 ${Y - 18} 312 ${Y - 18}C328 ${Y - 18} 334 ${Y} 354 ${Y}L400 ${Y}`;
const z3 = `<path class="bolt" d="${bolt}"/><path class="b" d="${spike}"/><path class="hot sp" pathLength="100" d="${spike}"/>
<path class="shd" d="M200 ${Y - 38}L232 ${Y - 26}L232 ${Y + 6}C232 ${Y + 26} 216 ${Y + 36} 200 ${Y + 42}C184 ${Y + 36} 168 ${Y + 26} 168 ${Y + 6}L168 ${Y - 26}Z"/>
<path class="b" d="${calm}"/><path class="hot p3" pathLength="100" d="${calm}"/>
<text class="mn" x="8" y="${Y + 36}">грозовий імпульс</text><text class="mn" x="312" y="${Y + 36}" text-anchor="middle">безпечно</text>`;

/* 4 — charge segments fill, then the burst at the end of the line */
let seg = '';
for (let i = 0; i < 4; i++) seg += `<rect class="sg sg${i}" x="${70}" y="${Y - 112 + (3 - i) * 24}" width="34" height="18" rx="4"/>`;
let rays = '';
for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; rays += `<line class="ray" x1="${f(320 + 22 * Math.cos(a))}" y1="${f(Y + 22 * Math.sin(a))}" x2="${f(320 + 46 * Math.cos(a))}" y2="${f(Y + 46 * Math.sin(a))}"/>`; }
const z4 = `<path class="b" d="M0 ${Y}L320 ${Y}"/><path class="b" d="M87 ${Y - 22}L87 ${Y}"/><path class="hot p4" pathLength="100" d="M110 ${Y}L320 ${Y}"/>${seg}
<g class="burst"><circle class="bw" cx="320" cy="${Y}" r="16"/><circle class="bw b2" cx="320" cy="${Y}" r="16"/>${rays}</g><circle class="core" cx="320" cy="${Y}" r="6"/>
<text class="mn" x="87" y="${Y + 36}" text-anchor="middle">заряд</text><text class="mn" x="320" y="${Y + 80}" text-anchor="middle">підрив</text>`;

const zone = (n, inner) => `<div class="z" data-s="${n}"><svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${inner}</svg></div>`;
box.querySelectorAll('canvas,.lbls,svg,.flow').forEach(e => e.remove());
box.insertAdjacentHTML('beforeend', `<div class="flow" data-stage="0" role="img" aria-label="Схема етапів: прокласти, перевірити, захистити, підірвати">${zone(1, z1)}${zone(2, z2)}${zone(3, z3)}${zone(4, z4)}</div>`);
const root = box.querySelector('.flow');
window.EG3D = { setStage: n => { root.dataset.stage = n || 0; } };
EG3D.setStage(window.EG3D_pending || 0);
})();
