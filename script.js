const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;

// Typing effect
const roles=["Web Developer (Fresher)","React & Firebase Builder","CSE (Data Science) Student","Google Student Ambassador"];
let r=0,c=0,del=false;const el=$("#typed");
(function type(){
  const w=roles[r];
  el.textContent=w.slice(0,c);
  if(reduce){el.textContent=roles[0];return}
  if(!del&&c++===w.length){del=true;return setTimeout(type,1400)}
  if(del&&c--===0){del=false;r=(r+1)%roles.length}
  setTimeout(type,del?35:75);
})();

// Scroll reveal (+ stagger for cards, counters)
const io=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return;
  e.target.classList.add("show");io.unobserve(e.target);
  e.target.querySelectorAll(".card,.tl-item").forEach((k,i)=>{k.style.transitionDelay=i*70+"ms"});
  e.target.querySelectorAll("[data-count]").forEach(count);
}),{threshold:.12});
$$(".reveal").forEach(e=>io.observe(e));
function count(n){
  const to=+n.dataset.count,d=+n.dataset.dec||0,t0=performance.now();
  if(reduce)return;
  (function f(t){const p=Math.min((t-t0)/1400,1),e=1-Math.pow(1-p,3);n.textContent=(to*e).toFixed(d);if(p<1)requestAnimationFrame(f)})(t0);
}

// Mobile menu
const menu=$("#menu"),burger=$("#burger");
burger.onclick=()=>burger.setAttribute("aria-expanded",menu.classList.toggle("open"));
menu.querySelectorAll("a").forEach(a=>a.onclick=()=>{menu.classList.remove("open");burger.setAttribute("aria-expanded","false")});

// Theme (remembered, respects system default)
const saved=localStorage.theme;
if(saved==="light")document.body.classList.add("light");
$("#theme").onclick=()=>{
  document.body.classList.toggle("light");
  localStorage.theme=document.body.classList.contains("light")?"light":"dark";
};

// Scroll progress, nav shadow
const bar=$("#progress"),nav=$(".nav");
addEventListener("scroll",()=>{
  const h=document.documentElement;
  bar.style.transform=`scaleX(${h.scrollTop/(h.scrollHeight-h.clientHeight||1)})`;
  nav.classList.toggle("scrolled",h.scrollTop>20);
},{passive:true});

// Active nav link
const links=$$("#menu a"),spy=new IntersectionObserver(es=>es.forEach(e=>{
  if(e.isIntersecting)links.forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+e.target.id));
}),{rootMargin:"-45% 0px -50% 0px"});
$$("main section[id]").forEach(s=>spy.observe(s));

// Cursor spotlight + card glow + 3D tilt
const spot=$("#spot");
addEventListener("pointermove",e=>{
  spot.style.opacity=1;spot.style.transform=`translate(${e.clientX}px,${e.clientY}px)`;
},{passive:true});
if(!reduce&&matchMedia("(hover:hover)").matches){
  $$(".card,.hero-card").forEach(k=>{
    k.addEventListener("pointermove",e=>{
      const b=k.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;
      k.style.setProperty("--mx",x+"px");k.style.setProperty("--my",y+"px");
      if(k.classList.contains("hero-card"))return;
      k.style.transform=`perspective(800px) rotateX(${(.5-y/b.height)*6}deg) rotateY(${(x/b.width-.5)*6}deg) translateY(-4px)`;
    });
    k.addEventListener("pointerleave",()=>{if(!k.classList.contains("hero-card"))k.style.transform=""});
  });
  // magnetic buttons
  $$(".btn").forEach(b=>{
    b.addEventListener("pointermove",e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.15}px,${(e.clientY-r.top-r.height/2)*.25-3}px)`});
    b.addEventListener("pointerleave",()=>b.style.transform="");
  });
}

// Contact form -> delivers to your inbox via Web3Forms (free). Paste your access key below.
const WEB3FORMS_KEY="96e803df-b515-436a-bb95-e1a787f34033";
$("#form").onsubmit=async e=>{
  e.preventDefault();
  const n=$("#name").value,m=$("#mail").value,t=$("#msg").value,T=$("#toast"),btn=e.target.querySelector("button");
  const say=(s,ok=true)=>{T.textContent=s;T.style.color=ok?"#34a853":"#ea4335";T.classList.add("show");setTimeout(()=>T.classList.remove("show"),6000)};
  if(WEB3FORMS_KEY.startsWith("PASTE")){ // fallback until key is set
    location.href=`mailto:lellasrinivas55@gmail.com?subject=${encodeURIComponent("Portfolio message from "+n)}&body=${encodeURIComponent(t+"\n\nFrom: "+n+" ("+m+")")}`;
    return say("Opening your email app…");
  }
  btn.disabled=true;btn.textContent="Sending…";
  try{
    const r=await fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},
      body:JSON.stringify({access_key:WEB3FORMS_KEY,subject:"New portfolio message from "+n,name:n,email:m,message:t,from_name:"Portfolio Website"})});
    const d=await r.json();
    if(!d.success)throw 0;
    say("✓ Message sent! I'll get back to you soon.");e.target.reset();
  }catch{say("Couldn't send. Please email me at lellasrinivas55@gmail.com",false)}
  btn.disabled=false;btn.textContent="Send Message";
};
$("#year").textContent=new Date().getFullYear();

// ===== v3 effects =====
if(!reduce){
  // particle constellation in Google colours
  const cv=document.createElement('canvas');cv.id='fx';document.body.prepend(cv);
  const x=cv.getContext('2d'),cols=['#4285f4','#ea4335','#fbbc05','#34a853'];let W,H,ps=[],m={x:-999,y:-999};
  const size=()=>{W=cv.width=innerWidth;H=cv.height=innerHeight;ps=Array.from({length:Math.min(70,W/18|0)},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.4,vy:(Math.random()-.5)*.4,c:cols[Math.random()*4|0],r:Math.random()*1.8+.8}))};
  size();addEventListener('resize',size);addEventListener('pointermove',e=>{m.x=e.clientX;m.y=e.clientY});
  (function draw(){
    x.clearRect(0,0,W,H);
    ps.forEach((p,i)=>{
      p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
      const dx=m.x-p.x,dy=m.y-p.y,d=Math.hypot(dx,dy);
      if(d<140){p.x-=dx*.01;p.y-=dy*.01;x.strokeStyle=p.c;x.globalAlpha=(1-d/140)*.5;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(m.x,m.y);x.stroke()}
      x.globalAlpha=.7;x.fillStyle=p.c;x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill();
      for(let j=i+1;j<ps.length;j++){const q=ps[j],dd=Math.hypot(p.x-q.x,p.y-q.y);if(dd<110){x.globalAlpha=(1-dd/110)*.18;x.strokeStyle=p.c;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke()}}
    });
    requestAnimationFrame(draw);
  })();

  // custom cursor
  if(matchMedia('(hover:hover)').matches){
    const ring=document.createElement('div'),dot=document.createElement('div');ring.className='cur';dot.className='cur-dot';document.body.append(ring,dot);
    let rx=0,ry=0,mx=0,my=0;
    addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY;dot.style.transform='translate('+mx+'px,'+my+'px)'});
    (function f(){rx+=(mx-rx)*.16;ry+=(my-ry)*.16;ring.style.transform='translate('+rx+'px,'+ry+'px)';requestAnimationFrame(f)})();
    document.addEventListener('pointerover',e=>ring.classList.toggle('big',!!e.target.closest('a,button,.card,summary,input,textarea')));
  }

  // photo parallax tilt
  const ph=document.getElementById('photo'),hc=document.querySelector('.hero-card');
  hc.addEventListener('pointermove',e=>{const b=hc.getBoundingClientRect(),X=(e.clientX-b.left)/b.width-.5,Y=(e.clientY-b.top)/b.height-.5;ph.style.transform='rotateY('+X*22+'deg) rotateX('+-Y*22+'deg)';ph.querySelectorAll('.fl').forEach((f,i)=>f.style.translate=(X*(i%2?-1:1)*22)+'px '+(Y*18)+'px')});
  hc.addEventListener('pointerleave',()=>{ph.style.transform='';ph.querySelectorAll('.fl').forEach(f=>f.style.translate='')});

  // click ripple on buttons
  document.addEventListener('click',e=>{const b=e.target.closest('.btn');if(!b)return;const r=b.getBoundingClientRect(),s=Math.max(r.width,r.height),d=document.createElement('span');d.className='ripple';d.style.cssText='width:'+s+'px;height:'+s+'px;left:'+(e.clientX-r.left-s/2)+'px;top:'+(e.clientY-r.top-s/2)+'px';b.append(d);setTimeout(()=>d.remove(),600)});

  // confetti burst when clicking the photo
  ph.style.cursor='pointer';
  ph.addEventListener('click',e=>{for(let i=0;i<46;i++){const c=document.createElement('i');c.className='confetti';c.style.background=['#4285f4','#ea4335','#fbbc05','#34a853'][i%4];c.style.left=e.clientX+'px';c.style.top=e.clientY+'px';document.body.append(c);const a=Math.random()*6.28,v=80+Math.random()*180;c.animate([{transform:'translate(0,0) rotate(0)',opacity:1},{transform:'translate('+Math.cos(a)*v+'px,'+(Math.sin(a)*v+160)+'px) rotate('+Math.random()*720+'deg)',opacity:0}],{duration:1100+Math.random()*600,easing:'cubic-bezier(.2,.7,.3,1)'}).onfinish=()=>c.remove()}});
}




// ===== resume interactions =====
(()=>{
  const paper=$("#paper"),lb=$("#lightbox");if(!paper)return;
  setTimeout(()=>{},0);
  paper.addEventListener("pointerenter",()=>paper.classList.add("live"));
  if(!reduce&&matchMedia("(hover:hover)").matches){
    paper.addEventListener("pointermove",e=>{const b=paper.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;paper.style.transform=`rotateY(${x*14}deg) rotateX(${-y*14}deg) scale(1.03)`});
    paper.addEventListener("pointerleave",()=>paper.style.transform="");
  }
  const open=()=>{lb.classList.add("open");lb.setAttribute("aria-hidden","false")},close=()=>{lb.classList.remove("open");lb.setAttribute("aria-hidden","true")};
  paper.onclick=open;paper.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();open()}};
  lb.onclick=close;addEventListener("keydown",e=>{if(e.key==="Escape")close()});
})();


// ===== viral character push preloader =====
(()=>{
  const loader=$("#loader"),fill=$("#loaderFill"),runner=$("#loaderRunner"),pct=$("#loaderPct"),status=$("#loaderStatus"),skip=$("#loaderSkip");
  if(!loader)return;
  let finished=false;
  const finish=(instant=false)=>{
    if(finished)return;finished=true;
    if(instant){
      loader.classList.add("done");
      document.body.classList.remove("loading","pushing");
      return;
    }
    status.textContent="Pushing it live!";
    loader.classList.add("brace");
    setTimeout(()=>{
      document.body.classList.add("pushing");
      document.body.classList.remove("loading");
      loader.classList.add("push-out");
      setTimeout(()=>{
        loader.classList.add("done");
        document.body.classList.remove("pushing");
      },1020);
    },260);
  };
  if(reduce){finish(true);return}
  skip.onclick=()=>finish(true);
  addEventListener("keydown",e=>{if(e.key==="Escape"&&!finished)finish(true)});
  let p=0;
  const msgs=[[0,"Booting portfolio..."],[35,"Loading projects..."],[70,"Powering up FX..."],[95,"Almost there..."]];
  const step=()=>{
    if(finished)return;
    p=Math.min(100,p+(p<60?4+Math.random()*6:3+Math.random()*5));
    const v=Math.round(p);
    fill.style.width=v+"%";
    runner.style.left=v+"%";
    pct.textContent=v+"%";
    for(const [at,msg] of msgs)if(v>=at)status.textContent=msg;
    if(p>=100){finish(false);return}
    setTimeout(step,45);
  };
  requestAnimationFrame(step);
})();
