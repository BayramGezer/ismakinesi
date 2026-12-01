/* ---------- Çevre: çayır, tepeler, orman, nehir ---------- */
const sd=x=>{let s=x;return()=>(s=(s*16807)%2147483647)/2147483647};
function outerH(x,z){const d=Math.pow(x**4+z**4,0.25);let h;
  if(d<HALF-1)h=-80;else if(d<HALF+4)h=-0.03;
  else{const t=sstep(HALF+4,HALF+40,d);h=t*(5+3*Math.sin(x*.045+1)+3*Math.cos(z*.05))+sstep(HALF+40,HALF+130,d)*14+Math.sin(x*.21)*Math.cos(z*.17)*0.5*t}
  return Math.min(h,riverH(x,z))}
{const S=620,n=248,g=new THREE.PlaneGeometry(S,S,n,n);g.rotateX(-Math.PI/2);const p=g.attributes.position.array,cnt=p.length/3,col=new Float32Array(cnt*3);
  for(let v=0;v<cnt;v++){const x=p[v*3],z=p[v*3+2],h=outerH(x,z);p[v*3+1]=h;
    const c=h<-0.6?PAL.bank:mixC(PAL.grass,PAL.grass2,0.5+0.5*Math.sin(x*.13+Math.cos(z*.11)*2),_cc),sh=0.92+Math.random()*0.1;col[v*3]=c[0]*sh;col[v*3+1]=c[1]*sh;col[v*3+2]=c[2]*sh}
  g.setAttribute('color',new THREE.BufferAttribute(col,3));g.computeVertexNormals();
  const m2=new THREE.MeshToonMaterial({vertexColors:true,gradientMap:GRAD,map:detail.clone()});m2.map.repeat.set(140,140);m2.map.needsUpdate=true;
  const og=new THREE.Mesh(g,m2);og.receiveShadow=true;scene.add(og)}
// su (nehir + yeraltı suyu seviyesi)
{const w=new THREE.Mesh(new THREE.PlaneGeometry(400,400),new THREE.MeshStandardMaterial({color:lin('#2b8ad6'),roughness:0.1,metalness:0.1,transparent:true,opacity:0.9,emissive:lin('#0b3f6e'),emissiveIntensity:0.4}));
  w.rotation.x=-Math.PI/2;w.position.y=WL;w.receiveShadow=true;w.visible=false;scene.add(w);
  // nehir: kanalı takip eden ayrı su şeridi
  const g=new THREE.PlaneGeometry(620,9.5,310,1);g.rotateX(-Math.PI/2);const p=g.attributes.position.array;for(let v=0;v<p.length;v+=3){p[v+2]+=RZ+Math.sin(p[v]*0.07)*1.5;if(Math.abs(p[v])<HALF-1)p[v+1]-=8}g.computeVertexNormals();
  const rv=new THREE.Mesh(g,w.material);rv.position.y=RIVL;rv.receiveShadow=true;scene.add(rv)}
// çam ağaçları
const TREEPOS=[];
{const r=sd(5);
  for(let i=0;i<700&&TREEPOS.length<(MOBILE?300:480);i++){const a=r()*Math.PI*2,d=HALF+5+Math.pow(r(),0.7)*150,x=Math.cos(a)*d,z=Math.sin(a)*d;
    if(Math.abs(z-RZ-Math.sin(x*0.07)*1.5)<5.5)continue;const sx=Math.pow(x**4+z**4,0.25);if(sx<HALF+4.5)continue;TREEPOS.push([x,outerH(x,z),z,0.8+r()*0.7,r()*6])}
  const fol=[];for(let i=0;i<3;i++){const c=new THREE.ConeGeometry(2.1-i*0.55,2.6,8);c.translate(0,3.2+i*1.55,0);fol.push(c)}
  const merge=gs=>{let pos=[],nrm=[],idx=[],off=0;for(const gg of gs){const q=gg.toNonIndexed();pos.push(...q.attributes.position.array);nrm.push(...q.attributes.normal.array)}
    const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));G.setAttribute('normal',new THREE.Float32BufferAttribute(nrm,3));return G};
  const folG=merge(fol),trG=new THREE.CylinderGeometry(0.22,0.3,3.2,7);trG.translate(0,1.6,0);
  const n=TREEPOS.length,mk=(geo,mat)=>{const im=new THREE.InstancedMesh(geo,mat,n);im.castShadow=true;im.receiveShadow=true;scene.add(im);return im};
  const fM=mk(folG,TOON('#ffffff')),tM=mk(trG,TOON('#7a4a2a')),fO=mk(folG,OUTT),tO=mk(trG,OUTT);fO.castShadow=tO.castShadow=false;
  const o=new THREE.Object3D(),c=new THREE.Color();
  TREEPOS.forEach(([x,y,z,s,rr],i)=>{o.position.set(x,y-0.2,z);o.rotation.set(0,rr,0);o.scale.set(s,s*(0.9+0.3*Math.sin(rr*3)),s);o.updateMatrix();for(const m of[fM,tM,fO,tO])m.setMatrixAt(i,o.matrix);
    c.copy(lin('#2f9a3e')).multiplyScalar(0.8+0.35*Math.abs(Math.sin(rr*7)));fM.setColorAt(i,c)})}
// çim tutamları
const tuftGeo=(()=>{const pos=[],col=[],r=sd(9);for(let b=0;b<6;b++){const a=r()*Math.PI*2,ox=(r()-.5)*0.16,oz=(r()-.5)*0.16,h=0.22+r()*0.22,w=0.035,lean=(r()-.5)*0.15,ca=Math.cos(a),sa=Math.sin(a);
    pos.push(ox-ca*w,0,oz-sa*w, ox+ca*w,0,oz+sa*w, ox+lean*sa,h,oz-lean*ca);col.push(.68,.68,.68, .68,.68,.68, 1,1,1)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();return g})();
const tuftMat=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide});
// dış çayır (sabit)
{const r=sd(21),pts=[];for(let i=0;i<(MOBILE?9000:26000);i++){const x=(r()-.5)*(SIZE+52),z=(r()-.5)*(SIZE+52),d=Math.pow(x**4+z**4,0.25);if(d<HALF+0.2||d>HALF+24)continue;const h=outerH(x,z);if(h<-0.5)continue;pts.push([x,h,z,r()])}
  const im=new THREE.InstancedMesh(tuftGeo,tuftMat,pts.length),o=new THREE.Object3D(),c=new THREE.Color();
  pts.forEach(([x,y,z,q],i)=>{o.position.set(x,y,z);o.rotation.y=q*6;o.scale.setScalar(0.9+q*0.8);o.updateMatrix();im.setMatrixAt(i,o.matrix);c.copy(lin(q>0.5?'#6dbb3f':'#58a334'));im.setColorAt(i,c)});scene.add(im)}
// oyun alanı çimi: her hücrede bir tutam, kazılınca/ezilince kaybolur
const GR={n:0,k:null,base:null};
{const r=sd(33),ks=[],base=[];const o=new THREE.Object3D();
  for(let k=0;k<N*N;k++){if(r()<(MOBILE?0.95:0.86))continue;const i=k%N,j=(k/N)|0;if(i<1||j<1||i>N-2||j>N-2)continue;const x=-SIZE/2+i*DX+(r()-.5)*DX,z=-SIZE/2+j*DX+(r()-.5)*DX;
    o.position.set(x,0,z);o.rotation.set(0,r()*6,0);o.scale.setScalar(0.85+r()*0.9);o.updateMatrix();ks.push(Math.round((z+SIZE/2)/DX)*N+Math.round((x+SIZE/2)/DX));base.push(...o.matrix.elements)}
  GR.n=ks.length;GR.k=Int32Array.from(ks);GR.base=Float32Array.from(base);
  GR.im=new THREE.InstancedMesh(tuftGeo,tuftMat,GR.n);GR.im.receiveShadow=true;const c=new THREE.Color();
  for(let i=0;i<GR.n;i++){c.copy(lin(NZ[GR.k[i]]>0.55?'#58a334':'#6dbb3f')).multiplyScalar(0.9+Math.random()*0.2);GR.im.setColorAt(i,c)}scene.add(GR.im)}
function lowerB(arr,v){let lo=0,hi=arr.length;while(lo<hi){const m=(lo+hi)>>1;if(arr[m]<v)lo=m+1;else hi=m}return lo}
const gDist=q=>T.c[q]<0.5||Math.abs(T.h[q]-T.h0[q])>0.04;
function updGrass(k0=0,k1=N*N){const a=GR.im.instanceMatrix.array,s0=lowerB(GR.k,k0),s1=lowerB(GR.k,k1);if(!GR.sy){GR.sy=new Float32Array(GR.n).fill(-999);GR.sf=new Float32Array(GR.n)}let ch=false;
  for(let i=s0;i<s1;i++){const k=GR.k[i],o=i*16;
    let f=-1;if(grassKeep(k)&&!ROADK[k]&&!AS[k]&&!PADK[k]&&!FIELDK[k]&&!gDist(k)&&T.w[k]<0.45&&T.h0[k]>-0.9){const nb=(gDist(k-1)?1:0)+(gDist(k+1)?1:0)+(gDist(k-N)?1:0)+(gDist(k+N)?1:0);if(nb<2)f=Math.max(0.25,1-T.w[k]*1.3-nb*0.45)}
    if(f<0){if(GR.sy[i]!==-999){for(let q=0;q<16;q++)a[o+q]=0;GR.sy[i]=-999;ch=true}continue}
    const y=T.h[k]-0.02;if(Math.abs(y-GR.sy[i])<0.003&&Math.abs(f-GR.sf[i])<0.02)continue;
    for(let q=0;q<16;q++)a[o+q]=GR.base[o+q];a[o+13]=y;if(f<1){a[o+4]*=f;a[o+5]*=f;a[o+6]*=f}GR.sy[i]=y;GR.sf[i]=f;ch=true}
  if(ch)GR.im.instanceMatrix.needsUpdate=true}
// toprak topakları: gevşek toprakta ve kazı yüzeylerinde
const CL={n:MOBILE?8000:22000};
{const r=sd(44);CL.k=new Int32Array(CL.n);CL.base=new Float32Array(CL.n*16);CL.q=new Float32Array(CL.n);const o=new THREE.Object3D();
  const cl=[];for(let i=0;i<CL.n;i++){const x=(r()-.5)*(SIZE-1.5),z=(r()-.5)*(SIZE-1.5);cl.push([Math.round((z+SIZE/2)/DX)*N+Math.round((x+SIZE/2)/DX),x,z])}cl.sort((p,q)=>p[0]-q[0]);
  for(let i=0;i<CL.n;i++){const[kk,x,z]=cl[i];CL.k[i]=kk;CL.q[i]=r();
    o.position.set(x,0,z);o.rotation.set(r()*3,r()*3,r()*3);const s=0.06+Math.pow(r(),2)*0.15;o.scale.set(s,s*0.75,s*(0.8+r()*0.5));o.updateMatrix();CL.base.set(o.matrix.elements,i*16)}
  CL.im=new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1,0),TOON('#ffffff'),CL.n);CL.im.castShadow=true;CL.im.receiveShadow=true;
  const c=new THREE.Color();for(let i=0;i<CL.n;i++)CL.im.setColorAt(i,c.setRGB(1,1,1));scene.add(CL.im)}
const CD=C3('#8a4a2a'),CS=C3('#cbb88a'),CT=C3('#4f2d1c');
function updClods(k0=0,k1=N*N){const a=CL.im.instanceMatrix.array,col=CL.im.instanceColor.array,s0=lowerB(CL.k,k0),s1=lowerB(CL.k,k1);if(!CL.sy){CL.sy=new Float32Array(CL.n).fill(-999);CL.sc=new Int8Array(CL.n).fill(-1)}let ch=false;
  for(let i=s0;i<s1;i++){const k=CL.k[i],o=i*16;if(k<0||k>=N*N)continue;
    const loose=T.c[k]<0.5,cut=Math.abs(T.h[k]-T.h0[k])>0.06&&T.h[k]-T.b[k]>0.12,show=(loose&&CL.q[i]<0.45)||(cut&&CL.q[i]<0.3);
    if(!show){if(CL.sy[i]!==-999){for(let q=0;q<16;q++)a[o+q]=0;CL.sy[i]=-999;ch=true}continue}
    const x=CL.base[o+12],z=CL.base[o+14],y=T.sample(x,z)+0.02;
    const mf=loose?T.m[k]+(CL.q[i]-0.5)*0.6:(T.h[k]<SANDL?1:T.h[k]>T.h0[k]-0.35?-0.5:0),ci=mf>0.5?0:mf<-0.2?1:2;
    if(Math.abs(y-CL.sy[i])<0.003&&ci===CL.sc[i])continue;
    for(let q=0;q<16;q++)a[o+q]=CL.base[o+q];a[o+13]=y;const p=ci===0?CS:ci===1?CT:CD,sc=0.8+CL.q[i]*0.35;col[i*3]=p[0]*sc;col[i*3+1]=p[1]*sc;col[i*3+2]=p[2]*sc;CL.sy[i]=y;CL.sc[i]=ci;ch=true}
  if(ch){CL.im.instanceMatrix.needsUpdate=true;CL.im.instanceColor.needsUpdate=true}}

