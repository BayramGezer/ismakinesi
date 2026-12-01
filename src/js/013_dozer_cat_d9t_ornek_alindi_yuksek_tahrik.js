/* ---------- Dozer (CAT D9T örnek alındı: yüksek tahrikli palet, SU bıçak, tek dişli ripper) ---------- */
// Ölçüler yaklaşık D9T: çalışma ağırlığı ~49 t, net güç ~306 kW, palet açıklığı 2.25 m, pabuç 610 mm, bıçak 4.31 x 1.93 m
const DZ={eng:0,crank:0,auto:true,hY:null,hP:[0,0],hD:[1,0],hG:0,x:-8,z:6.5,yaw:-0.25,v:0,w:0,bl:0.35,tilt:0,rp:0,rpm:600,pow:0,slip:0,vpile:0,fpush:0,lastIn:-1e9,idle:true,moving:false,trk:{l:0,r:0},ts:{l:0,r:0},
  M:49000,P:306e3,u:{thr:0,st:0,bl:0,tl:0,rp:0},rock:0,cut:0};
const DZ_BODY=[-2.7,2.55,0.05,3.6,-1.45,1.45];
const dzG=new THREE.Group();dzG.rotation.order='YZX';scene.add(dzG);
const DY=M('#f5b800'),DYD=M('#d99a00');
// palet yolu: ön avara, arka avara ve yükseltilmiş zincir dişlisi etrafında dış bükey zarf
const DZW=[[1.95,0.46,0.46],[-1.85,0.46,0.46],[-1.15,1.62,0.6]];
const DZPATH=(()=>{const pts=[];for(const[cx,cy,r]of DZW)for(let a=0;a<360;a+=4){const t=a*Math.PI/180;pts.push([cx+Math.cos(t)*(r+0.06),cy+Math.sin(t)*(r+0.06)])}
  pts.sort((p,q)=>p[0]-q[0]||p[1]-q[1]);const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]);const lo=[],up=[];
  for(const p of pts){while(lo.length>=2&&cr(lo[lo.length-2],lo[lo.length-1],p)<=0)lo.pop();lo.push(p)}
  for(let i=pts.length-1;i>=0;i--){const p=pts[i];while(up.length>=2&&cr(up[up.length-2],up[up.length-1],p)<=0)up.pop();up.push(p)}
  const h=lo.slice(0,-1).concat(up.slice(0,-1)),L=[0];for(let i=1;i<=h.length;i++){const a=h[i-1],b=h[i%h.length];L.push(L[i-1]+Math.hypot(b[0]-a[0],b[1]-a[1]))}return{h,L,P:L[L.length-1]}})();
function dzTrackPos(s){const{h,L,P}=DZPATH;s=((s%P)+P)%P;let i=1;while(L[i]<s)i++;const a=h[i-1],b=h[i%h.length],t=(s-L[i-1])/(L[i]-L[i-1]);return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,Math.atan2(b[1]-a[1],b[0]-a[0])]}
const DZNS=Math.round(DZPATH.P/0.24),dzShoeG=(()=>{const g=new THREE.BoxGeometry(0.22,0.08,0.62);const gr=new THREE.BoxGeometry(0.04,0.07,0.62);gr.translate(0,-0.07,0);
  const pos=[...g.attributes.position.array,...gr.attributes.position.array],nrm=[...g.attributes.normal.array,...gr.attributes.normal.array],off=g.attributes.position.count;
  const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));G.setAttribute('normal',new THREE.Float32BufferAttribute(nrm,3));G.setIndex([...g.index.array,...[...gr.index.array].map(i=>i+off)]);return G})();
const dzTracks={};
for(const[s,side]of[[-1,'l'],[1,'r']]){const z=s*1.125;
  box(3.6,0.42,0.42,DARK,dzG,0.05,0.5,z);
  cyl(0.44,0.5,STEEL,dzG,DZW[0][0],DZW[0][1],z,'z',20);cyl(0.44,0.5,STEEL,dzG,DZW[1][0],DZW[1][1],z,'z',20);
  const sp=cyl(0.58,0.5,DARK,dzG,DZW[2][0],DZW[2][1],z,'z',14);cyl(0.3,0.56,DY,dzG,DZW[2][0],DZW[2][1],z,'z',12);
  for(let i=0;i<8;i++)cyl(0.17,0.5,WORN,dzG,-1.45+i*0.44,0.22,z,'z',10);
  box(0.9,0.3,0.36,DARK,dzG,-0.6,1.05,z);
  const im=new THREE.InstancedMesh(dzShoeG,WORN,DZNS);im.castShadow=im.receiveShadow=true;im.position.z=z;dzG.add(im);dzTracks[side]=im}
function dzDrawTracks(){for(const k of['l','r']){const im=dzTracks[k];for(let i=0;i<DZNS;i++){const[x,y,a]=dzTrackPos(DZ.ts[k]+i*DZPATH.P/DZNS);
  shoeO.position.set(x,y,0);shoeO.rotation.set(0,0,a+Math.PI);shoeO.updateMatrix();im.setMatrixAt(i,shoeO.matrix)}im.instanceMatrix.needsUpdate=true}}
// gövde
box(4.3,0.7,1.55,DARK,dzG,0.2,0.95,0);
rbox(2.75,1.25,1.48,0.14,DY,dzG,1.0,1.95,0);
rbox(2.6,0.14,1.3,0.05,DY,dzG,1.0,2.6,0);for(const s of[-1,1]){for(const x of[0.1,1.0,1.9])cyl(0.025,0.45,DY,dzG,x,2.85,s*0.68,null,6);cyl(0.025,1.9,DY,dzG,1.0,3.08,s*0.68,'x',6)}
{const LT=M('#fff6c9',0,0,{emissive:lin('#fff3b0'),emissiveIntensity:0.6});for(const s of[-1,1]){const l=box(0.08,0.14,0.22,LT,dzG,2.55,2.7,s*0.55);l.noOutline=true}}
for(let q=0;q<4;q++)box(0.03,1.2,0.03,DY,dzG,2.53,1.9,-0.6+q*0.4);
for(let i=0;i<6;i++){for(const s of[-1,1])box(0.9,0.05,0.02,DARK,dzG,0.9,1.6+i*0.13,s*0.735)}
box(0.16,1.35,1.55,DARK,dzG,2.43,1.9,0);for(let i=0;i<7;i++)box(0.05,0.05,1.5,DY,dzG,2.52,1.33+i*0.19,0);
cyl(0.11,0.7,DARK,dzG,1.85,3.0,0.35,null,12);cyl(0.17,0.35,DYD,dzG,1.2,2.85,-0.35,null,12);cyl(0.2,0.08,DARK,dzG,1.2,3.05,-0.35,null,12);
for(const s of[-1,1]){box(2.2,0.08,0.8,DY,dzG,-1.25,2.0,s*1.2);const f=box(1.4,0.08,0.75,DY,dzG,1.4,1.6,s*1.22);f.rotation.z=-0.28}
rbox(0.75,0.9,2.5,0.14,DY,dzG,-2.3,1.65,0);cyl(0.1,0.08,DARK,dzG,-2.3,2.12,0.8,null,10);for(let q=0;q<3;q++)box(0.3,0.04,0.25,STEEL,dzG,-0.9,0.9+q*0.32,-1.25);
// kabin (ROPS)
{const x0=-1.75,x1=-0.2,cx=(x0+x1)/2;rbox(1.85,0.14,2.15,0.05,DY,dzG,cx,3.84,0);box(0.7,0.25,0.7,DYD,dzG,cx-0.3,4.0,0);{const LT=M('#fff6c9',0,0,{emissive:lin('#fff3b0'),emissiveIntensity:0.6});for(const z of[-0.7,0.7]){box(0.08,0.12,0.2,LT,dzG,x1+0.1,3.78,z).noOutline=true;box(0.08,0.12,0.2,LT,dzG,x0-0.1,3.78,z).noOutline=true}}
  for(const x of[x0+0.05,x1-0.05])for(const z of[-0.92,0.92])box(0.09,1.75,0.09,DARK,dzG,x,2.92,z);
  box(1.55,0.25,1.9,DY,dzG,cx,2.16,0);
  box(0.03,1.4,1.75,GLASS,dzG,x1-0.03,3.0,0);box(0.03,1.4,1.75,GLASS,dzG,x0+0.03,3.0,0);box(1.45,1.4,0.03,GLASS,dzG,cx,3.0,-0.9);box(1.45,1.4,0.03,GLASS,dzG,cx,3.0,0.9);
  box(0.5,0.55,0.5,DARK,dzG,cx-0.2,2.55,0)}
// bıçak (SU tipi, kavisli)
const bladeG=new THREE.Group();dzG.add(bladeG);
{const prof=[[0.02,0],[-0.22,0.35],[-0.36,0.8],[-0.38,1.25],[-0.28,1.62],[-0.06,1.9],[0.1,1.96]];
  for(let i=0;i<prof.length-1;i++)seg(prof[i],prof[i+1],0.09,4.0,DY,bladeG);
  box(0.12,0.1,4.31,DARK,bladeG,0.02,0.04,0);
  for(const s of[-1,1]){const w=ext([[0.05,0],[-0.38,0.0],[-0.4,1.3],[-0.1,1.92],[0.25,1.92],[0.3,0.2]],0.08,DY,bladeG,0,0.01);w.position.z=s*2.12;w.rotation.y=s*0.35}
  box(0.3,1.3,3.6,DYD,bladeG,-0.52,0.95,0)}
// ripper
const ripG=new THREE.Group();dzG.add(ripG);
box(0.5,0.6,1.3,DARK,dzG,-2.75,1.0,0);
box(0.5,0.35,1.1,DY,ripG,-3.25,1.35,0);
const shank=box(0.16,1.75,0.14,DARK,ripG,-3.45,0.45,0);const rtip=box(0.22,0.18,0.15,STEEL,ripG,-3.38,-0.42,0);
// itme kolları, kaldırma/tilt silindirleri, ripper silindirleri
const dzArms=[makeLink(0.18,0.22),makeLink(0.18,0.22)],dzLift=[makeCyl(0.1,0.065),makeCyl(0.1,0.065)],dzTiltC=makeCyl(0.09,0.06),dzRipC=[makeCyl(0.09,0.06),makeCyl(0.09,0.06)];
for(const l of dzArms)l.b.material=DY;
outline(dzG);for(const c of[...dzLift,dzTiltC,...dzRipC])outline(c.g);for(const l of dzArms)outline(l.g);
const _p1=new V3(),_p2=new V3();
function dzPose(){const c=Math.cos(DZ.yaw),s=Math.sin(DZ.yaw);const H=(a,b)=>T.sample(DZ.x+c*a+s*b,DZ.z-s*a+c*b);
  const hf=(H(2.0,-1.1)+H(2.0,1.1))/2,hb=(H(-2.0,-1.1)+H(-2.0,1.1))/2,hl=(H(2.0,-1.1)+H(-2.0,-1.1))/2,hr=(H(2.0,1.1)+H(-2.0,1.1))/2;
  dzG.position.set(DZ.x,(hf+hb)/2+0.02,DZ.z);dzG.rotation.set(Math.atan2(hl-hr,2.25),DZ.yaw,Math.atan2(hf-hb,4.0));
  bladeG.position.set(3.62,DZ.bl,0);bladeG.rotation.x=Math.atan2(DZ.tilt,4.3);ripG.position.y=-DZ.rp;dzG.updateMatrixWorld(true)}
function dzDrawLinks(){for(let i=0;i<2;i++){const s=i?1:-1;
  _p1.set(0.35,0.55,s*1.6);dzG.localToWorld(_p1);_p2.set(3.15,DZ.bl+0.45,s*1.6);dzG.localToWorld(_p2);placeLink(dzArms[i],_p1,_p2);
  _p1.set(2.15,2.25,s*0.95);dzG.localToWorld(_p1);_p2.set(3.15,DZ.bl+1.55,s*0.95);dzG.localToWorld(_p2);placeCyl(dzLift[i],_p1,_p2,1.0);
  _p1.set(-2.4,2.05,s*0.45);dzG.localToWorld(_p1);_p2.set(-3.15,1.55-DZ.rp,s*0.45);dzG.localToWorld(_p2);placeCyl(dzRipC[i],_p1,_p2,0.6)}
  _p1.set(1.9,1.05,1.6);dzG.localToWorld(_p1);_p2.set(3.2,DZ.bl+1.25,1.45);dzG.localToWorld(_p2);placeCyl(dzTiltC,_p1,_p2,0.8)}
// bıçak ve ripper ile toprak etkileşimi, çekiş ve güç dengesi
let DZACC=0,DZMF=0,RIPACC=0;
function dzPen(){let m=1e9;for(let zs=-2.0;zs<=2.01;zs+=0.5){_p1.set(3.62,DZ.bl+DZ.tilt*(zs/4.3),zs);dzG.localToWorld(_p1);const k=T.near(_p1.x,_p1.z);if(k>=0&&itop(k)>-1e8)m=Math.min(m,_p1.y-itop(k))}return m}
function dzSoil(dt){DZKR=0;DZK=-1;const v=DZ.v;let cutVol=0,cutS=0,rockHit=0,mfs=0,dep=[];
  for(let zs=-2.1;zs<=2.11;zs+=0.28){const ye=DZ.bl+DZ.tilt*(zs/4.3);
    for(const xl of[3.42,3.62,3.82]){_p1.set(xl,ye,zs);dzG.localToWorld(_p1);const k=T.near(_p1.x,_p1.z);if(k<0)continue;
      const h=T.h[k];if(h<=_p1.y)continue;
      if((AS[k]||T.cc[k]>0)&&h-T.b[k]<0.08){if(h-_p1.y>0.03&&Math.abs(v)>0.15&&Math.random()<0.14)asBreak(k,_p1.x,_p1.z,0,0);continue}
      if(T.c[k]>0.5&&v<0.05)continue;
      if(_p1.y<T.b[k]-0.03)rockHit++;
      const tgt=Math.max(_p1.y,flK(k));if(h<=tgt)continue;const rem=h-tgt,mf=T.matF(k),sk=sigAt(k);let vol=rem*DX*DX*cutMul(k);
      T.h[k]=tgt;T.cp[k]*=rem>0.15?0.2:0.7;T.touch(k);cutVol+=rem*DX*DX;cutS+=rem*DX*DX*sk;mfs+=mf*vol;if(rem>DZKR){DZKR=rem;DZK=k}dep.push([zs,vol,mf])}}
  // kesilen toprak bıçağın önüne yığılır; bir kısmı topak olarak yuvarlanır
  for(const[zs,vol,mf]of dep){let vv=vol;if(DM.n<650&&Math.random()<0.12&&vv>0.004){DZACC+=vv*0.5;DZMF+=mf*vv*0.5;vv*=0.5}
    _p1.set(4.0+Math.random()*0.45,0,zs*1.02);dzG.localToWorld(_p1);T.deposit(_p1.x,_p1.z,vv,mf)}
  if(DM.n>900){if(DZACC>0){_p1.set(4.1,0,0);dzG.localToWorld(_p1);T.deposit(_p1.x,_p1.z,DZACC,DZMF/DZACC);DZACC=DZMF=0}}
  while(DZACC>0.004){const r=soilR(),vr=volR(r),m=DZMF/DZACC;if(vr>DZACC)break;_p1.set(3.95+Math.random()*0.2,DZ.bl+0.5+Math.random()*1.0,(Math.random()-.5)*4);dzG.localToWorld(_p1);
    const fx=Math.cos(DZ.yaw)*v,fz=-Math.sin(DZ.yaw)*v;addChunk(_p1.x,_p1.y,_p1.z,m,fx,0,fz,r,0);DZACC-=vr;DZMF-=m*vr}
  // bıçak önündeki yığın hacmi (itme direnci için)
  let vp=0;for(let zs=-2.0;zs<=2.01;zs+=0.4)for(let xl=3.9;xl<=5.0;xl+=0.3){const ye=DZ.bl+DZ.tilt*(zs/4.3);_p1.set(xl,ye,zs);dzG.localToWorld(_p1);const h=T.sample(_p1.x,_p1.z);if(h>_p1.y)vp+=(h-_p1.y)*0.4*0.3}
  if(rockHit&&!DZ.rock&&Math.abs(v)>0.2)shk('dz',-0.12*Math.min(1,Math.abs(v)/2),(Math.random()-.5)*0.05,0.04);DZ.vpile=vp;DZ.rock=rockHit;DZ.mudB=Math.min(1.2,DZ.mudB+cutVol*0.08);if(cutVol>0.001&&Math.random()<0.5){_p1.set(3.9,DZ.bl+0.4+Math.random()*1.2,(Math.random()-.5)*4);dzG.localToWorld(_p1);spray(_p1.x,_p1.y,_p1.z,2,mfs/Math.max(1e-6,cutVol*1.25),1.0,0.8,Math.cos(DZ.yaw)*DZ.v,-Math.sin(DZ.yaw)*DZ.v)}if(cutVol>0.002&&Math.random()<0.25){_p1.set(4.1,DZ.bl+0.6,(Math.random()-.5)*4.2);dzG.localToWorld(_p1);dust(_p1.x,_p1.y,_p1.z,1)}
  const A=Math.abs(v)>0.05?cutVol/(Math.abs(v)*dt):0;DZ.cut+= (dzCutF()-DZ.cut)*Math.min(1,dt*6);
  let fr=0;
  // ripper: zemini gevşetir, kayayı çatlatıp parçaları yüzeye çıkarır
  if(DZ.rp>0.05&&v>0.05){_p1.set(-3.4,-DZ.rp+0.02,0);dzG.localToWorld(_p1);const k=T.near(_p1.x,_p1.z);
    if(k>=0){const depth=Math.max(0,T.h[k]-_p1.y);fr+=depth*140e3;if((AS[k]||T.cc[k]>0)&&T.h[k]-T.b[k]<0.08&&depth>0.03&&Math.random()<0.5)asBreak(k,_p1.x,_p1.z,0,0);
      if(depth>0.05&&T.c[k]>0.5&&v>0.05){const mf=T.matF(k),dd=Math.min(depth,0.9);T.m[k]=mf;T.c[k]=0;LI[k]=T.h[k]-dd;LD[k]=1;T.h[k]+=dd*(swOf(mf)-1);T.cp[k]=0;T.touch(k)}
      if(_p1.y<T.b[k]){fr+=260e3;const d=Math.min(T.b[k]-_p1.y,0.08*v*dt*(T.cc[k]>0?0.5:1));T.b[k]-=d;concBreak(k);RIPACC+=d*DX*DX*1.5*6;
        while(RIPACC>0.01){const r=0.07+0.16*Math.pow(Math.random(),1.5),vr=volR(r);if(vr>RIPACC)break;RIPACC-=vr;_p2.set(-3.6-Math.random()*0.4,0.2,(Math.random()-.5)*0.6);dzG.localToWorld(_p2);
          addChunk(_p2.x,T.sample(_p2.x,_p2.z)+r+0.05,_p2.z,2,0,0.5,0,r,1)}}}}
  return fr}
function dzStep(u,dt){DZ.u=u;
  dzPose();
  const ripF=dzSoil(dt);
  const W=DZ.M*9.81,trac=0.9*W;
  const bladeF=DZ.vpile*1500*9.81*0.65+DZ.cut+(DZ.rock?380e3:0);
  const pitch=dzG.rotation.z,grade=W*Math.sin(pitch);
  const res=0.045*W+bladeF*(DZ.v>=0?1:0.2)+ripF*(DZ.v>0?1:0);
  DZ.fpush=bladeF;
  const rf=Math.max(0.3,DZ.rpm/1800),thr=u.thr,vabs=Math.abs(DZ.v);
  let a;
  if(Math.abs(thr)>0.03){const Fe=Math.min(trac,DZ.P*0.82*rf/Math.max(vabs,0.6))*Math.abs(thr),dir=Math.sign(thr);
    const net=Fe-res*(DZ.v*dir>=0?1:0.3)-grade*dir;a=dir*net/DZ.M;
    DZ.slip=Fe>=trac*0.98&&res>trac*0.9?1:Math.max(0,DZ.slip-dt*2);
    if(DZ.slip>0.5&&dir*DZ.v<0.15)a=Math.max(-2,Math.min(2,a));
    DZ.pow=Math.min(1,Fe*Math.max(vabs,0.6)/(DZ.P*0.82))}
  else{a=-Math.sign(DZ.v)*Math.min(2.2,vabs/dt);DZ.slip=Math.max(0,DZ.slip-dt*2);DZ.pow=0.05}
  DZ.v+=a*dt;const vmaxF=3.2*rf,vmaxR=-3.9*rf;DZ.v=Math.max(vmaxR,Math.min(vmaxF,DZ.v));
  if(Math.abs(thr)>0.03&&res>trac&&thr*DZ.v<=0.02)DZ.v*=0.9;
  // direksiyon: diferansiyel palet hızı
  DZ.w+=(u.st*0.5*(Math.abs(DZ.v)>0.2?1:0.85)-DZ.w)*Math.min(1,dt*3);
  const ny=DZ.yaw+DZ.w*dt,nx=DZ.x+Math.cos(ny)*DZ.v*dt,nz=DZ.z-Math.sin(ny)*DZ.v*dt;
  const okEx=Math.hypot(nx-ex.x,nz-ex.z)>5.6&&!shBlock(nx,nz,2.9)&&!gdBlock(nx,nz,2.6),okTr=!trkBlock(nx,nz,2.9)&&!bldMach('dz',nx-DZ.x,nz-DZ.z,dt,thr);
  if(okEx&&okTr&&Math.abs(nx)<HALF-2.5&&Math.abs(nz)<HALF-2.5){DZ.yaw=ny;DZ.x=nx;DZ.z=nz}else{if(Math.abs(DZ.v)>0.3){shk('dz',-0.09*Math.sign(DZ.v)*Math.min(1,Math.abs(DZ.v)/2),(Math.random()-.5)*0.04,0.03);sfx.hit(0.5,'truck')}DZ.v=0}
  const sl=DZ.slip>0.5&&Math.abs(thr)>0.03?Math.sign(thr)*1.6:0;
  DZ.trk.l=DZ.v-DZ.w*1.1+sl;DZ.trk.r=DZ.v+DZ.w*1.1+sl;DZ.ts.l+=DZ.trk.l*dt;DZ.ts.r+=DZ.trk.r*dt;
  DZ.moving=Math.abs(DZ.v)>0.05||Math.abs(DZ.w)>0.02;
  {const bl0=DZ.bl;DZ.bl=Math.max(-0.55,Math.min(1.45,DZ.bl+u.bl*0.42*dt*rf));if(DZ.bl<bl0&&DZ.v<0.05&&dzPen()<-0.06)DZ.bl=bl0}
  // otomatik bıçak (Cat AutoCarry / Slope Assist benzeri): kol bırakılınca, bıçak zemine değiyorsa kesme kotu sabit tutulur;
  // ön palet kesilen çukura girip burun eğilse de bıçak aşağı dalmaz
  if(DZ.auto&&started&&!(Math.abs(u.bl)<=0.05&&Math.abs(u.tl)<=0.05&&dzStake(dt,rf))){DZ.stk=false;const pY=dzG.position.y,pt=dzG.rotation.z,sp=Math.sin(pt),cp=Math.cos(pt),ey=pY+DZ.bl*cp+3.62*sp;
    _p1.set(3.62,DZ.bl,0);dzG.localToWorld(_p1);const gnd=T.sample(_p1.x,_p1.z);
    const g0=T.s0(_p1.x,_p1.z);
    if(Math.abs(u.bl)>0.05)DZ.hY=null;
    else if(DZ.hY===null){if(ey<gnd+0.08)DZ.hY=ey-g0}
    else if(gnd<g0+DZ.hY-1.0)DZ.hY=null;
    if(DZ.hY!==null&&Math.abs(u.bl)<=0.05){const ty=g0+DZ.hY;const want=(ty-pY-3.62*sp)/cp,mx=0.42*rf*dt;DZ.bl=Math.max(-0.55,Math.min(1.45,DZ.bl+Math.max(-mx,Math.min(mx,want-DZ.bl))));if(want>1.4||want<-0.5)DZ.hY=null}}DZ.tilt=Math.max(-0.45,Math.min(0.45,DZ.tilt+u.tl*0.22*dt*rf));DZ.rp=Math.max(0,Math.min(1.1,DZ.rp+u.rp*0.3*dt*rf));
  trackRuts(DZ.x,DZ.z,DZ.yaw,1.125,2.0,DZ.trk.l,DZ.trk.r,dt,0.61,DZ.M);if(onLoose(DZ.x,DZ.z))DZ.mudT=Math.min(1.2,DZ.mudT+Math.abs(DZ.v)*dt*0.02);
  const act=Object.values(u).some(q=>Math.abs(q)>0.05);if(act)DZ.lastIn=performance.now();DZ.idle=performance.now()-DZ.lastIn>4000;
  const tgt=DZ.eng!==2?(DZ.eng===1?190:0):DZ.idle?700:1800-260*DZ.pow*DZ.pow;const rate=tgt>DZ.rpm?600:420;DZ.rpm+=Math.max(-rate*dt,Math.min(rate*dt,tgt-DZ.rpm));if(DZ.eng===2&&DZ.rpm<550)DZ.rpm=550}

