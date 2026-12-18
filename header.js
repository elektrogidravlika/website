/* EG site header for eg.ua (replaces the Weblium header block). Source: eg-site/weblium/header.js */
(()=>{
if(window.EG_HDR)return;
const BASE=(document.currentScript&&document.currentScript.src||'').replace(/[^/]*$/,'');
/* restyle of the Weblium cart popup (test mode inside cart.js) */
if(BASE&&!window.__egCart){const c=document.createElement('script');c.src=BASE+'cart.js';c.async=true;document.head.appendChild(c)}
/* menu items are sections of the home page; while the new home lives on /new its address is window.EG_HOME (change in one place when it moves to /) */
const HOME=window.EG_HOME||'/new';
const NAV=[['Головна',HOME+'#hero'],['Каталог',HOME+'#line'],['Про нас',HOME+'#about'],['Доставка й гарантія',HOME+'#buy'],['Контакти',HOME+'#contact']];
const IC={
 tg:'<path d="M21.5 3.6 2.9 10.8c-1.3.5-1.2 1.3-.2 1.6l4.8 1.5 1.8 5.6c.2.6.4.8.9.8.4 0 .6-.2.9-.4l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3.1-14.6c.3-1.3-.5-1.9-1.4-1.6ZM9.4 14l9.1-5.8-7.2 6.9-.3 3.2L9.4 14Z"/>',
 vb:'<path d="M12 2.2C6.6 2.2 3 5.2 3 10.4c0 3 1.2 5.2 3.3 6.5v3.9c0 .5.6.8 1 .4l3-3c.6.1 1.1.1 1.7.1 5.4 0 9-3 9-8S17.4 2.2 12 2.2Zm4.3 11.6-.7.7c-.6.6-1.8.4-3.4-.6a12 12 0 0 1-3.9-4c-.8-1.4-.9-2.4-.3-3l.7-.7c.3-.3.8-.3 1 0l1 1.4c.2.3.2.7-.1 1l-.4.4c.3.8 1.4 2 2.4 2.5l.4-.4c.3-.3.7-.3 1-.1l1.4 1c.3.2.3.6 0 .9Z"/>',
 ph:'<path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2Z"/>',
 ml:'<path d="M3 5h18c.6 0 1 .4 1 1v12c0 .6-.4 1-1 1H3a1 1 0 0 1-1-1V6c0-.6.4-1 1-1Zm9 7.2L4 7.3V17h16V7.3l-8 4.9Z"/>'};
const LINKS=[['tg','https://t.me/+380676100194','Telegram'],['vb','viber://chat?number=+380676100194','Viber'],['ph','tel:+380444656993','Подзвонити'],['ml','mailto:elektrogidravlika@gmail.com','Написати листа']];
const svg=k=>`<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">${IC[k]}</svg>`;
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
.w{max-width:1400px;margin:0 auto;padding:0 var(--hp,40px);display:flex;align-items:center;gap:28px;height:76px;box-sizing:border-box}
.logo{display:block;height:34px;position:relative}.logo img{transition:filter .5s}.logo canvas{position:absolute;left:-16px;top:-16px;width:calc(100% + 32px);height:calc(100% + 32px);pointer-events:none}.logo.zap img{filter:brightness(1.15) drop-shadow(0 0 6px rgba(243,0,27,.5));transition:filter .06s}.h.lt .logo.zap img{filter:none}.logo img{height:34px;width:auto;display:block}.lc{display:none!important}.h.lt .lc{display:block!important}.h.lt .ld{display:none!important}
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
.tel{display:none;margin-left:auto;width:44px;height:44px;border-radius:50%;border:1px solid currentColor;place-items:center}
@media(max-width:1000px){.tel{display:grid}.tel+.bg{margin-left:10px}}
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
 <a class="tel" href="tel:+380676100194" aria-label="Подзвонити">${svg('ph')}</a>
 <button class="bg" aria-label="Меню" aria-expanded="false"><i></i></button>
</div>
<div class="mm">${NAV.map(([t,u])=>`<a href="${u}">${t}</a>`).join('')}<div class="ic">${LINKS.map(([k,u,t])=>`<a href="${u}" aria-label="${t}">${svg(k)}</a>`).join('')}</div></div>
</div>
<div class="ab" aria-hidden="true"><a class="r" href="tel:+380676100194" tabindex="-1">${svg('ph')}Подзвонити</a><a class="g" href="https://t.me/+380676100194" target="_blank" rel="noopener" tabindex="-1">${svg('tg')}Telegram</a></div>`;
const h=root.getElementById('h'),bg=root.querySelector('.bg');
/* logo hover: short electric discharge crawling around the logo (canvas, no deps). Mouse/pen + keyboard focus only; prefers-reduced-motion = a soft red glow, no arcs */
(()=>{const lg=root.querySelector('.logo');if(!lg)return;
 const rm=matchMedia('(prefers-reduced-motion: reduce)'),hv=matchMedia('(hover: hover)');
 const cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');lg.appendChild(cv);const c=cv.getContext('2d');
 const PAD=16,R=Math.random;let arcs=[],on=false,raf=0,t0=0,next=0,W=0,H=0,S=1;
 function size(){const r=cv.getBoundingClientRect(),d=devicePixelRatio||1;W=cv.offsetWidth;H=cv.offsetHeight;S=W?r.width/W*d:d;cv.width=Math.round(W*S);cv.height=Math.round(H*S)}
 /* point on the logo outline (3 px outside it) by distance along the perimeter, with outward normal */
 function at(t){const w=W-2*PAD+6,h=H-2*PAD+6,x0=PAD-3,y0=PAD-3,P=2*(w+h);t=((t%P)+P)%P;
  if(t<w)return[x0+t,y0,0,-1];t-=w;if(t<h)return[x0+w,y0+t,1,0];t-=h;if(t<w)return[x0+w-t,y0+h,0,1];t-=w;return[x0,y0+h-t,-1,0]}
 const per=()=>2*(W-2*PAD+6+H-2*PAD+6);
 /* jagged path: points along the outline pushed out by a random walk, ends pinned to the outline */
 function arc(big){const P=per(),len=(big?.18:.08)*P+R()*(big?.22:.12)*P,a=R()*P,n=Math.max(6,len/5|0),pts=[];let o=0;
  for(let i=0;i<=n;i++){const e=i==0||i==n;o=e?0:Math.max(-2,Math.min(5,o+(R()-.45)*3.6));const[x,y,nx,ny]=at(a+len*i/n);pts.push([x+nx*o+(e?0:(R()-.5)*1.6),y+ny*o+(e?0:(R()-.5)*1.6)])}
  const fk=[];if(R()<.35){const k=1+(R()*(n-2)|0),[x,y]=pts[k],[,,nx,ny]=at(a+len*k/n);let fx=x,fy=y;fk.push([x,y]);for(let j=0;j<2+R()*2;j++){fx+=nx*(1.5+R()*2)+(R()-.5)*3.5;fy+=ny*(1.5+R()*2)+(R()-.5)*3.5;fk.push([fx,fy])}}
  return{pts,fk,life:big?150+R()*90:60+R()*90,b:performance.now(),w:big?1.25:.9}}
 const line=p=>{c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke()};
 function draw(now){c.setTransform(S,0,0,S,0,0);c.clearRect(0,0,W,H);
  const lt=!!h.classList.contains('lt')&&!h.classList.contains('open');c.globalCompositeOperation=lt?'source-over':'lighter';c.lineJoin=c.lineCap='round';
  arcs=arcs.filter(z=>now-z.b<z.life);
  for(const z of arcs){const k=1-(now-z.b)/z.life,f=k*(.55+.45*R());
   c.shadowColor='rgba(243,0,27,'+(.9*f)+')';c.shadowBlur=lt?6:9;c.strokeStyle='rgba(243,0,27,'+(.45*f)+')';c.lineWidth=z.w*3.2;line(z.pts);z.fk.length&&line(z.fk);
   c.shadowBlur=0;c.strokeStyle=lt?'rgba(200,0,22,'+f+')':'rgba(255,240,238,'+f+')';c.lineWidth=z.w;line(z.pts);if(z.fk.length){c.lineWidth=z.w*.7;line(z.fk)}}
  if(on&&now>=next){const ig=now-t0<320;arcs.push(arc(ig||R()<.25));if(ig&&R()<.35)arcs.push(arc(false));
   if(ig||R()<.3){lg.classList.add('zap');setTimeout(()=>lg.classList.remove('zap'),70)}
   next=now+(ig?40+R()*50:180+R()*520)}
  raf=on||arcs.length?requestAnimationFrame(draw):(c.clearRect(0,0,W,H),0)}
 function start(){if(on)return;if(rm.matches){lg.classList.add('zap');return}on=true;size();t0=next=performance.now();if(!raf)raf=requestAnimationFrame(draw)}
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
const ovl=()=>home()||window.EG_HDR_OVERLAY||hp(location.pathname)===hp(window.EG_HOME||'/new');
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
