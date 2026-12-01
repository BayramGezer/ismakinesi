/* ---------- Adım ---------- */
let toastT=0,msgT={};
function toast(msg,key){const now=performance.now();if(key){if(now-(msgT[key]||0)<3500)return;msgT[key]=now}
  const t=$('toast');t.textContent=msg;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),1800)}
let MACH='ex';
const Z_EX=()=>({swing:0,arm:0,boom:0,bucket:0,l:0,r:0}),Z_DZ=()=>({thr:0,st:0,bl:0,tl:0,rp:0});
function hammerTick(dt){ex.hamOn=started&&ex.eng===2&&MACH==='ex'&&ex.tool==='hammer'&&(keys.Space||GPA||TCH.hit);if(!ex.hamOn){ex.hamT=0.1;return}ex.hamT+=dt;while(ex.hamT>=0.11){ex.hamT-=0.11;hammerBlow()}}
function step(dt){const u=(MACH==='ex'&&started&&!WALK.on&&ex.eng===2)?readInput():Z_EX(),du=(MACH==='dz'&&started&&!WALK.on&&DZ.eng===2)?readDz():Z_DZ(),tu={thr:0,st:0,bed:0},su=(MACH==='sh'&&started&&!WALK.on&&SH.eng===2)?readSh():Z_SH(),gu=(MACH==='gd'&&started&&!WALK.on&&GD.eng===2)?readGd():Z_GD();
  engTick(ex,dt);engTick(DZ,dt);engTick(GD,dt);for(const c of TRUCKS)engTick(c.TRK,dt);if(frameN%15===0)engBtn();
  if(!ACT.ex){hammerTick(dt);if(ACT.dz)dzStep(du,dt);trucksStep(dt);if(ACT.sh)shStep(su,dt);if(ACT.gd)gdStep(gu,dt);v15Step(dt);v19Step(dt);soil(dt);pushSettle();dem(dt);shkStep(dt);return}ex.u=u;const active=Object.values(u).some(v=>Math.abs(v)>0.05);const now=performance.now();if(active)ex.lastIn=now;
  pose();hydraulics(u,dt);shkStep(dt);
  // yürüyüş
  const sp=(ex.v.l+ex.v.r)/2*TRV,w=(ex.v.r-ex.v.l)*TRV/2.3;
  const ny=ex.yaw+w*dt,nx=Math.max(3-HALF,Math.min(HALF-3,ex.x+Math.cos(ny)*sp*dt)),nz=Math.max(3-HALF,Math.min(HALF-3,ex.z-Math.sin(ny)*sp*dt));
  if(!trkBlock(nx,nz,2.5)&&!shBlock(nx,nz,2.5)&&!gdBlock(nx,nz,2.2)&&Math.hypot(nx-DZ.x,nz-DZ.z)>5.6&&!bldMach('ex',nx-ex.x,nz-ex.z,dt)){ex.yaw=ny;ex.x=nx;ex.z=nz}else{const vv=(ex.v.l+ex.v.r)/2;if(Math.abs(vv)>0.2){shk('ex',-0.1*Math.sign(vv)*Math.min(1,Math.abs(vv)),0,0.03);sfx.hit(0.4,'truck')}ex.v.l=ex.v.r=0}
  ruts(dt);
  tracks.l.s+=ex.v.l*TRV*dt;tracks.r.s+=ex.v.r*TRV*dt;ex.trk.l=ex.v.l*TRV;ex.trk.r=ex.v.r*TRV;
  // eklemler
  const prev=[ex.swing,ex.boom,ex.arm,ex.bucket],rb=rockClear(),cb=collisions().n,pb=plowClear(),ob=boulderClear();
  ex.swing+=ex.v.swing*dt;
  for(const j of['boom','arm','bucket']){ex[j]+=ex.v[j]*dt;const[a,b]=LIM[j];if(ex[j]<a){ex[j]=a;ex.v[j]=0}if(ex[j]>b){ex[j]=b;ex.v[j]=0}}
  pose();
  let ra=rockClear(),col=collisions(),pa=plowClear(),oa=boulderClear();
  const PTOL=TCUT>0?0.0015:0.0003;let pen=pa<-0.06&&pa<pb-PTOL;
  // kova zemine bastırılınca: hidrolik güç makineyi devrilme kenarı etrafında kaldırır (en fazla ~11°)
  if(pen&&!(oa<-0.02&&oa<ob-0.0015)){const md=exContact();
    if(md===1){pa=plowClear();pen=false}
    else if(md===2){const l0=ex.lift,lmax=Math.min(LIFTMAX,l0+LIFTRATE*dt);pa=liftSolve(pa,pb,PTOL,lmax);pen=pa<-0.06&&pa<pb-PTOL;
      if(pen){ex.lift=l0;pose();pa=plowClear()}else{ex.lv=0;ra=rockClear();if(ex.lift>0.02&&Math.random()<0.05)sfx.clank&&sfx.clank()}}}
  if(!pen)looseLift(prev,dt);
  if(pen&&!(oa<-0.02&&oa<ob-0.0015)){const cur=[ex.swing,ex.boom,ex.arm,ex.bucket],keep=[0,0,0,0],J=['swing','boom','arm','bucket'],bad=q=>q<-0.06&&q<pb-PTOL;
    for(let q=0;q<4;q++){if(cur[q]===prev[q])continue;const a=prev.slice();a[q]=cur[q];[ex.swing,ex.boom,ex.arm,ex.bucket]=a;pose();if(!bad(plowClear()))keep[q]=1}
    let ok=false;if(keep.some(x=>x)){const a=prev.map((v,q)=>keep[q]?cur[q]:v);[ex.swing,ex.boom,ex.arm,ex.bucket]=a;pose();const pq=plowClear();
      if(!bad(pq)){ok=true;pen=false;pa=pq;for(let q=0;q<4;q++)if(!keep[q])ex.v[J[q]]=0;ra=rockClear();col=collisions();PENJ=keep.join('')}}
    // kol/kova hareketi tabanı zemine bastırıyorsa: zemin tepkisi bomu yukarı iter (taban zeminde kayar, batmaz) — bom en az ne kadar kalkmalı
    if(!ok&&(cur[2]!==prev[2]||cur[3]!==prev[3])){for(let db=0.002;db<=0.03;db+=0.002){[ex.swing,ex.boom,ex.arm,ex.bucket]=cur;ex.boom=Math.max(cur[1],prev[1])+db;pose();const pq=plowClear();
        if(!bad(pq)){ok=true;pen=false;pa=pq;ex.v.boom=Math.max(0,ex.v.boom);ra=rockClear();col=collisions();PENJ='b';break}}}
    if(!ok){[ex.swing,ex.boom,ex.arm,ex.bucket]=cur;pose();PENJ='x'}}
  if(pen||(oa<-0.02&&oa<ob-0.0015)){{const nowB=performance.now(),sv=Math.abs(ex.v.boom)+Math.abs(ex.v.arm)+Math.abs(ex.v.bucket);if(nowB-(ex.lastBump||0)>250&&sv>0.15){ex.lastBump=nowB;shk('ex',0.08*Math.min(1,sv)*Math.cos(ex.swing),-0.06*Math.min(1,sv)*Math.sin(ex.swing),0.03)}}[ex.swing,ex.boom,ex.arm,ex.bucket]=prev;for(const j of['swing','boom','arm','bucket'])ex.v[j]=0;pose()}
  else if((ra<-0.03&&ra<rb-0.0015)||col.n>cb){const sv=Math.abs(ex.v.swing)+Math.abs(ex.v.boom)+Math.abs(ex.v.arm)+Math.abs(ex.v.bucket),v0={...ex.v};
    [ex.swing,ex.boom,ex.arm,ex.bucket]=prev;for(const j of['swing','boom','arm','bucket'])ex.v[j]=-v0[j]*0.22;pose();
    {const nowB=performance.now();if(nowB-(ex.lastBump||0)>180){ex.lastBump=nowB;const A=0.05+0.16*Math.min(1,sv),sg=(v0.boom+0.4*v0.arm)<0?1:-1,cs=Math.cos(ex.swing),sn=Math.sin(ex.swing);
      shk('ex',A*cs*sg,-A*sn*sg*0.8+v0.swing*0.12,0.06*Math.min(1,sv));if(col.what==='truck')shk(col.tid,A*0.5*(col.tid==='mt'?0.3:1),(Math.random()-.5)*A,-0.05)}}
    const now2=performance.now();
    if(col.n>cb){if(col.what!=='arm'&&now2-ex.lastHit>450)sfx.hit(Math.min(1,sv*1.2),col.what);ex.lastHit=now2;if(col.what==='self'&&now2-(ex.lastSelfT||0)>4000){ex.lastSelfT=now2;toast('Kova makineye dayanıyor: önce kolu aç (W) ya da kovayı aç (→)','self')}}
    else{if(now2-ex.lastRock>450)sfx.scrapeRock();ex.lastRock=now2}}
  // kalkmış makine kendi ağırlığıyla iner; kova taşıyorsa havada kalır
  if(ex.liftHold>0)ex.liftHold-=dt;
  if(ex.lift>0&&!(ex.liftHold>0)){ex.lv+=4.2*dt;const l0=ex.lift,p0=plowClear();ex.lift=Math.max(0,l0-ex.lv*dt);pose();const p1=plowClear();
    if(p1<-0.06&&p1<p0-0.0005){ex.lift=l0;ex.lv=0;pose()}else if(ex.lift===0){if(ex.lv>0.25){shk('ex',0.06*Math.min(1,ex.lv)*Math.cos(ex.swing),-0.05*Math.min(1,ex.lv)*Math.sin(ex.swing),0.05);sfx.hit(Math.min(1,ex.lv*0.8),'truck');dust(ex.x,T.sample(ex.x,ex.z)+0.2,ex.z,1)}ex.lv=0}}
  if(ex.relief&&ex.fdig>30e3)toast('Tahliye valfi açtı: daha ince talaş al','rel');
  hammerTick(dt);grapStep(dt);exTreeStep(dt);if(ACT.dz)dzStep(du,dt);trucksStep(dt);if(ACT.sh)shStep(su,dt);if(ACT.gd)gdStep(gu,dt);v15Step(dt);v19Step(dt);soil(dt);pushSettle();dem(dt);
  // motor devri (otomatik rölanti)
  ex.idle=now-ex.lastIn>4000;const tgt=ex.eng!==2?(ex.eng===1?190:0):ex.idle?1050:1850-230*ex.pow*ex.pow;
  const rate=tgt>ex.rpm?700:450;ex.rpm+=Math.max(-rate*dt,Math.min(rate*dt,tgt-ex.rpm));if(ex.eng===2&&ex.rpm<600)ex.rpm=600}

