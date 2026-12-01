/* ---------- Zincir ve kanca: makine ↔ makine, makine ↔ kaya ---------- */
const CH=[];const MMASS={ex:21000,ex2:70875,ex3:122472,dz:48000,tr:30000,mt:160000,sh:540000,gd:17000};
const chM=new THREE.InstancedMesh(new THREE.BoxGeometry(0.11,0.05,0.07),new THREE.MeshToonMaterial({color:lin('#8a8f96'),gradientMap:GRAD}),8*60);chM.count=0;chM.frustumCulled=false;scene.add(chM);
function endPos(e,out){if(e.t==='r')return out.set(DM.x[e.i],DM.y[e.i]+DM.r[e.i]*0.6,DM.z[e.i]);const g=MGRP()[e.id];out.set(e.lx,e.ly,0);g.localToWorld(out);return out}
function mEnd(id,x,z){const m=MOBJ()[id],c=Math.cos(m.yaw),s=Math.sin(m.yaw),h=mHalf(id)*0.92,fx=m.x+c*h,fz=m.z-s*h,bx=m.x-c*h,bz=m.z+s*h;const front=Math.hypot(fx-x,fz-z)<Math.hypot(bx-x,bz-z);return{t:'m',id,lx:front?h:-h,ly:id==='mt'?1.4:id==='sh'?1.6:0.8}}
function chainKey(){if(!WALK.on){toast('Zincir için önce makineden in (Enter)');return}
  if(WALK.anc){toast('Delme sürüyor…');return}
  const id=nearMach(WALK.x,WALK.z,2.2);
  if(!WALK.pend){if(id){const ex_=CH.findIndex(c=>(c.a.t==='m'&&c.a.id===id)||(c.b.t==='m'&&c.b.id===id));if(ex_>=0&&!keys.ShiftLeft){CH.splice(ex_,1);toast('Zincir çözüldü');return}WALK.pend=mEnd(id,WALK.x,WALK.z);toast(MNAME[id]+' kancalandı: zinciri öbür makineye ya da kayaya götür, H');return}
    let bi=-1,bd=1e9;for(let i=0;i<DM.max;i++){if(!DM.a[i]||DM.t[i]!==1||DM.r[i]<0.28)continue;const d=Math.hypot(DM.x[i]-WALK.x,DM.z[i]-WALK.z)-DM.r[i];if(d<bd){bd=d;bi=i}}
    if(bi>=0&&bd<1.3){WALK.anc={i:bi,t:0};toast('Kayaya ankraj deliği açılıyor…');return}toast('Yakında kancalanacak makine ya da kaya yok');return}
  const a=WALK.pend;let b=null;
  if(id&&!(a.t==='m'&&a.id===id))b=mEnd(id,WALK.x,WALK.z);
  else if(a.t==='m'){let bi=-1,bd=1e9;for(let i=0;i<DM.max;i++){if(!DM.a[i]||DM.t[i]!==1||DM.r[i]<0.28)continue;const d=Math.hypot(DM.x[i]-WALK.x,DM.z[i]-WALK.z)-DM.r[i];if(d<bd){bd=d;bi=i}}if(bi>=0&&bd<1.3){WALK.anc={i:bi,t:0};WALK.pend2=a;WALK.pend=null;toast('Kayaya ankraj deliği açılıyor…');return}}
  if(!b){WALK.pend=null;toast('Zincir bırakıldı');return}
  const A=endPos(a,new THREE.Vector3()),B=endPos(b,new THREE.Vector3()),d=A.distanceTo(B);if(d>12){toast('Zincir yetmiyor (en fazla 12 m)');return}
  if(CH.length>=8)CH.shift();CH.push({a,b,L:Math.max(3,d+0.4)});WALK.pend=null;toast('Zincir bağlandı ('+Math.max(3,d+0.4).toFixed(1)+' m) · çeken makineye bin ve yavaşça sür')}
function endMass(e){if(e.t==='r')return 2600*DM.v[e.i];const id=e.id,M=VEH[id]?VEH[id].M:MMASS[id]||20000;const o=MOBJ()[id],s=surf(o.x,o.z);return M*(1+s.r*12)}
function endDrive(e){if(e.t==='r')return 0;const id=e.id,o=MOBJ()[id];if(id===MACH&&!WALK.on&&o.eng===2)return 2;return 1}
const _ca=new THREE.Vector3(),_cb=new THREE.Vector3();
function moveEnd(e,dx,dz){if(e.t==='r'){const i=e.i;DM.x[i]+=dx;DM.z[i]+=dz;DM.px[i]+=dx*0.6;DM.pz[i]+=dz*0.6;DM.sl[i]=0;DM.rest[i]=0;const g=T.sample(DM.x[i],DM.z[i])+DM.r[i]*0.7;if(DM.y[i]<g){DM.y[i]=g;DM.py[i]=g}return}
  const o=MOBJ()[e.id];o.x+=dx;o.z+=dz;
  // çekilen makine zincir yönüne döner (kanca ucundan)
  const c=Math.cos(o.yaw),s=Math.sin(o.yaw),hx=c*e.lx,hz=-s*e.lx,cr=hx*dz-hz*dx,L=Math.hypot(hx,hz)||1;o.yaw-=cl_(cr/(L*L),-0.02,0.02)*0.5}
function chainStep(dt){if(WALK.pend2&&!WALK.anc&&WALK.pend&&WALK.pend.t==='r'){const a=WALK.pend2,b=WALK.pend;WALK.pend2=null;WALK.pend=null;const A=endPos(a,_ca),B=endPos(b,_cb),d=A.distanceTo(B);if(d<=12){CH.push({a,b,L:Math.max(3,d+0.4)});toast('Kaya zincirlendi')}}
  for(let q=CH.length-1;q>=0;q--){const c=CH[q];if((c.a.t==='r'&&!DM.a[c.a.i])||(c.b.t==='r'&&!DM.a[c.b.i])||(c.a.t==='m'&&!ACT[c.a.id])||(c.b.t==='m'&&!ACT[c.b.id])){CH.splice(q,1);continue}
    const A=endPos(c.a,_ca),B=endPos(c.b,_cb),dx=B.x-A.x,dz=B.z-A.z,d=Math.hypot(dx,dz,B.y-A.y);c.tight=d>c.L-0.05;if(d<=c.L)continue;const e=Math.min(0.25,d-c.L),hx=dx/Math.hypot(dx,dz),hz=dz/Math.hypot(dx,dz);
    const da=endDrive(c.a),db=endDrive(c.b);let fa;// a'nın hareket payı
    if(da!==db)fa=da<db?1:0;else{const ma=endMass(c.a),mb=endMass(c.b);fa=mb/(ma+mb)}
    if(da===2||db===2){const P=da===2?c.a:c.b,F=da===2?c.b:c.a,mp=endMass(P)*1.5,mf=endMass(F),k=mf/(mp+mf);if(P===c.a){fa=k}else fa=1-k}
    moveEnd(c.a,hx*e*fa,hz*e*fa);moveEnd(c.b,-hx*e*(1-fa),-hz*e*(1-fa));
    if(Math.random()<dt*2&&e>0.02)sfx.clank&&sfx.clank()}}
function chainDraw(){let n=0;const o=_bo;for(const c of CH){const A=endPos(c.a,_ca),B=endPos(c.b,_cb),d=A.distanceTo(B),sag=d<c.L?Math.sqrt(c.L*c.L-d*d)*0.5:0,m=Math.min(60,Math.ceil(c.L/0.11));
  let px=A.x,py=A.y,pz=A.z;for(let i=1;i<=m&&n<chM.instanceMatrix.count;i++){const t=i/m;let x=A.x+(B.x-A.x)*t,z=A.z+(B.z-A.z)*t,y=A.y+(B.y-A.y)*t-4*sag*t*(1-t);y=Math.max(y,T.sample(x,z)+0.03);
    o.position.set((x+px)/2,(y+py)/2,(z+pz)/2);o.scale.set(1,1,1);o.lookAt(x,y,z);o.rotateY(Math.PI/2);o.rotateX(i%2?Math.PI/2:0);o.updateMatrix();chM.setMatrixAt(n++,o.matrix);px=x;py=y;pz=z}}
  // elde tutulan zincir
  if(WALK.on&&WALK.pend){const A=endPos(WALK.pend,_ca),bx=WALK.x,by=WALK.y+1.0,bz=WALK.z,m=24;let px=A.x,py=A.y,pz=A.z;for(let i=1;i<=m;i++){const t=i/m,x=A.x+(bx-A.x)*t,z=A.z+(bz-A.z)*t,y=Math.max(A.y+(by-A.y)*t-0.6*4*t*(1-t),T.sample(x,z)+0.03);
    o.position.set((x+px)/2,(y+py)/2,(z+pz)/2);o.lookAt(x,y,z);o.rotateY(Math.PI/2);o.rotateX(i%2?Math.PI/2:0);o.updateMatrix();chM.setMatrixAt(n++,o.matrix);px=x;py=y;pz=z}}
  chM.count=n;chM.instanceMatrix.needsUpdate=true}

