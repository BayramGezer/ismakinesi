/* ---------- Greyder (CAT 140 sınıfı: ~17 t, 140 kW, 3.66 m bıçak, ön dingil - tandem ortası 6.9 m) ---------- */
const GD={eng:0,crank:0,x:-16,z:-2,yaw:Math.PI/2,v:0,steer:0,bl:0.3,ang:0.5,ss:0,tilt:0,rpm:0,pow:0,slip:0,cut:0,vpile:0,fpush:0,lastIn:-1e9,idle:true,moving:false,
  M:17000,P:140e3,u:{thr:0,st:0,bl:0,an:0,ss:0,tl:0},wr:0,rock:0};
const KNP={x:-24,z:-40.5};let TRIPS=0,STEPN=0;
const GD_XF=4.3,GD_XR=-2.6,GD_WB=6.9,GD_HW=1.05,GD_RW=0.68;
const gdG=new THREE.Group();gdG.rotation.order='YZX';scene.add(gdG);
const GDY=M('#f5b800'),GDYD=M('#d99a00'),GLAMP=M('#fff4c2',0,0,{emissive:lin('#fff0a0'),emissiveIntensity:0.7});
const gdWheels=[];
function gdWheel(x,z,front){const g=new THREE.Group();g.position.set(x,GD_RW,z);gdG.add(g);const w=new THREE.Group();g.add(w);
  cyl(GD_RW,0.46,RUBBER,w,0,0,0,'z',22);
  for(let i=0;i<16;i++){const a=i/16*Math.PI*2,l=box(0.11,0.07,0.47,RUBBER,w,Math.cos(a)*(GD_RW-0.01),Math.sin(a)*(GD_RW-0.01),0);l.rotation.z=a+0.5;l.noOutline=true}
  cyl(0.36,0.48,GDY,w,0,0,0,'z',16);cyl(0.15,0.52,STEEL,w,0,0,0,'z',10);
  gdWheels.push({g,w,front});return g}
for(const s of[-1,1]){gdWheel(GD_XF,s*GD_HW,true);gdWheel(-1.85,s*GD_HW,false);gdWheel(-3.35,s*GD_HW,false);
  box(2.15,0.44,0.2,DARK,gdG,GD_XR,GD_RW,s*0.72);                         // tandem kutusu
  box(2.5,0.06,0.62,GDY,gdG,GD_XR,1.5,s*1.05);box(0.06,0.32,0.6,GDY,gdG,GD_XR+1.24,1.35,s*1.05);box(0.06,0.32,0.6,GDY,gdG,GD_XR-1.24,1.35,s*1.05);
  box(0.4,0.04,0.25,STEEL,gdG,-1.0,0.95,s*0.95)}                          // basamak
// arka şasi, motor kaputu, radyatör, egzoz, arka ripper
box(4.3,0.45,0.95,DARK,gdG,-2.45,1.1,0);
rbox(2.05,1.05,1.5,0.12,GDY,gdG,-3.5,1.86,0);for(let i=0;i<6;i++)for(const s of[-1,1])box(1.2,0.03,0.02,DARK,gdG,-3.45,1.6+i*0.1,s*0.76);
box(0.05,0.82,1.22,DARK,gdG,-4.52,1.84,0);for(let i=0;i<7;i++)box(0.03,0.04,1.18,GDYD,gdG,-4.55,1.5+i*0.11,0);
cyl(0.07,0.8,DARK,gdG,-2.85,2.68,0.45,null,10);{const c=box(0.18,0.02,0.15,DARK,gdG,-2.82,3.09,0.45);c.rotation.z=-0.3}cyl(0.12,0.32,DARK,gdG,-2.85,2.52,-0.42,null,12);
box(0.42,0.5,1.95,GDYD,gdG,-4.78,0.95,0);for(const z of[-0.6,0,0.6]){box(0.12,0.75,0.09,DARK,gdG,-5.02,0.6,z);box(0.18,0.1,0.1,STEEL,gdG,-5.0,0.2,z)}
for(const z of[-0.8,0.8]){const l=box(0.05,0.1,0.14,M('#c62828',0,0,{emissive:lin('#7a0000'),emissiveIntensity:0.4}),gdG,-4.56,2.25,z);l.noOutline=true}
// kabin: tamamen camlı ROPS kabin, mafsalın hemen arkasında
{const x0=-2.3,x1=-0.72,cx=(x0+x1)/2,yb=1.45,yt=3.15,CP=M('#26282d');
  rbox(1.7,0.3,1.85,0.05,GDY,gdG,cx,yb,0);
  for(const x of[x0+0.04,x1-0.04])for(const z of[-0.86,0.86])box(0.07,yt-yb,0.07,CP,gdG,x,(yb+yt)/2,z).noOutline=true;
  box(1.5,0.06,0.06,CP,gdG,cx,yb+0.62,0.86).noOutline=true;box(1.5,0.06,0.06,CP,gdG,cx,yb+0.62,-0.86).noOutline=true;
  rbox(1.82,0.13,1.98,0.05,GDY,gdG,cx,yt+0.05,0).noOutline=true;
  {const f=box(0.025,yt-yb-0.2,1.62,GLASS,gdG,x1+0.02,(yb+yt)/2,0);f.rotation.z=0.08}
  box(0.025,yt-yb-0.25,1.62,GLASS,gdG,x0,(yb+yt)/2,0);box(1.45,yt-yb-0.2,0.02,GLASS,gdG,cx,(yb+yt)/2,0.86);box(1.45,yt-yb-0.2,0.02,GLASS,gdG,cx,(yb+yt)/2,-0.86);
  box(0.35,0.5,0.4,DARK,gdG,cx-0.25,yb+0.45,0);box(0.1,0.5,0.42,DARK,gdG,cx-0.45,yb+0.8,0);box(0.18,0.55,0.5,DARK,gdG,x1-0.25,yb+0.4,0);
  const bc=cyl(0.07,0.12,ORG,gdG,cx-0.3,yt+0.18,0.5,null,10);bc.material=M('#ff8a1a',0,0,{emissive:lin('#ff6a00'),emissiveIntensity:0.6});
  for(const z of[-1,1]){cyl(0.015,0.4,DARK,gdG,x1,yt-0.35,z*1.0,null,6);box(0.05,0.2,0.14,DARK,gdG,x1+0.02,yt-0.2,z*1.05);const l=box(0.08,0.1,0.14,GLAMP,gdG,x1+0.05,yt+0.02,z*0.7);l.noOutline=true}}
// ön şasi: kemerli kutu kiriş, mafsal, ön dingil, itme plakası, farlar
box(0.6,0.5,0.62,DARK,gdG,-0.45,1.22,0);
seg([-0.5,1.3],[0.45,1.68],0.42,0.42,GDY,gdG);seg([0.45,1.68],[3.75,1.78],0.42,0.42,GDY,gdG);seg([3.75,1.78],[4.5,1.3],0.42,0.42,GDY,gdG);
box(0.4,0.78,0.32,DARK,gdG,GD_XF,1.05,0);box(0.22,0.18,1.9,DARK,gdG,GD_XF,GD_RW+0.05,0);
box(0.25,0.55,1.55,GDYD,gdG,4.78,1.02,0);for(const z of[-0.5,0.5]){const l=box(0.06,0.12,0.2,GLAMP,gdG,4.92,1.12,z);l.noOutline=true}
box(0.5,0.22,1.35,DARK,gdG,1.35,1.72,0);   // kaldırma silindiri semeri
const gdC=new THREE.Group();gdG.add(gdC);   // döner daire
{const r=mesh(new THREE.TorusGeometry(0.88,0.075,6,28),DARK,gdC);r.rotation.x=Math.PI/2;const d=cyl(0.8,0.05,STEEL,gdC,0,0.03,0,null,24);d.noOutline=true;
  for(const z of[-0.72,0.72])box(0.16,0.62,0.12,DARK,gdC,-0.18,-0.28,z)}
const gdB=new THREE.Group();gdC.add(gdB);   // bıçak (orijin: kesici kenarın ortası)
{const prof=[[0.06,0],[-0.1,0.12],[-0.18,0.28],[-0.2,0.44],[-0.14,0.58],[-0.03,0.66]];
  for(let i=0;i<prof.length-1;i++)seg(prof[i],prof[i+1],0.06,3.66,GDY,gdB);
  box(0.12,0.08,3.7,STEEL,gdB,0.04,0.03,0);for(const z of[-1.86,1.86])box(0.14,0.16,0.08,STEEL,gdB,0.0,0.08,z);
  box(0.1,0.12,3.3,GDYD,gdB,-0.27,0.38,0);box(0.1,0.1,3.3,GDYD,gdB,-0.24,0.55,0)}
const gdBar=[makeLink(0.16,0.2),makeLink(0.16,0.2)],gdLift=[makeCyl(0.085,0.055),makeCyl(0.085,0.055)];
for(const l of gdBar)l.b.material=GDYD;
outline(gdG);for(const c of gdLift)outline(c.g);for(const l of gdBar)outline(l.g);
function gdPose(){const c=Math.cos(GD.yaw),s=Math.sin(GD.yaw),H=(a,b)=>T.sample(GD.x+c*a+s*b,GD.z-s*a+c*b);
  const hf=(H(GD_XF,-GD_HW)+H(GD_XF,GD_HW))/2,hl=(H(-1.85,-GD_HW)+H(-3.35,-GD_HW))/2,hr=(H(-1.85,GD_HW)+H(-3.35,GD_HW))/2,hb=(hl+hr)/2;
  gdG.position.set(GD.x,hb+(hf-hb)*(-GD_XR/GD_WB)+0.01,GD.z);gdG.rotation.set(Math.atan2(hl-hr,2*GD_HW)*0.85,GD.yaw,Math.atan2(hf-hb,GD_WB));
  gdC.position.set(1.25,GD.bl+0.58,0);gdC.rotation.y=GD.ang;gdB.position.set(0,-0.58,GD.ss);gdB.rotation.x=GD.tilt;
  for(const w of gdWheels){w.w.rotation.z=-GD.wr;if(w.front)w.g.rotation.y=GD.steer}
  gdG.updateMatrixWorld(true)}
function gdDrawLinks(){for(let i=0;i<2;i++){const s=i?1:-1;
  _p1.set(4.15,1.12,s*0.12);gdG.localToWorld(_p1);_p2.set(1.32,GD.bl+0.62,s*0.78);gdG.localToWorld(_p2);placeLink(gdBar[i],_p1,_p2);
  _p1.set(1.35,1.8,s*0.6);gdG.localToWorld(_p1);_p2.set(1.25,GD.bl+0.7-s*GD.tilt*0.8,s*0.86);gdG.localToWorld(_p2);placeCyl(gdLift[i],_p1,_p2,0.75)}}
function gdBlock(x,z,rad){return gdBlock0(x,z,rad)||vehBlock(x,z,rad,null)}
function gdBlock0(x,z,rad){if(!ACT.gd)return false;const dx=x-GD.x,dz=z-GD.z,c=Math.cos(GD.yaw),s=Math.sin(GD.yaw),lx=dx*c-dz*s,lz=dx*s+dz*c;return lx>-5.1-rad&&lx<5.0+rad&&Math.abs(lz)<1.35+rad}
// kesici kenar örnek noktaları (+z ucundan -z ucuna)
const GDE=[];for(let q=0;q<=14;q++)GDE.push(new V3(0.05,0,1.83-q*3.66/14));
function gdPen(){let m=1e9;for(const p of GDE){_p1.copy(p).applyMatrix4(gdB.matrixWorld);const k=T.near(_p1.x,_p1.z);if(k>=0&&itop(k)>-1e8)m=Math.min(m,_p1.y-itop(k))}return m}
// Bıçak toprağı keser; açılı bıçakta kesilen toprak bıçak boyunca arka uca kayar ve orada sıra (windrow) oluşturur
function gdSoil(dt){GDKR=0;GDK=-1;const v=GD.v,lead=GD.ang>=0?1:-1,n=GDE.length;let carry=0,cmf=0,cutVol=0,cutS=0,rockHit=0;
  _p2.set(1,0,0).transformDirection(gdB.matrixWorld);const nx=_p2.x,nz=_p2.z;
  _p2.set(0,0,-lead).transformDirection(gdB.matrixWorld);const tx=_p2.x,tz=_p2.z;
  const kc=Math.min(0.88,Math.abs(Math.sin(GD.ang))*1.8);let lx=0,lz=0;
  for(let qq=0;qq<n;qq++){const q=lead>0?qq:n-1-qq;_p1.copy(GDE[q]).applyMatrix4(gdB.matrixWorld);lx=_p1.x;lz=_p1.z;const k=T.near(_p1.x,_p1.z);
    if(k>=0){const h=T.h[k];if((AS[k]||T.cc[k]>0)&&h-T.b[k]<0.08){if(h>_p1.y+0.03&&Math.abs(v)>0.2&&Math.random()<0.15)asBreak(k,_p1.x,_p1.z,0,0)}else if(h>_p1.y&&!(T.c[k]>0.5&&v<0.05)){if(_p1.y<T.b[k]-0.03)rockHit++;const tgt=Math.max(_p1.y,flK(k));
      if(h>tgt){const rem=h-tgt,mf=T.matF(k),sk=sigAt(k),vol=rem*DX*DX*cutMul(k);T.h[k]=tgt;T.cp[k]*=rem>0.15?0.2:0.7;T.touch(k);
        cutVol+=rem*DX*DX;cutS+=rem*DX*DX*sk;carry+=vol;if(rem>GDKR){GDKR=rem;GDK=k}cmf+=mf*vol}}}
    if(carry>1e-6){const d=carry*(1-kc),m=cmf/carry;pushDep(_p1.x+nx*0.12,_p1.z+nz*0.12,nx,nz,d,m);carry-=d;cmf-=m*d}}
  if(carry>1e-6)pushDep(lx+tx*0.25,lz+tz*0.25,tx*0.7+nx*0.3,tz*0.7+nz*0.3,carry,cmf/carry);
  let vp=0;for(let q=0;q<n;q+=2)for(const f of[0.35,0.75,1.15]){_p1.copy(GDE[q]).applyMatrix4(gdB.matrixWorld);const y=_p1.y,h=T.sample(_p1.x+nx*f,_p1.z+nz*f);if(h>y)vp+=Math.min(1.2,h-y)*0.52*0.4}
  GD.vpile=vp;if(rockHit&&!GD.rock&&Math.abs(v)>0.2){shk('gd',-0.1*Math.min(1,Math.abs(v)/2),(Math.random()-.5)*0.05,0.04);sfx.scrapeRock()}GD.rock=rockHit;
  if(cutVol>0.0005&&Math.random()<0.35){_p1.copy(GDE[lead>0?n-1:0]).applyMatrix4(gdB.matrixWorld);spray(_p1.x,_p1.y+0.2,_p1.z,2,cmf/Math.max(1e-6,carry)||0,0.8,0.6,tx,tz)}
  const A=Math.abs(v)>0.05?cutVol/(Math.abs(v)*dt):0;GD.cut+=(gdCutF(nx,nz)-GD.cut)*Math.min(1,dt*6)}
function gdHitOthers(nx,nz,ny){const c=Math.cos(ny),s=Math.sin(ny);
  for(const a of[4.8,2.4,0,-2.4,-4.7]){const px=nx+c*a,pz=nz-s*a;
    if(ACT.ex&&Math.hypot(px-ex.x,pz-ex.z)<3.7)return true;if(ACT.dz&&Math.hypot(px-DZ.x,pz-DZ.z)<4.0)return true;
    if(trkBlock(px,pz,1.2)||shBlock(px,pz,1.2)||vehBlock(px,pz,1.2,null))return true}return false}
function gdStep(u,dt){GD.u=u;gdPose();gdSoil(dt);
  const W=GD.M*9.81,trac=(surf(GD.x,GD.z).mu||0.62)*W*0.75,sfc=surf(GD.x,GD.z),wdp=waterD(GD.x,GD.z),pitch=gdG.rotation.z;
  const bladeF=GD.vpile*1500*9.81*0.6+GD.cut+(GD.rock?150e3:0),res=(sfc.r+Math.min(0.3,wdp*0.25))*W+bladeF*(GD.v>=0?1:0.3);GD.fpush=bladeF;
  const rf=Math.max(0.3,GD.rpm/2100),thr=u.thr,va=Math.abs(GD.v);let a;
  if(Math.abs(thr)>0.03&&thr*GD.v<-0.1){a=-Math.sign(GD.v)*Math.min(va/dt,4);GD.pow=0.1}
  else if(Math.abs(thr)>0.03){const dir=Math.sign(thr),Fe=Math.min(trac,GD.P*0.85*rf/Math.max(va,0.7))*Math.abs(thr);let net=Fe-res;if(net<0&&GD.v*dir<=0.02)net=0;
    a=dir*net/GD.M-9.81*Math.sin(pitch);GD.slip=Fe>=trac*0.98&&res>trac*0.9?1:Math.max(0,GD.slip-dt*2);GD.pow=Math.min(1,Fe*Math.max(va,0.7)/(GD.P*0.85))}
  else{a=-Math.sign(GD.v)*Math.min(va/dt,res/GD.M+0.8)-9.81*Math.sin(pitch)*(va>0.4?1:0);GD.pow=0.05;GD.slip=Math.max(0,GD.slip-dt*2)}
  GD.v=Math.max(-4.5*rf,Math.min(9.5*rf*Math.max(0.6,sfc.vf)*(wdp>0.5?0.5:1),GD.v+a*dt));if(Math.abs(thr)<0.03&&Math.abs(GD.v)<0.25)GD.v=0;
  const st=u.st*0.72*(1-0.6*Math.min(1,va/9));GD.steer+=Math.max(-0.8*dt,Math.min(0.8*dt,st-GD.steer));
  // bisiklet modeli: tandemin ortası kendi doğrultusunda gider, ön teker döndürür
  const w=GD.v*Math.tan(GD.steer)/GD_WB,ny=GD.yaw+w*dt,rx=GD.x+Math.cos(GD.yaw)*GD_XR+Math.cos(ny)*GD.v*dt,rz=GD.z-Math.sin(GD.yaw)*GD_XR-Math.sin(ny)*GD.v*dt;
  const nx=rx-Math.cos(ny)*GD_XR,nz=rz+Math.sin(ny)*GD_XR;
  if(Math.abs(nx)<HALF-5.5&&Math.abs(nz)<HALF-5.5&&!gdHitOthers(nx,nz,ny)&&!bldMach('gd',nx-GD.x,nz-GD.z,dt,thr)){GD.yaw=ny;GD.x=nx;GD.z=nz}
  else{if(Math.abs(GD.v)>0.4){shk('gd',-0.1*Math.sign(GD.v)*Math.min(1,Math.abs(GD.v)/3),(Math.random()-.5)*0.05,0.03);sfx.hit(0.5,'truck')}GD.v=0}
  GD.wr+=GD.v*dt/GD_RW;GD.moving=Math.abs(GD.v)>0.05;
  {const b0=GD.bl;GD.bl=Math.max(-0.35,Math.min(0.95,GD.bl+u.bl*0.32*dt*rf));if(GD.bl<b0&&Math.abs(GD.v)<0.05){gdPose();if(gdPen()<-0.05)GD.bl=b0}}
  GD.ang=Math.max(-1.05,Math.min(1.05,GD.ang+u.an*0.45*dt*rf));GD.ss=Math.max(-0.7,Math.min(0.7,GD.ss+u.ss*0.4*dt*rf));GD.tilt=Math.max(-0.22,Math.min(0.22,GD.tilt+u.tl*0.16*dt*rf));
  {const c=Math.cos(GD.yaw),s=Math.sin(GD.yaw);trackRuts(GD.x+c*GD_XR,GD.z-s*GD_XR,GD.yaw,GD_HW,0.9,GD.v,GD.v,dt,0.46,GD.M);trackRuts(GD.x+c*GD_XF,GD.z-s*GD_XF,GD.yaw,GD_HW,0.15,GD.v,GD.v,dt,0.46,GD.M)}
  const act=Object.values(u).some(q=>Math.abs(q)>0.05);if(act)GD.lastIn=performance.now();GD.idle=performance.now()-GD.lastIn>4000;
  const tgt=GD.eng!==2?(GD.eng===1?190:0):GD.idle?750:2100-250*GD.pow*GD.pow,rate=tgt>GD.rpm?650:450;GD.rpm+=Math.max(-rate*dt,Math.min(rate*dt,tgt-GD.rpm));if(GD.eng===2&&GD.rpm<600)GD.rpm=600}
const Z_GD=()=>({thr:0,st:0,bl:0,an:0,ss:0,tl:0});
function readGd(){const i={thr:ax('KeyW','KeyS'),st:ax('KeyA','KeyD'),bl:ax('ArrowDown','ArrowUp'),an:ax('ArrowRight','ArrowLeft'),ss:ax('KeyE','KeyQ'),tl:ax('KeyR','KeyF')};
  if(TCH.on){i.thr+=-tdz(TCH.ly);i.st+=-tdz(TCH.lx);i.bl+=tdz(TCH.ry);i.an+=tdz(TCH.rx);i.ss+=(TCH.ssR?1:0)-(TCH.ssL?1:0);i.tl+=(TCH.rpD?1:0)-(TCH.rpU?1:0)}
  try{const gp=navigator.getGamepads&&[...navigator.getGamepads()].find(g=>g);if(gp){const a=gp.axes,b=gp.buttons,bv=n=>b[n]?b[n].value:0;
    i.thr+=bv(7)-bv(6);i.st+=-dz(a[0]||0);i.an+=dz(a[2]||0);i.bl+=dz(a[3]||0);i.ss+=bv(5)-bv(4)}}catch(e){}
  for(const k in i)i[k]=Math.max(-1,Math.min(1,i[k]));return i}
EXH.push({acc:0,prev:0,src:()=>{tmp.set(-2.85,3.1,0.45);gdG.localToWorld(tmp);return tmp},m:()=>GD,k:'gd'});

