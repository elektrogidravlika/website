/* EG: order confirmation screen (eg.ua/shop/order/<id>) in our style.
   Loaded by cart-core.js (so only in test mode / EG_CART_LIVE). Weblium still fills its own "Order confirmation"
   block from its API; we wait for that, read the data out of it, hide it and draw our own block in its place. */
(()=>{
if(window.__egOrder)return;window.__egOrder=1;
const BASE=(document.currentScript&&document.currentScript.src||'https://elektrogidravlika.github.io/website/order.js').replace(/[^/]*$/,'').replace(/\?.*$/,'');
const HOME=window.EG_HOME||'/';
const PIMG=window.EG_PIMG||[];
window.EG_HDR_OVERLAY=0;
if(!window.EG_HDR&&!document.querySelector('script[src*="header.js"]')){const h=document.createElement('script');h.src=BASE+'header.js';document.head.appendChild(h)}
{const st=document.createElement('style');st.textContent='.eg-ord-hide{display:none!important}';document.head.appendChild(st)}
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const txt=e=>e?(e.textContent||'').replace(/\s+/g,' ').trim():'';

function read(){
 const os=document.querySelector('.w-order-summary,[data-component="order-summary"]');
 const cd=document.querySelector('[data-component="order-customer-details"]');
 if(!os)return null;
 const no=txt(os.querySelector('[data-sub-item="title"]'));const list=os.querySelector('.js-products-list-target');
 if(!no||!list||!list.querySelector('[data-sub-item="name"]'))return null;
 const items=[];let cur=null;
 [...list.children].forEach(e=>{const s=e.dataset.subItem;
  if(s==='preview'){cur={img:(e.querySelector('img')||{}).src||''};items.push(cur)}
  else if(s==='info'&&cur){cur.name=txt(e.querySelector('[data-sub-item="name"]'));cur.opt=txt(e.querySelector('[data-sub-item="options"]'))}
  else if(s==='quantity'&&cur)cur.qty=parseInt(txt(e))||1;
  else if(s==='amount'&&cur)cur.sum=txt(e)});
 const total=txt(os.querySelector('[data-sub-item="total-price"]'));
 const cust=cd?[...cd.querySelectorAll('.js-order-customer-details-list li')].map(li=>{const n=txt(li.querySelector('[data-sub-item="name"]'));const all=txt(li);return [n,n?all.slice(n.length).replace(/^\s*:\s*/,''):all]}).filter(r=>r[1]&&!/^(Дзвінок|Call|Appel|Видаткова накладна|Invoice|Facture)$/i.test(r[0])):[];
 const block=os.closest('.w-block-wrapper');
 return {no,items,total,cust,block};
}
const ours=it=>{const nm=(it.name||'').replace(/[«»"]/g,'').trim();const h=PIMG.find(x=>x[0].test(nm));return {nm,img:h?BASE+h[1]:it.img,type:h&&h[2]||''}};
const lab=n=>/^ім'?я/i.test(n)?"Ім'я":/^телефон/i.test(n)?'Телефон':/^комент|^коммент/i.test(n)?'Коментар':n;

/* what the customer picked in the cart: true = contact me first, false = ship right away, undefined = unknown (keep the
   old texts). Kept per order number, so a reload of this page shows the same after egCall is cleared. */
function callOf(no){try{const k='egOrdCall:'+no,s=localStorage.getItem(k);if(s)return s==='1';
 const c=JSON.parse(localStorage.getItem('egCall'));if(c&&Date.now()-c.t<36e5){localStorage.setItem(k,c.v?'1':'0');return !!c.v}}catch(e){}}

function draw(d){
 const now=d.call===false;
 const host=document.createElement('div');host.id='eg-order';d.block.before(host);
 d.block.classList.add('eg-ord-hide');
 document.querySelectorAll('[data-block-name$="-footer"],[data-block-content-type="footer"]').forEach(f=>{const w=f.closest('.w-block-wrapper')||f;w.classList.add('eg-ord-hide')});
 const root=host.attachShadow({mode:'open'});
 const items=d.items.map(it=>{const o=ours(it);return `<li><div class="ph"><img src="${esc(o.img)}" alt="${esc(o.nm)}"></div><div class="in"><b>${esc(o.nm)}</b>${o.type||it.opt?`<span>${esc([o.type,window.EG_OPT?EG_OPT(it.name,it.opt):it.opt].filter(Boolean).join(' · '))}</span>`:''}</div><div class="q">× ${it.qty||1}</div><div class="s">${esc(it.sum)}</div></li>`}).join('');
 const cust=d.cust.map(([n,v])=>`<div class="r"><span>${esc(lab(n))}</span><b>${esc(v)}</b></div>`).join('');
 root.innerHTML=`<style>
:host{display:block;contain:inline-size;width:100%;--k:#0A0A0A;--ln:#262626;--t2:#9E9E9A;--t3:#62625E;--r:#F3001B;
--hd:'Sofia Sans Extra Condensed','Arial Narrow',sans-serif;--bd:'Geologica',system-ui,sans-serif;--mono:'EG NB','JetBrains Mono',ui-monospace,monospace;--pad:clamp(18px,4vw,64px)}
*{box-sizing:border-box;min-width:0;margin:0;padding:0}
.eg{background:var(--k);color:#fff;font:16px/1.55 var(--bd);-webkit-font-smoothing:antialiased;overflow:clip;text-align:left}
.wrap{max-width:1360px;margin:0 auto;padding:0 var(--pad)}
.top{padding:clamp(48px,7vw,96px) 0 clamp(28px,4vw,48px);position:relative}
.top::before{content:"";position:absolute;right:-10%;top:-40%;width:60%;height:140%;background:radial-gradient(closest-side,rgba(243,0,27,.18),transparent);pointer-events:none}
.ok{display:inline-flex;align-items:center;gap:10px;font:400 13px/1 var(--mono);color:var(--t2);text-transform:lowercase}
.ok i{width:8px;height:8px;border-radius:50%;background:var(--r);box-shadow:0 0 0 0 rgba(243,0,27,.6);animation:p 1.8s infinite}
@keyframes p{70%{box-shadow:0 0 0 10px rgba(243,0,27,0)}100%{box-shadow:0 0 0 0 rgba(243,0,27,0)}}
h1{font:900 clamp(60px,8.4vw,150px)/.88 var(--hd);text-transform:uppercase;margin-top:18px;letter-spacing:0}
h1 em{font-style:normal;color:var(--r)}
.no{margin-top:22px;display:flex;flex-wrap:wrap;gap:10px 28px;align-items:baseline;color:var(--t2);font-size:15px}
.no b{font:500 clamp(28px,2.6vw,40px)/1 var(--bd);color:var(--r);letter-spacing:-.02em;font-variant-numeric:tabular-nums}
.grid{display:grid;grid-template-columns:1.55fr 1fr;gap:16px;padding-bottom:16px}
.card{display:flex;flex-direction:column;background:#121212;border:1px solid var(--ln);border-radius:24px;padding:clamp(20px,2.4vw,32px)}
.lbl{font:400 12px/1 var(--mono);color:var(--t2);text-transform:lowercase;margin-bottom:18px}
ul{list-style:none}
li{display:grid;grid-template-columns:96px 1fr auto auto;gap:18px;align-items:center;padding:14px 0;border-bottom:1px solid var(--ln)}
li:first-child{padding-top:0}
.ph{width:96px;height:96px;border-radius:18px;overflow:hidden;border:1px solid #2A2A2A;background:#0B0B0B}
.ph img{width:100%;height:100%;object-fit:cover;display:block}
.in b{display:block;font:800 30px/.95 var(--hd);text-transform:uppercase}
.in span{display:block;margin-top:6px;font-size:13px;color:var(--t2)}
.q{font:400 13px/1 var(--mono);color:var(--t2)}
.s{font-weight:500;font-variant-numeric:tabular-nums;white-space:nowrap}
.tot{margin-top:auto;display:flex;justify-content:space-between;align-items:baseline;padding-top:20px}
.tot span{color:var(--t2)}
.tot b{font:500 clamp(30px,2.8vw,42px)/1 var(--bd);letter-spacing:-.02em;font-variant-numeric:tabular-nums}
.r{padding:12px 0;border-bottom:1px solid var(--ln)}.r:last-child{border:0}
.r span{display:block;font:400 12px/1.3 var(--mono);color:var(--t3);text-transform:lowercase}
.r b{display:block;margin-top:4px;font-weight:400;overflow-wrap:anywhere}
.next{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;padding-bottom:clamp(40px,6vw,72px)}
.st{border-top:1px solid var(--ln);padding-top:18px}
.st em{font:400 12px/1 var(--mono);color:var(--r);font-style:normal}
.st h3{font:800 28px/1 var(--hd);text-transform:uppercase;margin:10px 0 8px}
.st p{color:var(--t2);font-size:14.5px;line-height:1.5}
.cta{border-top:1px solid var(--ln);padding:clamp(28px,4vw,44px) 0 24px;display:flex;justify-content:space-between;align-items:center;gap:20px;flex-wrap:wrap}
.cta p{color:var(--t2);max-width:44ch}
.bts{display:flex;gap:10px;flex-wrap:wrap}
.btn{display:inline-flex;align-items:center;gap:10px;height:52px;padding:0 24px;border-radius:999px;font:600 15px/1 var(--bd);text-decoration:none;color:#fff;transition:background .25s,transform .2s}
.btn.red{background:var(--r)}.btn.red:hover{background:#C80016;transform:translateY(-1px)}
.btn.gh{border:1px solid #333}.btn.gh:hover{background:#1A1A1A}
footer{border-top:1px solid var(--ln);padding:20px 0 28px;display:flex;flex-wrap:wrap;gap:12px 28px;font-size:13px;color:var(--t3);align-items:center}
footer img{height:26px;width:auto;margin-right:auto}
footer a{text-decoration:none;color:var(--t2)}footer a:hover{color:#fff}
.rv{opacity:0;transform:translateY(16px);animation:u .7s cubic-bezier(.16,1,.3,1) forwards;animation-delay:calc(var(--d,0)*80ms)}
@keyframes u{to{opacity:1;transform:none}}
@media(max-width:900px){.grid,.next{grid-template-columns:1fr}li{grid-template-columns:72px 1fr auto;gap:12px}.ph{width:72px;height:72px}.q{display:none}.in b{font-size:24px}}
</style>
<div class="eg">
 <div class="wrap">
  <section class="top">
   <div class="ok rv"><i></i>замовлення прийнято</div>
   <h1 class="rv" style="--d:1">Дякуємо<br>за замовлення</h1>
   <div class="no rv" style="--d:2"><b>№ ${esc(d.no.replace(/^#/,''))}</b>${now?'':"<span>Менеджер зв'яжеться з вами, щоб підтвердити замовлення.</span>"}</div>
  </section>
  <div class="grid">
   <div class="card rv" style="--d:3"><div class="lbl">ваше замовлення</div><ul>${items}</ul><div class="tot"><span>Сума замовлення</span><b>${esc(d.total)}</b></div></div>
   <div class="card rv" style="--d:4"><div class="lbl">ваші дані</div>${cust}</div>
  </div>
  <div class="next">
   <div class="st rv" style="--d:5"><em>01</em>${now?'<h3>Підготовка</h3><p>Замовлення прийнято. Готуємо його до відправлення.</p>':"<h3>Підтвердження</h3><p>Менеджер зв'яжеться з вами в робочі дні з 10:00 до 17:00.</p>"}</div>
   <div class="st rv" style="--d:6"><em>02</em><h3>Оплата</h3><p>Для організацій виставимо рахунок.</p></div>
   <div class="st rv" style="--d:7"><em>03</em><h3>Доставка</h3><p>Новою Поштою або самовивіз з офісу. Від 1000 грн доставка безкоштовна.</p></div>
  </div>
  <div class="cta"><p>Є питання щодо замовлення? Напишіть або зателефонуйте.</p><div class="bts"><a class="btn red" href="https://t.me/+380676100194" target="_blank" rel="noopener">Telegram →</a><a class="btn gh" href="tel:+380676100194">+38 067 610 01 94</a><a class="btn gh" href="${HOME}#line">До каталогу</a></div></div>
  <footer><img src="${BASE}logo-on-dark.png" alt="EG"><span>© 2000–2026 ТОВ «Електрогідравліка»</span><span>ЄДРПОУ 30847608</span><a href="https://res2.weblium.site/res/6318427287c983000e7073ef/6a61f1f9b148d71dbe17ab86" target="_blank" rel="noopener">Каталог PDF</a><a href="https://www.youtube.com/channel/UCvZ2HRa170asNK8kjFK1uTw" target="_blank" rel="noopener">YouTube</a></footer>
 </div>
</div>`;
}
/* send the order to the work chat (Cloudflare Worker eg-orders -> Telegram). Once per order number per browser; the Worker dedupes too. */
const NOTIFY=window.EG_ORDERS_URL||'https://eg-orders.elektrogidravlika.workers.dev/';
/* Orders up to 000946 already existed on 2026-12-22 (numbers only grow), so opening their page again must not send
   them as new. A number we cannot read is sent: an extra message is better than a lost order. */
const OLD_MAX=946;
const isOld=no=>{const m=String(no).match(/(\d+)\s*$/);return !!m&&+m[1]>0&&+m[1]<=OLD_MAX};
function notify(d){try{const k='egOrdSent:'+d.no;if(isOld(d.no)||localStorage.getItem(k))return;
 const o={no:d.no,total:d.total,cust:d.cust,items:d.items.map(i=>({name:i.name,opt:i.opt,qty:i.qty,sum:i.sum}))};
 /* «Зв'яжіться зі мною» from the cart form; no field at all if the form had no checkbox (old cached page, another device) */
 if(typeof d.call==='boolean')o.call=d.call;
 fetch(NOTIFY,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(o),keepalive:true})
  .then(r=>{if(r.ok){localStorage.setItem(k,'1');localStorage.removeItem('egCall');localStorage.removeItem('egInv')}}).catch(()=>{})}catch(e){}}
/* «Потрібна видаткова накладна» from the cart (private buyers only). Kept per order number, like the call choice. */
function invOf(no){try{const k='egOrdInv:'+no,s=localStorage.getItem(k);if(s)return s==='1';
 const c=JSON.parse(localStorage.getItem('egInv'));if(c&&Date.now()-c.t<36e5){localStorage.setItem(k,c.v?'1':'0');return !!c.v}}catch(e){}return false}
let done=false;
const tryIt=()=>{if(done)return;const d=read();if(!d||!d.block)return;done=true;mo.disconnect();d.call=callOf(d.no);if(invOf(d.no))d.cust.push(['Видаткова накладна','Потрібна']);notify(d);draw(d);requestAnimationFrame(()=>requestAnimationFrame(()=>window.egOrdUncover&&window.egOrdUncover()))};
const mo=new MutationObserver(tryIt);mo.observe(document.documentElement,{childList:true,subtree:true,characterData:true});
tryIt();
})();
