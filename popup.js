/* EG pop-up «Затримки доставки» for the Weblium pop-up «Увага».
   Embed code inside the pop-up:  <div id="eg-popup"></div><script src="https://elektrogidravlika.github.io/website/popup.js"></script>
   Text lives in T below: edit it here, not in Weblium. */
(()=>{
const T={
 tag:'Увага',
 t1:'Затримки',t2:'доставки',
 text:'Внаслідок ворожих обстрілів постраждали сортувальні термінали «Нової Пошти», тому можливі значні затримки в доставці. Будь ласка, враховуйте це під час оформлення замовлення.',
 thanks:'Дякуємо за розуміння!',
 btn:'Зрозуміло'
};
const host=document.getElementById('eg-popup')||(()=>{const d=document.createElement('div');d.id='eg-popup';(document.currentScript&&document.currentScript.parentNode||document.body).appendChild(d);return d})();
if(host.dataset.egDone)return;host.dataset.egDone='1';

if(!document.querySelector('link[data-eg-fonts]')){const l=document.createElement('link');l.rel='stylesheet';l.dataset.egFonts='1';
 l.href='https://fonts.googleapis.com/css2?family=Sofia+Sans+Extra+Condensed:wght@600;800;900&family=Geologica:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap';document.head.appendChild(l)}

/* the Weblium pop-up frame: find the fixed overlay around us, make every white layer between it and us transparent
   and replace the native close cross by ours. Everything is scoped by a class on the overlay, so removing the script restores the pop-up. */
let root=null;
for(let e=host.parentElement,i=0;e&&e!==document.body&&i<14;e=e.parentElement,i++){if(getComputedStyle(e).position==='fixed'){root=e;break}}
const nativeClose=()=>root&&[...root.querySelectorAll('[class*="close" i],[aria-label*="lose" i],[data-testid*="close" i]')].find(x=>!host.contains(x));
if(root){
 root.classList.add('eg-pu-root');
 const st=document.createElement('style');
 st.textContent=`.eg-pu-root *:not(#eg-popup):not(#eg-popup *){background-color:transparent!important;box-shadow:none!important;border-color:transparent!important}
 .eg-pu-root [class*="close" i]:not(#eg-popup *),.eg-pu-root [aria-label*="lose" i]:not(#eg-popup *){opacity:0!important;pointer-events:none!important}
 .eg-pu-root{background:rgba(4,4,4,.72)!important;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}`;
 document.head.appendChild(st);
}
const close=()=>{const c=nativeClose();if(c){c.style.pointerEvents='auto';c.click()}else if(root)root.style.display='none'};

const sh=host.attachShadow({mode:'open'});
sh.innerHTML=`<style>
:host{display:block;all:initial;display:block}
*{box-sizing:border-box;margin:0}
.c{position:relative;width:100%;max-width:520px;margin:0 auto;padding:40px 40px 36px;background:#0A0A0A;border:1px solid #262626;border-radius:28px;color:#fff;font-family:'Geologica',system-ui,sans-serif;overflow:hidden;
 background-image:radial-gradient(120% 80% at 100% 0%,rgba(243,0,27,.16),transparent 55%)}
.c:before{content:"";position:absolute;left:0;top:0;bottom:0;width:4px;background:#F3001B}
.x{position:absolute;right:16px;top:16px;width:40px;height:40px;border-radius:50%;border:1px solid #262626;background:#131313;color:#fff;cursor:pointer;display:grid;place-items:center;transition:.2s}
.x:hover{background:#1C1C1C;border-color:#444}
.x svg{width:14px;height:14px}
.tag{display:inline-flex;align-items:center;gap:9px;height:30px;padding:0 14px 0 12px;border-radius:99px;background:#131313;border:1px solid #262626;font-size:12px;font-weight:500;letter-spacing:.12em;text-transform:uppercase;color:#9E9E9A}
.tag i{width:8px;height:8px;border-radius:50%;background:#F3001B;box-shadow:0 0 0 0 rgba(243,0,27,.6);animation:p 1.8s infinite}
@keyframes p{70%{box-shadow:0 0 0 9px rgba(243,0,27,0)}100%{box-shadow:0 0 0 0 rgba(243,0,27,0)}}
h2{margin-top:22px;font-family:'Sofia Sans Extra Condensed','Arial Narrow',sans-serif;font-weight:900;text-transform:uppercase;font-size:64px;line-height:.92;letter-spacing:.005em}
h2 b{display:block;color:#F3001B;font-weight:900}
.hr{height:1px;background:#262626;margin:26px 0 22px}
p{font-size:16px;line-height:1.6;font-weight:300;color:#9E9E9A}
p.th{margin-top:12px;color:#fff;font-weight:500}
.b{margin-top:28px;display:inline-flex;align-items:center;gap:14px;height:54px;padding:0 8px 0 26px;border:0;border-radius:99px;background:#F3001B;color:#fff;font:500 16px 'Geologica',sans-serif;cursor:pointer;transition:.2s}
.b:hover{background:#C80016}
.b span{width:38px;height:38px;border-radius:50%;background:rgba(255,255,255,.2);display:grid;place-items:center}
.b svg{width:16px;height:16px}
@media(max-width:560px){.c{padding:32px 24px 28px;border-radius:24px}h2{font-size:52px}.x{right:12px;top:12px}}
@media(prefers-reduced-motion:reduce){.tag i{animation:none}}
</style>
<div class="c" role="dialog" aria-label="${T.t1} ${T.t2}">
 <button class="x" aria-label="Закрити"><svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M1 1l12 12M13 1 1 13"/></svg></button>
 <div class="tag"><i></i>${T.tag}</div>
 <h2>${T.t1}<b>${T.t2}</b></h2>
 <div class="hr"></div>
 <p>${T.text}</p>
 <p class="th">${T.thanks}</p>
 <button class="b">${T.btn}<span><svg viewBox="0 0 16 16" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8.5 6.5 12 13 4.5"/></svg></span></button>
</div>`;
sh.querySelector('.x').onclick=close;sh.querySelector('.b').onclick=close;
})();
