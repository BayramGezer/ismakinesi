/* ---------- kova yığını: düzensiz yüzey + topaklar ---------- */
const HCL={n:90,u:new Float32Array(90),z:new Float32Array(90),s:new Float32Array(90),r:[],c:[]};
{let sd=91;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
  for(let i=0;i<HCL.n;i++){HCL.u[i]=rnd();HCL.z[i]=(rnd()-0.5)*(BKW-0.16);HCL.s[i]=0.03+0.085*Math.pow(rnd(),1.8);HCL.r.push(new THREE.Euler(rnd()*6.3,rnd()*6.3,rnd()*6.3));HCL.c.push(0.62+rnd()*0.4)}}
const hclMesh=new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1,0),TOON('#ffffff'),HCL.n);hclMesh.castShadow=true;hclMesh.frustumCulled=false;hclMesh.visible=false;
{const c=new THREE.Color(1,1,1);for(let i=0;i<HCL.n;i++)hclMesh.setColorAt(i,c)}
let hclAdded=false;const _hm=new THREE.Matrix4(),_hq=new THREE.Quaternion(),_hp=new V3(),_hs=new V3(),_hc=new THREE.Color();
// sabit gürültü (aynı noktada her karede aynı) — yüzeyin titrememesi için
const hnoise=x=>{const s=Math.sin(x*12.9898)*43758.5453;return s-Math.floor(s)};
function shellDist(p){let best=1e9;for(let i=0;i<SHELL.length;i++){const a=SHELL[i],b=SHELL[(i+1)%SHELL.length],ex_=b[0]-a[0],ey=b[1]-a[1],L2=ex_*ex_+ey*ey;
  const t=Math.max(0,Math.min(1,((p[0]-a[0])*ex_+(p[1]-a[1])*ey)/L2)),dx=p[0]-a[0]-ex_*t,dy=p[1]-a[1]-ey*t;best=Math.min(best,dx*dx+dy*dy)}return Math.sqrt(best)}
// çokgende serbest yüzey kenarlarını (kabuk üzerinde olmayan) bul, alt bölüp düzensizleştir; topaklar bu yüzey boyunca dizilir
function heapRough(poly,gx,gy){const out=[],surf=[];
  for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length];out.push(a);const mid=[(a[0]+b[0])/2,(a[1]+b[1])/2],L=Math.hypot(b[0]-a[0],b[1]-a[1]);
    if(L<0.05||shellDist(mid)<0.01)continue;
    const n=Math.max(3,Math.round(L/0.09));surf.push([a,b]);
    for(let j=1;j<n;j++){const t=j/n,x=a[0]+(b[0]-a[0])*t,y=a[1]+(b[1]-a[1])*t,e=Math.sin(Math.PI*t);   // kenarlarda (kabuğa değdiği yerde) sıfır
      const r=(hnoise(j*1.7+n*0.31)-0.45)*0.075*e+(hnoise(j*5.3+2.1)-0.5)*0.03*e;out.push([x-gx*r,y-gy*r])}}
  return {poly:out,surf}}
function heapClods(surf,gx,gy,V){if(!hclAdded){bkG.add(hclMesh);hclAdded=true}
  if(!surf.length||V<0.04){hclMesh.visible=false;return}
  let tot=0;const lens=surf.map(([a,b])=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]);tot+=l;return l});
  const base=new THREE.Color(heapColor(ex.mf||0)).convertSRGBToLinear(),show=Math.min(HCL.n,Math.round(20+V*45));
  for(let i=0;i<HCL.n;i++){if(i>=show){_hm.makeScale(0,0,0);hclMesh.setMatrixAt(i,_hm);continue}
    let u=HCL.u[i]*tot,si=0;while(si<lens.length-1&&u>lens[si]){u-=lens[si];si++}const[a,b]=surf[si],t=Math.min(1,u/lens[si]);
    const s=HCL.s[i]*(0.6+0.4*Math.sin(Math.PI*t));_hp.set(a[0]+(b[0]-a[0])*t-gx*s*0.35,a[1]+(b[1]-a[1])*t-gy*s*0.35,HCL.z[i]);
    _hq.setFromEuler(HCL.r[i]);_hs.set(s,s*0.75,s*0.9);_hm.compose(_hp,_hq,_hs);hclMesh.setMatrixAt(i,_hm);
    _hc.copy(base).multiplyScalar(HCL.c[i]);hclMesh.setColorAt(i,_hc)}
  hclMesh.instanceMatrix.needsUpdate=true;if(hclMesh.instanceColor)hclMesh.instanceColor.needsUpdate=true;hclMesh.visible=true}
// bıçağın hemen önündeki zeminin ortalama kesme derinliği: sağlam kısım (gevşek örtünün altındaki) sağlam zemin özellikleriyle, gevşek kısım gevşek özellikleriyle;
// ilk arazi kotunun üstündeki yığın ayrıca 'vpile' ile hesaplanır. Hıza bağlı değil: ızgara adımı sıçraması olmaz, durunca da yüz direnci kalır
function bladeF2(dI,dT,W,al,k){if(k<0||dT<=0.005)return 0;let F=0;const c0=T.c[k];
  if(dI>0.005){T.c[k]=1;const P=props(k);T.c[k]=c0;wedgeF(Math.min(2.2,dI),W,al,P.phi,P.del,P.c,P.c*0.5,P.rho,0,0,_dzw);F+=Math.hypot(_dzw[0],_dzw[1])}
  if(dT-dI>0.005&&c0<0.5){const P=props(k);wedgeF(Math.min(2.2,dT),W,al,P.phi,P.del,P.c,P.c*0.5,P.rho,0,0,_dzw);let f=Math.hypot(_dzw[0],_dzw[1]);
    if(dI>0.005){wedgeF(Math.min(2.2,dI),W,al,P.phi,P.del,P.c,P.c*0.5,P.rho,0,0,_dzw);f-=Math.hypot(_dzw[0],_dzw[1])}F+=Math.max(0,f)}
  return F}
function cutDepthAt(kk,y,cap){const top=Math.min(T.h[kk],T.h0[kk]+0.05);return[Math.max(0,Math.min(cap,Math.min(top,itopL(kk))-y)),Math.max(0,Math.min(cap,top-y))]}
function dzCutF(){let sI=0,sT=0,n=0,dm=-1,km=-1;for(let zs=-2.0;zs<=2.01;zs+=0.5){const ye=DZ.bl+DZ.tilt*(zs/4.3);let dI=0,dT=0,k=-1;
    for(const xl of[4.05,4.45]){_p1.set(xl,ye,zs);dzG.localToWorld(_p1);const kk=T.near(_p1.x,_p1.z);if(kk<0||((AS[kk]||T.cc[kk]>0)&&T.h[kk]-T.b[kk]<0.08))continue;const d=cutDepthAt(kk,_p1.y,1.5);if(d[1]>=dT){dI=d[0];dT=d[1];k=kk}}
    if(k<0)continue;n++;sI+=dI;sT+=dT;if(dT>dm){dm=dT;km=k}}
  return n?bladeF2(sI/n,sT/n,4.3,55*DEG,km):0}
function gdCutF(nx,nz){let sI=0,sT=0,n=0,dm=-1,km=-1;for(let q=0;q<GDE.length;q++){_p1.copy(GDE[q]).applyMatrix4(gdB.matrixWorld);let dI=0,dT=0,k=-1;
    for(const f of[0.3,0.65]){const kk=T.near(_p1.x+nx*f,_p1.z+nz*f);if(kk<0||((AS[kk]||T.cc[kk]>0)&&T.h[kk]-T.b[kk]<0.08))continue;const d=cutDepthAt(kk,_p1.y,1.2);if(d[1]>=dT){dI=d[0];dT=d[1];k=kk}}
    if(k<0)continue;n++;sI+=dI;sT+=dT;if(dT>dm){dm=dT;km=k}}
  const W=3.66*Math.max(0.5,Math.abs(Math.cos(GD.ang)));return n?bladeF2(sI/n,sT/n,W,50*DEG,km):0}

