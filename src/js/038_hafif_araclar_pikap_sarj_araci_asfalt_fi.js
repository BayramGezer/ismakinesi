/* ---------- Hafif araçlar: pikap, şarj aracı, asfalt finişeri, silindir, sondaj makinesi ---------- */
const VEH={};
function vehModel(id){const g=new THREE.Group();g.rotation.order='YZX';scene.add(g);const W=[],add=(x,z,r,w,mat,front)=>{const wg=new THREE.Group();wg.position.set(x,r,z);g.add(wg);const sp=new THREE.Group();wg.add(sp);cyl(r,w,RUBBER,sp,0,0,0,'z',18);cyl(r*0.55,w+0.02,mat||STEEL,sp,0,0,0,'z',12);W.push({g:wg,s:sp,front,r});return wg};
  const CP=M('#26282d');
  if(id==='pk'){const B=M('#f2f2ee'),BD=M('#c9c9c4');
    box(5.0,0.25,1.6,DARK,g,0,0.55,0);rbox(1.45,0.6,1.85,0.12,B,g,1.75,0.98,0);rbox(1.95,0.95,1.85,0.12,B,g,0.15,1.35,0);
    box(0.03,0.55,1.6,GLASS,g,1.13,1.55,0);box(1.6,0.45,0.02,GLASS,g,0.15,1.6,0.93);box(1.6,0.45,0.02,GLASS,g,0.15,1.6,-0.93);
    box(1.95,0.08,1.85,BD,g,-1.75,0.72,0);for(const s of[-1,1])box(1.95,0.5,0.06,B,g,-1.75,0.98,s*0.9);box(0.06,0.5,1.85,B,g,-2.72,0.98,0);
    box(0.25,0.25,1.95,DARK,g,2.55,0.6,0);box(0.2,0.2,1.95,DARK,g,-2.8,0.55,0);for(const s of[-1,1]){const l=box(0.05,0.12,0.3,GLAMP,g,2.5,1.0,s*0.62);l.noOutline=true}
    {const b=box(0.2,0.09,1.2,M('#ff8a1a',0,0,{emissive:lin('#ff6a00'),emissiveIntensity:0.6}),g,0.2,1.86,0);b.noOutline=true}
    cyl(0.012,2.6,M('#ff7a1a'),g,-2.6,2.1,-0.85,null,5);{const f=box(0.02,0.25,0.4,M('#ff3b1a'),g,-2.6,3.3,-0.65);f.noOutline=true}
    cyl(0.32,0.05,STEEL,g,-1.6,0.78,0.3,null,16);box(0.6,0.05,0.15,M('#7a4a2a'),g,-2.1,0.8,-0.4);
    for(const s of[-1,1]){add(1.6,s*0.82,0.38,0.28,null,true);add(-1.55,s*0.82,0.38,0.28,null,false)}}
  else if(id==='ch'){const R=M('#d8402c'),WH=M('#ecebe6');
    box(6.6,0.35,1.1,DARK,g,0,0.75,0);rbox(1.6,1.7,2.35,0.12,R,g,2.75,1.75,0);box(0.03,0.75,2.1,GLASS,g,3.56,2.05,0);
    for(const s of[-1,1])box(0.8,0.6,0.02,GLASS,g,2.85,2.05,s*1.18);
    {const t=cyl(0.85,3.3,WH,g,0.15,1.85,0,'x',20);cyl(0.9,0.1,DARK,g,1.8,1.85,0,'x',20);cyl(0.9,0.1,DARK,g,-1.5,1.85,0,'x',20)}
    box(1.6,0.9,2.2,R,g,-2.45,1.45,0);{const r=cyl(0.55,0.9,DARK,g,-2.6,2.35,0,'z',16);cyl(0.58,0.08,R,g,-2.6,2.35,0.48,'z',16);cyl(0.58,0.08,R,g,-2.6,2.35,-0.48,'z',16)}
    {const h=cyl(0.04,1.6,M('#111'),g,-3.25,1.6,0.3,null,6);h.rotation.z=0.4}
    {const pl=box(0.02,0.55,0.55,M('#ff8a1a'),g,-3.26,1.55,-0.5);pl.rotation.x=Math.PI/4;pl.noOutline=true}
    for(const s of[-1,1]){const p=box(0.02,0.5,0.5,M('#ff8a1a'),g,0.15,1.85,s*0.86);p.rotation.x=Math.PI/4;p.noOutline=true}
    for(const s of[-1,1]){const b=box(0.12,0.12,0.12,M('#ff8a1a',0,0,{emissive:lin('#ff6a00'),emissiveIntensity:0.6}),g,2.4,2.68,s*0.9);b.noOutline=true;const l=box(0.05,0.15,0.3,GLAMP,g,3.58,1.2,s*0.85);l.noOutline=true}
    box(0.3,0.3,2.4,DARK,g,3.6,0.85,0);cyl(0.07,1.2,DARK,g,2.05,2.4,1.0,null,8);box(0.06,0.55,1.5,DARK,g,3.57,1.35,0);for(let i=0;i<4;i++)box(0.07,0.04,1.4,STEEL,g,3.59,1.15+i*0.13,0);for(const s of[-1,1]){box(0.05,0.05,0.35,DARK,g,3.35,2.3,s*1.32);box(0.06,0.38,0.2,DARK,g,3.35,2.2,s*1.5);box(0.9,0.06,0.5,DARK,g,2.4,1.12,s*1.05);box(0.35,0.06,0.3,STEEL,g,3.05,0.68,s*1.12);box(0.35,0.06,0.3,STEEL,g,3.05,0.98,s*1.12)}box(6.2,0.18,0.12,DARK,g,-0.1,0.66,0.42);box(6.2,0.18,0.12,DARK,g,-0.1,0.66,-0.42);cyl(0.28,0.9,STEEL,g,1.05,0.95,-1.0,'x',14);box(0.5,0.45,0.6,DARK,g,1.05,0.95,0.95);{const bm=new THREE.Group();bm.position.set(-3.1,2.1,0.75);g.add(bm);box(0.25,0.25,0.25,DARK,bm,0,0,0);const a=box(2.4,0.16,0.16,M('#d8402c'),bm,-0.9,0.45,0);a.rotation.z=-0.4;cyl(0.03,2.3,M('#111'),bm,-0.95,0.32,0.12,'x',6).rotation.z=-0.4}for(const s of[-1,1])box(1.2,0.08,0.7,DARK,g,-1.9,1.05,s*1.08);
    for(const s of[-1,1]){add(2.4,s*1.0,0.55,0.4,null,true);add(-1.4,s*1.0,0.55,0.4,null,false);add(-2.4,s*1.0,0.55,0.4,null,false)}}
  else if(id==='pv'){const Y=GDY;
    for(const s of[-1,1]){box(3.0,0.55,0.4,DARK,g,0,0.3,s*1.15);for(let i=0;i<5;i++)cyl(0.2,0.42,WORN,g,-1.2+i*0.6,0.25,s*1.15,'z',10)}
    box(3.2,0.8,1.9,Y,g,0,1.0,0);rbox(1.6,0.8,1.8,0.1,Y,g,-0.4,1.75,0);
    for(const s of[-1,1]){const w=box(1.6,0.06,0.95,Y,g,2.15,1.25,s*0.98);w.rotation.x=s*0.55}box(1.6,0.6,0.06,Y,g,2.15,0.95,0);box(0.06,0.7,2.2,Y,g,2.95,1.1,0);
    box(0.4,0.35,3.8,DARK,g,-2.45,0.4,0);cyl(0.17,3.8,STEEL,g,-2.05,0.25,0,'z',10);
    const sc=new THREE.Group();sc.position.set(-2.9,0,0);g.add(sc);box(0.7,0.45,3.6,Y,sc,0,0.3,0);box(0.75,0.05,3.6,STEEL,sc,0,0.05,0);for(const s of[-1,1])box(0.75,0.6,0.06,Y,sc,0,0.4,s*1.82);box(0.1,0.25,3.4,DARK,sc,-0.38,0.55,0);
    box(0.8,0.06,1.2,STEEL,g,-1.4,1.55,0);for(const x of[-1.75,-0.55])for(const z of[-0.9,0.9])box(0.06,1.5,0.06,CP,g,x,2.3,z).noOutline=true;rbox(1.5,0.1,2.2,0.04,Y,g,-1.15,3.05,0).noOutline=true;
    box(0.4,0.6,0.4,DARK,g,-1.5,1.9,0.5);box(0.5,0.5,0.6,DARK,g,-1.5,1.85,-0.5);cyl(0.07,0.6,DARK,g,-0.3,2.35,0.6,null,8);
    {const b=box(0.12,0.12,0.12,M('#ff8a1a',0,0,{emissive:lin('#ff6a00'),emissiveIntensity:0.6}),g,-1.15,3.15,0);b.noOutline=true}
    // finişer: helezon (burgu) kanatları, tabla genişletme kolları, iki yan kumanda konsolu ve koltuk, ön itme makaraları, yan basamaklar, egzoz
    {const BK=M('#2a2c31');for(let i=0;i<14;i++){const f=box(0.05,0.32,0.08,STEEL,g,-2.05,0.25,-1.75+i*0.27);f.rotation.x=i*0.6}
     for(const s_ of[-1,1]){box(0.5,0.35,0.3,GDY,sc,-0.05,0.35,s_*2.0);box(0.6,0.04,0.35,STEEL,sc,-0.05,0.05,s_*2.0);
       box(0.45,0.5,0.4,BK,g,-1.75,1.85,s_*0.95);box(0.35,0.08,0.25,M('#c9ccd2'),g,-1.62,2.12,s_*0.95);box(0.5,0.12,0.45,BK,g,-1.2,1.85,s_*0.55);box(0.08,0.45,0.45,BK,g,-1.45,2.1,s_*0.55);
       box(0.6,0.05,0.3,STEEL,g,-1.9,0.75,s_*1.28);box(0.6,0.05,0.3,STEEL,g,-1.9,1.1,s_*1.28)}
     cyl(0.14,0.25,STEEL,g,3.05,0.55,0.6,'z',12);cyl(0.14,0.25,STEEL,g,3.05,0.55,-0.6,'z',12);cyl(0.08,0.8,BK,g,-0.1,2.4,-0.7,null,8)}
    g.userData.screed=sc}
  else if(id==='rl'){const Y=GDY;
    for(const x of[-1.7,1.7]){cyl(0.62,2.0,STEEL,g,x,0.62,0,'z',22);cyl(0.3,2.06,DARK,g,x,0.62,0,'z',12);box(1.5,0.12,2.25,Y,g,x,1.32,0);for(const s of[-1,1])box(1.5,0.8,0.08,Y,g,x,0.9,s*1.1)}
    box(1.6,0.9,1.4,Y,g,-0.2,1.5,0);box(0.6,0.5,0.6,DARK,g,0.6,1.3,0);box(0.7,0.08,1.0,STEEL,g,0.1,1.98,0);box(0.4,0.55,0.45,DARK,g,0.1,2.25,0);
    for(const x of[-0.4,0.7])for(const z of[-0.6,0.6])box(0.06,1.6,0.06,CP,g,x,2.75,z).noOutline=true;rbox(1.4,0.08,1.4,0.04,Y,g,0.15,3.57,0).noOutline=true;
    cyl(0.06,0.6,DARK,g,-0.7,2.2,0.5,null,8);{const b=box(0.12,0.12,0.12,M('#ff8a1a',0,0,{emissive:lin('#ff6a00'),emissiveIntensity:0.6}),g,0.15,3.67,0);b.noOutline=true}
    // tandem silindir: orta mafsal, tambur sıyırıcıları, su püskürtme boruları, su tankı, basamaklar, motor kaputu ızgarası, farlar
    {const BK=M('#2a2c31');box(0.5,0.35,0.6,BK,g,0.75,0.85,0);cyl(0.12,0.7,STEEL,g,0.75,0.85,0,null,10);
     for(const x of[-1.7,1.7]){const d=x>0?1:-1;box(0.08,0.06,2.0,BK,g,x+d*0.66,0.5,0);cyl(0.04,2.0,STEEL,g,x+d*0.55,1.18,0,'z',6);for(let i=0;i<6;i++)box(0.04,0.08,0.04,M('#4a90c2'),g,x+d*0.55,1.12,-0.85+i*0.34).noOutline=true}
     rbox(1.2,0.5,1.5,0.12,GDY,g,-0.35,2.2,0);box(0.04,0.4,1.1,BK,g,-0.98,1.55,0);for(let i=0;i<5;i++)box(0.05,0.03,1.0,STEEL,g,-1.0,1.4+i*0.08,0);
     for(const s_ of[-1,1]){box(0.35,0.05,0.25,STEEL,g,0.55,0.75,s_*0.82);box(0.35,0.05,0.25,STEEL,g,0.55,1.05,s_*0.82);box(0.06,0.6,0.06,M('#26282d'),g,0.95,2.45,s_*0.45).noOutline=true}
     box(0.3,0.08,0.6,BK,g,0.7,2.15,0);box(0.4,0.45,0.1,BK,g,0.35,2.4,0.0);
     for(const s_ of[-1,1])for(const x of[-0.5,0.85]){const l=box(0.05,0.1,0.18,GLAMP,g,x<0?-0.95:1.05,1.85,s_*0.5);l.noOutline=true}}
    g.userData.drums=[]}
  else if(id==='dr'){const Y=GDY,BLK=M('#2a2c31'),CPd=M('#26282d');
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
    g.userData.mast=mg;g.userData.head=head;g.userData.rod=rod}
  else if(id==='hv'){g.userData.W=W;hvModel(g)}
  else if(id==='wl'){g.userData.W=W;wlModel(g)}
  else if(id==='lb'){lbModel(g,add)}
  else if(id==='tk'){tkModel(g,W)}
  else if(id==='fl'){flModel(g,W)}
  g.userData.W=W;return g}
function vDef(id,o){const g=vehModel(id),v=Object.assign({id,x:0,z:0,yaw:0,v:0,w:0,steer:0,eng:0,crank:0,rpm:0,pow:0,idle:true,lastIn:-1e9,moving:false,wr:0,ts:0,u:{thr:0,st:0,ax:0,act:0},g,fpush:0},o);
  v.body=[];for(const x of[v.L0,0,v.L1])for(const s of[-1,1])v.body.push([x,0.6,s*v.W]);v.body.push([v.L1,1.4,0],[v.L0,1.4,0]);
  outline(g);VEH[id]=v;return v}
vDef('pk',{name:'Pikap',x:-6,z:-9,yaw:0,M:2300,P:110e3,vmax:22,xf:1.6,xr:-1.55,W:0.95,L0:-2.85,L1:2.7,cab:[0.25,1.55,-0.4],look:[9,0.9,-0.4],camY:1.4,fuel:0.02,exh:[-2.7,0.4,0.6],idleR:750,maxR:4200});
vDef('ch',{name:'Şarj aracı',x:-18,z:-17,yaw:-Math.PI/2,M:15000,P:220e3,vmax:16,xf:2.4,xr:-1.9,W:1.25,L0:-3.4,L1:3.7,cab:[2.7,2.55,-0.45],look:[10,1.0,-0.45],camY:2.4,fuel:0.05,exh:[2.05,3.0,1.0],idleR:700,maxR:2100,holeP:0});
vDef('pv',{name:'Asfalt finişeri',x:-30,z:-17,yaw:-Math.PI/2,M:18000,P:130e3,vmax:1.8,track:true,xf:1.3,xr:-1.3,W:1.85,L0:-3.3,L1:3.0,cab:[-1.15,2.75,0.4],look:[6,-0.4,0],camY:2.3,fuel:0.05,exh:[-0.3,2.7,0.6],idleR:800,maxR:2000,sd:0});
vDef('rl',{name:'Silindir',x:-35,z:-17,yaw:-Math.PI/2,M:10000,P:75e3,vmax:3.2,xf:1.7,xr:-1.7,W:1.15,L0:-2.4,L1:2.4,cab:[0.1,2.7,0.0],look:[8,-0.2,0],camY:2.1,fuel:0.03,exh:[-0.7,2.5,0.5],idleR:850,maxR:2200,drum:true});
vDef('dr',{name:'Sondaj makinesi',x:-24,z:-17,yaw:-Math.PI/2,M:21000,P:250e3,vmax:1.1,track:true,xf:1.5,xr:-1.5,W:1.4,L0:-2.3,L1:2.6,cab:[0.95,2.55,-0.65],look:[8,-0.5,0.2],camY:2.6,fuel:0.06,exh:[-1.8,3.3,0.6],idleR:900,maxR:2000,ma:0,hole:null,htype:'bl',depth:0});
vDef('hv',{name:'Harvester',x:-72,z:-6,yaw:Math.PI,M:22900,P:200e3,vmax:6,xf:2.3,xr:-2.1,W:1.4,L0:-3.9,L1:3.9,cab:[1.9,2.75,0.27],look:[10,-0.6,0.3],camY:2.4,fuel:0.05,exh:[-1.6,3.2,-0.6],idleR:800,maxR:1900});
vDef('wl',{name:'Ön yükleyici',x:-12,z:-19,yaw:-Math.PI/2,M:23000,P:225e3,vmax:10,xf:1.78,xr:-1.78,W:1.45,L0:-4.6,L1:5.2,cab:[-0.95,3.15,0],look:[10,-0.4,0],camY:2.6,fuel:0.06,exh:[-2.3,3.3,0.45],idleR:750,maxR:2000,la:-0.35,bt:0.15,load:0,mf:0.3,lift:0,fres:0});
vDef('tk',{name:'Traktör',x:-42,z:-17,yaw:-Math.PI/2,M:6200,P:82e3,vmax:11,xf:1.35,xr:-1.25,W:1.1,L0:-4.5,L1:2.75,cab:[-0.85,2.35,0],look:[9,-0.3,0],camY:2.2,fuel:0.025,exh:[-0.02,2.95,0.55],idleR:800,maxR:2200,pl:0,pdep:0,plA:0,fres:0});
vDef('fl',{name:'Forklift',x:-49,z:-17,yaw:-Math.PI/2,M:5200,P:45e3,vmax:5.5,xf:0.55,xr:-1.15,W:0.62,L0:-1.9,L1:1.05,cab:[-0.65,1.95,0],look:[6,-0.35,0],camY:1.8,fuel:0.015,exh:[-1.25,2.2,0.4],idleR:800,maxR:2600,fh:0,ft:0,car:null,rs:0,fres:0});
vDef('lb',{name:'Lowbed',x:6,z:-40,yaw:0,M:32000,P:440e3,vmax:20,xf:2.6,xr:-1.7,W:1.25,L0:-2.9,L1:3.7,cab:[2.7,3.0,-0.6],look:[12,0.6,-0.6],camY:3.0,fuel:0.05,exh:[1.05,3.6,0.95],idleR:600,maxR:1900,cargo:[]});
const VORD=['dr','ch','pv','rl','pk','hv','wl','lb','tk','fl'],DEFP0={tk:[-42,-17],fl:[-49,-17],lb:[6,-40],wl:[-12,-19],dr:[-24,-17],ch:[-18,-17],pv:[-30,-17],rl:[-35,-17],pk:[-6,-9],hv:[-72,-6]};
function vPose(v){if(v.id==='lb'){const p=LBD.skip;LBD.skip=true;try{vPose0(v)}finally{LBD.skip=p}lbPose(v);return}vPose0(v)}
function vPose0(v){const c=Math.cos(v.yaw),s=Math.sin(v.yaw),H=(a,b)=>T.sample(v.x+c*a+s*b,v.z-s*a+c*b);
  const hf=(H(v.xf,-v.W*0.85)+H(v.xf,v.W*0.85))/2,hb=(H(v.xr,-v.W*0.85)+H(v.xr,v.W*0.85))/2,hl=(H(v.xf,-v.W*0.85)+H(v.xr,-v.W*0.85))/2,hr=(H(v.xf,v.W*0.85)+H(v.xr,v.W*0.85))/2,L=v.xf-v.xr;
  v.g.position.set(v.x,hb+(hf-hb)*(-v.xr/L)+0.01,v.z);v.g.rotation.set(Math.atan2(hl-hr,2*v.W*0.85)*0.9,v.yaw,Math.atan2(hf-hb,L));
  for(const w of v.g.userData.W){w.s.rotation.z=-v.wr*(0.38/w.r);if(w.front)w.g.rotation.y=v.steer}
  if(v.id==='dr'){const mg=v.g.userData.mast;mg.rotation.z=(1-v.ma)*1.52;const span=8.6,f=v.hole&&v.depth>0?((v.depth%4)/4):0;v.g.userData.head.position.y=8.0-f*span;
    const hy=v.g.userData.head.position.y-0.6,rl=Math.max(0.1,hy+1.95);v.g.userData.rod.scale.y=rl;v.g.userData.rod.position.y=hy-rl/2}
  if(v.id==='pv')v.g.userData.screed.position.y=(1-v.sd)*0.35;
  if(v.id==='hv')v.g.userData.fr.rotation.y=v.steer*0.8;
  if(v.id==='wl'){v.g.userData.fr.rotation.y=v.steer*1.15;if(v.lift>0){v.g.rotation.z+=v.lift;v.g.position.y+=Math.sin(v.lift)*(-v.xr)}}
  v.g.updateMatrixWorld(true)}
function vehBlock(x,z,rad,skip){for(const id of VORD){const v=VEH[id];if(v===skip||!ACT[id])continue;const dx=x-v.x,dz=z-v.z,c=Math.cos(v.yaw),s=Math.sin(v.yaw),lx=dx*c-dz*s,lz=dx*s+dz*c;
  if(Math.abs(lx-(v.L0+v.L1)/2)<(v.L1-v.L0)/2+rad&&Math.abs(lz)<v.W+rad)return true}return false}
function vehHit(v,nx,nz,ny){if(v.id==='lb'&&v.cargo&&v.cargo.length&&!vehHit.in){vehHit.in=1;const sv=v.cargo.map(k=>[k,ACT[k]]);for(const k of v.cargo)ACT[k]=false;try{return vehHit(v,nx,nz,ny)}finally{for(const[k,a]of sv)ACT[k]=a;vehHit.in=0}}const c=Math.cos(ny),s=Math.sin(ny),r=v.W;for(let a=v.L0+r*0.6;a<=v.L1-r*0.6+0.01;a+=Math.max(0.8,(v.L1-v.L0-r)/4)){const px=nx+c*a,pz=nz-s*a;
  if(ACT.ex&&Math.hypot(px-ex.x,pz-ex.z)<2.5*EXSC+r||(ACT.ex2&&EXP&&Math.hypot(px-EXP.x,pz-EXP.z)<2.5*EXP.s+r)||(ACT.ex3&&EXP3&&Math.hypot(px-EXP3.x,pz-EXP3.z)<2.5*EXP3.s+r))return true;if(ACT.dz&&Math.hypot(px-DZ.x,pz-DZ.z)<3.0+r)return true;
  if(trkBlock(px,pz,r)||shBlock(px,pz,r)||gdBlock0(px,pz,r)||vehBlock(px,pz,r,v))return true}return false}
const Z_VH=()=>({thr:0,st:0,ax:0,act:0,tl:0});
function readVeh(){const i={thr:ax('KeyW','KeyS'),st:ax('KeyA','KeyD'),ax:ax('KeyR','KeyF')+ax('ArrowUp','ArrowDown'),tl:ax('ArrowLeft','ArrowRight')+ax('KeyQ','KeyE'),act:(keys.Space||TCH.hit)?1:0};
  if(TCH.on){i.thr+=-tdz(TCH.ly);i.st+=-tdz(TCH.lx);i.ax+=-tdz(TCH.ry);i.tl+=-tdz(TCH.rx)}
  try{const gp=navigator.getGamepads&&[...navigator.getGamepads()].find(g=>g);if(gp){const a=gp.axes,b=gp.buttons,bv=n=>b[n]?b[n].value:0;i.thr+=bv(7)-bv(6);i.st+=-dz(a[0]||0);i.ax+=-dz(a[3]||0);if(b[0]&&b[0].pressed)i.act=1}}catch(e){}
  for(const k of['thr','st','ax','tl'])i[k]=Math.max(-1,Math.min(1,i[k]));return i}
function vehStep(v,u,dt){if(v.id==='lb'&&!LBD.skip){LBD.skip=true;try{return vehStep(v,u,dt)}finally{LBD.skip=false}}v.u=u;v.slide=false;engTick(v,dt);vPose(v);
  const sf=surf(v.x,v.z),wd=waterD(v.x,v.z),W=v.M*9.81,pitch=v.g.rotation.z,rf=Math.max(0.3,v.rpm/v.maxR);let vm=v.vmax*(v.track?1:sf.vf)*(wd>0.5?0.45:1);
  if(v.id==='pv'&&v.sd>0.9)vm=Math.min(vm,0.9);if(v.id==='dr'&&v.ma>0.05)vm=Math.min(vm,0.25);
  const res=((v.track?0.05:sf.r)+Math.min(0.35,wd*0.3))*W+(v.fres||0)*(v.v>=0?1:0.15),thr=u.thr,va=Math.abs(v.v);let a;
  if(Math.abs(thr)>0.03&&thr*v.v<-0.1){a=-Math.sign(v.v)*Math.min(va/dt,5);v.pow=0.1}
  else if(Math.abs(thr)>0.03){const dir=Math.sign(thr),Fe=Math.min((v.track?0.6:(sf.mu||0.6))*W,v.P*0.85*rf/Math.max(va,0.8))*Math.abs(thr);let net=Fe-res;if(net<0&&v.v*dir<=0.02)net=0;a=dir*net/v.M-9.81*Math.sin(pitch);v.pow=Math.min(1,Fe*Math.max(va,0.8)/(v.P*0.85))}
  else{a=-Math.sign(v.v)*Math.min(va/dt,res/v.M+1.2)-9.81*Math.sin(pitch)*(va>0.4?1:0);v.pow=0.05;{const sp=Math.sin(pitch),sl=Math.abs(sp)-(v.track?0.7:(sf.mu||0.6))*Math.cos(pitch);v.slide=sl>0.02;if(v.slide)a-=Math.sign(sp)*9.81*sl}}
  const pv0=v.v;v.v+=a*dt;const lim=vm*(v.track?1:rf*1.15);if(v.v>lim)v.v=Math.max(lim,Math.min(v.v,pv0)-4*dt);if(v.v<-lim*0.45)v.v=Math.min(-lim*0.45,Math.max(v.v,pv0)+4*dt);if(Math.abs(thr)<0.03&&Math.abs(v.v)<0.2&&!v.slide)v.v=0;
  let ny,nx,nz;
  if(v.track){v.w+=(u.st*0.45-v.w)*Math.min(1,dt*3);ny=v.yaw+v.w*dt;nx=v.x+Math.cos(ny)*v.v*dt;nz=v.z-Math.sin(ny)*v.v*dt;v.ts+=v.v*dt}
  else{const st=u.st*0.6*(1-0.6*Math.min(1,va/Math.max(6,v.vmax)));v.steer+=Math.max(-1.1*dt,Math.min(1.1*dt,st-v.steer));const L=v.xf-v.xr,w=v.v*Math.tan(v.steer)/L;ny=v.yaw+w*dt;
    const rx=v.x+Math.cos(v.yaw)*v.xr+Math.cos(ny)*v.v*dt,rz=v.z-Math.sin(v.yaw)*v.xr-Math.sin(ny)*v.v*dt;nx=rx-Math.cos(ny)*v.xr;nz=rz+Math.sin(ny)*v.xr}
  const moved=Math.abs(nx-v.x)+Math.abs(nz-v.z)+Math.abs(ny-v.yaw)>1e-7;
  if(moved){if(Math.abs(nx)<HALF-3.5&&Math.abs(nz)<HALF-3.5&&!vehHit(v,nx,nz,ny)&&!bldMach(v.id,nx-v.x,nz-v.z,dt,thr)){v.x=nx;v.z=nz;v.yaw=ny}
    else{if(Math.abs(v.v)>0.8){shk(v.id,-0.1*Math.sign(v.v)*Math.min(1,Math.abs(v.v)/4),(Math.random()-.5)*0.05,0.03);sfx.hit(0.4,'truck')}v.v=0;v.w=0}}
  v.wr+=v.v*dt/0.38;v.moving=Math.abs(v.v)>0.05||Math.abs(v.w)>0.02;
  if(v.moving){const c=Math.cos(v.yaw),s=Math.sin(v.yaw);trackRuts(v.x+c*(v.xf+v.xr)/2,v.z-s*(v.xf+v.xr)/2,v.yaw,v.W*0.85,(v.xf-v.xr)/2,v.v,v.v,dt,v.track?0.6:0.35,v.M+(v.load||0)*1600);
    if(wd>0.15&&Math.random()<Math.min(1,Math.abs(v.v)*0.3))splash(v.x+c*v.L1,T.sample(v.x,v.z)+wd,v.z-s*v.L1,Math.min(1,wd))}
  VTOOL[v.id]&&VTOOL[v.id](v,u,dt);
  const act=Math.abs(u.thr)+Math.abs(u.st)+Math.abs(u.ax)+Math.abs(u.tl||0)+u.act>0.05;if(act)v.lastIn=performance.now();v.idle=performance.now()-v.lastIn>4000;
  const tgt=v.eng!==2?(v.eng===1?190:0):v.idle?v.idleR:v.idleR+(v.maxR-v.idleR)*(0.35+0.65*Math.max(Math.abs(u.thr),v.pow)),rate=tgt>v.rpm?900:600;v.rpm+=Math.max(-rate*dt,Math.min(rate*dt,tgt-v.rpm));if(v.eng===2&&v.rpm<v.idleR*0.85)v.rpm=v.idleR*0.85}
function vehStepAll(dt){for(const id of VORD){if(!ACT[id])continue;const v=VEH[id];vehStep(v,(MACH===id&&started&&!WALK.on&&v.eng===2)?readVeh():Z_VH(),dt)}}
for(const id of VORD){const v=VEH[id];EXH.push({acc:0,prev:0,src:()=>{tmp.set(...v.exh);v.g.localToWorld(tmp);return tmp},m:()=>v,k:id,big:v.M>12000?1:0.6})}

