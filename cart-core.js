/* EG: restyle of the native Weblium cart popup (look only; Weblium still takes the order).
   Loaded by header.js and by the embed block inside the cart popup. Safe to load twice.
   Test mode: applies only for visitors who opened any page with ?egtest (same flag as product pages),
   unless window.EG_CART_LIVE is true. Weblium class names are hashed, so we find the popup by its text
   and tag elements with our own classes. If Weblium changes markup, the cart just falls back to its own look. */
(()=>{
if(window.__egCartCore)return;window.__egCartCore=1;
const BASE=(document.currentScript&&document.currentScript.src||'https://elektrogidravlika.github.io/website/cart.js').replace(/[^/]*$/,'');
/* our product shots instead of Weblium thumbnails (name -> file) */
/* English site (/en/, Weblium language version): Weblium shows its cart in English (terms set in Weblium «Мультимовність»),
   product names are Latin (VYKHOR…); our own words come from i18n.js via EG_T */
const EN=window.EG_LANG==='en'||window.EG_LANG==='fr';const TT=k=>EN&&window.EG_T?window.EG_T(k):k;
const PIMG=[[/ВИХОР[\s-]*MINI|ВИХОР[\s-]*МІНІ|VYKHOR[\s-]*MINI/i,'p-mini.webp',TT('Компактна машинка підривна')],[/ВИХОР|VYKHOR/i,'p-vykhor.webp',TT('Машинка підривна')],[/СЕНСОР[\s-]*2|SENSOR[\s-]*2/i,'p-s2.webp',TT('Вимірювач опору мережі')],[/СЕНСОР[\s-]*1М|SENSOR[\s-]*1M/i,'p-s1m.webp',TT('Індикатор опору')],[/СЕНСОР[\s-]*1Д|SENSOR[\s-]*1D/i,'c-s1d.webp',TT('Детектор потенціалу')],[/СЕНСОР[\s-]*1В|SENSOR[\s-]*1V/i,'p-s1v.webp',TT('Вимірювач напруги')],[/КРАТОС|KRATOS/i,'p-kratos.webp',TT('Грозозахисний пристрій')],[/ЦЕРБЕР|CERBERUS/i,'p-cerber.webp',TT('Комутуючий пристрій')],[/ПЕТД|PETD/i,'p-petd.webp',TT('Котушка')],[/КАЙРОС|KAIROS/i,'p-kairos.webp',TT('Тестер плат ініціації')],[/ВСМ|VSM/i,'p-vsm.webp',TT('Комплект вибухотехніка')]];
let test=false;try{const m=location.search.match(/[?&]egtest(=0)?/);if(m)localStorage.setItem('egtest',m[1]?'':'1');test=!!localStorage.getItem('egtest')}catch(e){}
const LIVE=window.EG_CART_LIVE!==false;
if(!LIVE&&!test)return;
window.EG_PIMG=PIMG;
/* chosen options as the customer saw them on the product page. Weblium joins the values with " / ";
   СЕНСОР-1Д has two leads, so its pair is spelled out: «Вивід 1: XT60-M · Вивід 2: XT90-M» */
const optText=(name,opt,sep=' · ')=>{const v=(opt||'').split(' / ').map(x=>TT(x.trim())).filter(Boolean);
 return v.length===2&&/(СЕНСОР|SENSOR)[\s-]*1(Д|D)/i.test(name||'')?TT('Вивід 1')+': '+v[0]+sep+TT('Вивід 2')+': '+v[1]:v.join(' / ')};
window.EG_OPT=optText;
/* order confirmation page (/shop/order/<id>): our own screen */
if(/^(\/(en|fr))?\/shop\/order\//.test(location.pathname)&&!window.__egOrder){const o=document.createElement('script');o.src=BASE+'order.js?v='+((document.currentScript&&document.currentScript.src.match(/v=(\w+)/)||[])[1]||Date.now());document.head.appendChild(o)}

/* Nova Poshta branch picker for the address field (np.js, test mode inside) */
{const n=document.createElement('script');n.src=BASE+'np.js?v='+((document.currentScript&&document.currentScript.src.match(/v=(\w+)/)||[])[1]||Date.now());document.head.appendChild(n)}

/* hide the empty embed block that loaded us (only if it holds nothing visible) */


if(!document.querySelector('style[data-eg-nb]')){const n=document.createElement('style');n.dataset.egNb='1';n.textContent="@font-face{font-family:'EG NB';src:local('Arial'),local('Roboto'),local('Helvetica Neue'),local('Segoe UI'),local('DejaVu Sans');unicode-range:U+202F}";document.head.appendChild(n)}
if(!document.querySelector('link[data-eg-fonts]')){const l=document.createElement('link');l.rel='stylesheet';l.dataset.egFonts=1;
 l.href='https://fonts.googleapis.com/css2?family=Sofia+Sans+Extra+Condensed:wght@600;800;900&family=Geologica:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap';document.head.appendChild(l)}

const css=`
/* the cart locks page scroll and the scrollbar disappears: keep its place reserved so the page does not jump */
html{scrollbar-gutter:stable!important}
.egc-ov{z-index:2147483300!important;background:rgba(0,0,0,.62)!important;backdrop-filter:blur(8px)!important;-webkit-backdrop-filter:blur(8px)!important}
.egc{background:#0E0E0E!important;color:#fff!important;border-radius:28px!important;border:1px solid #262626!important;box-shadow:0 40px 120px rgba(0,0,0,.6)!important;font-family:'Geologica',system-ui,sans-serif!important;overflow:hidden}
.egc *{font-family:'Geologica',system-ui,sans-serif!important;color:inherit;border-color:#262626!important;background-color:transparent!important;box-shadow:none!important}
.egc hr{border-color:#262626!important}
.egc .egc-t{font-family:'Sofia Sans Extra Condensed','Arial Narrow',sans-serif!important;font-weight:800!important;font-size:46px!important;line-height:.95!important;text-transform:uppercase!important;letter-spacing:0!important;color:#fff!important}
.egc .egc-l{font-family:'EG NB','JetBrains Mono',monospace!important;font-weight:400!important;font-size:12px!important;text-transform:lowercase!important;letter-spacing:0!important;color:#9E9E9A!important}
.egc .egc-sum,.egc .egc-sum *{white-space:nowrap!important;font-family:'Geologica',system-ui,sans-serif!important;font-weight:500!important;font-size:22px!important;font-variant-numeric:tabular-nums;color:#fff!important}
.egc .egc-pr{font-weight:500!important;font-variant-numeric:tabular-nums;color:#fff!important}
.egc .egc-nm{font-weight:500!important;font-size:16px!important;color:#fff!important}
.egc label,.egc .egc-fl{color:#9E9E9A!important;font-size:14px!important;font-weight:400!important}
.egc label *{color:inherit}
.egc .egc-call button.egc-sb,.egc .egc-inv button.egc-sb{display:flex;align-items:center;gap:10px;text-align:left;line-height:1.25;padding:8px 14px}
/* [hidden] must win over .egc * rules */
.egc .egc-call .egc-need[hidden]{display:none!important}
.egc .egc-call .egc-need{color:#FF4D5E!important}
.egc .egc-call.egc-miss button.egc-sb{border-color:#F3001B!important}
.egc .egc-call.egc-miss button.egc-sb i{border-color:#F3001B!important}
@media(max-width:600px){.egc .egc-call .egc-seg{flex-direction:column}.egc .egc-call button.egc-sb{flex:none!important}}
.egc .egc-inv[hidden]{display:none!important}
.egc .egc-call button.egc-sb i,.egc .egc-inv button.egc-sb i{flex:none;width:20px;height:20px;border-radius:6px;border:1px solid #4A4A4A!important;display:flex;align-items:center;justify-content:center;transition:background-color .2s,border-color .2s}
.egc .egc-call button.egc-sb[aria-pressed=true] i,.egc .egc-inv button.egc-sb[aria-pressed=true] i{background-color:#F3001B!important;border-color:#F3001B!important}
.egc .egc-call button.egc-sb[aria-pressed=true] i::after,.egc .egc-inv button.egc-sb[aria-pressed=true] i::after{content:"";width:5px;height:10px;border:solid #fff;border-width:0 2px 2px 0;transform:translateY(-1px) rotate(45deg)}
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
/* Weblium select fields (e.g. «Покупець») shown as our pill switch; the native dropdown stays in the DOM, hidden */
.egc .egc-seg{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}
.egc .egc-seg button.egc-sb{flex:1 1 0;min-height:52px;padding:0 16px;border-radius:14px!important;background-color:#1A1A1A!important;border:1px solid #2A2A2A!important;color:#9E9E9A!important;font-size:15px!important;font-weight:500!important;cursor:pointer}
.egc .egc-seg button.egc-sb:hover{color:#fff!important;border-color:#3A3A3A!important}
.egc .egc-seg button.egc-sb[aria-pressed=true]{color:#fff!important;border-color:#F3001B!important;background-color:rgba(243,0,27,.12)!important;box-shadow:0 0 0 4px rgba(243,0,27,.10)!important}
.egc .egc-hint{font-size:12.5px!important;line-height:1.4!important;color:#62625E!important;margin-top:8px}
.egc .egc-hid{position:absolute!important;opacity:0!important;pointer-events:none!important;height:0!important;overflow:hidden!important}
/* ---- motion & decor ---- */
.egc-ov{animation:egcFade .35s ease-out both}
.egc{animation:egcIn .55s cubic-bezier(.16,1,.3,1) both;isolation:isolate}
.egc::before{content:"";position:absolute;z-index:-1;pointer-events:none;right:-20%;top:-35%;width:70%;height:70%;border-radius:50%;background:radial-gradient(closest-side,rgba(243,0,27,.22),rgba(243,0,27,0));filter:blur(10px);animation:egcGlow 7s ease-in-out infinite alternate}
.egc::after{content:"";position:absolute;left:0;top:0;height:2px;width:100%;pointer-events:none;background:linear-gradient(90deg,transparent,#F3001B 30%,#ff5a66 50%,#F3001B 70%,transparent);transform-origin:left;animation:egcLine 1.1s .15s cubic-bezier(.77,0,.18,1) both}
.egc .egc-in{animation:egcUp .6s cubic-bezier(.16,1,.3,1) both;animation-delay:calc(.12s + var(--d,0)*.05s)}
.egc .egc-t{background:linear-gradient(90deg,#fff 0%,#fff 40%,#ff3b47 50%,#fff 60%,#fff 100%)!important;background-size:250% 100%!important;-webkit-background-clip:text!important;background-clip:text!important;-webkit-text-fill-color:transparent;animation:egcSheen 1.6s .3s ease-out both}
.egc .egc-prow{transition:background-color .25s}
.egc .egc-prow{border-radius:16px!important}
.egc .egc-prow:hover{background-color:rgba(255,255,255,.03)!important}
.egc .egc-prow img{transition:transform .4s cubic-bezier(.16,1,.3,1)}
.egc .egc-prow:hover img{transform:scale(.94)}
.egc .egc-del:hover{color:#F3001B!important;transform:rotate(-8deg) scale(1.1)}
.egc input:focus,.egc textarea:focus{box-shadow:0 0 0 4px rgba(243,0,27,.14)!important;background:#1D1D1D!important}
.egc .egc-sum.egc-pulse{animation:egcPulse .6s ease-out}
.egc .egc-go{position:relative;overflow:hidden;box-shadow:0 10px 30px rgba(243,0,27,.28)!important}
.egc .egc-go::after{content:"";position:absolute;top:0;bottom:0;left:-40%;width:30%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.35),transparent);transform:skewX(-20deg);animation:egcShine 3.2s 1s ease-in-out infinite;pointer-events:none}
.egc .egc-go:hover{box-shadow:0 14px 40px rgba(243,0,27,.45)!important}
.egc .egc-go:active{transform:scale(.97)}
@keyframes egcFade{from{opacity:0}}
@keyframes egcIn{from{opacity:0;transform:translateY(28px) scale(.97)}}
@keyframes egcUp{from{opacity:0;transform:translateY(14px)}}
@keyframes egcLine{from{transform:scaleX(0)}}
@keyframes egcGlow{to{transform:translate(-30%,25%) scale(1.15)}}
@keyframes egcSheen{from{background-position:100% 0}to{background-position:0 0}}
@keyframes egcPulse{30%{color:#F3001B!important;transform:scale(1.04)}}
@keyframes egcShine{0%{left:-40%}35%,100%{left:130%}}
@media (prefers-reduced-motion:reduce){.egc,.egc *,.egc-ov,.egc::before,.egc::after,.egc *::after{animation:none!important}}
.egc .egc-hold{visibility:hidden!important}
/* while rows load: the skeleton may be an inline SVG or pseudo-element shapes, which the box rules above cannot see */
/* Weblium's loading skeleton is an inline SVG made of <rect> bars: never show it (real icons here are paths only) */
.egc svg:has(rect),.egc svg:has(rect) *{display:none!important}
.egc.egc-wait svg{visibility:hidden!important}
.egc.egc-wait .egc-x svg{visibility:visible!important}
.egc.egc-wait *:not(.egc-x):not(.egc-trust span)::before,.egc.egc-wait *:not(.egc-x)::after{background:transparent!important;box-shadow:none!important}
.egc-sk,.egc-sk::before,.egc-sk::after{background:#1A1A1A!important;background-image:none!important;border-color:transparent!important;box-shadow:none!important;animation:egcSk 1.3s ease-in-out infinite alternate!important}
/* Weblium loading skeleton blocks: dark, quiet pulse instead of bright grey bars */
.egc .egc-sk,.egc .egc-sk::before,.egc .egc-sk::after{background:#1A1A1A!important;background-image:none!important;border-color:transparent!important;box-shadow:none!important;border-radius:10px;animation:egcSk 1.3s ease-in-out infinite alternate!important}
@keyframes egcSk{from{opacity:.35}to{opacity:.85}}
/* close button: our own white X in a glass circle (their icon hidden) */
.egc-x{width:44px!important;height:44px!important;border-radius:50%!important;background:rgba(255,255,255,.08)!important;border:1px solid rgba(255,255,255,.16)!important;cursor:pointer!important;color:transparent!important;opacity:1!important;transition:background-color .3s,border-color .3s,transform .5s cubic-bezier(.16,1,.3,1),box-shadow .3s!important;display:block!important;box-sizing:border-box!important;font-size:0!important}
.egc-x>*{opacity:0!important}
.egc-x::before,.egc-x::after{content:""!important;position:absolute!important;left:50%!important;top:50%!important;width:16px!important;height:2px!important;margin:-1px 0 0 -8px!important;border-radius:2px!important;background:#fff!important;display:block!important;opacity:1!important;transition:width .3s,margin .3s!important}
.egc-x::before{transform:rotate(45deg)!important}.egc-x::after{transform:rotate(-45deg)!important}
.egc-x:hover{background:#F3001B!important;border-color:#F3001B!important;transform:rotate(90deg) scale(1.06)!important;box-shadow:0 0 0 6px rgba(243,0,27,.18),0 8px 24px rgba(243,0,27,.4)!important}
.egc-x:active{transform:rotate(90deg) scale(.92)!important}
.egc-x.egc-xin{animation:egcX .6s .35s cubic-bezier(.16,1,.3,1) both}
@keyframes egcX{from{opacity:0;transform:rotate(-90deg) scale(.6)}}
/* product row: big dark tile, name in display font, article code in mono */
.egc .egc-prow{padding:10px 0!important;gap:16px}
.egc .egc-prow .egc-th{width:76px!important;height:76px!important;min-width:76px;background-size:cover!important;background-position:center!important;border-radius:16px!important;border:1px solid #2A2A2A!important;box-sizing:border-box}
.egc .egc-pv{width:136px!important;height:136px!important;min-width:136px!important;flex:none!important;border-radius:22px!important;overflow:hidden!important;background:linear-gradient(#080808 0%,#0B0B0B 55%,#151515 100%)!important;border:1px solid #2A2A2A!important;box-sizing:border-box!important;margin-right:24px!important;align-self:center!important;position:relative!important}
.egc .egc-pimg{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;max-width:none!important;object-fit:cover!important;object-position:50% 51%!important;border-radius:0!important;border:0!important;transform:none;transition:transform .5s cubic-bezier(.16,1,.3,1)!important}
.egc .egc-pv:hover .egc-pimg,.egc .egc-pv:has(+ .egc-prow:hover) .egc-pimg{transform:scale(1.06)}
@media(max-width:600px){.egc .egc-pv{width:88px!important;height:88px!important;min-width:88px!important;margin-right:14px!important}.egc .egc-nm::before{font-size:30px!important}}
.egc .egc-pr[data-egu]:not([data-egu=""])::after{content:attr(data-egu);display:block;margin-top:4px;font:400 11px/1.2 'EG NB','JetBrains Mono',monospace!important;color:#7A7A76;text-align:right;white-space:nowrap}
.egc .egc-trust{display:flex!important;flex-wrap:wrap;justify-content:flex-end;align-items:center!important;height:auto!important;gap:8px;width:100%!important;flex:0 0 100%!important;box-sizing:border-box;margin:14px 0 22px!important}
.egc .egc-trust span{display:inline-flex;height:auto!important;flex:none!important;align-items:center;gap:7px;padding:7px 12px;border:1px solid #2A2A2A!important;border-radius:999px;font:400 11px/1 'EG NB','JetBrains Mono',monospace!important;color:#B4B4B0!important;background:rgba(255,255,255,.02)!important}
.egc .egc-trust span::before{content:"";width:6px;height:6px;border-radius:50%;background:#F3001B;box-shadow:0 0 8px rgba(243,0,27,.7)}
.egc .egc-prow img{width:76px!important;height:76px!important;min-width:76px;object-fit:cover!important;border-radius:16px!important;background:#1C1C1C!important;border:1px solid #2A2A2A!important;box-sizing:border-box}
.egc .egc-nm{font-size:0!important;line-height:0!important;color:transparent!important}
.egc .egc-nm[data-egl]::before{font-size:28px!important;line-height:1!important}
.egc .egc-nm::before{white-space:normal!important;overflow-wrap:anywhere;content:attr(data-egn);display:block;font:800 40px/0.95 'Sofia Sans Extra Condensed','Arial Narrow',sans-serif!important;text-transform:uppercase;color:#fff}
.egc .egc-opt{display:none!important}
.egc .egc-nm[data-ego]:not([data-ego=""])::after{color:#C9C9C4}
.egc .egc-nm::after{content:attr(data-egk) attr(data-ego) attr(data-egc);white-space:pre-wrap!important;white-space:pre;display:block;margin-top:10px;font:400 12px/1.6 'EG NB','JetBrains Mono',monospace!important;color:#7A7A76}
/* quantity: − 1 + pill, native arrows hidden (still used under the hood) */
.egc .egc-qty{height:44px!important;width:auto!important;min-width:0!important;max-width:none!important;padding:0!important;gap:0!important;cursor:default;user-select:none}
.egc .egc-qty *:not(input):not(:has(input)){display:none!important}
.egc .egc-qty input[type=number]{width:40px!important;font:500 16px/44px 'Geologica',sans-serif!important;text-align:center!important;-webkit-appearance:none}
.egc .egc-qty input::-webkit-inner-spin-button,.egc .egc-qty input::-webkit-outer-spin-button{-webkit-appearance:none;margin:0}
.egc .egc-qty::before,.egc .egc-qty::after{content:"−";display:flex;align-items:center;justify-content:center;width:40px;height:42px;font:300 22px/1 'Geologica',sans-serif;color:#9E9E9A;cursor:pointer;border-radius:999px;transition:color .2s,background-color .2s}
.egc .egc-qty::after{content:"+";order:9}
.egc .egc-qty:hover::before,.egc .egc-qty:hover::after{color:#fff}
.egc .egc-qty.egc-hl::before{background:rgba(255,255,255,.08);color:#fff}
.egc .egc-qty.egc-hr::after{background:rgba(243,0,27,.9);color:#fff}
.egc .egc-qty input.egc-bump{animation:egcBump .35s ease-out}
@keyframes egcBump{40%{transform:translateY(-3px) scale(1.15);color:#F3001B}}
/* close button keeps its circle */
.egc-x{min-width:44px!important;min-height:44px!important;max-width:44px!important;max-height:44px!important;flex:none!important;padding:0!important}
/* floating cart button */
.egc-fab{background:rgba(14,14,14,.78)!important;backdrop-filter:blur(12px)!important;-webkit-backdrop-filter:blur(12px)!important;border:1px solid rgba(255,255,255,.16)!important;border-radius:50%!important;box-shadow:0 12px 32px rgba(0,0,0,.45)!important;transition:transform .35s cubic-bezier(.16,1,.3,1),border-color .3s,box-shadow .3s!important;overflow:visible!important}
.egc-fab svg{opacity:0!important}
.egc-fab *:not(.egc-badge){background-color:transparent!important}
.egc-fab::before{content:""!important;position:absolute!important;left:50%!important;top:50%!important;width:30px!important;height:30px!important;margin:-15px 0 0 -15px!important;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23fff' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8z'/%3E%3Cpath d='M9 8V6.5a3 3 0 0 1 6 0V8'/%3E%3Cpath d='M9.5 12.5h5' stroke='%23F3001B'/%3E%3C/svg%3E") center/contain no-repeat!important;pointer-events:none;display:block!important;transition:transform .35s cubic-bezier(.16,1,.3,1)}
.egc-fab{z-index:2147483100!important}
.egc-fab:hover{transform:translateY(-3px) scale(1.06)!important;border-color:#F3001B!important;box-shadow:0 0 0 6px rgba(243,0,27,.15),0 16px 40px rgba(243,0,27,.35)!important}
.egc-fab:hover::before{transform:rotate(-8deg)}
.egc-fab .egc-badge{background:#F3001B!important;color:#fff!important;font:600 11px/1 'Geologica',sans-serif!important;border:2px solid #0E0E0E!important;box-shadow:0 0 12px rgba(243,0,27,.6)!important;z-index:2}
.egc-fab.egc-bump{animation:egcFab .6s cubic-bezier(.16,1,.3,1)}
@keyframes egcFab{30%{transform:scale(1.18) rotate(-6deg)}60%{transform:scale(.96)}}
/* phones: cart button bottom-right above the bottom bars, not over the content */
@media(max-width:900px){.egc-fab{position:fixed!important;top:auto!important;left:auto!important;right:14px!important;bottom:calc(96px + env(safe-area-inset-bottom))!important;width:52px!important;height:52px!important;min-width:0!important;min-height:0!important;margin:0!important;z-index:2147482400!important}}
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
/* skeleton = empty leaf box that looks like a loading placeholder (class name, animation or gradient fill) */
function skel(panel){panel.querySelectorAll('*').forEach(e=>{if(e.children.length||e.classList.contains('egc-sk')||/^(IMG|SVG|PATH|INPUT|BUTTON|HR|TEXTAREA|SELECT|BR)$/i.test(e.tagName)||(e.textContent||'').trim()||e.closest('.egc-x,.egc-seg,.egc-trust'))return;
 const r=e.getBoundingClientRect();if(r.width<8||r.height<4||r.width>panel.getBoundingClientRect().width*.9&&r.height>200)return;
 const cs=getComputedStyle(e);const cl=typeof e.className==='string'?e.className:'';
 if(/skelet|placeholder|shimmer|loading|stub/i.test(cl)||(cs.animationName!=='none'&&!/^egc/.test(cs.animationName))||/gradient/.test(cs.backgroundImage))e.classList.add('egc-sk')})}
/* skeleton blocks can live outside the cart panel (Weblium overlay): scan the whole overlay for empty light boxes while rows load */
function skel2(){const ov=document.querySelector('.egc-ov')||(document.querySelector('.egc')||{}).parentElement;if(!ov)return;const pn=document.querySelector('.egc');if(pn&&pn.querySelector('input[type=number]'))return;
 const pw=pn?pn.getBoundingClientRect().width:innerWidth;
 ov.querySelectorAll('*').forEach(e=>{if(e.children.length||e.classList.contains('egc-sk')||/^(IMG|SVG|PATH|INPUT|BUTTON|HR|TEXTAREA|SELECT|BR|SCRIPT|STYLE)$/i.test(e.tagName)||(e.textContent||'').trim()||e.closest('.egc-x,.egc-seg,.egc-trust,.egc-go,.egc-fab,form'))return;
  const r=e.getBoundingClientRect();if(r.width<8||r.height<4||r.width>pw*.95)return;const cs=getComputedStyle(e);if(cs.display==='none'||cs.visibility==='hidden')return;
  const m=cs.backgroundColor.match(/[\d.]+/g)||[];const lum=m.length>=3?(+m[0]+ +m[1]+ +m[2])/3:0,al=m.length>3?+m[3]:1;
  if((al>.3&&lum>150)||/gradient/.test(cs.backgroundImage))e.classList.add('egc-sk')})}
function tag(){
 const x=document.evaluate("//*[contains(normalize-space(text()),'Сума замовлення') or contains(normalize-space(text()),'Order total') or contains(normalize-space(text()),'Total de la commande')]",document.body,null,9,null).singleNodeValue;
 if(!x)return;
 const f=findPanel(x);if(!f)return;
 const {ov,panel}=f;
 if(panel!==ov)T(ov,'egc-ov');T(panel,'egc');
 panel.querySelectorAll('*').forEach(e=>{
  const t=own(e);
  if(t==='Кошик'||/^(shopping )?cart$|^(votre )?panier$/i.test(t))T(e,'egc-t');
  else if(/^(Продукти|Залиште замовлення|Доставка|Оплата|Спосіб доставки|Спосіб оплати|Контактні дані|Products|Place your order|Delivery|Payment|Delivery method|Payment method|Contact details|Place an order|Produits|Passez votre commande|Passer la commande|Passer une commande|Passez une commande|Livraison|Paiement|Mode de livraison|Mode de paiement|Coordonnées)$/i.test(t)&&!e.closest('.w-form__label')){T(e,'egc-l')}
  else if(/Сума замовлення|Order total|Total de la commande/i.test(t))T(e,'egc-sum');
  else if(/^\*$/.test(t))T(e,'egc-req');
  else if(/^[\d\s.,]+\s*(грн|₴|UAH)$/.test(t))T(e,'egc-pr');
 });
 panel.querySelectorAll('button,[role=button],input[type=submit],a').forEach(b=>{
  const t=(b.textContent||b.value||'').trim();
  if(!b.closest('.egc-call,.egc-inv')&&/оформ|замов|підтверд|відправ|надіслати|купити|order|checkout|confirm|send|submit|buy/i.test(t)&&!b.parentElement.closest('.egc-go')){T(b,'egc-go');let w=b.parentElement;for(let i=0;i<2&&w&&w!==panel;i++,w=w.parentElement)T(w,'egc-gw')}
 });
 callBox(panel);
 mailNote(panel);
 if(getComputedStyle(panel).position==='static')panel.style.position='relative';
 if(!ov.querySelector('.egc-x')){const pr=panel.getBoundingClientRect();let best=null,bd=1e9;
  ov.querySelectorAll('button,[role=button],a,div,span,i,svg').forEach(e=>{if(e.closest('.egc-go,.egc-prow,form'))return;const r=e.getBoundingClientRect();if(!r.width||r.width>70||r.height>70)return;
   const dx=pr.right-(r.left+r.width/2),dy=(r.top+r.height/2)-pr.top;if(dx<0||dx>110||dy<-60||dy>110)return;
   if(getComputedStyle(e).cursor!=='pointer'&&!e.matches('button,[role=button]'))return;const d=dx+dy;if(d<bd-4||(Math.abs(d-bd)<=4&&best&&e.contains(best))){bd=d;best=e}});
  if(best){if(best.tagName==='svg'||best.tagName==='SVG'){best=best.parentElement}if(getComputedStyle(best).position==='static')best.style.position='relative';T(best,'egc-x');T(best,'egc-xin')}}
 const pw=panel.getBoundingClientRect().width;
 panel.querySelectorAll('input[type=number]').forEach(inp=>{let r=inp.parentElement;for(let i=0;i<7&&r&&r!==panel;i++,r=r.parentElement){if(r.querySelectorAll('input[type=number]').length>1)break;if(/(грн|₴|UAH)/.test(r.textContent)&&(r.querySelector('a[href*="/shop/"]')||(r.getBoundingClientRect().width>pw*.6&&(EN?/[A-Z]/:/[А-ЯІЇЄ]/).test(r.textContent.replace(/грн|UAH/g,''))))){T(r,'egc-prow');break}}});
 /* a row holds exactly one quantity input: a wrapper around several rows (tagged while a row was still loading) is not a row, and a name link is never a caption */
 panel.querySelectorAll('.egc-prow').forEach(r=>{if(r.querySelectorAll('input[type=number]').length>1)r.classList.remove('egc-prow')});
 panel.querySelectorAll('.egc-opt').forEach(e=>{if(e.matches('a[href*="/shop/"]')||e.querySelector('a[href*="/shop/"]'))e.classList.remove('egc-opt')});
 /* Weblium keeps the thumbnail next to the row, not inside it: find it in the nearest ancestor that holds one picture */
 panel.querySelectorAll('.egc-prow').forEach(r=>{if(r.querySelector('img'))return;if(r.__img&&r.__img.isConnected){const im=r.__img;T(im,'egc-pimg');if(im.parentElement&&im.parentElement!==r.parentElement)T(im.parentElement,'egc-pv');return}let a=r.parentElement;for(let k=0;k<3&&a&&a!==panel;k++,a=a.parentElement){const ims=a.querySelectorAll('img');if(ims.length===1){r.__img=ims[0];T(ims[0],'egc-pimg');if(ims[0].parentElement!==a)T(ims[0].parentElement,'egc-pv');break}if(ims.length>1)break}});
 panel.querySelectorAll('.egc-prow').forEach(r=>{if(r.querySelector('img')||r.__img)return;const th=[...r.querySelectorAll('*')].find(e=>{const b=getComputedStyle(e).backgroundImage;const q=e.getBoundingClientRect();return b&&b.startsWith('url')&&q.width>=24&&q.width<=140});if(th)T(th,'egc-th')});
 panel.querySelectorAll('.egc-prow button,.egc-prow [role=button]').forEach(b=>{if(!b.classList.contains('egc-go')&&!b.closest('.egc-qty'))T(b,'egc-del')});
 if(!panel.__egIn){panel.__egIn=1;let d=0;const seen=new Set();
  panel.querySelectorAll('.egc-t,.egc-l,.egc-prow,.egc-sum,input:not([type=number]),textarea,.egc-go').forEach(e=>{let el=e.matches('input,textarea')?e.parentElement:e;if(seen.has(el))return;seen.add(el);el.style.setProperty('--d',d++);T(el,'egc-in')})}
 {const sm=panel.querySelector('.egc-sum');if(sm&&!panel.querySelector('.egc-trust')){const t=document.createElement('div');t.className='egc-trust';t.innerHTML=EN?TT('<span>гарантія 36 місяців</span><span>доставка по Україні</span><span>менеджер підтвердить замовлення</span>'):'<span>гарантія 36 місяців</span><span>доставка по Україні</span><span>менеджер підтвердить замовлення</span>';const lb=[...panel.querySelectorAll('.egc-l')].find(e=>/залиш|оформ|контакт|contact|place (an|your) order|coordonn|pass(er|ez) (la|votre|une) commande/i.test(e.textContent));if(lb)lb.before(t);else{let a=sm;while(a.parentElement&&a.parentElement!==panel&&a.parentElement.children.length===1)a=a.parentElement;a.after(t)}}}
 segs(panel);
 invBox(panel);
 const sum=panel.querySelector('.egc-sum');if(sum){const v=sum.textContent;if(sum.__v&&sum.__v!==v){sum.classList.remove('egc-pulse');void sum.offsetWidth;sum.classList.add('egc-pulse')}sum.__v=v}
 panel.querySelectorAll('input[type=number]').forEach(i=>{let p=i.parentElement;
  /* wrapper = smallest ancestor that also holds the arrows */
  for(let k=0;k<3&&p&&p!==panel;k++){if(p.querySelectorAll('*').length>1&&p.getBoundingClientRect().width<170)break;p=p.parentElement}
  if(!p||p===panel)return;T(p,'egc-qty');
  if(p.__egq)return;p.__egq=1;
  const step=d=>{const arr=[...p.querySelectorAll('*')].filter(x=>x!==i&&!x.contains(i)&&(x.matches('button,[role=button],svg')||getComputedStyle(x).cursor==='pointer'));
   arr.sort((a,b)=>a.getBoundingClientRect().top-b.getBoundingClientRect().top);
   const top=arr.find(x=>!arr.some(y=>y!==x&&y.contains(x))),bottomList=arr.filter(x=>!arr.some(y=>y!==x&&y.contains(x)));
   const up=bottomList[0],down=bottomList[bottomList.length-1];
   const cur=parseInt(i.value)||1,nv=Math.max(1,cur+d);if(nv===cur)return;
   if(up&&down&&up!==down){(d>0?up:down).dispatchEvent(new MouseEvent('mousedown',{bubbles:true}));(d>0?up:down).click();(d>0?up:down).dispatchEvent(new MouseEvent('mouseup',{bubbles:true}))}
   setTimeout(()=>{if((parseInt(i.value)||1)===cur){const set=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set;set.call(i,String(nv));i.dispatchEvent(new Event('input',{bubbles:true}));i.dispatchEvent(new Event('change',{bubbles:true}));i.dispatchEvent(new Event('blur',{bubbles:true}))}
    i.classList.remove('egc-bump');void i.offsetWidth;i.classList.add('egc-bump')},60)};
  p.addEventListener('click',e=>{if(!e.isTrusted||e.target===i)return;const r=p.getBoundingClientRect();if(e.clientX<r.left+40){e.preventDefault();e.stopPropagation();step(-1)}else if(e.clientX>r.right-40){e.preventDefault();e.stopPropagation();step(1)}},true);
  p.addEventListener('mousemove',e=>{const r=p.getBoundingClientRect();p.classList.toggle('egc-hl',e.clientX<r.left+40);p.classList.toggle('egc-hr',e.clientX>r.right-40)});
  p.addEventListener('mouseleave',()=>p.classList.remove('egc-hl','egc-hr'))});
 panel.querySelectorAll('.egc-prow').forEach(r=>{let best=null;const cand=[];r.querySelectorAll('*').forEach(e=>{const t=own(e);if(!t||!(EN?/[A-Za-z]{2}/:/[А-ЯІЇЄҐа-яіїєґ]/).test(t)||e.closest('.egc-qty')||e.classList.contains('egc-pr')||/^[\d\s.,]+\s*(грн|₴)?$/.test(t))return;cand.push(e);if(!best||t.length>own(best).length)best=e});
  /* the product name is the link to its page; other texts in the row (e.g. chosen options) go under it as a caption */
  {const ln=[...r.querySelectorAll('a[href*="/shop/"]')].find(a=>own(a));if(ln)best=ln}
  if(best){const oe=r.querySelector('[data-sub-item="options"]');if(oe&&!cand.includes(oe)&&own(oe))cand.push(oe); /* «XT60-M / XT90-M» has no Cyrillic, so the scan above misses it */
   const op=cand.filter(e=>e!==best&&!e.contains(best)&&!best.contains(e)).map(e=>{T(e,'egc-opt');return e===oe?optText(own(best),own(e),'\n'):own(e)}).join(' · ');const v=op?op+'\n':'';if(best.dataset.ego!==v)best.dataset.ego=v}
  if(best){const t=own(best);if(best.__t!==t||best.dataset.egn==null){best.__t=t;const m=t.match(/^(.*?)\s*\(([^)]+)\)\s*$/);const nm=(m?m[1]:t).replace(/[«»"]/g,'').trim();best.dataset.egn=nm;if(nm.length>14)best.dataset.egl='1';else delete best.dataset.egl;best.dataset.egc=m?TT('арт.')+' '+m[2]:'';const h0=PIMG.find(x=>x[0].test(nm));best.dataset.egk=h0&&h0[2]?h0[2].toLowerCase()+'\n':'';}T(best,'egc-nm');
   {const pr=r.querySelector('.egc-pr'),qi=r.querySelector('input[type=number]');if(pr&&qi){const n=parseInt(qi.value)||1,tot=parseInt(own(pr).replace(/\D/g,''))||0;const u=n>1&&tot?Math.round(tot/n).toLocaleString('uk-UA').replace(/\u00a0/g,' ')+(EN?' UAH × ':' грн × ')+n:'';if(pr.dataset.egu!==u)pr.dataset.egu=u}}
   const hit=PIMG.find(x=>x[0].test(best.dataset.egn||''));const im=r.querySelector('img')||r.__img,th=r.querySelector('.egc-th');if(hit&&im&&!im.src.endsWith(hit[1])){im.removeAttribute('srcset');im.removeAttribute('sizes');im.src=BASE+hit[1];im.classList.add('egc-mine')}if(hit&&th&&!th.style.backgroundImage.includes(hit[1]))th.style.setProperty('background-image','url('+BASE+hit[1]+')','important')}});
}
/* «Відправлення»: ship right away or contact me first. Weblium does not send our own fields, so the choice is kept in
   localStorage (egCall) and order.js adds it to the Telegram message from the confirmation page. Same look as the other
   switches: a field at the end of the form with two buttons with a visible tick box each (no inputs, Weblium's data stays untouched). */
const callSave=on=>{try{localStorage.setItem('egCall',JSON.stringify({v:on?1:0,t:Date.now()}))}catch(e){}};
/* Daniel: every new page starts with nothing ticked. The customer's own click is kept in memory only (never in
   sessionStorage like the other fields), so it just survives Weblium redrawing the form. */
let callPick=null;
/* Confirmation e-mail (Weblium «Листи клієнтам»). Weblium does not send our own «Відправлення» plates, so the choice is
   written into a real Weblium cart field labelled «Дзвінок» (hidden from the customer); Weblium then prints it in the
   letter and in the company mail. No such field = nothing happens. The text is Ukrainian, as the letter is.
   Also a note under the e-mail field. Both read the DOM only, so they are safe to run again and again. */
const NOTE=/^\s*(Дзвінок|Call|Appel)\s*\*?\s*$/i,NOTE_INV=/^\s*(Видаткова накладна|Invoice|Facture)\s*\*?\s*$/i;
const noteKind=f=>{const l=f.querySelector('.w-form__label,label'),t=l?l.textContent:'';return NOTE.test(t)?'call':NOTE_INV.test(t)?'inv':''};
const isNote=f=>!!noteKind(f);
function mailNote(panel){
 panel.querySelectorAll('.w-form__field').forEach(f=>{
  const kind=!f.classList.contains('egc-call')&&!f.classList.contains('egc-inv')&&noteKind(f);if(!kind)return;
  const inp=f.querySelector('input,textarea');if(!inp)return;
  if(!f.classList.contains('egc-hid')){f.classList.add('egc-hid');inp.tabIndex=-1}
  const on=panel.querySelector('.egc-call [aria-pressed="true"]');
  const v=kind==='inv'?(panel.querySelector('.egc-inv:not([hidden]) [aria-pressed="true"]')?'Потрібна':''):!on?'':on.dataset.call==='1'?"Менеджер зв'яжеться з вами":'Не телефонуємо, одразу готуємо замовлення';
  if(inp.value===v)return;
  const proto=inp.tagName==='TEXTAREA'?HTMLTextAreaElement.prototype:HTMLInputElement.prototype;
  Object.getOwnPropertyDescriptor(proto,'value').set.call(inp,v);
  inp.dispatchEvent(new Event('input',{bubbles:true}));inp.dispatchEvent(new Event('change',{bubbles:true}))});
 const em=panel.querySelector('input[type="email"]'),mf=em&&em.closest('.w-form__field');
 if(mf&&!mf.querySelector('.egc-mailh')){const h=document.createElement('div');h.className='egc-hint egc-mailh';h.textContent=TT('На цю адресу надійде підтвердження замовлення');mf.appendChild(h)}
}
function callBox(panel){
 if(panel.querySelector('.egc-call'))return;
 const inp=panel.querySelector('form input:not([type=number])');if(!inp)return;
 const last=[...inp.closest('form').querySelectorAll('.w-form__field')].filter(x=>!isNote(x)).pop();if(!last)return;
 const lab=last.querySelector('.w-form__label');
 const f=document.createElement('div');f.className=last.className+' egc-call';
 f.innerHTML='<div></div><div class="egc-seg" role="group"><button type="button" class="egc-sb" data-call="0"></button><button type="button" class="egc-sb" data-call="1"></button></div><div class="egc-hint egc-need" role="alert" hidden></div>';
 f.firstChild.className=lab?lab.className:'';f.firstChild.textContent=TT('Відправлення');
 {const st=document.createElement('span');st.className='egc-req';st.textContent=' *';f.firstChild.appendChild(st)}
 f.lastChild.textContent=TT('Оберіть один із варіантів, щоб оформити замовлення');
 const bs=f.querySelectorAll('button');[TT('Можна відправляти одразу'),TT("Зв'яжіться зі мною")].forEach((t,i)=>{bs[i].innerHTML='<i></i><span></span>';bs[i].lastChild.textContent=t});
 const set=v=>{bs.forEach(b=>b.setAttribute('aria-pressed',v!==null&&(b.dataset.call==='1')===v));if(v!==null){f.classList.remove('egc-miss');f.lastChild.hidden=true;callSave(v)}};
 set(callPick);last.after(f);
 f.addEventListener('click',e=>{const b=e.target.closest('.egc-sb');if(!b)return;e.preventDefault();e.stopPropagation();callPick=b.dataset.call==='1';set(callPick);mailNote(panel)});
}
/* one of the two must be picked before ordering. Capture on window runs before Weblium's own handlers.
   Fail open: if our field is not there or not visible, the order goes through as usual. */
const callGate=e=>{const go=e.target&&e.target.closest&&e.target.closest('.egc-go');if(!go)return;const pn=go.closest('.egc');const f=pn&&pn.querySelector('.egc-call');if(!f||!f.getClientRects().length)return;
 const on=f.querySelector('[aria-pressed="true"]');if(on){callSave(on.dataset.call==='1');mailNote(pn);return}
 e.preventDefault();e.stopImmediatePropagation();f.classList.add('egc-miss');f.querySelector('.egc-need').hidden=false;f.scrollIntoView({block:'center',behavior:'smooth'})};
addEventListener('click',callGate,true);
/* «Потрібна видаткова накладна»: only when the buyer switch is on a private person (any option but «Організація»).
   Same road as «Відправлення»: localStorage (egInv), then order.js adds it to the order. Optional, never ticked by itself. */
const ORG=/організац|organi[sz]ation|company|entreprise|société/i;
const invSave=on=>{try{localStorage.setItem('egInv',JSON.stringify({v:on?1:0,t:Date.now()}))}catch(e){}};
let invPick=false;
function invBox(panel){
 const sg=[...panel.querySelectorAll('[data-element="select"] .egc-seg')].find(s=>[...s.children].some(b=>ORG.test(b.textContent)));
 let f=panel.querySelector('.egc-inv');
 if(!f){if(!sg)return;const fld=sg.closest('[data-element="select"]');
  f=document.createElement('div');f.className=fld.className+' egc-inv';f.hidden=true;
  f.innerHTML='<div class="egc-seg" role="group"><button type="button" class="egc-sb"><i></i><span></span></button></div>';
  const b=f.querySelector('button');b.querySelector('span').textContent=TT('Потрібна видаткова накладна');b.setAttribute('aria-pressed',invPick);
  b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();invPick=!invPick;b.setAttribute('aria-pressed',invPick);invSave(invPick);mailNote(panel)});
  fld.after(f)}
 const on=sg&&sg.querySelector('[aria-pressed="true"]');const hide=!on||ORG.test(on.textContent);
 if(f.hidden!==hide){f.hidden=hide;mailNote(panel)}}
/* what is on screen at the moment of ordering wins over anything saved earlier */
addEventListener('click',e=>{const go=e.target&&e.target.closest&&e.target.closest('.egc-go');if(!go)return;const pn=go.closest('.egc');invSave(!!(pn&&pn.querySelector('.egc-inv:not([hidden]) [aria-pressed="true"]')));if(pn)mailNote(pn)},true);
function segs(panel){
 panel.querySelectorAll('[data-element="select"]').forEach(f=>{
  const inp=f.querySelector('.js-product-option-input'),dd=f.querySelector('.js-product-option-dropdown'),box=f.querySelector('[data-sub-item="input-field"]');
  if(!inp||!dd||!box)return;
  const cur=()=>{const dv=inp.dataset.value;return (dv&&dv!=='undefined'?dv:inp.value||'').trim()};
  let sg=f.querySelector('.egc-seg');
  if(!sg){const names=[...dd.children].map(e=>(e.textContent||'').trim()).filter(Boolean);if(names.length<2||names.length>4)return;
   sg=document.createElement('div');sg.className='egc-seg';sg.setAttribute('role','group');
   sg.innerHTML=names.map(n=>`<button type="button" class="egc-sb" aria-pressed="false">${n.replace(/</g,'&lt;')}</button>`).join('');
   box.before(sg);T(box,'egc-hid');
   /* Weblium's popup closes on a click from a dropdown option it has just re-rendered: keep such clicks inside the form */
   const fm=f.closest('form')||f.parentElement;if(fm&&!fm.__egStop){fm.__egStop=1;fm.addEventListener('click',e=>{const t=e.target;if(!t.isConnected||(t.closest&&t.closest('.egc-hid,.js-product-option-dropdown')))e.stopPropagation()})}
   const hint=box.dataset.placeholder||inp.placeholder;if(hint){const h=document.createElement('div');h.className='egc-hint';h.textContent=hint;box.after(h)}
   sg.addEventListener('click',async e=>{const b=e.target.closest('.egc-sb');if(!b)return;e.preventDefault();const v=b.textContent;if(cur()===v)return;
    let it=[...dd.children].find(x=>(x.textContent||'').trim()===v);if(!it){inp.click();await new Promise(r=>setTimeout(r,200));it=[...dd.children].find(x=>(x.textContent||'').trim()===v)}
    if(it)it.click();
    /* «Організація»: ЄДРПОУ goes into the comment (Daniel's choice), so say so in its placeholder */
    {const ta=panel.querySelector('textarea');if(ta){if(ta.dataset.egPh==null)ta.dataset.egPh=ta.placeholder;ta.placeholder=/організац|organi[sz]ation|company|entreprise|société/i.test(v)?TT('ЄДРПОУ і назва організації'):ta.dataset.egPh}}
    setTimeout(()=>sg.querySelectorAll('.egc-sb').forEach(x=>x.setAttribute('aria-pressed',x.textContent===cur())),120)})}
  sg.querySelectorAll('.egc-sb').forEach(x=>{const on=String(x.textContent===cur());if(x.getAttribute('aria-pressed')!==on)x.setAttribute('aria-pressed',on)})})}
let fab=null;
function tagFab(){
 if(fab&&fab.isConnected)return chkFab();
 let best=null;
 const pool=document.querySelectorAll('.js-cart-widget,[class*="shopping-cart-icon"],[class*="cart-icon"],[class*="icon-panel"]');
 const test=e=>{const r=e.getBoundingClientRect();return r.width>=36&&r.width<=96&&r.height>=36&&r.height<=96&&e.querySelector('svg')&&r.right>innerWidth*.6};
 const bgOf=e=>{const c=getComputedStyle(e).backgroundColor;return c&&c!=='transparent'&&c!=='rgba(0, 0, 0, 0)'};
 pool.forEach(e=>{if(best)return;let x=e,first=null;for(let k=0;k<4&&x;k++,x=x.parentElement){if(test(x)){if(!first)first=x;if(bgOf(x)){best=x;break}}}if(!best&&first)best=first});
 if(!best&&Date.now()-(tagFab.t||0)>1500){tagFab.t=Date.now();
  for(const e of document.body.querySelectorAll('div,a,button,span')){if(e.closest('#eg-home,#eg-product,#eg-hdr,.egc'))continue;if(!test(e))continue;let x=e,fixed=false;for(let k=0;k<5&&x;k++,x=x.parentElement){if(getComputedStyle(x).position==='fixed'){fixed=true;break}}if(!fixed)continue;
   let y=e;while(y.parentElement&&test(y.parentElement)&&!bgOf(y))y=y.parentElement;best=y;break}}
 if(!best)return;
 fab=best;if(getComputedStyle(fab).position==='static')fab.style.position='relative';T(fab,'egc-fab');chkFab()}
function chkFab(){
 const b=[...fab.querySelectorAll('*')].find(e=>/^\d+$/.test(own(e)));if(b){T(b,'egc-badge');const v=own(b);if(fab.__v&&fab.__v!==v){fab.classList.remove('egc-bump');void fab.offsetWidth;fab.classList.add('egc-bump')}fab.__v=v}}
/* Weblium shows English "Waiting" on the submit button while the order is sent */
function ukr(){document.querySelectorAll('.egc').forEach(r=>{const w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){if(/^\s*waiting\.{0,3}\s*$/i.test(n.data))n.data=TT('Зачекайте…');else if(EN&&/\d\s*грн/.test(n.data))n.data=n.data.replace(/грн/g,'UAH');else if(EN&&/[А-ЯІЇЄа-яіїє]/.test(n.data)&&n.parentElement&&n.parentElement.closest('.egc-go')){const t=TT(n.data.trim());if(t!==n.data.trim())n.data=t}}})}
/* while the cart rows are still loading (no quantity input yet) keep everything under the «Продукти» label hidden: Weblium's grey skeleton never shows. Gives up after 4 s. */
function hold(){document.querySelectorAll('.egc').forEach(panel=>{const t=[...panel.querySelectorAll('.egc-l')].find(e=>/^(Продукти|Products|Produits)$/i.test(own(e)));if(!t)return;
 const has=!!panel.querySelector('input[type=number]');if(has)panel.__t0=0;else if(!panel.__t0){panel.__t0=Date.now();setTimeout(run,4100)}
 const h=!has&&Date.now()-panel.__t0<4000;panel.classList.toggle('egc-wait',h);{let cur=t,stop=false;for(let lv=0;lv<5&&cur&&cur!==panel&&!stop;lv++,cur=cur.parentElement){for(let x=cur.nextElementSibling;x;x=x.nextElementSibling){if(x.matches('.egc-trust,form')||x.querySelector('.egc-trust,form')){stop=true;break}x.classList.toggle('egc-hold',h)}}}})}
/* cart form: keep what the customer typed while the cart is closed/reopened (and across pages in this tab); cleared on the order confirmation page */
const FK='egcf';
const fget=()=>{try{return JSON.parse(sessionStorage.getItem(FK)||'{}')}catch(e){return {}}};
const fset=(k,v)=>{try{const o=fget();if(v)o[k]=v;else delete o[k];sessionStorage.setItem(FK,JSON.stringify(o))}catch(e){}};
if(/^(\/(en|fr))?\/shop\/order\//.test(location.pathname))try{sessionStorage.removeItem(FK)}catch(e){}
const fkey=el=>{const f=el.closest('.w-form__field');const l=f&&f.querySelector('.w-form__label');return l?(l.textContent||'').replace(/\*/g,'').replace(/\s+/g,' ').trim():''};
document.addEventListener('input',e=>{const el=e.target;if(!el.matches||!el.matches('.egc form input,.egc form textarea')||el.matches('.js-product-option-input,[type=checkbox],[type=radio]'))return;const k=fkey(el);if(k)fset(k,el.value)},true);
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.egc-sb');if(b&&e.isTrusted&&!b.closest('.egc-call,.egc-inv')){const sg=b.closest('.egc-seg');fset('sel:'+(sg?fkey(sg):''),b.textContent)}},true);
function forms(){const sv=fget();if(!Object.keys(sv).length)return;
 const setv=(el,v)=>{const proto=el.tagName==='TEXTAREA'?HTMLTextAreaElement.prototype:HTMLInputElement.prototype;Object.getOwnPropertyDescriptor(proto,'value').set.call(el,v);el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}))};
 document.querySelectorAll('.egc form input,.egc form textarea').forEach(el=>{if(el.__egr||el.matches('.js-product-option-input,[type=checkbox],[type=radio],[type=hidden]'))return;const k=fkey(el);if(!k)return;el.__egr=1;if(sv[k]&&!el.value&&document.activeElement!==el)setv(el,sv[k])});
 document.querySelectorAll('.egc .egc-seg').forEach(sg=>{if(sg.__egr||sg.closest('.egc-call,.egc-inv'))return;sg.__egr=1;const v=sv['sel:'+fkey(sg)];if(!v)return;const b=[...sg.querySelectorAll('.egc-sb')].find(x=>x.textContent===v);if(b&&b.getAttribute('aria-pressed')!=='true')b.click()})}
/* phone: Ukrainian format, fixed «+38 0» start, shaped as +38 0XX XXX XX XX */
const isPhone=el=>/^(телефон|phone|t[ée]l[ée]phone)/i.test(fkey(el));
let phBusy=false;
const phFmt=v=>{let d=String(v).replace(/\D/g,'');if(d.startsWith('380'))d=d;else if(d.startsWith('80'))d='3'+d;else if(d.startsWith('38'))d='380'+d.slice(2);else if(d.startsWith('0'))d='38'+d;else d='380'+d;d=d.slice(0,12);
 const r=d.slice(2);return '+38 '+r.slice(0,3)+(r.length>3?' '+r.slice(3,6):'')+(r.length>6?' '+r.slice(6,8):'')+(r.length>8?' '+r.slice(8,10):'')};
const phSet=(el,v)=>{if(el.value===v)return;phBusy=true;Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(el,v);el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));phBusy=false;try{el.setSelectionRange(v.length,v.length)}catch(e){}};
if(window.EG_PHONE_FMT)document.addEventListener('focusin',e=>{const el=e.target;if(el.matches&&el.matches('.egc form input')&&isPhone(el)&&!el.value.trim())phSet(el,'+38 0')},true);
if(window.EG_PHONE_FMT)document.addEventListener('focusout',e=>{const el=e.target;if(el.matches&&el.matches('.egc form input')&&isPhone(el)&&el.value.replace(/\D/g,'').length<=3)phSet(el,'')},true);
if(window.EG_PHONE_FMT)document.addEventListener('input',e=>{const el=e.target;if(phBusy||!el.matches||!el.matches('.egc form input')||!isPhone(el))return;phSet(el,phFmt(el.value))},true);
if(window.EG_PHONE_FMT)document.addEventListener('keydown',e=>{const el=e.target;if(el.matches&&el.matches('.egc form input')&&isPhone(el)&&(e.key==='Backspace'||e.key==='Delete')&&el.value.replace(/\D/g,'').length<=3)e.preventDefault()},true);
/* pickup chosen in a delivery switch: the address field is not needed. Weblium still wants it filled, so we put «Самовивіз» in it and hide it. */
function pickup(){document.querySelectorAll('.egc .egc-seg').forEach(sg=>{const on=sg.querySelector('.egc-sb[aria-pressed="true"]');const pick=!!on&&/самовивіз|pick-?up|retrait/i.test(on.textContent);
 const fld=[...document.querySelectorAll('.egc form .w-form__field')].find(f=>/адрес|address|adresse/i.test((f.querySelector('.w-form__label')||{}).textContent||''));if(!fld||!sg.querySelector('.egc-sb')||![...sg.querySelectorAll('.egc-sb')].some(b=>/самовивіз|pick-?up|retrait/i.test(b.textContent)))return;
 const inp=fld.querySelector('input,textarea');if(!inp)return;
 if(pick){if(inp.value!==TT('Самовивіз'))phSet2(inp,TT('Самовивіз'));fld.style.display='none';fld.__egPick=1}
 else if(fld.__egPick){fld.__egPick=0;fld.style.display='';if(inp.value===TT('Самовивіз'))phSet2(inp,'')}})}
const phSet2=(el,v)=>{const proto=el.tagName==='TEXTAREA'?HTMLTextAreaElement.prototype:HTMLInputElement.prototype;Object.getOwnPropertyDescriptor(proto,'value').set.call(el,v);el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}))};
/* debug: in the console type  copy(egDump())  with the cart open, then paste the result into the chat */
window.egDump=(root)=>{const p=root||document.querySelector('.egc');if(!p)return 'no cart';const f=e=>{const t=[...e.childNodes].filter(n=>n.nodeType==3).map(n=>n.textContent.trim()).join(' ').slice(0,40);const c=typeof e.className=='string'?e.className:'';const d=[...e.attributes].filter(a=>/^data-eg|^href$|^style$/.test(a.name)).map(a=>' '+a.name+'="'+a.value.replace(/\n/g,'|').slice(0,80)+'"').join('');let bg='';if(!e.children.length&&!t){const cs=getComputedStyle(e);bg=' bg="'+cs.backgroundColor+' '+cs.backgroundImage.slice(0,40)+' anim='+cs.animationName+' '+Math.round(e.getBoundingClientRect().width)+'x'+Math.round(e.getBoundingClientRect().height)+'"'}return '<'+e.tagName.toLowerCase()+(c?' c="'+c+'"':'')+d+bg+'>'+t+[...e.children].filter(x=>!/^(SCRIPT|STYLE|TEMPLATE|PATH)$/i.test(x.tagName)).map(f).join('')+'</>'};return f(p)};
/* the cart skeleton lasts a moment: keep a dump of it in window.__egSkel for debugging (copy(__egSkel)) */
function skelSnap(){document.querySelectorAll('.egc').forEach(panel=>{if(panel.querySelector('input[type=number]')){window.__egSkelOn=0;return}if(![...panel.querySelectorAll('.egc-l')].some(e=>/^(Продукти|Products|Produits)$/i.test(own(e))))return;if(!window.__egSkelOn){window.__egSkelOn=1;const ovv=panel.closest('.egc-ov')||panel.parentElement;window.__egSkel=window.egDump(ovv);setTimeout(()=>{window.__egSkel2=window.egDump(ovv)},150)}})}
let q=0;const run=()=>{if(q)return;q=requestAnimationFrame(()=>{q=0;try{tag()}catch(e){}try{tagFab()}catch(e){}try{ukr()}catch(e){}try{document.querySelectorAll('.egc').forEach(skel)}catch(e){}try{hold()}catch(e){}try{skel2()}catch(e){}try{forms()}catch(e){}try{skelSnap()}catch(e){}try{pickup()}catch(e){}})};
/* Weblium re-renders rows and resets their class attribute (our tags vanish, name/photo look broken until something else changes): watch class changes too */
new MutationObserver(run).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['class','aria-pressed']});
run();
})();
