/* ---------- 1) Derin kazı: kovanın önüne itilen toprak yüzeye çıkmaz ----------
   Yükseklik haritasında T.deposit sütunun TEPESİNE ekler. Kova dolu (ya da toprak kovaya girmiyor) iken 2 m derinde ilerleyince kesilen toprak
   önündeki henüz kazılmamış sütunun tepesine, yani 2 m yukarıda yüzeye bırakılıyordu. Gerçekte dolu kova, önü sağlam duvarken toprağı
   o duvarın içine itemez (önündeki sütun kesim kotundan 0.9 m'den yüksekse): dişler kesmez, kova duvara dayanır (direnç). Yukarı (kapatma/kaldırma) hareketinde toprağı almayan kovanın üstündeki toprak
   kesilip öne taşınmaz; kova içinden geçerken yerinde kalır. Önü açıksa (hendek tabanı, düşük yığın) eskisi gibi önüne iter. */
var DEPY={blk:0,up:0,side:0,inb:0,roof:0,press:0,noPress:true};const BLK={F:new V3(),P:new V3(),w:0,n:0};
function pushBlocked(wx,wz,vx,vz,ty){let hx=vx,hz=vz,m=Math.hypot(hx,hz);if(m<0.05){hx=wx-ex.x;hz=wz-ex.z;m=Math.hypot(hx,hz)||1}hx/=m;hz/=m;
  let hi=0,n=0;for(const f of[0.75,1.25]){const q=T.near(wx+hx*DX*f*1.6,wz+hz*DX*f*1.6);if(q<0)continue;n++;if(T.h[q]>ty+0.9)hi++}return n>0&&hi===n}
var FORCEIN=false;
function digGuard(k,ty,rem,vx,vy,vz,wx,wz,atk,up_){FORCEIN=false;if(DEPY.off)return false;const vn=vx*nO.x+vy*nO.y+vz*nO.z,intoB=(vn>0.05||atk>0.15)&&ex.fullT<=0;if(intoB)return false;
  if(!pushBlocked(wx,wz,vx,vz,ty))return false;
  // önü kapalı (toprağın altındayız): kesilen toprak yüzeye çıkamaz, kovanın üstüne/içine sıkışır (kaldırınca ağız kenarından hendeğe dökülür).
  // Kova taşma sınırını (geometrik hacmin 1.5 katı) aşarsa dişler kesemez, kova duvara dayanır.
  const fullV=polyArea(SHELL)*EXSC*EXSC*BKW*EXSC;
  if(CUTACC<fullV*1.5){FORCEIN=true;DEPY.inb+=rem*DX*DX;return false}
  // kaldırma / kapatma (kaçış) hareketinde kova toprağın içinden geçer: kesmez, toprağı taşımaz, duvar kuvveti uygulanmaz
  const sp0=Math.hypot(vx,vy,vz);if(vy>0.1*sp0||(ex.u&&(Math.abs(ex.u.bucket)>0.1||ex.u.boom>0.1))){DEPY.up+=rem*DX*DX;return true}
  const pv=Math.min(rem,0.15)*DX*DX*0.6;CUT.V+=pv;CUT.S+=pv*sigAt(k);DEPY.blk+=rem*DX*DX;
  // tıka basa dolu kova ağzı duvara dayanır: pasif toprak basıncı (diş başına ~0.25 m genişlik × en çok 1 m yüz) hareketin karşısına, hidroliğe
  const sp=Math.hypot(vx,vy,vz);if(!DEPY.noBF&&sp>1e-3&&BLK.n<40){const P=props(k),Kp=Math.tan(Math.PI/4+P.phi/2)**2,z=Math.min(1.5,Math.max(0.2,T.h[k]-ty)),q=P.rho*GRAV*z*Kp+2*P.c*Math.sqrt(Kp),f=q*0.25*Math.min(1,rem+0.3)*EXSC*EXSC;
    BLK.F.x-=vx/sp*f;BLK.F.y-=vy/sp*f;BLK.F.z-=vz/sp*f;BLK.P.x+=wx*f;BLK.P.y+=ty*f;BLK.P.z+=wz*f;BLK.w+=f;BLK.n++}
  return true}
function roofBreak(){let n=0;for(const p of PLOW){if(p.f!==bkG)continue;tmp.copy(p.l).applyMatrix4(bkG.matrixWorld);const k=T.near(tmp.x,tmp.z);if(k<0||VB[k]<-1e8)continue;
    if(tmp.y>VT[k]-0.05&&tmp.y<T.h[k]&&T.h[k]-VT[k]<2.5){ovCollapse(k);n++}}if(n){DEPY.roof+=n;if(!roofBreak.t||performance.now()-roofBreak.t>4000){roofBreak.t=performance.now();toast('Kova oyuğun tavanını kırdı')}}return n>0}
// kova sırtının gevşek toprağı yana itmesi: yandaki sütun buradan çok yüksekse (hendek duvarı) toprak duvarın tepesine taşınmaz
// kova sırtı gevşek toprağa aşağı doğru bastırıyorsa toprak yana itilip çukur açılmaz: sıkışır ve taşıma gücüyle direnir (bodyForce2), yetmezse makinenin önü kalkar
function sideBlocked(wx,wz,hs,vx,vy,vz){if(DEPY.off)return false;PRESSF=!DEPY.noPress&&vy!==undefined&&vy<-0.5*Math.hypot(vx,vy,vz)&&ex.u&&ex.u.boom<-0.1;if(PRESSF)DEPY.press++;if(DEPY.noSide)return false;const q=T.near(wx+_l.x*0.75,wz+_l.z*0.75);if(q>=0&&T.h[q]>hs+1.0){DEPY.side++;return true}return false}

