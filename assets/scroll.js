// Home page: scrolling drives every graphic, forwards and backwards. Sections hold still while their graphic builds.
// Without this file, or with reduced motion on, the page shows in full and stays still.
(()=>{
if(!('IntersectionObserver'in window)||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const $=(s,r=document)=>[...r.querySelectorAll(s)],one=(s,r=document)=>r.querySelector(s),root=document.documentElement;
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),part=(p,a,b)=>cl((p-a)/(b-a)),ease=k=>1-(1-k)**3,BAR=52;
root.classList.add('mo','sc');
try{

// Numbers: the moving figure is for the eye, the real value stays there for screen readers
const num=el=>{const full=el.textContent,m=full.match(/[\d,]+/),end=+m[0].replace(/,/g,''),sr=document.createElement('span');sr.className='sr';sr.textContent=full;el.before(sr);el.setAttribute('aria-hidden','true');
 let was=end;return v=>{v=Math.round(v);if(v!==was){was=v;el.textContent=full.replace(m[0],v.toLocaleString('en-CA'))}}};
const numTo=el=>{const end=+el.textContent.match(/[\d,]+/)[0].replace(/,/g,''),f=num(el);return k=>f(end*k)};
const rnd=i=>{const x=Math.sin(i*127.1+11.7)*43758.5453;return x-Math.floor(x)};
const move=(e,t,o)=>{e.style.transform=t;if(o!==undefined)e.style.opacity=o};

// ---- What each graphic does at progress p, from 0 to 1 ----
const xp=one('.xp'),time=one('.time'),tb=$(':scope>div:not(.yrs)',time).map(d=>({i:one('i',d),s:one('span',d),l:parseFloat(one('i',d).style.left),w:parseFloat(one('i',d).style.width)}));
const head=document.createElement('u'),headY=document.createElement('b');head.append(headY);time.append(head);
const jobs=$('.jobs>li',xp),owner=[3,2,1];
const drawTime=p=>{const x=part(p,0,.92)*100;tb.forEach(b=>{const k=cl((x-b.l)/b.w);b.i.style.transform=`scaleX(${k})`;b.s.style.opacity=part(k,.05,.5)});
 head.style.transform=`translateX(${x}%)`;head.style.opacity=Math.min(part(p,.01,.05),1-part(p,.92,1));headY.textContent=Math.min(2026,Math.floor(2019.5+x*.075));
 jobs.forEach((j,i)=>j.classList.toggle('dim',whole.has(xp)&&x<tb[owner[i]].l))};

// Pump failure: wells from across the field gather into the two weekly lists, then the ones that failed fill in
const figs=$('.pick figure').map((f,n)=>{const dots=$('.dots i',f),on=dots.filter(d=>d.classList.contains('on'));return{n,dots,on,c:num(one('b',f))}});
const caps=$('.pick figcaption,.pick .note');
const pump=p=>{caps.forEach(c=>c.style.opacity=part(p,.3,.5));figs.forEach(f=>{f.dots.forEach((d,i)=>{const s=i+f.n*25,k=ease(part(p,rnd(s+90)*.16,.42+rnd(s+90)*.08));
  move(d,k<1?`translate(${((rnd(s)-.5)*innerWidth*.5*(1-k)).toFixed(1)}px,${((rnd(s+300)-.5)*innerHeight*(mob?.5:.95)*(1-k)).toFixed(1)}px) scale(${(.55+.45*k).toFixed(3)})`:'',k<1?.3+.7*k:'')});
 const look=part(p,.52,.96)*14,n=Math.min(f.on.length,Math.floor(look+.001));f.on.forEach((d,i)=>d.classList.toggle('wait',i>=n));f.c(n)})};

// SQL: the two datasets come in from either side and join on the province
const rows=$('.fly .fr').map(r=>({n:one('.n',r),s:['.l','.r'].map((q,j)=>{const h=one(q,r),em=one('em',h);return{h,i:one('i',h),em,c:numTo(em),d:j?1:-1}})})),fh=$('.fh b');
const sql=p=>{fh.forEach((b,j)=>{const k=ease(part(p,0,.3));move(b,`translateX(${(j?1:-1)*90*(1-k)}px)`,k)});
 rows.forEach((r,i)=>{const k=ease(part(p,.06+i*.075,.46+i*.075));r.n.style.opacity=.25+.75*k;r.s.forEach(s=>{s.i.style.transform=`scaleX(${k})`;s.em.style.transform=`translateX(${-s.d*s.w*(1-k)}px)`;s.em.style.opacity=part(k,0,.15);s.c(k)})})};

// Risk scoring: the dashboard tilts up like a laptop lid, then the score bands fill
const win=one('.proj.risk .win'),bands=$('.bands div').map(d=>({i:one('i',d),c:numTo(one('b',d))})),bt=one('.bands p');
const risk=p=>{const a=ease(part(p,0,.52));move(win,a<1?`perspective(1300px) rotateX(${(52*(1-a)).toFixed(2)}deg) scale(${.8+.2*a})`:'');bt.style.opacity=part(p,.36,.5);
 bands.forEach((b,i)=>{const k=ease(part(p,.44+i*.13,.66+i*.14));b.i.style.transform=`scaleX(${k})`;b.c(k)})};
// The incidents fall into their years, then the significant ones turn orange
const hist=p=>window.incidents&&incidents(part(p,0,.74),part(p,.7,.97));

// Breast cancer: start close up on one cell, pull back to all 42, then mark the ones the model caught
const cells=one('.cells .dots'),caught=$('.on',cells),cn=one('.cells .note');
const bc=p=>{const a=ease(part(p,0,.56)),z=1+(mob?2.6:4.2)*(1-a);move(cells,z>1?`scale(${z.toFixed(4)})`:'');cn.style.opacity=part(p,.46,.6);
 const n=Math.round(3+part(p,.42,.96)*(caught.length-3));caught.forEach((d,i)=>d.classList.toggle('wait',i>=n))};

// ---- Layout: give each scene room to hold ----
const whole=new Map(),tracks=[];let mob,vh,lastW,lastH,scenes=[];
const wrap=(el,full)=>{const t=document.createElement('div');t.className='trk';if(full)t.style.gridColumn='1/-1';el.before(t);t.append(el);return t};
const S=[{el:xp,g:time,len:.95,f:drawTime},{el:one('.proj.pump'),g:one('.pick'),len:1,f:pump},{el:one('.proj.sql'),g:one('.fly'),len:.85,f:sql},{el:one('.proj.risk'),g:one('.proj.risk .viz'),len:.85,f:risk,split:1},{el:one('.proj.risk'),g:one('.hist'),len:.95,f:hist,split:1,full:1},{el:one('.proj.bc'),g:one('.cells'),len:.95,f:bc}];
S.forEach(s=>{s.t=wrap(s.g,s.full);s.in=one('.in',s.el)});
const txt=one('.proj.risk .txt');wrap(txt).style.alignSelf='stretch';
function layout(){mob=innerWidth<=860;vh=innerHeight;lastW=innerWidth;lastH=vh;whole.clear();root.classList.toggle('mob',mob);
 S.forEach(s=>{s.el.style.height=s.el.style.paddingTop=s.in.style.top=s.in.style.transform=s.in.style.opacity=s.t.style.height=s.g.style.top='';s.in.classList.remove('pin');s.g.classList.remove('pin')});txt.style.cssText='';
 S.forEach(s=>{const x=s.extra=Math.round(vh*s.len*(mob?.72:1)),ih=s.in.offsetHeight;
  if(!s.split&&!mob&&ih<vh-BAR-36){const T=Math.round((vh+BAR-ih)/2);s.mode='all';s.top=0;s.el.style.paddingTop=T+'px';s.el.style.height=vh+x+'px';s.in.style.top=T+'px';s.in.classList.add('pin');whole.set(s.el,s)}
  else{const gh=s.g.offsetHeight;if(gh<vh-BAR-16){s.mode='part';s.top=Math.round((vh+BAR-gh)/2);s.t.style.height=gh+x+'px';s.g.style.top=s.top+'px';s.g.classList.add('pin');
    if(s.split&&!s.full&&!mob){const d=Math.max(0,Math.round((gh-txt.offsetHeight)/2));txt.style.cssText=`position:sticky;margin-top:${d}px;top:${s.top+d}px`}}
   else s.mode='free'}});
 rows.forEach(r=>r.s.forEach(s=>s.w=s.i.offsetWidth));
 trs.forEach(r=>{r.y=r.tr.offsetTop;const t0=r.d.length?r.tr.cells[1].offsetLeft:0;r.d.forEach(d=>d.x=d.e.parentNode.offsetLeft-t0+46)})}
const at=s=>{if(s.mode=='all'){const r=s.el.getBoundingClientRect().top;return cl((-r+vh*.3)/(vh*.3+s.extra*.86))}
 const r=s.t.getBoundingClientRect().top;if(s.mode=='part')return cl((s.top-r+vh*.3)/(vh*.3+s.extra*.86));return cl((vh*.85-r)/(vh*.8))};

// ---- Sections without a hold still move with the scroll ----
const table=one('.mx'),trs=$('.mx tbody tr:not(.g)').map(tr=>({tr,d:$('td i',tr).map(e=>({e}))}));
const ph=one('.ph'),phh=one('h2',ph),phr=one('.in>div',ph),pls=$('.pl li',ph);
const edu=$('.exp .jobs>li'),con=one('.contact'),hero=one('.hero'),hin=one('.hero .in'),about=one('.about');
const words=[];$('p',about).forEach(p=>{const w=document.createTreeWalker(p,NodeFilter.SHOW_TEXT),t=[];while(w.nextNode())t.push(w.currentNode);
 t.forEach(n=>{const f=document.createDocumentFragment();n.data.split(/(\s+)/).forEach(s=>{if(/\S/.test(s)){const x=document.createElement('span');x.className='wd';x.textContent=s;words.push(x);f.append(x)}else f.append(s)});n.replaceWith(f)})});
const top=e=>e.getBoundingClientRect().top;
const free=[
 {t:()=>cl(scrollY/hero.offsetHeight),f:p=>move(hin,p?`translateY(${(p*hero.offsetHeight*.3).toFixed(1)}px) scale(${1-.14*p})`:'',1-cl(p*1.15))},
 {t:()=>{const r=about.getBoundingClientRect();return cl((vh*.88-r.top)/(Math.min(r.height,vh*.9)*.6+vh*.16))},f:p=>{const n=Math.round(p*words.length);words.forEach((w,i)=>w.classList.toggle('lit',i<n))}},
 {t:()=>cl((vh-top(ph))/(vh*.62)),f:p=>{const k=ease(p);move(phh,k<1?`scale(${1+(mob?.9:1.5)*(1-k)})`:'',.15+.85*k);move(phr,'',part(p,.45,.75));pls.forEach((l,i)=>{const q=ease(part(p,.45+i*.08,.76+i*.08));move(l,q<1?`translateY(${40*(1-q)}px)`:'',q)})}},
 ...edu.map((e,j)=>({t:()=>cl((vh-e.parentNode.getBoundingClientRect().top-(mob?e.offsetTop-e.parentNode.offsetTop:j*vh*.07))/(vh*.34)),f:p=>{const k=ease(p);move(e,k<1?`translateY(${90*(1-k)}px)`:'',k)}})),
 {t:()=>cl((vh-top(con))/Math.min(con.offsetHeight,vh*.8)),f:p=>{const k=ease(part(p,.15,.95));move(one('h2',con),k<1?`translateY(${50*(1-k)}px) scale(${.72+.28*k})`:'',k);const q=ease(part(p,.35,1));move(one('.mail',con),q<1?`translateX(${(mob?40:120)*(1-q)}px)`:'',q)}},
 ...trs.map(r=>({t:()=>cl((vh*.97-tt-r.y)/(vh*.36)),f:p=>{const k=ease(p);r.tr.cells[0].style.opacity=.2+.8*k;r.d.forEach(d=>move(d.e,k<1?`translateX(${(-d.x*(1-k)).toFixed(1)}px) scale(${(.3+.7*k).toFixed(3)})`:'',part(p,0,.25)))}}))];
let tt=0;

// Words that sit beside the graphics rise in once
$('.xp h2,.proj .txt>*,.hist>.ht,.hist>p:not(.cap),.sh>*,.exp h2,.contact .files').forEach(e=>e.classList.add('rv'));
const io=new IntersectionObserver(l=>{let n=0;l.forEach(({target:e,isIntersecting:v})=>{if(!v)return;io.unobserve(e);e.style.setProperty('--w',Math.min(n++,7)*80+'ms');e.classList.add('rv-on');setTimeout(()=>e.classList.remove('rv','rv-on'),1700)})},{rootMargin:'0px 0px -10% 0px'});

// Menu that follows, with a line that fills
const bar=document.createElement('div');bar.className='bar';const nav=one('.hero nav').cloneNode(true),line=document.createElement('i');nav.setAttribute('aria-label','Sections');bar.append(nav,line);document.body.append(bar);
const links=$('a[href^="#"]',nav).map(a=>({a,el:one(a.getAttribute('href'))})).filter(l=>l.el);

layout();$('.rv').forEach(e=>io.observe(e));
const all=[...S.map(s=>({t:()=>at(s),f:s.f})),...free];let busy=false,last=0;
function frame(now){const dt=Math.min(64,now-last||16);last=now;tt=table.getBoundingClientRect().top;let more=false;
 const want=all.map(s=>s.t()),y=scrollY,max=root.scrollHeight-innerHeight,hb=hero.getBoundingClientRect().bottom,lr=links.map(l=>l.el.getBoundingClientRect()),gone=[...whole.values()].map(s=>[s,cl((vh-s.el.getBoundingClientRect().bottom)/vh)]);
 const g=1-Math.exp(-dt/75);
 all.forEach((s,i)=>{const w=want[i];if(s.p===w)return;if(s.p===undefined||Math.abs(w-s.p)<.002)s.p=w;else{s.p+=(w-s.p)*g;more=true}s.f(s.p)});
 // A finished panel sinks back a little while the next one slides over it
 gone.forEach(([s,k])=>{if(s.g0!==k){s.g0=k;move(s.in,k?`translateY(${(k*vh*.28).toFixed(1)}px) scale(${1-.07*k})`:'',k?1-.5*k:'')}});
 bar.classList.toggle('show',hb<60);line.style.transform=`scaleX(${max>0?cl(y/max):0})`;
 let cur=null;links.forEach((l,i)=>{if(lr[i].top<vh*.4&&lr[i].bottom>vh*.2)cur=l});if(max-y<4)cur=links[links.length-1];links.forEach(l=>l===cur?l.a.setAttribute('aria-current','true'):l.a.removeAttribute('aria-current'));
 if(more)requestAnimationFrame(frame);else busy=false}
const ask=()=>{if(!busy){busy=true;last=performance.now();requestAnimationFrame(frame)}};
addEventListener('scroll',ask,{passive:true});
// Phones change height as the address bar hides; only lay out again when it is a real change
const again=()=>{const keep=scrollY/Math.max(1,root.scrollHeight);layout();all.forEach(s=>s.p=undefined);S.forEach(s=>s.g0=undefined);return keep};
addEventListener('resize',()=>{if(innerWidth!==lastW||Math.abs(innerHeight-lastH)>(matchMedia('(pointer:coarse)').matches?160:4)){const k=again();scrollTo({top:k*root.scrollHeight,behavior:'instant'})}ask()});
document.fonts?.ready.then(()=>{again();ask();if(location.hash)go(location.hash,'instant')});addEventListener('load',()=>{if(location.hash)go(location.hash,'instant')});

// Links land where the section is settled and its graphic is complete
function go(h,behavior){let el;try{el=one(h)}catch{return false}if(!el||!el.closest('main,.contact'))return false;const s=S.find(s=>s.el===el);let y=top(el)+scrollY;
 if(s&&s.mode=='all')y+=s.extra*.88;else if(s&&s.split&&!mob&&s.mode=='part')y=top(s.t)+scrollY-s.top+s.extra*.88;else y-=BAR;scrollTo({top:y,behavior});return el}
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||e.metaKey||e.ctrlKey||e.shiftKey)return;const el=go(a.getAttribute('href'),'smooth');if(el){e.preventDefault();history.pushState(null,'',a.getAttribute('href'));el.tabIndex=-1;el.focus({preventScroll:true})}});
addEventListener('popstate',()=>{if(location.hash)go(location.hash,'instant')});
// On paper everything is finished
addEventListener('beforeprint',()=>all.forEach(s=>s.f(s===free[0]?0:1)));addEventListener('afterprint',()=>{all.forEach(s=>s.p=undefined);ask()});
ask();
}catch(e){root.classList.remove('mo','sc');throw e}
})();
