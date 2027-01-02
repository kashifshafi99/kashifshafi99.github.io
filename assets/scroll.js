// Home page: the first scroll down builds each graphic while its section holds still. Each plays once and then stays finished,
// also when scrolling back up. Words and numbers are readable the whole time; only the graphics move.
// Without this file, or with reduced motion on, the page shows in full and stays still.
(()=>{
if(!('IntersectionObserver'in window)||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const $=(s,r=document)=>[...r.querySelectorAll(s)],one=(s,r=document)=>r.querySelector(s),root=document.documentElement;
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),part=(p,a,b)=>cl((p-a)/(b-a)),ease=k=>1-(1-k)**3,BAR=52;
root.classList.add('mo','sc');
try{
const rnd=i=>{const x=Math.sin(i*127.1+11.7)*43758.5453;return x-Math.floor(x)},top=e=>e.getBoundingClientRect().top;
let mob,vh,lastW,lastH;

// ---- What each graphic does at progress p, from 0 to 1 ----
const time=one('.time'),tb=$(':scope>div:not(.yrs)>i',time).map(i=>({i,l:parseFloat(i.style.left),w:parseFloat(i.style.width)}));
const head=document.createElement('u'),headY=document.createElement('b');head.append(headY);time.append(head);
const drawTime=p=>{const x=part(p,0,.92)*100;tb.forEach(b=>b.i.style.transform=`scaleX(${cl((x-b.l)/b.w)})`);
 head.style.transform=`translateX(${x}%)`;head.style.opacity=Math.min(part(p,.01,.05),1-part(p,.92,1));headY.textContent=Math.min(2026,Math.floor(2019.5+x*.075))};

// Pump failure: wells from across the field gather into the two weekly lists, then the ones that failed fill in
const figs=$('.pick figure').map((f,n)=>{const dots=$('.dots i',f);return{n,dots,on:dots.filter(d=>d.classList.contains('on'))}});
const pump=p=>figs.forEach(f=>{f.dots.forEach((d,i)=>{const s=i+f.n*25,k=ease(part(p,rnd(s+90)*.16,.42+rnd(s+90)*.08));
  d.style.transform=k<1?`translate(${((rnd(s)-.5)*innerWidth*.5*(1-k)).toFixed(1)}px,${((rnd(s+300)-.5)*vh*(mob?.4:.8)*(1-k)).toFixed(1)}px) scale(${(.55+.45*k).toFixed(3)})`:'';d.style.opacity=k<1?.25+.75*k:''});
 const n=Math.floor(part(p,.5,.96)*14+.001);f.on.forEach((d,i)=>d.classList.toggle('wait',i>=n))});

// SQL: each province's bars grow out from its name
const rows=$('.fly .fr').map(r=>$('i',r));
const sql=p=>rows.forEach((r,i)=>{const k=ease(part(p,i*.08,.44+i*.08));r.forEach(b=>b.style.transform=`scaleX(${k})`)});

// Risk scoring: the dashboard tilts up like a laptop lid, then the score bands fill
const win=one('.proj.risk .win'),bands=$('.bands div i');
const risk=p=>{const a=ease(part(p,0,.52));win.style.transform=a<1?`perspective(1300px) rotateX(${(46*(1-a)).toFixed(2)}deg) scale(${.84+.16*a})`:'';
 bands.forEach((b,i)=>b.style.transform=`scaleX(${ease(part(p,.44+i*.13,.66+i*.14))})`)};
// The incidents fall into their years, then the significant ones turn orange
const hist=p=>window.incidents&&incidents(part(p,0,.74),part(p,.7,.97));

// Breast cancer: start close up on a few cells, pull back to all 42, then mark the ones the model caught
const cells=one('.cells .dots'),cell=$('i',cells),caught=$('.on',cells);
const bc=p=>{const z=mob?1:1+3.4*(1-ease(part(p,0,.56)));cells.style.transform=z>1?`scale(${z.toFixed(4)})`:'';
 cell.forEach((c,i)=>{const k=mob?ease(part(p,i*.008,.16+i*.008)):1;c.style.transform=k<1?`scale(${.3+.7*k})`:''});
 const n=Math.round(3+part(p,.42,.96)*(caught.length-3));caught.forEach((d,i)=>d.classList.toggle('wait',i>=n))};

// ---- Layout: give each scene room to hold until it has played ----
const wrap=(el,full)=>{const t=document.createElement('div');t.className='trk';if(full)t.style.gridColumn='1/-1';el.before(t);t.append(el);return t};
const S=[{el:one('.xp'),g:time,len:.75,f:drawTime},{el:one('.proj.pump'),g:one('.pick'),len:.9,f:pump},{el:one('.proj.sql'),g:one('.fly'),len:.7,f:sql},{el:one('.proj.risk'),g:one('.proj.risk .viz'),len:.75,f:risk,split:1},{el:one('.proj.risk'),g:one('.hist'),len:.8,f:hist,split:1,full:1},{el:one('.proj.bc'),g:one('.cells'),len:.8,f:bc}];
S.forEach(s=>{s.t=wrap(s.g,s.full);s.in=one('.in',s.el)});
const txt=one('.proj.risk .txt');wrap(txt).style.alignSelf='stretch';
function layout(){mob=innerWidth<=860;vh=innerHeight;lastW=innerWidth;lastH=vh;root.classList.toggle('mob',mob);
 S.forEach(s=>{s.el.style.height=s.el.style.paddingTop=s.in.style.top=s.t.style.height=s.g.style.top='';s.in.classList.remove('pin');s.g.classList.remove('pin')});txt.style.cssText='';
 S.forEach(s=>{const x=s.extra=s.done?0:Math.round(vh*s.len*(mob?.72:1)),ih=s.in.offsetHeight;
  if(!s.split&&!mob&&ih<vh-BAR-36){const T=Math.round((vh+BAR-ih)/2);s.mode='all';s.el.style.paddingTop=T+'px';s.el.style.height=vh+x+'px';s.in.style.top=T+'px';s.in.classList.add('pin')}
  else{const gh=s.g.offsetHeight;if(gh<vh-BAR-16){s.mode='part';s.top=Math.round((vh+BAR-gh)/2);s.t.style.height=gh+x+'px';s.g.style.top=s.top+'px';s.g.classList.add('pin');
    if(s.split&&!s.full&&!mob){const d=Math.max(0,Math.round((gh-txt.offsetHeight)/2));txt.style.cssText=`position:sticky;margin-top:${d}px;top:${s.top+d}px`}}
   else s.mode='free'}});
 trs.forEach(r=>{r.y=r.tr.offsetTop;const t0=r.d.length?r.tr.cells[1].offsetLeft:0;r.d.forEach(d=>d.x=d.e.parentNode.offsetLeft-t0+46)})}
const at=s=>{if(s.mode=='all')return cl((-top(s.el)+vh*.3)/(vh*.3+s.extra*.86));
 const r=top(s.t);if(s.mode=='part')return cl((s.top-r+vh*.3)/(vh*.3+s.extra*.86));return cl((vh*.85-r)/(vh*.8))};

// ---- Sections without a hold ease into place, once ----
const table=one('.mx'),trs=$('.mx tbody tr:not(.g)').map(tr=>({tr,d:$('td i',tr).map(e=>({e}))}));
const ph=one('.ph'),phh=one('h2',ph),pls=$('.pl li',ph),edu=$('.exp .jobs>li'),con=one('.contact'),conh=one('h2',con),mail=one('.mail',con),hero=one('.hero');
const up=(e,k,d)=>e.style.transform=k<1?`translateY(${(d*(1-k)).toFixed(1)}px)`:'';
const free=[
 {t:()=>cl((vh-top(ph))/(vh*.6)),f:p=>{const k=ease(p);phh.style.transform=k<1?`scale(${1+(mob?.8:1.1)*(1-k)})`:'';pls.forEach((l,i)=>up(l,ease(part(p,.3+i*.1,.7+i*.1)),30))}},
 ...edu.map((e,j)=>({t:()=>cl((vh-top(e.parentNode)-(mob?e.offsetTop-e.parentNode.offsetTop:j*vh*.07))/(vh*.34)),f:p=>up(e,ease(p),80)})),
 {t:()=>cl((vh-top(con))/Math.min(con.offsetHeight,vh*.8)),f:p=>{const k=ease(part(p,.1,.95));conh.style.transform=k<1?`scale(${.76+.24*k})`:'';up(mail,k,40)}},
 ...trs.map(r=>({t:()=>cl((vh*.99-tt-r.y)/(vh*.24)),f:p=>{const k=ease(p);r.d.forEach(({e,x})=>e.style.transform=k<1?`translateX(${(-x*(1-k)).toFixed(1)}px) scale(${(.3+.7*k).toFixed(3)})`:'')}}))];
let tt=0;

// Words beside the graphics slide the last few pixels into place, fully readable
$('.xp h2,.about p,.proj .txt>*,.sh>*,.exp h2').forEach(e=>e.classList.add('rv'));
const io=new IntersectionObserver(l=>{let n=0;l.forEach(({target:e,isIntersecting:v})=>{if(!v)return;io.unobserve(e);e.style.setProperty('--w',Math.min(n++,5)*50+'ms');e.classList.add('rv-on');setTimeout(()=>e.classList.remove('rv','rv-on'),1400)})});

// Menu that follows, with a line that fills
const bar=document.createElement('div');bar.className='bar';const nav=one('.hero nav').cloneNode(true),line=document.createElement('i');nav.setAttribute('aria-label','Sections');bar.append(nav,line);document.body.append(bar);
const links=$('a[href^="#"]',nav).map(a=>({a,el:one(a.getAttribute('href'))})).filter(l=>l.el);

const all=[...S,...free];S.forEach(s=>s.t0=()=>at(s));free.forEach(s=>s.t0=s.t);all.forEach(s=>s.m=0);
// Play the rest by itself, without waiting for the scroll
const finish=s=>{if(s.p!==1)s.auto=true};
// (A pause in scrolling does this too, for any graphic that is on screen)
layout();$('.rv').forEach(e=>io.observe(e));
let busy=false,last=0,lastY=scrollY,rise=0,idle,rest,restY,touch=false;
function frame(now){const dt=Math.min(64,now-last||16);last=now;tt=top(table);let more=false;
 const want=all.map(s=>s.p===1?1:s.t0()),y=scrollY,max=root.scrollHeight-innerHeight,hb=hero.getBoundingClientRect().bottom,lr=links.map(l=>l.el.getBoundingClientRect());
 // Turning back part way: whatever has started completes, so nothing is ever left half built above or on screen
 rise=y<lastY?rise+lastY-y:0;lastY=y;if(rise>6)all.forEach(s=>{if(s.m>0)finish(s)});
 const g=1-Math.exp(-dt/75);
 all.forEach((s,i)=>{if(s.p===1)return;s.m=Math.max(s.m,want[i]);const was=s.p;
  if(s.p===undefined)s.p=s.m;else if(s.auto){s.p=Math.min(1,s.p+dt/900);more=s.p<1||more}else if(s.m-s.p<.002)s.p=s.m;else{s.p+=(s.m-s.p)*g;more=true}
  if(s.p!==was)s.f(s.p)});
 bar.classList.toggle('show',hb<60);line.style.transform=`scaleX(${max>0?cl(y/max):0})`;
 let cur=null;links.forEach((l,i)=>{if(lr[i].top<vh*.4&&lr[i].bottom>vh*.2)cur=l});if(max-y<4)cur=links[links.length-1];links.forEach(l=>l===cur?l.a.setAttribute('aria-current','true'):l.a.removeAttribute('aria-current'));
 clearTimeout(idle);idle=setTimeout(settle,180);if(y!==restY){restY=y;clearTimeout(rest);rest=setTimeout(()=>{all.forEach(s=>{if(s.m>.04||s.g&&top(s.t)<vh*.62)finish(s)});ask()},650)}
 if(more)requestAnimationFrame(frame);else busy=false}
const ask=()=>{if(!busy){busy=true;last=performance.now();requestAnimationFrame(frame)}};
// Once a scene has played and is above the screen, give its holding room back, so scrolling up is an ordinary scroll
function relay(){const y=scrollY,a=top(con)+y;layout();scrollTo({top:y+top(con)+scrollY-a,behavior:'instant'});lastY=scrollY;rise=0}
function settle(){if(touch)return;let any=false;S.forEach(s=>{if(s.p===1&&!s.done&&(s.mode=='all'?s.el:s.t).getBoundingClientRect().bottom<0)any=s.done=true});if(any){relay();ask()}}
addEventListener('touchstart',()=>{touch=true},{passive:true});['touchend','touchcancel'].forEach(t=>addEventListener(t,()=>{touch=false;clearTimeout(idle);idle=setTimeout(settle,400)},{passive:true}));
addEventListener('scroll',ask,{passive:true});
// Phones change height as the address bar hides; only lay out again when it is a real change
const redraw=()=>all.forEach(s=>s.f(s.p??0));
addEventListener('resize',()=>{if(innerWidth!==lastW||Math.abs(innerHeight-lastH)>(matchMedia('(pointer:coarse)').matches?160:4)){const k=scrollY/Math.max(1,root.scrollHeight);layout();redraw();scrollTo({top:k*root.scrollHeight,behavior:'instant'});lastY=scrollY}ask()});
document.fonts?.ready.then(()=>{layout();ask();if(location.hash)go(location.hash,'instant')});addEventListener('load',()=>{if(location.hash)go(location.hash,'instant')});

// Links land where the section is settled, and its graphic completes by itself
function go(h,behavior){let el;try{el=one(h)}catch{return false}if(!el||!el.closest('main,.contact'))return false;const s=S.find(s=>s.el===el);let y=top(el)+scrollY;
 if(s&&s.mode=='all')y+=s.extra*.88;else if(s&&s.split&&!mob&&s.mode=='part')y=top(s.t)+scrollY-s.top+s.extra*.88;else y-=BAR;
 S.forEach(s=>{if(s.el===el)finish(s)});scrollTo({top:y,behavior});ask();return el}
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||e.metaKey||e.ctrlKey||e.shiftKey)return;const el=go(a.getAttribute('href'),'smooth');if(el){e.preventDefault();history.pushState(null,'',a.getAttribute('href'));el.tabIndex=-1;el.focus({preventScroll:true})}});
addEventListener('popstate',()=>{if(location.hash)go(location.hash,'instant')});
// On paper everything is finished
addEventListener('beforeprint',()=>all.forEach(s=>s.f(1)));addEventListener('afterprint',redraw);
ask();
}catch(e){root.classList.remove('mo','sc');throw e}
})();
