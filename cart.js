/* EG cart restyle loader: always pulls the current release of cart-core.js (no 10-minute cache lag).
   Used by the embed block inside the Weblium cart popup and by header.js. */
(()=>{
if(window.__egCart)return;window.__egCart=1;
const BASE=(document.currentScript&&document.currentScript.src||'https://elektrogidravlika.github.io/website/cart.js').replace(/[^/]*$/,'');
{const s=document.currentScript;const hide=()=>{try{let e=s&&s.parentElement,top=null;
 for(let i=0;e&&i<4;i++,e=e.parentElement){if(e.textContent.trim()||e.querySelector('img,input,button,svg,iframe,textarea,select'))break;top=e}
 if(top)top.style.display='none'}catch(e){}};
 if(document.readyState==='loading')addEventListener('DOMContentLoaded',()=>setTimeout(hide,0));else setTimeout(hide,0)}
const load=v=>{const c=document.createElement('script');c.src=BASE+'cart-core.js?v='+v;document.head.appendChild(c)};
fetch(BASE+'version.json?t='+Date.now(),{cache:'no-store'}).then(r=>r.json()).then(j=>load(j.v)).catch(()=>load(Date.now()));
})();
