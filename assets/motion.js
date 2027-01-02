// Scroll animations. Without this file, or with reduced motion on, every page shows in full and stays still.
(()=>{
if(!('IntersectionObserver'in window)||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const $=(s,r=document)=>[...r.querySelectorAll(s)],root=document.documentElement,home=document.querySelector('main #experience');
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

// 3. A slim menu follows the reader, with a line that fills as they go
let bar,line,links=[];
if(home){bar=document.createElement('div');bar.className='bar';
 const nav=document.querySelector('.hero nav').cloneNode(true);nav.classList.remove('rv');nav.setAttribute('aria-label','Sections');line=document.createElement('i');bar.append(nav,line);document.body.append(bar);
 links=$('a[href^="#"]',nav).map(a=>({a,el:document.querySelector(a.getAttribute('href'))})).filter(l=>l.el)}

// 4. The introduction lights up word by word
const words=[];
$('.about p').forEach(p=>{const w=document.createTreeWalker(p,NodeFilter.SHOW_TEXT),t=[];while(w.nextNode())t.push(w.currentNode);
 t.forEach(n=>{const f=document.createDocumentFragment();n.data.split(/(\s+)/).forEach(s=>{if(/\S/.test(s)){const x=document.createElement('span');x.className='wd';x.textContent=s;words.push(x);f.append(x)}else f.append(s)});n.replaceWith(f)})});

// 5. Each section drifts a little slower than the page, so the next one slides over it
const secs=$('.band').filter(s=>s.querySelector(':scope>.in')&&!s.matches('.contact,.body,.next')).map(s=>({s,i:s.querySelector(':scope>.in'),y:0}));
const about=document.querySelector('.about'),hero=document.querySelector('.hero');
let lit=-1,busy=false;
const frame=()=>{busy=false;const vh=innerHeight,y=scrollY,max=root.scrollHeight-vh;
 const r=secs.map(o=>o.s.getBoundingClientRect()),a=about&&about.getBoundingClientRect(),hb=hero&&hero.getBoundingClientRect().bottom,lt=links.map(l=>l.el.getBoundingClientRect());
 secs.forEach((o,k)=>{const gone=Math.min(vh,Math.max(0,vh-r[k].bottom)),v=r[k].bottom<-20||r[k].top>vh?o.y:Math.round(gone*.1*10)/10;if(v!==o.y){o.y=v;o.i.style.transform=v?`translate3d(0,${v}px,0)`:''}});
 if(a&&words.length){const k=Math.min(1,Math.max(0,(vh*.92-a.top)/(Math.min(a.height,vh*.9)*.55+vh*.22))),n=Math.round(k*words.length);if(n>lit){for(let i=Math.max(0,lit);i<n;i++)words[i].classList.add('lit');lit=n}}
 if(bar){bar.classList.toggle('show',hb<60);line.style.transform=`scaleX(${max>0?Math.min(1,y/max):0})`;
  let cur=null;links.forEach((l,i)=>{if(lt[i].top<vh*.4&&lt[i].bottom>vh*.2)cur=l});if(max-y<4)cur=links[links.length-1];links.forEach(l=>{l===cur?l.a.setAttribute('aria-current','true'):l.a.removeAttribute('aria-current')})}};
const ask=()=>{if(!busy){busy=true;requestAnimationFrame(frame)}};
addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);frame();
})();
