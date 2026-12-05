/* ---------- Ön kepçe (face shovel), EX5600 sınıfı: ~540 t, 29 m³ alttan boşaltmalı kova, 2 x 1450 kW ---------- */
const SH={x:SHP.x,z:SHP.z,yaw:0,swing:0,boom:0.55,stick:-2.2,bk:0.25,clam:0,cutV:0,
  v:{swing:0,boom:0,stick:0,bk:0,clam:0,l:0,r:0},rpm:0,pow:0,load:0,mf:1,fcut:0,s:1,trk:{l:0,r:0},eng:0,crank:0,idle:true,lastIn:0,mudT:0,
  cutT:9,relief:false,lastBump:0,lastHit:0,lastRock:0,moving:false,u:null,fill:-1,acc:0};
const SHLIM={boom:[0.12,1.0],stick:[-2.65,-0.45],bk:[-0.6,1.15]};
const SHV={swing:0.36,boom:0.17,stick:0.26,bk:0.45,trav:0.62};
const SH_CAP=29,SH_HEAP=34,SH_PMAX=2900e3*0.8,SH_FMAX=2.4e6,SH_LB=7.4,SH_LS=4.9;
const SH_LOWBOX=[-4.9,4.9,0,2.45,-3.85,3.85],SH_UPBOX=[-6.7,3.7,-0.2,3.5,-3.45,3.45],SH_BKBOX=[-0.25,3.55,-0.25,2.85,-2.42,2.42];
const SO=M('#ef7420'),SOD=M('#c45c14'),SGR=M('#3a3d44');
const shG=new THREE.Group();shG.rotation.order='YZX';scene.add(shG);
const shLow=new THREE.Group();shG.add(shLow);
const shUp=new THREE.Group();shUp.position.y=3.0;shG.add(shUp);
const shBoom=new THREE.Group();shBoom.position.set(3.4,1.6,0);shUp.add(shBoom);
const shStick=new THREE.Group();shStick.position.x=SH_LB;shBoom.add(shStick);
const shBk=new THREE.Group();shBk.position.x=SH_LS;shStick.add(shBk);
const shClam=new THREE.Group();shClam.position.set(0,-0.2,0);shBk.add(shClam);
{ // alt şasi: paletler, şasi gövdesi, döner tabla
  const stad=(L,R,n=10)=>{const p=[];for(let i=0;i<=n;i++){const a=-Math.PI/2+Math.PI*i/n;p.push([L/2+Math.cos(a)*R,R+Math.sin(a)*R])}for(let i=0;i<=n;i++){const a=Math.PI/2+Math.PI*i/n;p.push([-L/2+Math.cos(a)*R,R+Math.sin(a)*R])}return p};
  for(const s of[-1,1]){const z=s*2.95;ext(stad(7.4,1.0),1.55,WORN,shLow,z,0.04);ext(stad(7.0,0.72),1.62,SGR,shLow,z,0.02).position.y=0.28;
    box(7.2,0.5,0.4,SOD,shLow,0,1.25,z-s*0.85);for(let q=-3;q<=3;q++)cyl(0.32,0.25,STEEL,shLow,q*1.05,0.55,z-s*0.82,'z',12);
    cyl(0.62,0.3,SGR,shLow,-3.7,1.0,z-s*0.82,'z',16);cyl(0.62,0.3,SGR,shLow,3.7,1.0,z-s*0.82,'z',16)}
  box(4.4,1.3,4.4,SOD,shLow,0,1.6,0);box(8.2,0.45,1.6,SOD,shLow,0,1.25,0);
  cyl(2.35,0.4,SGR,shLow,0,2.55,0,null,32);cyl(2.6,0.12,STEEL,shLow,0,2.78,0,null,32)}
const SHTR={P:0,n:0,l:null,r:null};
{ // palet pabuçları (kayan sırt çizgileri)
  const L=7.4,R=1.04;SHTR.P=2*L+2*Math.PI*R;SHTR.n=Math.round(SHTR.P/0.62);const g=new THREE.BoxGeometry(0.2,0.16,1.62);
  for(const s of['l','r']){const im=new THREE.InstancedMesh(g,SGR,SHTR.n);im.castShadow=true;im.position.z=s==='l'?-2.95:2.95;shLow.add(im);SHTR[s]={im,s:0}}}
// palet yolu: alt koşu (yere basan), arka dönüş, üst koşu, ön dönüş; pabuç normali yola dik
function shTrackPt(t){const L=7.4,R=1.04,P=SHTR.P;t=((t%P)+P)%P;const cy=1.0;
  if(t<L)return[L/2-t,cy-R,0];t-=L;if(t<Math.PI*R){const u=t/R;return[-L/2-R*Math.sin(u),cy-R*Math.cos(u),-u]}
  t-=Math.PI*R;if(t<L)return[-L/2+t,cy+R,-Math.PI];t-=L;const u=t/R;return[L/2+R*Math.sin(u),cy+R*Math.cos(u),Math.PI-u]}
const _sho=new THREE.Object3D();
function shDrawTracks(){for(const s of['l','r']){const T_=SHTR[s];for(let i=0;i<SHTR.n;i++){const[x,y,a]=shTrackPt(i*SHTR.P/SHTR.n+T_.s);
  _sho.position.set(x,y,0);_sho.rotation.set(0,0,a);_sho.scale.set(1,1,1);_sho.updateMatrix();T_.im.setMatrixAt(i,_sho.matrix)}T_.im.instanceMatrix.needsUpdate=true}}
{ // üst yapı
  box(9.6,0.8,6.8,SOD,shUp,-1.2,0.4,0);
  rbox(5.9,2.7,5.4,0.22,SO,shUp,-2.6,2.15,-0.45);box(3.2,2.1,3.4,SO,shUp,1.7,1.85,-1.4);
  rbox(1.7,3.0,6.6,0.3,SOD,shUp,-5.95,1.5,0);box(1.75,0.25,6.7,SGR,shUp,-5.95,3.1,0);
  for(const z of[-2.9,-1.5,-0.1])box(0.06,1.6,1.1,SGR,shUp,0.32,2.2,z);for(let q=0;q<5;q++)box(1.0,1.5,0.06,SGR,shUp,-4.6+q*1.15,2.1,-3.17);
  box(2.6,0.12,5.6,SGR,shUp,-2.6,3.56,-0.45);
  for(const z of[-1.7,-0.7]){cyl(0.22,1.4,SGR,shUp,-3.9,4.2,z,null,12);cyl(0.26,0.12,DARK,shUp,-3.9,4.9,z,null,12)}
  // kabin: yüksek kaide üzerinde, önde solda
  box(1.9,2.8,2.0,SOD,shUp,3.0,2.2,2.2);rbox(2.6,2.3,2.4,0.12,SO,shUp,2.85,4.75,2.15).noOutline=true;
  box(0.08,1.5,2.1,GLASS,shUp,4.17,4.95,2.15).noOutline=true;box(2.2,1.3,0.06,GLASS,shUp,2.95,5.0,3.37).noOutline=true;box(2.2,1.3,0.06,GLASS,shUp,2.95,5.0,0.93).noOutline=true;
  box(2.8,0.15,2.6,SGR,shUp,2.85,5.97,2.15).noOutline=true;box(0.25,0.18,0.3,M('#fff3b0'),shUp,4.2,5.75,1.4);box(0.25,0.18,0.3,M('#fff3b0'),shUp,4.2,5.75,2.9);
  // yürüme yolları ve korkuluklar
  const RL=M('#e9e3d2');
  for(const s of[-1,1]){box(9.4,0.08,0.85,SGR,shUp,-1.2,0.8,s*3.82);for(let q=0;q<8;q++)cyl(0.04,1.05,RL,shUp,-5.6+q*1.3,1.33,s*4.18,null,6);box(9.4,0.06,0.06,RL,shUp,-1.2,1.85,s*4.18);box(9.4,0.05,0.05,RL,shUp,-1.2,1.35,s*4.18)}
  for(let q=0;q<6;q++)cyl(0.04,1.0,RL,shUp,-5.3+q*1.05,4.0,-3.1,null,6);box(5.6,0.05,0.05,RL,shUp,-2.6,4.5,-3.1);
  const st=seg([4.6,-1.9],[3.4,0.8],0.12,0.9,SGR,shUp);st.position.z=3.6;for(let q=0;q<6;q++)box(0.32,0.05,0.9,SGR,shUp,4.45-q*0.21,-1.55+q*0.43,3.6);
  box(2.2,1.9,2.6,SOD,shUp,3.4,1.45,0);
  {const LT=M('#fff6c9',0,0,{emissive:lin('#fff3b0'),emissiveIntensity:0.6});for(const z of[-2.6,-1.2,0.6])box(0.1,0.25,0.4,LT,shUp,0.36,3.3,z).noOutline=true;for(const z of[-3.0,3.0])box(0.4,0.25,0.1,LT,shUp,-4.0,3.2,z*1.07).noOutline=true}
  box(2.6,1.6,1.2,SGR,shUp,-0.6,1.6,-3.0);box(2.0,1.4,0.9,SOD,shUp,-3.2,1.5,3.0);for(let q=0;q<4;q++)box(0.6,0.05,0.04,SGR,shUp,-3.2,1.0+q*0.3,3.46)}
{ // bom: kutu kesit, uca doğru incelir
  ext([[-0.4,-0.75],[SH_LB+0.35,-0.5],[SH_LB+0.35,0.5],[-0.4,0.85]],1.6,SO,shBoom,0,0.05);box(0.9,1.1,2.0,SOD,shBoom,0,0,0);box(0.9,1.0,1.9,SOD,shBoom,SH_LB,0,0);
  box(SH_LB-1.2,0.1,1.66,SOD,shBoom,SH_LB/2,0.72,0);
  // arm (stick)
  ext([[-0.9,-0.55],[SH_LS+0.2,-0.5],[SH_LS+0.2,0.5],[-0.9,0.6]],1.45,SO,shStick,0,0.05);box(0.8,0.9,1.7,SOD,shStick,SH_LS,0,0);box(0.7,1.2,1.5,SOD,shStick,-0.7,0.35,0);
  shBucketBuild();
}
// v0.36c ön kepçe kovası — Bayram'ın KEPCEMONTAJ çizimi (bütün / ön çene / arka çene) yan görünüşlerinden ölçülerek çıkarıldı.
// Üçgenimsi kova: arka çene (arka duvar, iki stick/bağlantı pimi) stick'e sabit; ön çene (taban, yan plakalar, dudak, dişler) üstteki kulak pimi (menteşe) etrafında açılır.
function shBK(){return {all:[[2.78, 1.87], [2.77, 1.98], [2.7, 2.01], [2.68, 2.08], [3.11, 3.1], [3.18, 3.39], [3.13, 3.47], [2.97, 3.36], [2.79, 3.13], [2.67, 3.08], [2.58, 2.96], [2.5, 2.74], [2.43, 2.71], [2.22, 2.78], [1.76, 2.72], [1.36, 2.72], [1.28, 2.64], [1.35, 2.46], [1.01, 2.37], [0.83, 2.37], [0.71, 2.54], [0.49, 2.41], [0.25, 2.48], [-0.86, 3.44], [-1.14, 3.92], [-1.36, 3.96], [-1.14, 3.06], [-1.23, 2.83], [-1.16, 2.72], [-1.07, 2.68], [-1.01, 2.52], [-1.01, 2.47], [-1.13, 2.41], [-1.16, 2.35], [-1.0, 2.19], [-0.95, 1.97], [-0.68, 1.45], [-0.82, 1.13], [-0.78, 0.93], [-0.67, 0.81], [-0.41, 0.68], [-0.24, 0.37], [-0.24, 0.2], [-0.31, 0.14], [-0.31, -0.15], [0.15, -0.37], [0.63, -0.41], [0.69, -0.39], [0.71, -0.49], [1.06, -0.53], [1.08, -0.46], [1.21, -0.42], [1.3, -0.47], [1.41, -0.37], [1.47, -0.21], [1.59, -0.2], [1.8, 0.06], [1.78, 0.15], [1.85, 0.18], [1.97, 0.36], [1.96, 0.44], [2.04, 0.48], [2.27, 0.94], [2.25, 1.01], [2.32, 1.06], [2.39, 1.23], [2.37, 1.29], [2.44, 1.34], [2.48, 1.51], [2.46, 1.6], [2.5, 1.63], [2.58, 1.83], [2.78, 1.87]],front:[[2.78, 1.87], [2.78, 1.94], [2.68, 2.08], [3.11, 3.1], [3.17, 3.33], [3.15, 3.44], [3.11, 3.46], [2.98, 3.37], [2.76, 3.1], [2.64, 3.04], [2.5, 2.74], [2.43, 2.71], [2.06, 2.77], [1.71, 2.71], [1.34, 2.72], [1.27, 2.63], [1.35, 2.46], [0.94, 2.36], [0.8, 2.38], [0.69, 2.53], [0.48, 2.41], [-0.02, 2.51], [-0.69, 2.52], [-0.79, 2.46], [-0.83, 2.38], [-0.81, 2.26], [-0.71, 2.16], [-0.12, 2.01], [-0.04, 1.95], [0.12, 1.67], [0.18, 1.45], [0.83, 0.32], [0.87, 0.21], [0.79, 0.05], [1.06, -0.07], [1.19, -0.01], [1.44, -0.22], [1.52, -0.18], [1.59, -0.2], [1.8, 0.06], [1.77, 0.14], [1.85, 0.16], [1.95, 0.36], [1.93, 0.41], [2.01, 0.44], [2.06, 0.53], [2.1, 0.68], [2.25, 0.93], [2.23, 0.97], [2.38, 1.22], [2.36, 1.28], [2.4, 1.31], [2.47, 1.49], [2.46, 1.6], [2.5, 1.62], [2.58, 1.82], [2.78, 1.87]],rear:[[1.43, -0.37], [1.41, -0.29], [1.47, -0.24], [1.47, -0.18], [1.34, -0.08], [1.22, -0.07], [0.89, 0.23], [0.13, 1.62], [0.1, 1.7], [0.12, 1.82], [0.35, 2.02], [0.42, 2.15], [0.36, 2.4], [-0.85, 3.43], [-1.13, 3.91], [-1.34, 3.97], [-1.36, 3.91], [-1.14, 3.09], [-1.22, 2.79], [-1.07, 2.7], [-1.0, 2.5], [-1.16, 2.35], [-1.0, 2.19], [-0.95, 1.97], [-0.68, 1.45], [-0.81, 1.16], [-0.78, 0.93], [-0.64, 0.8], [-0.41, 0.68], [-0.3, 0.53], [-0.23, 0.35], [-0.21, 0.26], [-0.31, 0.16], [-0.31, -0.19], [-0.12, -0.29], [-0.03, -0.3], [0.03, -0.36], [0.63, -0.41], [0.69, -0.39], [0.74, -0.49], [1.06, -0.53], [1.08, -0.46], [1.24, -0.41], [1.29, -0.47], [1.43, -0.37]],hinge:[-0.57, 2.41],up:[-0.5, 1.13],tip:[3.13, 3.47],heel:[1.44,-0.22]}}
function shInPoly(P,x,y){let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c}
function shBucketBuild(){const B=shBK(),BLK=M('#24262a'),TIP=M('#3b3f45'),WEAR=M('#c4561a'),H=B.hinge,J=shClam;
  // --- arka çene: arka duvar (tam genişlik), pim göbekleri, sırt nervürleri ---
  ext(B.rear,4.5,SO,shBk,0,0.03);
  for(const p of[[0,0],B.up])for(const s of[-1,1]){cyl(0.5,0.18,SOD,shBk,p[0],p[1],s*2.33,'z',22);cyl(0.28,0.22,SGR,shBk,p[0],p[1],s*2.35,'z',16);
    for(let i=0;i<8;i++){const a=i/8*Math.PI*2;cyl(0.04,0.24,BLK,shBk,p[0]+Math.cos(a)*0.4,p[1]+Math.sin(a)*0.4,s*2.36,'z',6)}}
  cyl(0.3,4.9,SGR,shBk,H[0],H[1],0,'z',14);
  for(const s of[-1,1])box(0.6,0.5,0.35,SOD,shBk,-1.0,1.6,s*1.9);
  // --- ön çene (menteşe H'de) ---
  J.position.set(H[0],H[1],0);const rel=p=>[p[0]-H[0],p[1]-H[1]];
  const FP=B.front.map(rel);for(const s of[-1,1])ext(FP,0.14,SO,J,s*2.3,0.02);
  const T=rel(B.tip),HE=rel(B.heel),dx=T[0]-HE[0],dy=T[1]-HE[1],dl=Math.hypot(dx,dy),ux=dx/dl,uy=dy/dl,nx=uy,ny=-ux,ang=Math.atan2(uy,ux)-Math.PI/2;
  // taban plakası (dış yüz boyunca) + aşınma şeritleri
  const FL=[[HE[0]-ux*0.05,HE[1]-uy*0.05],[T[0]-ux*0.75,T[1]-uy*0.75]];seg(FL[0],FL[1],0.24,4.6,SOD,J);
  for(let q=0;q<5;q++){const w=seg([FL[0][0]+nx*0.13+ux*0.6,FL[0][1]+ny*0.13+uy*0.6],[FL[1][0]+nx*0.13,FL[1][1]+ny*0.13],0.05,0.5,WEAR,J);w.position.z=-1.9+q*0.95}
  // yan nervürler (üst kenardan tabana)
  const TOPA=[0,0];for(const s of[-1,1])for(let i=1;i<=4;i++){const f=i/5,a0=[TOPA[0]+(T[0]-TOPA[0])*f,TOPA[1]+(T[1]-TOPA[1])*f],b=[HE[0]+(T[0]-HE[0])*f,HE[1]+(T[1]-HE[1])*f],a=[b[0]+(a0[0]-b[0])*0.5,b[1]+(a0[1]-b[1])*0.5];seg(a,b,0.1,0.09,SOD,J).position.z=s*2.4}
  for(const s of[-1,1]){cyl(0.42,0.16,SOD,J,0,0,s*2.4,'z',18);}
  // dudak, diş adaptörleri + uçlar, koruyucular, yan kesiciler
  const Lp=[T[0]-ux*0.82-nx*0.1,T[1]-uy*0.82-ny*0.1];{const l=box(0.45,0.36,4.9,SGR,J,Lp[0],Lp[1],0);l.rotation.z=ang}
  const AD=new THREE.BoxGeometry(0.34,0.62,0.36),TP=new THREE.BoxGeometry(0.26,0.42,0.3);TP.translate(0,0.21,0);
  {const p=TP.attributes.position;for(let i=0;i<p.count;i++){if(p.getY(i)>0.3){p.setX(i,p.getX(i)*0.35);p.setZ(i,p.getZ(i)*0.85)}}TP.computeVertexNormals()}
  for(let q=0;q<7;q++){const z=-2.0+q*(4.0/6);const a=mesh(AD,BLK,J,Lp[0]+ux*0.3,Lp[1]+uy*0.3,z);a.rotation.z=ang;const t=mesh(TP,TIP,J,Lp[0]+ux*0.58,Lp[1]+uy*0.58,z);t.rotation.z=ang}
  for(let q=0;q<6;q++){const z=-2.0+(q+0.5)*(4.0/6),h=mesh(new THREE.BoxGeometry(0.3,0.34,0.5),BLK,J,Lp[0]+ux*0.2,Lp[1]+uy*0.2,z);h.rotation.z=ang}
  for(const s of[-1,1]){const c=mesh(new THREE.BoxGeometry(0.5,1.1,0.12),BLK,J,Lp[0]-ux*0.2,Lp[1]-uy*0.2,s*2.45);c.rotation.z=ang}
  // taban topuğu aşınma blokları (çizimdeki alt sıra)
  for(let r=0;r<3;r++)for(let q=0;q<8;q++){const t=0.25+r*0.55,z=-2.05+q*0.586;const b=box(0.22,0.4,0.42,BLK,J,HE[0]+ux*t+nx*0.17,HE[1]+uy*t+ny*0.17,z);b.rotation.z=ang}}

// silindirler (kendi rengiyle)
function makeCylS(rb,rr){const g=new THREE.Group();scene.add(g);const bar=mesh(new THREE.CylinderGeometry(rb,rb,1,16),SOD,g);const rod=mesh(new THREE.CylinderGeometry(rr,rr,1,14),CHROME,g);
  const cap=mesh(new THREE.CylinderGeometry(rb*1.15,rb*1.15,0.12,16),SGR,g);return{g,bar,rod,cap}}
const SHCYL={boom:[makeCylS(0.32,0.2),makeCylS(0.32,0.2)],stick:[makeCylS(0.28,0.18),makeCylS(0.28,0.18)],bk:[makeCylS(0.26,0.17),makeCylS(0.26,0.17)],clam:[makeCylS(0.13,0.08),makeCylS(0.13,0.08)]};
const _sa=new V3(),_sb=new V3();
function shDrawCyls(){for(let i=0;i<2;i++){const s=i?1:-1;
  _sa.set(1.6,0.9,s*1.25);shUp.localToWorld(_sa);_sb.set(3.3,-0.75,s*1.0);shBoom.localToWorld(_sb);placeCyl(SHCYL.boom[i],_sa,_sb,3.2);
  _sa.set(2.2,0.85,s*0.95);shBoom.localToWorld(_sa);_sb.set(-0.85,0.55,s*0.85);shStick.localToWorld(_sb);placeCyl(SHCYL.stick[i],_sa,_sb,3.0);
  _sa.set(SH_LB-1.6,-0.7,s*0.95);shBoom.localToWorld(_sa);_sb.set(-0.5,1.13,s*0.6);shBk.localToWorld(_sb);placeCyl(SHCYL.bk[i],_sa,_sb,3.4);
  _sa.set(-1.0,1.6,s*1.9);shBk.localToWorld(_sa);_sb.set(0.55,0.15,s*1.9);shClam.localToWorld(_sb);placeCyl(SHCYL.clam[i],_sa,_sb,0.6)}}
// kovadaki yük: dolum sırasına göre görünen iri topaklar (kova ağzı yukarıyken arka kabuktan ağza doğru dolar)
const SHLD=(()=>{const n=46,im=new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1,0),TOON('#ffffff'),n);im.castShadow=true;shBk.add(im);
  let sd=9;const R=()=>(sd=(sd*16807)%2147483647)/2147483647,L=[];
  {const B=shBK();let g=0;while(L.length<n&&g++<5000){const x=-0.6+R()*3.6,y=-0.1+R()*3.4,z=-1.95+R()*3.9,r=0.42+R()*0.32,a=R()*6,b=R()*6;if(shInPoly(B.front,x,y)&&!shInPoly(B.rear,x,y)&&shInPoly(B.front,x+0.35,y)&&shInPoly(B.front,x,y-0.35))L.push({x,y,z,r,a,b})}}L.sort((p,q)=>p.y-q.y);
  const c=new THREE.Color(1,1,1);for(let i=0;i<n;i++)im.setColorAt(i,c);im.instanceMatrix.array.fill(0);return{im,L,n}})();
function shDrawLoad(){const f=Math.min(1,SH.load/SH_HEAP);if(Math.abs(f-SH.fill)<0.01)return;SH.fill=f;const p=SH.mf>1.4?CD:SH.mf>0.5?CS:CT;
  for(let i=0;i<SHLD.n;i++){const L=SHLD.L[i],on=f>(i+0.5)/SHLD.n;_sho.position.set(L.x,L.y,L.z);_sho.rotation.set(L.a,L.b,0);_sho.scale.setScalar(on?L.r:0);_sho.updateMatrix();SHLD.im.setMatrixAt(i,_sho.matrix);
    const k=0.82+((i*37)%10)/40;_pc.setRGB(p[0]*k,p[1]*k,p[2]*k);SHLD.im.setColorAt(i,_pc)}SHLD.im.instanceMatrix.needsUpdate=true;SHLD.im.instanceColor.needsUpdate=true}
outline(shG);

// kesme hattı (diş uçları boyunca 0.25 m arayla), kova gövdesi ve taban noktaları
const SHCUT=[];for(let q=0;q<=18;q++)SHCUT.push({l:new V3(3.13,3.47,-2.25+q*0.25),p:new V3()});
const SHPTS=[[2.78, 1.87], [3.18, 3.39], [2.58, 2.96], [1.36, 2.72], [0.71, 2.54], [-1.36, 3.96], [-1.01, 2.52], [-0.95, 1.97], [-0.41, 0.68], [0.15, -0.37], [1.08, -0.46], [1.59, -0.2], [1.96, 0.44], [2.39, 1.23], [2.5, 1.63], [3.13, 3.47]].flatMap(([x,y])=>[new V3(x,y,-2.35),new V3(x,y,2.35)]);
const SHPLOW=[];for(const z of[-2.1,-1.05,0,1.05,2.1])for(const[x,y]of[[1.75, 0.0], [2.23, 0.9], [2.57, 1.8], [2.94, 2.7]])SHPLOW.push({l:new V3(x,y,z),p:new V3(),ok:false});

function shPose(){const c=Math.cos(SH.yaw),s=Math.sin(SH.yaw);const H=(a,b)=>T.sample(SH.x+c*a+s*b,SH.z-s*a+c*b);
  // rijit palet: her iki uçta en yüksek noktalara oturur
  let hf=-1e9,hb=-1e9,hl=-1e9,hr=-1e9;for(const b of[-2.95,2.95])for(const a of[2.2,3.4,4.4])hf=Math.max(hf,H(a,b));for(const b of[-2.95,2.95])for(const a of[-2.2,-3.4,-4.4])hb=Math.max(hb,H(a,b));
  for(const a of[-3.5,0,3.5]){hl=Math.max(hl,H(a,-2.95));hr=Math.max(hr,H(a,2.95))}
  shG.position.set(SH.x,(hf+hb)/2+0.02,SH.z);shG.rotation.set(Math.atan2(hl-hr,5.9),SH.yaw,Math.atan2(hf-hb,6.6));
  shUp.rotation.y=SH.swing;shBoom.rotation.z=SH.boom;shStick.rotation.z=SH.stick;shBk.rotation.z=SH.bk;shClam.rotation.z=0.45*SH.clam;shG.updateMatrixWorld(true)}
function shBlock(x,z,rad){if(!ACT.sh)return false;const dx=x-SH.x,dz=z-SH.z,c=Math.cos(SH.yaw),s=Math.sin(SH.yaw),lx=dx*c-dz*s,lz=dx*s+dz*c;return Math.abs(lx)<4.9+rad&&Math.abs(lz)<3.9+rad}

function readSh(){const i={swing:ax('KeyA','KeyD'),stick:ax('KeyW','KeyS'),boom:ax('ArrowDown','ArrowUp'),bk:ax('ArrowLeft','ArrowRight'),clam:(keys.KeyR||TCH.dump)?1:0,l:ax('KeyQ','KeyZ'),r:ax('KeyE','KeyC')};
  if(TCH.on){const lx=tdz(TCH.lx),ly=tdz(TCH.ly);if(TCH.drive){const f=-ly;i.l+=f+lx*0.9;i.r+=f-lx*0.9}else{i.swing+=-lx;i.stick+=-ly}i.boom+=tdz(TCH.ry);i.bk+=-tdz(TCH.rx)}
  for(const k in i)i[k]=Math.max(-1,Math.min(1,i[k]));return i}
const Z_SH=()=>({swing:0,stick:0,boom:0,bk:0,clam:0,l:0,r:0});

// kepçe dökülmesi/boşaltma: iri topaklar (DEM). DEM doluysa doğrudan zemine
let SHSP=0;
function shSpawn(vol,mf,lx,ly,spreadZ,vx,vy,vz){SHSP+=vol;let n=0;
  while(SHSP>0&&n<6){const r=0.2+0.2*Math.pow(Math.random(),1.2),v=volR(r);if(SHSP<v*0.6)break;
    tmp.set(lx+(Math.random()-.5)*0.4,ly,(Math.random()-.5)*2*spreadZ);shBk.localToWorld(tmp);
    const i=addChunk(tmp.x,tmp.y,tmp.z,mf,vx+(Math.random()-.5)*0.6,vy,vz+(Math.random()-.5)*0.6,r,0);
    if(i<0){T.deposit(tmp.x,tmp.z,v,mf)}SHSP-=v;n++}}

const _std=new V3(),_sw=new V3(),_sl=new V3(),_bv=new V3(),_bp=new V3(),_bp0=new V3();let SHBP=false;
const SHALL=SHCUT.concat(SHPLOW),SHPA=new Float32Array(SHALL.length),SHPB=new Float32Array(SHALL.length);
function shPenArr(o){for(let i=0;i<SHALL.length;i++){const p=SHALL[i];tmp.copy(p.l);shBk.localToWorld(tmp);const k=T.near(tmp.x,tmp.z);o[i]=(k>=0&&T.c[k]>0.5)?Math.max(0,T.h[k]-tmp.y-0.12):0}}
// kesecek dişler (uç önde) ve onları izleyen topuk hariç, zemine gömülme toplamı
function shPenSum(o,ex){let m=0;for(let i=0;i<o.length;i++)if(!ex[i])m+=o[i];return m}
function shExempt(){const ex=new Uint8Array(SHALL.length);_std.set(-0.37,0.93,0).transformDirection(shBk.matrixWorld);let ok=0,n=0;
  for(let i=0;i<SHCUT.length;i++){const p=SHCUT[i];if(!p.ok)continue;tmp.copy(p.l);shBk.localToWorld(tmp);const mx=tmp.x-p.p.x,my=tmp.y-p.p.y,mz=tmp.z-p.p.z,ml=Math.hypot(mx,my,mz);n++;
    if(ml>0.0002&&(mx*_std.x+my*_std.y+mz*_std.z)/ml>0.25){ex[i]=1;ok++}}
  if(n&&ok>n*0.5)for(let i=SHCUT.length;i<SHALL.length;i++)ex[i]=1;return ex}
function shClearPen(){shPenArr(SHPA);return shPenSum(SHPA,new Uint8Array(SHALL.length))}
function shClearRock(){let m=1e9;for(const p of SHCUT.concat(SHPLOW)){tmp.copy(p.l);shBk.localToWorld(tmp);const k=T.near(tmp.x,tmp.z);if(k>=0)m=Math.min(m,tmp.y-T.b[k])}return m}
function shCollide(){let n=0,what='',tid='tr';for(const p of SHPTS){_sw.copy(p);shBk.localToWorld(_sw);
  for(const c of TACT){const T_=c.TRK;if((_sw.x-T_.x)**2+(_sw.z-T_.z)**2>c.cfg.near2+40)continue;useTruck(c);_sl.copy(_sw);truck.worldToLocal(_sl);let tb=false;for(const b of TBOX)if(inB(_sl,b)){tb=true;break}
    if(!tb){_sl.copy(_sw);bedG.worldToLocal(_sl);for(const b of bboxes())if(inB(_sl,b)){tb=true;break}}if(tb){n++;what='truck';tid=c.id}}
  _sl.copy(_sw);shLow.worldToLocal(_sl);if(inB(_sl,SH_LOWBOX)){n++;what='self'}
  _sl.copy(_sw);shUp.worldToLocal(_sl);if(_sl.x<2.2&&inB(_sl,SH_UPBOX)){n++;what='self'}}return{n,what,tid}}

function shStep(u,dt){SH.u=u;const now=performance.now();if(Object.values(u).some(v=>Math.abs(v)>0.05))SH.lastIn=now;
  // motor ve marş
  if(SH.eng===1){SH.crank+=dt;if(SH.crank>1.6){SH.eng=2;SH.rpm=Math.max(SH.rpm,820)}}
  const run=SH.eng===2;SH.idle=now-SH.lastIn>4000;
  // kesme direnci ve güç sınırı (bir önceki adımdan): kuvvet sınırı aşılırsa kepçe durur, tahliye açar
  const sF=SH.fcut>SH_FMAX?SH_FMAX/SH.fcut:1,lift=(SH.load*1.8+42)*1000*9.81*Math.max(0,Math.abs(SH.v.boom)*7.5),pdem=SH.fcut*SH.cutV+lift+260e3*(Math.abs(SH.v.stick)/SHV.stick+Math.abs(SH.v.bk)/SHV.bk+Math.abs(SH.v.swing)/SHV.swing*0.8);
  const sP=pdem>SH_PMAX?SH_PMAX/pdem:1;SH.s+=(Math.min(sF,sP)-SH.s)*Math.min(1,dt*8);SH.relief=sF<0.35&&run;
  const rf=run?Math.min(1,SH.rpm/1700):0;
  const tg={swing:u.swing*SHV.swing*rf,boom:u.boom*SHV.boom*rf*SH.s,stick:u.stick*SHV.stick*rf*SH.s,bk:u.bk*SHV.bk*rf*SH.s,clam:(u.clam>0.5&&run?1.3:-0.9),l:u.l*SHV.trav*rf,r:u.r*SHV.trav*rf};
  const acc={swing:Math.abs(tg.swing)>Math.abs(SH.v.swing)?0.16:0.28,boom:0.45,stick:0.7,bk:1.1,clam:9,l:0.35,r:0.35};
  for(const j in tg){const d=tg[j]-SH.v[j],a=acc[j]*dt;SH.v[j]+=Math.max(-a,Math.min(a,d))}
  SH.clam=Math.max(0,Math.min(1,SH.clam+SH.v.clam*dt));if(SH.clam<=0||SH.clam>=1)SH.v.clam=0;
  SH.pow=Math.min(1,pdem/SH_PMAX*(run?1:0)+(run&&!SH.idle?0.12:0));
  // yürüyüş
  const sp=(SH.v.l+SH.v.r)/2,w=(SH.v.r-SH.v.l)/5.9,ny=SH.yaw+w*dt,nx=SH.x+Math.cos(ny)*sp*dt,nz=SH.z-Math.sin(ny)*sp*dt;
  const free=Math.abs(nx)<HALF-5.2&&Math.abs(nz)<HALF-5.2&&!trkBlock(nx,nz,4.6)&&!(ACT.ex&&Math.hypot(nx-ex.x,nz-ex.z)<7.8)&&!(ACT.dz&&Math.hypot(nx-DZ.x,nz-DZ.z)<8.4)&&!gdBlock(nx,nz,4.2)&&!bldMach('sh',nx-SH.x,nz-SH.z,dt);
  if(free){SH.yaw=ny;SH.x=nx;SH.z=nz}else{if(Math.abs(sp)>0.15){shk('sh',-0.05*Math.sign(sp),0,0.02);sfx.hit(0.6,'truck')}SH.v.l=SH.v.r=0}
  SH.moving=Math.abs(sp)>0.02||Math.abs(w)>0.01;SH.trk.l=SH.v.l;SH.trk.r=SH.v.r;SHTR.l.s+=SH.v.l*dt;SHTR.r.s+=SH.v.r*dt;
  if(SH.moving){trackRuts(SH.x,SH.z,SH.yaw,2.95,4.4,SH.v.l,SH.v.r,dt,1.0,540e3);if(onLoose(SH.x,SH.z))SH.mudT=Math.min(1.2,SH.mudT+Math.abs(sp)*dt*0.03)}
  // eklemler: dene, çarpışma/kaya/zemin kontrolü, gerekirse geri al
  const prev=[SH.swing,SH.boom,SH.stick,SH.bk],rb=shClearRock(),cb=shCollide().n;shPenArr(SHPB);
  SH.swing+=SH.v.swing*dt;for(const j of['boom','stick','bk']){SH[j]+=SH.v[j]*dt;const[a,b]=SHLIM[j];if(SH[j]<a){SH[j]=a;SH.v[j]=0}if(SH[j]>b){SH[j]=b;SH.v[j]=0}}
  shPose();const ra=shClearRock(),col=shCollide();shPenArr(SHPA);const sex=shExempt(),qa=shPenSum(SHPA,sex),qb=shPenSum(SHPB,sex);
  if((ra<-0.03&&ra<rb-0.001)||(qa>0.05&&qa>qb+0.002)||col.n>cb){const v0={...SH.v},sv=Math.abs(v0.swing)*3+Math.abs(v0.boom)+Math.abs(v0.stick)+Math.abs(v0.bk);
    [SH.swing,SH.boom,SH.stick,SH.bk]=prev;for(const j of['swing','boom','stick','bk'])SH.v[j]=-v0[j]*0.15;shPose();
    if(now-SH.lastBump>220&&sv>0.04){SH.lastBump=now;const A=0.03+0.07*Math.min(1,sv*2.5);shk('sh',A*Math.cos(SH.swing)*(v0.boom<0?1:-1),-A*Math.sin(SH.swing)*0.6+v0.swing*0.1,0.02);
      if(col.n>cb){if(now-SH.lastHit>450){sfx.hit(Math.min(1,sv*2),col.what);SH.lastHit=now}if(col.what==='truck')shk(col.tid,col.tid==='mt'?0.05:0.14,(Math.random()-.5)*0.08,-0.08)}
      else if(ra<-0.03&&now-SH.lastRock>450){sfx.scrapeRock();SH.lastRock=now}}}
  // kepçe hızı (ağız yönü, dökme hızı için)
  _bp.set(1.6,1.4,0);shBk.localToWorld(_bp);if(!SHBP){_bp0.copy(_bp);SHBP=true}_bv.subVectors(_bp,_bp0).divideScalar(dt);_bp0.copy(_bp);
  _sl.set(0,1,0).transformDirection(shBk.matrixWorld);const nwy=_sl.y;
  // kesme: her nokta bu adımda taradığı yol boyunca keser (ex ile aynı yöntem), kesilen hacim kovaya girer
  let E=0,V=0,MF=0,dist=0,cut=false,HV=0,HMF=0;
  _std.set(-0.37,0.93,0).transformDirection(shBk.matrixWorld);
  const sweep=(pt,heel)=>{const ox=pt.p.x,oy=pt.p.y,oz=pt.p.z;tmp.copy(pt.l);shBk.localToWorld(tmp);const fresh=!pt.ok;pt.ok=true;pt.p.copy(tmp);if(fresh)return;
    const mx=tmp.x-ox,my=tmp.y-oy,mz=tmp.z-oz,ml=Math.hypot(mx,my,mz),atk=ml<0.0002?0:(mx*_std.x+my*_std.y+mz*_std.z)/ml,okI=heel?cut:atk>0.25;
    const sx=tmp.x-ox,sz=tmp.z-oz,L2=sx*sx+sz*sz;if(!heel)dist=Math.max(dist,Math.hypot(sx,tmp.y-oy,sz));
    const i0=Math.floor((Math.min(tmp.x,ox)-T.ox)/DX),j0=Math.floor((Math.min(tmp.z,oz)-T.oz)/DX),i1=Math.ceil((Math.max(tmp.x,ox)-T.ox)/DX),j1=Math.ceil((Math.max(tmp.z,oz)-T.oz)/DX);
    if(i1-i0>4||j1-j0>4)return;
    for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){if(i<1||j<1||i>=N-1||j>=N-1)continue;const k=j*N+i,X=T.ox+i*DX,Z=T.oz+j*DX;
      let t=L2>1e-8?((X-ox)*sx+(Z-oz)*sz)/L2:1;t=Math.max(0,Math.min(1,t));if(Math.hypot(X-(ox+sx*t),Z-(oz+sz*t))>(heel?DX*1.1:DX*0.72))continue;
      const ty=oy+(tmp.y-oy)*t,hs=T.h[k];if(ty>=hs)continue;const tgt=Math.max(ty,flK(k)),rem=hs-tgt;if(rem<=0)continue;
      if(T.c[k]>0.5&&!okI)continue;
      const sk=sigAt(k),mf=T.matF(k),v=rem*DX*DX*cutMul(k);T.h[k]=tgt;T.cp[k]*=0.2;T.touch(k);E+=rem*DX*DX*sk*(heel?2.5:1);
      if(heel){HV+=v;HMF+=mf*v}else{V+=v;MF+=mf*v;cut=true}}};
  for(const pt of SHCUT)sweep(pt,false);for(const pt of SHPLOW)sweep(pt,true);
  // topuk sürtünmesiyle sökülen toprak kovanın önüne itilir
  if(HV>1e-4){tmp.set(3.3,3.9,(Math.random()-.5)*3.4);shBk.localToWorld(tmp);_sl.set(0,1,0).transformDirection(shBk.matrixWorld);pushDep(tmp.x,tmp.z,_sl.x,_sl.z,HV,HMF/HV)}
  SH.fcut=dist>1e-4?E/dist:SH.fcut*0.9;SH.cutV=dist/dt;if(HV>0&&!cut)SH.cutT=Math.min(SH.cutT,0.2);
  if(cut){SH.cutT=0;const vin=_bv.x*_sl.x+_bv.y*_sl.y+_bv.z*_sl.z;const room=SH_HEAP-SH.load;
    const into=vin>0.05?Math.min(V,Math.max(0,room)):0;if(into>0){SH.mf=(SH.mf*SH.load+MF/V*into)/(SH.load+into);SH.load+=into}
    const rest=V-into;if(rest>1e-4){for(let q=0;q<3;q++){tmp.set(3.3,3.6,-1.6+q*1.6);shBk.localToWorld(tmp);pushDep(tmp.x,tmp.z,_sl.x,_sl.z,rest/3,MF/V)}}
    if(Math.random()<0.5){tmp.set(3.2,3.3,(Math.random()-.5)*4);shBk.localToWorld(tmp);spray(tmp.x,tmp.y,tmp.z,2,MF/V,1.4,1.2,_bv.x*0.3,_bv.z*0.3)}
    if(Math.random()<0.15){tmp.set(3.2,3.3,(Math.random()-.5)*4);shBk.localToWorld(tmp);dust(tmp.x,tmp.y,tmp.z,0.8)}}
  else SH.cutT+=dt;
  // ağız yukarı bakmıyorsa ve kazı yoksa fazla yük ağızdan dökülür
  if(SH.load>0&&SH.cutT>0.35){const capE=SH_HEAP*Math.max(0,Math.min(1,(nwy+0.2)/0.8));if(SH.load>capE+0.2){const d=Math.min(SH.load-capE,7*dt);SH.load-=d;shSpawn(d,SH.mf,3.25,3.25,2.0,_bv.x+_sl.x*0.6,_bv.y+_sl.y*0.6,_bv.z+_sl.z*0.6)}}
  // alttan boşaltma: kapak açıkken yük arka kabuk aralığından akar
  if(SH.clam>0.2&&SH.load>0){const d=Math.min(SH.load,16*SH.clam*dt);SH.load-=d;_sl.set(0,-1,0).transformDirection(shBk.matrixWorld);shSpawn(d,SH.mf,2.6,-0.75,1.9,_bv.x+_sl.x*0.8,_bv.y+_sl.y*0.8,_bv.z+_sl.z*0.8)}
  if(SH.load<1e-3)SH.load=0;
  // devir
  const tgt=run?(SH.idle?1000:1800-220*SH.pow*SH.pow):SH.eng===1?190:0,rate=tgt>SH.rpm?520:380;SH.rpm+=Math.max(-rate*dt,Math.min(rate*dt,tgt-SH.rpm));if(run&&SH.rpm<650)SH.rpm=650}

const MOBJ=()=>({ex,ex2:EXP||{x:9000,z:9000,yaw:0,eng:0,v:0},ex3:EXP3||{x:9000,z:9000,yaw:0,eng:0,v:0},dz:DZ,tr:TRUCKS[0].TRK,sh:SH,mt:TRUCKS[1].TRK,gd:GD,dr:VEH.dr,ch:VEH.ch,pv:VEH.pv,rl:VEH.rl,pk:VEH.pk,hv:VEH.hv,wl:VEH.wl,lb:VEH.lb,tk:VEH.tk,fl:VEH.fl});
function curM(){return MOBJ()[MACH]}
function trucksStep(dt){for(const c of TACT){useTruck(c);const inp=(MACH===c.id&&started&&!WALK.on&&TRK.eng===2)?readTr():{thr:0,st:0,bed:0};trkStep(inp,dt)}}
function engTick(m,dt){if(m.eng===1){m.crank=(m.crank||0)+dt;if(m.crank>1.3){m.eng=2;m.rpm=Math.max(m.rpm,760)}}}
function engBtn(){const m=curM(),b=$('bEng');if(!b)return;b.textContent=m.eng===2?'Motor: durdur (M)':m.eng===1?'Marş basılıyor…':'Motor: çalıştır (M)';b.classList.toggle('on',m.eng===2)}
function toggleEngine(){if(!started)return;const m=curM();if(m.eng===0){m.eng=1;m.crank=0;toast(MNAME[MACH]+': marş')}else{m.eng=0;toast(MNAME[MACH]+': motor durduruluyor')}engBtn();touchUI()}
