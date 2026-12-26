/* EG: легкий фоновий сніг поверх сторінки. Підключається з header.js. Не перехоплює кліки, стартує після завантаження
   сторінки, не працює при prefers-reduced-motion, сам вимикається 1 березня 2027. */
(()=>{
if(window.EG_SNOW||Date.now()>=Date.parse('2027-03-01T00:00:00+02:00')||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
window.EG_SNOW=1;
const start=()=>{
const c=document.createElement('canvas'),x=c.getContext('2d');
c.id='eg-snow';c.setAttribute('aria-hidden','true');
/* вище шапки, нижче спливних вікон */
c.style.cssText='position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:2147483400';
document.body.appendChild(c);
/* одна готова сніжинка: біле ядро з холодним сірим краєм, щоб було видно і на світлих секціях */
const s=document.createElement('canvas');s.width=s.height=32;
const g=s.getContext('2d'),r=g.createRadialGradient(16,16,0,16,16,16);
r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.4,'rgba(240,245,255,.95)');r.addColorStop(.65,'rgba(150,170,200,.45)');r.addColorStop(1,'rgba(150,170,200,0)');
g.fillStyle=r;g.fillRect(0,0,32,32);
let w=0,h=0,f=[],last=0;
const make=y=>{const d=Math.random();return{x:Math.random()*w,y,r:3+d*d*6,v:18+d*34,a:.35+d*.45,p:Math.random()*6.28,q:.4+Math.random()*.7,m:6+Math.random()*16}};
const size=()=>{
 const nw=c.clientWidth,nh=c.clientHeight;if(nw===w&&nh===h)return;
 const keep=nw===w; /* на телефоні висота міняється, коли ховається адресний рядок: сніг не перезапускаємо */
 w=c.width=nw;h=c.height=nh;
 if(!keep){const n=w<700?30:Math.min(90,Math.round(w*h/22000));f=Array.from({length:n},()=>make(Math.random()*h))}
};
const draw=t=>{
 requestAnimationFrame(draw);
 if(t-last<32)return; /* 30 кадрів на секунду достатньо для повільного снігу */
 const dt=Math.min((t-last)/1000,.1);last=t;
 x.clearRect(0,0,w,h);
 for(const k of f){
  k.y+=k.v*dt;k.p+=k.q*dt;
  if(k.y>h+k.r)Object.assign(k,make(-k.r));
  x.globalAlpha=k.a;x.drawImage(s,k.x+Math.sin(k.p)*k.m,k.y,k.r,k.r);
 }
};
addEventListener('resize',size,{passive:true});size();requestAnimationFrame(draw);
};
const later=()=>(window.requestIdleCallback||(fn=>setTimeout(fn,300)))(start,{timeout:2000});
document.readyState==='complete'?later():addEventListener('load',later,{once:true});
})();
