(()=>{
const Q=new URLSearchParams(location.search),VIDEO=false,POSTER=false,RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(!document.documentElement.classList.contains('ny-on')){const o=document.getElementById('ny');if(o)o.remove();return}
const ny=document.getElementById('ny'),cv=document.getElementById('nyFx'),cx=cv.getContext('2d'),yr=document.getElementById('nyYr');
let W=0,H=0,DPR=1,small=false,run=false,raf=0,last=0,P=[],R=[],F=[],D=[],T=[],nextL=0,seed=11;
const rnd=POSTER?()=>{seed=seed*16807%2147483647;return(seed-1)/2147483646}:Math.random;
const GOLD=[[255,214,102],[255,190,50],[255,236,160],[240,170,30],[255,250,225]],MINT=[[255,255,255],[210,240,255]];
const pick=a=>a[(rnd()*a.length)|0];
/* 3D digits: stacked layers give real depth */
/* 3D digits: gold extrusion (stepped shadows) under a gradient front face, tilted in real 3D */
const EX=(()=>{const o=[];const N=20;for(let k=1;k<=N;k++){const m=k/N,c=[(200-m*126)|0,(150-m*103)|0,(44-m*38)|0];o.push((k*.62).toFixed(2)+'px '+(k*.78).toFixed(2)+'px 0 rgb('+c+')')}o.push('0 .16em .22em rgba(0,0,0,.5)','0 0 .3em rgba(246,194,74,.35)');return o.join(',')})();
'2027'.split('').forEach((ch,i)=>{const d=document.createElement('span');d.className='d';d.style.setProperty('--i',i);
 d.innerHTML='<u>'+ch+'</u><i class="l0" style="color:#b88a26;text-shadow:'+EX+'">'+ch+'</i><b>'+ch+'</b>';yr.appendChild(d)});
function size(){DPR=Math.min(window.devicePixelRatio||1,POSTER?1:2);W=ny.clientWidth;H=ny.clientHeight;cv.width=W*DPR;cv.height=H*DPR;cx.setTransform(DPR,0,0,DPR,0,0);small=Math.min(W,H)<560}
function burst(x,y,kind,sc){sc=sc||1;const n=Math.round((small?64:110)*sc*(VIDEO?1.25:1)),col=rnd()<.14?MINT:GOLD;
 F.push({x,y,a:(POSTER?.16:.3)*sc});
 for(let i=0;i<n;i++){const a=rnd()*6.283,ring=kind==='ring',w=kind==='willow';
  const sp=ring?4.4*sc:(w?1.3+rnd()*2.6:1.2+rnd()*4.4)*Math.sqrt(sc);
  P.push({x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp*(ring?.92:1),L:w?2.6+rnd()*1.2:1.0+rnd()*.8,l:0,g:w?.028:.046,dr:w?.982:.984,s:1.6+rnd()*1.6,c:w?GOLD[3+((rnd()*2)|0)]:pick(col),w:w})}
 if(P.length>(small?900:1700))P.splice(0,P.length-(small?900:1700))}
function rocket(x,kind,sc){const ty=H*(.16+rnd()*.26);R.push({x,y:H+10,ty,vy:-(10+rnd()*2.5)*(H/800+.4),kind,sc:sc||1,vx:(rnd()-.5)*.8})}
function launch(){const k=rnd(),x=W*(.12+rnd()*.76);rocket(x,k<.18?'ring':k<.4?'willow':'peony',(VIDEO?1.15:.85)+rnd()*.5)}
function finale(){[.2,.5,.8,.35,.65].forEach((p,i)=>T.push(setTimeout(()=>{const y=H*(.2+rnd()*.14);burst(W*p,y,i===1?'willow':'peony',1.35)},i*160)))}
for(let i=0;i<70;i++)D.push({x:rnd(),y:rnd(),r:.6+rnd()*1.4,v:.02+rnd()*.05,p:rnd()*6.28});
function step(f,t){
 for(let i=R.length-1;i>=0;i--){const r=R[i];r.x+=r.vx*f;r.y+=r.vy*f;r.vy+=.14*f;
  if(rnd()<.8)P.push({x:r.x,y:r.y,vx:(rnd()-.5)*.4,vy:.6+rnd()*.6,L:.35,l:0,g:.02,dr:.95,s:1.1,c:GOLD[4],w:0});
  if(r.vy>-1.2||r.y<r.ty){burst(r.x,r.y,r.kind,r.sc);R.splice(i,1)}}
 for(let i=P.length-1;i>=0;i--){const p=P[i];p.l+=f/60;if(p.l>=p.L){P.splice(i,1);continue}p.vx*=Math.pow(p.dr,f);p.vy=p.vy*Math.pow(p.dr,f)+p.g*f;p.x+=p.vx*f;p.y+=p.vy*f}
 for(let i=F.length-1;i>=0;i--){F[i].a-=.022*f;if(F[i].a<=0)F.splice(i,1)}}
function draw(t){
 cx.globalCompositeOperation='destination-out';cx.fillStyle='rgba(0,0,0,'+(POSTER?.13:VIDEO?.14:.2)+')';cx.fillRect(0,0,W,H);
 cx.globalCompositeOperation='source-over';
 for(const f of F){const g=cx.createRadialGradient(f.x,f.y,0,f.x,f.y,Math.max(W,H)*.34);g.addColorStop(0,'rgba(255,244,200,'+f.a*.7+')');g.addColorStop(1,'rgba(255,244,200,0)');cx.fillStyle=g;cx.fillRect(f.x-W,f.y-H,W*2,H*2)}
 for(const d of D){const a=.25+.35*Math.sin(t/900+d.p);cx.fillStyle='rgba(255,226,150,'+Math.max(a,0)+')';cx.beginPath();cx.arc(d.x*W,d.y*H,d.r,0,6.283);cx.fill()}
 for(const p of P){const k=1-p.l/p.L;if(k<.3&&rnd()<.5)continue;const a=Math.min(1,k*1.8);cx.fillStyle='rgba('+p.c[0]+','+p.c[1]+','+p.c[2]+','+a+')';cx.beginPath();cx.arc(p.x,p.y,p.s*(.5+k*.6),0,6.283);cx.fill()}
}
function loop(now){if(!run)return;raf=requestAnimationFrame(loop);const dt=Math.min((now-last)/1000,.05);last=now;const f=dt*60;
 for(const d of D){d.y-=d.v*dt;if(d.y<-.02){d.y=1.02;d.x=Math.random()}}
 if(now>nextL){launch();nextL=now+(VIDEO?380:ny.classList.contains('s2')?650:1100)+rnd()*(VIDEO?380:700)}
 step(f,now);draw(now)}
function clear(){T.forEach(clearTimeout);T=[];P=[];R=[];F=[];cx.clearRect(0,0,W,H)}
function start(){clear();ny.className='ny'+(VIDEO?' poster vid':'');size();run=true;last=performance.now();nextL=last+300;cancelAnimationFrame(raf);raf=requestAnimationFrame(loop);
 const t=(ms,fn)=>T.push(setTimeout(fn,ms));
 t(250,()=>{rocket(W*.3,'peony',1);});t(650,()=>rocket(W*.72,'willow',1));t(1000,()=>rocket(W*.5,'ring',1));
 t(1300,()=>ny.classList.add('s1'));
 t(2500,()=>{ny.classList.add('s2');finale()});
 t(4700,()=>ny.classList.add('s3'));
 t(5800,()=>{ny.classList.add('s4');try{document.getElementById('nyEnter').focus({preventScroll:true})}catch(e){}})}
function stop(){run=false;cancelAnimationFrame(raf);clear()}
function close(){ny.classList.add('out');setTimeout(()=>{document.documentElement.classList.remove('ny-on');ny.remove()},1000);setTimeout(stop,950)}
document.getElementById('nyEnter').onclick=()=>{close();if(!bgm.paused)stopM()};document.getElementById('nySkip').onclick=()=>{close();if(!bgm.paused)stopM()};
document.addEventListener('visibilitychange',()=>{if(document.hidden){bgm.pause();run=false;cancelAnimationFrame(raf)}else if(!ny.classList.contains('out')&&!RM&&!POSTER){if(want&&!snd.classList.contains('hint'))bgm.play().catch(()=>{});run=true;last=performance.now();raf=requestAnimationFrame(loop)}});
addEventListener('keydown',e=>{if(e.key==='Escape'&&document.documentElement.classList.contains('ny-on')){close();if(!bgm.paused)stopM()}});
addEventListener('resize',()=>{if(run)size()});
/* gentle 3D tilt that follows finger or mouse */
ny.addEventListener('pointermove',e=>{const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;yr.style.setProperty('--ry',(x*16).toFixed(1)+'deg');yr.style.setProperty('--rx',(4-y*10).toFixed(1)+'deg')});

/* soft piano background music: browsers only allow sound after a tap or click, so it starts on the first one */
const bgm=document.getElementById('nyBgm');bgm.src='ny2027/piano.mp3';const _b=bgm,snd=document.getElementById('nySnd');let want=true,vt=0;
function fade(to,ms,done){clearInterval(vt);const from=bgm.volume,st=performance.now();vt=setInterval(()=>{const k=Math.min(1,(performance.now()-st)/ms);bgm.volume=Math.max(0,Math.min(1,from+(to-from)*k));if(k>=1){clearInterval(vt);done&&done()}},40)}
function label(on){snd.innerHTML=on?'&#9834; Music on':'&#9834; Music off';snd.setAttribute('aria-pressed',on);snd.classList.toggle('hint',!on&&want)}
function playM(){bgm.volume=0;return bgm.play().then(()=>{fade(.55,1800);label(true);want=true}).catch(()=>{label(false)})}
function stopM(){fade(0,700,()=>bgm.pause());label(false)}
snd.onclick=e=>{e.stopPropagation();if(bgm.paused){want=true;playM()}else{want=false;stopM()}};
function firstTap(){if(want&&bgm.paused&&!ny.classList.contains('out'))playM();ny.removeEventListener('pointerdown',firstTap)}
if(!VIDEO&&!POSTER&&!RM){ny.addEventListener('pointerdown',firstTap);playM()}

if(POSTER){size();ny.className='ny poster final';
 const sched=[[10,.1,.33,'peony',1.1],[30,.84,.16,'willow',1.2],[52,.5,.1,'ring',1.15],[80,.08,.4,'peony',.9],[96,.93,.42,'peony',.9],[116,.2,.27,'willow',1],[138,.72,.27,'ring',.95],[152,.5,.19,'peony',.85]];
 for(let s=0;s<=172;s++){for(const b of sched)if(b[0]===s)burst(W*b[1],H*b[2],b[3],b[4]);step(1,s*16);draw(s*16)}
 document.documentElement.setAttribute('data-ready','1')}
else if(RM){size();ny.className='ny final';document.getElementById('nySkip').style.display='none';ny.querySelector('.btns').style.opacity=1}
else start();
})();
