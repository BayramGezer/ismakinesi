/* ==================== v0.45: ön yükleyici kovası — gerçek profil ve içinde biriken yük ====================
   Kova: 966 sınıfı genel amaçlı kova (3.0 m genişlik, yuvarlak dip, taşma koruyucu, cıvatalı kesici kenar).
   Yük: kova kesitinin içinde yerçekimine göre düzlenen yüzey (yarı doluyken düz, tepeleme dolunca kubbe) + yüzeyde topaklar.
   Kazı: kova gevşek yığına dalarken kovanın içine giren malzeme yüke geçer (dalış hızı ve kova toplama ile sınırlı);
   sağlam zeminde kesici kenar ince talaş alır (eski kesme modeli korunur). */
const WLB={W:2.96,lip:[1.05,-0.5],back:[-0.32,0.86]};
// kesit: arka plaka → yuvarlak dip → taban → kesici kenar (kova yerel x: ileri, y: yukarı)
WLB.prof=(()=>{const P=[[-0.32,0.86],[-0.31,0.42],[-0.30,0.0]],cx=0.16,cy=-0.04,r=0.46;for(let a=180;a<=270;a+=10){const t=a*Math.PI/180;P.push([cx+Math.cos(t)*r,cy+Math.sin(t)*r])}P.push([1.05,-0.5]);return P})();
WLB.sec=WLB.prof.slice();   // kapalı kesit: kesici kenardan arka üst kenara ağız çizgisiyle kapanır
function polyArea(P){let a=0;for(let i=0;i<P.length;i++){const p=P[i],q=P[(i+1)%P.length];a+=p[0]*q[1]-q[0]*p[1]}return Math.abs(a)/2}
WLB.A=polyArea(WLB.sec);WLB.struck=WLB.A*WLB.W;
// çokgeni n·p <= c yarı düzlemiyle kırp (Sutherland–Hodgman)
function polyClip(P,nx,ny,c){const out=[];for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],da=a[0]*nx+a[1]*ny-c,db=b[0]*nx+b[1]*ny-c;
  if(da<=0)out.push(a);if((da<0&&db>0)||(da>0&&db<0)){const t=da/(da-db);out.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}}return out}
function wlBucketBuild(v){const w=v.g.userData.wl,bk=w.bk;for(const o of[...bk.children])bk.remove(o);
  const Y=M('#f2b21b'),YD=M('#c98d0c'),P=WLB.prof,G=new THREE.Group();bk.add(G);
  for(let i=0;i<P.length-1;i++)seg(P[i],P[i+1],0.06,WLB.W,Y,G);                                     // kabuk
  for(const s of[-1,1]){const e=ext([...P,[0.92,-0.12],[0.42,0.52],[-0.1,0.98],[-0.32,0.98]],0.07,Y,G,s*(WLB.W/2+0.035)-0.035,0.012)}   // yan plakalar
  {const sg=box(0.06,0.42,WLB.W-0.2,Y,G,-0.24,1.12,0);sg.rotation.z=-0.32;for(const z of[-1.0,-0.33,0.33,1.0]){const r=box(0.22,0.4,0.05,YD,G,-0.33,1.08,z);r.rotation.z=-0.32}}   // taşma koruyucu
  box(0.24,0.055,WLB.W+0.04,STEEL,G,0.98,-0.505,0);for(let i=0;i<10;i++){const c=cyl(0.022,0.03,DARK,G,0.93,-0.47,-1.32+i*0.293,null,6);c.noOutline=true}   // kesici kenar + cıvatalar
  for(const s of[-1,1])box(0.32,0.06,0.1,STEEL,G,1.0,-0.48,s*(WLB.W/2-0.04));                       // köşe uçları
  box(0.1,0.34,WLB.W-0.3,YD,G,-0.38,0.95,0);for(const z of[-0.45,0.45]){box(0.32,0.34,0.1,DARK,G,-0.46,0.66,z);cyl(0.08,0.12,STEEL,G,-0.46,0.66,z,'z',10)}   // arka bağlantı kulakları
  for(const z of[-0.85,0.85])box(0.3,0.26,0.09,DARK,G,-0.46,0.0,z);
  const hm=TOON('#8a6a48'),heap=new THREE.Mesh(new THREE.BufferGeometry(),hm);heap.castShadow=true;heap.visible=false;bk.add(heap);
  const cl=new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1,0),TOON('#ffffff'),40);cl.castShadow=true;cl.frustumCulled=false;cl.visible=false;bk.add(cl);
  {const c=new THREE.Color(1,1,1);for(let i=0;i<40;i++)cl.setColorAt(i,c)}
  outline(G);w.heap=heap;w.hm=hm;w.cl=cl;w.hkey='';v.wlNew=true}
// yük yüzeyi: yerçekimi yönüne dik düzlem; tepeleme kubbesi ağız çizgisinin üstünde
const _wq=new THREE.Quaternion(),_wg=new V3();
function wlHeapPoly(v){const w=v.g.userData.wl;w.bk.getWorldQuaternion(_wq);_wg.set(0,-1,0).applyQuaternion(_wq.invert());let nx=-_wg.x,ny=-_wg.y;const nl=Math.hypot(nx,ny)||1;nx/=nl;ny/=nl;
  const L=v.load;if(L<0.02)return null;const A=Math.min(L,WLB.struck)/WLB.W;
  let lo=-3,hi=3;for(let it=0;it<22;it++){const c=(lo+hi)/2,a=polyArea(polyClip(WLB.sec,nx,ny,c));if(a<A)lo=c;else hi=c}
  let poly=polyClip(WLB.sec,nx,ny,(lo+hi)/2),surf=null;
  // yüzey kenarı: kırpma çizgisi üzerindeki iki nokta
  const c0=(lo+hi)/2,on=p=>Math.abs(p[0]*nx+p[1]*ny-c0)<1e-6;for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length];if(on(a)&&on(b)){surf=[a,b,i];break}}
  // tepeleme: ağız çizgisinin üstüne kubbe (fazla hacim parabol alanı olarak)
  const ex_=Math.max(0,L-WLB.struck)/WLB.W;if(ex_>0.005){const[lx,ly]=WLB.lip,[bx,by]=WLB.back,ml=Math.hypot(bx-lx,by-ly),h=ex_/(2/3*ml),ux=(bx-lx)/ml,uy=(by-ly)/ml;let ox=-uy,oy=ux;if(ox*nx+oy*ny<0){ox=-ox;oy=-oy}
    poly=WLB.sec.slice();const dome=[];for(let j=1;j<12;j++){const t=j/12,b_=h*4*t*(1-t);dome.push([lx+(bx-lx)*t+ox*b_,ly+(by-ly)*t+oy*b_])}poly=poly.concat(dome.reverse());surf=[[lx,ly],[bx,by],-1,dome]}
  return{poly,surf,nx,ny}}
function wlHeapDraw(v){const w=v.g.userData.wl;if(!w.heap)return;const H=wlHeapPoly(v);if(!H){w.heap.visible=false;w.cl.visible=false;return}
  const key=Math.round(v.load*30)+'|'+Math.round(H.nx*40)+'|'+Math.round(H.ny*40);if(key!==w.hkey){w.hkey=key;
    const sh=new THREE.Shape();H.poly.forEach((p,i)=>i?sh.lineTo(p[0],p[1]):sh.moveTo(p[0],p[1]));const g=new THREE.ExtrudeGeometry(sh,{depth:WLB.W-0.1,bevelEnabled:false});g.translate(0,0,-(WLB.W-0.1)/2);
    w.heap.geometry.dispose();w.heap.geometry=g;
    // topaklar yüzey boyunca
    const pts=[];if(H.surf){if(H.surf[3]){const d=H.surf[3];for(const p of d)pts.push(p)}else{const[a,b]=H.surf;for(let t=0.08;t<0.95;t+=0.12)pts.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}}
    const n=Math.min(40,Math.round(10+v.load*7));let sd=7;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};const mm=new THREE.Matrix4(),q=new THREE.Quaternion(),pp=new V3(),ss=new V3(),e=new THREE.Euler(),cc=new THREE.Color(),base=new THREE.Color(heapColor(v.mf||0)).convertSRGBToLinear();
    for(let i=0;i<40;i++){if(i>=n||!pts.length){mm.makeScale(0,0,0);w.cl.setMatrixAt(i,mm);continue}const p=pts[(rnd()*pts.length)|0],s=0.05+0.09*Math.pow(rnd(),1.6);
      pp.set(p[0]+(rnd()-0.5)*0.12,p[1]+s*0.3,(rnd()-0.5)*(WLB.W-0.3));e.set(rnd()*6,rnd()*6,rnd()*6);q.setFromEuler(e);ss.set(s,s*0.75,s*0.9);mm.compose(pp,q,ss);w.cl.setMatrixAt(i,mm);cc.copy(base).multiplyScalar(0.62+rnd()*0.4);w.cl.setColorAt(i,cc)}
    w.cl.instanceMatrix.needsUpdate=true;if(w.cl.instanceColor)w.cl.instanceColor.needsUpdate=true}
  w.hm.color.set(heapColor(v.mf||0)).convertSRGBToLinear();w.heap.visible=true;w.cl.visible=true}
// kovanın içine giren gevşek malzeme yüke geçer
const WLC=[];for(let x=-0.15;x<=0.96;x+=0.185)for(let z=-1.3;z<=1.31;z+=0.29)WLC.push([x,z]);
function wlFloorY(x){if(x>=0.16)return -0.5;const t=Math.acos(Math.max(-1,Math.min(1,(x-0.16)/0.46)));return -0.04-Math.sin(t)*0.46}
function wlMouthY(x){const[lx,ly]=WLB.lip,[bx,by]=WLB.back;return ly+(by-ly)*(x-lx)/(bx-lx)}
function wlCapture(v,dt,bt0,bud){const w=v.g.userData.wl,M_=w.bk.matrixWorld,room=WL_CAP-v.load;if(room<=0.005||v.eng!==2)return;
  let budget=Math.min(bud,room);if(budget<=1e-5)return;
  const seen=new Set();let got=0,mfs=0;
  for(const[x,z]of WLC){if(got>=budget)break;_p1.set(x,wlFloorY(x)+0.03,z).applyMatrix4(M_);_p2.set(x,wlMouthY(x),z).applyMatrix4(M_);const k=T.near(_p1.x,_p1.z);if(k<0||seen.has(k))continue;seen.add(k);
    if(T.c[k]>0.5||AS[k]||T.cc[k]>0)continue;const top=Math.min(T.h[k],Math.max(_p1.y,_p2.y)),bot=Math.max(_p1.y,flK(k));let d=top-bot;if(d<=0.005)continue;
    const vol=Math.min(d*DX*DX,budget-got);if(vol<=0)continue;T.h[k]-=vol/(DX*DX);T.cp[k]=0;T.touch(k);got+=vol;mfs+=T.m[k]*vol}
  if(got>0){const mf=mfs/got;v.mf=(v.mf*v.load+mf*got)/(v.load+got);v.load+=got}}
// kovaya giren malzeme makineyi yavaşlatır: dolum hızı ~0.9 m³/s'yi aşarsa makine yavaşlar (geri sekme olmadan), kova 3-5 s'de dolar
{const _wt=wlTool;wlTool=function(v,u,dt){const w=v.g.userData.wl;if(!v.wlNew)wlBucketBuild(v);const bt0=v.bt,L0=v.load;_wt.call(this,v,u,dt);
  if(v.eng===2)wlCapture(v,dt,bt0,dt*(0.35*Math.min(Math.max(0,v.v),1.5)+1.1*Math.max(0,(v.bt-bt0)/Math.max(dt,1e-4))));
  const gain=v.load-L0;if(gain>0&&dt>0){const rate=gain/dt,R0=0.8;v.fres+=Math.min(rate,R0)*60e3;if(rate>R0&&v.v>0.15)v.v=Math.max(0.15,v.v-v.v*Math.min(0.9,dt*5*(rate/R0-1)))}wlHeapDraw(v)}}
{const _wd=wlDraw;wlDraw=function(v){const w=v.g.userData.wl;if(!v.wlNew)wlBucketBuild(v);const L=v.load;v.load=0;_wd.call(this,v);v.load=L;wlHeapDraw(v)}}
setTimeout(()=>{try{if(VEH.wl&&!VEH.wl.wlNew){wlBucketBuild(VEH.wl);wlPose(VEH.wl);wlDraw(VEH.wl)}}catch(e){console.error(e)}},0);
// v0.47: yükleyicinin çarpışma noktaları gerçek gövdeye göre: gövde ön lastiklere kadar (eski kontrol ön lastiğin 1.4 m önünü de gövde sayıyordu,
// yükleyici kamyona yanaşamıyor, kova kasanın üstüne erişemiyordu). Kova ayrıca kontrol edilir: kamyonun kasa kenarından (kasa yüksekliği + 0.9 m)
// alçaktaysa kamyona, 2.5 m'den alçaktaysa diğer makinelere çarpar; yüksekteyken kasanın üstüne uzanabilir.
function wlBucketH(v){const w=v.g.userData.wl;_p1.set(0.35,-0.52,0).applyMatrix4(w.bk.matrixWorld);return _p1.y-T.sample(_p1.x,_p1.z)}
function wlObs(px,pz,r,v,trucks,others){if(others){if(ACT.ex&&Math.hypot(px-ex.x,pz-ex.z)<2.5*EXSC+r||(ACT.ex2&&EXP&&Math.hypot(px-EXP.x,pz-EXP.z)<2.5*EXP.s+r)||(ACT.ex3&&EXP3&&Math.hypot(px-EXP3.x,pz-EXP3.z)<2.5*EXP3.s+r))return true;
    if(ACT.dz&&Math.hypot(px-DZ.x,pz-DZ.z)<3.0+r)return true;if(shBlock(px,pz,r)||gdBlock0(px,pz,r)||vehBlock(px,pz,r,v))return true}
  for(const c of trucks)if(trkBlockC(c,px,pz,r))return true;return false}
{const _vh=vehHit;vehHit=function(v,nx,nz,ny){if(v.id!=='wl')return _vh.apply(this,arguments);const c=Math.cos(ny),s=Math.sin(ny);
  for(const a of[-3.5,-2.1,-0.7,0.7]){if(wlObs(nx+c*a,nz-s*a,v.W,v,TACT,true))return true}
  for(const b of[-0.75,0.75]){const a=1.95;if(wlObs(nx+c*a+s*b,nz-s*a+c*b,0.68,v,TACT,true))return true}   // ön lastikler (ön yüz ~2.6 m)
  const hb=wlBucketH(v),low=TACT.filter(t=>hb<t.cfg.bh+0.9);for(const a of[3.7,4.6]){const px=nx+c*a,pz=nz-s*a;if(wlObs(px,pz,1.45,v,low,hb<2.5))return true}return false}}
