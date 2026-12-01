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
function wallStep(dt){TCUT=Math.max(0,TCUT-dt);WCT+=dt;if(WCT<0.25)return;WCT=0;_p1.copy(TIP).applyMatrix4(bkG.matrixWorld);wallCheck(_p1.x,_p1.z,6*EXSC)}

