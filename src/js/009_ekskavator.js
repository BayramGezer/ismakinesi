/* ---------- Ekskavatör ---------- */
const ex={eng:0,crank:0,lastHit:0,lastRock:0,mf:0,u:{swing:0,arm:0,boom:0,bucket:0},x:0,z:0,yaw:0,lift:0,lv:0,swing:0,boom:0.75,arm:-1.95,bucket:-1.6,load:0,fdig:0,pow:0,rpm:600,spill:0,relief:false,idle:true,lastIn:-1e9,
  p:{boom:0,arm:0,bucket:0,swing:0},v:{swing:0,boom:0,arm:0,bucket:0,l:0,r:0},trk:{l:0,r:0},cutP:0};
const chassis=new THREE.Group();chassis.rotation.order='YZX';scene.add(chassis);
// alt şasi ve paletler
box(2.0,0.5,1.7,DARK,chassis,0,0.78,0);for(const s of[-1,1]){const l=box(0.9,0.42,0.7,DARK,chassis,s*0.85,0.72,0);l.rotation.y=0}cyl(1.02,0.2,DARK,chassis,0,1.0,0,null,28);cyl(1.08,0.05,STEEL,chassis,0,1.09,0,null,28);
const RA=1.85,RR=0.42,YC=0.45,NSH=52,PER=4*RA+2*Math.PI*RR;
const shoeGeo=new THREE.BoxGeometry(0.17,0.07,0.62);const grou=new THREE.BoxGeometry(0.03,0.06,0.62);grou.translate(0,-0.06,0);
const shoeG=(()=>{const a=shoeGeo.clone(),b=grou.clone();const pos=[...a.attributes.position.array,...b.attributes.position.array];
  const nrm=[...a.attributes.normal.array,...b.attributes.normal.array];const ia=[...a.index.array],off=a.attributes.position.count;const ib=[...b.index.array].map(i=>i+off);
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(nrm,3));g.setIndex([...ia,...ib]);return g})();
const tracks={};
for(const[s,side]of[[-1,'l'],[1,'r']]){const z=s*1.15;
  ext([[-1.55,0.14],[1.5,0.14],[1.62,0.3],[1.35,0.7],[-1.35,0.7],[-1.62,0.3]],0.4,DARK,chassis,z,0.03);
  {const sp=new THREE.Group();sp.position.set(-RA,YC,z);chassis.add(sp);cyl(0.38,0.46,STEEL,sp,0,0,0,'z',18);for(let i=0;i<11;i++){const a=i/11*Math.PI*2,t=box(0.1,0.12,0.12,STEEL,sp,Math.cos(a)*0.4,Math.sin(a)*0.4,0);t.rotation.z=a}
    cyl(0.3,0.32,DARK,sp,0,0,-s*0.3,'z',16);cyl(0.2,0.1,STEEL,sp,0,0,-s*0.46,'z',12)}
  cyl(0.37,0.46,STEEL,chassis,RA,YC,z,'z',22);cyl(0.3,0.5,WORN,chassis,RA,YC,z,'z',18);box(0.5,0.22,0.3,DARK,chassis,RA-0.55,YC,z);
  for(let i=0;i<7;i++)cyl(0.12,0.46,WORN,chassis,-1.42+i*0.47,YC-0.28,z,'z',10);
  for(let i=0;i<2;i++)cyl(0.1,0.36,WORN,chassis,-0.55+i*1.1,YC+0.32,z,'z',10);
  for(let i=0;i<3;i++)box(0.42,0.08,0.06,DARK,chassis,-1.0+i*1.0,0.16,z-s*0.2);
  const im=new THREE.InstancedMesh(shoeG,WORN,NSH);im.castShadow=im.receiveShadow=true;im.position.z=z;chassis.add(im);tracks[side]={im,s:0}}
const shoeO=new THREE.Object3D();
function trackPos(s){s=((s%PER)+PER)%PER;const top=YC+RR,bot=YC-RR;
  if(s<2*RA)return[-RA+s,bot,0];s-=2*RA;
  if(s<Math.PI*RR){const a=-Math.PI/2+s/RR;return[RA+Math.cos(a)*RR,YC+Math.sin(a)*RR,a+Math.PI/2]}s-=Math.PI*RR;
  if(s<2*RA)return[RA-s,top,Math.PI];s-=2*RA;
  const a=Math.PI/2+s/RR;return[-RA+Math.cos(a)*RR,YC+Math.sin(a)*RR,a+Math.PI/2]}
function drawTracks(){for(const k of['l','r']){const t=tracks[k];for(let i=0;i<NSH;i++){const[x,y,a]=trackPos(t.s+i*PER/NSH);
  shoeO.position.set(x,y,0);shoeO.rotation.set(0,0,a);shoeO.updateMatrix();t.im.setMatrixAt(i,shoeO.matrix)}t.im.instanceMatrix.needsUpdate=true}}
drawTracks();
// üst yapı
const upper=new THREE.Group();upper.position.y=1.05;chassis.add(upper);
// alt döner çerçeve ve güverte
rbox(3.55,0.3,2.5,0.06,YD,upper,-0.38,0.25,0);
// karşı ağırlık: plan görünüşte yuvarlak arka, yanlardan bakınca alt kenarı pahlı, üstü yuvarlatılmış
{const pts=[];for(let i=0;i<=20;i++){const a=-Math.PI/2+Math.PI*i/20;pts.push([-1.6-Math.cos(a)*0.72,Math.sin(a)*1.24])}pts.push([-1.55,1.24],[-1.55,-1.24]);
  const sh=new THREE.Shape();pts.forEach((p,i)=>i?sh.lineTo(p[0],p[1]):sh.moveTo(p[0],p[1]));const g=new THREE.ExtrudeGeometry(sh,{depth:0.86,bevelEnabled:true,bevelSize:0.1,bevelThickness:0.1,bevelSegments:3});
  g.rotateX(Math.PI/2);g.translate(0,1.16,0);mesh(g,YEL,upper);
  const g2=new THREE.ExtrudeGeometry(sh,{depth:0.12,bevelEnabled:false});g2.rotateX(Math.PI/2);g2.translate(0,0.3,0);g2.scale(1.0,1,0.985);mesh(g2,DARK,upper);
  for(const z of[-0.85,0.85]){const l=box(0.06,0.08,0.2,M('#c62828',0,0,{emissive:lin('#7a0000'),emissiveIntensity:0.4}),upper,-2.38,0.95,z*0.9);l.noOutline=true;l.rotation.y=z>0?-0.45:0.45}}
// motor kaputu: yuvarlatılmış, yan ve üst panjurlar
rbox(1.35,0.82,2.42,0.12,YEL,upper,-1.0,0.8,0);
rbox(1.15,0.08,1.2,0.04,YEL,upper,-1.0,1.24,0.45);for(let i=0;i<7;i++)box(0.9,0.02,0.05,DARK,upper,-1.0,1.29,-0.02+i*0.16);
for(const sd of[-1,1])for(let i=0;i<6;i++)box(0.85,0.035,0.02,DARK,upper,-1.05,0.6+i*0.09,sd*1.22);
// sağ ön: depolar ve takım kutusu
rbox(0.82,0.95,0.7,0.07,YEL,upper,0.05,0.86,0.9);cyl(0.07,0.06,DARK,upper,-0.15,1.36,1.05,null,10);cyl(0.06,0.05,STEEL,upper,0.25,1.36,0.75,null,10);
rbox(0.82,0.7,0.65,0.06,YEL,upper,0.88,0.73,0.92);box(0.6,0.02,0.02,DARK,upper,0.88,0.98,1.25);for(let i=0;i<2;i++)box(0.3,0.03,0.18,STEEL,upper,1.3,0.45+i*0.28,1.0);
rbox(0.55,0.5,0.6,0.05,YD,upper,0.55,0.62,0.3);
// egzoz (kapaklı) ve hava filtresi
cyl(0.065,0.55,DARK,upper,-0.75,1.5,0.62,null,10);{const c=box(0.2,0.02,0.15,DARK,upper,-0.72,1.79,0.62);c.rotation.z=-0.3}
cyl(0.11,0.32,DARK,upper,-0.35,1.38,-0.05,null,12);
// kabin: ~3.0 m toplam yükseklik, siyah dikmeler, alt ön cam, kapı, güneşlik
const cabX0=-0.35,cabX1=1.25,cz0=-1.27,cz1=-0.29;
{const cw=cabX1-cabX0,cd=cz1-cz0,cx=(cabX0+cabX1)/2,czm=(cz0+cz1)/2,yb=0.4,yt=1.93,CP=M('#26282d'),CR=0.62;
  rbox(cw,0.16,cd,0.03,YEL,upper,cx,yb+0.08,czm);
  rbox(cw*0.62,0.46,0.06,0.02,YEL,upper,cx-0.27,yb+0.39,cz1).noOutline=true;
  rbox(0.06,0.46,cd*0.92,0.02,YEL,upper,cabX0+0.03,yb+0.39,czm).noOutline=true;
  for(const z of[cz0+0.035,cz1-0.035]){box(0.06,yt-CR-yb,0.06,CP,upper,cabX1-0.03,(yb+yt-CR)/2,z).noOutline=true;{const a=new THREE.Mesh(new THREE.TorusGeometry(CR-0.03,0.032,6,12,Math.PI/2),CP);a.position.set(cabX1-CR,yt-CR,z);upper.add(a);a.noOutline=true;a.castShadow=true}
    const rp=box(0.07,yt-yb-0.25,0.07,CP,upper,cabX0+0.04,(yb+yt)/2-0.12,z);rp.noOutline=true;
    const rc=box(0.07,0.34,0.07,CP,upper,cabX0+0.13,yt-0.12,z);rc.rotation.z=-0.75;rc.noOutline=true;
    box(cw-0.27-CR,0.06,0.06,CP,upper,(cabX0+0.27+cabX1-CR)/2,yt-0.03,z).noOutline=true}
  box(0.06,yt-yb-0.1,0.06,CP,upper,cabX0+0.62,(yb+yt)/2,cz0+0.035).noOutline=true;
  const rf=rbox(cw+0.04-CR,0.08,cd+0.06,0.03,YEL,upper,(cabX0-0.04+cabX1-CR)/2,yt+0.02,czm);rf.noOutline=true;{const gg=new THREE.CylinderGeometry(CR-0.02,CR-0.02,cd-0.08,18,1,true,0,Math.PI/2);gg.rotateX(-Math.PI/2);const m_=mesh(gg,GLASS,upper,cabX1-CR,yt-CR,czm);m_.noOutline=true;m_.castShadow=false}box(0.05,0.05,cd-0.06,CP,upper,cabX1-CR,yt-0.02,czm).noOutline=true;
  
  const fg=box(0.025,yt-yb-0.6-CR,cd-0.1,GLASS,upper,cabX1-0.01,yb+0.6+(yt-yb-0.6-CR)/2,czm);const sgl=(x0,x1,y0,y1,z)=>{const r=Math.min(CR-0.06,y1-(yt-CR)),yc=y1-r,P=[[x0,y0],[x1,y0],[x1,yc]];for(let i=1;i<=8;i++){const a=i/8*Math.PI/2;P.push([x1-r+Math.cos(a)*r,yc+Math.sin(a)*r])}P.push([x0,y1]);const m_=ext(P,0.02,GLASS,upper,z,0);m_.noOutline=true;return m_};
  box(0.025,0.32,cd-0.1,GLASS,upper,cabX1-0.01,yb+0.33,czm);box(0.02,0.03,cd-0.1,CP,upper,cabX1-0.01,yb+0.52,czm);
  sgl(cabX0+0.06,cabX1-0.04,yb+0.3,yt-0.08,cz0+0.01);
  sgl(cx+0.25-cw*0.3,cabX1-0.04,yb+0.65,yt-0.08,cz1-0.01);
  box(0.02,yt-yb-0.62,cd-0.12,GLASS,upper,cabX0+0.01,yb+0.62+(yt-yb-0.66)/2,czm);
  {const w=box(0.012,0.55,0.02,CP,upper,cabX1+0.01,yb+1.05,czm+0.1);w.rotation.x=0.5}
  box(0.03,0.12,0.03,STEEL,upper,cabX0+0.66,yb+0.75,cz0-0.03);
  box(0.4,0.5,0.4,DARK,upper,cx-0.15,yb+0.55,czm);box(0.12,0.55,0.42,DARK,upper,cx-0.4,yb+0.85,czm);
  const bc=cyl(0.07,0.12,ORG,upper,cabX0+0.3,yt+0.12,czm,null,10);bc.material=M('#ff8a1a',0,0,{emissive:lin('#ff6a00'),emissiveIntensity:0.6})}
// bom
const boomG=new THREE.Group();boomG.position.set(0.95,1.0,0.25);upper.add(boomG);
{const LT=M('#fff6c9',0,0,{emissive:lin('#fff3b0'),emissiveIntensity:0.6});for(const z of[-1.12,-0.45])box(0.14,0.1,0.22,LT,upper,0.3,2.0,z).noOutline=true;box(0.1,0.16,0.26,LT,boomG,1.9,0.6,-0.3).noOutline=true;box(0.1,0.16,0.26,LT,upper,-0.45,1.98,-0.78).noOutline=true;
  const b=box(0.14,0.14,0.14,M('#ff8a1a',0,0,{emissive:lin('#ff6a00'),emissiveIntensity:0.6}),upper,0.1,2.06,-0.9);b.noOutline=true}
ext([[-0.3,-0.25],[0.2,-0.38],[2.5,0.30],[5.9,-0.22],[5.95,0.2],[5.6,0.45],[2.7,1.0],[0.4,0.42],[-0.3,0.28]],0.5,YEL,boomG);
cyl(0.12,0.75,STEEL,boomG,0,0,0,'z');cyl(0.11,0.62,STEEL,boomG,5.7,0,0,'z');
box(0.35,0.22,0.3,YD,boomG,3.3,0.96,0);box(0.3,0.18,0.9,YD,boomG,2.3,0.22,0);
// arm
const armG=new THREE.Group();armG.position.x=5.7;boomG.add(armG);
ext([[-0.85,0.22],[-0.7,0.48],[-0.45,0.5],[0.4,0.32],[2.98,0.14],[3.0,-0.12],[0.4,-0.36],[-0.35,-0.28],[-0.8,0.0]],0.4,YEL,armG);
cyl(0.1,0.52,STEEL,armG,2.9,0,0,'z');cyl(0.08,0.5,STEEL,armG,2.73,0.005,0,'z');box(0.25,0.18,0.25,YD,armG,0.55,0.4,0);
// kova (yerel: pivot orijinde, ağız -y tarafında, diş ucu +x)
const bkG=new THREE.Group();bkG.position.x=2.9;armG.add(bkG);
// kova gövdesi pimin karşı tarafında (+y); pim arka-üst köşede, arm hiçbir açıda gövdeye girmez
const SHELL=[[0.15,0.0],[0.11,0.284],[-0.004,0.428],[-0.077,0.617],[-0.01,0.826],[0.155,1.004],[0.377,1.124],[0.616,1.157],[0.813,1.093],[1.073,0.876],[1.311,0.589],[1.5,0.3]];
const BK_LIP=[1.5,0.3],BK_TD=[0.596,-0.803],BK_TL=0.34;
// v0.24 kova: Bayram'ın NUR GROUP kaya kovası fotoğraflarına göre. Profil: üst plaka + yuvarlak sırt + düz taban; yan plakanın ön kenarı ağızdır.
// Dişler TABANIN DEVAMI yönünde (dudaktan dışa, ağız düzlemine ~50° açıyla) uzanır.
{const BY=YD,DK=DARK,SL=STEEL,N=SHELL.length,lip=BK_LIP,td=BK_TD,ta=Math.atan2(td[1],td[0]),tn=[-td[1],td[0]];
  const segN=i=>{const a=SHELL[i],b=SHELL[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1]);let nx=(b[1]-a[1])/l,ny=-(b[0]-a[0])/l;const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;if((mx-0.6)*nx+(my-0.65)*ny<0){nx=-nx;ny=-ny}return[nx,ny,Math.atan2(b[1]-a[1],b[0]-a[0]),l,mx,my]};
  for(const s of[-1,1])ext(SHELL,0.05,BY,bkG,s*0.6,0.01);
  for(let i=0;i<N-1;i++)seg(SHELL[i],SHELL[i+1],0.05,1.22,BY,bkG);
  // kulaklar (iki pim burcu, üst plakaya kaynaklı) + kulak arası takviye
  for(const z of[-0.27,0.27]){ext([[-0.13,-0.1],[0.06,-0.13],[0.2,0.0],[0.15,0.3],[-0.02,0.4],[-0.17,0.3]],0.06,BY,bkG,z,0.012);
    cyl(0.09,0.14,DK,bkG,0,0,z,'z',14);cyl(0.085,0.14,DK,bkG,-0.04,0.26,z,'z',14);cyl(0.045,0.16,SL,bkG,0,0,z,'z',10)}
  seg([0.17,0.0],[0.13,0.29],0.06,0.62,BY,bkG);
  // ağız kenarı: yan plakaların ön kenarı boyunca kalın takviye + üst ön köşe
  for(const s of[-1,1]){const r=seg(SHELL[0],lip,0.08,0.07,BY,bkG);r.position.z=s*0.63}
  box(0.12,0.12,1.34,BY,bkG,0.15,0.0,0);
  // cıvatalı yan kesici: ağız kenarının alt yarısında, kenardan biraz taşar
  {const k=SHELL[0],ux=lip[0]-k[0],uy=lip[1]-k[1],L=Math.hypot(ux,uy),dx=ux/L,dy=uy/L,nx=-dy,ny=dx; // n: kova içine (+y tarafı)
    const P=(t,o)=>[lip[0]-dx*t+nx*o,lip[1]-dy*t+ny*o];
    for(const s of[-1,1]){ext([P(-0.02,-0.05),P(0.62,-0.035),P(0.62,0.1),P(0.0,0.2)],0.045,DK,bkG,s*0.648,0.01);
      for(const t of[0.12,0.3,0.48]){const q=P(t,0.05);cyl(0.026,0.03,SL,bkG,q[0],q[1],s*0.676,'z',6)}}}
  // koyu yan aşınma plakası (tabana ve dudağa yakın üçgen), içinde iki kavisli boşluk
  for(const s of[-1,1]){ext([[0.6,1.1],[0.81,1.05],[1.06,0.85],[1.29,0.57],[1.42,0.4],[1.08,0.5],[0.78,0.74]],0.022,DK,bkG,s*0.632,0.008);
    ext([[0.78,0.98],[1.0,0.8],[1.1,0.74],[0.87,0.92]],0.012,BY,bkG,s*0.645,0.004);ext([[1.0,0.66],[1.2,0.55],[1.26,0.5],[1.08,0.6]],0.012,BY,bkG,s*0.645,0.004)}
  // yan alt kenar aşınma düğmeleri (sırt ve taban kavisi boyunca)
  for(const s of[-1,1])for(let i=3;i<N-2;i++){const[nx,ny,ang,L,mx,my]=segN(i),n=Math.max(1,Math.round(L/0.13));const a=SHELL[i],b=SHELL[i+1];
    for(let q=0;q<n;q++){const t=(q+0.5)/n,o=box(0.07,0.05,0.06,DK,bkG,a[0]+(b[0]-a[0])*t+nx*0.02,a[1]+(b[1]-a[1])*t+ny*0.02,s*0.61);o.rotation.z=ang}}
  // alt kızaklar (sırt/taban dışında 3 aşınma şeridi)
  for(let i=5;i<N-3;i++){const[nx,ny,ang,L,mx,my]=segN(i);for(const z of[-0.38,0,0.38]){const w=box(L+0.02,0.035,0.07,SL,bkG,mx+nx*0.04,my+ny*0.04,z);w.rotation.z=ang}}
  // dudak arkasında taban altındaki topuk blokları (foto 2-3)
  {const[nx,ny,ang,L,mx,my]=segN(N-3);for(let q=0;q<6;q++){const z=-0.52+q*0.208,o=box(0.17,0.085,0.13,DK,bkG,mx+nx*0.06,my+ny*0.06,z);o.rotation.z=ang}}
  // kalın dudak (tabanın son 0.3 m'si)
  seg([lip[0]-td[0]*0.3,lip[1]-td[1]*0.3],lip,0.1,1.3,SL,bkG);
  // dişler: dudağın iki yüzüne kaynaklı adaptör kayışları + burun + kilit pimi + piramit uç; köşe dişler hafif dışa
  const TG=new THREE.ConeGeometry(0.06,0.24,4);TG.rotateY(Math.PI/4);TG.rotateZ(-Math.PI/2);TG.scale(1,0.72,1);
  for(let i=0;i<5;i++){const z=-0.5+i*0.25,g=new THREE.Group();g.position.set(lip[0],lip[1],z);g.rotation.order='YZX';g.rotation.z=ta;if(i===0||i===4)g.rotation.y=(i===0?1:-1)*0.07;bkG.add(g);
    box(0.32,0.035,0.085,DK,g,-0.12,0.065,0);box(0.28,0.035,0.085,DK,g,-0.11,-0.065,0);
    box(0.13,0.11,0.1,DK,g,0.05,0,0);box(0.045,0.12,0.112,DK,g,0.12,0,0);cyl(0.017,0.13,SL,g,0.085,0,0,'z',6);
    mesh(TG,DK,g,BK_TL-0.12,0,0)}
  for(let i=0;i<4;i++){const z=-0.375+i*0.25,g=new THREE.Group();g.position.set(lip[0],lip[1],z);g.rotation.z=ta;bkG.add(g);box(0.11,0.07,0.12,SL,g,0.0,0,0)}}
const soilMesh=mesh(new THREE.SphereGeometry(1,14,10),SOILM,bkG,0.72,0,0);
const NOPEN=(()=>{const a=SHELL[0],b=SHELL[SHELL.length-1],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy);return new V3(dy/l,-dx/l,0)})();
// hidrolik silindir görselleri
const UP=new V3(0,1,0);
function makeCyl(rb,rr){const g=new THREE.Group();scene.add(g);
  const bar=mesh(new THREE.CylinderGeometry(rb,rb,1,16),YD,g);const rod=mesh(new THREE.CylinderGeometry(rr,rr,1,14),CHROME,g);
  const cap=mesh(new THREE.CylinderGeometry(rb*1.15,rb*1.15,0.08,16),DARK,g);return{g,bar,rod,cap}}
const _d=new V3();
function placeCyl(c,A,B,barLen){_d.subVectors(B,A);const L=_d.length();_d.divideScalar(L);c.g.position.copy(A);c.g.quaternion.setFromUnitVectors(UP,_d);
  const bl=Math.min(barLen,L-0.05);c.bar.scale.y=bl;c.bar.position.y=bl/2;c.cap.position.y=bl;const rl=L-bl*0.3;c.rod.scale.y=rl;c.rod.position.y=L-rl/2}
function makeLink(w,t){const g=new THREE.Group();scene.add(g);const b=mesh(new THREE.BoxGeometry(t,1,w),STEEL,g);return{g,b}}
function placeLink(l,A,B){_d.subVectors(B,A);const L=_d.length();_d.divideScalar(L);l.g.position.copy(A);l.g.quaternion.setFromUnitVectors(UP,_d);l.b.scale.y=L;l.b.position.y=L/2}
const cylBoom=[makeCyl(0.085,0.055),makeCyl(0.085,0.055)],cylArm=makeCyl(0.1,0.065),cylBk=makeCyl(0.085,0.055);
const sideL=[makeLink(0.06,0.12),makeLink(0.06,0.12)],hL=[makeLink(0.06,0.14),makeLink(0.06,0.14)];

