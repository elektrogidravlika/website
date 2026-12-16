/* EG product page block for eg.ua/shop/<slug>.
   Use: <div id="eg-product" data-slug="vykhor"></div><script src=".../product.js"></script>
   or load it site-wide: on /shop/<slug> with a known slug it inserts itself above the Weblium product block.
   Data: products.json, inlined into this file by tools/inline-data.py (run it after editing the JSON). Weblium keeps cart, price and SEO markup: our "Купити" clicks Weblium's own button,
   price is read from the page's Product JSON-LD when present. */
(()=>{
const SRC=(document.currentScript&&document.currentScript.src)||'';
const BASE=SRC.replace(/[?#].*$/,'').replace(/[^/]*$/,'');
const VER=(SRC.match(/[?&]v=([^&]+)/)||[])[1]||'';
const q=VER?'?v='+VER:'';
const urlSlug=(location.pathname.match(/\/shop\/([^/?#]+)\/?$/)||[])[1];
let host=document.getElementById('eg-product');
if(host&&host.shadowRoot)return;
const SHOP='https://eg.ua/shop/';

/* page-level bits: fonts, cross-document view transition opt-in, hiding Weblium's product block */
const ds=document.createElement('style');
ds.textContent='@view-transition{navigation:auto}::view-transition-old(root),::view-transition-new(root){animation-duration:.45s}.eg-wb-hide{display:none!important}';
document.head.appendChild(ds);
if(!document.querySelector('link[data-eg-fonts]')){const l=document.createElement('link');l.rel='stylesheet';l.dataset.egFonts='1';
 l.href='https://fonts.googleapis.com/css2?family=Sofia+Sans+Extra+Condensed:wght@600;800;900&family=Geologica:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap';document.head.appendChild(l)}
if(!window.EG_FX){const s=document.createElement('script');s.src=BASE+'fx.js'+q;document.head.appendChild(s)}

const nativeBtn=()=>[...document.querySelectorAll('a,button')].find(e=>!(host&&host.contains(e))&&/Додати\s+у\s+кошик/i.test(e.textContent||''));
function ld(){for(const s of document.querySelectorAll('script[type="application/ld+json"]')){try{const j=JSON.parse(s.textContent);const a=[].concat(j);for(const o of a)if(o['@type']=='Product')return o}catch(e){}}return null}

(()=>{
 const D=/*DATA*/{"vykhor":{"name":"ВИХОР","type":"Машинка підривна","cat":["Машинки підривні","/shop/cat/vibuhovi-priladi"],"lead":"Переносна машинка для ініціювання електродетонаторів нормальної чутливості. Перевіряє цілісність мережі, керується однією рукою і дає 200 підривів від одного заряду.","price":19998,"badges":["Топ продажів","Кодифіковано"],"hero":"p-vykhor-hero.webp","chips":["Гарантія 36 місяців","IP65","Type-C 5 В"],"figs":[["50","ЕД","послідовно в одній мережі"],["400","В","максимальна напруга розряду"],["200","","підривів від одного заряду АКБ"],["150","Ом","макс. опір мережі, від 2,4 Ом"]],"how":{"title":"Заряд. Готовність. Підрив.","lead":"Кнопки «ЗАРЯД ТРИМАТИ» і «ПІДРИВ» на лівому боці розділені накладкою: середній палець тримає заряд, вказівний підриває. Друга рука вільна.","img":"b-hands.webp","steps":[{"k":"Перевірити","d":"Кнопка «АКБ/МЕРЕЖА» зверху: індикатори покажуть рівень заряду АКБ і цілісність мережі.","led":{"net":1,"bat":4},"btn":"top"},{"k":"Зарядити","d":"Затисніть «ЗАРЯД ТРИМАТИ». Машинка заряджає бойовий конденсатор.","led":{"pwr":1},"btn":"chg"},{"k":"Готовність","d":"Світяться «ГОТОВ» і «ЖИВЛЕННЯ», машинка вібрує. Заряд тримаєте далі.","led":{"rdy":1,"pwr":1},"vib":1,"btn":"chg"},{"k":"Підрив","d":"Не відпускаючи «ЗАРЯД ТРИМАТИ», натисніть «ПІДРИВ».","led":{"rdy":1,"pwr":1},"btn":"fire","boom":1}],"cancel":"Передумали — просто відпустіть «ЗАРЯД ТРИМАТИ». Конденсатор розрядиться на баластний резистор, підриву не буде.","face":"pv-vykhor-face.webp"},"specs":[["Макс. кількість ЕД, з'єднаних послідовно","50 шт"],["Макс. кількість ЕД, з'єднаних паралельно (опір ≤ 40 Ом)","4 шт"],["Діапазон опору електровибухової мережі","2,4–150 Ом"],["Максимальна напруга розряду","400 В ± 10%"],["Підривів від одного заряду АКБ, нормальні умови","200"],["Підривів від одного заряду при граничних температурах","50, не менше"],["Робоча температура","−25…+40 °C"],["Гранична температура при експлуатації","−30…+45 °C"],["Температура зберігання й транспортування","−30…+50 °C"],["Ступінь захисту","IP65"],["Габарити без зарядного пристрою","185 × 74 × 38 мм"],["Вага машинки","до 0,5 кг"],["Вага комплекту без документації","до 0,65 кг"],["Акумулятор","LiFePO4, заряд 5 В Type-C"]],"kit":["Машинка підривна «ВИХОР»","Мережевий зарядний пристрій","Автомобільний зарядний пристрій","Зарядний кабель","Чохол: cordura 1000D, кріплення MOLLE, кишеня для кабелю","Експлуатаційна документація"],"kitNote":"Постачається в картонній коробці або в пластиковій транспортувальній валізі, залежно від комплектації.","warranty":[["3","3 роки гарантії","36 місяців від дати приймання","shield"],["0","Без повірок","Не підлягає метрологічному обслуговуванню","nocal"],["1","Напряму від виробника","ТОВ «Електрогідравліка» — єдиний розробник, виробник і продавець «ВИХОРА»","fab"]],"access":"Працювати з машинкою можуть лише особи, які мають допуск до роботи з вибуховими матеріалами, пройшли навчальний курс щодо роботи з приладом і допущені до таких робіт відповідними наказами.","related":["s2","kratos","petd","cerber"],"nameWith":"ВИХОРОМ","specLead":"Зроблена для поля: метал, поліуретан і захист IP65. Усі цифри з експлуатаційної документації. Машинка не підлягає метрологічному обслуговуванню.","tiles":[{"id":"ed","ic":"ser","f":"50","u":"ЕД","t":"послідовно в одній мережі"},{"id":"ip","f":"IP65","t":"Захист корпусу","d":"Пил і струмені води не страшні. Працює при вологості до 98%.","img":"t-vykhor-ip65.webp","pos":"70% 50%"},{"id":"ohm","ic":"ohm","f":"2,4–150","u":"Ом","t":"опір електровибухової мережі"},{"id":"usb","ic":"usb","f":"5","u":"В","t":"заряд від Type-C, АКБ LiFePO4"},{"id":"hr","ic":"clock","f":"1,5","u":"год","t":"повний заряд АКБ, не більше"},{"id":"t","ic":"therm","f":"−25…+40","u":"°C","t":"робоча температура"},{"id":"par","ic":"par","f":"4","u":"ЕД","t":"паралельно, опір до 40 Ом"},{"id":"v400","f":"400","u":"В","t":"Напруга розряду","d":"± 10%. Опір мережі від 2,4 до 150 Ом.","img":"t-vykhor-400.webp","pos":"60% 64%"},{"id":"kg","ic":"kg","f":"0,5","u":"кг","t":"вага машинки, комплект 0,65 кг"},{"id":"kl","ic":"term","f":"2","t":"пружинні клеми під бампером"},{"id":"b200","f":"200","t":"Підривів від одного заряду","d":"За нормальних умов. При граничних температурах не менше 50.","img":"t-vykhor-200.webp","pos":"70% 40%"},{"id":"dim","ic":"dim","f":"185×74×38","u":"мм","t":"габарити"},{"id":"ts","ic":"snow","f":"−30…+50","u":"°C","t":"зберігання й транспортування"},{"id":"adc","f":"ADC-10","t":"Литий алюмінієвий корпус","d":"Накладки й бампер з поліуретану.","img":"t-vykhor-adc.webp","pos":"60% 40%"}],"grid":"gE uni","warrantyNote":"ТУ У 27.9-30847608-007:2020"},"mini":{"name":"ВИХОР-MINI","type":"Компактна машинка підривна","price":5880,"img":"p-mini.webp","slug":"vihor-mini"},"s2":{"name":"СЕНСОР-2","type":"Вимірювач опору мережі","price":10200,"img":"p-s2.webp","slug":"sensor-2","why":"Перевірити опір мережі перед підривом"},"kratos":{"name":"КРАТОС","type":"Грозозахисний пристрій","price":576,"img":"p-kratos.webp","slug":"kratos","why":"Захистити мережу від наведеної напруги"},"petd":{"name":"ПЕТД-200","type":"Котушка, 60 або 120 м","price":720,"from":1,"img":"p-petd.webp","slug":"kotushka-petd-200-120-m","why":"Прокласти магістраль"},"cerber":{"name":"ЦЕРБЕР","type":"Комутуючий пристрій","price":1980,"img":"p-cerber.webp","slug":"cerberus","why":"Працює з ВИХОР і ВИХОР-MINI"},"s1v":{"name":"СЕНСОР-1В","type":"Вимірювач напруги","lead":"Пристрій для визначення потужності елемента живлення та для перевірки цілісності електромережі.","price":996,"img":"p-s1v.webp","slug":"sensor-1v"}}/*END*/;
 const slugMap={};for(const k in D)slugMap[D[k].slug||k]=k;
 const id=(host&&host.dataset.slug)||slugMap[urlSlug]||urlSlug;
 const P=D[id];if(!P||!P.specs)return;
 /* test mode: a product not marked "live" shows only to whoever opened the page with ?egtest (remembered in this browser; ?egtest=0 turns it off) */
 let test=false;try{const m=location.search.match(/[?&]egtest(=0)?/);if(m)localStorage.setItem('egtest',m[1]?'':'1');test=!!localStorage.getItem('egtest')}catch(e){}
 if(!P.live&&!test&&!(host&&host.dataset.slug))return;
 if(!host){ /* site-wide mode: put the block above Weblium's product block */
  const nb=nativeBtn();const w=nb&&nb.closest('.w-block-wrapper');if(!w)return;
  host=document.createElement('div');host.id='eg-product';w.parentNode.insertBefore(host,w);
 }
 if(host.shadowRoot)return;
 render(D,id,P);
})();

function render(D,id,P){
const WI={shield:'<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/><path class="a" d="M9 12l2 2 4-4"/>',nocal:'<circle cx="12" cy="12" r="8"/><path d="M12 8v4l2.5 2"/><path class="a" d="M5 5l14 14"/>',fab:'<path d="M3 20V10l5 3V10l5 3V6l8 4v10z"/><path class="a" d="M3 20h18"/>'};
const IC={ser:'<path d="M1.5 12h2.7M8.3 12h1.6M14.1 12h1.6M19.8 12h2.7"/><circle cx="6.2" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle class="a" cx="17.8" cy="12" r="2"/>',
par:'<path d="M4 3.5v17M20 3.5v17M4 7h6M14 7h6M4 12h6M14 12h6M4 17h6M14 17h6"/><circle cx="12" cy="7" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle class="a" cx="12" cy="17" r="1.8"/>',
ohm:'<path d="M1.5 12h4l1.6-4.5 3 9 3-9 3 9 1.6-4.5h4.8"/><path class="a" d="M7.1 7.5l3 9"/>',
therm:'<path d="M10 13.6V5a2 2 0 0 1 4 0v8.6a4.2 4.2 0 1 1-4 0z"/><circle class="f" cx="12" cy="17.3" r="1.9"/><path class="a" d="M12 15.4V9"/>',
snow:'<path d="M12 2.5v19M3.8 7.25l16.4 9.5M3.8 16.75l16.4-9.5M9.5 4l2.5 2 2.5-2M9.5 20l2.5-2 2.5 2"/>',
usb:'<rect x="3" y="8.5" width="18" height="7" rx="3.5"/><path class="a" d="M7.5 12h9"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5"/><path class="a" d="M12 12l3.5 2.2"/>',
kg:'<path d="M6.5 9h11l2.8 11.5H3.7z"/><circle cx="12" cy="5.6" r="2.2"/><path class="a" d="M9.5 15h5"/>',
dim:'<rect x="5" y="4" width="14" height="10" rx="1.5"/><path d="M5 18.5h14M5 17v3M19 17v3"/><path class="a" d="M8 9h8"/>',
term:'<path d="M7 3v4.5M17 3v4.5"/><rect x="3.5" y="7.5" width="7" height="6" rx="1.2"/><rect x="13.5" y="7.5" width="7" height="6" rx="1.2"/><path class="a" d="M7 13.5v2l-1.5 1 3 1.5-3 1.5 1.5 1v1M17 13.5v2l-1.5 1 3 1.5-3 1.5 1.5 1v1"/>'};
/* our site header only on pages we actually draw, so other product pages stay untouched */
window.EG_HDR_OVERLAY=1;if(window.EG_HDR&&EG_HDR.mode)EG_HDR.mode();
if(!window.EG_HDR&&!document.querySelector('script[src*="header.js"]')){const h=document.createElement('script');h.src=BASE+'header.js'+q;document.head.appendChild(h)}
const root=host.attachShadow({mode:'open'});
const uah=n=>Math.round(n).toLocaleString('uk-UA').replace(/\s/g,' ')+' ₴';
const img=f=>BASE+f+q;
const L=P.ld=ld();
let price=P.price,inStock=true;
if(L&&L.offers){const o=[].concat(L.offers)[0];if(o&&+o.price)price=+o.price;if(o&&o.availability&&!/InStock|PreOrder/.test(o.availability))inStock=false}
/* hide Weblium's product block and "similar products" on the real product page (kept in HTML for SEO and the cart) */
const hideNative=()=>{const nb=nativeBtn();if(!nb||host.dataset.keepNative!=null)return;
 const w=nb.closest('.w-block-wrapper');if(w&&!w.contains(host))w.classList.add('eg-wb-hide');
 [...document.querySelectorAll('.w-block-wrapper')].forEach(b=>{if(!b.contains(host)&&/Схожі товари/.test(b.textContent||'')&&b.textContent.length<4000)b.classList.add('eg-wb-hide')})};
const hideFoot=()=>document.querySelectorAll('[data-block-name$="-footer"],[data-block-content-type="footer"]').forEach(f=>{const w=f.closest('.w-block-wrapper')||f;if(!w.contains(host))w.classList.add('eg-wb-hide')});
hideFoot();setTimeout(hideFoot,1500);setTimeout(hideFoot,4000);
hideNative();setTimeout(hideNative,1500);setTimeout(hideNative,4000);
const arrive=(()=>{try{const v=JSON.parse(sessionStorage.getItem('egvt')||'null');sessionStorage.removeItem('egvt');return v&&Date.now()-v.t<6000}catch(e){return false}})();
const H=P.how,S=H.steps;
/* LED spots on the face photo, % of its box (photo pv-vykhor-face.webp, 1186x1379) */
const LP=[['rdy',46.5,18.3,'r'],['pwr',49.3,18.3,'g'],['net',52,18.3,'g'],['chg',56.9,18.6,'r'],['b1',64,18.7,'g'],['b2',64,21.3,'g'],['b3',64,23.9,'g'],['b4',64,26.5,'g']];
const rel=(P.related||[]).map(k=>D[k]).filter(Boolean);

root.innerHTML=`<style>
:host{display:block;--k:#0A0A0A;--g1:#131313;--g2:#1C1C1C;--ln:#262626;--fog:#ECECE8;--w:#fff;--t2:#9E9E9A;--t3:#62625E;--r:#F3001B;--rd:#C80016;--gr:#3BE37A;
--hd:'Sofia Sans Extra Condensed','Arial Narrow',sans-serif;--bd:'Geologica',system-ui,sans-serif;--mono:'JetBrains Mono',ui-monospace,monospace;
--pad:clamp(18px,4vw,64px);--ease:cubic-bezier(.77,0,.18,1);--out:cubic-bezier(.16,1,.3,1);--hh:76px}
@media(max-width:1000px){:host{--hh:64px}}
*{box-sizing:border-box;min-width:0}
.eg{background:var(--k);color:var(--w);font:16px/1.55 var(--bd);-webkit-font-smoothing:antialiased;text-align:left;overflow:clip}
.eg *{letter-spacing:normal}
h1,h2,h3{font-family:var(--hd);font-weight:900;text-transform:uppercase;line-height:.88;margin:0}
p{margin:0}a{color:inherit}
button{font:inherit;cursor:pointer;color:inherit}
.wrap{max-width:1400px;margin:0 auto;padding:0 var(--pad);width:100%}
.lead{font-size:clamp(16px,1.2vw,18px);line-height:1.55;color:var(--t2);max-width:52ch}
.lt{background:var(--fog);color:var(--k)}.lt .lead{color:#4A4A46}
.btn{display:inline-flex;align-items:center;gap:12px;height:56px;padding:0 28px;border-radius:999px;border:0;font-size:15px;font-weight:500;text-decoration:none;white-space:nowrap;transition:transform .25s,background .25s,color .25s,border-color .25s}
.btn:hover{transform:translateY(-2px)}
.btn.red{background:var(--r);color:#fff}.btn.red:hover{background:var(--rd)}
.btn.ghost{background:none;border:1px solid #3A3A3A;color:#fff}.btn.ghost:hover{border-color:#fff}
.btn .ar{display:grid;place-items:center;width:26px;height:26px;border-radius:50%;background:rgba(255,255,255,.18)}
.btn.ok{background:#fff;color:var(--k)}
.rv{opacity:0;transform:translateY(32px);transition:opacity .9s var(--out),transform 1.1s var(--out)}
.rv.in{opacity:1;transform:none}
.d1{transition-delay:.08s}.d2{transition-delay:.16s}.d3{transition-delay:.24s}.d4{transition-delay:.32s}
.mask{display:block;overflow:hidden;padding:.12em 0 .04em;margin-top:-.12em}.mask>span{display:block;transform:translateY(105%);transition:transform 1.1s var(--ease)}
.in .mask>span,.mask.in>span{transform:none}
sec,section{display:block;position:relative}

/* HERO */
#hero{min-height:100vh;min-height:100svh;display:flex;align-items:stretch;background:#0A0A0A}
#hero .shot{position:absolute;top:0;right:0;width:58%;height:100%;overflow:hidden;view-transition-name:eg-product-photo}
#hero .shot img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 50%}
#hero .shot::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#0A0A0A 0%,rgba(10,10,10,.6) 14%,rgba(10,10,10,0) 34%),linear-gradient(0deg,#0A0A0A 0%,rgba(10,10,10,0) 22%)}
.eg:not(.arr) #hero .shot img{opacity:0;transform:scale(1.06);transition:opacity 1.2s var(--out),transform 1.8s var(--out)}
.eg.go #hero .shot img{opacity:1;transform:none}
#hero .wrap{position:relative;z-index:2;display:flex;flex-direction:column;justify-content:center;padding-top:calc(var(--hh) + 36px);padding-bottom:40px}
.crumb{display:flex;gap:8px;flex-wrap:wrap;font-size:13px;color:var(--t3);margin-bottom:auto}
.crumb a{text-decoration:none;color:var(--t2);transition:color .2s}.crumb a:hover{color:#fff}
.hx{max-width:min(620px,44%);padding:40px 0}
.tp{font-size:15px;color:var(--t2);display:flex;align-items:center;gap:10px;margin-bottom:10px}
.tp i{width:8px;height:8px;border-radius:50%;background:var(--r);box-shadow:0 0 12px var(--r)}
#hero h1{font-size:clamp(96px,min(13vw,24vh),230px);margin-left:-.04em}
#hero .lead{margin-top:22px}
.bdgs{display:flex;gap:8px;flex-wrap:wrap;margin-top:24px}
.bdgs span{font-size:12.5px;padding:6px 12px;border-radius:999px;border:1px solid #333;color:#CFCFCB}
.bdgs span.r{background:var(--r);border-color:var(--r);color:#fff}
.buy{display:flex;align-items:center;gap:14px 22px;flex-wrap:wrap;margin-top:34px}
.pr{font:500 clamp(36px,3.2vw,48px)/1 var(--bd);letter-spacing:-.02em;font-variant-numeric:tabular-nums}
.pr small{display:block;font:400 12.5px/1.3 var(--bd);letter-spacing:normal;color:var(--t2);margin-top:8px}
.buy .bts{display:flex;gap:10px;flex-wrap:wrap}
.chips{display:flex;gap:22px;flex-wrap:wrap;margin-top:30px;font:500 12.5px/1 var(--mono);color:var(--t2)}
.chips span::before{content:"";display:inline-block;width:5px;height:5px;background:var(--r);border-radius:50%;margin-right:9px;vertical-align:2px}
.scroll{position:absolute;left:var(--pad);bottom:24px;font-size:12px;color:var(--t3);display:flex;align-items:center;gap:10px;z-index:2}
.scroll i{width:1px;height:34px;background:linear-gradient(#fff,transparent);animation:sc 2s infinite}
@keyframes sc{0%{transform:scaleY(0);transform-origin:top}50%{transform:scaleY(1);transform-origin:top}51%{transform-origin:bottom}100%{transform:scaleY(0);transform-origin:bottom}}

/* FIGURES */
#figs{border-top:1px solid var(--ln);border-bottom:1px solid var(--ln)}
#figs .wrap{display:grid;grid-template-columns:repeat(4,1fr)}
.fg{padding:44px 28px 40px;border-left:1px solid var(--ln)}
.fg:first-child{border-left:0;padding-left:0}
.fg b{display:block;font:900 clamp(60px,6.4vw,104px)/.86 var(--hd);text-transform:uppercase}
.fg b small{font-size:.38em;margin-left:6px;color:var(--t2)}
.fg{transition-property:opacity,transform}
.fg p{margin-top:14px;font-size:14px;color:var(--t2);max-width:22ch}

/* HOW */
#how{padding:clamp(80px,10vw,150px) 0}
#how .wrap{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:clamp(32px,5vw,90px);align-items:start}
#how .viz{position:sticky;top:calc(var(--hh) + 24px)}
#how h2{font-size:clamp(56px,6vw,104px)}
#how .lead{margin-top:22px}
@media(min-width:1101px){#how{padding:calc(var(--hh) + 28px) 0 48px;min-height:100vh;display:flex;align-items:center}
 #how .wrap{align-items:center}
 #how h2{font-size:clamp(48px,4.3vw,78px)}
 #how .lead{margin-top:16px;font-size:15px}
 #how .steps{margin-top:24px}#how .steps button{padding:12px 0}#how .steps h3{font-size:clamp(24px,2vw,30px)}
 #how .cancel{margin-top:16px;font-size:13px}
 #how .viz{top:calc(var(--hh) + 16px);width:min(100%,calc((100vh - var(--hh) - 76px)*1186/1379))}}
.steps{list-style:none;margin:38px 0 0;padding:0;border-top:1px solid var(--ln)}
.steps li{border-bottom:1px solid var(--ln)}
.steps button{all:unset;box-sizing:border-box;display:grid;grid-template-columns:44px 1fr;gap:0 16px;width:100%;padding:18px 0;cursor:pointer;position:relative}
.steps em{font:500 13px/26px var(--mono);font-style:normal;color:var(--t3);transition:color .3s}
.steps h3{font-size:clamp(28px,2.4vw,36px);color:#5A5A57;transition:color .3s}
.steps p{grid-column:2;font-size:14.5px;color:var(--t2);max-height:0;overflow:hidden;opacity:0;transition:max-height .6s var(--ease),opacity .5s,margin .6s var(--ease)}
.steps li.on h3{color:#fff}.steps li.on em{color:var(--r)}
.steps li.on p{max-height:90px;opacity:1;margin-top:8px}
.steps .bar{position:absolute;left:0;bottom:-1px;height:1px;width:0;background:var(--r)}
.steps li.on .bar{animation:bar 4.2s linear forwards}
.paused .steps li.on .bar{animation-play-state:paused}
@keyframes bar{to{width:100%}}
.cancel{margin-top:22px;font-size:14px;color:var(--t2);display:flex;gap:12px;align-items:flex-start;max-width:56ch}
.cancel b{flex:none;font:500 11px/1 var(--mono);padding:6px 8px;border:1px solid #3A3A3A;border-radius:999px;color:#CFCFCB}
.viz{position:relative;border-radius:28px;overflow:hidden;background:#0A0A0A;aspect-ratio:1186/1379;justify-self:end;width:min(100%,calc(82vh*1186/1379))}
.viz .fc{position:absolute;inset:0}
.viz.vib .fc{animation:buzz 1.2s linear infinite}
@keyframes buzz{0%,36%,100%{transform:none}4%{transform:translate(.8px,-.4px)}8%{transform:translate(-.8px,.4px)}12%{transform:translate(.6px,.5px)}16%{transform:translate(-.6px,-.5px)}20%{transform:translate(.8px,0)}24%{transform:translate(-.7px,.4px)}28%{transform:translate(.5px,-.4px)}32%{transform:translate(-.4px,.2px)}}
/* vibration visual: water-like refraction ripples (SVG displacement on the photo + expanding lens rings) + waveform readout */
.rp{position:absolute;left:49%;top:42%;width:34%;aspect-ratio:1;border-radius:50%;transform:translate(-50%,-50%) scale(.4);opacity:0;pointer-events:none;
 backdrop-filter:blur(2px) brightness(1.45) contrast(1.15) saturate(1.3);-webkit-backdrop-filter:blur(2px) brightness(1.45) contrast(1.15);
 -webkit-mask:radial-gradient(closest-side,transparent 72%,#000 84%,#000 88%,transparent 100%);mask:radial-gradient(closest-side,transparent 72%,#000 84%,#000 88%,transparent 100%);
 background:radial-gradient(closest-side,transparent 74%,rgba(170,230,255,.16) 85%,rgba(255,255,255,.22) 87%,transparent 100%)}
.viz.vib .rp{animation:ripple 2.4s cubic-bezier(.2,.6,.3,1) infinite}
.viz.vib .rp:nth-of-type(2){animation-delay:.8s}.viz.vib .rp:nth-of-type(3){animation-delay:1.6s}
@keyframes ripple{0%{opacity:0;transform:translate(-50%,-50%) scale(.4)}10%{opacity:1}70%{opacity:.35}100%{opacity:0;transform:translate(-50%,-50%) scale(3.2)}}
.wf{position:absolute;right:18px;top:18px;display:flex;align-items:center;gap:8px;padding:7px 12px;border-radius:999px;background:rgba(10,10,10,.72);backdrop-filter:blur(10px);font:500 11px/1 var(--mono);color:#8FE6FF;opacity:0;transform:translateY(-6px);transition:opacity .3s,transform .4s var(--out)}
.viz.vib .wf{opacity:1;transform:none}
.wf i{display:block;width:2px;height:12px;background:#8FE6FF;border-radius:1px;transform-origin:center;animation:eq .6s ease-in-out infinite}
.wf i:nth-child(2){animation-delay:.1s}.wf i:nth-child(3){animation-delay:.2s}.wf i:nth-child(4){animation-delay:.3s}.wf i:nth-child(5){animation-delay:.15s}
@keyframes eq{0%,100%{transform:scaleY(.25)}50%{transform:scaleY(1)}}
.viz .fc::after{content:"";position:absolute;inset:auto 0 0;height:22%;background:linear-gradient(0deg,#0A0A0A,rgba(10,10,10,0))}
.lp{position:absolute;width:2.3%;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;opacity:0;transition:opacity .25s}
.lp::before{content:"";position:absolute;inset:14%;border-radius:50%;background:var(--c)}
.lp::after{content:"";position:absolute;inset:-160%;border-radius:50%;background:radial-gradient(circle,var(--c) 0%,transparent 60%);opacity:.55;filter:blur(2px)}
.lp.r{--c:#FF2a2a}.lp.g{--c:#3BFF7A}
.lp.on{opacity:1}
.lp.blink{animation:bl2 .6s steps(2) infinite}
@keyframes bl2{50%{opacity:.08}}
.fc img.cap,.fc img.hole{position:absolute;inset:auto;height:auto;object-fit:fill;pointer-events:none}
.fc img.hole{filter:brightness(0);opacity:0;transition:opacity .15s}
.fc img.cap{transform-origin:100% 50%;transition:transform .22s cubic-bezier(.3,.7,.4,1),filter .22s}
.fc img.cap.on:not(.fire){transform:scale(.94,.96);filter:brightness(.6)}
.fc img.hole.on{opacity:1}
.fc img.cap.fire.on{animation:capP 1.8s ease-in-out infinite}

@keyframes capP{0%,40%,100%{transform:none;filter:none}10%,20%{transform:scale(.94,.96);filter:brightness(.6)}}
@keyframes holeP{0%,40%,100%{opacity:0}10%,20%{opacity:1}}
.pb{position:absolute;aspect-ratio:.5;transform:translate(-50%,-50%);border-radius:50%;opacity:0;transition:opacity .35s;pointer-events:none;--c:255,255,255;mix-blend-mode:screen;
 background:none;filter:none}
.pb::after{content:"";position:absolute;inset:-90%;border-radius:50%;background:radial-gradient(circle,rgba(var(--c),.32) 0%,rgba(var(--c),.1) 40%,rgba(var(--c),0) 68%);filter:blur(6px)}
.pb.fire{--c:255,40,50}
.pb:not(.fire){--c:235,240,255}
.pb.on{opacity:1;animation:hold 2.4s ease-in-out infinite}
.pb.on:not(.fire){transform:translate(-50%,-50%) scale(.9)}
@keyframes hold{0%,100%{transform:translate(-50%,-50%) scale(.9)}50%{transform:translate(-50%,-50%) scale(.9);filter:blur(.6px) brightness(1.35)}}
.pb.fire.on{animation:press 1.8s ease-in-out infinite}
@keyframes press{0%,40%,100%{transform:translate(-50%,-50%);filter:blur(.6px) brightness(1)}10%,20%{transform:translate(-50%,-50%);filter:blur(.6px) brightness(1.5)}}
.flash{position:absolute;inset:0;background:radial-gradient(70% 50% at 20% 50%,rgba(243,0,27,.45),transparent 70%);opacity:0;pointer-events:none}
.viz.boom .flash{animation:fl 1.2s ease-out}
@keyframes fl{0%{opacity:0}12%{opacity:1}100%{opacity:0}}
.viz img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
@keyframes vib{0%,100%{transform:translate(0,0)}25%{transform:translate(1.5px,-1px)}50%{transform:translate(-1.5px,1px)}75%{transform:translate(1px,1.5px)}}
.panel{position:absolute;left:18px;right:18px;bottom:18px;display:flex;gap:6px;flex-wrap:wrap;padding:12px;border-radius:18px;background:rgba(10,10,10,.72);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.08)}
.led{display:flex;align-items:center;gap:8px;font:500 11px/1 var(--mono);color:#6E6E6A;padding:7px 10px;border-radius:999px;background:rgba(255,255,255,.04);transition:color .3s}
.led i{width:8px;height:8px;border-radius:50%;background:#2E2E2C;transition:background .3s,box-shadow .3s}
.led.on{color:#fff}
.led.on.r i{background:var(--r);box-shadow:0 0 10px var(--r)}
.led.on.g i,.led.on.rg i{background:var(--gr);box-shadow:0 0 10px var(--gr)}
.led.blink i{animation:bl .5s steps(2) infinite}
@keyframes bl{50%{background:#2E2E2C;box-shadow:none}}
.bat{display:flex;gap:3px;align-items:center;padding:0 6px;font:500 11px/1 var(--mono);color:#6E6E6A}
.bat s{width:10px;height:8px;border-radius:2px;background:#2E2E2C;transition:background .3s}
.bat s.on{background:var(--gr)}
.ptag{position:absolute;top:18px;left:18px;font:500 11px/1 var(--mono);padding:8px 12px;border-radius:999px;background:rgba(10,10,10,.72);backdrop-filter:blur(10px);color:#CFCFCB;transition:background .3s,color .3s}
.ptag.r{background:var(--r);color:#fff}

/* SPECS: tiles or list */
#specs{padding:clamp(80px,9vw,140px) 0}
#specs .top{display:flex;justify-content:space-between;align-items:flex-end;gap:24px 40px;flex-wrap:wrap;margin-bottom:36px}
#specs h2{font-size:clamp(56px,6vw,104px)}
#specs .top .lead{margin-top:18px}
@media(min-width:1101px){#specs{padding:calc(var(--hh) + 22px) 0 48px}#specs .top{flex-wrap:nowrap;align-items:center;margin-bottom:20px}#specs .top>div{display:flex;align-items:center;gap:36px}#specs h2{font-size:clamp(56px,4.4vw,74px);flex:none}#specs .top .lead{margin:0;font-size:15px;line-height:1.45;max-width:60ch}}
.seg{position:relative;display:inline-flex;padding:3px;border-radius:999px;background:#DCDCD7;flex:none;isolation:isolate}
.seg .th{position:absolute;top:3px;bottom:3px;left:3px;width:0;border-radius:999px;background:var(--k);z-index:-1;transition:transform .5s var(--out),width .5s var(--out)}
.seg button{all:unset;cursor:pointer;height:30px;padding:0 14px;border-radius:999px;font:500 13px/30px var(--bd);color:#55554F;transition:color .35s}
.seg button[aria-pressed=true]{color:#fff}
.seg button:focus-visible{outline:2px solid var(--r);outline-offset:2px}
.view{display:none}.view.on{display:block;animation:vin .6s var(--out)}.tiles.view.on{display:grid}
@keyframes vin{from{opacity:0;transform:translateY(14px)}}
.tiles{gap:12px;grid-template-columns:repeat(4,minmax(0,1fr));grid-auto-rows:180px;grid-auto-flow:dense}
.tiles.gE{grid-template-columns:repeat(6,minmax(0,1fr));grid-template-rows:repeat(3,minmax(0,1fr));grid-template-areas:"ed ip ohm ohm usb hr" "t t par v400 kg kl" "b200 dim dim ts ts adc";grid-auto-rows:auto;height:max(480px,calc(100vh - 300px))}
#specs .tiles.uni .tl b{font-size:var(--fs)}
.tiles.uni{--fs:min(56px,3.65vw)}
.tl{position:relative;border-radius:22px;overflow:hidden;background:#0b0b0b;color:#fff;display:flex;flex-direction:column;justify-content:flex-end;isolation:isolate;container-type:size;min-width:0;min-height:0}
.tl.im{grid-column:span 2;grid-row:span 2}
.tiles[class*=" g"] .tl{grid-column:auto;grid-row:auto}
.tl img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2;transition:transform 1.2s var(--out)}
.tl:hover img{transform:scale(1.04)}
.tl.im::after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(0deg,rgba(0,0,0,.85) 0%,rgba(0,0,0,.3) 50%,rgba(0,0,0,0) 72%)}
.tl .tx{padding:18px 20px 20px}
.tl b{display:block;font:900 min(24cqh,22cqw)/.86 var(--hd);text-transform:uppercase;white-space:nowrap}
.tl.sm b{font-size:min(24cqh,15cqw)}
.tl b small{font-size:.42em;margin-left:5px;color:rgba(255,255,255,.7)}
.tl h3{font:600 14px/1.3 var(--bd);text-transform:none;margin-top:10px}
.tl p{margin-top:3px;font-size:12.5px;line-height:1.4;color:rgba(255,255,255,.72);max-width:40ch}
@container (max-height:250px){.tl.im p{display:none}.tl.im h3{margin-top:8px}}
@container (max-width:230px){.tl.im p{display:none}}
.tl.ic{background:#fff;color:var(--k);padding:14px 18px 16px;transition:background .3s,color .3s}
.tl.ic .i{position:absolute;top:12px;right:12px;width:34px;height:34px;border-radius:50%;background:var(--fog);display:grid;place-items:center;flex:none;transition:background .3s}
.tl.ic .i svg{width:19px;height:19px;fill:none;stroke:var(--k);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.tl.ic .i svg .a{stroke:var(--r)}.tl.ic .i svg .f{fill:var(--r);stroke:none}
.tl.ic .tx{padding:0}
.tl.ic b{font-size:min(44cqh,46cqw)}
.tl.ic.md b{font-size:min(40cqh,27cqw)}
.tl.ic.sm b{font-size:min(34cqh,16.5cqw)}
.tl.ic b small{color:#8A8A85}
.tl.ic h3{font:400 12.5px/1.3 var(--bd);color:#5F5F5A;margin-top:6px}
.tl.ic:hover{background:var(--k);color:#fff}.tl.ic:hover .i{background:#222}.tl.ic:hover .i svg{stroke:#fff}.tl.ic:hover h3{color:#A3A3A0}
@container (max-height:80px){.tl.ic h3{display:none}}
.lg{display:grid;grid-template-columns:1fr 1fr;grid-template-rows:repeat(var(--n),auto);grid-auto-flow:column;column-gap:56px}
.lr{display:flex;justify-content:space-between;align-items:baseline;gap:20px;padding:13px 10px;margin:0 -10px;border-bottom:1px solid #D2D2CC;border-radius:8px;transition:background .2s}
.lg{border-top:1px solid #D2D2CC}
.lr:hover{background:#E2E2DD}
.lr span{color:#55554F;font-size:14.5px;line-height:1.4}
.lr b{font:500 14.5px/1.4 var(--mono);white-space:nowrap;color:var(--k);text-align:right}
.acc{margin-top:28px;font-size:13px;color:#6B6B66;max-width:70ch;display:flex;gap:12px}
.acc b{flex:none;width:22px;height:22px;border-radius:50%;border:1px solid #9A9A94;display:grid;place-items:center;font:600 12px/1 var(--bd);color:#55554F}

/* KIT + WARRANTY */
#kit{padding:clamp(80px,9vw,140px) 0}
#kit .wrap{display:grid;grid-template-columns:1.2fr 1fr;gap:16px}
.box{border-radius:28px;background:var(--g1);border:1px solid #1F1F1F;padding:clamp(26px,3vw,40px)}
.box h2{font-size:clamp(44px,4vw,64px);margin-bottom:24px}
.box ol{list-style:none;margin:0;padding:0;counter-reset:k}
.box li{counter-increment:k;display:grid;grid-template-columns:40px 1fr;padding:13px 0;border-bottom:1px solid var(--ln);font-size:15px}
.box li::before{content:counter(k,decimal-leading-zero);font:500 12px/22px var(--mono);color:var(--t3)}
.box .note{margin-top:18px;font-size:13.5px;color:var(--t2)}
.box.w{display:flex;flex-direction:column;gap:0;background:none;border-color:#262626}
.box.w{position:relative;overflow:hidden}
.box.w .bg36{position:absolute;right:-6px;top:-18px;font:900 clamp(200px,17vw,260px)/.8 var(--hd);color:#1A1A1A;pointer-events:none;z-index:0}
.box.w>*{position:relative;z-index:1}
.wr{display:grid;grid-template-columns:44px 1fr auto;align-items:center;gap:16px;padding:18px 0;border-bottom:1px solid var(--ln)}
.wr svg{width:30px;height:30px;fill:none;stroke:#fff;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
.wr svg .a{stroke:var(--r)}
.wr h4{font:600 16px/1.3 var(--bd);margin:0}
.wr p{font-size:13px;line-height:1.45;color:var(--t2);margin:3px 0 0!important}
.wr b{font:900 clamp(40px,3.4vw,52px)/1 var(--hd);text-transform:uppercase}
.box.w .note{font:400 12px var(--mono);color:var(--t3,#666)}

/* RELATED */
#rel{padding:clamp(80px,9vw,140px) 0}
#rel h2{font-size:clamp(56px,6vw,104px)}
#rel .top{display:flex;justify-content:space-between;align-items:flex-end;gap:24px;flex-wrap:wrap;margin-bottom:36px}
.rl{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.card{border-radius:24px;background:#fff;overflow:hidden;text-decoration:none;color:var(--k);display:flex;flex-direction:column;transition:transform .4s var(--out),box-shadow .4s}
.card:hover{transform:translateY(-4px);box-shadow:0 24px 48px -24px rgba(0,0,0,.35)}
.card .ph{position:relative;aspect-ratio:3/2;background:#0A0A0A;overflow:hidden}
.card .ph img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform .8s var(--out)}
.card:hover .ph img{transform:scale(1.05)}
.card .bd{padding:18px 20px 20px;display:flex;flex-direction:column;gap:6px;flex:1}
.card .why{font-size:12.5px;color:#6B6B66}
.card h3{font-size:clamp(32px,2.6vw,40px)}
.card .t{font-size:13.5px;color:#55554F}
.card .ftr{margin-top:auto;padding-top:14px;display:flex;justify-content:space-between;align-items:center}
.card .ftr b{font:500 22px/1 var(--bd);letter-spacing:-.02em;font-variant-numeric:tabular-nums}
.card .ftr i{font-style:normal;width:40px;height:40px;border-radius:50%;background:var(--k);color:#fff;display:grid;place-items:center;transition:background .25s}
.card:hover .ftr i{background:var(--r)}

/* CTA */
#cta{padding:clamp(70px,8vw,120px) 0 28px;background:radial-gradient(60% 120% at 80% 50%,#1a0a0c 0%,#0A0A0A 60%)}
#cta .wrap{display:flex;justify-content:space-between;align-items:center;gap:32px;flex-wrap:wrap}
#cta h2{font-size:clamp(52px,5.4vw,92px);max-width:12ch}
#cta .lead{margin-top:16px}
#cta .bts{display:flex;gap:10px;flex-wrap:wrap}
footer{border-top:1px solid var(--ln);margin-top:clamp(56px,8vw,96px);padding-top:20px;display:flex;flex-wrap:wrap;gap:12px 28px;font-size:13px;color:var(--t3);align-items:center}
footer img{height:26px;width:auto;margin-right:auto}
#cta .wrap.fw{display:block}
footer{width:100%}
footer a{text-decoration:none;color:var(--t2)}footer a:hover{color:#fff}

/* sticky buy bar */
.bb{position:fixed;left:50%;bottom:18px;z-index:2147482000;transform:translate(-50%,140%);display:flex;align-items:center;gap:16px;padding:8px 8px 8px 22px;border-radius:999px;background:rgba(14,14,14,.86);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);border:1px solid rgba(255,255,255,.1);color:#fff;transition:transform .6s var(--ease);font:14px/1.2 var(--bd);white-space:nowrap}
.bb.on{transform:translate(-50%,0)}
.bb b{font:900 24px/1 var(--hd);text-transform:uppercase}
.bb span{color:#fff;font-weight:500;letter-spacing:-.02em;font-variant-numeric:tabular-nums}
.bb .btn{height:44px;padding:0 20px;font-size:14px}
.toast{position:fixed;left:50%;top:calc(var(--hh) + 16px);transform:translate(-50%,-20px);opacity:0;z-index:2147483001;background:#fff;color:var(--k);padding:12px 18px;border-radius:999px;font:500 14px/1.2 var(--bd);transition:opacity .3s,transform .4s var(--out);pointer-events:none}
.toast.on{opacity:1;transform:translate(-50%,0)}

@media(max-width:1100px){
 .tiles[class*=" g"]{grid-template-columns:repeat(3,minmax(0,1fr));grid-template-rows:none;grid-template-areas:none;grid-auto-rows:170px;height:auto}
 .tiles[class*=" g"] .tl{grid-area:auto!important}
 .tiles[class*=" g"] .tl.ic.sm{grid-column:span 2!important}
 .tiles.uni{--fs:48px}
 .rl{grid-template-columns:repeat(2,1fr)}
 #figs .wrap{grid-template-columns:repeat(2,1fr)}
 .fg:nth-child(3){border-left:0;padding-left:0}
 .fg:nth-child(n+3){border-top:1px solid var(--ln)}
}
@media(max-width:900px){
 #hero{flex-direction:column;min-height:0}
 #hero .shot{position:relative;width:100%;height:auto;aspect-ratio:1/1;order:-1}
 #hero .shot img{transform:scale(1.45)}
 .eg:not(.arr) #hero .shot img{transform:scale(1.55)}
 .eg.go #hero .shot img{transform:scale(1.45)}
 #hero .shot::after{background:linear-gradient(0deg,#0A0A0A 0%,rgba(10,10,10,0) 40%)}
 #hero .wrap{padding-top:0;margin-top:-60px}
 .crumb{margin-bottom:18px}
 .hx{max-width:none;padding:0 0 20px}
 .scroll{display:none}
 #how .wrap,#kit .wrap{grid-template-columns:1fr}
 .viz{justify-self:stretch;max-height:none}
 .lg{grid-template-columns:1fr;grid-auto-flow:row;grid-template-rows:none}
 .lr b{white-space:normal}
}
@media(max-width:600px){
 .rl{grid-template-columns:1fr}
 .tiles[class*=" g"]{grid-template-columns:repeat(2,minmax(0,1fr));grid-auto-rows:150px}
 .tiles.uni{--fs:38px}
 .fg{padding:28px 16px 26px}.fg:nth-child(odd){padding-left:0}
 .bb{left:12px;right:12px;transform:translateY(140%);gap:10px}.bb.on{transform:none}
 .bb span{display:none}
 .buy .bts .btn{flex:1;justify-content:center}
}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}.rv{opacity:1;transform:none}.mask>span{transform:none}}
</style>
<div class="eg${arrive?' arr':''}">
<section id="hero">
 <div class="shot"><img src="${img(P.hero)}" alt="Машинка підривна «${P.name}»" fetchpriority="high"></div>
 <div class="wrap">
  <nav class="crumb rv" aria-label="Навігація"><a href="/shop">Каталог</a><span>/</span><a href="${P.cat[1]}">${P.cat[0]}</a><span>/</span><span>${P.name}</span></nav>
  <div class="hx">
   <div class="tp rv d1"><i></i>${P.type}</div>
   <h1><span class="mask"><span>${P.name}</span></span></h1>
   <p class="lead rv d2">${P.lead}</p>
   <div class="bdgs rv d2">${P.badges.map((b,i)=>`<span class="${i?'':'r'}">${b}</span>`).join('')}</div>
   <div class="buy rv d3">
    <div class="pr">${uah(price)}<small>${inStock?'В наявності · доставка по Україні':'Уточніть наявність'}</small></div>
    <div class="bts"><button class="btn red" data-buy>Купити <span class="ar">→</span></button><a class="btn ghost" href="https://t.me/+380676100194" target="_blank" rel="noopener">Запитати</a></div>
   </div>
   <div class="chips rv d4">${P.chips.map(c=>`<span>${c}</span>`).join('')}</div>
  </div>
 </div>
 <div class="scroll"><i></i>Гортайте</div>
</section>

<section id="figs"><div class="wrap">${P.figs.map((f,i)=>`<div class="fg rv d${i}"><b data-count="${f[0]}">${f[0]}${f[1]?`<small>${f[1]}</small>`:''}</b><p>${f[2]}</p></div>`).join('')}</div></section>

<section id="how"><div class="wrap">
 <div>
  <h2>${H.title.split(/(?<=\.) /).map(w=>`<span class="mask"><span>${w}</span></span>`).join('')}</h2>
  <p class="lead rv d1">${H.lead}</p>
  <ol class="steps rv d2">${S.map((s,i)=>`<li data-i="${i}"><button type="button"><em>0${i+1}</em><h3>${s.k}</h3><p>${s.d}</p></button><span class="bar"></span></li>`).join('')}</ol>
  <p class="cancel rv d3"><b>скасування</b>${H.cancel}</p>
 </div>
 <div class="viz rv d2"><div class="fc"><img src="${img(H.face)}" alt="Панель індикаторів машинки ВИХОР" loading="lazy">
  ${LP.map(l=>`<i class="lp ${l[3]}" data-led="${l[0]}" style="left:${l[1]}%;top:${l[2]}%"></i>`).join('')}
  <img class="hole" src="${img('pv-vykhor-cap-fire.png')}" alt="" style="left:29.01%;top:22.55%;width:4.64%"><img class="cap fire" data-cap="fire" src="${img('pv-vykhor-cap-fire.png')}" alt="" style="left:29.01%;top:22.55%;width:4.64%"><img class="hole" src="${img('pv-vykhor-cap-chg.png')}" alt="" style="left:29.17%;top:34.01%;width:3.71%"><img class="cap" data-cap="chg" src="${img('pv-vykhor-cap-chg.png')}" alt="" style="left:29.17%;top:34.01%;width:3.71%"><i class="pb fire" data-pb="fire" style="left:30.8%;top:26.2%;width:4.4%"></i><i class="pb" data-pb="chg" style="left:30.7%;top:37.6%;width:3.5%"></i>
  <div class="flash"></div></div>
  <span class="rp"></span><span class="rp"></span><span class="rp"></span>
  <div class="wf"><i></i><i></i><i></i><i></i><i></i>вібросигнал</div>
  <div class="ptag">«АКБ/МЕРЕЖА»</div>
 </div>
</div></section>

<section id="specs" class="lt"><div class="wrap">
 <div class="top"><div><h2><span class="mask"><span>Характеристики</span></span></h2><p class="lead rv d1">${P.specLead}</p></div>
  <div class="seg rv d2" role="group" aria-label="Вигляд"><i class="th"></i><button type="button" data-v="tiles" aria-pressed="true">Плитки</button><button type="button" data-v="list" aria-pressed="false">Список</button></div></div>
 <div class="view tiles on ${P.grid||'gE uni'}" data-view="tiles">${P.tiles.map((t,i)=>`<article class="tl${t.img?' im':' ic'}${t.f.length>5?' sm':t.f.length>3?' md':''} rv d${i%4}" style="grid-area:${t.id}">${t.img?`<img src="${img(t.img)}" alt="${t.t}" loading="lazy"${t.pos?` style="object-position:${t.pos}"`:''}>`:`<span class="i"><svg viewBox="0 0 24 24" aria-hidden="true">${IC[t.ic]||''}</svg></span>`}<div class="tx"><b>${t.f}${t.u?`<small>${t.u}</small>`:''}</b><h3>${t.t}</h3>${t.d?`<p>${t.d}</p>`:''}</div></article>`).join('')}</div>
 <div class="view list" data-view="list"><div class="lg" style="--n:${Math.ceil(P.specs.length/2)}">${P.specs.map(r=>`<div class="lr"><span>${r[0]}</span><b>${r[1]}</b></div>`).join('')}</div></div>
 <p class="acc rv"><b>!</b>${P.access}</p>
</div></section>

<section id="kit"><div class="wrap">
 <div class="box rv"><h2>Комплект</h2><ol>${P.kit.map(k=>`<li>${k}</li>`).join('')}</ol><p class="note">${P.kitNote}</p></div>
 <div class="box w rv d1"><span class="bg36" aria-hidden="true">36</span><h2>Гарантія</h2>${P.warranty.map(w=>`<div class="wr">${w[3]?`<svg viewBox="0 0 24 24" aria-hidden="true">${WI[w[3]]}</svg>`:'<i></i>'}<div><h4>${w[1]}</h4><p>${w[2]}</p></div><b>${w[0]}</b></div>`).join('')}${P.warrantyNote?`<p class="note">${P.warrantyNote}</p>`:''}</div>
</div></section>

${rel.length?`<section id="rel" class="lt"><div class="wrap">
 <div class="top"><h2><span class="mask"><span>Разом з ${P.nameWith||P.name}</span></span></h2><p class="lead rv d1">Решта приладів для однієї мережі: прокласти, перевірити, захистити.</p></div>
 <div class="rl">${rel.map((r,i)=>`<a class="card rv d${i}" href="${SHOP}${r.slug}" data-fx-card><div class="ph"><img src="${img(r.img)}" alt="${r.name}" loading="lazy"></div><div class="bd"><div class="why">${r.why||''}</div><h3>${r.name}</h3><div class="t">${r.type}</div><div class="ftr"><b>${r.from?'від ':''}${uah(r.price)}</b><i>→</i></div></div></a>`).join('')}</div>
</div></section>`:''}

<section id="cta"><div class="wrap">
 <div><h2><span class="mask"><span>Залишились питання?</span></span></h2><p class="lead rv d1">Допоможемо підібрати комплект під вашу мережу. Відповідаємо в робочі дні з 10:00 до 17:00.</p></div>
 <div class="bts rv d2"><a class="btn red" href="https://t.me/+380676100194" target="_blank" rel="noopener">Telegram <span class="ar">→</span></a><a class="btn ghost" href="tel:+380676100194">+38 067 610 01 94</a></div>
</div>
<div class="wrap fw"><footer><img src="${img('logo-on-dark.png')}" alt="EG"><span>© 2000–2026 ТОВ «Електрогідравліка»</span><span>ЄДРПОУ 30847608</span><a href="https://res2.weblium.site/res/6318427287c983000e7073ef/6a61f1f9b148d71dbe17ab86" target="_blank" rel="noopener">Каталог PDF</a><a href="https://www.youtube.com/channel/UCvZ2HRa170asNK8kjFK1uTw" target="_blank" rel="noopener">YouTube</a></footer></div></section>
</div>
<div class="bb" aria-hidden="true"><b>${P.name}</b><span>${uah(price)}</span><button class="btn red" data-buy tabindex="-1">Купити</button></div>
<div class="toast" role="status"></div>`;
/* wide screens: zoom the whole block like the home page (design 1536x860), vw/vh rewritten to unzoomed units */
{const st=root.querySelector('style');st.textContent=st.textContent.replace(/(\d*\.?\d+)(s|d)?v([wh])\b/g,(m,n,_,a)=>`calc(${n}*var(--u${a}))`);
 const zk=()=>{const K=matchMedia('(pointer: coarse)').matches?1:(window.EG_K?EG_K():Math.max(1,Math.min(2.2,innerWidth/1536,innerHeight/860)));host.style.zoom=K===1?'':K;host.style.setProperty('--uw',innerWidth/K/100+'px');host.style.setProperty('--uh',innerHeight/K/100+'px');host.style.setProperty('--K',K)};
 zk();addEventListener('resize',zk)}

const $=s=>root.querySelector(s),$$=s=>[...root.querySelectorAll(s)];
const eg=$('.eg');
requestAnimationFrame(()=>requestAnimationFrame(()=>{eg.classList.add('go');$$('#hero .rv,#hero .mask').forEach(e=>e.classList.add('in'))}));

/* reveal on scroll */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -12% 0px'});
$$('.rv,.mask').forEach(e=>{if(!e.closest('#hero'))io.observe(e)});

/* count-up for figures */
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);const b=e.target,raw=b.dataset.count;const n=parseFloat(raw.replace(',','.'));
 if(!/^\d+$/.test(raw))return;const sm=b.querySelector('small');const sh=sm?sm.outerHTML:'';const t0=performance.now();
 const tick=t=>{const k=Math.min(1,(t-t0)/1400),v=Math.round(n*(1-Math.pow(1-k,4)));b.innerHTML=v+sh;if(k<1)requestAnimationFrame(tick)};requestAnimationFrame(tick)}),{threshold:.6});
$$('[data-count]').forEach(b=>cio.observe(b));

/* how-it-works steps: auto cycle, LEDs follow the step */
const lis=$$('.steps li'),viz=$('.viz'),tag=$('.ptag');let cur=-1,timer=0,inView=false;
function step(i){cur=i;lis.forEach((l,j)=>{l.classList.toggle('on',j==i);const b=l.querySelector('.bar');b.style.animation='none';b.offsetWidth;b.style.animation=''});
 const s=S[i],led=s.led||{};
 $$('.lp').forEach(l=>{const k=l.dataset.led,b=/^b\d$/.test(k)?+k[1]<=(led.bat||0):!!led[k];l.classList.toggle('on',b)});
 $$('.pb').forEach(p=>p.classList.toggle('on',p.dataset.pb==s.btn||(s.btn=='fire'&&p.dataset.pb=='chg')));
 $$('.cap').forEach(p=>{const on=p.dataset.cap==s.btn||(s.btn=='fire'&&p.dataset.cap=='chg');p.classList.toggle('on',on);const h=p.previousElementSibling;h.classList.toggle('on',on);h.classList.toggle('fire',p.dataset.cap=='fire')});
 viz.classList.remove('vib','boom');void viz.offsetWidth;if(s.vib)viz.classList.add('vib');if(s.boom)viz.classList.add('boom');
 tag.textContent=s.btn=='fire'?'«ПІДРИВ»':s.btn=='chg'?'«ЗАРЯД ТРИМАТИ»':'«АКБ/МЕРЕЖА»';tag.classList.toggle('r',s.btn=='fire');
 clearTimeout(timer);if(inView)timer=setTimeout(()=>step((cur+1)%S.length),4200)}
lis.forEach((l,i)=>l.querySelector('button').addEventListener('click',()=>step(i)));
const how=$('#how');
how.addEventListener('mouseenter',()=>{how.classList.add('paused');clearTimeout(timer)});
how.addEventListener('mouseleave',()=>{how.classList.remove('paused');step(cur)});
new IntersectionObserver(es=>{inView=es[0].isIntersecting;if(inView)step(cur<0?0:cur);else clearTimeout(timer)},{threshold:.35}).observe(how);

/* sticky buy bar after the hero */
const bb=$('.bb');
new IntersectionObserver(es=>{const on=!es[0].isIntersecting&&es[0].boundingClientRect.top<0;bb.classList.toggle('on',on);bb.setAttribute('aria-hidden',!on);bb.querySelector('button').tabIndex=on?0:-1},{threshold:0}).observe($('#hero'));
new IntersectionObserver(es=>{if(es[0].isIntersecting)bb.classList.remove('on')},{threshold:.3}).observe($('#cta'));

/* specs view toggle */
/* view switch: sliding thumb, old view fades out, new one grows to its height and its tiles/rows come in one by one */
const segB=$$('.seg button'),th=$('.seg .th'),RM=matchMedia('(prefers-reduced-motion:reduce)').matches,OUT='cubic-bezier(.16,1,.3,1)';
const mv=b=>{th.style.width=b.offsetWidth+'px';th.style.transform=`translateX(${b.offsetLeft-3}px)`};
const mvOn=()=>mv(segB.find(x=>x.getAttribute('aria-pressed')=='true'));
mvOn();(document.fonts&&document.fonts.ready||Promise.resolve()).then(mvOn);addEventListener('resize',mvOn);
let busy=0;
segB.forEach(b=>b.addEventListener('click',async()=>{const cur=$('.view.on'),nx=$(`.view[data-view="${b.dataset.v}"]`);if(cur==nx||busy)return;busy=1;
 segB.forEach(x=>x.setAttribute('aria-pressed',x==b));mv(b);
 const h0=cur.offsetHeight;
 if(!RM)await cur.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateY(-10px) scale(.985)'}],{duration:220,easing:'ease-in'}).finished;
 cur.classList.remove('on');nx.style.animation='none';nx.classList.add('on');$$('.view.on .rv').forEach(e=>e.classList.add('in'));
 if(!RM){const h1=nx.offsetHeight,T=nx.classList.contains('tiles');
  nx.animate([{height:h0+'px',overflow:'hidden'},{height:h1+'px',overflow:'hidden'}],{duration:560,easing:OUT});
  (T?[...nx.children]:[...nx.querySelectorAll('.lr')]).forEach((e,i)=>e.animate(T?[{opacity:0,transform:'translateY(22px) scale(.94)'},{opacity:1,transform:'none'}]:[{opacity:0,transform:'translateX(-20px)'},{opacity:1,transform:'none'}],{duration:560,delay:i*(T?40:28),easing:OUT,fill:'backwards'}))}
 busy=0}));

/* header tone: transparent over the top of the hero, then matches the section under it */
const secs=$$('section'),hh=()=>window.EG_HDR&&EG_HDR.height?EG_HDR.height():76;let lastT='';
const tone=()=>{if(!window.EG_HDR||!EG_HDR.tone)return;let t='dk';
 if(scrollY>24||host.getBoundingClientRect().top<-24){const y=hh()/2;const sc=secs.find(x=>{const r=x.getBoundingClientRect();return r.top<=y&&r.bottom>y});t=!sc?'solid':sc.classList.contains('lt')?'lt':'solid'}
 if(t!=lastT){lastT=t;EG_HDR.tone(t)}};
addEventListener('scroll',()=>requestAnimationFrame(tone),{passive:true});tone();setTimeout(tone,600);setTimeout(tone,2000);

/* buy: press Weblium's own "Додати у кошик" if it is on the page, else open the product page */
const toast=t=>{const e=$('.toast');e.textContent=t;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),2400)};
root.addEventListener('click',e=>{const b=e.target.closest('[data-buy]');if(!b)return;
 const n=nativeBtn();
 if(n){n.click();$$('[data-buy]').forEach(x=>{x.classList.add('ok');x.firstChild.textContent='У кошику ✓ '});toast(P.name+' — додано в кошик');setTimeout(()=>$$('[data-buy]').forEach(x=>{x.classList.remove('ok');x.firstChild.textContent='Купити '}),2200)}
 else location.href=SHOP+(P.slug||id);
});
}
})();
