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

const io=new IntersectionObserver(list=>{let n=0;
 list.filter(e=>e.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top||a.boundingClientRect.left-b.boundingClientRect.left).forEach(({target:e})=>{io.unobserve(e);
  if(e.classList.contains('rv')){e.style.setProperty('--w',Math.min(n++,7)*85+'ms');e.classList.add('rv-on');setTimeout(()=>e.classList.remove('rv','rv-on'),1700)}
  else{e.classList.add('gr-on');
   setTimeout(()=>e.classList.remove('gr','gr-on'),3200)}})},{rootMargin:'0px 0px -12% 0px'});
$('.rv,.gr').forEach(e=>io.observe(e));
})();
