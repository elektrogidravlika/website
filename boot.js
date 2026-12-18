/* EG boot loader: the only file Weblium pastes. It asks version.json (cache-busted) which release is current
   and loads header.js + home.js + fx.js of exactly that release, so users never get a half-updated mix. */
(()=>{
const BASE=(document.currentScript&&document.currentScript.src||'').replace(/[^/]*$/,'');
const EN=/^\/en(\/|$)/.test(location.pathname);
const load=v=>(EN?['i18n.js','header.js','home.js','fx.js']:['header.js','home.js','fx.js']).forEach(f=>{const s=document.createElement('script');s.src=BASE+f+(v?'?v='+v:'');s.async=false;document.head.appendChild(s);});
fetch(BASE+'version.json?t='+Date.now(),{cache:'no-store'}).then(r=>r.json()).then(j=>load(j.v)).catch(()=>load(''));
})();
