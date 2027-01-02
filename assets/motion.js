// Scroll animations. Without this file, or with reduced motion on, every page shows in full and stays still.
(()=>{
if(!('IntersectionObserver'in window)||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const $=(s,r=document)=>[...r.querySelectorAll(s)],root=document.documentElement;
root.classList.add('mo');

// 1. Text and pictures rise in as they arrive, one after another
const rise='.band h2,.ph p,.pl li,.jobs>li,.txt>*,.win,.hist>.ht,.hist>p:not(.cap),.sh p,.contact p:not(.end),.mail,.contact .files,.sec>*,.next b';
$(rise).forEach(e=>{if(!e.closest('.sec>*:not(:scope)')||e.matches('.sec>*'))e.classList.add('rv')});
$('.sec .rv .rv').forEach(e=>e.classList.remove('rv'));

// 2. Each graphic draws itself
const groups='.time,.pick figure,.fly,.bands,.cells .dots,.mx tbody tr:not(.g)';
$(groups).forEach(g=>{g.classList.add('gr');
 const parts=g.matches('.time')?$(':scope>div:not(.yrs)',g):g.matches('.fly')?$('.fr',g):g.matches('.bands')?$('div',g):g.matches('tr')?$('td i',g):$('.dots i',g).length?$('.dots i',g):$('i',g);
 parts.forEach((p,i)=>p.style.setProperty('--i',i))});

// Numbers count up to their real value
const count=(el,ms,wait)=>{const full=el.textContent,m=full.match(/[\d,]+/);if(!m)return;
 const end=+m[0].replace(/,/g,''),set=v=>el.textContent=full.replace(m[0],Math.round(v).toLocaleString('en-CA'));
 let t0;set(0);const step=t=>{t0??=t+wait;const k=Math.min(1,Math.max(0,(t-t0)/ms));if(k<1){set(end*(1-(1-k)**3));requestAnimationFrame(step)}else el.textContent=full};
 requestAnimationFrame(step);setTimeout(()=>el.textContent=full,ms+wait+900)};

const io=new IntersectionObserver(list=>{let n=0;
 list.filter(e=>e.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top||a.boundingClientRect.left-b.boundingClientRect.left).forEach(({target:e})=>{io.unobserve(e);
  if(e.classList.contains('rv')){e.style.setProperty('--w',Math.min(n++,7)*85+'ms');e.classList.add('rv-on');setTimeout(()=>e.classList.remove('rv','rv-on'),1700)}
  else{e.classList.add('gr-on');
   if(e.matches('figure'))$('b',e).forEach(b=>count(b,900,150));
   if(e.matches('.fly'))$('em',e).forEach(b=>count(b,1000,+getComputedStyle(b.closest('.fr')).getPropertyValue('--i')*80));
   if(e.matches('.bands'))$('b',e).forEach((b,i)=>count(b,900,i*160));
   setTimeout(()=>e.classList.remove('gr','gr-on'),3200)}})},{rootMargin:'0px 0px -12% 0px'});
$('.rv,.gr').forEach(e=>io.observe(e));
})();
