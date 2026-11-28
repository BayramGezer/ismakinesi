/* ==================== v0.23: oyuk (altı boş) duvar + göçme, büyük ekskavatör, makinelerle asfalt kırma ==================== */
/* ---------- Boşluk katmanı: her hücrede bir mağara/oyuk [VB,VT]; üstündeki tavan (VT..h) ayrı bloklarla çizilir ---------- */
VB=new Float32Array(N*N).fill(-1e9);VT=new Float32Array(N*N);const VTM=new Float32Array(N*N),VLIST=new Set();let OVD=false,OVT=0,OVR=0;
function clr(k,y){if(VB[k]>-1e8){if(y<VT[k]+0.02)return y-VB[k];return y<T.h[k]?-Math.min(y-VT[k],T.h[k]-y):y-T.h[k]}const t=itop(k);return t>-1e8?y-t:1e9}
function mAtDepth(k,y){if(GPIT[k])return GRAVEL;const d=T.h0[k]-y;return d<0.35?0:d<-SANDL?CLAY:d<-WROCK?1:1.6}
// tavanın tutma süresi (sn): kuru kil uzun, ıslak kil ve kum kısa, kaya çok uzun
function ovHold(k){const d=T.h0[k]-VT[k],w=wetK(k);let b;if(d<0.35)b=12;else if(d<-SANDL)b=w>0.7?7:26;else if(d<-WROCK)b=(w>0.3&&w<0.8)?4:0.8;else b=200;return b*(0.6+Math.random()*0.8)}
function ovOK(k,ty){const d=T.h0[k]-ty;if(d>=-SANDL&&d<-WROCK){const w=wetK(k);return w>0.3&&w<0.8}return true}
function voidCarve(k,ty,hgt){const top=T.h[k],vb=ty,vt=Math.min(top-0.3,ty+hgt);if(vt-vb<0.05)return 0;let add;
  if(VB[k]>-1e8){const ob=VB[k],ot=VT[k],nb=Math.min(ob,vb),nt=Math.max(ot,vt);add=(nt-nb)-(ot-ob);VB[k]=nb;VT[k]=nt}else{VB[k]=vb;VT[k]=vt;add=vt-vb;VTM[k]=ovHold(k);VLIST.add(k)}
  OVD=true;T.touch(k);return Math.max(0,add)}
function ovCollapse(k){if(VB[k]<-1e8)return;const L=Math.max(0,T.h[k]-VT[k]),mf=mAtDepth(k,T.h[k]-L*0.5),vb=VB[k],nh=vb+L*1.12;
  VB[k]=-1e9;VLIST.delete(k);T.h[k]=nh;T.c[k]=0;T.m[k]=mf;LI[k]=vb;T.cp[k]=0;T.w[k]=1;T.touch(k);OVD=true;
  const x=-HALF+(k%N)*DX,z=-HALF+((k/N)|0)*DX;if(Math.random()<0.45)addChunk(x,nh+0.3,z,mf,(Math.random()-.5),0.4,(Math.random()-.5),0.1+Math.random()*0.13,0);if(Math.random()<0.3)dust(x,nh+0.2,z,0.6);
  for(const n of[k-1,k+1,k-N,k+N])if(VB[n]>-1e8)VTM[n]=Math.min(VTM[n],1+Math.random()*3);if(Math.random()<0.15)sfx.drop&&sfx.drop(0.5)}
function ovStep(dt){if(!VLIST.size)return;OVT+=dt;if(OVT<0.2)return;const st=OVT;OVT=0;
  const O=MOBJ(),ms=[];for(const id of MORD)if(ACT[id]){const m=O[id];ms.push([m.x,m.z,mHalf(id)*0.75])}
  for(const k of[...VLIST]){if(VB[k]<-1e8){VLIST.delete(k);continue}const L=T.h[k]-VT[k];if(L<0.12){ovCollapse(k);continue}
    let sup=0;for(const n of[k-1,k+1,k-N,k+N])if(T.h[n]>VT[k]+0.05)sup+=VB[n]<-1e8?1:0.5;let r=sup<0.75?4:sup<1.75?1.5:sup<2.75?0.8:0.5;if(L>2.5)r*=1.6;
    const x=-HALF+(k%N)*DX,z=-HALF+((k/N)|0)*DX;for(const m of ms)if(Math.hypot(m[0]-x,m[1]-z)<m[2]){VTM[k]=Math.min(VTM[k],0.25)}
    VTM[k]-=st*r;if(VTM[k]<=0)ovCollapse(k)}}
// tavan blokları: gövde (katman rengi) + üst örtü (çim/toprak)
const OVMAX=MOBILE?1200:2600,ovBody=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),TOON('#ffffff'),OVMAX),ovCap=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),TOON('#ffffff'),OVMAX);
for(const m of[ovBody,ovCap]){m.setColorAt(0,new THREE.Color(1,1,1));m.count=0;m.castShadow=true;m.receiveShadow=true;m.frustumCulled=false;scene.add(m)}
const _oc=new THREE.Color(),OVC={sod:C3('#55702a'),top:C3('#5a3d22'),clay:C3('#a4532c'),sand:C3('#c9a66b'),rock:C3('#8b877f')};
function ovDraw(){if(!OVD)return;OVR+=1;if(OVR<3&&VLIST.size)return;OVR=0;OVD=false;let n=0;const o=_bo;
  for(const k of VLIST){if(n>=OVMAX)break;const x=-HALF+(k%N)*DX,z=-HALF+((k/N)|0)*DX,h=T.h[k],vt=VT[k],L=h-vt;if(L<=0.01)continue;const cap=Math.min(0.12,L*0.35);
    o.position.set(x,(vt+h-cap)/2,z);o.rotation.set(0,0,0);o.scale.set(DX*1.02,L-cap,DX*1.02);o.updateMatrix();ovBody.setMatrixAt(n,o.matrix);
    const d=T.h0[k]-(vt+h)/2,bc=d<0.35?OVC.top:d<-SANDL?OVC.clay:d<-WROCK?OVC.sand:OVC.rock;ovBody.setColorAt(n,_oc.setRGB(bc[0],bc[1],bc[2]).multiplyScalar(0.9+((k*2654435761)>>>0)%100/1000));
    o.position.set(x,h-cap/2,z);o.scale.set(DX*1.04,cap,DX*1.04);o.updateMatrix();ovCap.setMatrixAt(n,o.matrix);const cc=Math.abs(h-T.h0[k])<0.05&&T.w[k]<0.45?OVC.sod:OVC.top;ovCap.setColorAt(n,_oc.setRGB(cc[0],cc[1],cc[2]));n++}
  for(const m of[ovBody,ovCap]){m.count=n;m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true}}
function ovReset(){for(const k of VLIST)VB[k]=-1e9;VLIST.clear();OVD=true}

/* ---------- Büyük ekskavatör (70 t sınıfı, CAT 374 boyutu): aynı fizik, ölçek 1.5 ---------- */
EMPTYG=new THREE.Group();
const CYL0=JSON.parse(JSON.stringify(CYL)),HYD0={QPUMP,PENG,SWT,QSW,QTR},EXBIG=1.5;
function exApplyScale(s){EXSC=s;chassis.scale.setScalar(s);for(const j in CYL){CYL[j].Ap=CYL0[j].Ap*s*s;CYL[j].Ar=CYL0[j].Ar*s*s;CYL[j].Q=CYL0[j].Q*s*s*s}
  QPUMP=HYD0.QPUMP*s**3;PENG=HYD0.PENG*s**3;SWT=HYD0.SWT*s**4;QSW=HYD0.QSW*s**3;QTR=HYD0.QTR*s**3;CAP=1.05*s**3;MMASS.ex=Math.round(21000*s**3);chassis.updateMatrixWorld(true)}
function exState(){const o={};for(const k in ex){const v=ex[k];o[k]=(v&&typeof v==='object')?JSON.parse(JSON.stringify(v)):v}return o}
function exLoad(o){for(const k in o){if(k==='s')continue;const v=o[k];if(v&&typeof v==='object'&&ex[k]&&typeof ex[k]==='object')Object.assign(ex[k],v);else ex[k]=v}}
function exInitPark(){if(EXP)return;EXP=exState();Object.assign(EXP,{x:9000,z:9000,yaw:0.35,swing:0,boom:0.75,arm:-1.9,bucket:-2.4,load:0,lift:0,lv:0,eng:0,s:EXBIG});
  if(!MNAME.ex2)MNAME.ex2='Büyük ekskavatör (70 t)';DEFP.ex2={x:-6,z:-64,yaw:0.35}}
function parkBuild(){if(!EXP)return;if(PARKG){scene.remove(PARKG)}const cur=exState(),cs=EXSC;exLoad(EXP);exApplyScale(EXP.s);pose();drawCyls();
  const piv=new THREE.Group(),y0=T.sample(EXP.x,EXP.z);piv.position.set(EXP.x,y0,EXP.z);piv.updateMatrixWorld(true);const inv=new THREE.Matrix4().copy(piv.matrixWorld).invert(),m4=new THREE.Matrix4();
  for(const p of[chassis,...cylBoom.map(c=>c.g),cylArm.g,cylBk.g,...sideL.map(c=>c.g),...hL.map(c=>c.g)]){p.updateMatrixWorld(true);const c=p.clone(true);const dl=[];c.traverse(o=>{if(o.isLight||o.isCamera)dl.push(o)});for(const o of dl)o.parent&&o.parent.remove(o);m4.multiplyMatrices(inv,p.matrixWorld);m4.decompose(c.position,c.quaternion,c.scale);piv.add(c)}
  piv.userData={yaw0:EXP.yaw};PARKG=piv;scene.add(piv);piv.visible=!!ACT.ex2&&EXP.x<5000;exLoad(cur);exApplyScale(cs);pose();drawCyls()}
function parkUpd(){if(!PARKG||!EXP)return;PARKG.visible=!!ACT.ex2&&EXP.x<5000;if(!PARKG.visible)return;PARKG.position.set(EXP.x,T.sample(EXP.x,EXP.z),EXP.z);PARKG.rotation.y=EXP.yaw-PARKG.userData.yaw0}
function exSwap(){if(!EXP||!ACT.ex2)return false;for(let i=0;i<DM.max;i++)if(DM.a[i]&&DM.inB[i]){DM.a[i]=0;DM.inB[i]=0;DM.n--}
  const cur=exState();cur.s=EXSC;const nx=EXP;exLoad(nx);exApplyScale(nx.s);EXP=cur;pose();drawCyls();parkBuild();
  const t=MNAME.ex;MNAME.ex=MNAME.ex2;MNAME.ex2=t;MMASS.ex2=Math.round(21000*EXP.s**3);ECO.exBig=EXSC>1.2?1:0;
  cam.tx=undefined;cam.dist=EXSC>1.2?Math.max(cam.dist,27):Math.min(cam.dist,22);toast(MNAME.ex+' · '+(EXSC>1.2?'kova ~3.5 m³, 70 t':'kova 1.05 m³, 21 t'));return true}
function exSetBig(big){if((EXSC>1.2)===!!big)return;const cur=exState();exApplyScale(big?EXBIG:1);if(EXP){EXP.s=big?1:EXBIG;parkBuild()}if(big){MNAME.ex='Büyük ekskavatör (70 t)';MNAME.ex2='Ekskavatör'}else{MNAME.ex='Ekskavatör';MNAME.ex2='Büyük ekskavatör (70 t)'}pose();drawCyls()}
function v23Step(dt){ovStep(dt);parkUpd()}
