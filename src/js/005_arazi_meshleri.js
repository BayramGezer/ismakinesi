/* ---------- Arazi meshleri ---------- */
function hfMesh(hf,w,d,mat){const g=new THREE.PlaneGeometry(w,d,hf.nx-1,hf.nz-1);g.rotateX(-Math.PI/2);
  g.setAttribute('color',new THREE.BufferAttribute(new Float32Array(hf.nx*hf.nz*3),3));
  const m=new THREE.Mesh(g,mat);m.receiveShadow=true;scene.add(m);return m}
const soilMat=new THREE.MeshToonMaterial({vertexColors:true,map:detail,gradientMap:GRAD});
const tMesh=hfMesh(T,SIZE,SIZE,soilMat);
{const g=tMesh.geometry,TS=48,nt=Math.ceil((N-1)/TS);tMesh.visible=false;
  for(let tj=0;tj<nt;tj++)for(let ti=0;ti<nt;ti++){const i0=ti*TS,i1=Math.min(N-1,i0+TS),j0=tj*TS,j1=Math.min(N-1,j0+TS),idx=new Uint32Array((i1-i0)*(j1-j0)*6);let q=0;
    for(let j=j0;j<j1;j++)for(let i=i0;i<i1;i++){const a=j*N+i;idx[q++]=a;idx[q++]=a+N;idx[q++]=a+1;idx[q++]=a+N;idx[q++]=a+N+1;idx[q++]=a+1}
    const tg=new THREE.BufferGeometry();for(const k in g.attributes)tg.setAttribute(k,g.attributes[k]);tg.setIndex(new THREE.BufferAttribute(idx,1));
    const cx=-HALF+(i0+i1)/2*DX,cz=-HALF+(j0+j1)/2*DX,r=Math.hypot((i1-i0)*DX,(j1-j0)*DX)/2;tg.boundingSphere=new THREE.Sphere(new THREE.Vector3(cx,2,cz),Math.hypot(r,22));
    const m=new THREE.Mesh(tg,soilMat);m.receiveShadow=true;scene.add(m)}}
