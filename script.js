'use strict';
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
const small=()=>innerWidth<700;
const safe=fn=>{try{fn()}catch(e){console.warn('NEXORA:',e.message)}};

safe(function loader(){
  const l=$('#loader'),hide=()=>l.classList.add('done');
  addEventListener('load',()=>setTimeout(hide,reduce?0:900));setTimeout(hide,3000);
  $('#year').textContent=new Date().getFullYear();
});

safe(function nav(){
  const b=$('#burger'),m=$('#menu');
  const set=o=>{m.classList.toggle('open',o);b.setAttribute('aria-expanded',o);document.body.style.overflow=o&&innerWidth<900?'hidden':''};
  b.addEventListener('click',()=>set(!m.classList.contains('open')));
  $$('a',m).forEach(a=>a.addEventListener('click',()=>set(false)));
  addEventListener('keydown',e=>e.key==='Escape'&&set(false));
  addEventListener('resize',()=>innerWidth>=900&&set(false));
  const links=$$('a:not(.btn)',m);
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(l=>l.classList.toggle('active',l.hash==='#'+e.target.id))}),{rootMargin:'-45% 0px -50%'});
  ['home','about','services','projects','contact'].forEach(id=>io.observe($('#'+id)));
});

safe(function reveal(){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
  $$('.reveal').forEach(el=>io.observe(el));
});

safe(function counters(){
  const io=new IntersectionObserver(es=>es.forEach(e=>{
    if(!e.isIntersecting)return;io.unobserve(e.target);
    const el=e.target,end=+el.dataset.count,suf=el.dataset.suffix||'',t0=performance.now(),dur=reduce?1:1800;
    (function tick(t){const p=Math.min((t-t0)/dur,1);el.textContent=Math.round(end*(1-Math.pow(1-p,3)))+suf;if(p<1)requestAnimationFrame(tick)})(t0);
  }),{threshold:.6});
  $$('[data-count]').forEach(el=>io.observe(el));
});

safe(function scrollFx(){
  const bar=$('#progress'),top=$('#totop'),tl=$('#timeline'),par=$$('[data-speed]');let busy=false;
  const upd=()=>{
    const y=scrollY,max=document.documentElement.scrollHeight-innerHeight;
    bar.style.transform=`scaleX(${max>0?y/max:0})`;top.classList.toggle('show',y>600);
    if(tl){const r=tl.getBoundingClientRect();tl.style.setProperty('--tl',Math.min(Math.max((innerHeight*.75-r.top)/r.height,0),1))}
    if(!reduce&&!small())par.forEach(el=>{const r=el.parentElement.getBoundingClientRect();el.style.transform=`translateY(${(r.top-innerHeight/2)*el.dataset.speed}px)`});
    busy=false;
  };
  addEventListener('scroll',()=>{if(!busy){busy=true;requestAnimationFrame(upd)}},{passive:true});upd();
  top.addEventListener('click',()=>scrollTo({top:0,behavior:reduce?'auto':'smooth'}));
});

safe(function particles(){
  if(reduce||small())return;
  const cv=$('#particles'),x=cv.getContext('2d');let w,h,ps=[];
  const size=()=>{w=cv.width=innerWidth;h=cv.height=innerHeight;ps=Array.from({length:45},()=>({x:Math.random()*w,y:Math.random()*h,r:Math.random()*1.6+.4,vx:(Math.random()-.5)*.25,vy:-Math.random()*.3-.05,c:Math.random()>.5?'0,212,255':'124,58,237'}))};
  size();addEventListener('resize',size);
  (function draw(){
    if(!document.hidden){x.clearRect(0,0,w,h);ps.forEach(p=>{p.x+=p.vx;p.y+=p.vy;if(p.y<-5){p.y=h+5;p.x=Math.random()*w}x.beginPath();x.arc(p.x,p.y,p.r,0,6.283);x.fillStyle=`rgba(${p.c},.6)`;x.fill()})}
    requestAnimationFrame(draw);
  })();
});

safe(function pointerFx(){
  if(!fine||reduce)return;
  const dot=$('#cDot'),glow=$('#cGlow'),orb=$('#orb');let mx=innerWidth/2,my=innerHeight/2,gx=mx,gy=my;
  addEventListener('mousemove',e=>{
    mx=e.clientX;my=e.clientY;dot.style.transform=`translate(${mx-4}px,${my-4}px)`;
    orb.style.setProperty('--ox',(mx/innerWidth-.5)*40+'px');orb.style.setProperty('--oy',(my/innerHeight-.5)*40+'px');
  },{passive:true});
  (function loop(){gx+=(mx-gx)*.12;gy+=(my-gy)*.12;glow.style.transform=`translate(${gx-160}px,${gy-160}px)`;requestAnimationFrame(loop)})();
  $$('[data-magnetic]').forEach(el=>{
    el.addEventListener('mousemove',e=>{const r=el.getBoundingClientRect();el.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.25}px,${(e.clientY-r.top-r.height/2)*.35}px)`});
    el.addEventListener('mouseleave',()=>el.style.transform='');
  });
  $$('[data-tilt]').forEach(el=>{
    el.addEventListener('mousemove',e=>{const r=el.getBoundingClientRect();el.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*14+'deg');el.style.setProperty('--rx',-((e.clientY-r.top)/r.height-.5)*14+'deg')});
    el.addEventListener('mouseleave',()=>{el.style.setProperty('--rx','0deg');el.style.setProperty('--ry','0deg')});
  });
});

safe(function slider(){
  const track=$('#track'),n=track.children.length,dots=$('#dots'),s=$('#slider');let i=0,timer;
  const go=(k,user)=>{i=(k+n)%n;track.style.transform=`translateX(-${i*100}%)`;$$('button',dots).forEach((d,j)=>{d.classList.toggle('on',j===i);d.setAttribute('aria-current',j===i)});if(user)restart()};
  const restart=()=>{clearInterval(timer);if(!reduce)timer=setInterval(()=>go(i+1),6000)};
  for(let k=0;k<n;k++){const b=document.createElement('button');b.setAttribute('aria-label','Go to testimonial '+(k+1));b.addEventListener('click',()=>go(k,true));dots.appendChild(b)}
  $('#prev').addEventListener('click',()=>go(i-1,true));$('#next').addEventListener('click',()=>go(i+1,true));
  s.addEventListener('mouseenter',()=>clearInterval(timer));s.addEventListener('mouseleave',restart);
  let sx=0;s.addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});
  s.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>50)go(i+(d<0?1:-1),true)});
  go(0);restart();
});

safe(function form(){
  const f=$('#cform'),st=$('#status'),re=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const rules={
    name:v=>v.trim().length>=2||'Please enter your name (2+ characters).',
    email:v=>re.test(v)||'Please enter a valid email address.',
    message:v=>v.trim().length>=10||'Message should be at least 10 characters.'
  };
  f.addEventListener('submit',e=>{
    e.preventDefault();let first=null,err='';
    Object.keys(rules).forEach(k=>{const el=f.elements[k],r=rules[k](el.value);el.classList.toggle('bad',r!==true);el.setAttribute('aria-invalid',r!==true);if(r!==true&&!first){first=el;err=r}});
    if(first){st.className='status full err';st.textContent=err;first.focus();return}
    st.className='status full ok';st.textContent='Looks good! (Demo only: no message was actually sent. Connect a backend or form service to deliver it.)';f.reset();
  });
  $$('input,textarea',f).forEach(el=>el.addEventListener('input',()=>el.classList.remove('bad')));
});
