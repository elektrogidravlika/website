/* EG cart restyle loader: always pulls the current release of cart-core.js (no 10-minute cache lag).
   Used by the embed block inside the Weblium cart popup and by header.js. */
(()=>{
if(window.__egCart)return;window.__egCart=1;
/* order confirmation page: hide Weblium's own screen under a dark cover until our screen is drawn (order.js removes it).
   The cover can already exist: tools/order-cover-head.html puts it in from inline code in the page head (before first paint). Safety timeout shows Weblium's screen. */
try{if(/^(\/(en|fr))?\/shop\/order\//.test(location.pathname)){let t=false;try{const m=location.search.match(/[?&]egtest(=0)?/);t=m?!m[1]:!!localStorage.getItem('egtest')}catch(e){}
 const on=window.EG_CART_LIVE!==false;
 const un=()=>{const e=document.getElementById('eg-ord-cover');if(!e)return;e.style.opacity=0;setTimeout(()=>{e.remove();const s=document.getElementById('eg-ord-cover-css');s&&s.remove()},400)};
 window.egOrdUncover=un;
 if(!on)un();
 else{if(!document.getElementById('eg-ord-cover')){const st=document.createElement('style');st.id='eg-ord-cover-css';
 st.textContent='#eg-ord-cover{position:fixed;inset:0;z-index:2147483000;background:#0B0B0B;display:flex;align-items:center;justify-content:center;transition:opacity .35s}#eg-ord-cover i{width:28px;height:28px;border-radius:50%;border:2px solid #262626;border-top-color:#F3001B;animation:egoc .8s linear infinite}@keyframes egoc{to{transform:rotate(360deg)}}';
 document.documentElement.appendChild(st);
 const c=document.createElement('div');c.id='eg-ord-cover';c.innerHTML='<i></i>';document.documentElement.appendChild(c)}
 setTimeout(un,3500)}}}catch(e){}
const BASE=(document.currentScript&&document.currentScript.src||'https://elektrogidravlika.github.io/website/cart.js').replace(/[^/]*$/,'');
{const s=document.currentScript;const hide=()=>{try{let e=s&&s.parentElement,top=null;
 for(let i=0;e&&i<4;i++,e=e.parentElement){if(e.textContent.trim()||e.querySelector('img,input,button,svg,iframe,textarea,select'))break;top=e}
 if(top)top.style.display='none'}catch(e){}};
 if(document.readyState==='loading')addEventListener('DOMContentLoaded',()=>setTimeout(hide,0));else setTimeout(hide,0)}
const load=v=>{const c=document.createElement('script');c.src=BASE+'cart-core.js?v='+v;
 if(/^\/(en|fr)(\/|$)/.test(location.pathname)&&!window.EG_I18N){const i=document.createElement('script');i.src=BASE+(/^\/fr(\/|$)/.test(location.pathname)?'i18n-fr.js':'i18n.js')+'?v='+v;i.onload=i.onerror=()=>document.head.appendChild(c);document.head.appendChild(i)}else document.head.appendChild(c)};
fetch(BASE+'version.json?t='+Date.now(),{cache:'no-store'}).then(r=>r.json()).then(j=>load(j.v)).catch(()=>load(Date.now()));
})();
