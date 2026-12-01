/* ---------- v0.26: kova içeriği sürekli hacim (kesit geometrisinden) ----------
   Eskiden kesilen toprak kovanın içinde tek tek DEM topağı olarak doğuyordu; yer bulunamayınca "kova dolu" sayılıp toprak öne itiliyordu,
   kova hareket ederken topaklar sekip dışarı uçuyordu. Simülatörler (Unigine Earthworks, Vortex) kovanın içindeki zemini hacim olarak tutar.
   Şimdi: kova içeriği = CUTACC (m³ gevşek). Kovanın tutabildiği hacim kova kesitinin (SHELL) yerçekimine göre ağız kenarının en alçak noktasının
   altında kalan alanı × iç genişlik (+ ağız yukarı bakarken doğal şev açısıyla tepeleme). Fazlası en alçak ağız noktasından akar (döküm de budur).
   Kovanın boşluğuna giren gevşek toprak (kova içinden geçen sütun) da kovaya alınır. Görsel: kesit şeklinde yığın modeli. */
const BKW=1.15;                       // kova iç genişliği (m, kova ölçeğinde)
const _bgl=new V3(),_bq0=new THREE.Quaternion(),_bsp=new V3(),_bsv=new V3();
function polyArea(P){let a=0;for(let i=0,j=P.length-1;i<P.length;j=i++)a+=P[j][0]*P[i][1]-P[i][0]*P[j][1];return Math.abs(a)/2}
// çokgenin h(p)=-(p·g) ≤ L kısmı (Sutherland–Hodgman tek yarı düzlem)
function clipLow(P,gx,gy,L){const out=[],H=p=>-(p[0]*gx+p[1]*gy);for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],ha=H(a),hb=H(b),ia=ha<=L,ib=hb<=L;
    if(ia)out.push(a);if(ia!==ib){const t=(L-ha)/(hb-ha);out.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}}return out}
var BKST={cap:1,lvl:0,gx:0,gy:-1,spill:0,ang:0,Astr:0,heap:0,sp:0,dirty:true,acc:0,lastV:-1,lastG:0,t:0};
function bkGrav(){bkG.getWorldQuaternion(_bq0).invert();_bgl.set(0,-1,0).applyQuaternion(_bq0);const l=Math.hypot(_bgl.x,_bgl.y)||1;BKST.gx=_bgl.x/l;BKST.gy=_bgl.y/l;return BKST}
// kovanın bu duruşta tutabileceği hacim (m³, dünya ölçeğinde)
// tanecikli malzemenin serbest yüzeyi yatay olmak zorunda değil: doğal şev açısına (kohezyonla artar) kadar eğik durabilir.
// Kovada kalan alan = yüzey eğimi ±φr aralığında, ağız kenarının en alçak noktasından geçen çizginin altındaki en büyük kesit.
function bkRepose(){const k=mKind(ex.mf||0),M=MAT[k],w=0.12,c=M.cl+(M.wetC?M.wetC*4*w*(1-w):0),g=M.rb/M.sw*GRAV;return Math.min(1.05,Math.atan(Math.tan(M.phi*DEG)+c/(g*0.5)))}
function bkCapacity(){bkGrav();const K=SHELL[0],I=SHELL[SHELL.length-1],pr=bkRepose();let best=-1,bl=0,bg=[0,-1],bsp=0;
  for(const t of[-1,-0.5,0,0.5,1]){const a=t*pr,c=Math.cos(a),sn=Math.sin(a),gx=BKST.gx*c-BKST.gy*sn,gy=BKST.gx*sn+BKST.gy*c,H=p=>-(p[0]*gx+p[1]*gy),hK=H(K),hI=H(I),L=Math.min(hK,hI),A=polyArea(clipLow(SHELL,gx,gy,L));
    if(A>best){best=A;bl=L;bg=[gx,gy];bsp=hK<hI?0:SHELL.length-1}}
  const gx=BKST.gx,gy=BKST.gy;BKST.tg=bg;const s2=EXSC*EXSC,A=best;BKST.Astr=A;BKST.lvl=bl;BKST.sp=bsp;
  // tepeleme: ağız yukarı baktıkça, ağız uzunluğu üzerinde ~35° şevli yığın
  const cx=I[0]-K[0],cy=I[1]-K[1],cl=Math.hypot(cx,cy),up=Math.max(0,-((cy/cl)*gx-(cx/cl)*gy)),f=Math.max(0,Math.min(1,(up-0.55)/0.4)),hor=cl*Math.sqrt(Math.max(0,1-Math.min(1,Math.abs((cx*gx+cy*gy)/cl))**2));
  BKST.heap=(hor*hor/4)*0.7*f;BKST.ang=up;BKST.cap=(A+BKST.heap)*s2*BKW*EXSC;return BKST.cap}
// kovadaki gevşek toprak sütunlarını al: kova boşluğunun içinden geçen dikey sütunda kalan gevşek malzeme kovaya girer
const _bcl=new V3(),_bcw=new V3();
function bkScoop(){if(ex.tool!=='bucket'||ex.fullT>0)return;bkGrav();RIMY=rimLow();const gx=BKST.gx,gy=BKST.gy,seen=new Set();let got=0;
  for(let xi=0.25;xi<=1.45;xi+=0.24)for(let zi=-0.45;zi<=0.46;zi+=0.3){_bcl.set(xi,0.55,zi);_bcw.copy(_bcl).applyMatrix4(bkG.matrixWorld);const k=T.near(_bcw.x,_bcw.z);if(k<0||seen.has(k))continue;seen.add(k);
    if(T.c[k]>0.5)continue;const it=itopL(k),h=T.h[k];if(h-it<0.01)continue;if(!DEPY.noRim&&h<RIMY-0.02)continue;
    // sütunun kova kesitiyle kesişimi: (x,y) yerelde, yerçekimi doğrultusunda doğru — kesişim aralığı
    const ox=xi,oy=0.55,ts=[];for(let i=0;i<SHELL.length;i++){const a=SHELL[i],b=SHELL[(i+1)%SHELL.length],ex_=b[0]-a[0],ey=b[1]-a[1],den=gx*ey-gy*ex_;if(Math.abs(den)<1e-9)continue;
      const t=((a[0]-ox)*ey-(a[1]-oy)*ex_)/den,u=((a[0]-ox)*gy-(a[1]-oy)*gx)/den;if(u>=0&&u<=1)ts.push(t)}
    if(ts.length<2)continue;ts.sort((p,q)=>p-q);const s=EXSC,yTop=_bcw.y-ts[0]*s,yBot=_bcw.y-ts[ts.length-1]*s;   // t: yerçekimi yönünde mesafe (yerel)
    const lo=Math.max(yBot+0.04,it),hi=Math.min(h,yTop);if(hi-lo<0.01)continue;
    const room=(BKST.capEff||bkCapacity())-CUTACC;if(room<=0.002)break;const dv=Math.min(room,(hi-lo)*DX*DX*LD[k]),dh=dv/(DX*DX*LD[k]);
    // sütunun kova içinde kalan kısmı alınır; üstündeki malzeme aşağı oturur (kütle korunur)
    const mf=T.m[k];T.h[k]-=dh;T.touch(k);CUTACC+=dv;CUTMF+=mf*dv;got+=dv}
  return got}
// döküm ve taşma: kapasiteyi aşan kısım ağzın en alçak noktasından akar
function bucketStep(dt){
  // kova içinde duran gevşek toprak topakları (dışarıdan düşenler) kova içeriğine katılır; kayalar nesne olarak kalır
  for(let i=0;i<DM.max;i++)if(DM.a[i]&&DM.inB[i]&&DM.t[i]===0&&!DM.slab[i]){const v=DM.v[i];CUTACC+=v;CUTMF+=DM.mf[i]*v;killChunk(i)}
  if(ex.tool!=='bucket'){return}
  // ağzın en alçak noktası toprağın içindeyse (kova gömülü) malzeme dökülemez: önündeki zemin tutar; kovanın tüm boşluğu kullanılabilir
  const cap=bkCapacity(),spP=SHELL[BKST.sp];_bsp.set(spP[0],spP[1],0).applyMatrix4(bkG.matrixWorld);const buried=_bsp.y<T.sample(_bsp.x,_bsp.z)+0.05;
  const full=polyArea(SHELL)*EXSC*EXSC*BKW*EXSC;BKST.capEff=buried?Math.max(cap,full):cap;BKST.buried=buried;ex.fullT=CUTACC>=BKST.capEff-0.005?0.05:0;
  if(!buried&&CUTACC>cap+0.002){const ex_=CUTACC-cap,out=Math.min(ex_,(ex_*3+0.25)*dt*EXSC**3);if(out>0){if(ex_>0.08&&!((ex.u||{}).bucket>0.05)&&performance.now()-(BKST.tw||0)>4000){BKST.tw=performance.now();toast('Kova dökülüyor: kaldırmadan önce kepçeyi kapat (←)','spill')}const m=CUTMF/CUTACC;CUTACC-=out;CUTMF-=m*out;BKST.acc+=out;BKST.mf=m}}
  if(BKST.acc>0){const sp=SHELL[BKST.sp];
    while(BKST.acc>0.003){const r=0.08+0.08*Math.random(),vr=volR(r);const v=Math.min(vr,BKST.acc);
      _bsp.set(sp[0]+(BKST.sp?0.1:-0.05),sp[1],(Math.random()-.5)*1.0).applyMatrix4(bkG.matrixWorld);_bsv.set(BKST.gx*0.4,BKST.gy*0.4,0).transformDirection(bkG.matrixWorld).multiplyScalar(0.6);
      const i=v>=vr*0.98?addChunk(_bsp.x,_bsp.y,_bsp.z,BKST.mf||0,_bsv.x,_bsv.y-0.3,_bsv.z,r,0):-1;
      if(i<0){const c=bedLocalAny(_bsp.x,_bsp.y-1,_bsp.z);if(c){useTruck(c);Bed.deposit(_bx,_bz,v,BKST.mf||0)}else T.deposit(_bsp.x,_bsp.z,v,BKST.mf||0)}BKST.acc-=v;if(i<0&&v<vr*0.98)break}}
  bkScoop()}
// görsel yığın: kesitin dolu kısmı (ve tepe) kova genişliğinde
let heapM=null;const HEAPMAT=TOON('#7a5838',{flatShading:true});
function heapColor(mf){return mf>2.5?'#a8763e':mf>1.9?'#9c9488':mf>1.3?'#8e8a82':mf>0.6?'#c9a66b':mf>0.12?'#b0623a':'#7a5838'}
function bkHeapDraw(){const V=CUTACC,now=performance.now();if(now-BKST.t<60)return;BKST.t=now;const s2=EXSC*EXSC*BKW*EXSC;
  if(V<0.01||ex.tool!=='bucket'){if(heapM)heapM.visible=false;hclMesh.visible=false;return}
  if(Math.abs(V-BKST.lastV)<0.004&&Math.abs(BKST.gx-BKST.lastG)<0.01&&heapM&&heapM.visible)return;BKST.lastV=V;BKST.lastG=BKST.gx;
  bkCapacity();const gx=BKST.tg[0],gy=BKST.tg[1];let poly;const Ar=V/s2;
  if(Ar<=BKST.Astr){let lo=-3,hi=BKST.lvl;for(let i=0;i<16;i++){const m=(lo+hi)/2;if(polyArea(clipLow(SHELL,gx,gy,m))<Ar)lo=m;else hi=m}poly=clipLow(SHELL,gx,gy,hi)}
  else{poly=clipLow(SHELL,gx,gy,BKST.lvl);const K=SHELL[0],I=SHELL[SHELL.length-1],extra=Math.min(BKST.heap,Ar-BKST.Astr),cl=Math.hypot(I[0]-K[0],I[1]-K[1]),hh=extra*2/cl;
    const mx=(K[0]+I[0])/2,my=(K[1]+I[1])/2;poly=poly.slice();poly.push([mx-gx*hh,my-gy*hh])}
  if(poly.length<3){if(heapM)heapM.visible=false;hclMesh.visible=false;return}
  {const R=heapRough(poly,gx,gy);poly=R.poly;heapClods(R.surf,gx,gy,V)}
  const sh=new THREE.Shape();poly.forEach((p,i)=>i?sh.lineTo(p[0],p[1]):sh.moveTo(p[0],p[1]));const g=new THREE.ExtrudeGeometry(sh,{depth:BKW,bevelEnabled:false});g.translate(0,0,-BKW/2);
  if(!heapM){heapM=new THREE.Mesh(g,HEAPMAT);heapM.castShadow=true;bkG.add(heapM)}else{heapM.geometry.dispose();heapM.geometry=g}
  HEAPMAT.color.set(heapColor(ex.mf||0)).convertSRGBToLinear().multiplyScalar(0.82);heapM.visible=true}
CAP=(polyArea(SHELL)+((Math.hypot(SHELL[SHELL.length-1][0]-SHELL[0][0],SHELL[SHELL.length-1][1]-SHELL[0][1]))**2/4)*0.7)*BKW;var CAP0=CAP;
// kova gövdesinin gevşek toprağı itme direnci: pasif toprak basıncı (Rankine) ½·γ·z²·Kp·genişlik, noktanın hareketine karşı
// (eski formül, durunca yol uzunluğu sıfırlandığı için kuvveti en büyüğe çıkarıp kovayı kilitliyordu)
const BODYF=new V3(),BODYP=new V3(),_bm=new V3();
function bodyForce(){BODYF.set(0,0,0);BODYP.set(0,0,0);let ws=0;if(ex.tool!=='bucket')return;
  for(const p of PLOW){if(p.f!==bkG)continue;tmp.copy(p.l).applyMatrix4(bkG.matrixWorld);const k=T.near(tmp.x,tmp.z);if(k<0||T.c[k]>0.5)continue;const h=T.h[k],it=itopL(k),z=Math.min(h-tmp.y,h-it);if(z<=0.01)continue;
    _bm.subVectors(tmp,p.p);let ml=_bm.length();if(ml<1e-5){_bm.copy(vdem);ml=_bm.length();if(ml<1e-3)continue}_bm.divideScalar(ml);
    // yalnızca noktanın dışa dönük yüzü toprağa bastırıyorsa (kova içine doğru hareket kovaya alma demektir)
    _l.copy(p.n).transformDirection(bkG.matrixWorld);const push=_bm.dot(_l);if(push<=0)continue;
    const P=props(k),Kp0=Math.tan(Math.PI/4+P.phi/2)**2,Kp=1+(Kp0-1)*(1-Math.abs(_bm.y)),f=(0.5*P.rho*GRAV*Math.min(z,1.2)**2*Kp+2*P.c*Math.sqrt(Kp)*Math.min(z,1.2))*0.41*push;   // düşey harekette pasif değil yalnız üstündeki toprağın ağırlığı (K≈1)
    BODYF.addScaledVector(_bm,-f);BODYP.addScaledVector(tmp,f);ws+=f}
  if(ws>0)BODYP.divideScalar(ws)}

