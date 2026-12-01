# v0.35: kabin kavisli tavan camı, shovel kovası (alttan boşaltmalı maden kovası detayları), sondaj makinesi yeniden
P='/home/claude/ekskavator/parts/';p='/home/claude/ekskavator/index.html';s=open(p).read()
def rep(a,b,cnt=1):
    global s
    n=s.count(a)
    assert n==cnt,(a[:90],n)
    s=s.replace(a,b)
# ---- ekskavatör kabini: ön cam yukarı kavisle tavana döner (tavanın ön ~0.6 m'si cam) ----
rep("yb=0.4,yt=1.93,CP=M('#26282d');","yb=0.4,yt=1.93,CP=M('#26282d'),CR=0.62;")
rep("for(const z of[cz0+0.035,cz1-0.035]){box(0.06,yt-yb-0.05,0.06,CP,upper,cabX1-0.03,(yb+yt)/2,z).noOutline=true;",
    "for(const z of[cz0+0.035,cz1-0.035]){box(0.06,yt-CR-yb,0.06,CP,upper,cabX1-0.03,(yb+yt-CR)/2,z).noOutline=true;{const a=new THREE.Mesh(new THREE.TorusGeometry(CR-0.03,0.032,6,12,Math.PI/2),CP);a.position.set(cabX1-CR,yt-CR,z);upper.add(a);a.noOutline=true;a.castShadow=true}")
rep("box(cw-0.3,0.06,0.06,CP,upper,cx+0.12,yt-0.03,z).noOutline=true}","box(cw-0.27-CR,0.06,0.06,CP,upper,(cabX0+0.27+cabX1-CR)/2,yt-0.03,z).noOutline=true}")
rep("const rf=rbox(cw+0.08,0.08,cd+0.06,0.03,YEL,upper,cx+0.04,yt+0.02,czm);rf.noOutline=true;",
    "const rf=rbox(cw+0.04-CR,0.08,cd+0.06,0.03,YEL,upper,(cabX0-0.04+cabX1-CR)/2,yt+0.02,czm);rf.noOutline=true;"
    "{const gg=new THREE.CylinderGeometry(CR-0.02,CR-0.02,cd-0.08,18,1,true,0,Math.PI/2);gg.rotateX(-Math.PI/2);const m_=mesh(gg,GLASS,upper,cabX1-CR,yt-CR,czm);m_.noOutline=true;m_.castShadow=false}"
    "box(0.05,0.05,cd-0.06,CP,upper,cabX1-CR,yt-0.02,czm).noOutline=true;")
rep("{const v=box(0.22,0.025,cd-0.06,CP,upper,cabX1+0.1,yt-0.03,czm);v.rotation.z=-0.12;v.noOutline=true}","")
rep("const fg=box(0.025,yt-yb-0.62,cd-0.1,GLASS,upper,cabX1-0.01,yb+0.6+(yt-yb-0.62)/2,czm);fg.rotation.z=0.04;",
    "const fg=box(0.025,yt-yb-0.6-CR,cd-0.1,GLASS,upper,cabX1-0.01,yb+0.6+(yt-yb-0.6-CR)/2,czm);"
    "const sgl=(x0,x1,y0,y1,z)=>{const r=Math.min(CR-0.06,y1-(yt-CR)),yc=y1-r,P=[[x0,y0],[x1,y0],[x1,yc]];for(let i=1;i<=8;i++){const a=i/8*Math.PI/2;P.push([x1-r+Math.cos(a)*r,yc+Math.sin(a)*r])}P.push([x0,y1]);const m_=ext(P,0.02,GLASS,upper,z,0);m_.noOutline=true;return m_};")
rep("box(cw-0.12,yt-yb-0.5,0.02,GLASS,upper,cx,yb+0.3+(yt-yb-0.5)/2,cz0+0.01);","sgl(cabX0+0.06,cabX1-0.04,yb+0.3,yt-0.08,cz0+0.01);")
rep("box(cw*0.6,yt-yb-0.58,0.02,GLASS,upper,cx+0.25,yb+0.65+(yt-yb-0.65)/2,cz1-0.01);","sgl(cx+0.25-cw*0.3,cabX1-0.04,yb+0.65,yt-0.08,cz1-0.01);")
rep("for(const z of[-1.12,-0.45])box(0.08,0.12,0.22,LT,upper,1.3,1.98,z).noOutline=true;","for(const z of[-1.12,-0.45])box(0.14,0.1,0.22,LT,upper,0.3,2.0,z).noOutline=true;")
rep("for(let q=0;q<7;q++){const z=-2.0+q*(4.0/6);const a=seg([3.42,2.78],[3.3,3.1],0.3,0.36,SGR,shBk);a.position.z=z;const t=mesh(TG,STEEL,shBk,3.3+dx/dl*0.3,3.1+dy/dl*0.3,z);t.rotation.z=ang}","")
rep("for(let q=0;q<6;q++){const z=-2.0+(q+0.5)*(4.0/6);const sh=seg([3.42,2.78],[3.36,2.98],0.16,0.4,STEEL,shBk);sh.position.z=z}","")
# ---- shovel kovası: maden kovası detayları (gövde zarfı aynı, fizik noktaları değişmez) ----
rep("   for(let q=0;q<4;q++)box(0.12,2.2,0.12,SGR,shBk,-0.25,1.1,-1.5+q)}",
    "   for(let q=0;q<4;q++)box(0.12,2.2,0.12,SGR,shBk,-0.25,1.1,-1.5+q);\n   shBucketDetail()}")
SB=r'''
// v0.35 maden kovası ayrıntıları (fotoğraf: alttan boşaltmalı ön kepçe kovası): siyah diş adaptörleri + uçlar, aralarda dudak koruyucular,
// yanlarda katmanlı aşınma plakaları ve yan kesiciler, arka üstte cıvatalı pim göbeği, taban topuğunda aşınma blokları
function shBucketDetail(){const BLK=M('#24262a'),TIP=M('#3b3f45'),WEAR=M('#c4561a');
  const L0=[3.4,2.8],dir=[-0.28,0.72],dl=Math.hypot(dir[0],dir[1]),ux=dir[0]/dl,uy=dir[1]/dl,ang=Math.atan2(uy,ux)-Math.PI/2;
  const AD=new THREE.BoxGeometry(0.34,0.62,0.36),TP=new THREE.BoxGeometry(0.26,0.42,0.3);TP.translate(0,0.21,0);
  {const p=TP.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i);if(y>0.3){p.setX(i,p.getX(i)*0.35);p.setZ(i,p.getZ(i)*0.85)}}TP.computeVertexNormals()}
  for(let q=0;q<7;q++){const z=-2.0+q*(4.0/6);
    const a=mesh(AD,BLK,shBk,L0[0]+ux*0.2,L0[1]+uy*0.2,z);a.rotation.z=ang;
    const t=mesh(TP,TIP,shBk,L0[0]+ux*0.5,L0[1]+uy*0.5,z);t.rotation.z=ang}
  for(let q=0;q<6;q++){const z=-2.0+(q+0.5)*(4.0/6),sh=mesh(new THREE.BoxGeometry(0.3,0.34,0.5),BLK,shBk,L0[0]+ux*0.1,L0[1]+uy*0.1,z);sh.rotation.z=ang}
  for(const s of[-1,1]){
    // yan kesici (dudak köşesi)
    const sc=ext([[3.15,2.0],[3.62,2.35],[3.6,3.15],[3.25,2.95]],0.12,BLK,shBk,s*2.5,0.02);
    // katmanlı yan aşınma plakaları
    ext([[0.35,0.2],[3.05,0.35],[3.25,1.15],[3.12,2.3],[0.25,2.05]],0.05,SOD,shBk,s*2.43,0.01);
    for(let i=0;i<3;i++)box(2.3,0.12,0.06,WEAR,shBk,1.7,0.75+i*0.55,s*2.47);
    // pim göbeği + cıvata çemberi
    cyl(0.5,0.16,SOD,shBk,0.35,1.75,s*2.5,'z',22);cyl(0.28,0.2,SGR,shBk,0.35,1.75,s*2.52,'z',16);
    for(let i=0;i<8;i++){const a=i/8*Math.PI*2;cyl(0.045,0.22,BLK,shBk,0.35+Math.cos(a)*0.4,1.75+Math.sin(a)*0.4,s*2.53,'z',6)}
    // üst kenar kalın bordür
    seg([-0.1,2.45],[3.35,2.85],0.14,0.2,SOD,shBk).position.z=s*2.4}
  // taban topuğu aşınma blokları (dış yüz boyunca)
  for(let r=0;r<2;r++)for(let q=0;q<8;q++){const z=-2.05+q*0.586,x=3.33+r*0.12,y=0.25+r*0.55;const b=box(0.22,0.4,0.42,BLK,shBk,x+0.08,y,z);b.rotation.z=-0.2}
  // ön taban aşınma şeritleri
  for(let q=0;q<5;q++){const s_=seg([3.58,1.25],[3.45,2.7],0.06,0.55,WEAR,shBk);s_.position.z=-1.8+q*0.9}}
'''
rep("// silindirler (kendi rengiyle)\nfunction makeCylS",SB+"// silindirler (kendi rengiyle)\nfunction makeCylS")
# ---- sondaj makinesi: paletli üst delici; mast yatırıldığında gövdeye/kabine girmez (sağ şeritte, beşik desteğine yatar) ----
a=s.index("  else if(id==='dr'){const Y=GDY;");b=s.index("g.userData.mast=mg;g.userData.head=head;g.userData.rod=rod}",a)+len("g.userData.mast=mg;g.userData.head=head;g.userData.rod=rod}")
DR=r'''  else if(id==='dr'){const Y=GDY,BLK=M('#2a2c31'),CPd=M('#26282d');
    // palet ve şasi (eski ölçüler: 3.6 m palet, iz 2.2 m)
    for(const s of[-1,1]){ext([[-1.8,0.12],[1.75,0.12],[1.85,0.3],[1.6,0.62],[-1.6,0.62],[-1.85,0.3]],0.45,DARK,g,s*1.1,0.03);cyl(0.3,0.47,STEEL,g,-1.5,0.36,s*1.1,'z',12);cyl(0.3,0.47,STEEL,g,1.5,0.36,s*1.1,'z',14);for(let i=0;i<5;i++)box(0.62,0.07,0.5,WORN,g,-1.6+i*0.8,0.07,s*1.1).noOutline=true}
    box(4.3,0.32,1.9,BLK,g,-0.15,0.82,0);
    // güç ünitesi + kompresör kaputu (sol-orta), radyatör ızgarası arkada
    rbox(2.7,1.25,1.7,0.12,Y,g,-0.95,1.62,-0.35);for(let i=0;i<7;i++)box(1.9,0.03,0.02,DARK,g,-1.05,1.2+i*0.13,-1.21);
    box(0.04,0.95,1.4,DARK,g,-2.31,1.6,-0.35);for(let i=0;i<6;i++)box(0.02,0.85,0.04,STEEL,g,-2.33,1.6,-0.95+i*0.24);
    cyl(0.07,0.6,DARK,g,-1.6,2.5,-0.6,null,8);cyl(0.3,0.9,DARK,g,0.0,1.55,0.1,null,12);
    // sağ yürüme yolu + korkuluk (mast bu şeridin üstüne yatar)
    box(3.4,0.05,0.62,STEEL,g,-0.6,1.03,0.86);for(const x of[-2.1,-1.0,0.1])box(0.04,0.75,0.04,M('#e9e3d2'),g,x,1.42,1.15).noOutline=true;box(2.3,0.04,0.04,M('#e9e3d2'),g,-1.0,1.8,1.15).noOutline=true;
    // mast beşiği (taşıma desteği, arkada)
    box(0.25,0.85,0.25,BLK,g,-2.2,1.42,0.75);box(0.5,0.1,0.55,BLK,g,-2.2,1.84,0.75);
    // kabin: önde solda, ROPS, büyük camlar
    {const x0=0.55,x1=1.95,z0=-1.2,z1=-0.12,cx=(x0+x1)/2,cz=(z0+z1)/2,yb=1.0,yt=3.05;
     rbox(x1-x0,0.5,z1-z0,0.05,Y,g,cx,yb+0.25,cz);
     for(const[x,z]of[[x0+0.04,z0+0.04],[x0+0.04,z1-0.04],[x1-0.04,z0+0.04],[x1-0.04,z1-0.04]])box(0.07,yt-yb-0.5,0.07,CPd,g,x,yb+0.5+(yt-yb-0.5)/2,z).noOutline=true;
     rbox(x1-x0+0.1,0.1,z1-z0+0.1,0.03,Y,g,cx,yt,cz).noOutline=true;
     const gw=box(0.025,yt-yb-0.6,z1-z0-0.1,GLASS,g,x1-0.01,yb+0.5+(yt-yb-0.6)/2,cz);gw.rotation.z=0.06;
     box(x1-x0-0.1,yt-yb-0.62,0.02,GLASS,g,cx,yb+0.5+(yt-yb-0.6)/2,z0+0.01);box(x1-x0-0.1,yt-yb-0.62,0.02,GLASS,g,cx,yb+0.5+(yt-yb-0.6)/2,z1-0.01);
     box(0.02,yt-yb-0.9,z1-z0-0.1,GLASS,g,x0+0.01,yb+0.6+(yt-yb-0.9)/2,cz);box(0.35,0.45,0.4,DARK,g,cx-0.2,yb+0.75,cz);
     {const b=box(0.12,0.12,0.12,M('#ff8a1a',0,0,{emissive:lin('#ff6a00'),emissiveIntensity:0.6}),g,x0+0.25,yt+0.11,cz);b.noOutline=true}}
    // bom: şasi önünden mast tutucuya (sabit)
    ext([[1.75,1.0],[2.25,1.0],[2.65,1.85],[2.65,2.3],[2.3,2.3],[1.75,1.35]],0.4,Y,g,0.75,0.03);cyl(0.13,0.55,STEEL,g,2.55,2.05,0.75,'z',12);
    const mg=new THREE.Group();mg.position.set(2.55,2.05,0.75);g.add(mg);
    // mast (besleme kirişi): alt ucu yerde (yerel -1.95), üstte döner kafa yolu
    box(0.36,10.3,0.42,Y,mg,0,3.2,0);box(0.1,10.1,0.12,DARK,mg,0.24,3.2,0);for(let i=0;i<10;i++)box(0.42,0.05,0.5,DARK,mg,0,-1.3+i*1.05,0);
    box(0.55,0.25,0.65,DARK,mg,0,-1.85,0);box(0.3,0.5,0.4,STEEL,mg,0.1,-1.55,0);box(0.4,0.35,0.5,DARK,mg,0,8.25,0);cyl(0.14,0.5,STEEL,mg,0.05,8.35,0,'z',12);
    // tij karuseli (mastın yanında, mastla birlikte hareket eder)
    {const RC=new THREE.Group();RC.position.set(-0.05,2.6,0.42);mg.add(RC);cyl(0.2,0.12,DARK,RC,0,-1.7,0,null,12);cyl(0.2,0.12,DARK,RC,0,1.7,0,null,12);cyl(0.04,3.4,STEEL,RC,0,0,0,null,6);
     for(let i=0;i<6;i++){const a=i/6*Math.PI*2;cyl(0.045,3.3,CHROME,RC,Math.cos(a)*0.13,0,Math.sin(a)*0.13,null,6)}}
    const head=new THREE.Group();mg.add(head);box(0.5,0.6,0.5,M('#2f3a46'),head,0.25,0,0);cyl(0.12,0.4,STEEL,head,0.25,-0.45,0,null,10);
    const rod=cyl(0.055,1,CHROME,mg,0.25,0,0,null,8);
    g.userData.mast=mg;g.userData.head=head;g.userData.rod=rod}'''
s=s[:a]+DR+s[b:]
rep("const hy=v.g.userData.head.position.y-0.6,rl=Math.max(0.1,hy+1.3);","const hy=v.g.userData.head.position.y-0.6,rl=Math.max(0.1,hy+1.95);")
# ---- harvester: marka renk düzeni yerine kendi renklerimiz (sarı gövde, koyu gri şasi, gri jant); vinç dinlenme konumu öne, alçak ----
rep("function hvModel(g){const GR_=M('#3d6e2f'),GRD_=M('#2c5222'),YH=M('#f2b31a')","function hvModel(g){const GR_=M('#e0a90f'),GRD_=M('#3a3d42'),YH=M('#9aa0a8')")
rep("const HVQ={ph:0,t:0,tree:-1,fell:-1,sl:0,rch:3.2,ht:-0.6,","const HVQ={ph:0,t:0,tree:-1,fell:-1,sl:0,rch:4.6,ht:0.1,")
rep("HVQ.rch=lerp(HVQ.rch,3.2,dt*2);HVQ.ht=lerp(HVQ.ht,-0.6,dt*2)","HVQ.rch=lerp(HVQ.rch,4.6,dt*2);HVQ.ht=lerp(HVQ.ht,0.1,dt*2)")
rep(">prototip v0.34<",">prototip v0.35<")
open(p,'w').write(s);print('p38 ok')
