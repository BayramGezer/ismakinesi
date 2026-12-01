/* ---------- Maden kamyonu (rijit şasi, ~165 t boş, 230 t yük, 1800 kW, 3.6 m lastik) ---------- */
const CM={id:'mt',near2:200,htop:10,bl0:0.15,bl1:9.4,bw:3.15,bh:4.4,m0:165000,P:1.8e6,vmax:15,vrev:3,stmax:0.6,wb:5.9,af:3.0,ar:-2.9,hw:2.7,wr:1.8,rad:8,blkL:6.4,blkW:3.8,blkO:0.2,
  rutG:2.7,rutH:4.5,rutW:1.0,tipMax:0.85,tipRate:0.11,tip0:0.28,flowK:1.1,flow0:0.5,big:true,lipX:-0.45,lipH:1.5,spreadZ:3.0,cap:130,idle:700,rpmLo:900,rpmMax:1900,
  cab:[4.4,5.45,-2.45],look:[24,2.4,-0.8],camY:5,camD:34,hoistPts:[[[-0.6,2.1,-1.05],[5.3,-0.2,-1.05],1.7],[[-0.6,2.1,1.05],[5.3,-0.2,1.05],1.7]],exh:[3.3,5.25,1.45],snd:1.8,lp:0.6};
const MT0={x:-6,z:-36};
TRUCKS.push((()=>{const g=new THREE.Group();g.rotation.order='YZX';scene.add(g);
  const MY=M('#f2b21b'),MYD=M('#c98d0c'),MD=M('#34373d'),tb=RUBBER.clone();
  // CAT 793 oranları: toplam boy ~13.4 m, dingil mesafesi 5.9 m, ROPS üstü ~5.7 m, siperlik ~7 m, ön iz 5.6 m
  const LIT=M('#fff6c9',0,0,{emissive:lin('#fff3b0'),emissiveIntensity:0.6}),RL=M('#e9e3d2'),CP=M('#26282d');
  for(const z of[-1.15,1.15])box(11.2,0.85,0.5,MD,g,-0.4,2.05,z);for(const x of[-4.6,-2.0,0.6,3.2])box(0.35,0.5,2.3,MD,g,x,2.0,0);
  box(1.25,2.4,3.3,MD,g,5.8,2.95,0);for(let i=0;i<11;i++)box(0.05,0.07,3.1,MYD,g,6.45,1.95+i*0.2,0);box(0.1,2.3,0.12,MY,g,6.45,2.95,-1.6);box(0.1,2.3,0.12,MY,g,6.45,2.95,1.6);
  box(1.2,1.0,6.6,MY,g,6.1,1.35,0);for(const s of[-1,1]){box(0.08,0.35,0.7,LIT,g,6.72,1.45,s*2.2).noOutline=true;box(0.08,0.35,0.7,LIT,g,6.72,1.45,s*1.3).noOutline=true}
  box(2.8,1.6,2.8,MD,g,3.9,3.1,0);box(0.8,0.9,0.9,MD,g,2.4,3.0,1.6);
  box(3.6,0.18,7.2,CP,g,4.6,3.98,0);box(3.5,0.55,7.0,MY,g,4.6,3.62,0);
  {const x0=3.35,x1=5.55,cx=(x0+x1)/2,zc=-2.45,yb=4.07,yt=6.0;rbox(x1-x0,yt-yb,2.0,0.1,MY,g,cx,(yb+yt)/2,zc);
    box(0.04,1.1,1.75,GLASS,g,x1+0.01,5.35,zc).noOutline=true;box(1.8,1.0,0.04,GLASS,g,cx+0.1,5.35,zc-1.01).noOutline=true;box(1.8,1.0,0.04,GLASS,g,cx+0.1,5.35,zc+1.01).noOutline=true;
    rbox(x1-x0+0.3,0.14,2.3,0.05,CP,g,cx+0.1,yt+0.05,zc).noOutline=true;box(0.03,1.6,0.05,CP,g,cx-0.4,5.0,zc-1.02).noOutline=true;
    for(const s of[-1,1]){const l=box(0.06,0.12,0.25,LIT,g,x1+0.1,yt-0.05,zc+s*0.6);l.noOutline=true}box(0.8,0.4,0.6,CP,g,cx-0.4,yt+0.3,zc)}
  for(const z of[0.6,1.7])cyl(0.32,1.3,MD,g,4.6,4.7,z,null,14);box(1.0,1.4,0.9,CP,g,3.6,4.75,2.7);
  for(let q=0;q<8;q++)cyl(0.04,1.0,RL,g,6.3,4.5,-3.45+q*0.98,null,6);box(0.05,0.05,7.0,RL,g,6.3,5.0,0);box(0.05,0.05,7.0,RL,g,6.3,4.55,0);
  for(const s of[-1,1]){for(let q=0;q<4;q++)cyl(0.04,1.0,RL,g,3.0+q*1.05,4.5,s*3.55,null,6);box(3.2,0.05,0.05,RL,g,4.6,5.0,s*3.55)}
  {for(let q=0;q<9;q++)box(0.32,0.05,0.75,CP,g,6.95,1.2+q*0.36,2.9-q*0.52);const st=box(0.08,0.12,5.4,CP,g,6.95,2.6,0.8);st.rotation.x=-0.6;cyl(0.03,4.8,RL,g,7.1,3.2,0.8,'z',5).rotation.x=-0.6}
  box(2.0,1.4,1.05,MD,g,0.1,2.4,-2.55);cyl(0.5,1.95,MD,g,0.1,2.55,-2.55,'x',14);box(1.8,1.3,0.95,MYD,g,0.1,2.4,2.55);
  box(1.3,1.3,3.0,MD,g,-2.9,1.85,0);for(const s of[-1,1]){const tl=box(0.08,0.2,0.4,M('#d32f2f',0,0,{emissive:lin('#a00000'),emissiveIntensity:0.5}),g,-5.95,2.4,s*1.3);tl.noOutline=true}
  cyl(0.14,1.2,MD,g,3.3,4.6,1.45,null,10);
  // tekerlekler: önde tek, arkada çift; şevron diş blokları
  const WH=[],tg=new THREE.CylinderGeometry(1.8,1.8,1.05,30);tg.rotateX(Math.PI/2);const lg=new THREE.BoxGeometry(0.36,0.16,0.52);
  for(const[x,zs,steer]of[[3.0,[2.7],1],[-2.9,[2.12,3.22],0]])for(const s of[-1,1])for(const zz of zs){const hub=new THREE.Group();hub.position.set(x,1.8,s*zz);g.add(hub);const rot=new THREE.Group();hub.add(rot);
    mesh(tg,tb,rot);for(let i=0;i<24;i++){const a=i/24*Math.PI*2;for(const h of[-1,1]){const l=mesh(lg,tb,rot,Math.cos(a)*1.8,Math.sin(a)*1.8,h*0.25);l.rotation.z=a+Math.PI/2;l.rotation.x=h*0.5;l.noOutline=true}}
    cyl(1.05,1.08,MY,rot,0,0,0,'z',18);cyl(0.7,1.1,MD,rot,0,0,0,'z',14);for(let i=0;i<12;i++){const a=i/12*6.28;cyl(0.05,1.12,DARK,rot,Math.cos(a)*0.85,Math.sin(a)*0.85,0,'z',5).noOutline=true}WH.push({hub,rot,steer})}
  for(const s of[-1,1]){const f=box(2.9,0.15,1.4,MYD,g,3.0,3.75,s*2.75);f.rotation.z=0.04;box(0.12,0.9,1.4,MYD,g,1.6,3.3,s*2.75)}
  // damper kasası: menteşe arkada; dışa açılı yanlar, nervürler, uzun siperlik ve altında lambalar
  const bg=new THREE.Group();bg.position.set(-5.6,2.75,0);g.add(bg);
  box(9.7,0.25,7.0,MY,bg,4.85,-0.05,0);
  for(const s of[-1,1]){ext([[0,0],[9.7,0],[9.7,3.0],[0,2.4]],0.18,MY,bg,s*3.42,0.02);for(let i=0;i<7;i++)box(0.2,2.6,0.2,MYD,bg,0.7+i*1.4,1.35,s*3.58);box(9.8,0.22,0.34,MYD,bg,4.85,2.78,s*3.55);box(9.8,0.14,0.3,MYD,bg,4.85,1.3,s*3.6)}
  box(0.25,4.2,7.0,MY,bg,9.7,2.1,0);for(let i=0;i<4;i++)box(0.2,3.9,0.2,MYD,bg,9.88,2.0,-2.4+i*1.6);
  box(2.9,0.22,7.4,MY,bg,11.15,4.1,0);for(let i=0;i<5;i++)box(2.8,0.16,0.14,MYD,bg,11.15,3.95,-3.2+i*1.6);for(let i=0;i<4;i++){const l=box(0.1,0.18,0.5,LIT,bg,12.55,3.85,-2.4+i*1.6);l.noOutline=true}
  {const t=box(0.8,0.2,6.9,MY,bg,-0.35,0.2,0);t.rotation.z=-0.35}for(let i=0;i<5;i++)box(9.5,0.2,0.2,MD,bg,4.85,-0.28,-2.6+i*1.3);
  const tl=new THREE.Group();bg.add(tl);

  const BedM=new HF(31,22,0.3,0.2,-3.15);const bm=hfMesh(BedM,30*0.3,21*0.3,bedMat);bm.castShadow=true;bg.add(bm);bm.position.set(BedM.ox+15*BedM.dx,0.1,BedM.oz+10.5*BedM.dx);
  const BM={max:1200,ptr:0,y0:new Float32Array(1200),r:new Float32Array(1200),a:new Uint8Array(1200),base:new Float32Array(1200*16)};
  const bmm=new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1,0),TOON('#ffffff'),BM.max);bmm.castShadow=true;bmm.frustumCulled=false;bg.add(bmm);
  {const c=new THREE.Color(1,1,1);for(let i=0;i<BM.max;i++)bmm.setColorAt(i,c);bmm.instanceMatrix.array.fill(0)}
  const hs=[makeCyl(0.24,0.16),makeCyl(0.24,0.16)];
  outline(g);
  return{id:'mt',idx:1,truck:g,TRK:{eng:0,crank:0,x:MT0.x,z:MT0.z,yaw:0,v:0,steer:0,tip:0,rpm:0,pow:0,wr:0,lastIn:-1e9,idle:true,mud:0,dumpAcc:0,moving:false,beepT:0},
    bedG:bg,tailG:tl,hoists:hs,WHL:WH,Bed:BedM,bMesh:bm,BMC:BM,bmcMesh:bmm,BMCD:false,
    TBOX:[[-6.0,6.3,1.0,2.7,-1.4,1.4],[3.2,6.6,2.6,6.1,-3.7,3.7],[1.2,4.8,0,3.6,-3.25,-2.15],[1.2,4.8,0,3.6,2.15,3.25],[-4.7,-1.1,0,3.6,-3.9,-1.6],[-4.7,-1.1,0,3.6,1.6,3.9]],
    BBOX_FIX:[[0,9.7,-0.35,0.1,-3.5,3.5],[0,9.7,0.1,3.0,3.32,3.55],[0,9.7,0.1,3.0,-3.55,-3.32],[9.55,9.85,0.1,4.2,-3.5,3.5],[9.6,12.6,3.95,4.25,-3.7,3.7]],
    BBOX_TAIL:[-0.6,0.1,0.1,0.55,-3.4,3.4],TRB:tb,cfg:CM}})());

function trkPose(){const c=Math.cos(TRK.yaw),s=Math.sin(TRK.yaw),H=(a,b)=>T.sample(TRK.x+c*a+s*b,TRK.z-s*a+c*b),cf=TC;
  const hf=(H(cf.af,-cf.hw)+H(cf.af,cf.hw))/2,hb=(H(cf.ar,-cf.hw)+H(cf.ar,cf.hw))/2,hl=(H(cf.af,-cf.hw)+H(cf.ar,-cf.hw))/2,hr=(H(cf.af,cf.hw)+H(cf.ar,cf.hw))/2;
  truck.position.set(TRK.x,(hf+hb)/2+0.02,TRK.z);truck.rotation.set(Math.atan2(hl-hr,2*cf.hw),TRK.yaw,Math.atan2(hf-hb,cf.af-cf.ar));
  if(truck.userData.front)truck.userData.front.rotation.y=TRK.steer*0.85;bedG.rotation.z=TRK.tip;tailG.rotation.z=-TRK.tip*1.05;for(const w of WHL){w.rot.rotation.z=-TRK.wr;if(w.steer)w.hub.rotation.y=TRK.steer}
  truck.updateMatrixWorld(true);for(const p of DZONE.poles)p.position.y=T.sample(p.position.x,p.position.z)}
function trkDraw(){for(let q=0;q<hoists.length;q++){const[A,B,L]=TC.hoistPts[q];_p1.set(A[0],A[1],A[2]);truck.localToWorld(_p1);_p2.set(B[0],B[1],B[2]);bedG.localToWorld(_p2);placeCyl(hoists[q],_p1,_p2,L)}}
function bedMF(){let s=0,m=0;for(let k=0;k<Bed.h.length;k++){s+=Bed.h[k];m+=Bed.h[k]*Bed.m[k]}return s>1e-6?m/s:0}
function trkStep(u,dt){
  trkPose();TRK.slide=false;
  const cf=TC,vol=Bed.volume(),m=cf.m0+vol*1800,W=m*9.81,rf=Math.max(0.3,TRK.rpm/cf.rpmMax);
  const k=T.near(TRK.x,TRK.z),loose=k>=0&&T.c[k]<0.5,pitch=truck.rotation.z;
  const sfc=surf(TRK.x,TRK.z),wdp=waterD(TRK.x,TRK.z),trac=(sfc.mu||0.62)*W*0.7,res=(sfc.r+Math.min(0.35,wdp*0.3))*W,P=cf.P*rf;let a;
  if(Math.abs(u.thr)>0.03&&u.thr*TRK.v<-0.1){a=-Math.sign(TRK.v)*Math.min(Math.abs(TRK.v)/dt,6);TRK.pow=0.1}
  else if(Math.abs(u.thr)>0.03){const Fd=Math.min(trac,P*0.85/Math.max(Math.abs(TRK.v),1.3))*u.thr;a=(Fd-Math.sign(TRK.v||u.thr)*res)/m-9.81*Math.sin(pitch);TRK.pow=Math.min(1,Math.abs(Fd)*Math.max(Math.abs(TRK.v),1.3)/P)}
  else{a=-Math.sign(TRK.v)*Math.min(Math.abs(TRK.v)/dt,res/m+0.9)-9.81*Math.sin(pitch)*(Math.abs(TRK.v)>0.4?1:0);TRK.pow=0.05;{const sp=Math.sin(pitch),sl=Math.abs(sp)-(sfc.mu||0.62)*Math.cos(pitch);TRK.slide=sl>0.02;if(TRK.slide)a-=Math.sign(sp)*9.81*sl}}
  const pv0=TRK.v;TRK.v=Math.max(-cf.vrev,Math.min(cf.vmax,TRK.v+a*dt));{const vm=cf.vmax*sfc.vf*(wdp>0.5?0.5:1);if(TRK.v>vm)TRK.v=Math.max(vm,Math.min(TRK.v,pv0)-3*dt);if(wdp>0.15&&Math.abs(TRK.v)>0.5&&Math.random()<0.3)splash(TRK.x,T.sample(TRK.x,TRK.z)+wdp,TRK.z,Math.min(1,wdp))}if(Math.abs(u.thr)<0.03&&Math.abs(TRK.v)<0.3&&!TRK.slide)TRK.v=0;
  const st=u.st*cf.stmax*(1-0.55*Math.min(1,Math.abs(TRK.v)/(cf.vmax*0.92)));TRK.steer+=Math.max(-0.9*dt,Math.min(0.9*dt,st-TRK.steer));
  const w=TRK.v*Math.tan(TRK.steer)/cf.wb,ny=TRK.yaw+w*dt,nx=TRK.x+Math.cos(ny)*TRK.v*dt,nz=TRK.z-Math.sin(ny)*TRK.v*dt;
  const o0={x:TRK.x,z:TRK.z,yaw:TRK.yaw};TRK.x=nx;TRK.z=nz;TRK.yaw=ny;
  let oth=false;for(const o of TACT){if(o!==CURT&&(trkBlockC(o,TRK.x+Math.cos(TRK.yaw)*cf.blkL*0.7,TRK.z-Math.sin(TRK.yaw)*cf.blkL*0.7,cf.blkW*0.8)||trkBlockC(o,TRK.x,TRK.z,cf.blkW)||trkBlockC(o,TRK.x-Math.cos(TRK.yaw)*cf.blkL*0.7,TRK.z+Math.sin(TRK.yaw)*cf.blkL*0.7,cf.blkW*0.8)))oth=true}
  if(oth||(ACT.ex&&trkBlockC(CURT,ex.x,ex.z,2.4))||(ACT.dz&&trkBlockC(CURT,DZ.x,DZ.z,2.8))||shBlock(nx,nz,cf.blkW+1)||gdBlock(nx,nz,cf.blkW)||gdBlock(nx+Math.cos(ny)*cf.blkL*0.7,nz-Math.sin(ny)*cf.blkL*0.7,cf.blkW)||bldMach(cf.id,nx-o0.x,nz-o0.z,dt,u.thr)||Math.abs(nx)>HALF-cf.rad||Math.abs(nz)>HALF-cf.rad){const v0=TRK.v;Object.assign(TRK,o0);if(Math.abs(v0)>2)sfx.hit(0.6,'truck');if(Math.abs(v0)>0.4)shk(cf.id,-0.12*Math.sign(v0)*Math.min(1,Math.abs(v0)/4),(Math.random()-.5)*0.06,0.05);TRK.v=0}
  TRK.wr+=TRK.v*dt/cf.wr;TRK.moving=Math.abs(TRK.v)>0.05;
  // damper: kasa kalkınca yük arkadan akar
  TRK.tip=Math.max(0,Math.min(cf.tipMax,TRK.tip+u.bed*cf.tipRate*dt*rf));
  if(TRK.tip>cf.tip0&&vol>0.01){const dv=Math.min(vol,vol*(TRK.tip-cf.tip0)*cf.flowK*dt+cf.flow0*dt),f=1-dv/vol,mf=bedMF();for(let q=0;q<Bed.h.length;q++)Bed.h[q]*=f;Bed.dirty=true;BMCD=true;
    if(inDump(TRK.x,TRK.z))delivered+=dv;TRK.dumpAcc+=dv;
    let nsp=0;while(TRK.dumpAcc>0.004&&nsp<(cf.big?10:40)){nsp++;const r=cf.big?0.2+0.2*Math.pow(Math.random(),1.2):soilR(),vr=volR(r);if(vr>TRK.dumpAcc)break;TRK.dumpAcc-=vr;_p1.set(cf.lipX,0.15+Math.random()*cf.lipH,(Math.random()-.5)*2*cf.spreadZ);bedG.localToWorld(_p1);
      _p2.set(-1,0,0).transformDirection(bedG.matrixWorld);if(addChunk(_p1.x,_p1.y,_p1.z,mf,_p2.x*1.8+Math.cos(TRK.yaw)*TRK.v,_p2.y*1.8,_p2.z*1.8-Math.sin(TRK.yaw)*TRK.v,r,mf>1.4?1:0)<0)T.deposit(_p1.x+_p2.x*1.5,_p1.z+_p2.z*1.5,vr,mf);if(Math.random()<0.5)spray(_p1.x,_p1.y,_p1.z,2,mf,0.6,0.4,_p2.x*1.5,_p2.z*1.5)}}
  trackRuts(TRK.x,TRK.z,TRK.yaw,cf.rutG,cf.rutH,TRK.v,TRK.v,dt,cf.rutW,cf.m0+Bed.volume()*1700);
  if(loose)TRK.mud=Math.min(1,TRK.mud+Math.abs(TRK.v)*dt*0.02);
  const act=Math.abs(u.thr)+Math.abs(u.st)+Math.abs(u.bed)>0.05;if(act)TRK.lastIn=performance.now();TRK.idle=performance.now()-TRK.lastIn>4000;
  const tg=TRK.eng!==2?(TRK.eng===1?190:0):TRK.idle?cf.idle:Math.max(cf.rpmLo,Math.min(cf.rpmMax,cf.rpmLo+100+Math.abs(TRK.v)/cf.vmax*(cf.rpmMax-cf.rpmLo)*0.55+TRK.pow*(cf.rpmMax-cf.rpmLo)*0.4+Math.abs(u.bed)*600));const rate=tg>TRK.rpm?800:500;TRK.rpm+=Math.max(-rate*dt,Math.min(rate*dt,tg-TRK.rpm));if(TRK.eng===2&&TRK.rpm<cf.idle-100)TRK.rpm=cf.idle-100}

// kabin içi: konsol ve kumanda kolları
const JOY=[];
for(const[z,a,b]of[[-1.08,'arm','swing'],[-0.5,'boom','bucket']]){box(0.3,0.42,0.2,DARK,upper,0.75,0.95,z);const st=new THREE.Group();st.position.set(0.78,1.16,z);upper.add(st);
  cyl(0.014,0.2,STEEL,st,0,0.1,0,null,8);const kb=mesh(new THREE.SphereGeometry(0.03,10,8),DARK,st,0,0.21,0);kb.scale.set(1,1.5,1);JOY.push([st,a,b])}
outline(chassis);outline(truck);for(const c of[...cylBoom,cylArm,cylBk])outline(c.g);for(const l of[...sideL,...hL])outline(l.g);
