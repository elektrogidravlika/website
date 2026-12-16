/* EG: restyle of the native Weblium cart popup (look only; Weblium still takes the order).
   Loaded by header.js and by the embed block inside the cart popup. Safe to load twice.
   Test mode: applies only for visitors who opened any page with ?egtest (same flag as product pages),
   unless window.EG_CART_LIVE is true. Weblium class names are hashed, so we find the popup by its text
   and tag elements with our own classes. If Weblium changes markup, the cart just falls back to its own look. */
(()=>{
if(window.__egCart)return;window.__egCart=1;
let test=false;try{const m=location.search.match(/[?&]egtest(=0)?/);if(m)localStorage.setItem('egtest',m[1]?'':'1');test=!!localStorage.getItem('egtest')}catch(e){}
const LIVE=window.EG_CART_LIVE||false;
if(!LIVE&&!test)return;

/* hide the empty embed block that loaded us (only if it holds nothing visible) */
{const s=document.currentScript;const hide=()=>{try{let e=s&&s.parentElement,top=null;
 for(let i=0;e&&i<4;i++,e=e.parentElement){if(e.textContent.trim()||e.querySelector('img,input,button,svg,iframe,textarea,select'))break;top=e}
 if(top)top.style.display='none'}catch(e){}};
 if(document.readyState==='loading')addEventListener('DOMContentLoaded',()=>setTimeout(hide,0));else setTimeout(hide,0)}

if(!document.querySelector('link[data-eg-fonts]')){const l=document.createElement('link');l.rel='stylesheet';l.dataset.egFonts=1;
 l.href='https://fonts.googleapis.com/css2?family=Sofia+Sans+Extra+Condensed:wght@600;800;900&family=Geologica:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap';document.head.appendChild(l)}

const css=`
.egc-ov{z-index:2147483300!important;background:rgba(0,0,0,.62)!important;backdrop-filter:blur(8px)!important;-webkit-backdrop-filter:blur(8px)!important}
.egc{background:#0E0E0E!important;color:#fff!important;border-radius:28px!important;border:1px solid #262626!important;box-shadow:0 40px 120px rgba(0,0,0,.6)!important;font-family:'Geologica',system-ui,sans-serif!important;overflow:hidden}
.egc *{font-family:'Geologica',system-ui,sans-serif!important;color:inherit;border-color:#262626!important;background-color:transparent!important;box-shadow:none!important}
.egc hr{border-color:#262626!important}
.egc .egc-t{font-family:'Sofia Sans Extra Condensed','Arial Narrow',sans-serif!important;font-weight:800!important;font-size:46px!important;line-height:.95!important;text-transform:uppercase!important;letter-spacing:0!important;color:#fff!important}
.egc .egc-l{font-family:'JetBrains Mono',monospace!important;font-weight:400!important;font-size:12px!important;text-transform:lowercase!important;letter-spacing:0!important;color:#9E9E9A!important}
.egc .egc-sum,.egc .egc-sum *{font-family:'Geologica',system-ui,sans-serif!important;font-weight:500!important;font-size:22px!important;font-variant-numeric:tabular-nums;color:#fff!important}
.egc .egc-pr{font-weight:500!important;font-variant-numeric:tabular-nums;color:#fff!important}
.egc .egc-nm{font-weight:500!important;font-size:16px!important;color:#fff!important}
.egc label,.egc .egc-fl{color:#9E9E9A!important;font-size:14px!important;font-weight:400!important}
.egc label *{color:inherit}
.egc .egc-req{color:#F3001B!important}
.egc img{border-radius:12px!important;background:#1C1C1C!important}
.egc input,.egc textarea,.egc select{background:#1A1A1A!important;color:#fff!important;border:1px solid #2A2A2A!important;border-radius:14px!important;min-height:52px;padding-left:16px!important;font-size:15px!important;outline:none!important;transition:border-color .2s}
.egc textarea{padding-top:14px!important}
.egc input::placeholder,.egc textarea::placeholder{color:#62625E!important;opacity:1}
.egc input:focus,.egc textarea:focus,.egc select:focus{border-color:#F3001B!important}
.egc input[type=number]{min-height:40px;width:64px!important;padding:0 8px!important;text-align:center;border-radius:999px!important}
.egc input[type=checkbox],.egc input[type=radio]{min-height:0;accent-color:#F3001B}
.egc .egc-qty{background-color:#1A1A1A!important;border:1px solid #2A2A2A!important;border-radius:999px!important;display:inline-flex!important;align-items:center!important;height:44px!important;padding:0 10px 0 4px!important;box-sizing:border-box!important;overflow:hidden}
.egc .egc-qty input[type=number]{background:transparent!important;border:0!important;min-height:0!important;height:100%!important;width:44px!important;padding:0!important;margin:0!important;position:static!important;line-height:44px!important;-moz-appearance:textfield}
.egc .egc-qty *:not(input){border:0!important;background-color:transparent!important}
.egc button:not(.egc-go){border:0!important}
.egc button,.egc [role=button]{color:#9E9E9A!important;transition:color .2s,background-color .2s,transform .2s}
.egc button:hover,.egc [role=button]:hover{color:#fff!important}
.egc svg{color:inherit}
.egc svg [fill]:not([fill=none]){fill:currentColor!important}.egc svg [stroke]:not([stroke=none]){stroke:currentColor!important}
.egc .egc-go{background:#F3001B!important;background-color:#F3001B!important;color:#fff!important;border:0!important;border-radius:999px!important;min-height:56px!important;padding:0 32px!important;font-weight:600!important;font-size:15px!important;letter-spacing:0!important;text-transform:none!important}
.egc .egc-go{display:inline-flex!important;align-items:center!important;justify-content:center!important;height:auto!important;line-height:1.2!important;outline:0!important;box-sizing:border-box!important}
.egc .egc-go *{color:#fff!important;line-height:1.2!important;height:auto!important;margin:0!important;padding:0!important;background:transparent!important;border:0!important}
.egc .egc-gw{border:0!important;outline:0!important;background:transparent!important}
.egc .egc-go:hover{background-color:#C80016!important;transform:translateY(-1px)}
.egc .egc-row{border-color:#262626!important}
`;
const st=document.createElement('style');st.id='eg-cart-css';st.textContent=css;document.head.appendChild(st);

const T=(el,c)=>el&&!el.classList.contains(c)&&el.classList.add(c);
const own=e=>[...e.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join('').trim();
function findPanel(anchor){
 let e=anchor,ov=null;
 while(e&&e!==document.body){const cs=getComputedStyle(e);if(cs.position==='fixed'){ov=e;break}e=e.parentElement}
 if(!ov)return null;
 /* panel = the largest box under the overlay that is narrower than the screen and has its own background */
 let p=anchor.parentElement,panel=null;
 while(p&&p!==ov){const cs=getComputedStyle(p),r=p.getBoundingClientRect();
  if(r.width<innerWidth*.98&&cs.backgroundColor&&cs.backgroundColor!=='rgba(0, 0, 0, 0)'&&cs.backgroundColor!=='transparent')panel=p;
  p=p.parentElement}
 return {ov,panel:panel||ov.firstElementChild||ov};
}
function tag(){
 const x=document.evaluate("//*[contains(normalize-space(text()),'Сума замовлення')]",document.body,null,9,null).singleNodeValue;
 if(!x)return;
 const f=findPanel(x);if(!f)return;
 const {ov,panel}=f;
 if(panel!==ov)T(ov,'egc-ov');T(panel,'egc');
 panel.querySelectorAll('*').forEach(e=>{
  const t=own(e);
  if(t==='Кошик')T(e,'egc-t');
  else if(/^(Продукти|Залиште замовлення|Доставка|Оплата|Спосіб доставки|Спосіб оплати|Контактні дані)$/i.test(t))T(e,'egc-l');
  else if(/Сума замовлення/.test(t))T(e,'egc-sum');
  else if(/^\*$/.test(t))T(e,'egc-req');
  else if(/^[\d\s.,]+\s*(грн|₴)$/.test(t))T(e,'egc-pr');
 });
 panel.querySelectorAll('button,[role=button],input[type=submit],a').forEach(b=>{
  const t=(b.textContent||b.value||'').trim();
  if(/оформ|замов|підтверд|відправ|надіслати|купити/i.test(t)&&!b.parentElement.closest('.egc-go')){T(b,'egc-go');let w=b.parentElement;for(let i=0;i<2&&w&&w!==panel;i++,w=w.parentElement)T(w,'egc-gw')}
 });
 panel.querySelectorAll('input[type=number]').forEach(i=>{const p=i.parentElement;if(p.getBoundingClientRect().width<160)T(p,'egc-qty')});
}
let q=0;const run=()=>{if(q)return;q=requestAnimationFrame(()=>{q=0;try{tag()}catch(e){}})};
new MutationObserver(run).observe(document.documentElement,{childList:true,subtree:true});
run();
})();
