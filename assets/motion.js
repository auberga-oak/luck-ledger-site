(()=>{document.addEventListener('touchstart',()=>{},{passive:true});let pressed=null;const unpress=()=>{if(pressed){pressed.classList.remove('is-pressed');pressed=null}};document.addEventListener('pointerdown',e=>{unpress();const b=e.target.closest&&e.target.closest('button,.btn');if(b&&!b.disabled&&(e.pointerType!=='mouse'||e.button===0)){pressed=b;b.classList.add('is-pressed')}},{passive:true});document.addEventListener('pointerup',unpress,{passive:true});document.addEventListener('pointercancel',unpress,{passive:true});document.addEventListener('pointerleave',e=>{if(e.target===pressed)unpress()},true);document.addEventListener('blur',e=>{if(e.target===pressed)unpress()},true);addEventListener('blur',unpress);document.querySelectorAll('.nextup[data-until]').forEach(n=>{if(Date.now()>=Date.parse(n.dataset.until))n.hidden=true});const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const els=document.querySelectorAll('.reveal');
if(calm||!('IntersectionObserver'in window)){els.forEach(e=>e.classList.add('in'));return;}
const t=location.hash&&document.getElementById(location.hash.slice(1));
const r=t&&t.closest('.reveal');if(r)r.classList.add('in');
document.documentElement.classList.add('motion');
const count=el=>{const to=+el.dataset.to,t0=performance.now(),d=900;const f=t=>{const k=Math.min(1,(t-t0)/d);el.textContent=Math.max(1,Math.round(to*(1-Math.pow(1-k,3))));if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
const io=new IntersectionObserver(es=>es.forEach(x=>{if(!x.isIntersecting)return;x.target.classList.add('in');x.target.querySelectorAll('.count').forEach(count);io.unobserve(x.target)}),{threshold:.15});
els.forEach(e=>{if(!e.classList.contains('in'))io.observe(e);});})();
