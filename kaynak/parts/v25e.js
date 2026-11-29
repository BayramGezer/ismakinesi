/* ---------- v0.27: kova/bıçak dalması (sınırsız aşağı kazı) düzeltmesi + düzensiz kova yığını ----------
   Sorun: (1) kova sırtı sağlam zemine bastırınca birkaç cm'de "göçtü" sayılıp zemin gevşetiliyordu; gevşek toprağın aşağı yönde direnci
   yalnız üstündeki toprağın ağırlığıydı (K≈1) → kova gevşettiği toprağın içinde neredeyse dirençsiz batıyordu.
   (2) kova doluyken kesilen toprak yana itiliyordu ama direnç yalnız dişlerin dar kesitindeydi → dolu kova sınırsız iniyordu.
   (3) dozer/greyder kesme direnci kesit alanı 2.5/1.5 m²'de kırpılıyordu → hiç durmuyor, kendi kestiği çukura girip derinleşiyordu.
   Şimdi: kova gövdesinin her yüz parçası hareket yönündeki zemine (gevşek ya da sağlam) Terzaghi taşıma gücü (aşağı), Rankine pasif basınç (yatay),
   örtü ağırlığı (yukarı) ile karşılık görür; kova doluyken ağız düzlemi de kör yüz gibi davranır. Dozer/greyder: kama yöntemi, gerçek kesme derinliğiyle. */
const BKFACE=[];{const cx=0.6,cy=0.65;for(let i=0;i<SHELL.length-1;i++){const a=SHELL[i],b=SHELL[i+1];let nx=b[1]-a[1],ny=-(b[0]-a[0]);const l=Math.hypot(nx,ny);nx/=l;ny/=l;
    if(((a[0]+b[0])/2-cx)*nx+((a[1]+b[1])/2-cy)*ny<0){nx=-nx;ny=-ny}
    for(const t of[0.25,0.75])for(const z of[-0.4,0,0.4])BKFACE.push({l:new V3(a[0]+(b[0]-a[0])*t+nx*0.02,a[1]+(b[1]-a[1])*t+ny*0.02,z),n:new V3(nx,ny,0),A:l*0.5*BKW/3,m:0,p:new V3(),ok:false})}
  // ağız düzlemi (topuk–dudak kirişi): yalnız kova doluyken
  const K=SHELL[0],I=SHELL[SHELL.length-1];let nx=I[1]-K[1],ny=-(I[0]-K[0]);const l=Math.hypot(nx,ny);nx/=l;ny/=l;if(((K[0]+I[0])/2-cx)*nx+((K[1]+I[1])/2-cy)*ny<0){nx=-nx;ny=-ny}
  for(const t of[0.15,0.5,0.85])for(const z of[-0.4,0,0.4])BKFACE.push({l:new V3(K[0]+(I[0]-K[0])*t,K[1]+(I[1]-K[1])*t,z),n:new V3(nx,ny,0),A:l*BKW/9,m:1,p:new V3(),ok:false})}
const _bfw=new V3(),_bfn=new V3(),_bfm=new V3();var BFDBG={n:0,F:0,mouth:0},BF2M=7;
function bodyForce2(){BODYF.set(0,0,0);BODYP.set(0,0,0);let ws=0,nn=0,fm=0;if(ex.tool!=='bucket'){for(const p of BKFACE)p.ok=false;BFDBG.F=0;return}
  const full=ex.fullT>0,s2=EXSC*EXSC;
  for(const p of BKFACE){_bfw.copy(p.l).applyMatrix4(bkG.matrixWorld);const was=p.ok;_bfm.subVectors(_bfw,p.p);p.p.copy(_bfw);p.ok=true;
    const k=T.near(_bfw.x,_bfw.z);if(k<0)continue;const h=T.h[k];if(h<=_bfw.y)continue;
    const intact=T.c[k]>0.5,it=itopL(k);
    // sağlam zemine giren kabuk noktaları exContact'ta (göçme/kalkma/durma kararıyla) hesaplanır; burada gevşek katman ve dolu ağız
    if(!p.m&&(intact||_bfw.y<it-0.03))continue;
    let ml=was?_bfm.length():0;if(ml<1e-5){_bfm.copy(vdem);ml=_bfm.length();if(ml<1e-3)continue}_bfm.divideScalar(ml);
    _bfn.copy(p.n).transformDirection(bkG.matrixWorld);const push=_bfm.dot(_bfn);if(push<=0.05)continue;
    const P=props(k),loc=!intact&&!p.m,tp=Math.tan(P.phi)*(loc?2/3:1),cB=P.c*(loc?2/3:1),ph=Math.atan(tp),Nq=Math.exp(Math.PI*tp)*Math.tan(Math.PI/4+ph/2)**2,Nc=(Nq-1)/Math.max(0.05,tp),Ng=2*(Nq+1)*tp,Kp=Math.tan(Math.PI/4+P.phi/2)**2;   // gevşek zeminde yerel kayma göçmesi (Terzaghi: tanφ'=⅔tanφ, c'=⅔c)
    const z=Math.min(1.6,h-_bfw.y),g=P.rho*GRAV,B=0.6*EXSC;
    const qb=cB*Nc+g*z*Nq+0.5*g*B*Ng,          // aşağı: taşıma gücü
          qp=g*(z+0.15)*Kp+2*P.c*Math.sqrt(Kp),   // yatay: pasif basınç
          qu=g*z+P.c;                             // yukarı: örtü ağırlığı + kohezyon
    let f;if(!(BF2M&(p.m?(full?4:2):1)))continue;
    if(p.m&&!full){// boş kova ağzıyla aşağı dalma (yalnız düşey bileşen; normal sürüklemede diş kaması zaten hesaplanıyor): toprak kovaya girer; direnç yan plaka/dudak kenarlarının taşıma gücü + kova içindeki toprağın duvarlara sürtünmesi
      const fill=Math.min(1,CUTACC/Math.max(0.05,BKST.capEff||CAP)),tau=P.c*0.5+g*z*0.5*Math.tan(P.del);
      const dn=Math.max(0,-_bfm.y);f=dn*push*((P.c*Nc+g*z*Nq)*0.15/9+tau*4.0*fill/9+2*Math.min(z,1.4)*1.38*(P.c+0.5*g*z*Math.tan(P.phi))/9)*s2*Math.min(1,z/0.05)}   // + yan plakaların kestiği iki düşey kayma yüzeyi
    else if(p.m){// dolu kova ağzı: yalnız aşağı dalarken kör yüz (taşıma gücü); döndürme/sürüklemede ağızdaki malzeme kovayla birlikte döner, dudak keser
      const dn=Math.max(0,-_bfm.y-0.3)/0.7;f=dn*qb*p.A*s2*push*Math.min(1,z/0.05)}
    else{const dn=Math.max(0,-_bfm.y),up=Math.max(0,_bfm.y),q=dn*qb+up*qu+(1-dn-up)*qp;f=q*p.A*s2*push*Math.min(1,z/0.05)}
    if(f<1)continue;
    BODYF.addScaledVector(_bfm,-f);BODYP.addScaledVector(_bfw,f);ws+=f;nn++;if(p.m)fm+=f}
  if(ws>0)BODYP.divideScalar(ws);
  // tek adımda aşırı sıçramayı önle (zemin tepkisi silindir tahliyesiyle sınırlanır, burada yalnızca sayısal üst sınır)
  const L=BODYF.length(),Lm=2.5e6*EXSC**2;if(L>Lm)BODYF.multiplyScalar(Lm/L);
  BFDBG.n=nn;BFDBG.F=BODYF.length();BFDBG.mouth=fm}

/* dozer / greyder: bıçak önündeki kama (McKyes), gerçek kesme derinliği d = kesit alanı / bıçak genişliği */
var DZK=-1,DZKR=0,DZUND=0,GDK=-1,GDKR=0;const _dzw=[0,0];
function bladeCutF(A,W,al,k){if(k<0||A<=1e-4)return 0;const P=props(k),d=Math.min(2.2,A/W);wedgeF(d,W,al,P.phi,P.del,P.c,P.c*0.5,P.rho,0,0,_dzw);return Math.hypot(_dzw[0],_dzw[1])}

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

/* ---------- ince duvar / sütun duraylılığı (v0.27.1) ----------
   Diş yolları arasında ya da yan yana kazılan paslar arasında kalan 1–3 hücre (0.35–1 m) kalınlığındaki sağlam toprak dilimi,
   kohezyon sayesinde dik durabiliyordu (tam genişlikteki duvarlar için doğru: Hc = 4c/γ·tan(45+φ/2) ≈ 6 m) ama iki yanı boş ince bir dilim
   bu yükseklikte duramaz. Narinlik sınırı: H ≤ w·(1.2 + c/20 kPa), en çok 3 m; aşan üst kısım yerinde gevşer (kütle korunur) ve şevle yayılır. */
function loosenK(k,rem){const it=itopL(k);rem=Math.min(rem,it-T.b[k]-0.02);if(rem<=0.002)return 0;const sw=swOf(T.matF(k));
  if(T.c[k]>0.5){T.m[k]=T.matF(k);T.c[k]=0;LI[k]=T.h[k]-rem;LD[k]=1;T.h[k]+=rem*(sw-1)}
  else{const L0=T.h[k]-it,M0=L0*rhoL(T.m[k])*LD[k],mN=T.m[k];LI[k]=it-rem;T.h[k]+=rem*(sw-1);LD[k]=(M0+rem*sw*rhoL(mN))/((L0+rem*sw)*rhoL(mN))}
  T.touch(k);return rem}
var WCT=0,WCN=0;
function thinRun(i,j,di,dj,it){// aynı kotta kaç hücre devam ediyor, sonra dış yüzey kotu
  for(let m=1;m<=4;m++){const ii=i+di*m,jj=j+dj*m;if(ii<1||jj<1||ii>=N-1||jj>=N-1)return null;const kk=jj*N+ii;
    if(itopL(kk)<it-0.3)return[m-1,T.h[kk]]}return null}
function wallCheck(cx,cz,R){const ci=Math.round((cx-T.ox)/DX),cj=Math.round((cz-T.oz)/DX),r=Math.ceil(R/DX);let n=0,i0=1e9,i1=-1,j0=1e9,j1=-1;
  for(let j=Math.max(2,cj-r);j<=Math.min(N-3,cj+r);j++)for(let i=Math.max(2,ci-r);i<=Math.min(N-3,ci+r);i++){const k=j*N+i;
    if(VB[k]>-1e8||AS[k]||T.cc[k]>0)continue;const it=itopL(k);if(it-T.b[k]<0.3)continue;
    for(const[di,dj]of[[1,0],[0,1]]){const a=thinRun(i,j,di,dj,it);if(!a)continue;const b=thinRun(i,j,-di,-dj,it);if(!b)continue;
      const w=(a[0]+b[0]+1)*DX,base=Math.max(a[1],b[1]),H=it-base,c=props(k).c,Ha=Math.min(3,w*(1.2+c/20e3));
      if(H>Ha+0.05){if(loosenK(k,Math.min(H-Ha,0.6))>0){n++;i0=Math.min(i0,i);i1=Math.max(i1,i);j0=Math.min(j0,j);j1=Math.max(j1,j)}break}}}
  if(n){T.relax(6,i0-6,i1+6,j0-6,j1+6);WCN+=n}return n}
function wallStep(dt){WCT+=dt;if(WCT<0.25)return;WCT=0;_p1.copy(TIP).applyMatrix4(bkG.matrixWorld);wallCheck(_p1.x,_p1.z,6*EXSC)}
