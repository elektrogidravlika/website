/* EG i18n: English for eg.ua/en/… Loaded ONLY on /en/ pages (boot.js, product.js, cart.js, popup.js load it first there),
   so the Ukrainian site never runs this file. It translates text inside our Shadow DOM blocks (and our own bits in the
   Weblium cart) right after they are drawn, before paint, using the dictionary below (built from tools/i18n/en_dict.py
   by tools/i18n/build.py: do not edit the D / N blocks by hand). Links to eg.ua pages get the /en prefix. */
(()=>{
if(window.EG_I18N)return;
const EN=/^\/en(\/|$)/.test(location.pathname);
window.EG_LANG=EN?'en':'uk';
if(!EN){window.EG_I18N=()=>{};return}
window.EG_HOME='/en/';
const D=/*DICT*/{}/*END*/;
const N=/*NAMES*/[]/*END*/;
const CY=/[А-ЯҐЄІЇа-яґєії]/;
const norm=s=>s.replace(/\s+/g,' ').trim();
const MISS=window.EG_I18N_MISS=new Set();
/* numbers and units: "2,4–150 Ом" -> "2.4–150 Ω" (only when the whole text is a measurement) */
const U={'Ом':'Ω','В':'V','мА':'mA','мГн':'mH','мкс':'µs','мм':'mm','кг':'kg','г':'g','с':'s','год':'h','м':'m','шт':'pcs','грн':'UAH'};
const unitRe=new RegExp('^([≤<>±⌀ \\d.,×–\\-%]*\\d[\\d.,×–\\-% ]*)\\s*('+Object.keys(U).sort((a,b)=>b.length-a.length).join('|')+')?(\\s*±\\s*[\\d.,]+\\s*('+Object.keys(U).join('|')+')?%?)?$');
const num=s=>s.replace(/(\d),(\d)/g,'$1.$2');
function units(k){const m=k.match(unitRe);if(!m)return null;
 return num(m[1]).trimEnd()+(m[2]?' '+U[m[2]]:'')+(m[3]?num(m[3]).replace(/\s*([А-Яа-яІіЇї]+)\s*$/,(x,u)=>' '+(U[u]||u)):'')}
function pattern(k){let m;
 if(m=k.match(/^(\d+) позиці[яї]$/))return m[1]+(m[1]==='1'?' item':' items');
 if(m=k.match(/^(\d+) позицій$/))return m[1]+' items';
 if(m=k.match(/^від (.+)$/)){const t=tr1(m[1]);return 'from '+(t==null?m[1]:t)}
 if(m=k.match(/^до (.+)$/)){const t=tr1(m[1]);return 'up to '+(t==null?m[1]:t)}
 if(m=k.match(/^(.*?)\s*грн\s*×$/))return m[1]+' UAH ×';
 if(m=k.match(/^([\d\s ]+)\s*грн\.?$/))return m[1].trim()+' UAH';
 if(m=k.match(/^Усі характеристики \((\d+)\)$/))return 'All specifications ('+m[1]+')';
 if(m=k.match(/^(.+) — детальніше$/)){const t=tr1(m[1]);if(t!=null)return t+': details'}
 if(m=k.match(/^(.+) — перегляд сторінки приладу$/))return names(m[1])+': product page preview';
 return null}
function names(s){for(const [a,b] of N)if(s.includes(a))s=s.split(a).join(b);return s.replace(/[«»]/g,'')}
/* one text -> English, or null when it has no Cyrillic */
function tr1(k){
 if(!k||!CY.test(k))return null;
 if(Object.prototype.hasOwnProperty.call(D,k))return D[k];
 const q=k.replace(/^«(.*)»$/,'$1');if(q!==k&&D[q]!=null)return D[q];
 const u=units(k);if(u!=null&&!CY.test(u))return u;
 const p=pattern(k);if(p!=null)return p;
 const n=names(k);if(!CY.test(n))return n;
 MISS.add(k);return null}
function trText(s){const k=norm(s);
 /* bare numbers: decimal comma -> point ("2,4–150" -> "2.4–150") */
 if(!CY.test(k))return /\d,\d/.test(k)&&/^[\d\s\u00a0,.–\-…×±+−~⌀%]+$/.test(k)?num(s):null;
 const v=tr1(k);if(v==null)return null;
 const a=s.match(/^\s*/)[0],b=s.match(/\s*$/)[0];return (a?' ':'')+v+(b&&v?' ':'')}
const INL=new Set(['B','I','EM','STRONG','SMALL','BR','SUP','SUB','SPAN','U','S','MARK','NOBR','A']);
const ATTR=['alt','title','placeholder','aria-label','data-name'];
const SKIP=new Set(['STYLE','SCRIPT','style','script','TEXTAREA','INPUT','SELECT','OPTION']);
/* eg.ua links -> /en/… */
function link(el){const h=el.getAttribute('href');if(!h||el.hasAttribute('hreflang'))return;let u;
 try{u=new URL(h,location.href)}catch(e){return}
 if(u.origin!==location.origin&&u.hostname!=='eg.ua'&&u.hostname!=='www.eg.ua')return;
 if(/^\/en(\/|$)/.test(u.pathname)||/\.\w{2,5}$/.test(u.pathname))return;
 if(h.startsWith('#'))return;
 u.pathname='/en'+(u.pathname==='/'?'/':u.pathname);
 el.setAttribute('href',u.origin===location.origin&&!/^https?:/.test(h)?u.pathname+u.search+u.hash:u.href)}
function el1(el){
 if(SKIP.has(el.tagName))return;
 for(const a of ATTR){const v=el.getAttribute(a);if(v&&CY.test(v)){const t=tr1(norm(v));if(t!=null)el.setAttribute(a,t)}}
 if(el.tagName==='A')link(el);
 /* a block of text with inline markup inside (<b>, <em>, <br>…) is translated as one unit, word order differs in English */
 const kids=el.children;
 if(kids.length&&[...el.childNodes].some(n=>n.nodeType===3&&CY.test(n.data))&&[...kids].every(k=>INL.has(k.tagName)&&(!k.children.length))){
  const k=norm(el.innerHTML);if(Object.prototype.hasOwnProperty.call(D,k)){el.innerHTML=D[k];return true}}
}
function run(root){
 if(!root)return;
 if(root.nodeType===3){const pe=root.parentElement;if(pe&&SKIP.has(pe.tagName))return;const t=trText(root.data);if(t!=null&&t!==root.data)root.data=t;return}
 if(root.nodeType===1){if(SKIP.has(root.tagName))return;el1(root)}
 if(!root.querySelectorAll)return;
 for(const el of root.querySelectorAll('*')){if(el.closest&&el.closest('style,script,textarea'))continue;el1(el)}
 const tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const list=[];let n;while(n=tw.nextNode())list.push(n);
 for(const t of list){const p=t.parentElement;if(!p||SKIP.has(p.tagName)||p.closest('style,script,textarea'))continue;const v=trText(t.data);if(v!=null&&v!==t.data)t.data=v}
}
function watch(root,filter){
 run(root);
 new MutationObserver(ms=>{for(const m of ms){
  if(m.type==='childList')m.addedNodes.forEach(n=>{if(!filter||filter(n))run(n)});
  else if(m.type==='characterData'){if(!filter||filter(m.target))run(m.target)}
  else if(m.type==='attributes'){const e=m.target;if(!filter||filter(e))el1(e)}
 }}).observe(root,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATTR.concat(['href'])});
}
/* every shadow root our scripts create is watched from the start, so text is English before the first paint */
const AS=Element.prototype.attachShadow;
Element.prototype.attachShadow=function(o){const r=AS.call(this,o);watch(r);return r};
window.EG_I18N=run;window.EG_T=k=>{const v=tr1(norm(k));return v==null?k:v};
document.documentElement.lang='en';
})();
