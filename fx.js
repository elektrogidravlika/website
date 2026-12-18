/* EG page transition: a click on a product link (eg.ua/shop/<slug>) inside a catalog card makes the card photo
   fly into the product-page hero position over a dark curtain, then navigates. The product page (product.js)
   opens with the photo in that exact spot, so it reads as one motion. Chrome/Edge/Safari also cross-fade the
   two documents (@view-transition). Works with links inside Shadow DOM (composedPath). */
(()=>{
if(window.EG_FX)return;window.EG_FX=1;
const st=document.createElement('style');st.textContent='@view-transition{navigation:auto}';document.head.appendChild(st);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const isShop=u=>{const m=u.pathname.match(/^(?:\/(?:en|fr))?\/shop\/([^/]+)\/?$/);return m&&m[1]!='cat'?m[1]:null};
let cover=null;
addEventListener('pageshow',e=>{if(e.persisted&&cover){cover._cl.remove();cover.remove();cover=null}});
document.addEventListener('click',e=>{
 if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 const path=e.composedPath();
 const a=path.find(n=>n.tagName=='A'&&n.href);if(!a||a.target=='_blank'||a.hasAttribute('data-fx-off'))return; /* related cards on a product page: plain navigation (view-transition cross-fade only) */
 let u;try{u=new URL(a.href,location.href)}catch(_){return}
 const slug=isShop(u);if(!slug)return;
 const sameSite=u.host==location.host||(/(^|\.)eg\.ua$/.test(u.host)&&/(^|\.)eg\.ua$/.test(location.host));
 const dest=window.EG_FX_MAP?window.EG_FX_MAP(u,slug):(sameSite?u.href:null);
 if(!dest)return;
 const card=path.find(n=>n.nodeType==1&&(n.classList.contains('card')||n.hasAttribute('data-fx-card')));
 const im=card&&card.querySelector('img');
 try{sessionStorage.setItem('egvt',JSON.stringify({s:slug,t:Date.now()}))}catch(_){}
 if(reduce||!im||!im.complete){return} /* plain navigation */
 e.preventDefault();
 const r=im.getBoundingClientRect(),W=innerWidth,H=innerHeight;
  /* must match product.js hero .shot (header floats over it): right 58% x full height on desktop, square full width on narrow */
 const K=matchMedia('(pointer: coarse)').matches?1:(window.EG_K?EG_K():Math.max(1,Math.min(2.2,W/1536,H/860))),w=Math.min(W/K*.58,H/K*1.3)*K,rt=Math.max(0,(W/K-1400)/2-120)*K;
 const T=W>900?{x:W-rt-w,y:0,w:w,h:H}:{x:0,y:0,w:W,h:W};
 cover=document.createElement('div');
 cover.style.cssText='position:fixed;inset:0;z-index:2147483646;background:#0A0A0A;opacity:0;pointer-events:all';
 const cl=document.createElement('div');
 cl.style.cssText=`position:fixed;z-index:2147483647;overflow:hidden;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;border-radius:24px`;
 const ci=new Image();ci.src=im.currentSrc||im.src;
 ci.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 50%';
 cl.style.viewTransitionName='eg-product-photo';
 cl.appendChild(ci);document.documentElement.append(cover,cl);cover._cl=cl;
 const ease='cubic-bezier(.77,0,.18,1)',D=780;
 cover.animate([{opacity:0},{opacity:1}],{duration:440,easing:'ease-out',fill:'forwards'});
 /* box animates in layout units so object-fit:cover re-crops continuously: no zoom jump */
 cl.animate([{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px',borderRadius:'24px'},
  {left:T.x+'px',top:T.y+'px',width:T.w+'px',height:T.h+'px',borderRadius:'0px'}],{duration:D,easing:ease,fill:'forwards'});
 setTimeout(()=>{location.href=dest},D-40);
 setTimeout(()=>{if(cover){cover._cl.remove();cover.remove();cover=null}},6000);
},true);
})();
