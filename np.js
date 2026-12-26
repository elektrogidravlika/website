/* EG: вибір відділення / поштомата Нової пошти в кошику Weblium (поле «Адреса доставки»).
   Вибране пишемо в рідне поле, тож замовлення (пошта, Telegram, офіс) приходить як і раніше.
   Ключ API тут не потрібен і не зберігається (репозиторій публічний). Не відповіла Нова пошта — лишається звичайне поле.
   Меню видно лише тоді, коли в «Спосіб доставки» вибрано «Нова Пошта». Вимкнути для всіх: window.EG_NP_LIVE=false. */
(()=>{
if(window.__egNp)return;window.__egNp=1;
if(window.EG_NP_LIVE===false)return;
const API='https://api.novaposhta.ua/v2.0/json/';
const POSTOMAT='f9316480-5f2d-425d-bc2c-ac7cd29decf0';
const EN=window.EG_LANG==='en'||window.EG_LANG==='fr';const TT=k=>EN&&window.EG_T?window.EG_T(k):k;

async function call(method,props){
 const r=await fetch(API,{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify({apiKey:'',modelName:'AddressGeneral',calledMethod:method,methodProperties:props})});
 const j=await r.json();if(!j.success)throw new Error((j.errors||[]).join('; ')||'np');return j.data}
const cities=async q=>((await call('searchSettlements',{CityName:q,Limit:'20',Page:'1'}))[0]?.Addresses||[])
 .filter(a=>a.DeliveryCity&&Number(a.Warehouses)>0).map(a=>({ref:a.DeliveryCity,label:a.Present}));
const points=async(ref,q,mode)=>{
 const p={CityRef:ref,Limit:'150',Page:'1'};
 if(mode==='box')p.TypeOfWarehouseRef=POSTOMAT;
 const num=/^\d+$/.test(q)?q:'';if(q)p.FindByString=num?'№'+num:q;
 return (await call('getWarehouses',p)).filter(w=>(w.CategoryOfWarehouse==='Postomat')===(mode==='box')).sort((a,b)=>(b.Number===num)-(a.Number===num)).map(w=>({label:w.Description}))};

/* state lives outside the DOM: Weblium redraws the form, the choice must survive that and a reopened cart */
let st={mode:'branch',city:null,point:null};
try{st=Object.assign(st,JSON.parse(sessionStorage.getItem('egnp-v')||'{}'))}catch(e){}
const save=()=>{try{sessionStorage.setItem('egnp-v',JSON.stringify(st))}catch(e){}};
if(/^(\/(en|fr))?\/shop\/order\//.test(location.pathname))try{sessionStorage.removeItem('egnp-v')}catch(e){}

const setv=(el,v)=>{if(el.value===v)return;const proto=el.tagName==='TEXTAREA'?HTMLTextAreaElement.prototype:HTMLInputElement.prototype;Object.getOwnPropertyDescriptor(proto,'value').set.call(el,v);el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}))};
const value=()=>st.city&&st.point?'Нова пошта: '+st.city.label+', '+st.point.label:'';

const css=`
.egc .egc-np{margin:0 0 16px}
.egc .egc-np-t{display:flex;gap:8px;margin:8px 0 10px}
.egc .egc-np-t button{flex:1 1 0;min-height:44px;padding:0 10px;border-radius:14px!important;background-color:#1A1A1A!important;border:1px solid #2A2A2A!important;font-size:14px!important;font-weight:500!important;cursor:pointer}
.egc .egc-np-t button[aria-pressed=true]{color:#fff!important;border-color:#F3001B!important;background-color:rgba(243,0,27,.12)!important}
.egc .egc-np-f{margin-bottom:10px}
.egc .egc-np input{width:100%;box-sizing:border-box}
.egc .egc-np-l{max-height:264px;overflow-y:auto;margin-top:6px;border:1px solid #2A2A2A!important;border-radius:14px;background-color:#141414!important;overscroll-behavior:contain}
.egc .egc-np-l[hidden]{display:none}
.egc .egc-np-l div{padding:11px 16px;font-size:14px;line-height:1.35;cursor:pointer;border-bottom:1px solid #222!important;color:#D8D8D4}
.egc .egc-np-l div:hover,.egc .egc-np-l div.a{background-color:rgba(243,0,27,.14)!important;color:#fff}
.egc .egc-np-l div.m{cursor:default;color:#7A7A76;background-color:transparent!important}`;

/* one combobox: type -> list -> pick */
function combo(box,ph,load,picked,minLen){
 const f=document.createElement('div');f.className='egc-np-f';
 f.innerHTML='<input type="text" autocomplete="off" role="combobox" aria-expanded="false"><div class="egc-np-l" role="listbox" hidden></div>';
 const inp=f.firstChild,list=f.lastChild;inp.placeholder=ph;inp.setAttribute('aria-label',ph);box.appendChild(f);
 let items=[],act=-1,seq=0,t=0,text='';
 const open=v=>{list.hidden=!v;inp.setAttribute('aria-expanded',v)};
 const msg=m=>{items=[];list.innerHTML='';const d=document.createElement('div');d.className='m';d.textContent=m;list.appendChild(d);open(true)};
 const pick=i=>{const it=items[i];if(!it)return;text=inp.value=it.label;open(false);picked(it)};
 const show=a=>{items=a;act=-1;if(!a.length)return msg(TT('Нічого не знайдено'));list.innerHTML='';a.forEach((it,i)=>{const d=document.createElement('div');d.setAttribute('role','option');d.textContent=it.label;d.dataset.i=i;list.appendChild(d)});list.scrollTop=0;open(true)};
 const find=q=>{const n=++seq;clearTimeout(t);if(q.length<minLen){open(false);return}
  t=setTimeout(async()=>{try{const a=await load(q);if(n===seq&&a)show(a)}catch(e){if(n===seq){msg(TT('Нова пошта не відповідає. Впишіть адресу вручну.'));box.dispatchEvent(new CustomEvent('npfail',{bubbles:true}))}}},250)};
 inp.addEventListener('input',e=>{e.stopPropagation();text=inp.value;picked(null);find(inp.value.trim())});
 inp.addEventListener('change',e=>e.stopPropagation());
 inp.addEventListener('focus',()=>{inp.select();if(minLen===0)find('')});
 inp.addEventListener('blur',()=>setTimeout(()=>open(false),200));
 inp.addEventListener('keydown',e=>{
  if(e.key==='Escape'){open(false);return}
  if(e.key==='Enter'){e.preventDefault();e.stopPropagation();pick(act<0?0:act);return}
  if(e.key!=='ArrowDown'&&e.key!=='ArrowUp')return;e.preventDefault();if(!items.length)return;
  act=(act+(e.key==='ArrowDown'?1:-1)+items.length)%items.length;
  [...list.children].forEach((d,i)=>d.classList.toggle('a',i===act));list.children[act].scrollIntoView({block:'nearest'})});
 list.addEventListener('mousedown',e=>e.preventDefault());
 list.addEventListener('click',e=>{const d=e.target.closest('[data-i]');if(d)pick(+d.dataset.i)});
 return {inp,set:v=>{text=inp.value=v||''}};
}

function build(fld,native){
 const box=document.createElement('div');box.className='egc-np';
 const lab=fld.querySelector('.w-form__label');
 box.innerHTML='<div></div><div class="egc-np-t" role="group"><button type="button" data-m="branch"></button><button type="button" data-m="box"></button><button type="button" data-m="own"></button></div><div></div>';
 box.firstChild.className=lab?lab.className:'';box.firstChild.textContent=TT('Нова пошта');
 const bs=[...box.querySelectorAll('button')],body=box.lastChild;
 [TT('Відділення'),TT('Поштомат'),TT('Інша адреса')].forEach((n,i)=>bs[i].textContent=n);
 let pointBox;
 const write=()=>{if(st.mode!=='own')setv(native,value());save()};
 const city=combo(body,TT('Місто або село'),q=>cities(q),c=>{st.city=c;st.point=null;pointBox.set('');pointBox.inp.parentElement.hidden=!c;write();if(c)setTimeout(()=>pointBox.inp.focus(),0)},2);
 pointBox=combo(body,'',q=>st.city&&points(st.city.ref,q,st.mode),p=>{st.point=p;write()},0);
 const paint=()=>{bs.forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===st.mode));
  const own=st.mode==='own';body.hidden=own;fld.style.display=own?'':'none';
  city.set(st.city&&st.city.label);pointBox.set(st.point&&st.point.label);pointBox.inp.parentElement.hidden=!st.city;
  pointBox.inp.placeholder=st.mode==='box'?TT('Номер або адреса поштомата'):TT('Номер або адреса відділення');pointBox.inp.setAttribute('aria-label',pointBox.inp.placeholder)};
 box.addEventListener('click',e=>{e.stopPropagation();const b=e.target.closest('button[data-m]');if(!b||b.dataset.m===st.mode)return;
  e.preventDefault();const was=st.mode;st.mode=b.dataset.m;if(st.mode!=='own'&&was!=='own')st.point=null;if(st.mode==='own'&&native.value===value())setv(native,'');paint();write()});
 box.addEventListener('npfail',()=>{st.mode='own';native.placeholder=TT('Нова пошта не відповідає. Впишіть адресу вручну.');paint()});
 paint();if(st.mode!=='own'&&value())setv(native,value());
 return box;
}

/* the customer has picked Nova Poshta in the «Спосіб доставки» switch (cart-core draws it as pill buttons) */
const chosen=()=>[...document.querySelectorAll('.egc .egc-seg button.egc-sb[aria-pressed="true"]')].some(b=>/нова\s*пошта|nova\s*po/i.test(b.textContent));
function run(){
 document.querySelectorAll('.egc form .w-form__field').forEach(fld=>{
  const l=(fld.querySelector('.w-form__label')||{}).textContent||'';if(!/адрес|address|adresse/i.test(l)||/mail|пошт/i.test(l))return;
  const native=fld.querySelector('input,textarea');if(!native)return;
  let box=fld.__egNpBox;
  /* pickup from our office (cart-core hides the field): no Nova Poshta picker then */
  if(fld.__egPick){if(box)box.style.display='none';return}
  /* no menus before Nova Poshta is picked: the form stays as it was */
  if(!chosen()){if(box&&box.style.display!=='none'){box.style.display='none';fld.style.display='';if(value()&&native.value===value())setv(native,'')}return}
  if(box&&box.isConnected){if(box.style.display==='none'){box.style.display='';if(st.mode!=='own'){fld.style.display='none';setv(native,value())}}
   else if(st.mode!=='own'&&fld.style.display!=='none')fld.style.display='none';return}
  if(!document.getElementById('eg-np-css')){const s=document.createElement('style');s.id='eg-np-css';s.textContent=css;document.head.appendChild(s)}
  box=fld.__egNpBox=build(fld,native);fld.before(box)})}
let q=0;new MutationObserver(()=>{if(!q)q=requestAnimationFrame(()=>{q=0;try{run()}catch(e){}})}).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['class','style','aria-pressed']});
run();
})();
