/* ---------- Makinelerin çamurlanması: yapışan topaklar ve renk ---------- */
const MUDC=new THREE.Color(lin('#6b4528'));
function mudMat(m){const c=m.clone();c.userData.base=m.color.clone();return c}
const EXW=mudMat(WORN),EXS=mudMat(STEEL),EXY=mudMat(YD),EXTR=mudMat(WORN),DZTR=mudMat(WORN),DZBL=mudMat(DY);
for(const o of BKMESH)o.traverse(q=>{if(q.isMesh&&!q.isOutline){if(q.material===WORN)q.material=EXW;else if(q.material===STEEL)q.material=EXS;else if(q.material===YD)q.material=EXY}});
tracks.l.im.material=EXTR;tracks.r.im.material=EXTR;dzTracks.l.material=DZTR;dzTracks.r.material=DZTR;
bladeG.traverse(q=>{if(q.isMesh&&!q.isOutline&&q.material===DY)q.material=DZBL});
for(const c of TRUCKS)c.TRB.userData.base=c.TRB.color.clone();
function mudSlots(parent,n,gen){const im=new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1,0),TOON('#ffffff'),n);im.castShadow=true;parent.add(im);const o=new THREE.Object3D(),c=new THREE.Color();
  for(let i=0;i<n;i++){const[x,y,z,s]=gen(i);o.position.set(x,y,z);o.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3);o.scale.set(s,s*0.6,s*(0.8+Math.random()*0.5));o.updateMatrix();im.setMatrixAt(i,o.matrix);
    const p=Math.random()<0.2?CT:CD,k=0.65+Math.random()*0.35;c.setRGB(p[0]*k,p[1]*k,p[2]*k);im.setColorAt(i,c)}im.count=0;return im}
const MUD={bk:mudSlots(bkG,80,()=>{const i=(Math.random()*(SHELL.length-1))|0,a=SHELL[i],b=SHELL[i+1],t=Math.random(),n=SEGN[i],sd=Math.random()<0.6?1:-1;
    return[a[0]+(b[0]-a[0])*t+n[0]*0.04*sd,a[1]+(b[1]-a[1])*t+n[1]*0.04*sd,(Math.random()-.5)*1.15,0.03+Math.random()*0.06]}),
  exT:mudSlots(chassis,50,()=>[(Math.random()-.5)*3.4,0.72,(Math.random()<0.5?-1:1)*(1.15+(Math.random()-.5)*0.3),0.04+Math.random()*0.07]),
  bl:mudSlots(bladeG,100,()=>{const pr=[[0.02,0],[-0.22,0.35],[-0.36,0.8],[-0.38,1.25]],i=(Math.random()*3)|0,t=Math.random(),y=pr[i][1]+(pr[i+1][1]-pr[i][1])*t;
    return[pr[i][0]+(pr[i+1][0]-pr[i][0])*t+0.06,y*Math.random(),(Math.random()-.5)*4.1,0.04+Math.random()*0.08]}),
  dzT:mudSlots(dzG,60,()=>[(Math.random()-.5)*3.4,0.74,(Math.random()<0.5?-1:1)*(1.125+(Math.random()-.5)*0.3),0.05+Math.random()*0.08])};
ex.mudB=0;ex.mudT=0;DZ.mudB=0;DZ.mudT=0;
function mudUpdate(dt){ex.mudB=Math.max(0,ex.mudB-dt*0.002);ex.mudT=Math.max(0,ex.mudT-dt*0.001);DZ.mudB=Math.max(0,DZ.mudB-dt*0.0015);DZ.mudT=Math.max(0,DZ.mudT-dt*0.001);for(const c of TRUCKS)c.TRK.mud=Math.max(0,c.TRK.mud-dt*0.001);
  if(nO.y<-0.6&&ex.tool==='bucket')ex.mudB=Math.max(0,ex.mudB-dt*0.01);
  const tint=(m,v)=>m.color.copy(m.userData.base).lerp(MUDC,Math.min(1,v)*0.65);
  tint(EXW,ex.mudB);tint(EXS,ex.mudB*0.7);tint(EXTR,ex.mudT);tint(DZTR,DZ.mudT);tint(DZBL,DZ.mudB*0.6);for(const c of TRUCKS)tint(c.TRB,c.TRK.mud);
  MUD.bk.count=Math.floor(Math.min(1,ex.mudB)*80);MUD.exT.count=Math.floor(Math.min(1,ex.mudT)*50);MUD.bl.count=Math.floor(Math.min(1,DZ.mudB)*100);MUD.dzT.count=Math.floor(Math.min(1,DZ.mudT)*60)}
function onLoose(x,z){const k=T.near(x,z);return k>=0&&(T.c[k]<0.5||Math.abs(T.h[k]-T.h0[k])>0.05)}

