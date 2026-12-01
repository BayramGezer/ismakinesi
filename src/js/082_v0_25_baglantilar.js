/* ---------- v0.25 bağlantılar ---------- */
// şev sınırı: gevşekte tanφ + c/(γ·1 m); sağlamda kohezyonun taşıdığı kritik duvar yüksekliği Hc = 4c/γ·tan(45+φ/2) (kısa süreli, ×0.25 güvenlik)
function reposeT(k){const P=props(k),g=P.rho*GRAV,tp=Math.tan(P.phi);if(!P.intact)return Math.min(1.5,tp+P.c/(g*1.0));
  const Hc=0.25*4*P.c/g*Math.tan(Math.PI/4+P.phi/2);return Math.max(tp,Hc/DX)}
function trackRutsEx(vl,vr,dt,w){trackRuts(ex.x,ex.z,ex.yaw,1.15*EXSC,1.8*EXSC,vl,vr,dt,w,21000*EXSC**3+ex.load*rhoL(ex.mf||0))}
ex.tip=0;ex.tipV=0;ex.over=false;
// bilerek malzeme ekleyen/çıkaran olaylar: önce-sonra pencere ölçümüyle deftere yazılır
function winAt(x,z,r){const ci=v=>Math.round((v+HALF)/DX),R=Math.ceil(r/DX);return[Math.max(1,ci(x)-R),Math.min(N-2,ci(x)+R),Math.max(1,ci(z)-R),Math.min(N-2,ci(z)+R)]}
function ledWrap(name,fn,win){return function(...a){const W=win(...a);if(!W)return fn.apply(this,a);const m0=massGrid(...W)+massDEM()+massPend();const r=fn.apply(this,a);const m1=massGrid(...W)+massDEM()+massPend();if(Math.abs(m1-m0)>1)ledAdd(name,m1-m0);return r}}
asBreak=ledWrap('asfalt/beton kırma',asBreak,(k0,wx,wz)=>winAt(wx,wz,2.5));
rubble=ledWrap('bina molozu',rubble,n=>winAt(FB.x[n],FB.z[n],2));
blastHoles=ledWrap('patlatma',blastHoles,list=>{if(!list||!list.length)return null;let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(const h of list){x0=Math.min(x0,h.x);x1=Math.max(x1,h.x);z0=Math.min(z0,h.z);z1=Math.max(z1,h.z)}const W=winAt((x0+x1)/2,(z0+z1)/2,Math.max(x1-x0,z1-z0)/2+6);return W});
hammerBlow=ledWrap('kırıcı',hammerBlow,()=>{tmp.copy(HAMPT.l).applyMatrix4(bkG.matrixWorld);return winAt(tmp.x,tmp.z,2)});
holeAt=ledWrap('kök çukuru/sondaj',holeAt,(x,z,dep,r)=>winAt(x,z,r+1));
{const b=$('bFiz');if(b)b.onclick=e=>{e.stopPropagation();menuClose&&menuClose();fizToggle()};const r=$('bRight');if(r)r.onclick=e=>{e.stopPropagation();menuClose&&menuClose();exRight()}}
function liInit(){for(let k=0;k<N*N;k++)if(T.c[k]<0.5&&LI[k]<-1e8)LI[k]=Math.min(T.h[k],T.h0[k])}
liInit();
// dozer bıçağının önündeki yığın her adımda doğal şevine oturur (bıçak yüksekliğini aşan tepe oluşmaz)
{const _dz0=dzSoil;dzSoil=function(dt){const r=_dz0(dt);_p1.set(4.6,0,0);dzG.localToWorld(_p1);const ci=Math.round((_p1.x+HALF)/DX),cj=Math.round((_p1.z+HALF)/DX);T.relax(2,ci-14,ci+14,cj-14,cj+14);return r}}
// çakıl ve kırılmış taş itilirken ayrık parçacık gibi davranır: itilen hacmin bir kısmı yuvarlanan topaklara dönüşür (hacim korunur)
{const _pd0=pushDep;pushDep=function(x,z,dx,dz,vol,mf){const kd=mKind(mf);if((kd===3||kd===4)&&DM.n<700&&vol>0.01&&Math.random()<0.5){let v=vol*0.35;const m=Math.hypot(dx,dz)||1;
    while(v>0.002){const r=0.06+0.08*Math.random(),vr=volR(r);if(vr>v)break;if(addChunk(x+dx/m*0.6+(Math.random()-.5)*0.6,T.sample(x,z)+r+0.15,z+dz/m*0.6+(Math.random()-.5)*0.6,mf,dx/m*1.2,0.6,dz/m*1.2,r,0)<0)break;v-=vr;vol-=vr}}
  return _pd0(x,z,dx,dz,vol,mf)}}
// moloz yere düştüğü yerde doğal şevine oturur (tek hücrede kule gibi yığılmaz)
{const _rb=rubble;rubble=function(n){const x=FB.x[n],z=FB.z[n],r=_rb(n);const ci=Math.round((x+HALF)/DX),cj=Math.round((z+HALF)/DX);T.relax(3,ci-8,ci+8,cj-8,cj+8);return r}}

