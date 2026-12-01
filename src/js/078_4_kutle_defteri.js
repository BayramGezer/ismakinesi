/* ---------- 4) Kütle defteri ----------
   Izgara: sağlam sütun (katman yoğunluklarıyla) + gevşek katman (gevşek yoğunluk × sıkışma) ; topaklar ; kovalardaki/bekleyen malzeme ; kasalar.
   Bilerek eklenen/çıkarılan (tesis girişi, harita dışı, bina molozu, asfalt) ayrı sayaçta. */
var LED={src:0,sink:0,by:{}};
function ledAdd(kind,kg){LED.by[kind]=(LED.by[kind]||0)+kg;if(kg>0)LED.src+=kg;else LED.sink-=kg}
const REFZ=-14;
function bankCol(k,zt){if(zt<=REFZ)return 0;if(GPIT&&GPIT[k])return (zt-REFZ)*MAT[4].rb;const h0=T.h0[k];let m=0,z=REFZ;
  const seg=(a,b,r)=>{const lo=Math.max(a,z),hi=Math.min(b,zt);if(hi>lo)m+=(hi-lo)*r};
  const topB=h0>-1?h0-0.35:1e9;
  seg(-1e9,Math.min(WROCK,topB),MAT[3].rb);seg(WROCK,Math.min(SANDL,topB),MAT[2].rb);seg(SANDL,topB,MAT[1].rb);if(topB<1e8)seg(topB,1e9,MAT[0].rb);return m}
function itopL(k){if(T.c[k]>0.5)return T.h[k];const t=LI?LI[k]:-1e9;return t>-1e8?Math.min(t,T.h[k]):Math.min(T.h[k],T.h0[k])}
function massGrid(i0=1,i1=N-2,j0=1,j1=N-2){let m=0;const A=DX*DX;
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const k=j*N+i,it=itopL(k),h=VB&&VB[k]>-1e8?T.h[k]-(VT[k]-VB[k]):T.h[k];
    m+=bankCol(k,it);if(h>it)m+=(h-it)*rhoL(T.m[k])*(LD?LD[k]:1)}return m*A}
function massDEM(){let m=0;for(let i=0;i<DM.max;i++)if(DM.a[i])m+=DM.v[i]*rhoL(DM.mf[i]);return m}
function massBeds(){let m=0;for(const c of TRUCKS){const B=c.Bed;for(let k=0;k<B.h.length;k++)m+=(B.h[k]-B.b[k])*B.dx*B.dx*rhoL(B.m[k])}return m}
function massPend(){let m=CUTACC>0?CUTACC*rhoL(CUTMF/CUTACC):0;if(typeof DZACC!=='undefined'&&DZACC>0)m+=DZACC*rhoL(DZMF/DZACC);
  if(typeof SH!=='undefined'&&SH.load>0)m+=SH.load*rhoL(SH.mf||0);
  for(const id in VEH){const v=VEH[id];if(v&&v.load>0)m+=v.load*rhoL(v.mf||0);if(v&&v.acc>0)m+=v.acc*rhoL(v.mf||0)}return m}
function massLedger(win){const g=win?massGrid(...win):massGrid(),d=massDEM(),b=massBeds(),p=massPend();return{grid:g,dem:d,beds:b,pend:p,total:g+d+b+p,src:LED.src,sink:LED.sink}}

