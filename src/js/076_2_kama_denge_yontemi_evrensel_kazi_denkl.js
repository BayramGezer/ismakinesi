/* ---------- 2) Kama denge yöntemi (evrensel kazı denklemi, McKyes/Reece tipi) ----------
   Kesici yüz (diş/dudak) önündeki zemin kaması: ağırlık + üstteki ek yük (kova içindeki malzeme) + kayma düzleminde kohezyon ve sürtünme
   + yüzde yapışma ve çelik sürtünmesi + zemini hızlandırma (atalet). β (kayma açısı) toplam kuvveti en aza indirecek şekilde seçilir (pasif göçme).
   Girdi: d derinlik (m), w genişlik (m), al kesme açısı (rad), phi, del, c, ca (Pa), rho (kg/m³), q ek yük (Pa), v hız (m/s).
   Çıktı: kesici yüze etkiyen kuvvet [Fx (harekete karşı, +), Fy (+ yukarı)] (N), hareket düzleminde. */
function wedgeF(d,w,al,phi,del,c,ca,rho,q,v,out){const g=rho*GRAV,sa=Math.sin(al),ca_=Math.cos(al),cota=ca_/sa;
  const nbx=sa,nby=ca_,tbx=-ca_,tby=sa,td=Math.tan(del),tp=Math.tan(phi),Ca=ca*d*w/sa;let best=1e18,bx=0,by=0;
  for(let i=0;i<18;i++){const be=(6+i*4.5)*DEG,sb=Math.sin(be),cb=Math.cos(be),cotb=cb/sb;
    const W=g*w*d*d*(cota+cotb)/2+q*w*d*(cota+cotb),C=c*d*w/sb,A=rho*v*v*w*d*sa/Math.max(0.2,Math.sin(al+be));
    // P*(nb - td*tb) + R*(nf - tp*s) = (0,W) + Ca*tb + (C+A)*s ;  s=(cb,sb), nf=(-sb,cb)
    const a11=nbx-td*tbx,a21=nby-td*tby,a12=-sb-tp*cb,a22=cb-tp*sb,b1=Ca*tbx+(C+A)*cb,b2=W+Ca*tby+(C+A)*sb,det=a11*a22-a12*a21;if(Math.abs(det)<1e-9)continue;
    const P=(b1*a22-a12*b2)/det,R=(a11*b2-a21*b1)/det;if(P<0||R<0)continue;
    const fx=P*a11-Ca*tbx,fy=P*a21-Ca*tby;const f=Math.hypot(fx,fy);if(f<best){best=f;bx=fx;by=fy}}
  if(best>=1e17){out[0]=0;out[1]=0;return out}out[0]=bx;out[1]=-by;return out}   // bıçağa etkiyen = kamaya etkiyenin tersi (yatay: harekete karşı)
// hızlı özgül direnç (Pa): d=0.3 m, 60° kesme açısında birim genişlik ve derinlik başına kuvvet — dozer, greyder, shovel, kova sırtı bunu kullanır
const SIGC=new Map(),_wo=[0,0];
function digSig(k){const P=props(k),key=P.kind*1e6+(P.intact?5e5:0)+Math.round(P.c/500)*100+Math.round(P.phi/DEG)+Math.round(P.rho/50)*1e7;let s=SIGC.get(key);
  if(s===undefined){wedgeF(0.3,1,60*DEG,P.phi,P.del,P.c,P.c*0.5,P.rho,0,0,_wo);s=Math.hypot(_wo[0],_wo[1])/0.3;if(SIGC.size>4000)SIGC.clear();SIGC.set(key,s)}return s}

