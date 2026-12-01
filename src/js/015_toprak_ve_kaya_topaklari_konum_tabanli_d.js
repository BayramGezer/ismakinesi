/* ---------- Toprak ve kaya topakları: konum tabanlı DEM ---------- */
// Topak hacmi yarıçapın küpüyle orantılı (gevşek yerleşim ~%60). Toprak topakları birbirine yapışır (kohezyon),
// duran toprak topağı zemine/kasaya kaynaşır. Kayalar kaynaşmaz, durunca uyur (hesaptan çıkar), dokununca uyanır.
const DM={max:1600,n:0,bc:0};
for(const k of['x','y','z','px','py','pz','r','v','mf','rest','rx','rz','g0','hp'])DM[k]=new Float32Array(DM.max);
DM.a=new Uint8Array(DM.max);DM.inB=new Uint8Array(DM.max);DM.inT=new Uint8Array(DM.max);DM.t=new Uint8Array(DM.max);DM.sl=new Uint8Array(DM.max);DM.sh=new Float32Array(DM.max*3);
const PACK=0.6,volR=r=>4.18879*r*r*r/PACK,rVol=v=>Math.cbrt(v*PACK/4.18879);
const soilR=()=>0.045+0.17*Math.pow(Math.random(),1.9);
const chunkGeo=new THREE.DodecahedronGeometry(1,0),rockGeo=new THREE.IcosahedronGeometry(1,0),_pc=new THREE.Color();
const cMesh=new THREE.InstancedMesh(chunkGeo,TOON('#ffffff'),DM.max);cMesh.castShadow=true;cMesh.receiveShadow=true;cMesh.frustumCulled=false;scene.add(cMesh);
const rMesh=new THREE.InstancedMesh(rockGeo,TOON('#ffffff'),DM.max);rMesh.castShadow=true;rMesh.receiveShadow=true;rMesh.frustumCulled=false;scene.add(rMesh);
{const c=new THREE.Color(1,1,1);for(let i=0;i<DM.max;i++){cMesh.setColorAt(i,c);rMesh.setColorAt(i,c);DM.sh[i*3]=0.8+Math.random()*0.45;DM.sh[i*3+1]=0.55+Math.random()*0.35;DM.sh[i*3+2]=0.8+Math.random()*0.45}
  cMesh.instanceMatrix.array.fill(0);rMesh.instanceMatrix.array.fill(0)}
const hits={bed:0,ground:0,rock:0};let dmPtr=0;
const RK=[C3('#8f8b84'),C3('#a29d95'),C3('#77746e'),C3('#9a8f80')];
const CK=[C3('#c4c1b9'),C3('#b0ada5'),C3('#d0cdc6')];
const OK=[C3('#a8763e'),C3('#8e6638'),C3('#b8864a')];
function chunkColor(mf,t){if(mf>=4){const p=OK[(Math.random()*3)|0],s=0.85+Math.random()*0.3;return _pc.setRGB(p[0]*s,p[1]*s,p[2]*s)}if(t===1&&mf>=3){const p=CK[(Math.random()*3)|0],s=0.9+Math.random()*0.15;return _pc.setRGB(p[0]*s,p[1]*s,p[2]*s)}
  if(t===1){const p=RK[(Math.random()*4)|0],s=0.85+Math.random()*0.3;return _pc.setRGB(p[0]*s,p[1]*s,p[2]*s)}
  if(Math.abs(mf-2.2)<0.2){const s=0.75+Math.random()*0.4,p=RK[(Math.random()*4)|0];return _pc.setRGB(p[0]*s,p[1]*s,p[2]*s)}if(mf>0.12&&mf<0.5){const s=0.8+Math.random()*0.3,p=PAL.lClA;return _pc.setRGB(p[0]*s,p[1]*s,p[2]*s)}
  const q=mf+(Math.random()-.5)*0.5,p=q>1.4?RK[0]:q>0.5?CS:(Math.random()<0.15?CT:CD),s=0.75+Math.random()*0.4;return _pc.setRGB(p[0]*s,p[1]*s,p[2]*s)}
function addChunk(x,y,z,mf,vx,vy,vz,r,t=0){for(let n=0;n<DM.max;n++){const i=(dmPtr+n)%DM.max;if(DM.a[i])continue;
  r=r||soilR();DM.a[i]=1;DM.x[i]=x;DM.y[i]=y;DM.z[i]=z;const h=1/120;DM.px[i]=x-vx*h;DM.py[i]=y-vy*h;DM.pz[i]=z-vz*h;DM.r[i]=r;DM.v[i]=volR(r);
  if(DM.slab&&DM.slab[i]){DM.slab[i]=0;DM.sh[i*3]=0.8+Math.random()*0.45;DM.sh[i*3+1]=0.55+Math.random()*0.35;DM.sh[i*3+2]=0.8+Math.random()*0.45}
  DM.t[i]=t;DM.sl[i]=0;DM.hp[i]=Math.ceil(r*16);DM.mf[i]=t===1?Math.max(2,mf):mf;DM.rest[i]=0;DM.rx[i]=Math.random()*6;DM.rz[i]=Math.random()*6;DM.inB[i]=0;
  (t===1?rMesh:cMesh).setColorAt(i,chunkColor(mf,t));(t===1?rMesh:cMesh).instanceColor.needsUpdate=true;
  dmPtr=i+1;DM.n++;return i}return -1}
// kalıcı yüzey topakları (kaynaşan topakların yerinde kalan izi)
const MC={max:3200,ptr:0};for(const k of['y0','r'])MC[k]=new Float32Array(MC.max);MC.base=new Float32Array(MC.max*16);MC.a=new Uint8Array(MC.max);MC.bed=new Uint8Array(MC.max);
const mcMesh=new THREE.InstancedMesh(chunkGeo,TOON('#ffffff'),MC.max);mcMesh.castShadow=true;mcMesh.receiveShadow=true;mcMesh.frustumCulled=false;scene.add(mcMesh);
{const c=new THREE.Color(1,1,1);for(let i=0;i<MC.max;i++)mcMesh.setColorAt(i,c);mcMesh.instanceMatrix.array.fill(0)}
const _o=new THREE.Object3D(),_cc2=new THREE.Color();
function addBMC(i,lx,ly,lz){const j=BMC.ptr;BMC.ptr=(BMC.ptr+1)%BMC.max;BMC.a[j]=1;BMC.y0[j]=Bed.sample(lx,lz);BMC.r[j]=DM.r[i];
  _o.position.set(lx,ly,lz);_o.rotation.set(DM.rx[i],0,DM.rz[i]);const r=DM.r[i]*1.15;_o.scale.set(r*DM.sh[i*3],r*DM.sh[i*3+1],r*DM.sh[i*3+2]);_o.updateMatrix();
  BMC.base.set(_o.matrix.elements,j*16);(DM.t[i]===1?rMesh:cMesh).getColorAt(i,_cc2);bmcMesh.setColorAt(j,_cc2);bmcMesh.instanceColor.needsUpdate=true;BMCD=true}
function addMC(i,bed){const j=MC.ptr;MC.ptr=(MC.ptr+1)%MC.max;MC.a[j]=1;MC.bed[j]=bed?1:0;MC.y0[j]=DM.y[i];MC.r[j]=DM.r[i];
  _o.position.set(DM.x[i],DM.y[i],DM.z[i]);_o.rotation.set(DM.rx[i],0,DM.rz[i]);const r=DM.r[i]*1.15;_o.scale.set(r*DM.sh[i*3],r*DM.sh[i*3+1],r*DM.sh[i*3+2]);_o.updateMatrix();
  MC.base.set(_o.matrix.elements,j*16);(DM.t[i]===1?rMesh:cMesh).getColorAt(i,_cc2);mcMesh.setColorAt(j,_cc2);mcMesh.instanceColor.needsUpdate=true;MCD=true}
let MCD=false;
function updMC(){const a=mcMesh.instanceMatrix.array;
  for(let j=0;j<MC.max;j++){const o=j*16;if(!MC.a[j]){if(a[o+15]!==0)for(let q=0;q<16;q++)a[o+q]=0;continue}
    const x=MC.base[o+12],z=MC.base[o+14],h=MC.bed[j]?F+Bed.sample(x,z):T.sample(x,z),y0=MC.y0[j],r=MC.r[j];
    if(h<y0-r-0.12){MC.a[j]=0;for(let q=0;q<16;q++)a[o+q]=0;continue}
    if(h>y0+0.35){for(let q=0;q<16;q++)a[o+q]=0;continue}
    for(let q=0;q<16;q++)a[o+q]=MC.base[o+q];a[o+13]=h-r*0.25}
  mcMesh.instanceMatrix.needsUpdate=true;MCD=false}
const MSL=new THREE.Matrix4(),MSU=new THREE.Matrix4(),MSB=new THREE.Matrix4(),CT_=new Uint8Array(DM.max),HSZ=0.32,HM=8191,head=new Int32Array(HM+1),nxt=new Int32Array(DM.max);
const hk=(ix,iy,iz)=>(((ix*73856093)^(iy*19349663)^(iz*83492791))>>>0)&HM;
const MBD=new THREE.Matrix4(),MBDi=new THREE.Matrix4(),MBDd=new THREE.Matrix4(),MTi=new THREE.Matrix4();let mbdInit=false;
const MB=new THREE.Matrix4(),MBi=new THREE.Matrix4(),MD=new THREE.Matrix4(),MCi=new THREE.Matrix4(),MUi=new THREE.Matrix4(),MZi=new THREE.Matrix4();let mbInit=false;
let _ox=0,_oy=0,_oz=0;const tr=(e,x,y,z)=>{_ox=e[0]*x+e[4]*y+e[8]*z+e[12];_oy=e[1]*x+e[5]*y+e[9]*z+e[13];_oz=e[2]*x+e[6]*y+e[10]*z+e[14]};
function chY(x){const a=SHELL[0],b=SHELL[SHELL.length-1];return a[1]+(x-a[0])*(b[1]-a[1])/(b[0]-a[0])}
function inPoly(x,y){let c=false;for(let i=0,j=SHELL.length-1;i<SHELL.length;j=i++){const a=SHELL[i],b=SHELL[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c}
const SEGN=[];for(let i=0;i<SHELL.length-1;i++){const a=SHELL[i],b=SHELL[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1]);let nx=-(b[1]-a[1])/l,ny=(b[0]-a[0])/l;
  if(!inPoly((a[0]+b[0])/2+nx*0.02,(a[1]+b[1])/2+ny*0.02)){nx=-nx;ny=-ny}SEGN.push([nx,ny])}
function chordDist(x,y){const a=SHELL[0],b=SHELL[SHELL.length-1],ex_=b[0]-a[0],ey=b[1]-a[1];let t=((x-a[0])*ex_+(y-a[1])*ey)/(ex_*ex_+ey*ey);t=t<0?0:t>1?1:t;return Math.hypot(x-a[0]-ex_*t,y-a[1]-ey*t)}
function segDist(x,y){let best=1e9,bx=0,by=0,bi=0;for(let i=0;i<SHELL.length-1;i++){const a=SHELL[i],b=SHELL[i+1],ex_=b[0]-a[0],ey=b[1]-a[1];let t=((x-a[0])*ex_+(y-a[1])*ey)/(ex_*ex_+ey*ey);t=t<0?0:t>1?1:t;
  const cx=a[0]+ex_*t,cy=a[1]+ey*t,d=Math.hypot(x-cx,y-cy);if(d<best){best=d;bx=cx;by=cy;bi=i}}return[best,bx,by,bi]}
function boxPush(i,lx,ly,lz,b){const r=DM.r[i];const qx=Math.max(b[0],Math.min(b[1],lx)),qy=Math.max(b[2],Math.min(b[3],ly)),qz=Math.max(b[4],Math.min(b[5],lz));
  let dx=lx-qx,dy=ly-qy,dz=lz-qz,d=Math.hypot(dx,dy,dz);if(d>=r)return false;
  if(d>1e-6){const k=(r-d)/d;lx+=dx*k;ly+=dy*k;lz+=dz*k}
  else{const c=[[lx-b[0]+r,-1,0],[b[1]-lx+r,1,0],[ly-b[2]+r,-1,1],[b[3]-ly+r,1,1],[lz-b[4]+r,-1,2],[b[5]-lz+r,1,2]];c.sort((p,q)=>p[0]-q[0]);const[m,sg,ax_]=c[0];if(ax_===0)lx+=sg*m;else if(ax_===1)ly+=sg*m;else lz+=sg*m}
  _ox=lx;_oy=ly;_oz=lz;return true}
function fric(i,mu){DM.px[i]+=(DM.x[i]-DM.px[i])*mu;DM.pz[i]+=(DM.z[i]-DM.pz[i])*mu}
function killChunk(i){if(!DM.a[i])return;DM.a[i]=0;DM.n--;DM.inB[i]=0;DM.inT[i]=0;DM.sl[i]=0}
function wake(i){if(DM.sl[i]){DM.sl[i]=0;DM.rest[i]=0;DM.px[i]=DM.x[i];DM.py[i]=DM.y[i];DM.pz[i]=DM.z[i]}}

function mergeChunk(i){const x=DM.x[i],z=DM.z[i];if(DM.t[i]===0&&Math.random()<0.4)spray(x,DM.y[i],z,1,DM.mf[i],0.6,0.6);
  if(bedLocalAny(x,DM.y[i],z)){Bed.deposit(_bx,_bz,DM.v[i],DM.mf[i]);addBMC(i,_bx,_by,_bz)}else{T.deposit(x,z,DM.v[i],DM.mf[i]);addMC(i,false)}
  killChunk(i)}
// bir kayayı hacmi korunarak parçalara böl
function splitRock(i){const V=DM.v[i],x=DM.x[i],y=DM.y[i],z=DM.z[i],r0=DM.r[i];killChunk(i);
  if(r0<0.11){dust(x,y,z,0.6);return}
  const n=3+((Math.random()*4)|0),w=[];let s=0;for(let k=0;k<n;k++){const q=0.3+Math.random();w.push(q);s+=q}
  for(let k=0;k<n;k++){const r=Math.max(0.05,rVol(V*w[k]/s)*0.95),a=Math.random()*6.28,e=(Math.random()-0.3)*1.2;
    addChunk(x+Math.cos(a)*r0*0.5,y+e*r0*0.3+0.05,z+Math.sin(a)*r0*0.5,2,Math.cos(a)*0.9,1+Math.random(),Math.sin(a)*0.9,r,1)}
  dust(x,y,z,1);hits.rock++}
function dem(dt){
  const bucketOn=ex.tool==='bucket';
  MB.copy(bkG.matrixWorld);if(!mbInit){MBi.copy(MB).invert();mbInit=true}
  const De=MD.copy(MBi).premultiply(MB).elements;MBi.copy(MB).invert();
  MCi.copy(chassis.matrixWorld).invert();MUi.copy(upper.matrixWorld).invert();MZi.copy(dzG.matrixWorld).invert();
  for(const c of TACT){if(!c.mm)c.mm={BD:new THREE.Matrix4(),BDi:new THREE.Matrix4(),BDd:new THREE.Matrix4(),Ti:new THREE.Matrix4(),init:false};const q=c.mm;
    q.BD.copy(c.bedG.matrixWorld);if(!q.init){q.BDi.copy(q.BD).invert();q.init=true}q.BDd.copy(q.BDi).premultiply(q.BD);q.BDi.copy(q.BD).invert();q.Ti.copy(c.truck.matrixWorld).invert();
    useTruck(c);c.e={BDd:q.BDd.elements,BDi:q.BDi.elements,BDe:q.BD.elements,Ti:q.Ti.elements,TWm:c.truck.matrixWorld.elements,BB:bboxes()}}
  const Be=MB.elements,Ie=MBi.elements,Ce=MCi.elements,Ue=MUi.elements,Ze=MZi.elements,ZW=dzG.matrixWorld.elements,g=9.81*dt*dt;
  if(ACT.sh){MSL.copy(shLow.matrixWorld).invert();MSU.copy(shUp.matrixWorld).invert();MSB.copy(shBk.matrixWorld).invert()}const SLe=MSL.elements,SUe=MSU.elements,SBe=MSB.elements;
  tr(Be,0.6,0.65,0);const bcx=_ox,bcy=_oy,bcz=_oz;tr(De,bcx,bcy,bcz);const bmov=Math.hypot(_ox-bcx,_oy-bcy,_oz-bcz)>0.0004;
  const X=DM.x,Y=DM.y,Z=DM.z,PX=DM.px,PY=DM.py,PZ=DM.pz,R=DM.r,TT=DM.t,SL=DM.sl;
  head.fill(-1);CT_.fill(0);const vmax=0.075,heapOn=HEAPC&&bucketOn&&nO.y>0.3;
  for(let i=0;i<DM.max;i++){if(!DM.a[i])continue;
    if(SL[i]){const dbx=X[i]-bcx,dby=Y[i]-bcy,dbz=Z[i]-bcz;
      if((bmov&&dbx*dbx+dby*dby+dbz*dbz<6.5)||(DZ.moving&&(X[i]-DZ.x)**2+(Z[i]-DZ.z)**2<36))wake(i);
      else if((i+frameStep)%12===0&&Math.abs(T.sample(X[i],Z[i])-DM.g0[i])>0.05&&!bedLocalAny(X[i],Y[i],Z[i]))wake(i)}
    if(!SL[i]){
      if(DM.inT[i]&&!DM.inB[i]&&TRUCKS[DM.inT[i]-1].e){const BDd=TRUCKS[DM.inT[i]-1].e.BDd;tr(BDd,X[i],Y[i],Z[i]);X[i]=_ox;Y[i]=_oy;Z[i]=_oz;tr(BDd,PX[i],PY[i],PZ[i]);PX[i]=_ox;PY[i]=_oy;PZ[i]=_oz}
      if(DM.inB[i]){tr(De,X[i],Y[i],Z[i]);X[i]=_ox;Y[i]=_oy;Z[i]=_oz;tr(De,PX[i],PY[i],PZ[i]);PX[i]=_ox;PY[i]=_oy;PZ[i]=_oz;
        // taşıma sırasında (ağız yukarı) yükün kendi içindeki yavaş kayması statik sürtünme/kohezyonla tutulur; ağız dönünce serbest akar
        if(heapOn){const rx=X[i]-PX[i],ry=Y[i]-PY[i],rz=Z[i]-PZ[i];if(rx*rx+ry*ry+rz*rz<1.6e-5){PX[i]=X[i]-rx*0.2;PY[i]=Y[i]-ry*0.2;PZ[i]=Z[i]-rz*0.2}}}
      let vx=(X[i]-PX[i])*0.997,vy=(Y[i]-PY[i])*0.997,vz=(Z[i]-PZ[i])*0.997;const vv=Math.hypot(vx,vy,vz);if(vv>vmax){const k=vmax/vv;vx*=k;vy*=k;vz*=k}
      PX[i]=X[i];PY[i]=Y[i];PZ[i]=Z[i];X[i]+=vx;Y[i]+=vy-g;Z[i]+=vz;
      if(Math.abs(X[i])>SIZE/2-0.3||Math.abs(Z[i])>SIZE/2-0.3||Y[i]<-40){ledAdd('harita dışı',-DM.v[i]*rhoL(DM.mf[i]));killChunk(i);continue}}
    const h=hk(Math.floor(X[i]/HSZ),Math.floor(Y[i]/HSZ),Math.floor(Z[i]/HSZ));nxt[i]=head[h];head[h]=i}
  for(let it=0;it<2;it++){
    // topak-topak teması, sürtünme ve toprak kohezyonu
    for(let i=0;i<DM.max;i++){if(!DM.a[i])continue;const cx=Math.floor(X[i]/HSZ),cy=Math.floor(Y[i]/HSZ),cz=Math.floor(Z[i]/HSZ);
      for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)for(let c=-1;c<=1;c++){let j=head[hk(cx+a,cy+b,cz+c)];
        while(j>=0){if(j>i&&DM.a[j]&&!(SL[i]&&SL[j])){const dx=X[i]-X[j],dy=Y[i]-Y[j],dz=Z[i]-Z[j],rr=R[i]+R[j],d2=dx*dx+dy*dy+dz*dz;
          const coh=TT[i]===0&&TT[j]===0,rc=coh?rr*1.1:rr;
          if(d2<rc*rc&&d2>1e-10){const d=Math.sqrt(d2),nx=dx/d,ny=dy/d,nz=dz/d;
            // kütle oranı (hacimle), uyuyan topak sabit duvar gibi davranır
            let wi=DM.v[j]/(DM.v[i]+DM.v[j]),wj=1-wi;if(SL[i]){wi=0;wj=1}else if(SL[j]){wi=1;wj=0}else if(DM.inB[i]&&!DM.inB[j]){wi=0;wj=1}else if(DM.inB[j]&&!DM.inB[i]){wi=1;wj=0}
            let c2;if(d<rr)c2=(rr-d)*0.9;else c2=-(d-rr)*0.22; // içerideyse it, temas sınırının hemen dışındaysa çek (yapışma)
            X[i]+=nx*c2*wi;Y[i]+=ny*c2*wi;Z[i]+=nz*c2*wi;X[j]-=nx*c2*wj;Y[j]-=ny*c2*wj;Z[j]-=nz*c2*wj;
            const c3=0.92;PX[i]+=nx*c2*wi*c3;PY[i]+=ny*c2*wi*c3;PZ[i]+=nz*c2*wi*c3;PX[j]-=nx*c2*wj*c3;PY[j]-=ny*c2*wj*c3;PZ[j]-=nz*c2*wj*c3;
            if(d<rr*1.02){const rx=(X[i]-PX[i])-(X[j]-PX[j]),ry=(Y[i]-PY[i])-(Y[j]-PY[j]),rz=(Z[i]-PZ[i])-(Z[j]-PZ[j]),vn=rx*nx+ry*ny+rz*nz,tx=rx-vn*nx,ty=ry-vn*ny,tz=rz-vn*nz,k=coh?0.24:0.16;
              PX[i]+=tx*k*wi*2;PY[i]+=ty*k*wi*2;PZ[i]+=tz*k*wi*2;PX[j]-=tx*k*wj*2;PY[j]-=ty*k*wj*2;PZ[j]-=tz*k*wj*2;
              if(SL[j]&&!SL[i]&&Math.hypot(X[i]-PX[i],Y[i]-PY[i],Z[i]-PZ[i])>0.02)wake(j);if(SL[i]&&!SL[j]&&Math.hypot(X[j]-PX[j],Y[j]-PY[j],Z[j]-PZ[j])>0.02)wake(i)}}}j=nxt[j]}}}
    // sınırlar: zemin, kasa, kamyon, kova/kırıcı, makineler
    for(let i=0;i<DM.max;i++){if(!DM.a[i]||SL[i])continue;const r=R[i];
      const ht=T.sample(X[i],Z[i]);if(Y[i]-r<ht){const vy=Y[i]-PY[i];Y[i]=ht+r;PY[i]=Math.max(PY[i],Y[i]-Math.max(0,-vy)*0.12);fric(i,TT[i]?0.45:0.6);CT_[i]=1;
        if(it===0&&vy<-0.025){if(TT[i])hits.rock++;else{hits.ground++;if(Math.random()<0.35)spray(X[i],ht+0.03,Z[i],2,DM.mf[i],1.4,1.3)}if(Math.random()<0.04)dust(X[i],ht+0.1,Z[i],0.7)}}
      let inT_=0;
      for(const c of TACT){const TR_=c.TRK,cf=c.cfg,E=c.e;const tdx=X[i]-TR_.x,tdz=Z[i]-TR_.z;
      if(tdx*tdx+tdz*tdz<cf.near2&&Y[i]<c.truck.position.y+cf.htop){const Ti=E.Ti,TWm=E.TWm,BDi=E.BDi,BDe=E.BDe,BDd=E.BDd,BB=E.BB,Bd=c.Bed;
        tr(Ti,X[i],Y[i],Z[i]);let hitT=false;for(const b of c.TBOX){if(boxPush(i,_ox,_oy,_oz,b)){tr(TWm,_ox,_oy,_oz);X[i]=_ox;Y[i]=_oy;Z[i]=_oz;hitT=true;tr(Ti,X[i],Y[i],Z[i])}}if(hitT)fric(i,0.3);
        tr(BDi,X[i],Y[i],Z[i]);let lx=_ox,ly=_oy,lz=_oz,mv=false,itn=0;
        if(lx>cf.bl0&&lx<cf.bl1&&Math.abs(lz)<cf.bw&&ly>-0.3){const hb=0.1+Bd.sample(lx,lz);if(ly-r<hb){const vy=Y[i]-PY[i];ly=hb+r;mv=true;CT_[i]=1;if(it===0&&vy<-0.025){hits.bed+=TT[i]?3:1;const I=DM.v[i]*(-vy)*120*(TT[i]?0.09:0.05)*(cf.big?0.15:1);shk(cf.id,I*0.25,(lz/(cf.bw+0.03))*I*0.5,-I*0.6)}}itn=ly<hb+r+0.6?1:0}
        for(const b of BB){if(boxPush(i,lx,ly,lz,b)){lx=_ox;ly=_oy;lz=_oz;mv=true}}
        if(itn)inT_=c.idx+1;
        if(mv){tr(BDe,lx,ly,lz);const cx=_ox-X[i],cy=_oy-Y[i],cz=_oz-Z[i];X[i]=_ox;Y[i]=_oy;Z[i]=_oz;PX[i]+=cx*0.85;PY[i]+=cy*0.85;PZ[i]+=cz*0.85;
          if(itn){tr(BDd,X[i],Y[i],Z[i]);const bvx=_ox-X[i],bvy=_oy-Y[i],bvz=_oz-Z[i],rvx=(X[i]-PX[i])-bvx,rvy=(Y[i]-PY[i])-bvy,rvz=(Z[i]-PZ[i])-bvz;PX[i]=X[i]-bvx-rvx*0.4;PY[i]=Y[i]-bvy-rvy*0.4;PZ[i]=Z[i]-bvz-rvz*0.4}}}}
      DM.inT[i]=inT_;
      const dbx=X[i]-bcx,dby=Y[i]-bcy,dbz=Z[i]-bcz;
      if(dbx*dbx+dby*dby+dbz*dbz<2.7*2.7){tr(Ie,X[i],Y[i],Z[i]);let lx2=_ox,ly=_oy,lz2=_oz;const ox=lx2,oy=ly,oz=lz2;
        if(bucketOn&&Math.abs(lz2)<0.62+r){const ins=inPoly(lx2,ly),was=DM.inB[i],az0=Math.abs(lz2);let touch=false;
          if(az0<0.62){const sd=segDist(lx2,ly),d=sd[0],mn=r+0.035;
            if(was&&!ins&&d<chordDist(lx2,ly)){const n=SEGN[sd[3]];lx2=sd[1]+n[0]*mn;ly=sd[2]+n[1]*mn;touch=true}
            else if(d<mn){let nx,ny;if(d>1e-6){nx=(lx2-sd[1])/d;ny=(ly-sd[2])/d}else{nx=SEGN[sd[3]][0];ny=SEGN[sd[3]][1]}lx2=sd[1]+nx*mn;ly=sd[2]+ny*mn;touch=true}}
          if(inPoly(lx2,ly)){const az=Math.abs(lz2),sg=lz2<0?-1:1;if(was||az<0.6){if(az>0.6-r){lz2=sg*(0.6-r);touch=true}}else lz2=sg*(0.64+r)}
          else if(was&&heapOn&&lx2>SHELL[0][0]-0.05&&lx2<BK_LIP[0]&&ly>chY(lx2)-0.6){const az=Math.abs(lz2),sg=lz2<0?-1:1;if(az>0.6-r&&az<0.6+r*1.5){lz2=sg*(0.6-r);touch=true}}
          tr(Be,lx2,ly,lz2);const cx=_ox-X[i],cy=_oy-Y[i],cz=_oz-Z[i];X[i]=_ox;Y[i]=_oy;Z[i]=_oz;
          // kova düzeltmesi hız üretmesin; temas eden toprak kovaya yapışır (kovaya göre bağıl hız sönümlenir)
          PX[i]+=cx*0.85;PY[i]+=cy*0.85;PZ[i]+=cz*0.85;
          if(touch){tr(De,X[i],Y[i],Z[i]);const bvx=_ox-X[i],bvy=_oy-Y[i],bvz=_oz-Z[i],mu=TT[i]?0.35:0.6;
            const rvx=(X[i]-PX[i])-bvx,rvy=(Y[i]-PY[i])-bvy,rvz=(Z[i]-PZ[i])-bvz;PX[i]=X[i]-bvx-rvx*(1-mu);PY[i]=Y[i]-bvy-rvy*(1-mu);PZ[i]=Z[i]-bvz-rvz*(1-mu)}
          // ağız yukarı bakarken kenarın üstündeki kabarık yük (tepe) de kovanın yükü sayılır ve kovayla taşınır; ağız dönünce bırakılır
          DM.inB[i]=((inPoly(lx2,ly)||(heapOn&&lx2>SHELL[0][0]-0.05&&lx2<BK_LIP[0]&&ly<chY(lx2)+0.02&&ly>chY(lx2)-0.6))&&Math.abs(lz2)<0.6)?1:0}
        else{DM.inB[i]=0;if(!bucketOn&&!(TT[i]===1&&R[i]>=0.28)&&boxPush(i,ox,oy,oz,HAMBOX)){tr(Be,_ox,_oy,_oz);X[i]=_ox;Y[i]=_oy;Z[i]=_oz}}}else DM.inB[i]=0;
      const mx=X[i]-ex.x,mz=Z[i]-ex.z;
      if(mx*mx+mz*mz<12){tr(Ce,X[i],Y[i],Z[i]);if(boxPush(i,_ox,_oy,_oz,SELF_C)){tr(chassis.matrixWorld.elements,_ox,_oy,_oz);X[i]=_ox;Y[i]=_oy;Z[i]=_oz}
        tr(Ue,X[i],Y[i],Z[i]);if(boxPush(i,_ox,_oy,_oz,SELF_U)){tr(upper.matrixWorld.elements,_ox,_oy,_oz);X[i]=_ox;Y[i]=_oy;Z[i]=_oz}}
      const qx=X[i]-DZ.x,qz=Z[i]-DZ.z;
      if(qx*qx+qz*qz<42){tr(Ze,X[i],Y[i],Z[i]);const lx3=_ox,ly3=_oy,lz3=_oz;
        if(boxPush(i,lx3,ly3,lz3,DZ_BODY)){tr(ZW,_ox,_oy,_oz);X[i]=_ox;Y[i]=_oy;Z[i]=_oz}
        else{const bb=[3.38,3.85,DZ.bl-0.05,DZ.bl+1.95,-2.2,2.2];if(boxPush(i,lx3,ly3,lz3,bb)){tr(ZW,_ox,_oy,_oz);X[i]=_ox;Y[i]=_oy;Z[i]=_oz;fric(i,0.3)}}}
      if(ACT.sh){const sx=X[i]-SH.x,sz=Z[i]-SH.z;if(sx*sx+sz*sz<400){
        tr(SLe,X[i],Y[i],Z[i]);if(boxPush(i,_ox,_oy,_oz,SH_LOWBOX)){tr(shLow.matrixWorld.elements,_ox,_oy,_oz);X[i]=_ox;Y[i]=_oy;Z[i]=_oz}
        tr(SUe,X[i],Y[i],Z[i]);if(boxPush(i,_ox,_oy,_oz,SH_UPBOX)){tr(shUp.matrixWorld.elements,_ox,_oy,_oz);X[i]=_ox;Y[i]=_oy;Z[i]=_oz}
        tr(SBe,X[i],Y[i],Z[i]);if(boxPush(i,_ox,_oy,_oz,SH_BKBOX)){tr(shBk.matrixWorld.elements,_ox,_oy,_oz);X[i]=_ox;Y[i]=_oy;Z[i]=_oz;fric(i,0.3)}}}}}
  // dinlenme, kaynaşma, uyku, yuvarlanma
  let bc=0,bm=0,bv=0;const vr=(0.3*dt)**2;
  for(let i=0;i<DM.max;i++){if(!DM.a[i]||SL[i])continue;if(CT_[i]&&!DM.inB[i]){PX[i]+=(X[i]-PX[i])*0.06;PZ[i]+=(Z[i]-PZ[i])*0.06}const dx=X[i]-PX[i],dy=Y[i]-PY[i],dz=Z[i]-PZ[i];
    if(DM.slab[i]){DM.rx[i]*=0.96;DM.rz[i]*=0.96}else{DM.rx[i]+=dz/R[i];DM.rz[i]-=dx/R[i]}
    if(DM.inB[i]){bc++;bm+=DM.mf[i]*DM.v[i];bv+=DM.v[i];DM.rest[i]=0;continue}
    if(dx*dx+dy*dy+dz*dz<vr)DM.rest[i]+=dt;else DM.rest[i]=0;
    if(TT[i]===1){if(DM.rest[i]>0.8){if(bedLocalAny(X[i],Y[i],Z[i]))mergeChunk(i);else{SL[i]=1;DM.g0[i]=T.sample(X[i],Z[i])}}}
    else if(DM.rest[i]>0.6||(DM.n>DM.max-80&&DM.rest[i]>0.1))mergeChunk(i)}
  DM.bc=bc;ex.load=bv+CUTACC;ex.mf=(bv+CUTACC)>1e-6?(bm+CUTMF)/(bv+CUTACC):ex.mf;frameStep++}
const _td=new V3();let HEAPN=0,HEAPC=true,CUTACC=0,CUTMF=0,CUTZ=0,CUTW=0,frameStep=0,nextR=soilR();
// kovanın içinde boş yer ara: derin (ağızdan uzak) ve diğer topaklardan uzak nokta
function spawnInBucket(mf,lz0=0){const r=nextR;let best=null,bs=-1e9;
  // kesilen toprak tam kesildiği yerde, dişlerin arkasında kova ağzında belirir; sonraki topaklar onu içeri iter (havadan düşmez)
  const zl=0.6-r-0.02;
  for(let t=0;t<22;t++){const edge=t<16,lx=edge?0.95+Math.random()*0.5:0.05+Math.random()*1.2,ly=edge?chY(lx)+r*0.6+Math.random()*0.3:0.2+Math.random()*0.85;
    const lz=Math.max(-zl,Math.min(zl,(edge?lz0:0)+(Math.random()-.5)*(edge?0.35:1.1)));
    if(!inPoly(lx,ly))continue;const sd0=segDist(lx,ly)[0];if(sd0<r*0.85)continue;
    tr(MB.elements,lx,ly,lz);const wx=_ox,wy=_oy,wz=_oz;let cl=9;
    for(let i=0;i<DM.max;i++){if(DM.a[i]&&DM.inB[i]){const d=Math.sqrt((DM.x[i]-wx)**2+(DM.y[i]-wy)**2+(DM.z[i]-wz)**2)-DM.r[i]-r;if(d<cl)cl=d}}
    // ağza yakın, kova yüzeyine oturan ve diğerleriyle fazla çakışmayan nokta
    const sc=Math.min(cl,0.04)*6-Math.hypot(lx-1.25,ly-0.55)*1.2-Math.max(0,sd0-r-0.03)*2.5+(edge?0.3:0);
    if(cl>-r*0.45&&sc>bs){bs=sc;best=[wx,wy,wz,cl]}}
  if(!best)return false;
  _l.set(-0.85,0.52,0).transformDirection(bkG.matrixWorld).multiplyScalar(1.1);
  const i=addChunk(best[0],best[1],best[2],mf,_l.x,_l.y,_l.z,r,0);if(i>=0){DM.inB[i]=1;nextR=soilR()}return i>=0}
function drawChunks(){const a=cMesh.instanceMatrix.array,b=rMesh.instanceMatrix.array;
  for(let i=0;i<DM.max;i++){const o=i*16,isR=DM.a[i]&&DM.t[i]===1,isS=DM.a[i]&&DM.t[i]===0;
    if(!isS){if(a[o+15]!==0)for(let q=0;q<16;q++)a[o+q]=0}
    if(!isR){if(b[o+15]!==0)for(let q=0;q<16;q++)b[o+q]=0}
    if(!DM.a[i])continue;
    _o.position.set(DM.x[i],DM.y[i],DM.z[i]);if(SHON){if(DM.inB[i])_o.position.applyMatrix4(SHM.ex);else if(DM.inT[i])_o.position.applyMatrix4(SHM[TRUCKS[DM.inT[i]-1].id])}_o.rotation.set(DM.rx[i],0,DM.rz[i]);const r=DM.r[i]*(isR?1.08:1.15);_o.scale.set(r*DM.sh[i*3],r*DM.sh[i*3+1],r*DM.sh[i*3+2]);_o.updateMatrix();
    const t=isR?b:a;for(let q=0;q<16;q++)t[o+q]=_o.matrix.elements[q]}
  cMesh.instanceMatrix.needsUpdate=true;rMesh.instanceMatrix.needsUpdate=true}

const DUST=[];for(let i=0;i<70;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:dustTex,color:lin('#cdb894'),transparent:true,depthWrite:false,opacity:0}));s.visible=false;s.life=0;scene.add(s);DUST.push(s)}
let dPtr=0;
function placeRocks(){let s=77;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;let n=0;
  for(let t=0;t<8000&&n<170;t++){const x=(rnd()-.5)*(SIZE-6),z=(rnd()-.5)*(SIZE-6);if(haulD(x,z)[0]<HAULW+2||(Math.abs(x-DZONE.x)<DZONE.w/2+2&&Math.abs(z-DZONE.z)<DZONE.d/2+2))continue;
    if(Math.hypot(x,z)<6.5||Math.hypot(x-DZ.x,z-DZ.z)<6||(Math.abs(x-TRUCK.x)<6&&Math.abs(z-TRUCK.z)<3.5)||Math.abs(z-RZ)<5||Math.abs(z-RD.z)<6||Math.hypot(x-SHP.x,z-SHP.z)<10||v15Excl(x,z)||streetD(x,z)<5||inField(x,z)||(x>-44&&x<-4&&z>-34&&z<-4))continue;
    const r=0.2+Math.pow(rnd(),1.4)*0.45,h=T.sample(x,z),i=addChunk(x,h+r*0.72,z,2,0,0,0,r,1);if(i>=0){DM.sl[i]=1;DM.g0[i]=h;n++}}}
function dust(x,y,z,amt){const s=DUST[dPtr++%DUST.length];s.position.set(x+(Math.random()-.5)*0.5,y,z+(Math.random()-.5)*0.5);s.life=1;s.amt=amt;s.vx=(Math.random()-.5)*0.4;s.vz=(Math.random()-.5)*0.4;s.visible=true}
const SMK=[];for(let i=0;i<120;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:dustTex,color:0x777777,transparent:true,depthWrite:false,opacity:0}));s.visible=false;scene.add(s);SMK.push(s)}
let smPtr=0;const _sc=new THREE.Color();
function smoke(x,y,z,dark,amt,vx,vz){const s=SMK[smPtr++%SMK.length];s.position.set(x,y,z);s.life=1;s.dur=2.4+Math.random()*1.6;s.amt=amt;
  s.vx=vx+(Math.random()-.5)*0.3;s.vy=1.6+Math.random()*0.8;s.vz=vz+(Math.random()-.5)*0.3;const c=0.72-0.6*dark;_sc.setRGB(c,c,c*1.02).convertSRGBToLinear();s.material.color.copy(_sc);s.visible=true}
function drawSmoke(dt){for(const s of SMK){if(!s.visible)continue;s.life-=dt/s.dur;if(s.life<=0){s.visible=false;continue}
  s.vy*=Math.pow(0.55,dt);s.position.x+=(s.vx+0.7)*dt;s.position.y+=s.vy*dt;s.position.z+=(s.vz+0.25)*dt;const k=1-s.life;s.scale.setScalar(0.45+k*(3.2+2.2*s.amt));s.material.opacity=Math.min(1,s.life*1.6)*(0.35+0.45*s.amt)*Math.min(1,k*8)}}
// egzoz: devir ve yükle artar; ani gaz açışında ve zorlanmada siyah duman
const EXH=[{acc:0,prev:0,src:()=>{tmp.set(-3.9,5.0,-1.7);shUp.localToWorld(tmp);return tmp},m:()=>SH,k:'sh',big:1.3},{acc:0,prev:0,src:()=>{tmp.set(-3.9,5.0,-0.7);shUp.localToWorld(tmp);return tmp},m:()=>SH,k:'sh',big:1.3},{acc:0,prev:0,src:()=>{tmp.set(-0.4,1.9,0.85);upper.localToWorld(tmp);return tmp},m:()=>ex,k:'ex'},{acc:0,prev:0,src:()=>{tmp.set(1.85,3.4,0.35);dzG.localToWorld(tmp);return tmp},m:()=>DZ,k:'dz'}];
function addTruckExh(){for(const c of TRUCKS)EXH.push({acc:0,prev:0,src:()=>{tmp.set(...c.cfg.exh);c.truck.localToWorld(tmp);return tmp},m:()=>c.TRK,k:c.id,big:c.cfg.big?1.4:1})}
let exhInit=false;function exhaust(dt){if(!exhInit){exhInit=true;addTruckExh()}if(!started)return;for(const e of EXH){if(!ACT[e.k])continue;const m=e.m(),dr=(m.rpm-e.prev)/Math.max(dt,1e-3);e.prev=m.rpm;if(m.rpm<120)continue;
  const load=m.pow||0,surge=Math.max(0,Math.min(1,dr/500)),rate=3+12*load+18*surge,dark=Math.min(1,load*0.75+surge*0.9)*(e.k==='sh'?0.55:1);
  e.acc+=rate*(e.big||1)*dt;while(e.acc>1){e.acc-=1;const p=e.src();smoke(p.x,p.y,p.z,dark,Math.min(1,0.3+load*0.7+surge),0,0)}}}
function drawDust(dt){for(const s of DUST){if(!s.visible)continue;s.life-=dt/2.8;if(s.life<=0){s.visible=false;continue}
  s.position.x+=(s.vx+0.25)*dt;s.position.z+=s.vz*dt;s.position.y+=0.35*dt;const k=1-s.life;s.scale.setScalar(0.8+k*3.2);s.material.opacity=Math.min(1,s.life*1.5)*0.32*s.amt}}

