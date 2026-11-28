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
function gdPen(){let m=1e9;for(const p of GDE){_p1.copy(p).applyMatrix4(gdB.matrixWorld);const k=T.near(_p1.x,_p1.z);if(k>=0&&T.c[k]>0.5)m=Math.min(m,_p1.y-T.h[k])}return m}
// Bıçak toprağı keser; açılı bıçakta kesilen toprak bıçak boyunca arka uca kayar ve orada sıra (windrow) oluşturur
function gdSoil(dt){const v=GD.v,lead=GD.ang>=0?1:-1,n=GDE.length;let carry=0,cmf=0,cutVol=0,cutS=0,rockHit=0;
  _p2.set(1,0,0).transformDirection(gdB.matrixWorld);const nx=_p2.x,nz=_p2.z;
  _p2.set(0,0,-lead).transformDirection(gdB.matrixWorld);const tx=_p2.x,tz=_p2.z;
  const kc=Math.min(0.88,Math.abs(Math.sin(GD.ang))*1.8);let lx=0,lz=0;
  for(let qq=0;qq<n;qq++){const q=lead>0?qq:n-1-qq;_p1.copy(GDE[q]).applyMatrix4(gdB.matrixWorld);lx=_p1.x;lz=_p1.z;const k=T.near(_p1.x,_p1.z);
    if(k>=0){const h=T.h[k];if(h>_p1.y&&!(T.c[k]>0.5&&v<0.05)){if(_p1.y<T.b[k]-0.03)rockHit++;const tgt=Math.max(_p1.y,T.b[k]);
      if(h>tgt){const rem=h-tgt,mf=T.matF(k),sk=sigAt(k),vol=rem*DX*DX*(T.c[k]>0.5?SWELL:1);T.h[k]=tgt;T.cp[k]*=rem>0.15?0.2:0.7;T.touch(k);
        cutVol+=rem*DX*DX;cutS+=rem*DX*DX*sk;carry+=vol;cmf+=mf*vol}}}
    if(carry>1e-6){const d=carry*(1-kc),m=cmf/carry;pushDep(_p1.x+nx*0.12,_p1.z+nz*0.12,nx,nz,d,m);carry-=d;cmf-=m*d}}
  if(carry>1e-6)pushDep(lx+tx*0.25,lz+tz*0.25,tx*0.7+nx*0.3,tz*0.7+nz*0.3,carry,cmf/carry);
  let vp=0;for(let q=0;q<n;q+=2)for(const f of[0.35,0.75,1.15]){_p1.copy(GDE[q]).applyMatrix4(gdB.matrixWorld);const y=_p1.y,h=T.sample(_p1.x+nx*f,_p1.z+nz*f);if(h>y)vp+=Math.min(1.2,h-y)*0.52*0.4}
  GD.vpile=vp;if(rockHit&&!GD.rock&&Math.abs(v)>0.2){shk('gd',-0.1*Math.min(1,Math.abs(v)/2),(Math.random()-.5)*0.05,0.04);sfx.scrapeRock()}GD.rock=rockHit;
  if(cutVol>0.0005&&Math.random()<0.35){_p1.copy(GDE[lead>0?n-1:0]).applyMatrix4(gdB.matrixWorld);spray(_p1.x,_p1.y+0.2,_p1.z,2,cmf/Math.max(1e-6,carry)||0,0.8,0.6,tx,tz)}
  const A=Math.abs(v)>0.05?cutVol/(Math.abs(v)*dt):0;GD.cut+=((cutVol>0?cutS/cutVol*Math.min(A,1.5):0)-GD.cut)*Math.min(1,dt*6)}
function gdHitOthers(nx,nz,ny){const c=Math.cos(ny),s=Math.sin(ny);
  for(const a of[4.8,2.4,0,-2.4,-4.7]){const px=nx+c*a,pz=nz-s*a;
    if(ACT.ex&&Math.hypot(px-ex.x,pz-ex.z)<3.7)return true;if(ACT.dz&&Math.hypot(px-DZ.x,pz-DZ.z)<4.0)return true;
    if(trkBlock(px,pz,1.2)||shBlock(px,pz,1.2)||vehBlock(px,pz,1.2,null))return true}return false}
function gdStep(u,dt){GD.u=u;gdPose();gdSoil(dt);
  const W=GD.M*9.81,trac=0.62*W*0.75,sfc=surf(GD.x,GD.z),wdp=waterD(GD.x,GD.z),pitch=gdG.rotation.z;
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
  {const c=Math.cos(GD.yaw),s=Math.sin(GD.yaw);trackRuts(GD.x+c*GD_XR,GD.z-s*GD_XR,GD.yaw,GD_HW,0.9,GD.v,GD.v,dt,0.46);trackRuts(GD.x+c*GD_XF,GD.z-s*GD_XF,GD.yaw,GD_HW,0.15,GD.v,GD.v,dt,0.46)}
  const act=Object.values(u).some(q=>Math.abs(q)>0.05);if(act)GD.lastIn=performance.now();GD.idle=performance.now()-GD.lastIn>4000;
  const tgt=GD.eng!==2?(GD.eng===1?190:0):GD.idle?750:2100-250*GD.pow*GD.pow,rate=tgt>GD.rpm?650:450;GD.rpm+=Math.max(-rate*dt,Math.min(rate*dt,tgt-GD.rpm));if(GD.eng===2&&GD.rpm<600)GD.rpm=600}
const Z_GD=()=>({thr:0,st:0,bl:0,an:0,ss:0,tl:0});
function readGd(){const i={thr:ax('KeyW','KeyS'),st:ax('KeyA','KeyD'),bl:ax('ArrowDown','ArrowUp'),an:ax('ArrowRight','ArrowLeft'),ss:ax('KeyE','KeyQ'),tl:ax('KeyR','KeyF')};
  if(TCH.on){i.thr+=-tdz(TCH.ly);i.st+=-tdz(TCH.lx);i.bl+=tdz(TCH.ry);i.an+=tdz(TCH.rx);i.ss+=(TCH.ssR?1:0)-(TCH.ssL?1:0);i.tl+=(TCH.rpD?1:0)-(TCH.rpU?1:0)}
  try{const gp=navigator.getGamepads&&[...navigator.getGamepads()].find(g=>g);if(gp){const a=gp.axes,b=gp.buttons,bv=n=>b[n]?b[n].value:0;
    i.thr+=bv(7)-bv(6);i.st+=-dz(a[0]||0);i.an+=dz(a[2]||0);i.bl+=dz(a[3]||0);i.ss+=bv(5)-bv(4)}}catch(e){}
  for(const k in i)i[k]=Math.max(-1,Math.min(1,i[k]));return i}
EXH.push({acc:0,prev:0,src:()=>{tmp.set(-2.85,3.1,0.45);gdG.localToWorld(tmp);return tmp},m:()=>GD,k:'gd'});

/* ---------- Yıkılabilir binalar: 0.6 m'lik yapı blokları, taşıyıcılık kontrolü, çöken parçalar molozdan topak olur ---------- */
const VS=0.6;
// tip: 1 sıva/tuğla duvar, 2 betonarme döşeme, 3 cam, 5 betonarme kolon
const VHP=[0,1.3,2.6,0.15,0,4.0,0.7,2.2];
var BS_=null;
function bSites(){if(BS_)return BS_;const L=[],cols=['#e9dcc4','#d6c3a0','#e2e0d8','#f0e6cf','#cfd6d8','#e8d2b8'];let q=0;
  for(const side of[-1,1])for(let x=-94;x<=16;x+=14){if(Math.abs(x+40)<11)continue;q++;const roof=q%3!==0;L.push({x:x+(q%2)*1.5,z:112+side*(10+(q%3)),nx:roof?10:11,nz:8,st:roof?3:1,col:cols[q%cols.length],yaw:side>0?0:Math.PI})}
  let w=0;for(const z of[132,146])for(const side of[-1,1]){w++;L.push({x:-40+side*11,z,nx:9,nz:8,st:3,col:cols[w%cols.length],yaw:side>0?Math.PI/2:-Math.PI/2})}
  L.push({x:-24,z:126,nx:12,nz:12,st:4,col:'#f3f1ea',yaw:0});L.push({x:-15.5,z:133,nx:3,nz:3,st:5,col:'#f3f1ea',yaw:0});
  L.push({x:-78,z:96,nx:16,nz:10,st:2,col:'#b5583c',yaw:0.1});L.push({x:-64,z:92,nx:3,nz:3,st:0,col:'#a5492f',yaw:0.2});
  return BS_=L}
function flatSites(){for(const b of bSites()){const hw=b.nx*0.3+2.5,hd=b.nz*0.3+2.5,R=Math.hypot(hw,hd);
  const H0=T.sample(b.x,b.z),c=Math.cos(b.yaw),s=Math.sin(b.yaw);
  const i0=Math.floor((b.x-R-6+HALF)/DX),i1=Math.ceil((b.x+R+6+HALF)/DX),j0=Math.floor((b.z-R-6+HALF)/DX),j1=Math.ceil((b.z+R+6+HALF)/DX);
  for(let j=Math.max(1,j0);j<=Math.min(N-2,j1);j++)for(let i=Math.max(1,i0);i<=Math.min(N-2,i1);i++){const k=j*N+i,x=-HALF+i*DX,z=-HALF+j*DX,dx=x-b.x,dz=z-b.z,a=dx*c-dz*s,bb=dx*s+dz*c;
    const d=Math.hypot(Math.max(0,Math.abs(a)-hw),Math.max(0,Math.abs(bb)-hd)),t=sstep(0,5,d);T.h[k]=T.h0[k]=H0+(T.h[k]-H0)*t;if(d<0.5)T.w[k]=0.5}}}
const BLD=[];let BVN=0;
for(const S of bSites()){const b={...S,ny:0,c:Math.cos(S.yaw),s:Math.sin(S.yaw)};
  b.ny={0:22,1:6,2:11,3:5+Math.ceil(Math.min(S.nx,S.nz)/2),4:12,5:33}[S.st];const n=b.nx*b.ny*b.nz;b.t=new Uint8Array(n);b.hp=new Float32Array(n);b.id=new Int32Array(n).fill(-1);
  const I=(i,j,k)=>(j*b.nz+k)*b.nx+i;b.I=I;const cx=(b.nx-1)/2,cz=(b.nz-1)/2;
  for(let j=0;j<b.ny;j++)for(let k=0;k<b.nz;k++)for(let i=0;i<b.nx;i++){const per=i===0||k===0||i===b.nx-1||k===b.nz-1;let t=0;
    const along=(k===0||k===b.nz-1)?i:k,AL=(k===0||k===b.nz-1)?b.nx:b.nz;
    if(S.st===0)t=per?1:0;
    else if(S.st===5)t=j>=b.ny-3?((i===1&&k===1)?7:0):(j===b.ny-4?1:per?1:0);
    else if(S.st===4){const dd=Math.hypot(i-cx,k-cz);if(j<6){if(per){t=1;if(k===0&&Math.abs(i-cx)<1&&j<4)t=0;else if(j>=2&&j<=4&&along%3===1&&along>0&&along<AL-1)t=3}}else if(j===6)t=2;else{const h=(j-6)/5.5,R=(b.nx/2-1)*Math.sqrt(Math.max(0,1-h*h));t=(Math.abs(dd-R)<0.8||(R<1.3&&dd<1.3))?7:0}}
    else if(S.st===3&&j>=5){const u=j-5,ins=i>=u&&i<b.nx-u&&k>=u&&k<b.nz-u,ring=ins&&(i===u||i===b.nx-1-u||k===u||k===b.nz-1-u);t=(ring||(ins&&j===b.ny-1))?6:0}
    else{const lev=j%5,top=S.st!==3&&j===b.ny-1;
      if(top)t=per?1:0;
      else if(lev===4)t=2;
      else if(per){t=1;const corner=(i===0||i===b.nx-1)&&(k===0||k===b.nz-1);
        if(S.st===2&&(corner||((i===0||i===b.nx-1)&&k%4===0)||((k===0||k===b.nz-1)&&i%5===0)))t=5;
        else if(j<5&&k===0&&Math.abs(i-(b.nx>>1)+0.5)<1&&lev<3)t=0;
        else if((lev===1||lev===2)&&along%3===1&&along>0&&along<AL-1)t=3}}
    const q=I(i,j,k);b.t[q]=t;b.hp[q]=VHP[t]}
  BVN+=n;BLD.push(b)}
const BCOL={1:null,2:C3('#a9a69e'),3:C3('#5d87a6'),5:C3('#bdbab2'),6:C3('#b5452c'),7:C3('#8d9196')};
const bGeo=new THREE.BoxGeometry(VS*0.985,VS*0.985,VS*0.985);
let BCNT=0;for(const b of BLD)for(let q=0;q<b.t.length;q++)if(b.t[q])BCNT++;
const bIM=new THREE.InstancedMesh(bGeo,TOON('#ffffff'),BCNT),bIMO=new THREE.InstancedMesh(bGeo,OUTM,BCNT);bIM.castShadow=bIM.receiveShadow=true;bIMO.castShadow=false;
scene.add(bIM,bIMO);const _bo=new THREE.Object3D(),_bc=new THREE.Color();
function bPos(b,q,out){const i=q%b.nx,k=((q/b.nx)|0)%b.nz,j=(q/(b.nx*b.nz))|0,a=(i+0.5-b.nx/2)*VS,c=(k+0.5-b.nz/2)*VS;out.set(b.x+b.c*a+b.s*c,b.y0+(j+0.5)*VS,b.z-b.s*a+b.c*c);return out}
function vColor(b,q,dmg){const t=b.t[q];let p=BCOL[t]||C3(b.col);const sh=(0.88+((q*7919)%13)/13*0.2)*(dmg?0.62:1);_bc.setRGB(p[0]*sh,p[1]*sh,p[2]*sh);return _bc}
function buildBld(){let n=0;for(const b of BLD){b.y0=T.sample(b.x,b.z)-0.05;
  for(let q=0;q<b.t.length;q++){b.hp[q]=VHP[b.t[q]];b.id[q]=-1;if(!b.t[q])continue;b.id[q]=n;bPos(b,q,_bo.position);_bo.rotation.set(0,b.yaw,0);_bo.scale.setScalar(1);_bo.updateMatrix();
    bIM.setMatrixAt(n,_bo.matrix);bIMO.setMatrixAt(n,_bo.matrix);bIM.setColorAt(n,vColor(b,q,false));n++}
  b.alive=new Uint8Array(b.t.length);for(let q=0;q<b.t.length;q++)b.alive[q]=b.t[q]?1:0;b.dirty=false}
  bIM.instanceMatrix.needsUpdate=bIMO.instanceMatrix.needsUpdate=true;bIM.instanceColor.needsUpdate=true}
// düşen bloklar
const FB={max:700,n:0};for(const k of['x','y','z','vx','vy','vz','rx','ry','rz','wx','wz','vol','bn'])FB[k]=new Float32Array(FB.max);FB.a=new Uint8Array(FB.max);FB.t=new Uint8Array(FB.max);
const fbIM=new THREE.InstancedMesh(bGeo,TOON('#ffffff'),FB.max);fbIM.castShadow=true;fbIM.frustumCulled=false;scene.add(fbIM);fbIM.instanceMatrix.array.fill(0);
{const c=new THREE.Color(1,1,1);for(let i=0;i<FB.max;i++)fbIM.setColorAt(i,c)}
let FBD=false;
function release(b,q,vx,vy,vz){if(!b.alive[q])return;b.alive[q]=0;b.dirty=true;const id=b.id[q];
  const e=bIM.instanceMatrix.array;for(let o=0;o<16;o++){e[id*16+o]=0;bIMO.instanceMatrix.array[id*16+o]=0}bIM.instanceMatrix.needsUpdate=bIMO.instanceMatrix.needsUpdate=true;
  bPos(b,q,tmp);const t=b.t[q];
  for(let n=0;n<FB.max;n++){if(FB.a[n])continue;FB.a[n]=1;FB.n++;FB.x[n]=tmp.x;FB.y[n]=tmp.y;FB.z[n]=tmp.z;FB.vx[n]=vx;FB.vy[n]=vy;FB.vz[n]=vz;FB.rx[n]=0;FB.ry[n]=b.yaw;FB.rz[n]=0;
    FB.wx[n]=(Math.random()-.5)*4;FB.wz[n]=(Math.random()-.5)*4;FB.vol[n]=t===3?0.03:VS*VS*VS*1.35;FB.t[n]=t;FB.bn[n]=0;fbIM.setColorAt(n,vColor(b,q,false));fbIM.instanceColor.needsUpdate=true;FBD=true;return}
  T.deposit(tmp.x,tmp.z,t===3?0.03:VS*VS*VS*1.35,2.4)}
function rubble(n){const x=FB.x[n],z=FB.z[n],v=FB.vol[n];FB.a[n]=0;FB.n--;
  if(FB.t[n]!==3&&DM.n<DM.max-260&&Math.random()<0.4){const r=0.16+Math.random()*0.12,vr=Math.min(v*0.8,volR(r));addChunk(x,T.sample(x,z)+r+0.05,z,3,FB.vx[n]*0.3,0.5,FB.vz[n]*0.3,rVol(vr),1);T.deposit(x,z,Math.max(0,v-vr),2.4)}
  else T.deposit(x,z,v,2.4);
  const i=Math.round((x+HALF)/DX),j=Math.round((z+HALF)/DX);PDB.i0=Math.min(PDB.i0,i-6);PDB.i1=Math.max(PDB.i1,i+6);PDB.j0=Math.min(PDB.j0,j-6);PDB.j1=Math.max(PDB.j1,j+6);
  if(Math.random()<0.25)dust(x,T.sample(x,z)+0.3,z,0.8);SND.crumble(0.4)}
function fbStep(dt){if(!FB.n)return;const a=fbIM.instanceMatrix.array;
  for(let n=0;n<FB.max;n++){if(!FB.a[n]){continue}
    FB.vy[n]-=9.81*dt;FB.x[n]+=FB.vx[n]*dt;FB.y[n]+=FB.vy[n]*dt;FB.z[n]+=FB.vz[n]*dt;FB.rx[n]+=FB.wx[n]*dt;FB.rz[n]+=FB.wz[n]*dt;
    const g=T.sample(FB.x[n],FB.z[n]);
    if(FB.y[n]-VS*0.45<g){FB.y[n]=g+VS*0.45;if(FB.vy[n]<-3.5&&FB.bn[n]<1){FB.bn[n]++;FB.vy[n]*=-0.25;FB.vx[n]*=0.5;FB.vz[n]*=0.5;SND.crumble(0.6)}else{rubble(n);for(let o=0;o<16;o++)a[n*16+o]=0;FBD=true;continue}}
    if(Math.abs(FB.x[n])>HALF-1||Math.abs(FB.z[n])>HALF-1){FB.a[n]=0;FB.n--;for(let o=0;o<16;o++)a[n*16+o]=0;continue}
    _bo.position.set(FB.x[n],FB.y[n],FB.z[n]);_bo.rotation.set(FB.rx[n],FB.ry[n],FB.rz[n]);_bo.scale.setScalar(FB.t[n]===3?0.5:1);_bo.updateMatrix();_bo.matrix.toArray(a,n*16);FBD=true}
  if(FBD){fbIM.instanceMatrix.needsUpdate=true;FBD=false}}
// bir noktaya hasar: nokta bir bloğun içindeyse can azalır, biterse blok kopar
function bLocal(b,x,y,z){const dx=x-b.x,dz=z-b.z,a=dx*b.c-dz*b.s,c=dx*b.s+dz*b.c,i=Math.floor(a/VS+b.nx/2),k=Math.floor(c/VS+b.nz/2),j=Math.floor((y-b.y0)/VS);
  if(i<0||k<0||j<0||i>=b.nx||k>=b.nz||j>=b.ny)return -1;return b.I(i,j,k)}
function bNear(b,x,z,r){return Math.abs(x-b.x)<b.nx*VS*0.75+r&&Math.abs(z-b.z)<b.nz*VS*0.75+r}
let BHITT=0;
function bldPoint(x,y,z,dmg,vx,vz){for(const b of BLD){if(!bNear(b,x,z,0.5))continue;const q=bLocal(b,x,y,z);if(q<0||!b.alive[q])continue;
  b.hp[q]-=dmg;{const m=Math.hypot(x-b.x,z-b.z)||1;b.hx=(x-b.x)/m;b.hz=(z-b.z)/m}if(b.hp[q]<=0)release(b,q,vx*0.6+(Math.random()-.5),0.5+Math.random(),vz*0.6+(Math.random()-.5));
  else if(b.hp[q]<VHP[b.t[q]]*0.5){bIM.setColorAt(b.id[q],vColor(b,q,true));bIM.instanceColor.needsUpdate=true}
  const now=performance.now();if(now-BHITT>140){BHITT=now;SND.crumble(0.35);if(Math.random()<0.5)dust(x,y,z,0.6)}return true}return false}
// taşıyıcılık: zemine bağlı olmayan ya da çok az ayağa dayanan parçalar çöker
function bSupport(b){const n=b.t.length,seen=new Uint8Array(n),comp=new Int32Array(n).fill(-1),Q=new Int32Array(n);let cid=0;const nx=b.nx,nz=b.nz,L=nx*nz;
  const anchor=q=>{if(q>=L)return false;bPos(b,q,tmp);return T.sample(tmp.x,tmp.z)>b.y0-0.4};
  const size=[],sup=[];
  for(let s=0;s<n;s++){if(!b.alive[s]||seen[s])continue;let h=0,t=0,cnt=0,sp=0;Q[t++]=s;seen[s]=1;
    while(h<t){const q=Q[h++];comp[q]=cid;cnt++;if(anchor(q))sp++;const i=q%nx,k=((q/nx)|0)%nz,j=(q/L)|0;
      const nb=[i>0?q-1:-1,i<nx-1?q+1:-1,k>0?q-nx:-1,k<nz-1?q+nx:-1,j>0?q-L:-1,j<b.ny-1?q+L:-1];
      for(const r of nb)if(r>=0&&b.alive[r]&&!seen[r]){seen[r]=1;Q[t++]=r}}
    size.push(cnt);sup.push(sp);cid++}
  let fell=0;for(let q=0;q<n;q++){if(!b.alive[q])continue;const c=comp[q];if(sup[c]===0||sup[c]*28<size[c]){const j=(q/L)|0;const lat=0.12*j;release(b,q,(b.hx||0)*lat+(Math.random()-.5)*1.2,-0.3,(b.hz||0)*lat+(Math.random()-.5)*1.2);fell++}}
  if(fell>8){SND.collapse(Math.min(1,fell/120));bPos(b,0,tmp);for(let i=0;i<Math.min(14,fell/6);i++)dust(b.x+(Math.random()-.5)*b.nx*VS,b.y0+0.5+Math.random()*2,b.z+(Math.random()-.5)*b.nz*VS,1)}
  b.dirty=false}
function bldHammer(p){const x=p.x,y=p.y,z=p.z;for(const b of BLD){if(!bNear(b,x,z,0.6))continue;for(const[dx,dy,dz]of[[0,0,0],[0.3,0,0],[-0.3,0,0],[0,0,0.3],[0,0,-0.3],[0,-0.3,0]])bldPoint(x+dx,y+dy,z+dz,0.9,0,0)}p.set(x,y,z)}

/* ---------- Ağaçlar: ormanlar, devrilme (kökünden sökülme), kesim (kütük kalır), kütük sökme, kök topu ---------- */
const TRE={n:0,dirty:false};
function forestBad(x,z){const P=plantArea();return Math.hypot(x,z)<16||Math.abs(z-RD.z)<7||Math.abs(z-RZ-Math.sin(x*0.07)*1.5)<7||haulD(x,z)[0]<HAULW+4||(x>14&&z<0&&z>-70)||
  (Math.abs(x-DZONE.x)<DZONE.w/2+5&&Math.abs(z-DZONE.z)<DZONE.d/2+5)||Math.hypot(x-SHP.x,z-SHP.z)<14||(x>P.x0-6&&z<P.z1+8&&z>P.pz0-6)||
  [-62,-22,18,52].some(sx=>Math.hypot(x-sx,z-(RZ+Math.sin(sx*0.07)*1.5-9))<11)||bSites().some(b=>Math.hypot(x-b.x,z-b.z)<Math.max(b.nx,b.nz)*VS*0.75+4)||(Math.abs(x-KNP.x)<14&&Math.abs(z-KNP.z)<10)||
  streetD(x,z)<6||(x>-40&&x<-8&&z>-30&&z<-6)||inField(x,z)||[[-6,-9],[-18,-17],[-24,-17],[-30,-17],[-35,-17],[-72,-6]].some(p=>Math.hypot(x-p[0],z-p[1])<7)||(x>-46&&x<-34&&z>60&&z<88)}
{const r=sd(97),L=[],MAXT=MOBILE?650:1300;const FR=[[-155,-150,-100,8,0.85],[-155,8,-128,150,0.8],[42,96,155,155,0.75],[84,-158,155,-122,0.7],[-62,-158,52,-126,0.6],[8,124,40,156,0.6],[-100,-150,-70,-100,0.55],[128,-60,155,90,0.5]];
  const G={};const ok=(x,z)=>{const gk=Math.floor(x/3.4)+','+Math.floor(z/3.4);for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const l=G[(Math.floor(x/3.4)+a)+','+(Math.floor(z/3.4)+b)];if(l)for(const p of l)if(Math.hypot(p[0]-x,p[1]-z)<3.4)return false}(G[gk]=G[gk]||[]).push([x,z]);return true};
  for(const[x0,z0,x1,z1,den]of FR){const area=(x1-x0)*(z1-z0),n=area/14*den;for(let t=0;t<n*1.6&&L.length<MAXT;t++){const x=x0+r()*(x1-x0),z=z0+r()*(z1-z0);if(Math.abs(x)>HALF-3||Math.abs(z)>HALF-3||forestBad(x,z))continue;if(ok(x,z))L.push([x,z,0.75+r()*0.55,r()*6])}}
  for(let t=0;t<900&&L.length<MAXT;t++){const x=(r()-.5)*(SIZE-8),z=(r()-.5)*(SIZE-8);if(forestBad(x,z)||r()<0.7)continue;if(ok(x,z))L.push([x,z,0.7+r()*0.6,r()*6])}
  TRE.n=L.length;for(const k of['x','z','y','s','r','st','th','om','dx','dz','pf','root','stump','sp','sx','sz','sy'])TRE[k]=new Float32Array(TRE.n);
  L.forEach(([x,z,s,rr],i)=>{TRE.x[i]=x;TRE.z[i]=z;TRE.s[i]=s;TRE.r[i]=rr});
  const fol=[];for(let i=0;i<3;i++){const c=new THREE.ConeGeometry(2.1-i*0.55,2.6,8);c.translate(0,3.2+i*1.55,0);fol.push(c.toNonIndexed())}
  const pos=[],nrm=[];for(const g of fol){pos.push(...g.attributes.position.array);nrm.push(...g.attributes.normal.array)}
  const folG=new THREE.BufferGeometry();folG.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));folG.setAttribute('normal',new THREE.Float32BufferAttribute(nrm,3));
  const trG=new THREE.CylinderGeometry(0.22,0.3,3.2,7);trG.translate(0,1.6,0);
  const mk=(g,m,n=TRE.n)=>{const im=new THREE.InstancedMesh(g,m,n);im.castShadow=im.receiveShadow=true;scene.add(im);return im};
  TRE.f=mk(folG,TOON('#ffffff'));TRE.t=mk(trG,TOON('#7a4a2a'));TRE.fo=mk(folG,OUTT);TRE.to=mk(trG,OUTT);TRE.fo.castShadow=TRE.to.castShadow=false;
  const c=new THREE.Color();for(let i=0;i<TRE.n;i++){c.copy(lin('#2f9a3e')).multiplyScalar(0.8+0.35*Math.abs(Math.sin(TRE.r[i]*7)));TRE.f.setColorAt(i,c)}
  // kök plakası (sökülmüş ağaç / kök topu) ve kütük geometrileri
  const merge=gs=>{const p=[],n=[];for(let g of gs){g=g.index?g.toNonIndexed():g;p.push(...g.attributes.position.array);n.push(...g.attributes.normal.array)}const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(p,3));G.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));return G};
  const rp=[];{const s=new THREE.SphereGeometry(1,8,6);s.scale(1.05,1.05,0.42);rp.push(s)}for(let q=0;q<7;q++){const a=q/7*6.28,cg=new THREE.CylinderGeometry(0.05,0.13,1.2,5);cg.rotateZ(Math.PI/2);cg.translate(0.95,0,0);cg.rotateZ(a);rp.push(cg)}
  TRE.rootG=merge(rp);
  const sp=[];{const c=new THREE.CylinderGeometry(0.26,0.32,0.55,9);c.translate(0,0.22,0);sp.push(c)}for(let q=0;q<5;q++){const a=q/5*6.28,cg=new THREE.CylinderGeometry(0.04,0.12,0.9,5);cg.rotateZ(1.25);cg.translate(Math.cos(0)*0.45,0.02,0);cg.rotateY(a);sp.push(cg)}
  {const top=new THREE.CylinderGeometry(0.25,0.25,0.02,9);top.translate(0,0.5,0);sp.push(top)}TRE.stumpG=merge(sp);
  TRE.ri=mk(TRE.rootG,TOON('#6b4a30'));TRE.ri.count=TRE.n;TRE.si=mk(TRE.stumpG,TOON('#8a6440'));TRE.ri.frustumCulled=TRE.si.frustumCulled=false;
  // kök topları (sökülmüş kütükler) ve tomruk yığınları
  TRE.rb=[];TRE.rbi=mk(TRE.rootG,TOON('#5d4028'),300);TRE.rbi.count=0;TRE.rbi.frustumCulled=false;
  TRE.logs=[];TRE.li=mk((()=>{const g=new THREE.CylinderGeometry(0.17,0.19,4.2,8);g.rotateZ(Math.PI/2);return g})(),TOON('#8a5a34'),900);TRE.li.count=0;TRE.li.frustumCulled=false}
// ızgara: temas sorgusu yakın ağaçlara bakar
const TGC=10,TGN=Math.ceil(SIZE/TGC)+2,TGR=Array.from({length:TGN*TGN},()=>[]);const tgCell=(x,z)=>Math.max(0,Math.min(TGN-1,Math.floor((x+HALF)/TGC)+1))+Math.max(0,Math.min(TGN-1,Math.floor((z+HALF)/TGC)+1))*TGN;
TRE.cell=new Int32Array(TRE.n).fill(-1);
function tgSet(i){const c=tgCell(TRE.x[i],TRE.z[i]);if(c===TRE.cell[i])return;if(TRE.cell[i]>=0){const l=TGR[TRE.cell[i]],q=l.indexOf(i);if(q>=0)l.splice(q,1)}TGR[c].push(i);TRE.cell[i]=c}
function tgNear(x,z,fn){const ci=Math.floor((x+HALF)/TGC)+1,cj=Math.floor((z+HALF)/TGC)+1;for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++){const i=ci+a,j=cj+b;if(i<0||j<0||i>=TGN||j>=TGN)continue;for(const t of TGR[j*TGN+i])if(fn(t)===false)return}}
const _tq=new THREE.Quaternion(),_tq2=new THREE.Quaternion(),_ta=new V3(),_tm=new THREE.Matrix4(),_ts=new V3(),_tp=new V3(),Z16=new THREE.Matrix4().makeScale(0,0,0);
function treeMat(i){if(TRE.st[i]===3){for(const m of[TRE.f,TRE.t,TRE.fo,TRE.to,TRE.ri])m.setMatrixAt(i,Z16)}
  else{_tq2.setFromAxisAngle(UP,TRE.r[i]);_ta.set(TRE.dz[i],0,-TRE.dx[i]);if(_ta.lengthSq()<1e-6)_ta.set(1,0,0);_ta.normalize();_tq.setFromAxisAngle(_ta,TRE.th[i]).multiply(_tq2);
    const s=TRE.s[i],lift=TRE.root[i]?0.55*s*Math.sin(TRE.th[i]):0;_ts.set(s,s*(0.9+0.3*Math.sin(TRE.r[i]*3)),s);_tp.set(TRE.x[i],TRE.y[i]-0.2+lift,TRE.z[i]);_tm.compose(_tp,_tq,_ts);for(const m of[TRE.f,TRE.t,TRE.fo,TRE.to])m.setMatrixAt(i,_tm);
    if(TRE.root[i]){_tq.setFromAxisAngle(_ta,TRE.th[i]-Math.PI/2).multiply(_tq2);_ts.setScalar(s*0.95);_tm.compose(_tp,_tq,_ts);TRE.ri.setMatrixAt(i,_tm)}else TRE.ri.setMatrixAt(i,Z16)}
  if(TRE.stump[i]){_tq.setFromAxisAngle(UP,TRE.r[i]);_ts.setScalar(TRE.s[i]);_tp.set(TRE.sx[i],TRE.sy[i]-0.05,TRE.sz[i]);_tm.compose(_tp,_tq,_ts);TRE.si.setMatrixAt(i,_tm)}else TRE.si.setMatrixAt(i,Z16)}
function treesUpd(){for(const m of[TRE.f,TRE.t,TRE.fo,TRE.to,TRE.ri,TRE.si])m.instanceMatrix.needsUpdate=true}
function placeTrees(){for(let i=0;i<TRE.n;i++){TRE.st[i]=0;TRE.th[i]=0;TRE.om[i]=0;TRE.dx[i]=1;TRE.dz[i]=0;TRE.root[i]=0;TRE.stump[i]=0;TRE.sp[i]=0;TRE.y[i]=T.sample(TRE.x[i],TRE.z[i]);tgSet(i);treeMat(i)}
  TRE.rb.length=0;TRE.logs.length=0;rbDraw();logDraw();treesUpd()}
function holeAt(x,z,dep,r){const i0=Math.round((x-r+HALF)/DX),i1=Math.round((x+r+HALF)/DX),j0=Math.round((z-r+HALF)/DX),j1=Math.round((z+r+HALF)/DX);let v=0;
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){if(i<1||j<1||i>=N-1||j>=N-1)continue;const k=j*N+i,d=Math.hypot(-HALF+i*DX-x,-HALF+j*DX-z);if(d>r)continue;const c=dep*(1-d/r)**0.7,nh=Math.max(T.b[k],T.h[k]-c);v+=(T.h[k]-nh)*DX*DX;T.h[k]=nh;T.c[k]=0;T.m[k]=0.2;T.touch(k)}
  for(let q=0;q<6;q++){const a=q*1.05;T.deposit(x+Math.cos(a)*(r+0.5),z+Math.sin(a)*(r+0.5),v*1.2/6,0.2)}}
// temas: dik ağaç düşer (gövde kökünden sökülür), kütük zorlanınca çıkar, yatan gövdeyi ve kök topunu makine iter
function treePoint(x,y,z,cx,cz,mvx,mvz,pull=0){tgNear(x,z,i=>{const dx=x-TRE.x[i],dz=z-TRE.z[i],s=TRE.s[i],yb=TRE.y[i];
  if(TRE.st[i]===0){if(Math.abs(dx)<1.2&&Math.abs(dz)<1.2&&Math.hypot(dx,dz)<0.32*s+0.2&&y>yb-0.3&&y<yb+6*s){let fx=TRE.x[i]-cx,fz=TRE.z[i]-cz;const m=Math.hypot(fx,fz)||1;TRE.dx[i]=fx/m;TRE.dz[i]=fz/m;TRE.st[i]=1;TRE.th[i]=0.03;TRE.om[i]=0.4;TRE.root[i]=1;SND.crack()}}
  else if(TRE.st[i]===2&&(mvx||mvz)&&y<yb+1.3&&TRE.pf[i]!==STEPN){const ux=TRE.dx[i],uz=TRE.dz[i],L=5.5*s,t=Math.max(-0.8,Math.min(L,dx*ux+dz*uz)),ex_=dx-ux*t,ez=dz-uz*t;
    if(Math.hypot(ex_,ez)<0.45*s+0.25){TRE.pf[i]=STEPN;TRE.x[i]+=mvx;TRE.z[i]+=mvz;TRE.y[i]=T.sample(TRE.x[i],TRE.z[i]);tgSet(i);treeMat(i);TRE.dirty=true}}
  if(TRE.stump[i]&&pull>0){const sx=x-TRE.sx[i],sz=z-TRE.sz[i];if(Math.hypot(sx,sz)<0.75*s+0.3&&y<TRE.sy[i]+0.7&&y>TRE.sy[i]-0.9){TRE.sp[i]+=pull;if(Math.random()<0.15){SND.crack();shk(MACH,(Math.random()-.5)*0.02,(Math.random()-.5)*0.02,0.01)}
    if(TRE.sp[i]>=1){TRE.stump[i]=0;const a=Math.atan2(TRE.sz[i]-cz,TRE.sx[i]-cx);rbAdd(TRE.sx[i]+Math.cos(a)*0.8,TRE.sz[i]+Math.sin(a)*0.8,s,TRE.r[i]);holeAt(TRE.sx[i],TRE.sz[i],0.55*s,1.1*s);dust(TRE.sx[i],TRE.sy[i]+0.5,TRE.sz[i],1);SND.thud();treeMat(i);TRE.dirty=true;ECO.stumps=(ECO.stumps||0)+1;toast('Kütük kökleriyle söküldü')}}}});
  for(const R of TRE.rb){if((mvx||mvz)&&R.pf!==STEPN&&Math.hypot(x-R.x,z-R.z)<1.1*R.s&&y<R.y+1.3){R.pf=STEPN;R.x+=mvx;R.z+=mvz;R.y=T.sample(R.x,R.z)+0.35*R.s;R.ry+=(Math.random()-.5)*0.1;TRE.rbD=true}}}
function rbAdd(x,z,s,r){if(TRE.rb.length>=300)TRE.rb.shift();TRE.rb.push({x,z,s,y:T.sample(x,z)+0.35*s,ry:r,pf:-1});TRE.rbD=true}
function rbDraw(){let n=0;for(const R of TRE.rb){_tq.setFromEuler(new THREE.Euler(Math.PI/2*0.85,R.ry,0));_ts.setScalar(R.s*0.9);_tp.set(R.x,R.y,R.z);_tm.compose(_tp,_tq,_ts);TRE.rbi.setMatrixAt(n++,_tm)}TRE.rbi.count=n;TRE.rbi.instanceMatrix.needsUpdate=true;TRE.rbD=false}
function logDraw(){let n=0;for(const l of TRE.logs){if(n>=900)break;_tq.setFromAxisAngle(UP,l.a);_ts.set(l.s,1,1);_tp.set(l.x,l.y,l.z);_tm.compose(_tp,_tq,_ts);TRE.li.setMatrixAt(n++,_tm)}TRE.li.count=n;TRE.li.instanceMatrix.needsUpdate=true}
function treeStep(dt){let ch=TRE.dirty;TRE.dirty=false;for(let i=0;i<TRE.n;i++){if(TRE.st[i]!==1)continue;ch=true;
  TRE.om[i]+=(3*9.81/(2*6*TRE.s[i]))*Math.sin(TRE.th[i])*dt;TRE.th[i]+=TRE.om[i]*dt;
  if(TRE.th[i]>=1.48){TRE.th[i]=1.48;TRE.st[i]=2;const L=4.5*TRE.s[i];SND.thud();for(let q=0;q<4;q++)dust(TRE.x[i]+TRE.dx[i]*L*(0.4+q*0.2),TRE.y[i]+0.3,TRE.z[i]+TRE.dz[i]*L*(0.4+q*0.2),0.9);
    if(TRE.root[i])holeAt(TRE.x[i]-TRE.dx[i]*0.3,TRE.z[i]-TRE.dz[i]*0.3,0.5*TRE.s[i],1.1*TRE.s[i]);if(TRE.cut&&TRE.cut===i+1){TRE.cut=0;HVQ.fell=i}}treeMat(i)}
  if(ch)treesUpd();if(TRE.rbD)rbDraw()}

/* ---------- Makine temasları: gövde noktaları binaya/ağaca, ataşmanlar (kova, bıçak) hasar verir ---------- */
const BODY={ex:[[2.3,0.5,-1.6],[2.3,0.5,0],[2.3,0.5,1.6],[-2.3,0.5,-1.6],[-2.3,0.5,0],[-2.3,0.5,1.6],[0,0.5,-1.65],[0,0.5,1.65],[2.35,1.0,-0.8],[2.35,1.0,0.8],[-2.35,1.0,0],[0,2.4,0],[1,2.9,-0.8],[-1.5,2.2,0.8]],
  dz:[[4.05,0.2,-2.1],[4.05,0.2,-1],[4.05,0.2,0],[4.05,0.2,1],[4.05,0.2,2.1],[3.9,1.1,-2],[3.9,1.1,0],[3.9,1.1,2],[3.75,1.8,-1.5],[3.75,1.8,1.5],[2.4,2.5,-0.6],[2.4,2.5,0.6],[-1.0,3.4,0],[-1.6,3.7,0.8],[-0.2,3.7,-0.8],[0,0.8,-1.5],[0,0.8,1.5],[-2.6,0.8,-1.4],[-2.6,0.8,1.4],[-3.4,0.6,0]],
  gd:[[4.95,0.9,-0.7],[4.95,0.9,0.7],[4.3,0.7,-1.3],[4.3,0.7,1.3],[2.2,1.5,0],[0,1.0,-1.3],[0,1.0,1.3],[-2.6,0.8,-1.32],[-2.6,0.8,1.32],[-5.0,0.9,-0.8],[-5.0,0.9,0.8],[-1.5,2.8,0]],
  sh:[[4.9,1.2,-3.8],[4.9,1.2,0],[4.9,1.2,3.8],[-4.9,1.2,-3.8],[-4.9,1.2,0],[-4.9,1.2,3.8],[0,1.2,-3.9],[0,1.2,3.9],[2.5,1.2,-3.9],[-2.5,1.2,3.9]]};
const MASSF={ex:2.0,dz:4.9,gd:1.7,sh:54,tr:2.2,mt:16};
function bodyLocal(id){if(BODY[id])return BODY[id];if(VEH[id])return VEH[id].body;const c=TRUCKS.find(t=>t.id===id);if(!c)return[];const f=c.cfg,x1=f.blkO+f.blkL,x0=f.blkO-f.blkL,w=f.blkW,h=f.big?1.6:0.9;
  return[[x1,h,-w],[x1,h,0],[x1,h,w],[x1,h*2,0],[x1,h*2.8,-w*0.6],[x1,h*2.8,w*0.6],[0,h*3,0],[x0,h,-w],[x0,h,w],[0,h,-w],[0,h,w],[x1*0.5,h,-w],[x1*0.5,h,w]]}
const MGRP=()=>({ex:chassis,dz:dzG,gd:gdG,sh:shG,tr:TRUCKS[0].truck,mt:TRUCKS[1].truck,dr:VEH.dr.g,ch:VEH.ch.g,pv:VEH.pv.g,rl:VEH.rl.g,pk:VEH.pk.g,hv:VEH.hv.g});
const _vq=new V3();
// gövde temas kontrolü; true dönerse hareket engellenir (sağlam blok önünde)
function bldMach(id,dx,dz,dt,thr=1){const g=MGRP()[id];if(!g)return false;let blocked=false;const mf=MASSF[id]||(VEH[id]?VEH[id].M/10000:2),mx=g.position.x,mz=g.position.z;const near=BLD.some(b=>bNear(b,mx+dx,mz+dz,9));
  const moving=Math.abs(dx)+Math.abs(dz)>1e-6;
  for(const p of bodyLocal(id)){_vq.set(p[0],p[1],p[2]);g.localToWorld(_vq);_vq.x+=dx;_vq.z+=dz;
    if(near&&moving){for(const b of BLD){if(!bNear(b,_vq.x,_vq.z,0.3))continue;const q=bLocal(b,_vq.x,_vq.y,_vq.z);if(q>=0&&b.alive[q]){blocked=true;bldPoint(_vq.x,_vq.y,_vq.z,mf*dt*(0.6+Math.abs(thr)),dx/dt*0.5,dz/dt*0.5)}}}
    if(moving)treePoint(_vq.x,_vq.y,_vq.z,mx,mz,dx,dz,(id==='dz'?1.3:id==='ex'?0.35:id==='gd'?0.5:0.15)*dt*(0.6+Math.abs(thr)))}
  return blocked}
// ataşmanlar: yalnızca hasar (kova/bıçak bloğu kırarak içinden geçer)
function toolContacts(dt){
  if(ACT.ex&&ex.tool==='bucket'){const sv=Math.abs(ex.v.boom)+Math.abs(ex.v.arm)+Math.abs(ex.v.bucket)+Math.abs(ex.v.swing);
    if(sv>0.04){const d=3.2*dt*Math.min(1.5,sv*2),near=BLD.some(b=>bNear(b,ex.x,ex.z,12));
      for(const t of TEETH){_vq.copy(t.l).applyMatrix4(bkG.matrixWorld);if(near)bldPoint(_vq.x,_vq.y,_vq.z,d,0,0);treePoint(_vq.x,_vq.y,_vq.z,ex.x,ex.z,0,0,0.12*dt*Math.min(1.5,sv*2))}
      for(const p of PLOW){_vq.copy(p.l).applyMatrix4(p.f.matrixWorld);if(near)bldPoint(_vq.x,_vq.y,_vq.z,d*0.6,0,0);treePoint(_vq.x,_vq.y,_vq.z,ex.x,ex.z,0,0)}}}
  if(ACT.gd&&Math.abs(GD.v)>0.05){for(let q=0;q<GDE.length;q+=2){_vq.copy(GDE[q]).applyMatrix4(gdB.matrixWorld);bldPoint(_vq.x,_vq.y+0.3,_vq.z,1.7*dt,0,0);treePoint(_vq.x,_vq.y+0.3,_vq.z,GD.x,GD.z,0,0,0.3*dt)}}
  if(ACT.sh){const sv=Math.abs(SH.v.boom)+Math.abs(SH.v.stick)+Math.abs(SH.v.bk)+Math.abs(SH.v.swing);if(sv>0.03)for(let q=0;q<SHCUT.length;q+=3){_vq.copy(SHCUT[q].l).applyMatrix4(shBk.matrixWorld);bldPoint(_vq.x,_vq.y,_vq.z,30*dt,0,0);treePoint(_vq.x,_vq.y,_vq.z,SH.x,SH.z,0,0)}}}

/* ---------- Patlatma durumu (delikler: sondaj modülünde) ---------- */
const BL={t:0,list:null};let CAMSHK=0;

/* ---------- Kantar ve sefer sayacı ---------- */
const KN={L:16,W:8,yaw:Math.atan2(5,-24),last:-1,on:{},g:new THREE.Group()};scene.add(KN.g);
{const g=KN.g;const deck=box(KN.L,0.14,KN.W,STEEL,g,0,0.0,0);deck.receiveShadow=true;
  for(let i=0;i<8;i++)box(0.05,0.02,KN.W-0.2,DARK,g,-KN.L/2+1+i*2,0.08,0).noOutline=true;
  for(const s of[-1,1]){for(let i=0;i<8;i++)box(2,0.25,0.25,i%2?DARK:GDY,g,-KN.L/2+1+i*2,0.15,s*(KN.W/2+0.15))}
  const post=box(0.15,3.2,0.15,DARK,g,0,1.6,KN.W/2+1.6),cv_=document.createElement('canvas');cv_.width=256;cv_.height=128;KN.cv=cv_;KN.tex=new THREE.CanvasTexture(cv_);KN.tex.encoding=THREE.sRGBEncoding;
  const board=new THREE.Mesh(new THREE.PlaneGeometry(2.6,1.3),new THREE.MeshBasicMaterial({map:KN.tex}));board.position.set(0,3.4,KN.W/2+1.66);g.add(board);
  const bk=box(2.7,1.4,0.08,DARK,g,0,3.4,KN.W/2+1.58);const b2=board.clone();b2.rotation.y=Math.PI;b2.position.z=KN.W/2+1.5;g.add(b2);outline(g)}
function knText(t){const c=KN.cv.getContext('2d');c.fillStyle='#111';c.fillRect(0,0,256,128);c.fillStyle='#f2b31a';c.font='600 26px Barlow,sans-serif';c.textAlign='center';c.fillText('KANTAR',128,34);
  c.fillStyle='#ff5030';c.font='700 54px "Barlow Condensed",monospace';c.fillText(t,128,100);KN.tex.needsUpdate=true}
function knPlace(){const c=Math.cos(KN.yaw),s=Math.sin(KN.yaw),h0=T.sample(KNP.x-c*7.5,KNP.z+s*7.5),h1=T.sample(KNP.x+c*7.5,KNP.z-s*7.5);
  KN.g.position.set(KNP.x,(h0+h1)/2-0.04,KNP.z);KN.g.rotation.set(0,KN.yaw,0);KN.g.rotateZ(Math.atan2(h1-h0,15));knText('---.- t')}
function knStep(){for(const c of TACT){const t=c.TRK,dx=t.x-KNP.x,dz=t.z-KNP.z,co=Math.cos(KN.yaw),s=Math.sin(KN.yaw),lx=dx*co-dz*s,lz=dx*s+dz*co,on=Math.abs(lx)<KN.L/2-1&&Math.abs(lz)<KN.W/2;
    if(on&&Math.abs(t.v)<0.35){useTruck(c);const vol=Bed.volume(),gross=(c.cfg.m0+vol*1800)/1000,net=vol*1.8;if(Math.abs(gross-KN.last)>0.05){KN.last=gross;knText(gross.toFixed(1)+' t')}
      if(!KN.on[c.id]){KN.on[c.id]=1;toast('Kantar: brüt '+gross.toFixed(1)+' t · yük '+net.toFixed(1)+' t')}}
    else if(!on)KN.on[c.id]=0;
    if(t.tip>c.cfg.tip0&&inDump(t.x,t.z))c._dmp=1;if(c._dmp&&t.tip<0.02){c._dmp=0;TRIPS++}}}

/* ---------- Mini harita ---------- */
const MM={cv:$('mmap'),bg:document.createElement('canvas'),t:0};MM.bg.width=MM.bg.height=144;
function mmBg(){const ctx=MM.bg.getContext('2d'),img=ctx.createImageData(144,144),col=tMesh.geometry.attributes.color.array,nr=tMesh.geometry.attributes.normal.array;
  for(let y=0;y<144;y++)for(let x=0;x<144;x++){const k=Math.min(N-1,y*4)*N+Math.min(N-1,x*4),o=(y*144+x)*4,sh=Math.max(0.55,Math.min(1.25,0.95+(-nr[k*3]*0.6-nr[k*3+2]*0.6)));
    for(let q=0;q<3;q++)img.data[o+q]=Math.min(255,Math.pow(col[k*3+q],1/2.2)*215*sh);img.data[o+3]=255}
  ctx.putImageData(img,0,0)}
function mmDraw(){const c=MM.cv;if(!c||!started)return;const ctx=c.getContext('2d'),W=c.width,S=W/SIZE,P=(x,z)=>[(x+HALF)*S,(HALF-z)*S],RR=(x0,z0,x1,z1)=>{const[a,b]=P(x0,z1);ctx.strokeRect(a,b,(x1-x0)*S,(z1-z0)*S)};
  ctx.save();ctx.translate(0,W);ctx.scale(1,-1);ctx.drawImage(MM.bg,0,0,W,W);ctx.restore();
  ctx.lineWidth=1.5;ctx.strokeStyle='#ff9a1a';RR(DZONE.x-DZONE.w/2,DZONE.z-DZONE.d/2,DZONE.x+DZONE.w/2,DZONE.z+DZONE.d/2);
  {const A=plantArea();ctx.strokeStyle='#c9a227';RR(A.x0,A.z0,A.x1,A.z1);ctx.strokeStyle=PL.built.pad?'#111':'#8a8a8a';RR(A.px0,A.pz0,A.px1,A.pz1)}
  for(const h of HOLES){const[a,b]=P(h.x,h.z);ctx.fillStyle=h.t==='ex'?(h.res?GRC(h.max):'#e8e6e0'):h.charged?'#d8202a':'#ff8a1a';ctx.fillRect(a-1.5,b-1.5,3,3)}
  if(PL.slot>=0&&PL.built.sluice){const s_=SLOTS[PL.slot],[a,b]=P(s_.x,s_.z);ctx.fillStyle='#c9a227';ctx.fillRect(a-3,b-3,6,6)}
  {ctx.fillStyle='#58a6d6';const[a,b]=P(KNP.x,KNP.z);ctx.fillRect(a-3,b-2,6,4);const[h1,h2]=P(25,-91);ctx.fillStyle='#c9a227';ctx.fillRect(h1-3,h2-3,6,6)}
  ctx.fillStyle='#55504a';for(const b of BLD){let al=0;for(let q=0;q<b.alive.length;q+=7)al+=b.alive[q];if(!al)continue;const[a,c_]=P(b.x,b.z);ctx.save();ctx.translate(a,c_);ctx.rotate(b.yaw);ctx.fillRect(-b.nx*VS*S/2,-b.nz*VS*S/2,b.nx*VS*S,b.nz*VS*S);ctx.restore()}
  for(const k of MORD){if(!ACT[k])continue;const o=MOBJ()[k],[a,b]=P(o.x,o.z),cur=k===MACH,r=cur?5:3.5;ctx.save();ctx.translate(a,b);ctx.rotate(o.yaw);ctx.beginPath();ctx.moveTo(r*1.4,0);ctx.lineTo(-r,r*0.8);ctx.lineTo(-r,-r*0.8);ctx.closePath();
    ctx.fillStyle=cur?'#ffd21a':'#f3f1ec';ctx.fill();ctx.lineWidth=1;ctx.strokeStyle='#111';ctx.stroke();ctx.restore()}
  {const[a,b]=P(camera.position.x,camera.position.z);ctx.fillStyle='rgba(255,255,255,.7)';ctx.beginPath();ctx.arc(a,b,2,0,7);ctx.fill()}
  ctx.fillStyle='#fff';ctx.font='600 10px Barlow,sans-serif';ctx.fillText('K',W/2-3,11)}

/* ---------- Ek sesler: siren, patlama, yıkıntı, ağaç ---------- */
const SND={nb:null,t:{}};
function sndOK(){return AU.ctx&&AU.on&&AU.master}
function sndNoise(){if(!SND.nb){const C=AU.ctx,b=C.createBuffer(1,C.sampleRate*4,C.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<d.length;i++){const w=Math.random()*2-1;l=l*0.97+w*0.03;d[i]=w*0.6+l*3}SND.nb=b}return SND.nb}
function sndRate(k,ms){const n=performance.now();if(n-(SND.t[k]||0)<ms)return false;SND.t[k]=n;return true}
function nburst(t,dur,gain,type,f0,f1,q=0.7){const C=AU.ctx,s=C.createBufferSource();s.buffer=sndNoise();const f=C.createBiquadFilter();f.type=type;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+dur);f.Q.value=q;
  const g=C.createGain();g.gain.setValueAtTime(gain,t);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);s.connect(f).connect(g).connect(AU.master);s.start(t,Math.random()*2);s.stop(t+dur+0.05)}
function osc(t,dur,gain,f0,f1,type='sine'){const C=AU.ctx,o=C.createOscillator(),g=C.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(gain,t);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);o.connect(g).connect(AU.master);o.start(t);o.stop(t+dur+0.05)}
SND.siren=d=>{if(!sndOK())return;const C=AU.ctx,t=C.currentTime,o=C.createOscillator(),g=C.createGain(),l=C.createOscillator(),lg=C.createGain();o.type='sawtooth';o.frequency.value=780;l.frequency.value=0.7;lg.gain.value=260;l.connect(lg).connect(o.frequency);
  const f=C.createBiquadFilter();f.type='bandpass';f.frequency.value=900;f.Q.value=0.8;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(0.09,t+0.3);g.gain.setValueAtTime(0.09,t+d-0.3);g.gain.linearRampToValueAtTime(0,t+d);
  o.connect(f).connect(g).connect(AU.master);o.start(t);l.start(t);o.stop(t+d+0.1);l.stop(t+d+0.1)};
SND.blast=()=>{if(!sndOK())return;const t=AU.ctx.currentTime;osc(t,1.8,1.0,68,22);osc(t+0.02,0.6,0.5,140,40);nburst(t,0.25,1.2,'highpass',2500,900);nburst(t,3.8,1.0,'lowpass',2600,90);
  for(let i=0;i<14;i++)nburst(t+0.4+Math.random()*2.2,0.12,0.12+Math.random()*0.15,'bandpass',1200+Math.random()*1500,600,1.5)};
SND.crumble=a=>{if(!sndOK()||!sndRate('cr',70))return;const t=AU.ctx.currentTime;nburst(t,0.35,0.25*a,'bandpass',600,180,0.9);nburst(t,0.08,0.18*a,'bandpass',2400,1500,1.2)};
SND.collapse=a=>{if(!sndOK())return;const t=AU.ctx.currentTime;osc(t,1.2,0.5*a,55,25);nburst(t,2.4,0.7*a,'lowpass',1400,120);for(let i=0;i<10;i++)nburst(t+Math.random()*1.6,0.15,0.15*a,'bandpass',900+Math.random()*900,400,1.3)};
SND.crack=()=>{if(!sndOK()||!sndRate('ck',120))return;const t=AU.ctx.currentTime;nburst(t,0.12,0.35,'bandpass',1800,900,1.5);nburst(t+0.05,0.5,0.15,'bandpass',500,250,1)};
SND.thud=()=>{if(!sndOK()||!sndRate('th',150))return;const t=AU.ctx.currentTime;osc(t,0.5,0.5,75,30);nburst(t,0.6,0.35,'lowpass',900,120)};

/* ---------- Bağlantı ---------- */
function v15Excl(x,z){return [-62,-22,18,52].some(sx=>Math.hypot(x-sx,z-(RZ+Math.sin(sx*0.07)*1.5-9))<9)||(x>8&&z<-68)||VORD.some(k=>Math.hypot(x-DEFP0[k][0],z-DEFP0[k][1])<6)||bSites().some(b=>Math.hypot(x-b.x,z-b.z)<Math.max(b.nx,b.nz)*VS*0.75+3)||Math.hypot(x-GD.x,z-GD.z)<7||(Math.abs(x-KNP.x)<10&&Math.abs(z-KNP.z)<7)}
function v15Init(){buildBld();placeTrees();knPlace();BL.t=0;FB.a.fill(0);FB.n=0;fbIM.instanceMatrix.array.fill(0);fbIM.instanceMatrix.needsUpdate=true;TRIPS=0;MM.t=0}
function v15Step(dt){STEPN++;toolContacts(dt);v16Step(dt)}
function v15Frame(dt){fbStep(dt);treeStep(dt);if(frameN%30===7)for(const b of BLD)if(b.dirty||frameN%120===7)bSupport(b);knStep();
  if(BL.t>0){BL.t-=dt;if(BL.t<=0){BL.t=0;const L=(BL.list||[]).filter(h=>HOLES.includes(h));if(L.length)blastHoles(L)}}
  if(CAMSHK>0){const a=CAMSHK*0.5;camera.position.x+=(Math.random()-.5)*a;camera.position.y+=(Math.random()-.5)*a;camera.position.z+=(Math.random()-.5)*a;CAMSHK=Math.max(0,CAMSHK-dt*0.9)}
  v16Frame(dt);MM.t-=dt;if(MM.t<=0){MM.t=2;mmBg()}if(frameN%3===0)mmDraw()}
