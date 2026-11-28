/* ============================================================
   جلسه ۹ — شبکه عصبی و MLP (نسخه بازطراحی‌شده)
   JavaScript کامل — دکتر مسعود گوهری‌منش
   ۹ شبیه‌ساز: نورون، Perceptron، فعال‌سازی، گرادیان محوشونده، Softmax،
   Backprop گام‌به‌گام، مسابقه بهینه‌سازها، زمین بازی MLP، تقریب تابع
   ============================================================ */

/* اگر CDN آیکون‌ها در دسترس نبود (کلاس آفلاین)، اسلایدها همچنان کار کنند */
if(!window.lucide) window.lucide={createIcons(){}};

/* ============ GALAXY BACKGROUND ============ */
const galaxyCanvas = document.getElementById("galaxyCanvas");
const gctx = galaxyCanvas.getContext("2d");
let gStars = [];

function initGalaxy(){
  galaxyCanvas.width = window.innerWidth;
  galaxyCanvas.height = window.innerHeight;
  gStars = [];
  const count = Math.min(200, Math.floor(window.innerWidth * window.innerHeight / 6000));
  for(let i=0; i<count; i++){
    gStars.push({
      x: Math.random() * galaxyCanvas.width,
      y: Math.random() * galaxyCanvas.height,
      r: Math.random() * 1.5 + 0.3,
      vx: (Math.random() - 0.5) * 0.12,
      vy: (Math.random() - 0.5) * 0.12,
      alpha: Math.random() * 0.7 + 0.2,
      color: Math.random() > 0.7 ? "#f5c76a" : (Math.random() > 0.5 ? "#4dd4ff" : "#eaf2ff"),
      pulse: Math.random() * Math.PI * 2
    });
  }
}
function drawGalaxy(){
  gctx.clearRect(0, 0, galaxyCanvas.width, galaxyCanvas.height);
  const g1 = gctx.createRadialGradient(
    galaxyCanvas.width*0.3, galaxyCanvas.height*0.4, 50,
    galaxyCanvas.width*0.3, galaxyCanvas.height*0.4, galaxyCanvas.width*0.4
  );
  g1.addColorStop(0, "rgba(77,212,255,0.06)");
  g1.addColorStop(1, "transparent");
  gctx.fillStyle = g1;
  gctx.fillRect(0, 0, galaxyCanvas.width, galaxyCanvas.height);
  gStars.forEach(s => {
    s.x += s.vx; s.y += s.vy; s.pulse += 0.02;
    if(s.x < 0) s.x = galaxyCanvas.width;
    if(s.x > galaxyCanvas.width) s.x = 0;
    if(s.y < 0) s.y = galaxyCanvas.height;
    if(s.y > galaxyCanvas.height) s.y = 0;
    gctx.beginPath();
    gctx.arc(s.x, s.y, s.r, 0, Math.PI*2);
    gctx.fillStyle = s.color;
    gctx.globalAlpha = s.alpha * (0.6 + Math.sin(s.pulse)*0.4);
    gctx.fill();
    gctx.globalAlpha = 1;
  });
  requestAnimationFrame(drawGalaxy);
}
initGalaxy(); drawGalaxy();
window.addEventListener("resize", initGalaxy);

/* ============ SLIDES NAVIGATION ============ */
const slides = document.querySelectorAll(".slide");
const totalSlides = slides.length;
let currentSlide = 0;
const simsInit = {};

const dotsContainer = document.getElementById("dots");
const topicBar = document.getElementById("topicBar");
const progressFill = document.getElementById("progressFill");
const currentNum = document.getElementById("currentNum");
const totalNum = document.getElementById("totalNum");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const star = document.getElementById("star");

function toFa(n){
  const fa = ['۰','۱','۲','۳','۴','۵','۶','۷','۸','۹'];
  return String(n).replace(/\d/g, d => fa[d]);
}
totalNum.textContent = toFa(totalSlides);

slides.forEach((s, i) => {
  const dot = document.createElement("button");
  dot.className = "dot" + (i === 0 ? " active" : "");
  dot.onclick = () => goToSlide(i);
  dotsContainer.appendChild(dot);
});
slides.forEach((s, i) => {
  const topic = s.dataset.topic || `اسلاید ${i+1}`;
  const pill = document.createElement("button");
  pill.className = "topicPill" + (i === 0 ? " active" : "");
  pill.textContent = toFa(i+1) + ". " + topic;
  pill.onclick = () => goToSlide(i);
  topicBar.appendChild(pill);
});

function goToSlide(n){
  if(n < 0 || n >= totalSlides) return;
  slides[currentSlide].classList.remove("active");
  currentSlide = n;
  slides[currentSlide].classList.add("active");
  slides[currentSlide].scrollTop = 0;
  if(currentSlide === 0) star.classList.add("visible");
  else star.classList.remove("visible");
  updateUI();
  playTransition();
  if(window.MathJax && MathJax.typesetPromise){
    setTimeout(() => MathJax.typesetPromise().catch(()=>{}), 200);
  }
  setTimeout(initVisibleSims, 120);
}

function updateUI(){
  currentNum.textContent = toFa(currentSlide + 1);
  progressFill.style.width = ((currentSlide + 1) / totalSlides * 100) + "%";
  prevBtn.disabled = currentSlide === 0;
  nextBtn.disabled = currentSlide === totalSlides - 1;
  document.querySelectorAll(".dot").forEach((d, i) => {
    d.classList.remove("active", "done");
    if(i < currentSlide) d.classList.add("done");
    if(i === currentSlide) d.classList.add("active");
  });
  document.querySelectorAll(".topicPill").forEach((p, i) => {
    p.classList.remove("active", "done");
    if(i < currentSlide) p.classList.add("done");
    if(i === currentSlide){
      p.classList.add("active");
      p.scrollIntoView({behavior:"smooth", inline:"center", block:"nearest"});
    }
  });
}

prevBtn.onclick = () => goToSlide(currentSlide - 1);
nextBtn.onclick = () => goToSlide(currentSlide + 1);
document.addEventListener("keydown", (e) => {
  if(e.key === "ArrowLeft") goToSlide(currentSlide + 1);
  else if(e.key === "ArrowRight") goToSlide(currentSlide - 1);
  else if(e.key === " ") { e.preventDefault(); goToSlide(currentSlide + 1); }
  else if(e.key === "Home") goToSlide(0);
  else if(e.key === "End") goToSlide(totalSlides - 1);
  else if(e.key === "Escape") closeImage();
});
let touchStartX = 0;
document.addEventListener("touchstart", (e) => { touchStartX = e.touches[0].clientX; });
document.addEventListener("touchend", (e) => {
  const dx = e.changedTouches[0].clientX - touchStartX;
  if(Math.abs(dx) > 50){
    if(dx > 0) goToSlide(currentSlide - 1);
    else goToSlide(currentSlide + 1);
  }
});
updateUI();

/* ============ THEME ============ */
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const savedTheme = localStorage.getItem("ai-session-theme") || "dark";
document.documentElement.setAttribute("data-theme", savedTheme);
updateThemeIcon(savedTheme);
themeToggle.onclick = () => {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("ai-session-theme", next);
  updateThemeIcon(next);
  playClick();
};
function updateThemeIcon(theme){
  themeIcon.setAttribute("data-lucide", theme === "dark" ? "sun" : "moon");
  lucide.createIcons();
}

/* ============ SOUND ============ */
let soundEnabled = localStorage.getItem("ai-session-sound") !== "off";
const soundToggle = document.getElementById("soundToggle");
const soundIcon = document.getElementById("soundIcon");
updateSoundIcon();
soundToggle.onclick = () => {
  soundEnabled = !soundEnabled;
  localStorage.setItem("ai-session-sound", soundEnabled ? "on" : "off");
  updateSoundIcon();
  if(soundEnabled) playClick();
};
function updateSoundIcon(){
  soundIcon.setAttribute("data-lucide", soundEnabled ? "volume-2" : "volume-x");
  lucide.createIcons();
}
let audioCtx = null;
function getAudioCtx(){
  if(!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  return audioCtx;
}
function playClick(){
  if(!soundEnabled) return;
  try{
    const ctx = getAudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.frequency.value = 620;
    gain.gain.setValueAtTime(0.05, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
    osc.connect(gain).connect(ctx.destination);
    osc.start(); osc.stop(ctx.currentTime + 0.08);
  } catch(e){}
}
function playTransition(){
  if(!soundEnabled) return;
  try{
    const ctx = getAudioCtx();
    [520, 720].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.value = freq;
      osc.type = "sine";
      gain.gain.setValueAtTime(0.04, ctx.currentTime + i*0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i*0.05 + 0.1);
      osc.connect(gain).connect(ctx.destination);
      osc.start(ctx.currentTime + i*0.05);
      osc.stop(ctx.currentTime + i*0.05 + 0.1);
    });
  } catch(e){}
}

/* ============ FULLSCREEN ============ */
document.getElementById("fullscreenBtn").onclick = () => {
  if(!document.fullscreenElement) document.documentElement.requestFullscreen();
  else document.exitFullscreen();
};

/* ============ CODE TABS ============ */
document.querySelectorAll(".codeTabBtn").forEach(btn => {
  btn.onclick = () => {
    const target = btn.dataset.code;
    const parent = btn.closest(".codeTabs");
    parent.querySelectorAll(".codeTabBtn").forEach(b => b.classList.remove("active"));
    parent.querySelectorAll(".codePane").forEach(p => p.classList.remove("active"));
    btn.classList.add("active");
    parent.querySelector("#code-" + target).classList.add("active");
    playClick();
  };
});

/* ============ IMAGE ZOOM ============ */
function openImage(src){
  const modal = document.getElementById("modal");
  document.getElementById("modalImg").src = src;
  modal.classList.add("open");
  playClick();
}
function closeImage(){
  document.getElementById("modal").classList.remove("open");
}
document.getElementById("modal").onclick = (e) => {
  if(e.target.id === "modal") closeImage();
};

/* ============ CANVAS SETUP ============ */
function setupCanvas(canvas){
  const rect = canvas.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  canvas.width = Math.max(1, Math.floor(rect.width * dpr));
  canvas.height = Math.max(1, Math.floor(rect.height * dpr));
  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return ctx;
}


/* ============================================================
   ابزارهای مشترک
   ============================================================ */
function cssv(n){ return getComputedStyle(document.documentElement).getPropertyValue('--'+n).trim(); }
function pal(){
  return {cyan:cssv('cyan'),violet:cssv('violet'),gold:cssv('gold'),green:cssv('green'),red:cssv('red'),
    blue:cssv('blue'),pink:cssv('pink'),text:cssv('text'),muted:cssv('muted'),muted2:cssv('muted2'),
    light:document.documentElement.getAttribute('data-theme')==='light'};
}
function rgb(hex){ hex=hex.replace('#',''); if(hex.length===3) hex=hex.split('').map(c=>c+c).join('');
  const n=parseInt(hex,16); return [n>>16&255,n>>8&255,n&255]; }
function hexA(hex,a){ const [r,g,b]=rgb(hex); return `rgba(${r},${g},${b},${a})`; }
const fitCache=new WeakMap();
function fit(canvas){
  const r=canvas.getBoundingClientRect(), dpr=window.devicePixelRatio||1;
  const W=Math.max(1,Math.round(r.width)), H=Math.max(1,Math.round(r.height));
  const c=fitCache.get(canvas);
  if(!c||c.W!==W||c.H!==H||c.dpr!==dpr){ canvas.width=W*dpr; canvas.height=H*dpr; fitCache.set(canvas,{W,H,dpr}); }
  const ctx=canvas.getContext('2d'); ctx.setTransform(dpr,0,0,dpr,0,0); ctx.clearRect(0,0,W,H);
  return {ctx,W,H};
}
function fmt(v,d=3){ if(!isFinite(v)) return '∞'; if(v!==0&&(Math.abs(v)>=1e4||Math.abs(v)<1e-3)) return v.toExponential(2); return v.toFixed(d); }
function $(id){ return document.getElementById(id); }
function mulberry32(a){ return function(){ a|=0; a=a+0x6D2B79F5|0; let t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
function gauss(r){ let u=0,v=0; while(u===0)u=r(); while(v===0)v=r(); return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v); }
function isActive(key){ const s=slides[currentSlide]; return s && s.dataset.sim===key; }
function btnGroup(containerId, attr, onPick){
  const btns=document.querySelectorAll('#'+containerId+' button');
  btns.forEach(b=>b.addEventListener('click',()=>{
    btns.forEach(x=>{x.classList.remove('btnPrimary');x.classList.add('btnSecondary');});
    b.classList.remove('btnSecondary'); b.classList.add('btnPrimary');
    onPick(b.dataset[attr]); playClick();
  }));
}
function bindSlider(id, fmtFn, onChange){
  const el=$(id), out=$(id+'v');
  const upd=()=>{ if(out) out.textContent=fmtFn(+el.value); };
  el.addEventListener('input',()=>{ upd(); onChange&&onChange(+el.value); });
  upd(); return el;
}
function txt(ctx,s,x,y,color,size=12,align='center',weight=600,font='Vazirmatn'){
  ctx.fillStyle=color; ctx.font=`${weight} ${size}px ${font}, sans-serif`; ctx.textAlign=align; ctx.textBaseline='middle'; ctx.fillText(s,x,y);
}
function plotFrame(ctx,area,xr,yr,P,opts={}){
  const X=x=>area.x+(x-xr[0])/(xr[1]-xr[0])*area.w, Y=y=>area.y+area.h-(y-yr[0])/(yr[1]-yr[0])*area.h;
  ctx.strokeStyle=hexA(P.muted2,.25); ctx.lineWidth=1;
  const gx=opts.gx||1, gy=opts.gy||1;
  for(let x=Math.ceil(xr[0]/gx)*gx;x<=xr[1]+1e-9;x+=gx){ ctx.beginPath(); ctx.moveTo(X(x),area.y); ctx.lineTo(X(x),area.y+area.h); ctx.stroke(); }
  for(let y=Math.ceil(yr[0]/gy)*gy;y<=yr[1]+1e-9;y+=gy){ ctx.beginPath(); ctx.moveTo(area.x,Y(y)); ctx.lineTo(area.x+area.w,Y(y)); ctx.stroke(); }
  ctx.strokeStyle=hexA(P.muted,.7); ctx.lineWidth=1.4;
  if(xr[0]<0&&xr[1]>0){ ctx.beginPath(); ctx.moveTo(X(0),area.y); ctx.lineTo(X(0),area.y+area.h); ctx.stroke(); }
  if(yr[0]<0&&yr[1]>0){ ctx.beginPath(); ctx.moveTo(area.x,Y(0)); ctx.lineTo(area.x+area.w,Y(0)); ctx.stroke(); }
  if(opts.labels!==false){
    for(let x=Math.ceil(xr[0]/gx)*gx;x<=xr[1]+1e-9;x+=gx) txt(ctx,(+x.toFixed(2))+'',X(x),area.y+area.h+12,P.muted2,10.5,'center',500,'JetBrains Mono');
    for(let y=Math.ceil(yr[0]/gy)*gy;y<=yr[1]+1e-9;y+=gy) txt(ctx,(+y.toFixed(2))+'',area.x-6,Y(y),P.muted2,10.5,'right',500,'JetBrains Mono');
  }
  return {X,Y};
}

/* ============ کتابخانه توابع فعال‌سازی ============ */
function erf(x){ const s=Math.sign(x); x=Math.abs(x); const t=1/(1+0.3275911*x);
  const y=1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-0.284496736)*t+0.254829592)*t*Math.exp(-x*x); return s*y; }
const sgm=z=>1/(1+Math.exp(-Math.max(-60,Math.min(60,z))));
const Phi=z=>0.5*(1+erf(z/Math.SQRT2)), phiN=z=>Math.exp(-z*z/2)/Math.sqrt(2*Math.PI);
const ACT={
  step:{n:'Step',f:z=>z>0?1:0,d:z=>0},
  linear:{n:'Linear',f:z=>z,d:z=>1},
  sigmoid:{n:'Sigmoid',f:sgm,d:z=>{const s=sgm(z);return s*(1-s);}},
  tanh:{n:'Tanh',f:Math.tanh,d:z=>{const t=Math.tanh(z);return 1-t*t;}},
  relu:{n:'ReLU',f:z=>z>0?z:0,d:z=>z>0?1:0},
  leaky:{n:'Leaky ReLU',f:z=>z>0?z:0.1*z,d:z=>z>0?1:0.1},
  elu:{n:'ELU',f:z=>z>0?z:Math.exp(z)-1,d:z=>z>0?1:Math.exp(z)},
  gelu:{n:'GELU',f:z=>z*Phi(z),d:z=>Phi(z)+z*phiN(z)},
  silu:{n:'SiLU/Swish',f:z=>z*sgm(z),d:z=>{const s=sgm(z);return s+z*s*(1-s);}},
  softplus:{n:'Softplus',f:z=>z>30?z:Math.log1p(Math.exp(z)),d:sgm},
};

/* ============ MLP عمومی با Backprop و Adam ============ */
class MLP{
  constructor(sizes,act='tanh',out='sigmoid',seed=1){
    this.sizes=sizes; this.act=act; this.out=out; const rng=mulberry32(seed);
    this.W=[]; this.b=[];
    for(let l=1;l<sizes.length;l++){
      const nin=sizes[l-1], nout=sizes[l];
      const hidden=l<sizes.length-1;
      const std=(hidden&&(act==='relu'||act==='gelu'))?Math.sqrt(2/nin):Math.sqrt(2/(nin+nout));
      const W=new Float64Array(nout*nin); for(let i=0;i<W.length;i++) W[i]=gauss(rng)*std;
      const b=new Float64Array(nout); for(let i=0;i<nout;i++) b[i]=hidden?gauss(rng)*0.1:0;
      this.W.push(W); this.b.push(b);
    }
    this.resetOpt();
  }
  resetOpt(){ this.t=0; this.mW=this.W.map(w=>new Float64Array(w.length)); this.vW=this.W.map(w=>new Float64Array(w.length));
    this.mb=this.b.map(b=>new Float64Array(b.length)); this.vb=this.b.map(b=>new Float64Array(b.length)); }
  nParams(){ return this.W.reduce((s,w)=>s+w.length,0)+this.b.reduce((s,b)=>s+b.length,0); }
  forward(x){
    const as=[x], zs=[]; const L=this.W.length;
    for(let l=0;l<L;l++){
      const nin=this.sizes[l], nout=this.sizes[l+1], W=this.W[l], b=this.b[l], a=as[l];
      const f=(l===L-1)?ACT[this.out].f:ACT[this.act].f;
      const z=new Float64Array(nout), o=new Float64Array(nout);
      for(let j=0;j<nout;j++){ let s=b[j]; const off=j*nin; for(let i=0;i<nin;i++) s+=W[off+i]*a[i]; z[j]=s; o[j]=f(s); }
      zs.push(z); as.push(o);
    }
    return {zs,as};
  }
  predict(x){ const r=this.forward(x); return r.as[r.as.length-1][0]; }
  lossOf(X,Y){ let s=0; for(let i=0;i<X.length;i++){ const y=this.predict(X[i]), t=Y[i];
      if(this.out==='sigmoid'){ const p=Math.min(1-1e-9,Math.max(1e-9,y)); s+=-(t*Math.log(p)+(1-t)*Math.log(1-p)); } else s+=(y-t)*(y-t); }
    return s/X.length; }
  epoch(X,Y,lr,l2=0){
    const L=this.W.length, n=X.length;
    const gW=this.W.map(w=>new Float64Array(w.length)), gb=this.b.map(b=>new Float64Array(b.length));
    let loss=0; const dfh=ACT[this.act].d;
    for(let s=0;s<n;s++){
      const {zs,as}=this.forward(X[s]); const y=as[L][0], t=Y[s];
      let delta=new Float64Array(1);
      if(this.out==='sigmoid'){ const p=Math.min(1-1e-9,Math.max(1e-9,y)); loss+=-(t*Math.log(p)+(1-t)*Math.log(1-p)); delta[0]=(y-t)/n; }
      else { const e=y-t; loss+=e*e; delta[0]=2*e/n*ACT[this.out].d(zs[L-1][0]); }
      for(let l=L-1;l>=0;l--){
        const nin=this.sizes[l], nout=this.sizes[l+1], a=as[l], W=this.W[l], gWl=gW[l], gbl=gb[l];
        for(let j=0;j<nout;j++){ const d=delta[j]; gbl[j]+=d; const off=j*nin; for(let i=0;i<nin;i++) gWl[off+i]+=d*a[i]; }
        if(l>0){ const nd=new Float64Array(nin), zp=zs[l-1];
          for(let i=0;i<nin;i++){ let sm=0; for(let j=0;j<nout;j++) sm+=W[j*nin+i]*delta[j]; nd[i]=sm*dfh(zp[i]); }
          delta=nd; }
      }
    }
    this.t++; const b1=0.9,b2=0.999,eps=1e-8,c1=1-Math.pow(b1,this.t),c2=1-Math.pow(b2,this.t);
    for(let l=0;l<L;l++){
      const W=this.W[l],m=this.mW[l],v=this.vW[l],g=gW[l];
      for(let i=0;i<W.length;i++){ const gg=g[i]+2*l2*W[i]; m[i]=b1*m[i]+(1-b1)*gg; v[i]=b2*v[i]+(1-b2)*gg*gg; W[i]-=lr*(m[i]/c1)/(Math.sqrt(v[i]/c2)+eps); }
      const B=this.b[l],mb=this.mb[l],vb=this.vb[l],h=gb[l];
      for(let i=0;i<B.length;i++){ mb[i]=b1*mb[i]+(1-b1)*h[i]; vb[i]=b2*vb[i]+(1-b2)*h[i]*h[i]; B[i]-=lr*(mb[i]/c1)/(Math.sqrt(vb[i]/c2)+eps); }
    }
    return loss/n;
  }
  snapshot(){ return {W:this.W.map(w=>w.slice()),b:this.b.map(b=>b.slice())}; }
  restore(s){ this.W=s.W.map(w=>w.slice()); this.b=s.b.map(b=>b.slice()); }
}

function lossChart(canvas,series,P,opts={}){
  const {ctx,W,H}=fit(canvas);
  const area={x:46,y:28,w:W-60,h:H-58};
  const all=series.flatMap(s=>s.data).filter(v=>isFinite(v)&&v>0);
  txt(ctx,opts.title||'Loss',W/2,12,P.text,12.5,'center',700);
  if(all.length<2){ txt(ctx,'منتظر آموزش...',W/2,H/2,P.muted2,13); return; }
  let lo=Math.log10(Math.min(...all)), hi=Math.log10(Math.max(...all)); if(hi-lo<0.5){hi+=0.25;lo-=0.25;}
  lo=Math.floor(lo); hi=Math.ceil(hi);
  const n=Math.max(...series.map(s=>s.data.length));
  const X=i=>area.x+i/(Math.max(1,n-1))*area.w, Y=v=>area.y+area.h-(Math.log10(Math.max(v,1e-12))-lo)/(hi-lo)*area.h;
  ctx.strokeStyle=hexA(P.muted2,.25);
  for(let k=lo;k<=hi;k++){ ctx.beginPath(); ctx.moveTo(area.x,Y(Math.pow(10,k))); ctx.lineTo(area.x+area.w,Y(Math.pow(10,k))); ctx.stroke();
    txt(ctx,'1e'+k,area.x-6,Y(Math.pow(10,k)),P.muted2,10,'right',500,'JetBrains Mono'); }
  series.forEach(s=>{ ctx.strokeStyle=s.color; ctx.lineWidth=2; ctx.beginPath();
    s.data.forEach((v,i)=>{ const x=X(i),y=Y(v); i?ctx.lineTo(x,y):ctx.moveTo(x,y); }); ctx.stroke(); });
  if(opts.mark!=null&&opts.mark>=0){ ctx.strokeStyle=P.gold; ctx.setLineDash([4,4]); ctx.beginPath(); ctx.moveTo(X(opts.mark),area.y); ctx.lineTo(X(opts.mark),area.y+area.h); ctx.stroke(); ctx.setLineDash([]); }
  let lx=area.x+area.w; series.forEach(s=>{ ctx.fillStyle=s.color; ctx.fillRect(lx-12,H-14,12,4); txt(ctx,s.name,lx-16,H-12,P.text,11,'right',600); lx-=ctx.measureText(s.name).width+36; });
  txt(ctx,(opts.xlabel||'epoch')+' '+(opts.xmax||n),area.x,H-12,P.muted2,10,'left',500,'JetBrains Mono');
}

/* ============================================================
   صفحه عنوان: شبکه متحرک
   ============================================================ */
(function(){
  const svg=document.querySelector('.heroNet'); if(!svg) return;
  const layers=[3,5,5,2], W=520, H=150, NS='http://www.w3.org/2000/svg';
  const pos=layers.map((n,l)=>Array.from({length:n},(_,i)=>({x:40+l*(W-80)/(layers.length-1), y:H/2+(i-(n-1)/2)*30})));
  const eg=svg.querySelector('.heroEdges'), ng=svg.querySelector('.heroNodes'); const edges=[];
  for(let l=0;l<layers.length-1;l++) pos[l].forEach((a,i)=>pos[l+1].forEach((b,j)=>{
    const e=document.createElementNS(NS,'line'); e.setAttribute('x1',a.x);e.setAttribute('y1',a.y);e.setAttribute('x2',b.x);e.setAttribute('y2',b.y);
    eg.appendChild(e); edges.push({e,l,i,j}); }));
  const nodes=pos.map(L=>L.map(p=>{ const c=document.createElementNS(NS,'circle'); c.setAttribute('cx',p.x);c.setAttribute('cy',p.y);c.setAttribute('r',9); ng.appendChild(c); return c; }));
  setInterval(()=>{
    if(currentSlide!==0) return;
    edges.forEach(e=>e.e.classList.remove('pulse')); nodes.flat().forEach(c=>c.classList.remove('on'));
    let i=Math.floor(Math.random()*layers[0]); nodes[0][i].classList.add('on');
    for(let l=0;l<layers.length-1;l++){ const j=Math.floor(Math.random()*layers[l+1]);
      edges.find(e=>e.l===l&&e.i===i&&e.j===j).e.classList.add('pulse'); nodes[l+1][j].classList.add('on'); i=j; }
  },900);
})();

/* ============================================================
   خط زمانی تاریخی
   ============================================================ */
(function(){
  const ev=[
    [1943,1,'نورون منطقی','مک‌کالک و پیتس','اولین مدل ریاضی نورون: ورودی‌های دودویی، جمع وزنی و آستانه. نشان دادند شبکه‌ای از این نورون‌ها هر گزاره منطقی را محاسبه می‌کند. هنوز «یادگیری» در کار نبود؛ وزن‌ها را طراح تعیین می‌کرد.','McCulloch & Pitts, Bull. Math. Biophysics 5:115–133 (1943)'],
    [1949,1,'قاعده هب','دونالد هب','اولین فرضیه برای یادگیری: اگر نورون A مکرراً در فعال کردن B سهیم باشد، اتصال A→B تقویت می‌شود. پایه مفهومی «وزن‌های یادگیرنده».','Hebb, The Organization of Behavior (1949)'],
    [1951,1,'تقریب تصادفی','روبینز و مونرو','روش ریاضی کمینه‌سازی با برآوردهای نویزی گرادیان؛ ریشه نظری SGD که امروز همه شبکه‌ها با آن آموزش می‌بینند. در همین سال مینسکی ماشین عصبی SNARC را ساخت.','Robbins & Monro, Ann. Math. Statist. 22 (1951)'],
    [1958,1,'Perceptron','فرانک روزنبلات','اولین نورونی که وزن‌هایش را از داده یاد می‌گرفت، همراه با ماشین سخت‌افزاری Mark I (۴۰۰ فتوسل، پتانسیومترهای موتوری به‌عنوان وزن). هیجان رسانه‌ای عظیمی ساخت.','Rosenblatt, Psychological Review 65:386 (1958)'],
    [1960,1,'ADALINE و LMS','ویدرو و هاف','به جای خروجی پله‌ای، خطای خطی پیوسته را کمینه کردند (قاعده دلتا). این اولین استفاده از گرادیان نزولی در آموزش نورون بود و هنوز در فیلترهای تطبیقی و حذف نویز استفاده می‌شود.','Widrow & Hoff, IRE WESCON Conv. Record (1960)'],
    [1969,2,'کتاب Perceptrons','مینسکی و پپرت','اثبات دقیق محدودیت‌های Perceptron تک‌لایه (مثل XOR و تشخیص همبندی). بودجه پژوهش شبکه عصبی تقریباً قطع شد: زمستان اول.','Minsky & Papert, Perceptrons, MIT Press (1969)'],
    [1970,2,'مشتق‌گیری خودکار معکوس','سپو لینای‌ما','در پایان‌نامه کارشناسی ارشد، روش کارآمد محاسبه گرادیان هر تابع مرکب را ارائه کرد؛ همان چیزی که امروز loss.backward() انجام می‌دهد.','Linnainmaa, MSc thesis, Univ. Helsinki (1970)'],
    [1974,2,'Backprop برای شبکه عصبی','پاول وربوس','در رساله دکتری هاروارد پیشنهاد داد گرادیان شبکه چندلایه با قاعده زنجیره‌ای حساب شود. سال‌ها دیده نشد.','Werbos, PhD thesis, Harvard (1974)'],
    [1980,2,'Neocognitron','کونیهیکو فوکوشیما','شبکه سلسله‌مراتبی الهام‌گرفته از قشر بینایی با لایه‌های استخراج ویژگی و تجمیع؛ نیای مستقیم CNN.','Fukushima, Biological Cybernetics 36:193 (1980)'],
    [1982,3,'شبکه هاپفیلد','جان هاپفیلد','شبکه بازگشتی با تابع انرژی که الگوها را به خاطر می‌سپارد. فیزیک‌دانان را به این حوزه آورد. نوبل فیزیک ۲۰۲۴.','Hopfield, PNAS 79:2554 (1982)'],
    [1986,3,'Backpropagation فراگیر شد','رومل‌هارت، هینتون، ویلیامز','مقاله کوتاه Nature نشان داد Backprop به لایه‌های پنهان «نمایش‌های درونی مفید» یاد می‌دهد. پایان زمستان اول.','Rumelhart, Hinton & Williams, Nature 323:533 (1986)'],
    [1989,3,'تقریب جهانی و CNN','سایبنکو، هورنیک، لکان','سایبنکو (۱۹۸۹) و هورنیک (۱۹۸۹، ۱۹۹۱) ثابت کردند MLP یک‌لایه پنهان، تقریب‌زن جهانی است. لکان همان سال CNN را با Backprop برای خواندن کد پستی آموزش داد.','Cybenko, Math. Control Signals Syst. 2 (1989); LeCun et al., Neural Comput. 1 (1989)'],
    [1991,3,'گرادیان محوشونده','هوخرایتر، بنجیو','تحلیل نشان داد در شبکه‌های عمیق و بازگشتی گرادیان به‌صورت نمایی کوچک می‌شود (شبیه‌ساز ۴). یکی از دلایل زمستان دوم.','Hochreiter, Diploma thesis TU Munich (1991); Bengio et al., IEEE TNN 5 (1994)'],
    [1997,3,'LSTM','هوخرایتر و اشمیدهوبر','حافظه کوتاه‌مدت طولانی با «دروازه‌ها» برای عبور گرادیان در زمان طولانی؛ سال‌ها استاندارد سری زمانی و گفتار.','Hochreiter & Schmidhuber, Neural Computation 9:1735 (1997)'],
    [1998,3,'LeNet-5','لکان و همکاران','CNN کامل که چک‌های بانکی آمریکا را می‌خواند. با این حال در دهه ۲۰۰۰ روش‌هایی مثل SVM محبوب‌تر بودند (زمستان دوم).','LeCun et al., Proc. IEEE 86:2278 (1998)'],
    [2006,4,'پیش‌آموزش عمیق','هینتون و همکاران','نشان دادند شبکه عمیق را می‌توان لایه‌به‌لایه پیش‌آموزش داد؛ اصطلاح «یادگیری عمیق» رواج یافت.','Hinton, Osindero & Teh, Neural Computation 18 (2006)'],
    [2009,4,'ImageNet','فی‌فی لی و همکاران','پایگاه داده‌ای با بیش از ۱۴ میلیون تصویر برچسب‌خورده. داده عظیم، سوخت لازم برای شبکه‌های بزرگ بود.','Deng et al., CVPR (2009)'],
    [2010,4,'ReLU و مقداردهی Xavier','نیر و هینتون؛ گلورو و بنجیو','ReLU مشکل اشباع را کاهش داد و مقداردهی اولیه اصولی، آموزش شبکه‌های عمیق را بدون پیش‌آموزش ممکن کرد.','Nair & Hinton, ICML (2010); Glorot & Bengio, AISTATS (2010)'],
    [2012,4,'AlexNet','کریژفسکی، سوتسکور، هینتون','CNN با ReLU و Dropout روی دو GPU، خطای ImageNet را از حدود ۲۶٪ به ۱۵٫۳٪ رساند. نقطه شروع انفجار یادگیری عمیق.','Krizhevsky, Sutskever & Hinton, NeurIPS (2012)'],
    [2014,4,'Adam و Dropout','کینگما و با؛ سریواستاوا و همکاران','بهینه‌ساز تطبیقی Adam و تنظیم‌کننده Dropout به ابزار روزمره تبدیل شدند.','Kingma & Ba, arXiv:1412.6980 (2014); Srivastava et al., JMLR 15 (2014)'],
    [2015,4,'BatchNorm و ResNet','یوفه و سگدی؛ هی و همکاران','نرمال‌سازی دسته‌ای و اتصال میان‌بُر، آموزش شبکه‌های صدها لایه‌ای را پایدار کرد.','Ioffe & Szegedy, ICML (2015); He et al., CVPR (2016)'],
    [2017,4,'Transformer','واسوانی و همکاران','معماری مبتنی بر توجه (Attention)؛ لایه‌های MLP با GELU در قلب هر بلوک آن قرار دارند.','Vaswani et al., NeurIPS (2017)'],
    [2018,4,'جایزه تورینگ','بنجیو، هینتون، لکان','بالاترین جایزه علوم کامپیوتر به «پدرخوانده‌های یادگیری عمیق» رسید.','ACM A.M. Turing Award 2018 (announced 2019)'],
    [2019,4,'PINN','رئیسی، پردیکاریس، کارنیاداکیس','شبکه‌های عصبی فیزیک‌آگاه: معادله دیفرانسیل حاکم در تابع خطا. پلی میان یادگیری عمیق و مکانیک محاسباتی.','Raissi, Perdikaris & Karniadakis, J. Comput. Phys. 378:686 (2019)'],
    [2022,4,'ChatGPT','OpenAI','مدل‌های زبانی بزرگ، شبکه عصبی را به ابزار روزمره عموم مردم تبدیل کردند.','OpenAI, Nov 2022'],
    [2024,4,'نوبل فیزیک و KAN','هاپفیلد و هینتون؛ لیو و همکاران','نوبل فیزیک ۲۰۲۴ «برای کشفیات بنیادی که یادگیری ماشین با شبکه‌های عصبی را ممکن کرد». همان سال شبکه‌های Kolmogorov–Arnold معرفی شدند.','Nobel Prize in Physics 2024; Liu et al., arXiv:2404.19756 (2024)'],
  ];
  // ---- رویدادهای علوم اعصاب (دوره 0) ----
  ev.push(
    [1791,0,'الکتریسیته حیوانی','لوئیجی گالوانی','پای قورباغه با جرقه الکتریکی منقبض شد: پیام عصبی ماهیت الکتریکی دارد. صد و پنجاه سال بعد همین «الکتریسیته» در مدل هاجکین–هاکسلی معادله‌دار شد.','Galvani, De viribus electricitatis in motu musculari (1791)'],
    [1850,0,'سرعت هدایت عصب','هرمان فون هلمهولتز','برای اولین بار سرعت پیام عصبی را اندازه گرفت (ده‌ها متر بر ثانیه در عصب قورباغه)؛ بسیار کندتر از جریان الکتریکی در سیم. پس عصب «سیم» ساده نیست.','Helmholtz (1850)'],
    [1873,0,'واکنش سیاه','کامیلو گلژی','رنگ‌آمیزی نقره‌ای که فقط درصد کمی از نورون‌ها را، اما کامل و با همه شاخه‌ها، رنگ می‌کند. ابزاری که دیدن تک‌نورون را ممکن کرد.','Golgi (1873)'],
    [1888,0,'دکترین نورون','رامون ای کاخال','با روش گلژی نشان داد بافت عصبی از سلول‌های مجزا ساخته شده و سیگنال یک‌طرفه (دندریت ← آکسون) حرکت می‌کند؛ نیای «جریان رو به جلو» در MLP. نوبل ۱۹۰۶ مشترک با گلژی، با دیدگاه مخالف!','Ramón y Cajal (1888–1906); Nobel Prize 1906'],
    [1897,0,'واژه سیناپس','چارلز شرینگتون','محل اتصال دو نورون را synapse نامید و نشان داد اتصال می‌تواند بازدارنده باشد (ریشه وزن منفی). نوبل ۱۹۳۲.','Sherrington, in Foster’s Textbook of Physiology (1897)'],
    [1907,0,'Integrate-and-Fire','لویی لاپیک','غشا = خازن + مقاومت؛ بار جمع می‌شود تا به آستانه برسد و «شلیک» کند. اولین مدل ریاضی نورون (اسلاید f–I).','Lapicque, J. Physiol. Pathol. Gén. 9 (1907)'],
    [1921,0,'انتقال شیمیایی','اتو لووی','آزمایش «ماده واگ» روی قلب قورباغه: سیناپس با مولکول شیمیایی (نوروترنسمیتر) پیام را منتقل می‌کند. نوبل ۱۹۳۶.','Loewi, Pflügers Archiv 189:239 (1921)'],
    [1926,0,'کد نرخ شلیک','ادگار ادریان','شدت محرک با «تعداد اسپایک در ثانیه» کد می‌شود، نه با اندازه اسپایک. خروجی نورون مصنوعی را می‌توان همین نرخ دانست.','Adrian & Zotterman, J. Physiol. 61 (1926)'],
    [1952,0,'مدل هاجکین–هاکسلی','هاجکین و هاکسلی','چهار معادله دیفرانسیل غیرخطی که شکل، آستانه و دوره تحریک‌ناپذیری پتانسیل عمل را پیش‌بینی کرد. نوبل ۱۹۶۳.','Hodgkin & Huxley, J. Physiol. 117:500 (1952)'],
    [1959,0,'سلول‌های ساده و پیچیده','هابل و ویزل','نورون‌های قشر بینایی به لبه‌هایی با جهت مشخص پاسخ می‌دهند؛ الهام مستقیم Neocognitron و CNN. همان سال مقاله «چشم قورباغه» با حضور مک‌کالک و پیتس منتشر شد. نوبل ۱۹۸۱.','Hubel & Wiesel, J. Physiol. 148:574 (1959); Lettvin et al., Proc. IRE 47 (1959)'],
    [1973,0,'تقویت بلندمدت (LTP)','بلیس و لومو','تحریک پرتکرار، سیناپس‌های هیپوکامپ را برای ساعت‌ها تا روزها تقویت می‌کند: اولین تأیید تجربی قاعده هب.','Bliss & Lømo, J. Physiol. 232:331 (1973)'],
    [1976,0,'Patch clamp','نهر و زاکمان','ثبت جریان یک کانال یونی منفرد؛ دروازه‌های پیش‌بینی‌شده هاجکین–هاکسلی مستقیم دیده شدند. نوبل ۱۹۹۱.','Neher & Sakmann, Nature 260:799 (1976)'],
    [1997,0,'STDP','مارکرام و همکاران','ترتیب زمانی اسپایک پیش و پس‌سیناپسی تعیین می‌کند وزن قوی شود یا ضعیف (Bi & Poo 1998).','Markram et al., Science 275:213 (1997)'],
    [2000,0,'حافظه در سیناپس','اریک کندل','در حلزون Aplysia نشان داد حافظه کوتاه‌مدت و بلندمدت با تغییر قدرت سیناپس ثبت می‌شود. نوبل ۲۰۰۰.','Nobel Prize in Physiology or Medicine 2000'],
    [2009,0,'۸۶ میلیارد نورون','آزودو و همکاران','شمارش نورون‌های مغز انسان با روش «جداسازی همسانگرد»؛ عدد مشهور ۱۰۰ میلیارد اصلاح شد.','Azevedo et al., J. Comp. Neurol. 513:532 (2009)'],
    [2014,0,'سلول‌های مکان و شبکه','اوکیف و موزرها','«سامانه مکان‌یابی» مغز؛ الهام‌بخش پژوهش‌های ناوبری ربات. نوبل ۲۰۱۴.','Nobel Prize in Physiology or Medicine 2014'],
    [2024,0,'کانکتوم مغز مگس','کنسرسیوم FlyWire','نقشه کامل اتصالات حدود ۱۴۰ هزار نورون مغز مگس سرکه بالغ؛ اولین «شبکه عصبی واقعی» کامل یک جانور پیچیده.','Dorkenwald et al., Nature 634 (2024)']
  );
  ev.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
  window.TL_EVENTS=ev;
  const tl=$('timeline'), det=$('tlDetail'); if(!tl) return;
  const filt=document.createElement('div'); filt.className='tlFilter';
  filt.innerHTML='<button class="btnMini on" data-f="all">همه (۴۳)</button><button class="btnMini" data-f="ann">فقط شبکه مصنوعی</button><button class="btnMini" data-f="neuro">فقط علوم اعصاب</button>';
  tl.parentNode.insertBefore(filt,tl);
  const track=document.createElement('div'); track.className='tlTrack'; tl.appendChild(track);
  const items=ev.map((e,k)=>{ const b=document.createElement('button'); b.className='tlItem c'+e[1];
    b.innerHTML=`<span class="dotT"></span><span class="yr">${e[0]}</span><span class="tt">${e[2]}</span>`;
    b.onclick=()=>show(k); track.appendChild(b); return b; });
  filt.querySelectorAll('button').forEach(b=>b.onclick=()=>{ filt.querySelectorAll('button').forEach(x=>x.classList.remove('on')); b.classList.add('on');
    const f=b.dataset.f; items.forEach((it,k)=>{ const n=ev[k][1]===0; it.classList.toggle('hide', f==='ann'?n:(f==='neuro'?!n:false)); }); playClick(); });
  function show(k){ items.forEach(i=>i.classList.remove('active')); items[k].classList.add('active');
    const e=ev[k]; det.style.borderRightColor=['var(--green)','var(--cyan)','var(--red)','var(--violet)','var(--gold)'][e[1]];
    det.innerHTML=`<h4>${toFa(e[0])} — ${e[2]} <small style="color:var(--muted);font-weight:600">(${e[3]})</small></h4><p>${e[4]}</p><span class="src">${e[5]}</span>`;
    playClick(); }
  show(ev.findIndex(e=>e[0]===1958));
})();

/* ============================================================
   شکل MLP و شکل Forward (SVG تولیدی)
   ============================================================ */
(function(){
  const svg=$('mlpFig'); if(!svg) return; const NS='http://www.w3.org/2000/svg';
  const layers=[2,4,3,1], names=['ورودی','پنهان ۱','پنهان ۲','خروجی'], cls=['cyan','violet','violet','green'];
  const W=900,H=330, pos=layers.map((n,l)=>Array.from({length:n},(_,i)=>({x:110+l*220,y:170+(i-(n-1)/2)*62})));
  let s='';
  for(let l=0;l<layers.length-1;l++) pos[l].forEach(a=>pos[l+1].forEach(b=>{ s+=`<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" class="s-gold" stroke-opacity=".45" stroke-width="1.6"/>`; }));
  pos.forEach((L,l)=>L.forEach((p,i)=>{ s+=`<circle cx="${p.x}" cy="${p.y}" r="22" class="f-${cls[l]}Soft s-${cls[l]}" stroke-width="2.5"/>`;
    const lab=l===0?`x${'₁₂'[i]}`:(l===3?'ŷ':`a${'₁₂₃₄'[i]}`); s+=`<text x="${p.x}" y="${p.y+5}" class="t-m" text-anchor="middle">${lab}</text>`; }));
  names.forEach((n,l)=>{ s+=`<text x="${110+l*220}" y="28" class="t-h" text-anchor="middle">${n}</text><text x="${110+l*220}" y="48" class="t-s" text-anchor="middle">n = ${layers[l]}</text>`; });
  const wl=['W⁽¹⁾: 4×2 , b⁽¹⁾: 4','W⁽²⁾: 3×4 , b⁽²⁾: 3','W⁽³⁾: 1×3 , b⁽³⁾: 1'];
  wl.forEach((t,l)=>{ s+=`<rect x="${150+l*220}" y="292" width="140" height="28" rx="8" class="f-goldSoft s-gold"/><text x="${220+l*220}" y="311" class="t-s s-goldT" text-anchor="middle" direction="ltr">${t}</text>`; });
  [1,2].forEach(l=>{ s+=`<text x="${110+l*220}" y="66" class="t-xs s-cyanT" text-anchor="middle">f = ReLU / tanh</text>`; }); s+=`<text x="${110+3*220}" y="66" class="t-xs s-cyanT" text-anchor="middle">f = sigmoid / linear</text>`;
  svg.innerHTML=s;
})();
(function(){
  const svg=$('fwdFig'); if(!svg) return;
  svg.innerHTML=`
  <g stroke-width="2">
   <line x1="70" y1="80" x2="210" y2="70" class="s-gold"/><line x1="70" y1="80" x2="210" y2="190" class="s-gold"/>
   <line x1="70" y1="190" x2="210" y2="70" class="s-gold" stroke-dasharray="4 4"/><line x1="70" y1="190" x2="210" y2="190" class="s-gold" stroke-dasharray="4 4"/>
   <line x1="210" y1="70" x2="350" y2="130" class="s-gold"/><line x1="210" y1="190" x2="350" y2="130" class="s-gold"/></g>
  <text x="140" y="62" class="t-w">0.5</text><text x="112" y="122" class="t-w">0.3</text><text x="152" y="124" class="t-w">−0.4</text><text x="140" y="205" class="t-w">0.8</text>
  <text x="280" y="90" class="t-w">0.7</text><text x="280" y="182" class="t-w">−0.6</text>
  <circle cx="70" cy="80" r="24" class="f-cyanSoft s-cyan" stroke-width="2.5"/><circle cx="70" cy="190" r="24" class="f-cyanSoft s-cyan" stroke-width="2.5"/>
  <circle cx="210" cy="70" r="28" class="f-violetSoft s-violet" stroke-width="2.5"/><circle cx="210" cy="190" r="28" class="f-violetSoft s-violet" stroke-width="2.5"/>
  <circle cx="350" cy="130" r="30" class="f-greenSoft s-green" stroke-width="2.5"/>
  <text x="70" y="85" class="t-m" text-anchor="middle">1</text><text x="70" y="195" class="t-m" text-anchor="middle">0</text>
  <text x="210" y="75" class="t-s" text-anchor="middle">0.646</text><text x="210" y="195" class="t-s" text-anchor="middle">0.525</text>
  <text x="350" y="135" class="t-m" text-anchor="middle">0.547</text>
  <text x="70" y="40" class="t-s" text-anchor="middle">x₁</text><text x="70" y="232" class="t-s" text-anchor="middle">x₂</text>
  <text x="210" y="30" class="t-s" text-anchor="middle">h₁ (b=0.1)</text><text x="210" y="240" class="t-s" text-anchor="middle">h₂ (b=−0.2)</text>
  <text x="350" y="182" class="t-s" text-anchor="middle">y (b=0.05)</text>
  <text x="400" y="128" class="t-s s-redT" text-anchor="end">t = 1</text>`;
})();

/* ============ ماشین‌حساب پارامتر ============ */
(function(){
  const inp=$('pcount_in'), out=$('pcount_out'); if(!inp) return;
  function run(){
    const a=inp.value.split(/[,\s،]+/).map(Number).filter(v=>v>0&&Number.isInteger(v));
    if(a.length<2){ out.innerHTML='حداقل دو عدد صحیح مثبت وارد کنید.'; return; }
    let tot=0, rows=[];
    for(let l=1;l<a.length;l++){ const w=a[l-1]*a[l], b=a[l]; tot+=w+b; rows.push(`L${l}: W ${a[l]}×${a[l-1]} = ${w.toLocaleString()}  + b ${b}  → ${(w+b).toLocaleString()}`); }
    out.innerHTML=rows.join('<br>')+`<br>Total = <b>${tot.toLocaleString()}</b> parameters (≈ ${(tot*4/1024).toFixed(1)} KB float32)`;
  }
  inp.addEventListener('input',run); run();
})();

/* ============================================================
   شبیه‌ساز ۱ — آزمایشگاه نورون
   ============================================================ */
(function(){
  let act='sigmoid';
  const ids=['x1','x2','w1','w2','b'], el={};
  ids.forEach(k=>{ el[k]=bindSlider('nl_'+k,v=>v.toFixed(2),draw); });
  btnGroup('nl_acts','a',a=>{act=a;draw();});
  $('nl_reset').onclick=()=>{ const d={x1:0.8,x2:0.3,w1:2,w2:-1,b:-0.5}; ids.forEach(k=>{el[k].value=d[k]; el[k].dispatchEvent(new Event('input'));}); };
  function draw(){
    const P=pal(), v={}; ids.forEach(k=>v[k]=+el[k].value);
    const z=v.w1*v.x1+v.w2*v.x2+v.b, A=ACT[act], y=A.f(z), d=A.d(z);
    $('nl_z').textContent=z.toFixed(3); $('nl_y').textContent=y.toFixed(3); $('nl_dy').textContent=d.toFixed(3);
    $('nl_dec').textContent=z>0?'روشن ✅':'خاموش ⛔'; $('nl_dec').style.color=z>0?P.green:P.red;
    // network drawing
    let {ctx,W,H}=fit($('nl_net'));
    const xin=[{x:W*0.12,y:H*0.3,v:v.x1,l:'x₁ دما'},{x:W*0.12,y:H*0.72,v:v.x2,l:'x₂ جریان هوا'}];
    const S={x:W*0.5,y:H*0.5}, F={x:W*0.72,y:H*0.5}, O={x:W*0.9,y:H*0.5};
    [[xin[0],v.w1,'w₁'],[xin[1],v.w2,'w₂']].forEach(([n,w,l],k)=>{
      ctx.strokeStyle=w>=0?P.cyan:P.red; ctx.lineWidth=1+Math.abs(w)*2.2; ctx.globalAlpha=.85;
      ctx.beginPath(); ctx.moveTo(n.x+22,n.y); ctx.lineTo(S.x-30,S.y); ctx.stroke(); ctx.globalAlpha=1;
      const mx=(n.x+S.x)/2, my=(n.y+S.y)/2+(k?14:-14);
      txt(ctx,`${l}=${w.toFixed(1)}`,mx,my,P.gold,12.5,'center',800,'JetBrains Mono');
      txt(ctx,`${(w*n.v).toFixed(2)}`,mx,my+(k?16:-16),P.muted,11,'center',500,'JetBrains Mono');
    });
    xin.forEach(n=>{ ctx.fillStyle=hexA(P.cyan,.18); ctx.strokeStyle=P.cyan; ctx.lineWidth=2; ctx.beginPath(); ctx.arc(n.x,n.y,22,0,7); ctx.fill(); ctx.stroke();
      txt(ctx,n.v.toFixed(2),n.x,n.y,P.text,12,'center',800,'JetBrains Mono'); txt(ctx,n.l,n.x,n.y+36,P.muted,11.5); });
    ctx.strokeStyle=P.muted2; ctx.lineWidth=1.5; ctx.beginPath(); ctx.moveTo(S.x,S.y-30); ctx.lineTo(S.x,S.y-62); ctx.stroke();
    txt(ctx,`b = ${v.b.toFixed(2)}`,S.x,S.y-74,P.gold,12,'center',800,'JetBrains Mono');
    ctx.fillStyle=hexA(P.violet,.2); ctx.strokeStyle=P.violet; ctx.lineWidth=2.5; ctx.beginPath(); ctx.arc(S.x,S.y,30,0,7); ctx.fill(); ctx.stroke();
    txt(ctx,'Σ',S.x,S.y-6,P.text,20,'center',800); txt(ctx,z.toFixed(2),S.x,S.y+14,P.text,11.5,'center',700,'JetBrains Mono');
    ctx.strokeStyle=P.text; ctx.lineWidth=1.5; ctx.beginPath(); ctx.moveTo(S.x+30,S.y); ctx.lineTo(F.x-26,F.y); ctx.lineTo(O.x-24,O.y); ctx.stroke();
    ctx.fillStyle=hexA(P.green,.18); ctx.strokeStyle=P.green; ctx.beginPath(); ctx.roundRect(F.x-26,F.y-22,52,44,8); ctx.fill(); ctx.stroke();
    txt(ctx,'f',F.x,F.y-6,P.text,15,'center',800,'serif'); txt(ctx,A.n,F.x,F.y+12,P.muted,9.5,'center',600,'JetBrains Mono');
    const on=z>0; ctx.fillStyle=on?hexA(P.gold,.85):hexA(P.muted2,.25); ctx.strokeStyle=on?P.gold:P.muted2; ctx.beginPath(); ctx.arc(O.x,O.y,24,0,7); ctx.fill(); ctx.stroke();
    txt(ctx,y.toFixed(2),O.x,O.y,on?'#111':P.text,12,'center',800,'JetBrains Mono'); txt(ctx,'y',O.x,O.y+38,P.muted,12);
    // curve
    ({ctx,W,H}=fit($('nl_curve')));
    const area={x:38,y:24,w:W-52,h:H-50};
    const yr=act==='relu'||act==='linear'?[-2,4]:(act==='tanh'?[-1.2,1.2]:[-0.2,1.2]);
    const {X,Y}=plotFrame(ctx,area,[-4,4],yr,P,{gx:2,gy:act==='tanh'||act==='sigmoid'||act==='step'?0.5:1});
    ctx.strokeStyle=P.green; ctx.lineWidth=2.5; ctx.beginPath();
    for(let i=0;i<=300;i++){ const zz=-4+8*i/300, yy=Math.max(yr[0],Math.min(yr[1],A.f(zz))); i?ctx.lineTo(X(zz),Y(yy)):ctx.moveTo(X(zz),Y(yy)); } ctx.stroke();
    const zc=Math.max(-4,Math.min(4,z));
    ctx.strokeStyle=hexA(P.gold,.9); ctx.setLineDash([5,4]); ctx.lineWidth=1.5; ctx.beginPath();
    ctx.moveTo(X(zc-1.2),Y(A.f(zc)-1.2*d)); ctx.lineTo(X(zc+1.2),Y(A.f(zc)+1.2*d)); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle=P.gold; ctx.beginPath(); ctx.arc(X(zc),Y(Math.max(yr[0],Math.min(yr[1],A.f(zc)))),7,0,7); ctx.fill();
    txt(ctx,`${A.n}:  z = ${z.toFixed(2)}  →  y = ${y.toFixed(3)}`,W/2,12,P.text,12,'center',700,'JetBrains Mono');
    txt(ctx,'خط‌چین طلایی = شیب (مشتق)',W-10,H-10,P.muted2,10.5,'right');
  }
  simsInit.neuron=draw;
})();

/* ============================================================
   شبیه‌ساز ۲ — قاعده Perceptron
   ============================================================ */
(function(){
  const X=[[0,0],[0,1],[1,0],[1,1]], G={AND:[0,0,0,1],OR:[0,1,1,1],NAND:[1,1,1,0],XOR:[0,1,1,0]};
  let gate='AND', w, b, idx, ep, errs, done, timer=null, cur=-1;
  const log=$('pc_log'), eta=bindSlider('pc_eta',v=>v.toFixed(1));
  function reset(){ w=[0,0]; b=0; idx=0; ep=1; errs=0; done=false; cur=-1; log.innerHTML='<div class="ep">Epoch 1 — w=(0,0), b=0</div>'; stop(); draw(); }
  function addLog(h,c){ const d=document.createElement('div'); d.className=c||''; d.innerHTML=h; log.appendChild(d); log.scrollTop=log.scrollHeight; }
  function step(){
    if(done) return false;
    const x=X[idx], t=G[gate][idx], z=w[0]*x[0]+w[1]*x[1]+b, y=z>0?1:0, e=t-y, n=+eta.value; cur=idx;
    if(e!==0){ w=[w[0]+n*e*x[0], w[1]+n*e*x[1]]; b+=n*e; errs++;
      addLog(`x=(${x}) t=${t} z=${z.toFixed(1)} y=${y} e=${e>0?'+':''}${e} → w=(${w.map(v=>+v.toFixed(2))}) b=${+b.toFixed(2)}`,'upd'); }
    else addLog(`x=(${x}) t=${t} z=${z.toFixed(1)} y=${y} ✓`,'okL');
    idx++;
    if(idx===4){
      if(errs===0){ done=true; addLog(`✅ همگرا شد در دوره ${ep}`,'ep'); }
      else if(ep>=60){ done=true; addLog(`⛔ پس از ${ep} دوره همگرا نشد — داده خطی جداپذیر نیست`,'ep'); }
      else { ep++; errs=0; idx=0; addLog(`Epoch ${ep}`,'ep'); }
    }
    draw(); return !done;
  }
  function stop(){ if(timer){clearInterval(timer);timer=null;} }
  $('pc_step').onclick=()=>{stop();step();playClick();};
  $('pc_epoch').onclick=()=>{stop(); const e0=ep; while(!done&&ep===e0&&step()); playClick();};
  $('pc_run').onclick=()=>{ stop(); timer=setInterval(()=>{ if(!isActive('perc')||!step()) stop(); },140); };
  $('pc_reset').onclick=reset;
  btnGroup('pc_gates','g',g=>{gate=g;reset();});
  function draw(){
    const P=pal(), {ctx,W,H}=fit($('pc_canvas'));
    const s=Math.min(W,H)-70, area={x:(W-s)/2+10,y:22,w:s,h:s};
    const {X:Xm,Y:Ym}=plotFrame(ctx,area,[-0.5,1.5],[-0.5,1.5],P,{gx:0.5,gy:0.5});
    // shade positive side
    for(let i=0;i<40;i++) for(let j=0;j<40;j++){ const x=-0.5+2*(i+.5)/40, y=-0.5+2*(j+.5)/40; const pos=w[0]*x+w[1]*y+b>0;
      ctx.fillStyle=pos?hexA(P.cyan,.12):hexA(P.red,.06); ctx.fillRect(Xm(-0.5+2*i/40),Ym(-0.5+2*(j+1)/40),area.w/40+1,area.h/40+1); }
    if(Math.abs(w[0])+Math.abs(w[1])>1e-9){
      ctx.save(); ctx.beginPath(); ctx.rect(area.x,area.y,area.w,area.h); ctx.clip();
      ctx.strokeStyle=P.gold; ctx.lineWidth=3; ctx.beginPath();
      if(Math.abs(w[1])>1e-9){ const f=x=>-(w[0]*x+b)/w[1]; ctx.moveTo(Xm(-0.5),Ym(f(-0.5))); ctx.lineTo(Xm(1.5),Ym(f(1.5))); }
      else { const x0=-b/w[0]; ctx.moveTo(Xm(x0),Ym(-0.5)); ctx.lineTo(Xm(x0),Ym(1.5)); }
      ctx.stroke(); ctx.restore();
    }
    X.forEach((x,k)=>{ const t=G[gate][k], y=(w[0]*x[0]+w[1]*x[1]+b)>0?1:0;
      ctx.fillStyle=t?P.cyan:P.red; ctx.beginPath(); ctx.arc(Xm(x[0]),Ym(x[1]),13,0,7); ctx.fill();
      ctx.strokeStyle=y===t?P.green:P.gold; ctx.lineWidth=y===t?2:4; ctx.beginPath(); ctx.arc(Xm(x[0]),Ym(x[1]),18,0,7); ctx.stroke();
      if(k===cur){ ctx.strokeStyle=P.text; ctx.setLineDash([3,3]); ctx.lineWidth=1.5; ctx.beginPath(); ctx.arc(Xm(x[0]),Ym(x[1]),25,0,7); ctx.stroke(); ctx.setLineDash([]); }
      txt(ctx,t+'',Xm(x[0]),Ym(x[1]),'#fff',12,'center',800); });
    txt(ctx,`${gate}:  ${w[0].toFixed(1)}·x₁ + ${w[1].toFixed(1)}·x₂ + ${b.toFixed(1)} = 0`,W/2,10,P.gold,12.5,'center',700,'JetBrains Mono');
    let ok=0; X.forEach((x,k)=>{ if(((w[0]*x[0]+w[1]*x[1]+b)>0?1:0)===G[gate][k]) ok++; });
    $('pc_ep').textContent=toFa(ep); $('pc_w').textContent=`${+w[0].toFixed(2)}, ${+w[1].toFixed(2)}, ${+b.toFixed(2)}`;
    $('pc_acc').textContent=ok+' / 4'; $('pc_st').textContent=done?(errs===0?'همگرا ✅':'واگرا ⛔'):'در حال یادگیری';
  }
  reset(); simsInit.perc=draw;
})();

/* ============================================================
   شبیه‌ساز ۳ — کاوشگر توابع فعال‌سازی
   ============================================================ */
(function(){
  const INFO={
    step:{r:'{0, 1}',zc:'خیر',t:'مشتق همه‌جا صفر است، پس Backprop هیچ سیگنالی نمی‌گیرد. به همین دلیل Perceptron از قاعده خودش استفاده می‌کرد و تا ۱۹۸۶ آموزش شبکه چندلایه ممکن نشد.'},
    sigmoid:{r:'(0, 1)',zc:'خیر',t:'بیشینه مشتق فقط 0.25 در z=0 است. برای |z|>5 مشتق تقریباً صفر (اشباع). امروز فقط در خروجی دودویی و در «دروازه‌ها»ی LSTM استفاده می‌شود.'},
    tanh:{r:'(−1, 1)',zc:'بله',t:'tanh(z) = 2σ(2z) − 1. مرکز صفر است و مشتق بیشینه 1 دارد، پس از سیگموید بهتر است اما هنوز اشباع می‌شود. انتخاب رایج در PINN و شبکه‌های کوچک.'},
    relu:{r:'[0, ∞)',zc:'خیر',t:'در ناحیه مثبت مشتق دقیقاً 1 است (بدون اشباع) و بسیار ارزان. عیب: برای z<0 مشتق صفر است؛ نورونی که همیشه منفی شود «می‌میرد». مشتق دوم صفر است.'},
    leaky:{r:'(−∞, ∞)',zc:'تقریباً',t:'شیب کوچک α در ناحیه منفی مانع مرگ نورون می‌شود. (برای وضوح نمودار α = 0.1؛ پیش‌فرض کتابخانه‌ها 0.01 است.)'},
    elu:{r:'(−1, ∞)',zc:'تقریباً',t:'در ناحیه منفی نمایی و هموار به −α می‌رسد؛ میانگین فعال‌سازی را به صفر نزدیک می‌کند. هزینه محاسبه exp.'},
    gelu:{r:'≈ (−0.17, ∞)',zc:'تقریباً',t:'z ضربدر احتمال اینکه یک متغیر نرمال از z کمتر باشد: «دروازه احتمالاتی». هموار و غیریکنوا (کمی زیر صفر فرو می‌رود). پیش‌فرض BERT، GPT و ViT.'},
    silu:{r:'≈ (−0.28, ∞)',zc:'تقریباً',t:'z·σ(z)؛ هموار، غیریکنوا و خودِدروازه‌ای. در قالب SwiGLU در لایه‌های MLP مدل‌های زبانی بزرگ امروزی (مثل LLaMA) استفاده می‌شود. برای PINN هم گزینه خوبی است.'},
    softplus:{r:'(0, ∞)',zc:'خیر',t:'نسخه هموار ReLU؛ مشتق آن دقیقاً سیگموید است. برای خروجی‌هایی که فیزیکاً باید مثبت باشند (سختی، جرم، واریانس) عالی است.'},
    linear:{r:'(−∞, ∞)',zc:'بله',t:'فقط برای لایه خروجی رگرسیون. در لایه پنهان، کل شبکه را به یک تبدیل خطی تبدیل می‌کند.'},
  };
  const keys=['step','sigmoid','tanh','relu','leaky','elu','gelu','silu','softplus','linear'];
  const COL=['muted','gold','violet','cyan','pink','blue','green','red','gold','muted2'];
  let cur='sigmoid', all=false;
  const box=$('ae_btns');
  keys.forEach(k=>{ const b=document.createElement('button'); b.className=k===cur?'btnPrimary':'btnSecondary'; b.dataset.a=k; b.textContent=ACT[k].n; box.appendChild(b); });
  btnGroup('ae_btns','a',a=>{cur=a;all=false;draw();});
  const zs=bindSlider('ae_z',v=>v.toFixed(2),draw), th=bindSlider('ae_th',v=>v.toFixed(2),draw);
  $('ae_all').onclick=()=>{all=!all;draw();playClick();};
  function draw(){
    const P=pal(), {ctx,W,H}=fit($('ae_canvas')), area={x:42,y:24,w:W-60,h:H-52};
    const bounded=!all&&['sigmoid','tanh','step'].includes(cur);
    const YR=bounded?[-1.2,1.2]:[-1.5,3];
    const {X,Y}=plotFrame(ctx,area,[-5,5],YR,P,{gx:1,gy:bounded?0.25:0.5});
    const z0=+zs.value, thr=+th.value;
    const curve=(f,col,dash,w=2.6)=>{ ctx.strokeStyle=col; ctx.lineWidth=w; ctx.setLineDash(dash||[]); ctx.beginPath();
      for(let i=0;i<=500;i++){ const z=-5+10*i/500, y=Math.max(YR[0]-0.1,Math.min(YR[1]+0.1,f(z))); i?ctx.lineTo(X(z),Y(y)):ctx.moveTo(X(z),Y(y)); } ctx.stroke(); ctx.setLineDash([]); };
    if(all){
      keys.filter(k=>k!=='step'&&k!=='linear').forEach((k,i)=>{ curve(ACT[k].f,P[COL[keys.indexOf(k)]],null,2); });
      let lx=area.x+8, ly=area.y+10;
      keys.filter(k=>k!=='step'&&k!=='linear').forEach(k=>{ ctx.fillStyle=P[COL[keys.indexOf(k)]]; ctx.fillRect(lx,ly-2,14,4); txt(ctx,ACT[k].n,lx+18,ly,P.text,11,'left',600,'JetBrains Mono'); ly+=16; });
      $('ae_info').innerHTML='<b>مقایسه:</b> همه توابع مدرن (ReLU، GELU، SiLU، ELU) در ناحیه مثبت تقریباً خطی‌اند و اشباع نمی‌شوند؛ تفاوتشان در رفتار نزدیک صفر و ناحیه منفی است. سیگموید و tanh در دو طرف اشباع می‌شوند.';
      ['ae_f','ae_df','ae_max','ae_zc'].forEach(i=>$(i).textContent='—'); return;
    }
    const A=ACT[cur];
    // saturation shading
    ctx.fillStyle=hexA(P.red,.13);
    let inS=false,s0=0; for(let i=0;i<=400;i++){ const z=-5+10*i/400, sat=Math.abs(A.d(z))<thr;
      if(sat&&!inS){inS=true;s0=z;} if((!sat||i===400)&&inS){ inS=false; ctx.fillRect(X(s0),area.y,X(z)-X(s0),area.h); } }
    curve(A.d,P.violet,[6,5],2.2); curve(A.f,P.cyan,null,3);
    const f=A.f(z0), d=A.d(z0);
    ctx.strokeStyle=hexA(P.gold,.9); ctx.lineWidth=1.5; ctx.beginPath(); ctx.moveTo(X(z0-1.3),Y(f-1.3*d)); ctx.lineTo(X(z0+1.3),Y(f+1.3*d)); ctx.stroke();
    ctx.fillStyle=P.gold; ctx.beginPath(); ctx.arc(X(z0),Y(Math.max(YR[0],Math.min(YR[1],f))),6.5,0,7); ctx.fill();
    ctx.fillStyle=P.violet; ctx.beginPath(); ctx.arc(X(z0),Y(Math.max(YR[0],Math.min(YR[1],d))),5,0,7); ctx.fill();
    txt(ctx,`— f(z) = ${A.n}`,area.x+10,area.y+10,P.cyan,12,'left',700,'JetBrains Mono');
    txt(ctx,"- - f′(z)",area.x+10,area.y+28,P.violet,12,'left',700,'JetBrains Mono');
    txt(ctx,'ناحیه اشباع',area.x+area.w-8,area.y+10,P.red,11.5,'right',700);
    let mx=0; for(let i=0;i<=1000;i++){ mx=Math.max(mx,A.d(-5+10*i/1000)); }
    $('ae_f').textContent=f.toFixed(4); $('ae_df').textContent=d.toFixed(4); $('ae_max').textContent=mx.toFixed(3); $('ae_zc').textContent=INFO[cur].zc;
    $('ae_info').innerHTML=`<b>${A.n} — برد ${INFO[cur].r}:</b> ${INFO[cur].t}`;
  }
  simsInit.act=draw;
})();

/* ============================================================
   شبیه‌ساز ۴ — گرادیان محوشونده
   ============================================================ */
(function(){
  let act='sigmoid', init='xavier', seed=7;
  const Ls=bindSlider('vg_L',v=>toFa(v),draw), Ss=bindSlider('vg_s',v=>v.toFixed(2)+'×',draw);
  btnGroup('vg_act','a',a=>{act=a;draw();}); btnGroup('vg_init','i',i=>{init=i;draw();});
  $('vg_new').onclick=()=>{seed++;draw();playClick();};
  function compute(){
    const L=+Ls.value, n=32, sc=+Ss.value, rng=mulberry32(seed*97+1), A=ACT[act];
    const std=(init==='xavier'?Math.sqrt(2/(n+n)):init==='he'?Math.sqrt(2/n):1)*sc;
    let a=Array.from({length:n},()=>gauss(rng)); const Ws=[], zs=[];
    for(let l=0;l<L;l++){ const W=Array.from({length:n*n},()=>gauss(rng)*std); const z=new Array(n);
      for(let j=0;j<n;j++){ let s=0; for(let i=0;i<n;i++) s+=W[j*n+i]*a[i]; z[j]=s; }
      Ws.push(W); zs.push(z); a=z.map(A.f); }
    let g=Array.from({length:n},()=>gauss(rng)); const gn=Math.hypot(...g); g=g.map(v=>v/gn);
    const norms=new Array(L);
    norms[L-1]=1;
    for(let l=L-1;l>0;l--){ const d=g.map((v,j)=>v*A.d(zs[l][j])); const W=Ws[l]; const ng=new Array(n).fill(0);
      for(let j=0;j<n;j++) for(let i=0;i<n;i++) ng[i]+=W[j*n+i]*d[j]; g=ng; norms[l-1]=Math.hypot(...g); }
    return norms;
  }
  function draw(){
    const P=pal(), {ctx,W,H}=fit($('vg_canvas')), norms=compute(), L=norms.length;
    const area={x:52,y:30,w:W-70,h:H-64};
    const lg=norms.map(v=>Math.log10(Math.max(v,1e-30)));
    let lo=Math.min(-1,Math.floor(Math.min(...lg))), hi=Math.max(1,Math.ceil(Math.max(...lg)));
    lo=Math.max(lo,-30); const Y=v=>area.y+area.h-(Math.max(v,lo)-lo)/(hi-lo)*area.h;
    ctx.strokeStyle=hexA(P.muted2,.25); const stepk=Math.ceil((hi-lo)/8);
    for(let k=lo;k<=hi;k+=stepk){ ctx.beginPath(); ctx.moveTo(area.x,Y(k)); ctx.lineTo(area.x+area.w,Y(k)); ctx.stroke(); txt(ctx,'1e'+k,area.x-6,Y(k),P.muted2,10,'right',500,'JetBrains Mono'); }
    ctx.strokeStyle=P.gold; ctx.setLineDash([5,4]); ctx.beginPath(); ctx.moveTo(area.x,Y(0)); ctx.lineTo(area.x+area.w,Y(0)); ctx.stroke(); ctx.setLineDash([]);
    const bw=area.w/L;
    lg.forEach((v,i)=>{ const col=v<-3?P.red:(v>3?P.pink:P.green); const y0=Y(Math.max(lo,Math.min(0,v))), y1=Y(Math.max(0,v));
      const top=Math.min(Y(v),Y(0)), h=Math.abs(Y(v)-Y(0));
      ctx.fillStyle=hexA(col,.8); ctx.fillRect(area.x+i*bw+bw*0.15,top,bw*0.7,Math.max(1,h));
      if(L<=16||i%2===0) txt(ctx,toFa(i+1),area.x+i*bw+bw/2,area.y+area.h+12,P.muted2,10); });
    txt(ctx,'← لایه ۱ (نزدیک ورودی)',area.x,H-8,P.muted,10.5,'left'); txt(ctx,'(نزدیک خروجی) لایه آخر →',area.x+area.w,H-8,P.muted,10.5,'right'); txt(ctx,'گرادیان از راست به چپ برمی‌گردد',W/2,H-8,P.gold,10.5);
    txt(ctx,`${ACT[act].n} · ${init==='naive'?'N(0,1)':init==='he'?'He':'Xavier'} · عرض ۳۲ · log₁₀‖∂L/∂a⁽ˡ⁾‖`,W/2,12,P.text,12,'center',700);
    const r=norms[0]/norms[L-1];
    $('vg_last').textContent=fmt(norms[L-1]); $('vg_first').textContent=fmt(norms[0]); $('vg_ratio').textContent=fmt(r);
    const info=$('vg_info');
    if(r<1e-3) info.innerHTML=`<b style="color:var(--red)">محوشدگی:</b> گرادیان لایه اول ${fmt(r)} برابر لایه آخر است؛ لایه‌های ابتدایی عملاً آموزش نمی‌بینند. ${act==='sigmoid'?'علت اصلی: σ′ ≤ 0.25 در هر لایه ضرب می‌شود. tanh یا ReLU با مقداردهی متناسب را امتحان کنید.':'مقیاس وزن یا روش مقداردهی را تغییر دهید.'}`;
    else if(r>1e3) info.innerHTML=`<b style="color:var(--pink)">انفجار:</b> گرادیان در مسیر برگشت ${fmt(r)} برابر بزرگ شده؛ آموزش ناپایدار و NaN. معمولاً از وزن‌های اولیه بزرگ (مثل N(0,1)) ناشی می‌شود. راه‌حل: مقداردهی Xavier/He، نرمال‌سازی و Gradient Clipping.`;
    else info.innerHTML=`<b style="color:var(--green)">سالم:</b> نُرم گرادیان در همه لایه‌ها هم‌مرتبه است (نسبت ${fmt(r)}). این همان هدف مقداردهی اصولی است: واریانس سیگنال در عبور رو به جلو و رو به عقب ثابت بماند. ترکیب پیشنهادی: tanh + Xavier یا ReLU + He.`;
  }
  simsInit.vanish=draw;
})();

/* ============================================================
   شبیه‌ساز ۵ — Softmax و دما
   ============================================================ */
(function(){
  let tc=0; const z=[1,2,3].map(i=>bindSlider('sm_z'+i,v=>v.toFixed(1),draw)), T=bindSlider('sm_T',v=>v.toFixed(1),draw);
  btnGroup('sm_true','c',c=>{tc=+c;draw();});
  function draw(){
    const P=pal(), {ctx,W,H}=fit($('sm_canvas')), zz=z.map(s=>+s.value), t=+T.value;
    const m=Math.max(...zz), e=zz.map(v=>Math.exp((v-m)/t)), S=e.reduce((a,b)=>a+b), p=e.map(v=>v/S);
    const names=['سالم','عیب داخلی','عیب خارجی'], cols=[P.green,P.gold,P.red];
    const bw=Math.min(120,(W-120)/3*0.6), gap=(W-60)/3, base=H-36, top=26, hh=base-top;
    ctx.strokeStyle=hexA(P.muted2,.3); [0,0.25,0.5,0.75,1].forEach(v=>{ const y=base-v*hh; ctx.beginPath(); ctx.moveTo(30,y); ctx.lineTo(W-10,y); ctx.stroke(); txt(ctx,v+'',24,y,P.muted2,10,'right',500,'JetBrains Mono'); });
    p.forEach((v,i)=>{ const x=40+gap*i+gap/2-bw/2; ctx.fillStyle=hexA(cols[i],.8); ctx.fillRect(x,base-v*hh,bw,v*hh);
      if(i===tc){ ctx.strokeStyle=P.text; ctx.lineWidth=2.5; ctx.setLineDash([5,3]); ctx.strokeRect(x-4,top-4,bw+8,hh+8); ctx.setLineDash([]); }
      txt(ctx,v.toFixed(3),x+bw/2,base-v*hh-10,P.text,12.5,'center',800,'JetBrains Mono');
      txt(ctx,`${names[i]}  (z=${zz[i].toFixed(1)})`,x+bw/2,base+16,P.muted,12); });
    $('sm_sum').textContent=p.reduce((a,b)=>a+b).toFixed(3);
    $('sm_ce').textContent=(-Math.log(Math.max(p[tc],1e-12))).toFixed(3);
    $('sm_grad').textContent='('+p.map((v,i)=>(v-(i===tc?1:0)).toFixed(2)).join(', ')+')';
  }
  simsInit.softmax=draw;
})();

/* ============================================================
   شبیه‌ساز ۶ — Backprop گام‌به‌گام
   ============================================================ */
(function(){
  const s1=bindSlider('bp_x1',v=>v.toFixed(1),()=>{phase=0;compute();draw();}), s2=bindSlider('bp_x2',v=>v.toFixed(1),()=>{phase=0;compute();draw();});
  const st=bindSlider('bp_t',v=>v.toFixed(2),()=>{phase=0;compute();draw();}), se=bindSlider('bp_eta',v=>v.toFixed(1));
  let W1,b1,w2,b2,phase=0,it=0,C={},hist=[];
  function resetW(){ W1=[[0.5,-0.4],[0.3,0.8]]; b1=[0.1,-0.2]; w2=[0.7,-0.6]; b2=0.05; phase=0; it=0; hist=[]; compute(); hist.push(C.L); draw(); }
  function compute(){
    const x=[+s1.value,+s2.value], t=+st.value;
    const z1=[0,1].map(j=>W1[j][0]*x[0]+W1[j][1]*x[1]+b1[j]), h=z1.map(sgm);
    const z2=w2[0]*h[0]+w2[1]*h[1]+b2, y=sgm(z2), L=0.5*(y-t)**2;
    const d2=(y-t)*y*(1-y), gw2=[d2*h[0],d2*h[1]], d1=[0,1].map(j=>d2*w2[j]*h[j]*(1-h[j])), gW1=[0,1].map(j=>[d1[j]*x[0],d1[j]*x[1]]);
    C={x,t,z1,h,z2,y,L,d2,gw2,d1,gW1};
  }
  function update(){ const n=+se.value;
    for(let j=0;j<2;j++){ for(let i=0;i<2;i++) W1[j][i]-=n*C.gW1[j][i]; b1[j]-=n*C.d1[j]; w2[j]-=n*C.gw2[j]; } b2-=n*C.d2; }
  const PH=['آماده','Forward: لایه پنهان','Forward: خروجی','Loss','Backward: خروجی','Backward: پنهان','Update'];
  function lossNow(){ const keep=C; compute(); const L=C.L; C=keep; return L; }
  function next(){ if(phase===6){ phase=1; compute(); } else { phase++; if(phase===6){ update(); it++; hist.push(lossNow()); } } draw(); playClick(); }
  function fullIter(){ compute(); update(); it++; compute(); hist.push(C.L); phase=3; draw(); }
  $('bp_next').onclick=next;
  $('bp_full').onclick=()=>{fullIter();playClick();};
  $('bp_100').onclick=()=>{ for(let k=0;k<100;k++){ compute(); update(); it++; compute(); hist.push(C.L);} phase=3; draw(); playClick(); };
  $('bp_reset').onclick=resetW;
  function draw(){
    const P=pal(), {ctx,W,H}=fit($('bp_canvas'));
    const nx=W*0.1, nh=W*0.4, ny=W*0.66;
    const pi=[{x:nx,y:H*0.3},{x:nx,y:H*0.72}], ph=[{x:nh,y:H*0.24},{x:nh,y:H*0.76}], po={x:ny,y:H*0.5};
    const show=k=>phase>=k;
    const edge=(a,b,w,g,fr,showG)=>{ ctx.strokeStyle=w>=0?hexA(P.cyan,.75):hexA(P.red,.75); ctx.lineWidth=1+Math.min(5,Math.abs(w)*3);
      ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke();
      const mx=a.x+(b.x-a.x)*fr, my=a.y+(b.y-a.y)*fr;
      ctx.fillStyle=hexA(P.light?'#ffffff':'#030610',.85); ctx.fillRect(mx-34,my-10,68,showG?36:20);
      txt(ctx,w.toFixed(3),mx,my,P.gold,11.5,'center',800,'JetBrains Mono');
      if(showG) txt(ctx,'∇'+(g>=0?'+':'')+g.toFixed(4),mx,my+16,P.pink,10.5,'center',700,'JetBrains Mono'); };
    for(let j=0;j<2;j++) for(let i=0;i<2;i++) edge(pi[i],ph[j],W1[j][i],C.gW1[j][i],i===j?0.5:0.24,show(5)&&phase<6);
    for(let j=0;j<2;j++) edge(ph[j],po,w2[j],C.gw2[j],0.45,show(4)&&phase<6);
    const node=(p,r,col,top,mid,bot)=>{ ctx.fillStyle=hexA(col,.2); ctx.strokeStyle=col; ctx.lineWidth=2.5; ctx.beginPath(); ctx.arc(p.x,p.y,r,0,7); ctx.fill(); ctx.stroke();
      if(top) txt(ctx,top,p.x,p.y-r-12,P.muted,11.5,'center',600); if(mid) txt(ctx,mid,p.x,p.y,P.text,12,'center',800,'JetBrains Mono'); if(bot) txt(ctx,bot,p.x,p.y+r+13,P.pink,10.5,'center',700,'JetBrains Mono'); };
    pi.forEach((p,i)=>node(p,22,P.cyan,'x'+'₁₂'[i],C.x[i].toFixed(1)));
    ph.forEach((p,j)=>node(p,30,P.violet,`h${'₁₂'[j]}  b=${b1[j].toFixed(3)}`,show(1)?C.h[j].toFixed(4):'?',show(5)&&phase<6?'δ='+C.d1[j].toFixed(4):(show(1)?'z='+C.z1[j].toFixed(3):'')));
    node(po,32,P.green,`y  b=${b2.toFixed(3)}`,show(2)?C.y.toFixed(4):'?',show(4)&&phase<6?'δ='+C.d2.toFixed(4):(show(2)?'z='+C.z2.toFixed(3):''));
    // loss box
    const lx=W*0.8;
    ctx.strokeStyle=P.red; ctx.fillStyle=hexA(P.red,.12); ctx.lineWidth=2; ctx.beginPath(); ctx.roundRect(lx-10,H*0.5-26,W*0.19,52,10); ctx.fill(); ctx.stroke();
    txt(ctx,`t = ${C.t.toFixed(2)}`,lx+W*0.085,H*0.5-10,P.muted,11.5,'center',600,'JetBrains Mono');
    txt(ctx,show(3)?`L = ${C.L.toFixed(5)}`:'L = ?',lx+W*0.085,H*0.5+10,P.text,12.5,'center',800,'JetBrains Mono');
    ctx.strokeStyle=P.text; ctx.lineWidth=1.5; ctx.beginPath(); ctx.moveTo(po.x+32,po.y); ctx.lineTo(lx-10,po.y); ctx.stroke();
    // mini loss history
    if(hist.length>1){ const hx=W*0.79, hy=H*0.72, hw=W*0.19, hh=H*0.22, mx=Math.max(...hist);
      ctx.strokeStyle=hexA(P.muted2,.4); ctx.strokeRect(hx,hy,hw,hh); ctx.strokeStyle=P.gold; ctx.lineWidth=2; ctx.beginPath();
      hist.forEach((v,i)=>{ const X=hx+i/(hist.length-1)*hw, Y=hy+hh-(v/mx)*hh*0.95; i?ctx.lineTo(X,Y):ctx.moveTo(X,Y); }); ctx.stroke();
      txt(ctx,'L در تکرارها',hx+hw/2,hy-9,P.muted,10.5); }
    $('bp_it').textContent=toFa(it); $('bp_y').textContent=show(2)?C.y.toFixed(4):'—'; $('bp_L').textContent=show(3)?C.L.toFixed(5):'—'; $('bp_ph').textContent=PH[phase];
    const I=$('bp_info'), f=v=>v.toFixed(4);
    const msg=[
      '<b>شروع:</b> وزن‌های مثال ۸ روی یال‌ها نوشته شده‌اند (آبی مثبت، قرمز منفی، ضخامت ∝ |w|). «گام بعد» را بزنید.',
      `<b>لایه پنهان:</b> z₁ = ${f(W1[0][0])}·${C.x[0]} + ${f(W1[0][1])}·${C.x[1]} + ${f(b1[0])} = <b>${f(C.z1[0])}</b> → h₁ = σ(z₁) = <b>${f(C.h[0])}</b> ؛ z₂ = <b>${f(C.z1[1])}</b> → h₂ = <b>${f(C.h[1])}</b>`,
      `<b>خروجی:</b> z = ${f(w2[0])}·${f(C.h[0])} + (${f(w2[1])})·${f(C.h[1])} + ${f(b2)} = <b>${f(C.z2)}</b> → y = σ(z) = <b>${f(C.y)}</b>`,
      `<b>خطا:</b> L = ½(y − t)² = ½(${f(C.y)} − ${C.t})² = <b>${C.L.toFixed(5)}</b>`,
      `<b>Backward خروجی:</b> δ = (y − t)·y(1 − y) = <b>${f(C.d2)}</b> ؛ ∂L/∂w₂ = δ·h = (${f(C.gw2[0])}, ${f(C.gw2[1])}) ؛ ∂L/∂b₂ = δ (صورتی روی یال‌ها)`,
      `<b>Backward پنهان:</b> δⱼ = δ·w₂ⱼ·hⱼ(1 − hⱼ) = (${f(C.d1[0])}, ${f(C.d1[1])}) ؛ ∂L/∂W₁[j,i] = δⱼ·xᵢ. ${C.x[1]===0?'چون x₂ = 0، گرادیان یال‌های x₂ صفر است.':''}`,
      `<b>به‌روزرسانی (η = ${se.value}):</b> همه وزن‌ها θ ← θ − η∇θ شدند. اعداد جدید روی یال‌ها هستند. «گام بعد» تکرار بعدی را با وزن‌های جدید شروع می‌کند.`];
    I.innerHTML=msg[phase];
  }
  resetW(); simsInit.bp=draw;
})();

/* ============================================================
   شبیه‌ساز ۷ — مسابقه بهینه‌سازها
   ============================================================ */
(function(){
  const FN={
    valley:{f:(x,y)=>0.1*x*x+2*y*y, g:(x,y)=>[0.2*x,4*y], xr:[-5,5], yr:[-3,3], s:[-4.5,2.2], min:[0,0]},
    rosen:{f:(x,y)=>(1-x)**2+10*(y-x*x)**2, g:(x,y)=>[-2*(1-x)-40*x*(y-x*x),20*(y-x*x)], xr:[-2,2], yr:[-1,3], s:[-1.6,2.4], min:[1,1]},
    multi:{f:(x,y)=>0.06*(x*x+y*y)-0.6*Math.cos(1.6*x)*Math.cos(1.6*y)+0.6, g:(x,y)=>[0.12*x+0.96*Math.sin(1.6*x)*Math.cos(1.6*y),0.12*y+0.96*Math.cos(1.6*x)*Math.sin(1.6*y)], xr:[-5,5], yr:[-4,4], s:[4,3.2], min:[0,0]},
  };
  const OPT=[
    {n:'SGD',c:'muted'},{n:'Momentum',c:'cyan'},{n:'RMSprop',c:'violet'},{n:'Adam',c:'gold'},{n:'AdamW',c:'green'}];
  let fk='valley', start=null, paths=[], states=[], timer=null, steps=0, bg=null, bgKey='';
  const lrS=bindSlider('op_lr',v=>Math.pow(10,v).toFixed(3),()=>{reset();});
  btnGroup('op_fn','f',f=>{fk=f;start=null;reset();});
  function reset(){ stop(); const F=FN[fk]; const s=start||F.s; steps=0;
    paths=OPT.map(()=>[[s[0],s[1]]]); states=OPT.map(()=>({x:s[0],y:s[1],m:[0,0],v:[0,0],t:0})); draw(); }
  function stepAll(){ const F=FN[fk], lr=Math.pow(10,+lrS.value);
    states.forEach((S,k)=>{ if(!isFinite(S.x)||Math.abs(S.x)>1e3) return; let [gx,gy]=F.g(S.x,S.y); const g=[gx,gy]; S.t++;
      if(k===0){ S.x-=lr*gx; S.y-=lr*gy; }
      else if(k===1){ S.m=S.m.map((m,i)=>0.9*m+g[i]); S.x-=lr*S.m[0]; S.y-=lr*S.m[1]; }
      else if(k===2){ S.v=S.v.map((v,i)=>0.9*v+0.1*g[i]*g[i]); S.x-=lr*gx/Math.sqrt(S.v[0]+1e-8); S.y-=lr*gy/Math.sqrt(S.v[1]+1e-8); }
      else { S.m=S.m.map((m,i)=>0.9*m+0.1*g[i]); S.v=S.v.map((v,i)=>0.999*v+0.001*g[i]*g[i]);
        const mh=S.m.map(m=>m/(1-Math.pow(0.9,S.t))), vh=S.v.map(v=>v/(1-Math.pow(0.999,S.t)));
        S.x-=lr*mh[0]/(Math.sqrt(vh[0])+1e-8); S.y-=lr*mh[1]/(Math.sqrt(vh[1])+1e-8);
        if(k===4){ S.x-=lr*0.05*S.x; S.y-=lr*0.05*S.y; } }
      paths[k].push([S.x,S.y]); });
    steps++; }
  function stop(){ if(timer){cancelAnimationFrame(timer);timer=null;} $('op_run').innerHTML='<i data-lucide="play"></i> اجرا'; lucide.createIcons(); }
  $('op_run').onclick=()=>{ if(timer){stop();return;} $('op_run').innerHTML='<i data-lucide="pause"></i> توقف'; lucide.createIcons();
    const loop=()=>{ if(!isActive('opt')||steps>=500){stop();return;} for(let i=0;i<2;i++) stepAll(); draw(); timer=requestAnimationFrame(loop); }; loop(); };
  $('op_reset').onclick=()=>{start=null;reset();};
  $('op_canvas').addEventListener('click',e=>{ const r=e.target.getBoundingClientRect(), F=FN[fk];
    start=[F.xr[0]+(e.clientX-r.left)/r.width*(F.xr[1]-F.xr[0]), F.yr[1]-(e.clientY-r.top)/r.height*(F.yr[1]-F.yr[0])]; reset(); });
  function draw(){
    const P=pal(), cv=$('op_canvas'), {ctx,W,H}=fit(cv), F=FN[fk];
    const X=x=>(x-F.xr[0])/(F.xr[1]-F.xr[0])*W, Y=y=>H-(y-F.yr[0])/(F.yr[1]-F.yr[0])*H;
    const key=fk+W+'x'+H+P.light;
    if(bgKey!==key){
      const off=document.createElement('canvas'); off.width=W; off.height=H; const o=off.getContext('2d'), img=o.createImageData(W,H);
      const c1=rgb(P.light?'#dbe6f5':'#0a1530'), c2=rgb(P.light?'#7c3aed':'#a78bfa');
      for(let j=0;j<H;j++) for(let i=0;i<W;i++){ const x=F.xr[0]+i/W*(F.xr[1]-F.xr[0]), y=F.yr[1]-j/H*(F.yr[1]-F.yr[0]);
        const v=Math.log(1+F.f(x,y)); const band=(v*4)%1<0.06; let tt=Math.min(1,v/Math.log(1+F.f(F.xr[1],F.yr[1])));
        const k=(j*W+i)*4; for(let c=0;c<3;c++) img.data[k+c]=c1[c]+(c2[c]-c1[c])*tt*0.55+(band?40:0); img.data[k+3]=255; }
      o.putImageData(img,0,0); bg=off; bgKey=key; }
    ctx.drawImage(bg,0,0,W,H);
    ctx.fillStyle=P.text; ctx.font='bold 16px sans-serif'; ctx.textAlign='center'; ctx.fillText('★',X(F.min[0]),Y(F.min[1])+5);
    paths.forEach((p,k)=>{ ctx.strokeStyle=P[OPT[k].c]; ctx.lineWidth=2.2; ctx.beginPath();
      p.forEach((q,i)=>{ const x=Math.max(-50,Math.min(W+50,X(q[0]))), y=Math.max(-50,Math.min(H+50,Y(q[1]))); i?ctx.lineTo(x,y):ctx.moveTo(x,y); }); ctx.stroke();
      const q=p[p.length-1]; ctx.fillStyle=P[OPT[k].c]; ctx.beginPath(); ctx.arc(X(q[0]),Y(q[1]),5,0,7); ctx.fill(); });
    ctx.fillStyle=P.text; ctx.beginPath(); ctx.arc(X(paths[0][0][0]),Y(paths[0][0][1]),6,0,7); ctx.fill();
    txt(ctx,`گام ${toFa(steps)} از ۵۰۰`,W-10,14,P.text,12,'right',700);
    $('op_legend').innerHTML=OPT.map((o,k)=>{ const s=states[k]; const v=F.f(s.x,s.y);
      return `<span><i style="background:${P[o.c]}"></i>${o.n}: f = ${isFinite(v)&&Math.abs(s.x)<1e3?fmt(v,4):'واگرا 💥'}</span>`; }).join('');
  }
  reset(); simsInit.opt=()=>{bgKey='';draw();};
})();

/* ============================================================
   شبیه‌ساز ۸ — زمین بازی MLP
   ============================================================ */
(function(){
  let dk='xor', act='tanh', net, data, ep=0, hist={tr:[],te:[]}, timer=null, seed=3;
  const hS=bindSlider('pg_h',v=>toFa(v),()=>rebuild()), lS=bindSlider('pg_l',v=>toFa(v),()=>rebuild());
  const lrS=bindSlider('pg_lr',v=>Math.pow(10,v).toFixed(3)), l2S=bindSlider('pg_l2',v=>v.toFixed(3));
  btnGroup('pg_data','d',d=>{dk=d;makeData();rebuild();}); btnGroup('pg_act','a',a=>{act=a;rebuild();});
  function gen(n,r){
    const P=[], add=(x,y,c)=>P.push([[x,y],c]);
    for(let i=0;i<n;i++){
      if(dk==='xor'){ let x=r()*2-1,y=r()*2-1; if(Math.abs(x)<0.08) x+=0.16*Math.sign(x||1); if(Math.abs(y)<0.08) y+=0.16*Math.sign(y||1); add(x*0.95,y*0.95,x*y<0?1:0); }
      else if(dk==='circle'){ const c=i%2, rr=c?r()*0.45:0.62+r()*0.33, a=r()*6.283; add(rr*Math.cos(a)+gauss(r)*0.04,rr*Math.sin(a)+gauss(r)*0.04,c); }
      else if(dk==='moons'){ const c=i%2, a=r()*Math.PI; let x=c?1-Math.cos(a):Math.cos(a), y=c?0.5-Math.sin(a):Math.sin(a); add((x-0.5)*0.62+gauss(r)*0.07,(y-0.25)*0.85+gauss(r)*0.07,c); }
      else if(dk==='spiral'){ const c=i%2, t=r()*1, a=t*3.4*Math.PI+(c?Math.PI:0), rr=0.08+t*0.85; add(rr*Math.cos(a)+gauss(r)*0.03,rr*Math.sin(a)+gauss(r)*0.03,c); }
      else { // bearing: RMS∈[0.3,1.7], Kurt∈[2.6,7]
        const rms=0.3+r()*1.4, ku=2.6+r()*4.4; let c=(rms>0.9||ku>4.2)?1:0;
        const dist=Math.min(Math.abs(rms-0.9)/1.4,Math.abs(ku-4.2)/4.4); if(dist<0.04&&r()<0.35) c=1-c;
        add((rms-1.0)/0.7,(ku-4.8)/2.2,c); }
    }
    return P;
  }
  function makeData(){ const r=mulberry32(seed*13+dk.length); data={tr:gen(160,r),te:gen(120,r)}; }
  function sizes(){ const h=+hS.value, l=+lS.value; return [2,...Array(l).fill(h),1]; }
  function rebuild(){ stop(); net=new MLP(sizes(),act,'sigmoid',seed); ep=0; hist={tr:[],te:[]}; draw(); }
  function stats(set){ let L=0,ok=0; set.forEach(([x,c])=>{ const p=Math.min(1-1e-9,Math.max(1e-9,net.predict(x))); L+=-(c*Math.log(p)+(1-c)*Math.log(1-p)); if((p>0.5?1:0)===c) ok++; }); return {L:L/set.length,acc:ok/set.length}; }
  function trainK(k){ const X=data.tr.map(d=>d[0]), Y=data.tr.map(d=>d[1]), lr=Math.pow(10,+lrS.value), l2=+l2S.value;
    for(let i=0;i<k;i++){ net.epoch(X,Y,lr,l2); ep++; if(ep%2===0){ hist.tr.push(stats(data.tr).L); hist.te.push(stats(data.te).L); } } }
  function stop(){ if(timer){cancelAnimationFrame(timer);timer=null;} $('pg_run').innerHTML='<i data-lucide="play"></i> آموزش'; lucide.createIcons(); }
  $('pg_run').onclick=()=>{ if(timer){stop();return;} $('pg_run').innerHTML='<i data-lucide="pause"></i> توقف'; lucide.createIcons();
    const loop=()=>{ if(!isActive('play')||ep>=3000){stop();return;} trainK(4); draw(); timer=requestAnimationFrame(loop); }; loop(); };
  $('pg_step').onclick=()=>{ trainK(10); draw(); playClick(); };
  $('pg_reset').onclick=()=>{ seed++; rebuild(); playClick(); };
  function draw(){
    const P=pal(), cv=$('pg_canvas'), {ctx,W,H}=fit(cv), N=56;
    const ca=rgb(P.red), cb=rgb(P.cyan), off=document.createElement('canvas'); off.width=N; off.height=N; const o=off.getContext('2d'), img=o.createImageData(N,N);
    for(let j=0;j<N;j++) for(let i=0;i<N;i++){ const p=net.predict([-1.1+2.2*(i+.5)/N, 1.1-2.2*(j+.5)/N]); const k=(j*N+i)*4;
      const a=Math.abs(p-0.5)*2*0.55+0.08; const c=p>0.5?cb:ca; for(let q=0;q<3;q++) img.data[k+q]=c[q]; img.data[k+3]=a*255; }
    o.putImageData(img,0,0); ctx.imageSmoothingEnabled=true; ctx.drawImage(off,0,0,W,H);
    const X=x=>(x+1.1)/2.2*W, Y=y=>(1.1-y)/2.2*H;
    data.te.forEach(([x,c])=>{ ctx.strokeStyle=c?P.cyan:P.red; ctx.lineWidth=1.5; ctx.beginPath(); ctx.arc(X(x[0]),Y(x[1]),3.5,0,7); ctx.stroke(); });
    data.tr.forEach(([x,c])=>{ ctx.fillStyle=c?P.cyan:P.red; ctx.strokeStyle=P.light?'#fff':'#000'; ctx.lineWidth=1; ctx.beginPath(); ctx.arc(X(x[0]),Y(x[1]),4.5,0,7); ctx.fill(); ctx.stroke(); });
    if(dk==='bearing'){ txt(ctx,'RMS (g) →',W-8,H-10,P.text,11.5,'right',700); txt(ctx,'↑ Kurtosis',8,12,P.text,11.5,'left',700);
      [0.5,1.0,1.5].forEach(v=>txt(ctx,v+'',X((v-1)/0.7),H-24,P.muted,10,'center',600,'JetBrains Mono'));
      [3,4,5,6,7].forEach(v=>txt(ctx,v+'',22,Y((v-4.8)/2.2),P.muted,10,'center',600,'JetBrains Mono'));
      txt(ctx,'قرمز = سالم · آبی = معیوب',W/2,12,P.text,11.5,'center',700); }
    const s1=stats(data.tr), s2=stats(data.te);
    $('pg_ep').textContent=toFa(ep); $('pg_tr').textContent=s1.L.toFixed(4); $('pg_acc').textContent=(s1.acc*100).toFixed(1)+'%'; $('pg_te').textContent=(s2.acc*100).toFixed(1)+'%'; $('pg_np').textContent=net.nParams();
    lossChart($('pg_loss'),[{name:'train',data:hist.tr,color:P.cyan},{name:'test',data:hist.te,color:P.gold}],P,{title:'BCE Loss — '+sizes().join('–')+' · '+ACT[act].n,xmax:ep});
  }
  makeData(); rebuild(); simsInit.play=draw;
})();

/* ============================================================
   شبیه‌ساز ۹ — تقریب تابع و Overfitting
   ============================================================ */
(function(){
  const TG={
    duffing:{f:x=>(x+2*x*x*x)/3, n:'F = (x + 2x³)/3', xl:'جابه‌جایی x', yl:'نیروی فنر'},
    stribeck:{f:v=>{ const s=Math.tanh(v/0.02); return (s*(0.5+0.3*Math.exp(-((v/0.15)**2)))+0.3*v)/0.9; }, n:'Stribeck friction', xl:'سرعت لغزش v', yl:'نیروی اصطکاک'},
    sin:{f:x=>Math.exp(-1.1*(x+1))*Math.cos(8*(x+1)), n:'e^{-ζωt} cos(ωt)', xl:'زمان t', yl:'جابه‌جایی'},
    step:{f:x=>x>0?0.8:-0.8, n:'step', xl:'x', yl:'y'},
  };
  let tk='duffing', act='tanh', esStopped=false, net, D, ep=0, hist={tr:[],va:[]}, best={v:1e9,e:-1,snap:null}, timer=null, seed=11;
  const hS=bindSlider('ff_h',v=>toFa(v),()=>rebuild()), nS=bindSlider('ff_n',v=>toFa(v),()=>{makeData();rebuild();});
  const sS=bindSlider('ff_s',v=>v.toFixed(2),()=>{makeData();rebuild();}), l2S=bindSlider('ff_l2',v=>v.toFixed(4));
  btnGroup('ff_tgt','t',t=>{tk=t;makeData();rebuild();}); btnGroup('ff_act','a',a=>{act=a;rebuild();});
  $('ff_parts').onchange=()=>draw();
  function makeData(){ const r=mulberry32(seed*31+tk.length), n=+nS.value, s=+sS.value, f=TG[tk].f;
    const tr=[], va=[]; for(let i=0;i<n;i++){ const x=-1+2*r(); tr.push([x,f(x)+gauss(r)*s]); }
    for(let i=0;i<60;i++){ const x=-1+2*r(); va.push([x,f(x)+gauss(r)*s]); } D={tr,va}; }
  function rebuild(){ stop(); net=new MLP([1,+hS.value,1],act,'linear',seed); ep=0; hist={tr:[],va:[]}; best={v:1e9,e:-1,snap:null}; esStopped=false; draw(); }
  function mse(set){ let s=0; set.forEach(([x,y])=>{ const e=net.predict([x])-y; s+=e*e; }); return s/set.length; }
  function trainK(k){ const X=D.tr.map(d=>[d[0]]), Y=D.tr.map(d=>d[1]), l2=+l2S.value;
    for(let i=0;i<k;i++){ net.epoch(X,Y,0.01,l2); ep++;
      if(ep%5===0){ const tr=mse(D.tr), va=mse(D.va); hist.tr.push(tr); hist.va.push(va);
        if(va<best.v){ best={v:va,e:ep,snap:net.snapshot(),idx:hist.va.length-1}; }
        if($('ff_es').checked && ep-best.e>600){ net.restore(best.snap); esStopped=true; stop(); return false; } } }
    return true; }
  function stop(){ if(timer){cancelAnimationFrame(timer);timer=null;} $('ff_run').innerHTML='<i data-lucide="play"></i> آموزش'; lucide.createIcons(); }
  $('ff_run').onclick=()=>{ if(timer){stop();return;} $('ff_run').innerHTML='<i data-lucide="pause"></i> توقف'; lucide.createIcons();
    const loop=()=>{ if(!isActive('fit')||ep>=8000||esStopped){stop();return;} const go=trainK(20); draw(); if(go) timer=requestAnimationFrame(loop); }; loop(); };
  $('ff_reset').onclick=()=>{seed++;makeData();rebuild();playClick();};
  function draw(){
    const P=pal(), {ctx,W,H}=fit($('ff_canvas')), T=TG[tk], area={x:40,y:22,w:W-54,h:H-50};
    const {X,Y}=plotFrame(ctx,area,[-1,1],[-1.6,1.6],P,{gx:0.5,gy:0.5});
    ctx.save(); ctx.beginPath(); ctx.rect(area.x,area.y,area.w,area.h); ctx.clip();
    if($('ff_parts').checked && act!=='linear'){
      const Hn=net.sizes[1], W1=net.W[0], b1=net.b[0], W2=net.W[1];
      for(let j=0;j<Hn;j++){ ctx.strokeStyle=hexA(P.violet,.35); ctx.lineWidth=1.2; ctx.beginPath();
        for(let i=0;i<=120;i++){ const x=-1+2*i/120, v=W2[j]*ACT[act].f(W1[j]*x+b1[j]); i?ctx.lineTo(X(x),Y(v)):ctx.moveTo(X(x),Y(v)); } ctx.stroke(); } }
    ctx.strokeStyle=hexA(P.text,.6); ctx.lineWidth=1.5; ctx.setLineDash([6,5]); ctx.beginPath();
    for(let i=0;i<=300;i++){ const x=-1+2*i/300; i?ctx.lineTo(X(x),Y(T.f(x))):ctx.moveTo(X(x),Y(T.f(x))); } ctx.stroke(); ctx.setLineDash([]);
    D.va.forEach(([x,y])=>{ ctx.strokeStyle=P.gold; ctx.lineWidth=1.3; ctx.beginPath(); ctx.arc(X(x),Y(y),3.2,0,7); ctx.stroke(); });
    D.tr.forEach(([x,y])=>{ ctx.fillStyle=P.cyan; ctx.beginPath(); ctx.arc(X(x),Y(y),4.5,0,7); ctx.fill(); });
    ctx.strokeStyle=P.green; ctx.lineWidth=3; ctx.beginPath();
    for(let i=0;i<=300;i++){ const x=-1+2*i/300, v=net.predict([x]); i?ctx.lineTo(X(x),Y(v)):ctx.moveTo(X(x),Y(v)); } ctx.stroke();
    ctx.restore();
    txt(ctx,`${T.yl}  —  هدف: ${T.n}`,W/2,10,P.text,11.5,'center',700);
    txt(ctx,T.xl+' →',area.x+area.w,H-8,P.muted,11,'right',600);
    let lx=area.x+6; [['واقعی','text',1],['آموزش','cyan',0],['اعتبارسنجی','gold',0],['MLP','green',0],['نورون‌ها','violet',0]].forEach(([n,c])=>{ ctx.fillStyle=P[c]; ctx.fillRect(lx,area.y+6,12,4); txt(ctx,n,lx+16,area.y+8,P.text,10.5,'left',600); lx+=ctx.measureText(n).width+30; });
    lossChart($('ff_loss'),[{name:'train',data:hist.tr,color:P.cyan},{name:'val',data:hist.va,color:P.gold}],P,{title:'MSE',mark:best.idx,xmax:ep});
    $('ff_ep').textContent=toFa(ep); $('ff_tr').textContent=fmt(mse(D.tr),4); $('ff_va').textContent=fmt(mse(D.va),4);
    $('ff_best').textContent=best.e>0?toFa(best.e)+(esStopped?' ⏹ توقف زودهنگام':''):'—';
  }
  makeData(); rebuild(); simsInit.fit=draw;
})();

/* ============================================================
   خودآزمایی
   ============================================================ */
(function(){
  const Q=[
    ['نورونی با w = (1, −2)، b = 0.5 و ReLU، ورودی x = (1, 1) می‌گیرد. خروجی؟',['0','−0.5','0.5','0.378'],0,'z = 1 − 2 + 0.5 = −0.5 و ReLU(−0.5) = 0.'],
    ['چرا Perceptron تک‌لایه XOR را یاد نمی‌گیرد؟',['نرخ یادگیری کوچک است','داده XOR خطی جداپذیر نیست','تعداد داده کم است','بایاس ندارد'],1,'هیچ خط راستی نقاط (0,1),(1,0) را از (0,0),(1,1) جدا نمی‌کند (اثبات اسلاید «گیت‌ها»).'],
    ['بیشینه مشتق تابع سیگموید چقدر است؟',['1','0.5','0.25','بی‌نهایت'],2,"σ′ = σ(1 − σ) در σ = 0.5 بیشینه 0.25 است؛ ریشه گرادیان محوشونده."],
    ['برای PINN که معادله ارتعاش m·ẍ + c·ẋ + k·x = 0 را حل می‌کند، کدام فعال‌سازی نامناسب است؟',['tanh','SiLU','sin','ReLU'],3,'مشتق دوم ReLU همه‌جا صفر است، پس جمله m·ẍ در Loss دیده نمی‌شود.'],
    ['شبکه ۳–۵–۲ چند پارامتر دارد؟',['25','30','32','40'],2,'(3+1)·5 + (5+1)·2 = 20 + 12 = 32.'],
    ['برای تشخیص سه نوع عیب یاتاقان، خروجی و Loss مناسب کدام است؟',['Sigmoid + MSE','Softmax + Cross-Entropy','ReLU + MSE','Linear + Hinge'],1,'چندکلاسه انحصاری → Softmax + CE که گرادیان آن p − t است.'],
    ['خطای آموزش مدام کم می‌شود اما خطای اعتبارسنجی از دوره ۲۰۰ به بعد زیاد می‌شود. بهترین اقدام؟',['افزایش نورون‌ها','افزایش نرخ یادگیری','Early stopping یا L2/Dropout','حذف داده اعتبارسنجی'],2,'این Overfitting است؛ منحنی U در شبیه‌ساز ۹.'],
    ['پتانسیل استراحت نورون (حدود −۷۰ mV) عمدتاً به پتانسیل تعادل کدام یون نزدیک است؟',['Na⁺','K⁺','Ca²⁺','Cl⁻ دقیقاً'],1,'غشا در استراحت عمدتاً به K⁺ نفوذپذیر است و E_K ≈ −89 mV؛ GHK آن را کمی به سمت Na⁺ می‌کشد.'],
    ['در مدل هاجکین–هاکسلی، کدام دروازه علت «دوره تحریک‌ناپذیری» است؟',['m (فعال‌سازی Na)','n (فعال‌سازی K)','h (غیرفعال‌سازی Na)','هیچ‌کدام'],2,'تا وقتی h بازیابی نشود کانال‌های Na باز نمی‌شوند؛ شبیه‌ساز «دو پالس» را ببینید.'],
    ['منحنی f–I یک نورون LIF شبیه کدام تابع فعال‌سازی است؟',['خطی','ReLU با آستانه (و اشباع در جریان زیاد)','Softmax','پله با مشتق ثابت'],1,'زیر جریان آستانه نرخ صفر است و بعد تقریباً خطی بالا می‌رود؛ دوره تحریک‌ناپذیری سقف ایجاد می‌کند.'],
    ['در MATLAB با قرارداد «هر ستون یک نمونه»، اگر ۳ ورودی و ۵ نورون پنهان و N = 100 داشته باشیم، اندازه dW1 چیست؟',['100×5','3×5','5×3','5×100'],2,'dW1 = dZ1 (5×100) × X\' (100×3) = 5×3؛ همیشه هم‌اندازه W1.'],
    ['بررسی گرادیان (Gradient Check) خطای نسبی 0.3 داد. نتیجه؟',['ε را بزرگ‌تر کنیم','Backprop باگ دارد','شبکه Overfit شده','نرخ یادگیری زیاد است'],1,'خطای نسبی بزرگ‌تر از ~1e-3 یعنی گرادیان تحلیلی غلط است (مثلاً Z1.*(1-Z1) به جای A1.*(1-A1)).'],
    ['کدام کشف علوم اعصاب مستقیماً الهام‌بخش Neocognitron و CNN شد؟',['LTP بلیس و لومو','سلول‌های ساده و پیچیده هابل و ویزل','مدل هاجکین–هاکسلی','سلول‌های مکان اوکیف'],1,'سلول‌های ساده (لبه جهت‌دار) و پیچیده (مقاوم به جابه‌جایی) ← لایه‌های S و C فوکوشیما ← کانولوشن و Pooling.'],
    ['مقاله سال ۱۹۸۶ در Nature که Backpropagation را فراگیر کرد از کیست؟',['روزنبلات','مینسکی و پپرت','رومل‌هارت، هینتون و ویلیامز','لکان و بنجیو'],2,'Rumelhart, Hinton & Williams, Nature 323 (1986).'],
  ];
  const box=$('quiz'); let score=0, answered=0;
  Q.forEach((q,k)=>{ const d=document.createElement('div'); d.className='qItem';
    d.innerHTML=`<h4>${toFa(k+1)}. ${q[0]}</h4><div class="qOpts">${q[1].map((o,i)=>`<button class="qOpt" data-i="${i}">${o}</button>`).join('')}</div><div class="qExp">💡 ${q[3]}</div>`;
    d.querySelectorAll('.qOpt').forEach(b=>b.onclick=()=>{ const i=+b.dataset.i; d.querySelectorAll('.qOpt').forEach(x=>{x.disabled=true; if(+x.dataset.i===q[2]) x.classList.add('right');});
      if(i!==q[2]) b.classList.add('wrong'); else score++; answered++; d.classList.add('done'); playClick();
      $('quizScore').textContent=`امتیاز: ${toFa(score)} از ${toFa(answered)}`+(answered===Q.length?(score>=12?' — عالی! 🌟':score>=9?' — خوب؛ اسلایدهای مربوط را مرور کنید.':' — دوباره شبیه‌سازها را ببینید.'):''); });
    box.appendChild(d); });
})();

/* ============ دکمه کپی کد ============ */
document.querySelectorAll('.copyBtn').forEach(b=>b.onclick=()=>{
  const t=b.parentElement.querySelector('pre').innerText;
  navigator.clipboard&&navigator.clipboard.writeText(t).then(()=>{ b.innerHTML='<i data-lucide="check"></i>'; lucide.createIcons(); setTimeout(()=>{b.innerHTML='<i data-lucide="copy"></i>'; lucide.createIcons();},1500); });
  playClick();
});

/* ============ راه‌اندازی شبیه‌سازها ============ */
function initVisibleSims(){
  const s=slides[currentSlide]; if(!s) return;
  const k=s.dataset.sim; if(k&&simsInit[k]) simsInit[k]();
}
themeToggle.addEventListener('click',()=>setTimeout(initVisibleSims,30));
window.addEventListener('resize',()=>setTimeout(initVisibleSims,60));

lucide.createIcons();
star.classList.add('visible');
setTimeout(()=>{ if(window.MathJax&&MathJax.typesetPromise) MathJax.typesetPromise().catch(()=>{}); },800);
