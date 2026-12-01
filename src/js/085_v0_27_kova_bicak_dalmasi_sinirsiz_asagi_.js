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
    const P=props(k),loc=false,tp=Math.tan(P.phi)*(loc?2/3:1),cB=P.c*(loc?2/3:1),ph=Math.atan(tp),Nq=Math.exp(Math.PI*tp)*Math.tan(Math.PI/4+ph/2)**2,Nc=(Nq-1)/Math.max(0.05,tp),Ng=2*(Nq+1)*tp,Kp=Math.tan(Math.PI/4+P.phi/2)**2;   // gevşek zeminde yerel kayma göçmesi (Terzaghi: tanφ'=⅔tanφ, c'=⅔c)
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
  if(BLK.w>0){BODYP.add(BLK.P);ws+=BLK.w;BODYF.add(BLK.F);BLK.F.set(0,0,0);BLK.P.set(0,0,0);BLK.w=0;BLK.n=0}
  if(ws>0)BODYP.divideScalar(ws);
  // tek adımda aşırı sıçramayı önle (zemin tepkisi silindir tahliyesiyle sınırlanır, burada yalnızca sayısal üst sınır)
  const L=BODYF.length(),Lm=2.5e6*EXSC**2;if(L>Lm)BODYF.multiplyScalar(Lm/L);
  BFDBG.n=nn;BFDBG.F=BODYF.length();BFDBG.mouth=fm}

/* dozer / greyder: bıçak önündeki kama (McKyes), gerçek kesme derinliği d = kesit alanı / bıçak genişliği */
var DZK=-1,DZKR=0,DZUND=0,GDK=-1,GDKR=0;const _dzw=[0,0];
function bladeCutF(A,W,al,k){if(k<0||A<=1e-4)return 0;const P=props(k),d=Math.min(2.2,A/W);wedgeF(d,W,al,P.phi,P.del,P.c,P.c*0.5,P.rho,0,0,_dzw);return Math.hypot(_dzw[0],_dzw[1])}

