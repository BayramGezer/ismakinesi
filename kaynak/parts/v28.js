/* ==================== v0.29: derin kazıda itilen toprak, ağaç devirme + kök sesi, uzun çamlar, tomruk kıskacı, tomruk dorsesi ==================== */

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

/* ---------- 2) Ağaç devirme: ekskavatörün bomu, kolu, kovası ve üst yapısı gövdeye yandan bastırınca ağaç eğilir, kökleri kopunca devrilir ----------
   Temas noktası gövdeyi yarıçapı kadar itecek kadar ağaç kök plakası etrafında döner (eğim = batma / temas yüksekliği): yüksekten itmek
   kolaydır (kaldıraç). Eğim ~6–9°'yi (kalın ağaçta daha çok) geçince kök plakası kopar: kök kırılma sesi, ağaç itilen yöne devrilir. */
const EXTC=[];
{const add=(f,x,y,z)=>EXTC.push({f,l:new V3(x,y,z),p:new V3(),ok:false});
  const edge=(P,f,zz)=>{for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length];for(const t of[0,0.5])for(const z of zz)add(f,a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,z)}};
  edge(BOOMP,boomG,[-0.38,0.38]);edge(ARMP,armG,[-0.32,0.32]);
  for(const p of SHELL)for(const z of[-0.62,0,0.62])add(bkG,p[0],p[1],z);
  for(const[x,y]of[[-2.45,0.7],[-2.45,1.5],[-1.4,1.2],[0,1.2],[1.1,1.2]])for(const z of[-1.3,0,1.3])add(upper,x,y,z)}
const _tcw=new V3(),_tcd=new V3();var TPUSH={n:0,fell:0};
function exTreeStep(dt){YDt+=dt;if(!ACT.ex||!TRE.n)return;for(const p of EXTC){
    _tcw.copy(p.l).applyMatrix4(p.f.matrixWorld);if(!p.ok){p.p.copy(_tcw);p.ok=true;continue}_tcd.subVectors(_tcw,p.p);p.p.copy(_tcw);
    if(_tcd.x*_tcd.x+_tcd.z*_tcd.z<1e-8||_tcd.lengthSq()>1)continue;treePush(_tcw.x,_tcw.y,_tcw.z,_tcd.x,_tcd.z)}}
function treePush(x,y,z,mx,mz){tgNear(x,z,i=>{if(TRE.st[i]!==0)return;const s=TRE.s[i],yb=TRE.y[i]-0.2,hh=y-yb,Ht=TH0*s;if(hh<0.15||hh>Ht)return;
  const th=TRE.th[i],cx=TRE.x[i]+TRE.dx[i]*Math.sin(th)*hh,cz=TRE.z[i]+TRE.dz[i]*Math.sin(th)*hh,ddx=cx-x,ddz=cz-z,d=Math.hypot(ddx,ddz),rr=s*(0.3-0.18*hh/Ht)+0.2;
  if(d>=rr||mx*ddx+mz*ddz<=0)return;
  const ux=ddx/(d||1),uz=ddz/(d||1);if(th<0.02){TRE.dx[i]=ux;TRE.dz[i]=uz}else{const bx=TRE.dx[i]+ux*0.2,bz=TRE.dz[i]+uz*0.2,bm=Math.hypot(bx,bz)||1;TRE.dx[i]=bx/bm;TRE.dz[i]=bz/bm}
  const dth=(rr-d)/Math.max(0.8,hh);TRE.th[i]=th+dth;TRE.dirty=true;treeMat(i);TPUSH.n++;
  if(dth>0.001)SND.creak(Math.min(1,dth*60));
  if(TRE.th[i]>0.1+0.05*s){TRE.st[i]=1;TRE.om[i]=0.35;TRE.root[i]=1;SND.roots();shk(MACH,(Math.random()-.5)*0.02,(Math.random()-.5)*0.02,0.01);TPUSH.fell++;
    if(!treePush.t||performance.now()-treePush.t>6000){treePush.t=performance.now();toast('Kökleri koptu, ağaç devriliyor')}}})}
SND.roots=()=>{if(!sndOK()||!sndRate('rt',500))return;const t=AU.ctx.currentTime;
  for(let i=0;i<11;i++){const tt=t+Math.random()*0.8;nburst(tt,0.03+Math.random()*0.06,0.22+Math.random()*0.25,'bandpass',1400+Math.random()*2800,800,2.5)} // lif ve kök kopmaları (çatırtı)
  nburst(t+0.04,1.0,0.32,'lowpass',420,70,0.8);osc(t,0.7,0.35,68,32);           // kök plakasının topraktan yırtılması
  osc(t+0.12,0.6,0.07,170,95,'sawtooth')};                                  // gövde gıcırtısı
SND.creak=a=>{if(!sndOK()||!sndRate('cr',220))return;const t=AU.ctx.currentTime;osc(t,0.28,0.045*a+0.01,130+Math.random()*70,85,'sawtooth');if(Math.random()<0.6)nburst(t+Math.random()*0.1,0.05,0.1*a+0.03,'bandpass',2400,1500,3)};

/* devrilmiş ağacı tomruklara ayır (dallar budanır, gövde 4 m'lik parçalara) */
function treeLogs(i,gx,gz){const s=TRE.s[i],ls=0.7+0.3*s,L=4.2*ls,n=Math.max(1,Math.floor(TH0*s*0.8/L)),a=Math.atan2(-TRE.dz[i],TRE.dx[i]),out=[];
  for(let q=0;q<n;q++){const f=0.7+L*(q+0.5),x=TRE.x[i]+TRE.dx[i]*f,z=TRE.z[i]+TRE.dz[i]*f,l={x,z,y:T.sample(x,z)+0.2,a,s:ls};TRE.logs.push(l);out.push(l)}
  if(TRE.root[i])rbAdd(TRE.x[i]-TRE.dx[i]*0.3,TRE.z[i]-TRE.dz[i]*0.3,s,TRE.r[i]);
  TRE.st[i]=3;treeMat(i);treesUpd();ECO.wood=(ECO.wood||0)+1;dust(TRE.x[i]+TRE.dx[i]*3,TRE.y[i]+0.5,TRE.z[i]+TRE.dz[i]*3,0.7);SND.crack();return out}

/* ---------- 3) Tomruk kıskacı (döner başlı, iki çeneli) ----------
   Kova mafsalı kıskacın açısını verir (← →), çeneler Space (dokunmatik: Kıskaç), döner başlık R / F. Çeneler kapanırken boğazdaki tomruklar
   (en çok 4) ve devrilmiş ağaçlar tutulur — devrilmiş ağaç tutulunca budanıp tomruklanır. Açınca tomruklar altlarındaki zemine,
   başka tomrukların üstüne ya da tomruk dorsesinin yataklarına düşer. Tutulan yük hidroliğe ağırlık olarak biner. */
// kova grubunun çocuğu değil (kova fiziği bkG altındaki nesnelerden etkilenmesin): her adımda kova mafsalının dünya matrisini izler
const grapG=new THREE.Group();scene.add(grapG);grapG.visible=false;grapG.matrixAutoUpdate=false;const grRot=new THREE.Group();grRot.position.set(0.78,0.31,0);grapG.add(grRot);const GRJ=[];
{const DK=DARK,ST=STEEL;
  for(const s of[-1,1])ext([[-0.16,-0.1],[-0.24,0.36],[0.3,0.6],[0.36,0.06]],0.05,ST,grapG,s*0.22,0.01);
  box(0.35,0.42,0.42,YEL,grapG,0.32,0.31,0);cyl(0.2,0.24,DK,grapG,0.62,0.31,0,'x',16);
  box(0.26,0.34,0.62,YEL,grRot,0.12,0,0);cyl(0.06,0.7,ST,grRot,0.18,0,0,'z',10);
  for(const sg of[-1,1]){const j=new THREE.Group();j.position.set(0.2,sg*0.1,0);grRot.add(j);
    const P=[[0,0],[0.32,0.16*sg],[0.75,0.24*sg],[1.05,0.12*sg],[1.16,-0.03*sg],[1.02,0.04*sg],[0.72,0.13*sg],[0.32,0.05*sg],[0.04,-0.07*sg]];
    const Q=sg>0?P:P.slice().reverse();for(const z of[-0.27,0.27])ext(Q,0.07,ST,j,z,0.01);box(0.12,0.1,0.62,ST,j,0.75,0.2*sg,0);
    cyl(0.04,0.42,ST,j,0.35,0.12*sg,0,'x',8).rotation.z=Math.PI/2+sg*0.35;GRJ.push({g:j,s:sg})}
  outline(grapG)}
ex.gj=1;ex.gjT=1;ex.grot=0;const GRB={held:[],mass:0};
const GRTH=new V3(1.02,0,0);const _gw=new V3(),_ga=new V3(),_gl=new V3();
function toolMass(){return ex.tool==='hammer'?1900:ex.tool==='grapple'?950+GRB.mass:780}
function grapToggle(){if(ex.tool!=='grapple')return;ex.gjT=ex.gjT>0.5?0:1}
function logLen(l){return 4.2*l.s}
function logMass(l){return Math.PI*0.18*0.18*logLen(l)*850}
function logSegDist(px,py,pz,l){const L=logLen(l)/2,ax=Math.cos(l.a),az=-Math.sin(l.a),dx=px-l.x,dz=pz-l.z,t=Math.max(-L,Math.min(L,dx*ax+dz*az));return Math.hypot(dx-ax*t,py-l.y,dz-az*t)}
function grapGrab(){_gw.copy(GRTH).applyMatrix4(grRot.matrixWorld);const held=new Set(GRB.held.map(h=>h.l));
  // devrilmiş ağaç: önce tomrukla
  tgNear(_gw.x,_gw.z,i=>{if(TRE.st[i]!==2)return;const s=TRE.s[i],L=TH0*s,dx=_gw.x-TRE.x[i],dz=_gw.z-TRE.z[i],t=Math.max(0,Math.min(L,dx*TRE.dx[i]+dz*TRE.dz[i])),ex_=dx-TRE.dx[i]*t,ez=dz-TRE.dz[i]*t;
    if(Math.hypot(ex_,ez)<0.7&&_gw.y<TRE.y[i]+1.6&&_gw.y>TRE.y[i]-0.6){treeLogs(i);toast('Ağaç budanıp tomruklandı')}});
  const cand=[];for(const l of TRE.logs){if(held.has(l))continue;const d=logSegDist(_gw.x,_gw.y,_gw.z,l);if(d<0.62)cand.push([d,l])}
  cand.sort((a,b)=>a[0]-b[0]);const OFF=[[0,0],[-0.3,0.19],[-0.3,-0.19],[-0.58,0]];
  for(const[,l]of cand){if(GRB.held.length>=4)break;const o=OFF[GRB.held.length];
    _ga.set(Math.cos(l.a),0,-Math.sin(l.a));_gl.copy(_ga).transformDirection(_m4.copy(grRot.matrixWorld).invert());
    // tomruk ekseni çenelerin kapandığı düzleme dik (yerel z) ya da ona en yakın yönde tutulur
    const sgn=_gl.z>=0?1:-1;GRB.held.push({l,lc:new V3(GRTH.x+o[0],o[1],0),la:new V3(0,0,sgn)});delete l.tr}
  if(cand.length){SND.thud();grapMass();toast(GRB.held.length+' tomruk tutuldu')}}
const _m4=new THREE.Matrix4();
function grapMass(){GRB.mass=GRB.held.reduce((a,h)=>a+logMass(h.l),0)}
function grapRelease(){if(!GRB.held.length)return;const rel=GRB.held.map(h=>h.l);GRB.held.length=0;grapMass();
  rel.sort((a,b)=>a.y-b.y);const sk=new Set(rel);for(const l of rel){sk.delete(l);l.y=logRest(l,sk);lgTake(l)}logDraw();SND.thud()}
function grapFollow(){grapG.matrix.copy(bkG.matrixWorld);grapG.matrixWorldNeedsUpdate=true;grapG.updateMatrixWorld(true)}
function grapStep(dt,u){if(ex.tool!=='grapple'){return}grapFollow();
  const r=(keys.KeyR?1:0)-(keys.KeyF?1:0)+(TCH.grL?1:0)-(TCH.grR?1:0);ex.grot+=r*1.1*dt;
  const g0=ex.gj;ex.gj+=Math.max(-1.6*dt,Math.min(1.6*dt,ex.gjT-ex.gj));
  if(g0>=0.35&&ex.gj<0.35)grapGrab();if(g0<=0.5&&ex.gj>0.5)grapRelease();
  grRot.rotation.x=ex.grot;for(const j of GRJ)j.g.rotation.z=j.s*(-0.15+ex.gj*0.85);
  grapFollow();if(GRB.held.length){for(const h of GRB.held){_gw.copy(h.lc).applyMatrix4(grRot.matrixWorld);_ga.copy(h.la).transformDirection(grRot.matrixWorld);
      h.l.x=_gw.x;h.l.y=_gw.y;h.l.z=_gw.z;h.l.a=Math.atan2(-_ga.z,_ga.x)}logDraw()}}
// bırakılan tomruğun duracağı kot: zemin, tomruk dorsesi yatakları, alttaki tomruklar
function logRest(l,skip){const L=logLen(l)/2,ax=Math.cos(l.a),az=-Math.sin(l.a);let y=-1e9;
  for(const f of[-0.85,0,0.85]){const x=l.x+ax*L*f,z=l.z+az*L*f;y=Math.max(y,T.sample(x,z)+0.18);const d=lgDeck(x,z);if(d>-1e8)y=Math.max(y,d+0.2)}
  for(let it=0;it<3;it++){let up=false;for(const o of TRE.logs){if(o===l||(skip&&skip.has(o))||GRB.held.some(h=>h.l===o))continue;if(o.y>y+0.1||o.y<y-0.6)continue;
      const dx=l.x-o.x,dz=l.z-o.z,oax=Math.cos(o.a),oaz=-Math.sin(o.a),al=dx*oax+dz*oaz,pp=Math.abs(-dx*oaz+dz*oax),par=Math.abs(ax*oax+az*oaz);
      const reach=par>0.7?(logLen(o)/2+L*0.6):logLen(o)/2+0.25,wid=par>0.7?0.34:L*0.9;
      if(Math.abs(al)<reach&&pp<wid&&o.y+0.34>y){y=o.y+0.34;up=true}}if(!up)break}
  return y}

/* ---------- 4) Tomruk dorsesi: çekiciden lowbed ayrılıp tomruk dorsesi takılabilir (O / dokunmatik: Dorse) ---------- */
// ölçüler: kingpin → arka boji 8.6 m, yatak (bunk) üst kotu 1.55 m, 4 yatak, iki yanda dikmeler (2.1 m), 2 aks
const LG_L=8.6,LG_DH=1.55,LG_B0=-1.3,LG_B1=-11.0,LG_HW=1.25;
var TRL={att:"low"},LGD={Kx:6,Kz:-46,Rx:14.6,Rz:-46,t:0,c:1,s:0,gK:0,gR:0,tp:0,wr:0,init:false};
const logT=new THREE.Group();logT.rotation.order='YZX';scene.add(logT);logT.visible=false;const LGW=[];let LGLEG=null;
{const DK=M('#33363c'),RD=M('#c22f22'),ST=STEEL;
  box(10.6,0.28,0.9,DK,logT,-5.7,1.35,0);for(const s of[-1,1])box(10.6,0.22,0.12,DK,logT,-5.7,1.35,s*0.5);
  box(1.8,0.12,1.6,DK,logT,-0.6,1.3,0);cyl(0.45,0.06,DK,logT,0,1.27,0,null,14);
  // ön siper (tomruk kayması için)
  box(0.18,1.9,2.4,RD,logT,-1.05,LG_DH+0.95,0);for(let i=0;i<4;i++)box(0.2,0.08,2.3,DK,logT,-1.12,LG_DH+0.2+i*0.45,0);
  for(const x of[-2.2,-4.6,-7.2,-9.9]){box(0.28,0.22,LG_HW*2,RD,logT,x,LG_DH-0.11,0);for(const s of[-1,1]){box(0.12,2.1,0.12,RD,logT,x,LG_DH+1.05,s*(LG_HW-0.06));box(0.2,0.12,0.2,DK,logT,x,LG_DH+2.1,s*(LG_HW-0.06))}}
  for(const x of[-8.0,-9.3])for(const s of[-1,1]){const wg=new THREE.Group();wg.position.set(x,0.52,s*0.95);logT.add(wg);const sp=new THREE.Group();wg.add(sp);cyl(0.52,0.62,RUBBER,sp,0,0,0,'z',16);cyl(0.28,0.64,ST,sp,0,0,0,'z',10);LGW.push(sp)}
  for(const s of[-1,1])box(2.4,0.06,0.7,DK,logT,-8.65,1.15,s*0.95);
  for(const s of[-1,1]){const t=box(0.05,0.15,0.3,M('#d32f2f',0,0,{emissive:lin('#a00000'),emissiveIntensity:0.5}),logT,-11.0,1.25,s*1.0);t.noOutline=true}
  // ayaklar (dorse ayrılınca iner)
  LGLEG=new THREE.Group();logT.add(LGLEG);for(const s of[-1,1]){box(0.14,1.15,0.14,DK,LGLEG,-1.7,0.63,s*0.75);box(0.35,0.06,0.35,DK,LGLEG,-1.7,0.04,s*0.75)}
  outline(logT)}
function lgInitAt(x,z,t){LGD.Kx=x;LGD.Kz=z;LGD.t=t;LGD.Rx=x-Math.cos(t)*LG_L;LGD.Rz=z+Math.sin(t)*LG_L;LGD.init=true;lgGeom()}
function lgGeom(){LGD.c=Math.cos(LGD.t);LGD.s=Math.sin(LGD.t);LGD.gK=rawS(LGD.Kx,LGD.Kz);LGD.gR=rawS(LGD.Rx,LGD.Rz);LGD.tp=(LGD.gK-LGD.gR)/LG_L}
function lgUpd(v){const[kx,kz]=lbFrame(v);let dx=kx-LGD.Rx,dz=kz-LGD.Rz,d=Math.hypot(dx,dz)||1;if(Math.abs(d-LG_L)>1.5){const c=Math.cos(v.yaw),s=Math.sin(v.yaw);LGD.Rx=kx-c*LG_L;LGD.Rz=kz+s*LG_L;dx=kx-LGD.Rx;dz=kz-LGD.Rz;d=LG_L}
  LGD.Rx=kx-dx/d*LG_L;LGD.Rz=kz-dz/d*LG_L;let t=Math.atan2(-(kz-LGD.Rz),kx-LGD.Rx),a=t-v.yaw;while(a>Math.PI)a-=2*Math.PI;while(a<-Math.PI)a+=2*Math.PI;
  if(Math.abs(a)>1.35){a=Math.sign(a)*1.35;t=v.yaw+a;LGD.Rx=kx-Math.cos(t)*LG_L;LGD.Rz=kz+Math.sin(t)*LG_L}LGD.Kx=kx;LGD.Kz=kz;LGD.t=t;lgGeom()}
function lgPose(){if(!LGD.init)lgInitAt(LGP0[0],LGP0[1],LGP0[2]);logT.visible=!!ACT.lb;logT.position.set(LGD.Kx,LGD.gK,LGD.Kz);logT.rotation.set(0,LGD.t,Math.atan(LGD.tp));
  for(const w of LGW)w.rotation.z=-LGD.wr;LGLEG.visible=TRL.att!=='log'}
const LGP0=[6,-46,Math.PI];
function lgLocal(x,z){const dx=x-LGD.Kx,dz=z-LGD.Kz;return[dx*LGD.c-dz*LGD.s,dx*LGD.s+dz*LGD.c]}
function lgDeck(x,z){if(!ACT.lb||!LGD.init)return -1e9;const[lx,lz]=lgLocal(x,z);if(lx>LG_B0||lx<LG_B1||Math.abs(lz)>LG_HW)return -1e9;return LGD.gK+LG_DH+0.03+lx*LGD.tp}
// dorse yataklarına bırakılan tomruk dorseyle taşınır
function lgTake(l){const[lx,lz]=lgLocal(l.x,l.z);if(lx>LG_B0+0.3||lx<LG_B1-0.3||Math.abs(lz)>LG_HW+0.1){delete l.tr;return}
  l.tr=[lx,lz,l.y-(LGD.gK+LG_DH+lx*LGD.tp),l.a-LGD.t]}
function lgCarry(){let moved=false,m=0;for(const l of TRE.logs){if(!l.tr)continue;const[lx,lz,ly,la]=l.tr;l.x=LGD.Kx+lx*LGD.c+lz*LGD.s;l.z=LGD.Kz-lx*LGD.s+lz*LGD.c;l.y=LGD.gK+LG_DH+lx*LGD.tp+ly;l.a=LGD.t+la;moved=true;m+=logMass(l)}
  if(moved)logDraw();return m}
// çekici: römork yoksa yalnız çekici; lowbed eski davranış; tomruk dorsesi kendi kinematiği
function trlTool(v,u,dt){if(TRL.att==='low')return lbTool(v,u,dt);
  if(Math.abs(u.ax)>0.1&&!trlTool.w){trlTool.w=1;toast(TRL.att==='log'?'Tomruk dorsesinde rampa yok':'Dorse takılı değil')}else if(Math.abs(u.ax)<=0.1)trlTool.w=0;
  v.cargo=[];if(TRL.att==='log'){const R0x=LGD.Rx,R0z=LGD.Rz;lgUpd(v);LGD.wr+=Math.hypot(LGD.Rx-R0x,LGD.Rz-R0z)/0.52*Math.sign(v.v||1);v.M=14000+7500+lgCarry()}else v.M=14000;lgPose()}
function trlCouple(){const v=VEH.lb;if(!v||MACH!=='lb')return;if(Math.abs(v.v)>0.4){toast('Dorse için önce dur');return}
  if(TRL.att){const was=TRL.att;TRL.att=null;lgPose();toast((was==='low'?'Lowbed':'Tomruk dorsesi')+' ayrıldı · başka dorsenin önüne geri geri yanaş ve O');return}
  const[kx,kz]=lbFrame(v),cand=[['low',LBD.Kx,LBD.Kz,LBD.t],['log',LGD.Kx,LGD.Kz,LGD.t]];let best=null,bd=1e9;
  for(const[id,x,z,t]of cand){const d=Math.hypot(kx-x,kz-z);let a=t-v.yaw;while(a>Math.PI)a-=2*Math.PI;while(a<-Math.PI)a+=2*Math.PI;if(d<2.2&&Math.abs(a)<0.6&&d<bd){bd=d;best=id}}
  if(!best){const dl=Math.hypot(kx-LBD.Kx,kz-LBD.Kz),dg=Math.hypot(kx-LGD.Kx,kz-LGD.Kz);toast('Beşinci teker dorse pimine uzak ('+Math.min(dl,dg).toFixed(1)+' m): dorsenin önüne düz, geri geri yanaş');return}
  TRL.att=best;if(best==='log'){lgUpd(v)}else{lbUpd(v)}SND.thud();toast((best==='low'?'Lowbed':'Tomruk dorsesi')+' takıldı')}
addEventListener('keydown',e=>{if(!started||e.repeat||WALK.on)return;if(e.code==='KeyO'&&MACH==='lb')trlCouple();if(e.code==='Space'&&MACH==='ex'&&ex.tool==='grapple')grapToggle()});
function trlLab(v){const n=TRE.logs.filter(l=>l.tr).length;return['Dorse',TRL.att==='log'?'tomruk dorsesi · '+n+' tomruk':'yok (yalnız çekici)',n/12,'O: dorse ayır / tak · tomruk dorsesine ekskavatör kıskacıyla yükle']}

/* ---------- v0.30: kovayla gevşek toprağa bastırınca makinenin önü kalkar ----------
   Gevşek toprakta kova sırtının taşıma tepkisi (bodyForce2) makinenin önünü kaldırmaya yeten kuvveti (devrilme kenarı etrafındaki
   ağırlık momenti / kol) aşarsa bom daha aşağı inmez; bom hareketi makinenin önünü kaldırır (sağlam zemindeki exContact mod 2 ile aynı). */
const _llr=new V3(),_llp=new V3();var LLIFT={n:0};
function looseFreq(px,pz){const dc=Math.cos(ex.swing),ds=Math.sin(ex.swing),L=EXSC*Math.min(2.3/Math.max(1e-3,Math.abs(dc)),1.62/Math.max(1e-3,Math.abs(ds)));
  _llr.set(dc,0,-ds).applyQuaternion(chassis.quaternion);_llr.y=0;_llr.normalize();_llp.copy(chassis.position).addScaledVector(_llr,-L);
  const d=(px-_llp.x)*_llr.x+(pz-_llp.z)*_llr.z;return d>0.3?Math.max(0,exMassMoment(_llp,_llr))/d:1e12}
function looseLift(prev,dt){if(ex.tool!=='bucket'||!ex.u||ex.u.boom>-0.1||BODYF.y<=1||TCUT>0)return;const db=prev[1]-ex.boom;if(db<=0)return;
  const Fq=looseFreq(BODYP.x,BODYP.z);if(BODYF.y<Fq*0.95)return;
  ex.boom=prev[1];ex.lift=Math.min(0.2,ex.lift+Math.min(0.15*dt,db*1.2));ex.liftHold=0.15;ex.lv=0;pose();LLIFT.n++}

// kova boşluğuna gevşek toprak ancak ağız kenarı toprağın içindeyse (toprak kenardan taşıp girebilir) alınır: ağzı yukarıda, sırtıyla bastırılan kova toprağı "yutmaz"
var RIMY=0,PRESSF=false;const _rim=new V3();function rimLow(){let y=1e9;for(const p of[SHELL[0],SHELL[SHELL.length-1]]){_rim.set(p[0],p[1],0).applyMatrix4(bkG.matrixWorld);y=Math.min(y,_rim.y)}return y}

/* v0.30 kova sırtı/tabanı ile bastırma: dişler kesmiyorken taban altındaki sağlam zemin en fazla ~5 cm göçer (basınç ampulü sıkışır),
   sonrası taşıma; kuvvet artarsa makinenin önü kalkar. Diş kesimi (TCUT) sürerken sınır yok. */
var YLD=new Map(),YDt=0;const YCAP=0.05;
function yCap(k){const e=YLD.get(k);return e&&YDt-e.t<2?Math.max(0,YCAP-e.d):YCAP}
function yAdd(k,r){const e=YLD.get(k);if(e&&YDt-e.t<2){e.d+=r;e.t=YDt}else YLD.set(k,{d:r,t:YDt});if(YLD.size>4000)YLD.clear()}
