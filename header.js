/* EG site header for eg.ua (replaces the Weblium header block). Source: eg-site/weblium/header.js */
(()=>{
if(window.EG_HDR)return;
/* /en/: load i18n.js first (English texts), then run this script again */
if(/^\/(en|fr)(\/|$)/.test(location.pathname)&&!window.EG_I18N){const me=document.currentScript&&document.currentScript.src;if(me){const b=me.replace(/[?#].*$/,'').replace(/[^/]*$/,'');
 let s=document.querySelector('script[data-eg-i18n]');if(!s){s=document.createElement('script');s.src=b+(/^\/fr(\/|$)/.test(location.pathname)?'i18n-fr.js':'i18n.js');s.dataset.egI18n='1';document.head.appendChild(s)}
 const go=()=>{const r=document.createElement('script');r.src=me;document.head.appendChild(r)};s.addEventListener('load',go);s.addEventListener('error',go);return}}
const BASE=(document.currentScript&&document.currentScript.src||'').replace(/[^/]*$/,'');
/* restyle of the Weblium cart popup (test mode inside cart.js) */
if(BASE&&!window.__egCart){const c=document.createElement('script');c.src=BASE+'cart.js';c.async=true;document.head.appendChild(c)}
/* новорічна плашка з графіком відправки. ПОКИ ЛИШЕ на прихованій eg.ua/lab (перегляд); щоб показати всім, прибрати перевірку адреси */
if(BASE&&!window.EG_NY&&/^(\/(en|fr))?\/lab\/?$/.test(location.pathname)){const n=document.createElement('script');n.src=BASE+'newyear.js?v=5';n.async=true;document.head.appendChild(n)}
/* фоновий сніг. ПОКИ ЛИШЕ на прихованій eg.ua/lab (перегляд); щоб увімкнути всім, прибрати перевірку адреси */
if(BASE&&!window.EG_SNOW&&/^(\/(en|fr))?\/lab\/?$/.test(location.pathname)){const n=document.createElement('script');n.src=BASE+'snow.js?v=1';n.async=true;document.head.appendChild(n)}
/* menu items are sections of the home page; while the new home lives on /new its address is window.EG_HOME (change in one place when it moves to /) */
const HOME=window.EG_HOME||'/';
/* language switch UA / EN / FR (EN, FR = Weblium language versions under /en/ and /fr/; texts by i18n.js / i18n-fr.js). Shown on every page */
const LG=(location.pathname.match(/^\/(en|fr)(\/|$)/)||[])[1]||'uk';
const EN=LG!=='uk';
const LNG=true;
const LGS=[['uk','UA'],['en','EN'],['fr','FR']];
const ALT=c=>{const p=location.pathname.replace(/^\/(en|fr)(?=\/|$)/,'')||'/';return (c==='uk'?p:'/'+c+(p==='/'?'/':p))+location.search+location.hash};
const lngHtml=()=>LNG?`<div class="lng" data-on="${LGS.findIndex(x=>x[0]===LG)}"><i></i>${LGS.map(([c,t],n)=>c===LG?`<b>${t}</b>`:`<a href="${ALT(c)}" hreflang="${c}" lang="${c}" data-i="${n}">${t}</a>`).join('')}</div>`:'';
const NAV=[['Головна',HOME+'#hero'],['Каталог',HOME+'#line'],['Про нас',HOME+'#about'],['Доставка й гарантія',HOME+'#buy'],['Контакти',HOME+'#contact']];
const IC={
 tg:'<path d="M21.5 3.6 2.9 10.8c-1.3.5-1.2 1.3-.2 1.6l4.8 1.5 1.8 5.6c.2.6.4.8.9.8.4 0 .6-.2.9-.4l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3.1-14.6c.3-1.3-.5-1.9-1.4-1.6ZM9.4 14l9.1-5.8-7.2 6.9-.3 3.2L9.4 14Z"/>',
 vb:'<path d="M12 2.2C6.6 2.2 3 5.2 3 10.4c0 3 1.2 5.2 3.3 6.5v3.9c0 .5.6.8 1 .4l3-3c.6.1 1.1.1 1.7.1 5.4 0 9-3 9-8S17.4 2.2 12 2.2Zm4.3 11.6-.7.7c-.6.6-1.8.4-3.4-.6a12 12 0 0 1-3.9-4c-.8-1.4-.9-2.4-.3-3l.7-.7c.3-.3.8-.3 1 0l1 1.4c.2.3.2.7-.1 1l-.4.4c.3.8 1.4 2 2.4 2.5l.4-.4c.3-.3.7-.3 1-.1l1.4 1c.3.2.3.6 0 .9Z"/>',
 ph:'<path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2Z"/>',
 ml:'<path d="M3 5h18c.6 0 1 .4 1 1v12c0 .6-.4 1-1 1H3a1 1 0 0 1-1-1V6c0-.6.4-1 1-1Zm9 7.2L4 7.3V17h16V7.3l-8 4.9Z"/>'};
const LINKS=[['tg','https://t.me/+380676100194','Telegram'],['vb','viber://chat?number=+380676100194','Viber'],['ph','tel:+380444656993','Подзвонити'],['ml','mailto:elektrogidravlika@gmail.com','Написати листа']];
const svg=k=>`<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">${IC[k]}</svg>`;
if(!document.querySelector('style[data-eg-nb]')){const n=document.createElement('style');n.dataset.egNb='1';n.textContent="@font-face{font-family:'EG NB';src:local('Arial'),local('Roboto'),local('Helvetica Neue'),local('Segoe UI'),local('DejaVu Sans');unicode-range:U+202F}";document.head.appendChild(n)}
if(!document.querySelector('link[data-eg-fonts]')){const l=document.createElement('link');l.rel='stylesheet';l.dataset.egFonts='1';
 l.href='https://fonts.googleapis.com/css2?family=Sofia+Sans+Extra+Condensed:wght@600;800;900&family=Geologica:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap';document.head.appendChild(l)}

/* hide the Weblium header block (only while this script runs: remove the script = old header back) */
const hs=document.createElement('style');hs.textContent='.eg-wb-hdr{display:none!important}';document.head.appendChild(hs);
function hideWb(){document.querySelectorAll('header[data-block-content-type="header"]').forEach(h=>{const w=h.closest('.w-block-wrapper')||h.closest('[data-block-name]')||h;w.classList.add('eg-wb-hdr')});
 /* the home block has its own footer: hide Weblium's there */
 if(document.getElementById('eg-home'))document.querySelectorAll('[data-block-name$="-footer"],[data-block-content-type="footer"]').forEach(f=>(f.closest('.w-block-wrapper')||f).classList.add('eg-wb-hdr'))}
hideWb();{const pre=document.getElementById('eg-hdr-pre');pre&&pre.remove()}new MutationObserver(hideWb).observe(document.documentElement,{childList:true,subtree:true});

const host=document.createElement('div');host.id='eg-hdr';
const root=host.attachShadow({mode:'open'});
root.innerHTML=`<style>
:host{all:initial}
.h{position:fixed;inset:0 0 auto;z-index:2147483000;color:#fff;font:400 14px/1.4 Geologica,system-ui,sans-serif;-webkit-font-smoothing:antialiased;transition:color .5s,background .4s,backdrop-filter .4s;}
.h.solid{background:rgba(12,12,12,.86);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}
.h.lt{color:#111;background:rgba(236,236,232,.55);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}
@media(max-width:1000px){.h.lt{background:rgba(236,236,232,.96)}.h.solid{background:rgba(12,12,12,.96)}}
.w{max-width:1400px;margin:0 auto;padding:0 var(--hp,40px);display:flex;align-items:center;gap:28px;height:76px;box-sizing:border-box}
.logo{display:block;height:34px;position:relative}.logo img{transition:filter .5s}.logo canvas{position:absolute;left:-16px;top:-16px;width:calc(100% + 32px);height:calc(100% + 32px);pointer-events:none}.logo.zap img{filter:brightness(1.12) drop-shadow(0 0 6px rgba(150,190,255,.4));transition:filter .15s}.h.lt .logo.zap img{filter:none}.logo img{height:34px;width:auto;display:block}.lc{display:none!important}.h.lt .lc{display:block!important}.h.lt .ld{display:none!important}
nav{display:flex;gap:26px;margin-left:auto}
a{color:inherit;text-decoration:none}
nav a{opacity:.72;transition:opacity .2s}nav a:hover,nav a[aria-current=true]{opacity:1}
.ic{display:flex;gap:4px;margin-left:8px}
.ic a{display:grid;place-items:center;width:38px;height:38px;border-radius:50%;border:1px solid transparent;opacity:.8;transition:opacity .2s,border-color .2s}
.ic a:hover{opacity:1;border-color:currentColor}
.bg{display:none;margin-left:auto;width:44px;height:44px;border-radius:50%;border:1px solid currentColor;background:none;color:inherit;cursor:pointer;place-items:center;padding:0}
.bg i,.bg i:before,.bg i:after{display:block;width:16px;height:1.5px;background:currentColor;position:relative;transition:transform .3s,background .3s}
.bg i:before,.bg i:after{content:"";position:absolute;left:0}.bg i:before{top:-5px}.bg i:after{top:5px}
.h.open .bg i{background:transparent}.h.open .bg i:before{transform:translateY(5px) rotate(45deg)}.h.open .bg i:after{transform:translateY(-5px) rotate(-45deg)}
.mm{display:none}
.lng{display:flex;align-items:center;gap:2px;margin-left:18px;font:500 12px/1 "JetBrains Mono",ui-monospace,monospace;letter-spacing:.04em}
.lng{position:relative}
.lng b,.lng a{position:relative;z-index:1;display:grid;place-items:center;width:34px;height:30px;border-radius:999px;color:inherit;text-decoration:none;font-weight:500;transition:opacity .3s}
.lng a{opacity:.55}.lng a:hover{opacity:1}
/* switch animation: the ring slides to the other language (and stretches a bit on the way), then the page changes (the new page shows it already in place) */
.lng i{position:absolute;left:0;top:0;width:34px;height:30px;border:1px solid currentColor;border-radius:999px;box-sizing:border-box;pointer-events:none;transform:translateX(calc(var(--p)*36px));transition:transform .38s cubic-bezier(.65,0,.25,1)}
.lng[data-on="0"]{--p:0}.lng[data-on="1"]{--p:1}.lng[data-on="2"]{--p:2}
.lng.go i{animation:egLs .38s cubic-bezier(.65,0,.25,1)}
@keyframes egLs{50%{width:calc(34px + var(--s,18px));margin-left:var(--ml,0)}}
.lng.go b{opacity:.55}.lng.go a{opacity:1}
@media(prefers-reduced-motion:reduce){.lng i{transition:none;animation:none!important}}
@media(max-width:1000px){.lng{margin-left:auto}.lng+.tel{margin-left:10px}}
.tel{display:none;margin-left:auto;width:44px;height:44px;border-radius:50%;border:1px solid currentColor;place-items:center}
@media(max-width:1000px){.tel{display:grid}.tel+.bg{margin-left:10px}}
/* phones: logo, UA/EN/FR, phone and menu must fit one row (a squeezed .tel turned into an oval and pushed the menu button off-screen) */
@media(max-width:1000px){.w{gap:0}.logo,.lng,.tel,.bg{flex:none}.logo{margin-right:12px}}
@media(max-width:400px){.lng b,.lng a,.lng i{width:30px}.lng i{transform:translateX(calc(var(--p)*32px))}.tel,.bg{width:40px;height:40px}.tel+.bg,.lng+.tel{margin-left:8px}}
@media(max-width:340px){.w .logo,.w .logo img{height:24px}.logo{margin-right:8px}.lng b,.lng a,.lng i{width:27px}.lng i{transform:translateX(calc(var(--p)*29px))}}
/* phones: bottom action bar (home and other pages; product pages have their own «Купити» bar) */
.ab{display:none}
@media(max-width:900px){.ab{position:fixed;left:12px;right:12px;bottom:12px;z-index:2147482500;display:flex;gap:8px;padding:6px;border-radius:999px;background:rgba(14,14,14,.88);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,.1);transform:translateY(150%);transition:transform .45s cubic-bezier(.2,.7,.2,1);font:500 15px Geologica,system-ui,sans-serif}
 .ab.on{transform:none}
 .ab a{flex:1;display:flex;align-items:center;justify-content:center;gap:8px;height:48px;border-radius:999px;color:#fff;text-decoration:none}
 .ab a.r{background:#F3001B}.ab a.g{border:1px solid rgba(255,255,255,.25)}}
.h{transition:color .5s,background .4s,backdrop-filter .4s,transform .35s cubic-bezier(.2,.7,.2,1)}
@media(max-width:1000px){.h.scr:not(.lt):not(.open){background:rgba(12,12,12,.86);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}.h.hid:not(.open){transform:translateY(-100%)}}
@media(max-width:1000px){
 .w{padding:0 var(--hp,20px);height:64px}nav,.ic{display:none}.bg{display:grid}.logo,.logo img{height:28px}
 .mm{position:fixed;inset:64px 0 auto;background:#0c0c0c;color:#fff;padding:12px var(--hp,20px) 28px;display:grid;gap:4px;transform:translateY(-8px);opacity:0;pointer-events:none;transition:.3s}
 .h.open .mm{opacity:1;transform:none;pointer-events:auto}
 .h.open{color:#fff;background:#0c0c0c}.h.open .lc{display:none!important}.h.open .ld{display:block!important}
 .mm a{font:800 34px/1.15 "Sofia Sans Extra Condensed",sans-serif;text-transform:uppercase;padding:6px 0;border-bottom:1px solid #222}
 .mm .ic{display:flex;margin:18px 0 0;gap:10px}.mm .ic a{border-color:#333;width:46px;height:46px;font:inherit;padding:0}
}
</style>
<div class="h" id="h"><div class="w">
 <a class="logo" href="${HOME}" aria-label="Електрогідравліка, головна"><img class="ld" src="${BASE}logo-on-dark.png" alt="EG Електрогідравліка"><img class="lc" src="${BASE}logo-color.png" alt="EG Електрогідравліка"></a>
 <nav aria-label="Головне меню">${NAV.map(([t,u])=>`<a href="${u}">${t}</a>`).join('')}</nav>
 <div class="ic">${LINKS.map(([k,u,t])=>`<a href="${u}" aria-label="${t}" title="${t}">${svg(k)}</a>`).join('')}</div>
 ${lngHtml()}
 <a class="tel" href="tel:+380676100194" aria-label="Подзвонити">${svg('ph')}</a>
 <button class="bg" aria-label="Меню" aria-expanded="false"><i></i></button>
</div>
<div class="mm">${NAV.map(([t,u])=>`<a href="${u}">${t}</a>`).join('')}<div class="ic">${LINKS.map(([k,u,t])=>`<a href="${u}" aria-label="${t}">${svg(k)}</a>`).join('')}</div></div>
</div>
<div class="ab" aria-hidden="true"><a class="r" href="tel:+380676100194" tabindex="-1">${svg('ph')}Подзвонити</a><a class="g" href="https://t.me/+380676100194" target="_blank" rel="noopener" tabindex="-1">${svg('tg')}Telegram</a></div>`;
const h=root.getElementById('h'),bg=root.querySelector('.bg');
/* UA/EN/FR click: slide the ring first, then go */
(()=>{const l=root.querySelector('.lng');if(!l)return;
 l.querySelectorAll('a').forEach(a=>a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;e.preventDefault();
  const from=+l.dataset.on,to=+a.dataset.i;l.style.setProperty('--s',18*Math.abs(to-from)+'px');l.style.setProperty('--ml',to<from?-18*Math.abs(to-from)+'px':'0px');
  l.dataset.on=to;l.classList.add('go');
  setTimeout(()=>{location.href=a.href},matchMedia('(prefers-reduced-motion: reduce)').matches?0:340)}))})();
/* logo hover: an electric discharge wave runs right to left across the logo (canvas, no deps), then repeats every ~3 s while hovered. Cold white/blue arcs (graphite on the light header). Mouse/pen + keyboard focus only; prefers-reduced-motion = a soft glow, no arcs */
(()=>{const lg=root.querySelector('.logo');if(!lg)return;
 const rm=matchMedia('(prefers-reduced-motion: reduce)'),hv=matchMedia('(hover: hover)');
 const cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');lg.appendChild(cv);const c=cv.getContext('2d');
 const PAD=16,D=700,R=Math.random;let arcs=[],on=false,raf=0,wv=0,spawn=0,W=0,H=0,S=1,wl=0,hl=0;
 function size(){const r=cv.getBoundingClientRect(),d=devicePixelRatio||1;W=cv.offsetWidth;H=cv.offsetHeight;S=W?r.width/W*d:d;cv.width=Math.round(W*S);cv.height=Math.round(H*S);wl=W-2*PAD+6;hl=H-2*PAD+6}
 /* point on the logo outline (3 px outside it) by distance along the perimeter (clockwise from top-left), with outward normal */
 function at(t){const x0=PAD-3,y0=PAD-3,P=2*(wl+hl);t=((t%P)+P)%P;
  if(t<wl)return[x0+t,y0,0,-1];t-=wl;if(t<hl)return[x0+wl,y0+t,1,0];t-=hl;if(t<wl)return[x0+wl-t,y0+hl,0,1];t-=wl;return[x0,y0+hl-t,-1,0]}
 /* jagged path along the outline from a for len: random walk outwards, ends pinned; sometimes a short fork */
 function arc(a,len,w,life){const n=Math.max(4,len/4|0),pts=[];let o=0;
  for(let i=0;i<=n;i++){const e=i==0||i==n;o=e?0:Math.max(-1.5,Math.min(4.5,o+(R()-.45)*3.4));const[x,y,nx,ny]=at(a+len*i/n);pts.push([x+nx*o+(e?0:(R()-.5)*1.4),y+ny*o+(e?0:(R()-.5)*1.4)])}
  const fk=[];if(R()<.3){const k=1+(R()*(n-2)|0),[x,y]=pts[k],[,,nx,ny]=at(a+len*k/n);let fx=x,fy=y;fk.push([x,y]);for(let j=0;j<2+R()*2;j++){fx+=nx*(1.5+R()*2)+(R()-.5)*3.5;fy+=ny*(1.5+R()*2)+(R()-.5)*3.5;fk.push([fx,fy])}}
  arcs.push({pts,fk,life,b:performance.now(),w})}
 /* lightning between two points: midpoint displacement, perpendicular jitter; sometimes a short fork */
 function bolt(A,B,w,life,fork){let pts=[A,B],d=Math.hypot(B[0]-A[0],B[1]-A[1])*.28;
  while(d>1.1){const n=[pts[0]];for(let i=1;i<pts.length;i++){const[a,b]=[pts[i-1],pts[i]],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,o=(R()-.5)*d;n.push([(a[0]+b[0])/2-dy/L*o,(a[1]+b[1])/2+dx/L*o],b)}pts=n;d*=.55}
  const fk=[];if(fork&&R()<.45){const k=pts.length*(.25+R()*.5)|0;let[fx,fy]=pts[k];fk.push([fx,fy]);const dir=R()<.5?-1:1;for(let j=0;j<3+R()*3;j++){fx+=dir*(1.5+R()*2.5);fy+=(R()-.3)*3.5;fk.push([fx,fy])}}
  arcs.push({pts,fk,life,b:performance.now(),w})}
 const ease=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
 const line=p=>{c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke()};
 function draw(now){c.setTransform(S,0,0,S,0,0);c.clearRect(0,0,W,H);
  const lt=h.classList.contains('lt')&&!h.classList.contains('open');c.lineJoin=c.lineCap='round';
  /* wave front: x along the logo, from the right edge to the left */
  const q=(now-wv)/D,live=on&&q>=0&&q<=1,fx=wl*(1-ease(Math.min(1,Math.max(0,q))));
  if(live){
   if(now>=spawn){const x=PAD-3+fx,y0=PAD-3,y1=y0+hl;
    /* main bolt across the logo at the front, top to bottom (slight slant towards the travel direction) */
    bolt([x+(R()-.3)*8,y0-2-R()*3],[x-4-R()*10,y1+2+R()*3],1.15,110+R()*90,1);
    /* short crackles over the face, trailing behind the front */
    if(R()<.7){const yy=y0+R()*hl,l=10+R()*22;bolt([x+2,yy],[x+l,yy+(R()-.5)*14],.8,90+R()*90,0)}
    if(q<.06||q>.94)bolt([x+(R()-.5)*4,y0-4],[x+(R()-.5)*4,y1+4],1.3,200,1);
    spawn=now+30+R()*26}}
  if(on&&q>1){wv=now+2300+R()*1100;}
  if(on&&q>=0&&q<.05&&!lg.classList.contains('zap')){lg.classList.add('zap');setTimeout(()=>lg.classList.remove('zap'),D*.9)}
  c.globalCompositeOperation=lt?'source-over':'lighter';
  arcs=arcs.filter(z=>now-z.b<z.life);
  for(const z of arcs){const k=1-(now-z.b)/z.life,f=k*(.55+.45*R());
   c.shadowColor=lt?'rgba(70,95,135,'+(.6*f)+')':'rgba(120,170,255,'+(.95*f)+')';c.shadowBlur=lt?5:9;
   c.strokeStyle=lt?'rgba(70,95,135,'+(.28*f)+')':'rgba(130,175,255,'+(.4*f)+')';c.lineWidth=z.w*3.2;line(z.pts);z.fk.length&&line(z.fk);
   c.shadowBlur=0;c.strokeStyle=lt?'rgba(20,26,36,'+f+')':'rgba(240,247,255,'+f+')';c.lineWidth=z.w;line(z.pts);if(z.fk.length){c.lineWidth=z.w*.7;line(z.fk)}}
  raf=on||arcs.length?requestAnimationFrame(draw):(c.clearRect(0,0,W,H),0)}
 function start(){if(on)return;if(rm.matches){lg.classList.add('zap');return}on=true;size();wv=spawn=performance.now();if(!raf)raf=requestAnimationFrame(draw)}
 function stop(){on=false;lg.classList.remove('zap')}
 lg.addEventListener('pointerenter',e=>{if(e.pointerType!='touch'&&hv.matches)start()});lg.addEventListener('pointerleave',stop);
 lg.addEventListener('focus',()=>{if(lg.matches(':focus-visible'))start()});lg.addEventListener('blur',stop);
})();
bg.addEventListener('click',()=>{const o=h.classList.toggle('open');bg.setAttribute('aria-expanded',o)});

/* home block present -> transparent header over its screens; elsewhere solid + spacer */
const home=()=>document.getElementById('eg-home');
/* pages that draw their own dark first screen under the header (product pages) set window.EG_HDR_OVERLAY */
/* the home page path is overlay from the very first frame (header.js may run before #eg-home exists: no 76px spacer that vanishes later = layout shift) */
const hp=x=>(x||'').replace(/\/+$/,'');
const ovl=()=>home()||window.EG_HDR_OVERLAY||hp(location.pathname)===hp(window.EG_HOME||'/');
let tone=null,spacer=null;
function setTone(t){if(t===tone)return;tone=t;h.classList.toggle('solid',t=='solid');h.classList.toggle('lt',t=='lt')}
/* wide screens: header is zoomed like the home block (design size 1536x860) on every page, so it looks the same everywhere */
window.EG_K=()=>Math.max(1,Math.min(2.2,innerWidth/1536,innerHeight/860));
function mode(){
 const K=!matchMedia('(pointer: coarse)').matches?EG_K():1;host.style.zoom=K===1?'':K;host.style.setProperty('--hp',Math.round(Math.max(18,Math.min(64,innerWidth/K*.04)))+'px');
 if(ovl()){if(spacer){spacer.remove();spacer=null}if(tone==null||(!home()&&tone=='solid'&&!window.EG_HDR_TONED))setTone('dk')}
 else{setTone('solid');if(!spacer){spacer=document.createElement('div');spacer.style.height='76px';spacer.className='eg-hdr-sp';host.after(spacer)}spacer.style.height=(innerWidth<=1000?64:76)*K+'px'}
}
/* in-page links: /#about etc. go to the home block's screens */
root.addEventListener('click',e=>{
 const a=e.target.closest('a[href*="#"]');if(!a)return;const u=new URL(a.href,location.href);if(u.pathname.replace(/\/$/,'')!==location.pathname.replace(/\/$/,''))return;
 const id=u.hash.slice(1);
 if(home()&&window.EGH_GO&&EGH_GO(id)){e.preventDefault();h.classList.remove('open')}
});
root.addEventListener('click',e=>{if(e.target.closest('.mm a'))h.classList.remove('open')});
/* every mail link on the page (header icon, contacts button, address): on desktops without a mail client mailto: does nothing visible - copy the address and say so.
   Listens on document with composedPath(), because page blocks live in their own shadow roots. */
document.addEventListener('click',e=>{
 const m=e.composedPath().find(n=>n.tagName==='A'&&/^mailto:/i.test(n.getAttribute('href')||''));
 if(!m||matchMedia('(pointer: coarse)').matches)return;
 const addr=m.getAttribute('href').slice(7).split('?')[0],x=e.clientX,y=e.clientY,lang=(location.pathname.match(/^\/(en|fr)(\/|$)/)||[])[1];
 const say=ok=>{let t=root.getElementById('mt');if(!t){t=document.createElement('div');t.id='mt';t.setAttribute('role','status');t.style.cssText='position:fixed;z-index:2147483001;background:#fff;color:#111;font:500 14px Geologica,system-ui,sans-serif;white-space:nowrap;padding:12px 16px;border-radius:12px;box-shadow:0 8px 30px rgba(0,0,0,.35);transition:opacity .3s;pointer-events:none';root.appendChild(t)}
  t.textContent=ok?{en:'Address copied: ',fr:'Adresse copiée\u202f: '}[lang]||'Пошту скопійовано: ':{en:'Our email: ',fr:'Notre e-mail\u202f: '}[lang]||'Наша пошта: ';t.textContent+=addr;
  /* next to the click, inside the window */
  const w=t.offsetWidth,h2=t.offsetHeight;t.style.left=Math.max(8,Math.min(x-w/2,document.documentElement.clientWidth-w-8))+'px';t.style.top=(y-h2-22>8?y-h2-22:y+26)+'px';
  t.style.opacity=1;clearTimeout(t._t);t._t=setTimeout(()=>t.style.opacity=0,3500)};
 navigator.clipboard?navigator.clipboard.writeText(addr).then(()=>say(1),()=>say(0)):say(0)});
/* fallback tone on pages without the home block: none needed (solid) */
window.EG_HDR={tone:t=>{if(ovl()){window.EG_HDR_TONED=1;setTone(t)}},mode:()=>mode(),el:host,height:()=>(innerWidth<=1000?64:76)*(matchMedia('(pointer: coarse)').matches?1:EG_K())};
/* phones/tablets: the fixed header must not sit on top of headings - hide it while scrolling down, bring it back on scroll up */
const ab=root.querySelector('.ab');
const abOn=on=>{if(ab.classList.contains('on')===on)return;ab.classList.toggle('on',on);ab.setAttribute('aria-hidden',!on);ab.querySelectorAll('a').forEach(a=>a.tabIndex=on?0:-1)};
/* the bar is for pages without their own buy bar: hide it where product.js rendered a product */
const prodPage=()=>{const p=document.getElementById('eg-product');return !!(window.EG_HDR_OVERLAY||p&&p.shadowRoot&&p.shadowRoot.querySelector('.bb'))};
if(!document.querySelector('.eg-ab-sp')){const sp=document.createElement('div');sp.className='eg-ab-sp';sp.style.background='#0A0A0A';document.body.appendChild(sp)}
hs.textContent+='@media(max-width:900px){.eg-ab-sp{height:80px}}';
let lastY=scrollY;addEventListener('scroll',()=>{const y=scrollY,m=innerWidth<=1000;h.classList.toggle('scr',m&&y>40);
 abOn(innerWidth<=900&&y>innerHeight*.5&&!prodPage()&&!h.classList.contains('open'));
 if(m&&!h.classList.contains('open')){if(y>lastY+6&&y>120)h.classList.add('hid');else if(y<lastY-6||y<120)h.classList.remove('hid')}else h.classList.remove('hid');
 if(Math.abs(y-lastY)>6)lastY=y},{passive:true});
document.body.prepend(host);mode();addEventListener('resize',mode);
document.addEventListener('DOMContentLoaded',mode);addEventListener('load',mode);
})();
