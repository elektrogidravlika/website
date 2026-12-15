// Front-view outline drawing of an electric blasting network from EG devices.
// Outlines traced from Daniel's straight-on photos (ВИХОР, ЦЕРБЕР) and his КРАТОС sketch; labels are real text.
// Stages: 1 lay (ПЕТД-200 + line), 2 test (СЕНСОР-2, СЕНСОР-1М), 3 protect (КРАТОС), 4 fire (ВИХОР, ЦЕРБЕР).
// window.EG3D.setStage(n) highlights a stage (same API as the old 3D scene).
(() => {
const box = window.EGH_ROOT.getElementById('diag');
if (!box) return;
const T = (s, x, y, size, cls = 'tw', extra = '') => `<text class="${cls}" x="${x}" y="${y}" font-size="${size}" ${extra}>${s}</text>`;
const C = (x, y, r, cls) => `<circle class="${cls}" cx="${x}" cy="${y}" r="${r}"/>`;
const knurl = (x, y, r, cls) => { let s = C(x, y, r, cls); for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; s += `<line class="kn" x1="${(x + Math.cos(a) * r * .78).toFixed(1)}" y1="${(y + Math.sin(a) * r * .78).toFixed(1)}" x2="${(x + Math.cos(a) * r).toFixed(1)}" y2="${(y + Math.sin(a) * r).toFixed(1)}"/>`; } return s + C(x, y, r * .42, 'brs') + C(x, y, r * .2, 'hole'); };

/* ВИХОР — local coords of the front photo crop (400×950 px) */
function vykhor() {
  let s = '';
  s += `<path class="o" d="M63 160 C40 160 22 170 20 190 L18 730 C18 750 40 760 63 760 Z"/>`; // grip
  s += `<path class="gr" d="M22 255 C40 262 52 262 62 258 M22 290 C40 296 52 296 62 292 M22 370 C40 377 52 377 62 373 M22 400 C40 406 52 406 62 402"/>`;
  s += C(40, 222, 17, 'btr') + C(40, 337, 17, 'btk');
  s += `<path class="o" d="M72 770 L118 770 L118 905 C118 925 108 935 95 935 C82 935 72 925 72 905 Z M327 770 L375 770 L375 905 C375 925 365 935 351 935 C337 935 327 925 327 905 Z"/>`; // guard legs
  s += `<rect class="o" x="63" y="16" width="320" height="754" rx="22"/>`;
  [[90, 42], [355, 42], [90, 742], [355, 742]].forEach(([x, y]) => s += C(x, y, 14, 'hl'));
  [[168, 790], [238, 790]].forEach(([x, y]) => s += `<rect class="tm" x="${x}" y="${y}" width="56" height="128" rx="14"/><line class="kn" x1="${x}" y1="${y + 30}" x2="${x + 56}" y2="${y + 30}"/><rect class="hole" x="${x + 24}" y="${y + 80}" width="8" height="24" rx="3"/>`);
  [137, 160, 183, 234].forEach(x => s += C(x, 147, 7, 'led'));
  [148, 172, 196, 220].forEach(y => s += C(298, y, 6.5, 'led'));
  s += `<rect class="dsh" x="216" y="20" width="38" height="146" rx="6"/>`;
  [['ГОТОВ', 137], ['ЖИВЛЕННЯ', 160], ['МЕРЕЖА', 183], ['ЗАРЯД АКБ', 234]].forEach(([t, x]) => s += T(t, 0, 0, 15, 'tw b', `transform="translate(${x + 5} 128) rotate(-90)"`));
  s += T('АКБ %', 293, 124, 16, 'tw b');
  ['100', '75', '50', '25'].forEach((t, i) => s += T(t, 312, 154 + i * 24, 16, 'tw b'));
  s += T('◄ ПІДРИВ', 76, 230, 22, 'tr b') + T('◄ ЗАРЯД', 78, 325, 22, 'tw b') + T('ТРИМАТИ', 104, 346, 14, 'tw b');
  s += T('МП «ВИХОР»', 222, 462, 34, 'tw b', 'text-anchor="middle"');
  s += T('Rмер.: 2.4-150 Ом', 110, 700, 13, 'tw b') + T('IP65', 296, 700, 14, 'tw b') + T('–', 184, 737, 16, 'tw b') + T('+', 258, 737, 16, 'tw b');
  return s;
}
/* ЦЕРБЕР — local coords of the photo crop (460×620 px) */
function cerber() {
  let s = `<path class="o" d="M80 38 L365 38 C395 38 415 60 415 95 L415 535 C415 565 395 585 360 585 L85 585 C50 585 30 565 30 535 L30 95 C30 60 50 38 80 38 Z"/>`;
  s += `<rect class="pn" x="66" y="98" width="314" height="420" rx="14"/><rect class="pb" x="76" y="106" width="294" height="400" rx="6"/>`;
  s += `<line class="sp" x1="172" y1="118" x2="172" y2="490"/><line class="sp" x1="270" y1="118" x2="270" y2="490"/>`;
  [122, 220, 318].forEach((x, i) => {
    s += knurl(x, 150, 28, 'btk') + T(String(i + 1), x, 245, 40, 'tw b', 'text-anchor="middle"');
    s += knurl(x, 287, 31, 'btr') + T('ПІДКЛ.', x, 368, 24, 'tr b', 'text-anchor="middle"');
    s += C(x, 412, 28, 'btk') + `<rect class="hole" x="${x - 5}" y="396" width="10" height="32" rx="4"/>` + T('ВІДКЛ.', x, 472, 24, 'tw b', 'text-anchor="middle"');
  });
  return s;
}
/* КРАТОС — from Daniel's sketch: cylinder Ø25×30, «ДО ЕВМ» from the top centre, «ДО ДЕТОНАТОРУ» from the side wall */
function kratos() {
  let s = `<path class="o" d="M0 12 L0 92 C0 104 22 112 50 112 C78 112 100 104 100 92 L100 12"/><ellipse class="o" cx="50" cy="12" rx="50" ry="12"/><ellipse class="ln" cx="50" cy="12" rx="36" ry="8"/>`;
  s += T('ТОВ «ЕЛЕКТРОГІДРАВЛІКА»', 50, 44, 6.5, 'tw b', 'text-anchor="middle"') + T('ГЗП «КРАТОС»', 50, 60, 12, 'tw b', 'text-anchor="middle"');
  s += T('Uроб. ≤ 400В', 8, 78, 7, 'tw') + T('R=12 Ом±10%', 8, 88, 7, 'tw') + `<rect class="ln" x="68" y="72" width="24" height="14" rx="2"/>` + T('IP65', 80, 82, 7, 'tw b', 'text-anchor="middle"');
  return s;
}
/* ПЕТД-200 reel (provisional, from the catalogue photo): black spool with flanges and a white label */
function reel() {
  return `<rect class="o" x="0" y="0" width="120" height="16" rx="6"/><rect class="o" x="10" y="16" width="100" height="148" rx="4"/><rect class="o" x="0" y="164" width="120" height="16" rx="6"/>
  <rect class="lb" x="22" y="40" width="76" height="100" rx="3"/><text class="tk b" x="60" y="62" font-size="14" text-anchor="middle">EG</text><text class="tk" x="60" y="84" font-size="8" text-anchor="middle">ПЕТД-200</text><text class="tk" x="60" y="98" font-size="7" text-anchor="middle">провід мідний</text><text class="tk" x="60" y="110" font-size="7" text-anchor="middle">емальований</text>`;
}
/* СЕНСОР-2 (provisional): 105×53×28, spring terminals on top, display */
function sensor2() {
  return `<rect class="tm" x="22" y="0" width="22" height="26" rx="5"/><rect class="tm" x="62" y="0" width="22" height="26" rx="5"/>
  <rect class="o" x="0" y="22" width="106" height="210" rx="20"/><rect class="scr" x="20" y="70" width="66" height="36" rx="4"/><text class="tg" x="53" y="94" font-size="16" text-anchor="middle">12.4</text>
  <text class="tw b" x="53" y="56" font-size="10" text-anchor="middle">Ω 0,30–900 Ом</text><text class="tw b" x="53" y="140" font-size="12" text-anchor="middle">ВО «СЕНСОР-2»</text><text class="tw b" x="53" y="214" font-size="9" text-anchor="middle">IP65</text>`;
}
/* СЕНСОР-1М (provisional): 70×50×22, brass pads, «ОПІР» and «БАТ./МЕРЕЖА» */
function sensor1m() {
  return `<rect class="o" x="0" y="0" width="160" height="100" rx="20"/>` + C(30, 38, 14, 'brs') + C(130, 38, 14, 'brs') + C(58, 28, 4, 'led') + C(58, 46, 4, 'led') +
  `<text class="tw" x="66" y="31" font-size="7">ОПІР</text><text class="tw" x="66" y="49" font-size="7">БАТ./МЕРЕЖА</text><text class="tw b" x="80" y="72" font-size="8.5" text-anchor="middle">ІНДИКАТОР ОПОРУ</text><text class="tw b" x="80" y="85" font-size="8.5" text-anchor="middle">«СЕНСОР-1М»</text>`;
}
const ed = () => `<rect class="ed" x="0" y="0" width="64" height="16" rx="5"/><line class="kn" x1="12" y1="0" x2="12" y2="16"/>`;

const W = [], D = [], L = [];
let del = 0;
const wire = (st, d, opt = {}) => W.push(`<g class="s${st}"><path class="w${opt.dash ? ' wd' : ''}" d="${d}"/>${opt.dash ? '' : `<path class="pl" pathLength="100" style="animation-delay:${(del += .25).toFixed(2)}s" d="${d}"/>`}</g>`);
const dev = (st, x, y, sc, html) => D.push(`<g class="s${st}" transform="translate(${x} ${y}) scale(${sc})">${html}</g>`);
const label = (st, x, y, s) => { const w = s.length * 7.6 + 24; L.push(`<g class="s${st}"><rect class="lr" x="${x - w / 2}" y="${y - 15}" width="${w}" height="22" rx="11"/><text class="lt" x="${x}" y="${y}">${s}</text></g>`); };

const GY = 338; // floor line
dev(4, 20, GY - 950 * .3, .3, vykhor());               // 120 × 285
dev(4, 188, GY - 586 * .27 - 30, .27, cerber());       // ~124 × 158
dev(1, 380, GY - 180 - 44, 1, reel());                 // 120 × 180
dev(2, 560, GY - 232 * .9 - 70, .9, sensor2());
const KX = [800, 940, 1080];
KX.forEach(x => dev(3, x, 150, .62, kratos()));        // 62 × 70
KX.forEach(x => dev(3, x - 74, 286, 1, ed()));
dev(2, 1170, 186, 1, sensor1m());

/* wires (in viewBox units) */
const vT = [[20 + 196 * .3, GY - 950 * .3 + 918 * .3], [20 + 266 * .3, GY - 950 * .3 + 918 * .3]]; // ВИХОР terminal tips
const cY0 = GY - 586 * .27 - 30, cBot = [188 + 222 * .27, cY0 + 585 * .27];
wire(4, `M${vT[0][0]} ${vT[0][1]} C${vT[0][0]} ${GY + 8} ${cBot[0] - 40} ${GY + 8} ${cBot[0]} ${cBot[1]}`);
const s1 = [188 + 318 * .27, cY0 + 150 * .27]; // ЦЕРБЕР socket 3
wire(4, `M${s1[0]} ${s1[1]} C${s1[0] + 20} ${s1[1] - 70} ${380 - 30} ${GY - 210} ${380 + 60} ${GY - 224}`);
const reelOut = [380 + 60, GY - 44];
wire(1, `M${reelOut[0]} ${reelOut[1]} C${reelOut[0] + 10} ${GY + 6} 600 ${GY + 4} 690 ${GY - 4} C760 ${GY - 14} 750 96 ${KX[0] + 31} 157`);
KX.slice(0, 2).forEach((x, i) => wire(3, `M${x + 31} 157 C${x + 31} 96 ${KX[i + 1] + 31} 96 ${KX[i + 1] + 31} 157`));
KX.forEach(x => wire(3, `M${x} 186 C${x - 30} 190 ${x - 20} 294 ${x - 10} 294`));
/* test leads (dashed): СЕНСОР-2 to the line start, СЕНСОР-1М to a detonator */
const s2y = GY - 232 * .9 - 70;
wire(2, `M${560 + 33 * .9} ${s2y + 2} C${560} ${s2y - 60} ${470} ${s2y - 40} ${reelOut[0] + 8} ${reelOut[1] - 6}`, { dash: 1 });
wire(2, `M${KX[2] - 74 + 4} 294 C${KX[2] - 90} 330 1160 330 1200 224`, { dash: 1 });

label(4, 80, 32, 'ВИХОР'); label(4, 250, 32, 'ЦЕРБЕР'); label(1, 440, 32, 'ПЕТД-200'); label(2, 608, 32, 'СЕНСОР-2');
label(3, KX[1] + 31, 32, 'КРАТОС ×3'); label(3, KX[1] - 42, 332, 'електродетонатори'); label(2, 1250, 32, 'СЕНСОР-1М');

const svg = `<svg class="iso fr" viewBox="0 10 1350 340" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Схема електричної вибухової мережі з приладів ЕГ">
<line class="gl" x1="0" y1="${GY + 1}" x2="1350" y2="${GY + 1}"/>${W.join('')}${D.join('')}${L.join('')}</svg>`;
box.querySelectorAll('canvas,.lbls,svg').forEach(e => e.remove());
box.insertAdjacentHTML('beforeend', svg);
const root = box.querySelector('svg');
window.EG3D = { setStage: n => { root.dataset.stage = n || 0; } };
EG3D.setStage(window.EG3D_pending || 0);
})();
