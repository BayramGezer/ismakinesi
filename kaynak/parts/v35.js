// v0.36b ön kepçe kovası (Bayram'ın açık/kapalı kova görselleri): yandan D biçimi — düz ağız çizgisi, büyük yuvarlak karın.
// Arka kabuk stick'e sabit (shBk); ön çene (dudak, dişler, ön karın, ön yan plakalar) ağzın üst köşesindeki menteşede (E) döner, açılınca karında V aralık açılır.
function shBucketBuild(){const SHB={E:[-0.15,2.45],D:[3.4,2.8],S:[2.95,-0.42]};const BLK=M('#24262a'),TIP=M('#3b3f45'),WEAR=M('#c4561a'),E=SHB.E;
  const FB=[[3.4,2.8],[3.62,2.15],[3.75,1.4],[3.7,0.7],[3.45,0.1],[2.95,-0.42]];
  const RB=[[2.95,-0.42],[2.3,-0.72],[1.55,-0.85],[0.85,-0.75],[0.3,-0.45],[-0.05,-0.05],[-0.2,0.6],[-0.22,1.4],[-0.18,2.1],[-0.15,2.45]];
  const rel=p=>[p[0]-E[0],p[1]-E[1]];
  // --- arka kabuk (sabit) ---
  for(const s of[-1,1]){ext(RB.concat([[0.6,1.4]]),0.14,SO,shBk,s*2.33,0.02);
    ext([[2.6,-0.45],[1.55,-0.68],[0.4,-0.35],[-0.02,0.5],[-0.05,1.5],[0.55,1.25]],0.05,SOD,shBk,s*2.42,0.01);
    for(let i=0;i<3;i++)box(0.12,1.7,0.06,WEAR,shBk,0.35+i*0.65,0.4,s*2.46);
    cyl(0.55,0.16,SOD,shBk,0.05,0.05,s*2.48,'z',22);cyl(0.3,0.2,SGR,shBk,0.05,0.05,s*2.5,'z',16);
    for(let i=0;i<8;i++){const a=i/8*Math.PI*2;cyl(0.045,0.22,BLK,shBk,0.05+Math.cos(a)*0.43,0.05+Math.sin(a)*0.43,s*2.51,'z',6)}}
  for(let i=0;i<RB.length-1;i++)seg(RB[i],RB[i+1],0.22,4.6,SO,shBk);
  for(let i=0;i<4;i++){const r=seg(RB[i],RB[i+1],0.06,4.3,SGR,shBk);r.position.x-=0.1*Math.sin(i*0.5);r.position.y-=0.12}
  for(let q=0;q<4;q++)box(0.12,2.2,0.12,SGR,shBk,-0.3,1.2,-1.5+q);
  box(0.9,0.6,1.2,SOD,shBk,-0.55,1.5,0);box(0.8,0.55,1.3,SOD,shBk,-0.3,-0.35,0);
  for(const s of[-1,1])box(0.5,0.45,0.3,SOD,shBk,-0.5,0.75,s*1.7);
  // --- ön çene (menteşe E'de) ---
  shClam.position.set(E[0],E[1],0);const J=shClam;
  const FP=[E].concat(FB).map(rel);
  for(const s of[-1,1]){ext(FP,0.14,SO,J,s*2.47,0.02);
    ext([[0.35,-0.05],[3.45,0.2],[3.7,-0.6],[3.75,-1.6],[3.4,-2.45]].map(([x,y])=>[x,y]),0.05,SOD,J,s*2.56,0.01);
    for(let i=0;i<3;i++){const b=box(2.6,0.12,0.06,WEAR,J,2.2,-0.55-i*0.55,s*2.6);b.rotation.z=-0.25}
    ext([[3.3,0.05],[3.85,0.45],[3.8,-0.6],[3.45,-0.55]],0.12,BLK,J,s*2.62,0.02);
    cyl(0.32,0.2,SOD,J,0,0,s*2.5,'z',16);cyl(0.14,0.3,STEEL,J,0,0,s*2.5,'z',12);
    box(0.4,0.5,0.25,SOD,J,-0.3,0.4,s*1.7)}
  const FR=FB.map(rel);for(let i=0;i<FR.length-1;i++)seg(FR[i],FR[i+1],0.22,4.8,SOD,J);
  for(let q=0;q<5;q++){for(let i=1;i<FR.length-2;i++){const r=seg(FR[i],FR[i+1],0.06,0.55,WEAR,J);r.position.z=-1.9+q*0.95;r.position.x+=0.1}}
  // dudak, diş adaptörleri + uçları, aralarda koruyucular
  const Lr=rel(SHB.D),dir=[-0.28,0.72],dl=Math.hypot(dir[0],dir[1]),ux=dir[0]/dl,uy=dir[1]/dl,ang=Math.atan2(uy,ux)-Math.PI/2;
  {const l=box(0.42,0.38,4.95,SGR,J,Lr[0],Lr[1]+0.02,0);l.rotation.z=ang}
  const AD=new THREE.BoxGeometry(0.34,0.62,0.36),TP=new THREE.BoxGeometry(0.26,0.42,0.3);TP.translate(0,0.21,0);
  {const p=TP.attributes.position;for(let i=0;i<p.count;i++){if(p.getY(i)>0.3){p.setX(i,p.getX(i)*0.35);p.setZ(i,p.getZ(i)*0.85)}}TP.computeVertexNormals()}
  for(let q=0;q<7;q++){const z=-2.0+q*(4.0/6);const a=mesh(AD,BLK,J,Lr[0]+ux*0.2,Lr[1]+uy*0.2,z);a.rotation.z=ang;const t=mesh(TP,TIP,J,Lr[0]+ux*0.5,Lr[1]+uy*0.5,z);t.rotation.z=ang}
  for(let q=0;q<6;q++){const z=-2.0+(q+0.5)*(4.0/6),h=mesh(new THREE.BoxGeometry(0.3,0.34,0.5),BLK,J,Lr[0]+ux*0.1,Lr[1]+uy*0.1,z);h.rotation.z=ang}
  // karın topuğu aşınma blokları (ön çenenin alt ucunda)
  for(let q=0;q<8;q++){const z=-2.05+q*0.586,p=rel([3.25,-0.15]);const b=box(0.42,0.24,0.42,BLK,J,p[0],p[1],z);b.rotation.z=-0.75}}
