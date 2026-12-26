/* EG: новорічна плашка з графіком відправки. Підключається з header.js, сама зникає 4 січня 2027.
   Показується раз на добу одному відвідувачу. Примусовий показ для перевірки: ?egny */
(()=>{
if(window.EG_NY)return;window.EG_NY=1;
/* фон (Gemini, фото Данила): це фон самої плашки: на широкому екрані вона широка (ВИХОР ліворуч, ялинка праворуч, текст між ними), на вузькому — картинка зверху */
const BASE=(document.currentScript&&document.currentScript.src||'').replace(/[^/]*$/,'');
const V='?v=5'; /* міняти разом із картинками ny-*.webp */
const WIDE='(min-width:1100px) and (min-aspect-ratio:1/1)';
/* на /lab (перегляд) показується при кожному оновленні сторінки */
const test=/[?&]egny\b/.test(location.search)||/\/lab\/?$/.test(location.pathname),now=Date.now();
if(!test&&now>=Date.parse('2027-01-04T00:00:00+02:00'))return;
const day=new Date(now+2*36e5).toISOString().slice(0,10); /* доба за Києвом */
try{if(!test&&localStorage.getItem('eg-ny')===day)return}catch(e){}
const lg=(location.pathname.match(/^\/(en|fr)(\/|$)/)||[])[1]||'uk';
const past=now>=Date.parse('2027-01-01T00:00:00+02:00');
const T={
 uk:{tag:'Святковий графік',h:[past?'З\u00a0Новим':'З\u00a0наступаючим',past?'роком!':'Новим роком!'],lead:'Вітаємо вас! Ось як ми працюємо на свята.',
  rows:[['31.12','Працюємо до\u00a015:00'],['01–03.01','Вихідні. Замовлення на\u00a0сайті можна залишати й\u00a0в\u00a0ці дні'],['04.01','З\u00a0понеділка працюємо у\u00a0звичайному\u00a0режимі']],from:'з',btn:'Дякую, зрозуміло',close:'Закрити'},
 en:{tag:'Holiday schedule',h:['Happy','New Year!'],lead:'Season’s greetings! Here are our holiday working hours.',
  rows:[['31.12','We are open until 15:00'],['01–03.01','Days off. You can still place orders on\u00a0the\u00a0website'],['04.01','From Monday we are back to our regular\u00a0hours']],from:'from',btn:'Got it, thanks',close:'Close'},
 fr:{tag:'Horaires des fêtes',h:['Bonne','année\u00a0!'],lead:'Meilleurs vœux ! Voici nos horaires pendant les fêtes.',
  rows:[['31.12','Nous travaillons jusqu’à 15\u00a0h\u00a000'],['01–03.01','Jours de repos. Vous pouvez toujours commander sur le\u00a0site'],['04.01','À partir de lundi, nous reprenons nos horaires habituels']],from:'dès',btn:'Merci, c’est noté',close:'Fermer'}
}[lg];

const show=()=>{
if(!document.querySelector('link[data-eg-fonts]')){const l=document.createElement('link');l.rel='stylesheet';l.dataset.egFonts='1';
 l.href='https://fonts.googleapis.com/css2?family=Sofia+Sans+Extra+Condensed:wght@600;800;900&family=Geologica:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap';document.head.appendChild(l)}
const host=document.createElement('div');host.id='eg-ny';document.body.appendChild(host);
const sh=host.attachShadow({mode:'open'});
sh.innerHTML=`<style>
:host{all:initial}
*{box-sizing:border-box;margin:0;padding:0}
.o{position:fixed;inset:0;z-index:2147483600;display:flex;overflow:auto;padding:20px;background:rgba(4,4,4,.74);-webkit-backdrop-filter:blur(7px);backdrop-filter:blur(7px);opacity:0;transition:opacity .4s;font-family:'Geologica',system-ui,sans-serif}
.o.on{opacity:1}
/* картинка всередині плашки: прилад, ялинка і сніг між ними */
.c .s{overflow:hidden;pointer-events:none}
.s i{position:absolute;bottom:0;height:100%}
.fl{left:0;right:0;background:url(${BASE}ny-floor.webp${V}) center bottom/auto 100% repeat-x}
.l{left:0;aspect-ratio:727/1300;background:url(${BASE}ny-left.webp${V}) 0 0/100% 100%;-webkit-mask-image:linear-gradient(90deg,#000 86%,transparent);mask-image:linear-gradient(90deg,#000 86%,transparent)}
.r{right:0;aspect-ratio:921/1300;background:url(${BASE}ny-right.webp${V}) 0 0/100% 100%;-webkit-mask-image:linear-gradient(90deg,transparent,#000 14%);mask-image:linear-gradient(90deg,transparent,#000 14%)}
@media ${WIDE}{.o .c{max-width:1120px;padding-left:320px;padding-right:320px;background:#0a0c11}.c .s{position:absolute;inset:0}.c .yr{display:none}
.s:after{content:'';position:absolute;inset:0;background:radial-gradient(ellipse 35% 105% at 48% 45%,rgba(10,11,15,.9) 46%,rgba(10,11,15,.5) 74%,transparent)}
.s .l{left:-22px}.c ul{max-width:424px}}
@media not all and ${WIDE}{.c .s{display:block;margin:-28px -22px 8px;height:clamp(140px,calc(100vh - 462px),270px);height:clamp(140px,calc(100svh - 462px),270px);-webkit-mask-image:linear-gradient(#000 80%,transparent);mask-image:linear-gradient(#000 80%,transparent)}.s .l{left:7%;-webkit-mask-image:linear-gradient(90deg,transparent,#000 10%,#000 84%,transparent);mask-image:linear-gradient(90deg,transparent,#000 10%,#000 84%,transparent)}.s .r{right:-8%}.c .tag,.c .yr,.c .lead{display:none}.c h2{margin-top:0}.c ul{margin-top:16px}}
canvas{position:fixed;inset:0;width:100%;height:100%;pointer-events:none}
.c{position:relative;margin:auto;width:100%;max-width:560px;padding:40px 40px 34px;background:#0F0F0F;border:1px solid #262626;border-radius:28px;color:#fff;overflow:hidden;outline:0;transform:translateY(18px) scale(.97);transition:transform .5s cubic-bezier(.2,.8,.2,1)}
.o.on .c{transform:none}
.c:before{content:'';position:absolute;inset:0;background:radial-gradient(90% 55% at 85% 0%,rgba(243,0,27,.28),transparent 70%);pointer-events:none}
.c>*{position:relative}
.yr{position:absolute!important;right:-6px;top:34px;font:900 190px/.8 'Sofia Sans Extra Condensed','Arial Narrow',sans-serif;color:transparent;-webkit-text-stroke:1px rgba(255,255,255,.13);pointer-events:none;user-select:none}
.tag{display:inline-flex;align-items:center;gap:9px;height:30px;padding:0 14px 0 12px;border-radius:99px;border:1px solid #333;font-size:11px;font-weight:500;letter-spacing:.14em;text-transform:uppercase;color:#C9C9C5}
.tag i{width:8px;height:8px;border-radius:50%;background:#F3001B;box-shadow:0 0 10px 2px rgba(243,0,27,.7)}
h2{margin-top:24px;font:900 72px/.9 'Sofia Sans Extra Condensed','Arial Narrow',sans-serif;text-transform:uppercase;letter-spacing:.004em}
h2 span{display:block}
h2 span+span{color:#F3001B}
.lead{margin-top:16px;max-width:400px;font-size:15px;line-height:1.55;font-weight:300;color:#9E9E9A}
ul{list-style:none;margin-top:24px;border-top:1px solid #262626}
li{display:grid;grid-template-columns:114px 1fr;gap:16px;align-items:center;padding:14px 0;border-bottom:1px solid #262626;font-size:15px;line-height:1.45;font-weight:300;color:#fff}
.d{font:900 34px/1 'Sofia Sans Extra Condensed','Arial Narrow',sans-serif;letter-spacing:.01em}
.d small{display:block;margin-bottom:2px;font:500 10px/1 'Geologica',sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#62625E}
li.off{color:#FF4152}
li.off .d{color:#FF4152;white-space:nowrap}
.b{margin-top:26px;display:inline-flex;align-items:center;gap:14px;height:54px;padding:0 8px 0 26px;border:0;border-radius:99px;background:#F3001B;color:#fff;font:500 16px 'Geologica',system-ui,sans-serif;cursor:pointer;transition:background .2s}
.b:hover{background:#C80016}
.b span{width:38px;height:38px;border-radius:50%;background:rgba(255,255,255,.2);display:grid;place-items:center}
.x{position:absolute!important;right:16px;top:16px;width:38px;height:38px;border-radius:50%;border:1px solid #333;background:#0F0F0F;color:#fff;cursor:pointer;display:grid;place-items:center}
.x:hover{border-color:#fff}
svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
@media ${WIDE} and (max-height:700px){.c{padding-top:28px;padding-bottom:24px}h2{margin-top:16px;font-size:60px}ul{margin-top:16px}li{padding:10px 0}.b{margin-top:18px;height:48px}}
@media(min-width:561px) and (max-width:1099px),(min-width:561px) and (max-aspect-ratio:999/1000){.c .s{margin:-40px -40px 12px}}
@media(max-width:560px){.o{padding:12px}.c{padding:28px 22px 24px;border-radius:24px}h2{font-size:clamp(36px,12.2vw,58px);margin-top:20px}.yr{font-size:130px;top:44px}li{grid-template-columns:94px 1fr;gap:12px;font-size:14px;padding:9px 0;line-height:1.4}.d{font-size:28px}.b{width:100%;justify-content:space-between;margin-top:18px;height:50px}.c{padding-bottom:18px}}
@media(prefers-reduced-motion:reduce){.o,.c{transition:none}canvas{display:none}}
</style>
<div class="o">
 <canvas aria-hidden="true"></canvas>
 <div class="c" role="dialog" tabindex="-1" aria-modal="true" aria-label="${T.h.join(' ')}">
  <div class="s" aria-hidden="true"><i class="fl"></i><i class="l"></i><i class="r"></i></div>
  <div class="yr" aria-hidden="true">27</div>
  <button class="x" aria-label="${T.close}"><svg viewBox="0 0 16 16"><path d="M4 4l8 8M12 4l-8 8"/></svg></button>
  <div class="tag"><i></i>${T.tag}</div>
  <h2><span>${T.h[0]}</span><span>${T.h[1]}</span></h2>
  <p class="lead">${T.lead}</p>
  <ul>${T.rows.map((r,i)=>`<li${i===1?' class="off"':''}><div class="d">${i===2?`<small>${T.from}</small>`:''}${r[0]}</div><div>${r[1]}</div></li>`).join('')}</ul>
  <button class="b">${T.btn}<span><svg viewBox="0 0 16 16"><path d="M3 8.5 6.5 12 13 4.5"/></svg></span></button>
 </div>
</div>`;
const o=sh.querySelector('.o'),cv=sh.querySelector('canvas'),g=cv.getContext('2d'),btn=sh.querySelector('.b'),prev=document.activeElement,of=document.documentElement.style.overflow;
document.documentElement.style.overflow='hidden';
/* сніг */
let w,h,raf,last=0;const size=()=>{w=cv.width=innerWidth;h=cv.height=innerHeight};size();addEventListener('resize',size);
const F=Array.from({length:Math.min(110,Math.round(w/12))},()=>({x:Math.random()*w,y:Math.random()*h,r:.6+Math.random()*1.9,v:14+Math.random()*30,p:Math.random()*6.3}));
const snow=t=>{const dt=Math.min(.05,(t-last)/1000||0);last=t;g.clearRect(0,0,w,h);g.fillStyle='#fff';
 F.forEach(f=>{f.y+=f.v*dt;f.p+=dt;if(f.y>h+4){f.y=-4;f.x=Math.random()*w}g.globalAlpha=.18+f.r*.17;g.beginPath();g.arc(f.x+Math.sin(f.p)*9,f.y,f.r,0,6.3);g.fill()});raf=requestAnimationFrame(snow)};
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)raf=requestAnimationFrame(snow);
const key=e=>{if(e.key==='Escape')close()};
const close=()=>{try{localStorage.setItem('eg-ny',day)}catch(e){}
 o.classList.remove('on');document.documentElement.style.overflow=of;removeEventListener('keydown',key);
 setTimeout(()=>{cancelAnimationFrame(raf);removeEventListener('resize',size);host.remove();prev&&prev.focus&&prev.focus({preventScroll:true})},420)};
btn.onclick=close;sh.querySelector('.x').onclick=close;o.onclick=e=>{if(e.target===o)close()};addEventListener('keydown',key);
requestAnimationFrame(()=>requestAnimationFrame(()=>{o.classList.add('on');sh.querySelector('.c').focus({preventScroll:true})}));
};
/* спершу картинки, потім плашка (але не довше 3 с) */
const pics=()=>Promise.all((['ny-floor','ny-left','ny-right']).map(n=>new Promise(ok=>{const i=new Image();i.onload=i.onerror=ok;i.src=BASE+n+'.webp'+V})));
const go=()=>{const p=pics();setTimeout(()=>Promise.race([p,new Promise(ok=>setTimeout(ok,2100))]).then(show),900)};
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',go):go();
})();
