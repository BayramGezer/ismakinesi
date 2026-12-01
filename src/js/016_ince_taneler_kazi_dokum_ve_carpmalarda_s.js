/* ---------- İnce taneler: kazı, döküm ve çarpmalarda saçılan kırıntılar (yalnızca görsel) ---------- */
const CR={max:2000,ptr:0};for(const k of['x','y','z','vx','vy','vz','life','s','h0'])CR[k]=new Float32Array(CR.max);CR.st=new Uint8Array(CR.max);
const crMesh=new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1,0),TOON('#ffffff'),CR.max);crMesh.castShadow=false;crMesh.receiveShadow=true;crMesh.frustumCulled=false;scene.add(crMesh);
{const c=new THREE.Color(1,1,1);for(let i=0;i<CR.max;i++)crMesh.setColorAt(i,c);crMesh.instanceMatrix.array.fill(0)}
function crumb(x,y,z,vx,vy,vz,mf){const i=CR.ptr;CR.ptr=(CR.ptr+1)%CR.max;CR.st[i]=1;CR.x[i]=x;CR.y[i]=y;CR.z[i]=z;CR.vx[i]=vx;CR.vy[i]=vy;CR.vz[i]=vz;CR.life[i]=6+Math.random()*5;CR.s[i]=0.012+Math.pow(Math.random(),2)*0.03;
  crMesh.setColorAt(i,chunkColor(mf,mf>1.4?1:0));crMesh.instanceColor.needsUpdate=true}
function spray(x,y,z,n,mf,sp=1.2,up=1.2,bvx=0,bvz=0){for(let q=0;q<n;q++)crumb(x+(Math.random()-.5)*0.2,y,z+(Math.random()-.5)*0.2,bvx+(Math.random()-.5)*sp,up*(0.4+Math.random()),bvz+(Math.random()-.5)*sp,mf)}
function crumbs(dt){const a=crMesh.instanceMatrix.array;let ch=false;
  for(let i=0;i<CR.max;i++){const o=i*16,st=CR.st[i];if(!st){continue}
    if(st===1){CR.vy[i]-=9.81*dt;CR.x[i]+=CR.vx[i]*dt;CR.y[i]+=CR.vy[i]*dt;CR.z[i]+=CR.vz[i]*dt;
      let g=T.sample(CR.x[i],CR.z[i]);if(bedLocalAny(CR.x[i],CR.y[i],CR.z[i])){_l.set(_bx,0.1+Bed.sample(_bx,_bz),_bz);bedG.localToWorld(_l);g=_l.y}
      if(CR.y[i]<=g+CR.s[i]*0.5){CR.y[i]=g+CR.s[i]*0.4;CR.st[i]=2;CR.h0[i]=g;CR.life[i]=Math.min(CR.life[i],3+Math.random()*4)}}
    else{CR.life[i]-=dt;if((i&7)===(frameN&7)&&Math.abs(T.sample(CR.x[i],CR.z[i])-CR.h0[i])>0.08)CR.life[i]=0}
    if(st===1)CR.life[i]-=dt*0.2;
    if(CR.life[i]<=0){CR.st[i]=0;for(let q=0;q<16;q++)a[o+q]=0;ch=true;continue}
    const s=CR.s[i];a[o]=s;a[o+1]=0;a[o+2]=0;a[o+3]=0;a[o+4]=0;a[o+5]=s*0.8;a[o+6]=0;a[o+7]=0;a[o+8]=0;a[o+9]=0;a[o+10]=s;a[o+11]=0;a[o+12]=CR.x[i];a[o+13]=CR.y[i];a[o+14]=CR.z[i];a[o+15]=1;ch=true}
  if(ch)crMesh.instanceMatrix.needsUpdate=true}
