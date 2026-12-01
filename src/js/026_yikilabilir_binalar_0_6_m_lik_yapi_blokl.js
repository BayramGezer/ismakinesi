/* ---------- Yıkılabilir binalar: 0.6 m'lik yapı blokları, taşıyıcılık kontrolü, çöken parçalar molozdan topak olur ---------- */
const VS=0.6;
// tip: 1 sıva/tuğla duvar, 2 betonarme döşeme, 3 cam, 5 betonarme kolon
const VHP=[0,1.3,2.6,0.15,0,4.0,0.7,2.2];
var BS_=null;
function bSites(){if(BS_)return BS_;const L=[],cols=['#e9dcc4','#d6c3a0','#e2e0d8','#f0e6cf','#cfd6d8','#e8d2b8'];let q=0;
  for(const side of[-1,1])for(let x=-94;x<=16;x+=14){if(Math.abs(x+40)<11)continue;q++;const roof=q%3!==0;L.push({x:x+(q%2)*1.5,z:112+side*(10+(q%3)),nx:roof?10:11,nz:8,st:roof?3:1,col:cols[q%cols.length],yaw:side>0?0:Math.PI})}
  let w=0;for(const z of[132,146])for(const side of[-1,1]){w++;L.push({x:-40+side*11,z,nx:9,nz:8,st:3,col:cols[w%cols.length],yaw:side>0?Math.PI/2:-Math.PI/2})}
  L.push({x:-24,z:126,nx:12,nz:12,st:4,col:'#f3f1ea',yaw:0});L.push({x:-15.5,z:133,nx:3,nz:3,st:5,col:'#f3f1ea',yaw:0});
  L.push({x:-78,z:96,nx:16,nz:10,st:2,col:'#b5583c',yaw:0.1});L.push({x:-64,z:92,nx:3,nz:3,st:0,col:'#a5492f',yaw:0.2});
  return BS_=L}
function flatSites(){for(const b of bSites()){const hw=b.nx*0.3+2.5,hd=b.nz*0.3+2.5,R=Math.hypot(hw,hd);
  const H0=T.sample(b.x,b.z),c=Math.cos(b.yaw),s=Math.sin(b.yaw);
  const i0=Math.floor((b.x-R-6+HALF)/DX),i1=Math.ceil((b.x+R+6+HALF)/DX),j0=Math.floor((b.z-R-6+HALF)/DX),j1=Math.ceil((b.z+R+6+HALF)/DX);
  for(let j=Math.max(1,j0);j<=Math.min(N-2,j1);j++)for(let i=Math.max(1,i0);i<=Math.min(N-2,i1);i++){const k=j*N+i,x=-HALF+i*DX,z=-HALF+j*DX,dx=x-b.x,dz=z-b.z,a=dx*c-dz*s,bb=dx*s+dz*c;
    const d=Math.hypot(Math.max(0,Math.abs(a)-hw),Math.max(0,Math.abs(bb)-hd)),t=sstep(0,5,d);T.h[k]=T.h0[k]=H0+(T.h[k]-H0)*t;if(d<0.5)T.w[k]=0.5}}}
const BLD=[];let BVN=0;
for(const S of bSites()){const b={...S,ny:0,c:Math.cos(S.yaw),s:Math.sin(S.yaw)};
  b.ny={0:22,1:6,2:11,3:5+Math.ceil(Math.min(S.nx,S.nz)/2),4:12,5:33}[S.st];const n=b.nx*b.ny*b.nz;b.t=new Uint8Array(n);b.hp=new Float32Array(n);b.id=new Int32Array(n).fill(-1);
  const I=(i,j,k)=>(j*b.nz+k)*b.nx+i;b.I=I;const cx=(b.nx-1)/2,cz=(b.nz-1)/2;
  for(let j=0;j<b.ny;j++)for(let k=0;k<b.nz;k++)for(let i=0;i<b.nx;i++){const per=i===0||k===0||i===b.nx-1||k===b.nz-1;let t=0;
    const along=(k===0||k===b.nz-1)?i:k,AL=(k===0||k===b.nz-1)?b.nx:b.nz;
    if(S.st===0)t=per?1:0;
    else if(S.st===5)t=j>=b.ny-3?((i===1&&k===1)?7:0):(j===b.ny-4?1:per?1:0);
    else if(S.st===4){const dd=Math.hypot(i-cx,k-cz);if(j<6){if(per){t=1;if(k===0&&Math.abs(i-cx)<1&&j<4)t=0;else if(j>=2&&j<=4&&along%3===1&&along>0&&along<AL-1)t=3}}else if(j===6)t=2;else{const h=(j-6)/5.5,R=(b.nx/2-1)*Math.sqrt(Math.max(0,1-h*h));t=(Math.abs(dd-R)<0.8||(R<1.3&&dd<1.3))?7:0}}
    else if(S.st===3&&j>=5){const u=j-5,ins=i>=u&&i<b.nx-u&&k>=u&&k<b.nz-u,ring=ins&&(i===u||i===b.nx-1-u||k===u||k===b.nz-1-u);t=(ring||(ins&&j===b.ny-1))?6:0}
    else{const lev=j%5,top=S.st!==3&&j===b.ny-1;
      if(top)t=per?1:0;
      else if(lev===4)t=2;
      else if(per){t=1;const corner=(i===0||i===b.nx-1)&&(k===0||k===b.nz-1);
        if(S.st===2&&(corner||((i===0||i===b.nx-1)&&k%4===0)||((k===0||k===b.nz-1)&&i%5===0)))t=5;
        else if(j<5&&k===0&&Math.abs(i-(b.nx>>1)+0.5)<1&&lev<3)t=0;
        else if((lev===1||lev===2)&&along%3===1&&along>0&&along<AL-1)t=3}}
    const q=I(i,j,k);b.t[q]=t;b.hp[q]=VHP[t]}
  BVN+=n;BLD.push(b)}
const BCOL={1:null,2:C3('#a9a69e'),3:C3('#5d87a6'),5:C3('#bdbab2'),6:C3('#b5452c'),7:C3('#8d9196')};
const bGeo=new THREE.BoxGeometry(VS*0.985,VS*0.985,VS*0.985);
let BCNT=0;for(const b of BLD)for(let q=0;q<b.t.length;q++)if(b.t[q])BCNT++;
const bIM=new THREE.InstancedMesh(bGeo,TOON('#ffffff'),BCNT),bIMO=new THREE.InstancedMesh(bGeo,OUTM,BCNT);bIM.castShadow=bIM.receiveShadow=true;bIMO.castShadow=false;
scene.add(bIM,bIMO);const _bo=new THREE.Object3D(),_bc=new THREE.Color();
function bPos(b,q,out){const i=q%b.nx,k=((q/b.nx)|0)%b.nz,j=(q/(b.nx*b.nz))|0,a=(i+0.5-b.nx/2)*VS,c=(k+0.5-b.nz/2)*VS;out.set(b.x+b.c*a+b.s*c,b.y0+(j+0.5)*VS,b.z-b.s*a+b.c*c);return out}
function vColor(b,q,dmg){const t=b.t[q];let p=BCOL[t]||C3(b.col);const sh=(0.88+((q*7919)%13)/13*0.2)*(dmg?0.62:1);_bc.setRGB(p[0]*sh,p[1]*sh,p[2]*sh);return _bc}
function buildBld(){let n=0;for(const b of BLD){b.y0=T.sample(b.x,b.z)-0.05;
  for(let q=0;q<b.t.length;q++){b.hp[q]=VHP[b.t[q]];b.id[q]=-1;if(!b.t[q])continue;b.id[q]=n;bPos(b,q,_bo.position);_bo.rotation.set(0,b.yaw,0);_bo.scale.setScalar(1);_bo.updateMatrix();
    bIM.setMatrixAt(n,_bo.matrix);bIMO.setMatrixAt(n,_bo.matrix);bIM.setColorAt(n,vColor(b,q,false));n++}
  b.alive=new Uint8Array(b.t.length);for(let q=0;q<b.t.length;q++)b.alive[q]=b.t[q]?1:0;b.dirty=false}
  bIM.instanceMatrix.needsUpdate=bIMO.instanceMatrix.needsUpdate=true;bIM.instanceColor.needsUpdate=true}
// düşen bloklar
const FB={max:700,n:0};for(const k of['x','y','z','vx','vy','vz','rx','ry','rz','wx','wz','vol','bn'])FB[k]=new Float32Array(FB.max);FB.a=new Uint8Array(FB.max);FB.t=new Uint8Array(FB.max);
const fbIM=new THREE.InstancedMesh(bGeo,TOON('#ffffff'),FB.max);fbIM.castShadow=true;fbIM.frustumCulled=false;scene.add(fbIM);fbIM.instanceMatrix.array.fill(0);
{const c=new THREE.Color(1,1,1);for(let i=0;i<FB.max;i++)fbIM.setColorAt(i,c)}
let FBD=false;
function release(b,q,vx,vy,vz){if(!b.alive[q])return;b.alive[q]=0;b.dirty=true;const id=b.id[q];
  const e=bIM.instanceMatrix.array;for(let o=0;o<16;o++){e[id*16+o]=0;bIMO.instanceMatrix.array[id*16+o]=0}bIM.instanceMatrix.needsUpdate=bIMO.instanceMatrix.needsUpdate=true;
  bPos(b,q,tmp);const t=b.t[q];
  for(let n=0;n<FB.max;n++){if(FB.a[n])continue;FB.a[n]=1;FB.n++;FB.x[n]=tmp.x;FB.y[n]=tmp.y;FB.z[n]=tmp.z;FB.vx[n]=vx;FB.vy[n]=vy;FB.vz[n]=vz;FB.rx[n]=0;FB.ry[n]=b.yaw;FB.rz[n]=0;
    FB.wx[n]=(Math.random()-.5)*4;FB.wz[n]=(Math.random()-.5)*4;FB.vol[n]=t===3?0.03:VS*VS*VS*1.35;FB.t[n]=t;FB.bn[n]=0;fbIM.setColorAt(n,vColor(b,q,false));fbIM.instanceColor.needsUpdate=true;FBD=true;return}
  T.deposit(tmp.x,tmp.z,t===3?0.03:VS*VS*VS*1.35,2.4)}
function rubble(n){const x=FB.x[n],z=FB.z[n],v=FB.vol[n];FB.a[n]=0;FB.n--;
  if(FB.t[n]!==3&&DM.n<DM.max-260&&Math.random()<0.4){const r=0.16+Math.random()*0.12,vr=Math.min(v*0.8,volR(r));addChunk(x,T.sample(x,z)+r+0.05,z,3,FB.vx[n]*0.3,0.5,FB.vz[n]*0.3,rVol(vr),1);T.deposit(x,z,Math.max(0,v-vr),2.4)}
  else T.deposit(x,z,v,2.4);
  const i=Math.round((x+HALF)/DX),j=Math.round((z+HALF)/DX);PDB.i0=Math.min(PDB.i0,i-6);PDB.i1=Math.max(PDB.i1,i+6);PDB.j0=Math.min(PDB.j0,j-6);PDB.j1=Math.max(PDB.j1,j+6);
  if(Math.random()<0.25)dust(x,T.sample(x,z)+0.3,z,0.8);SND.crumble(0.4)}
function fbStep(dt){if(!FB.n)return;const a=fbIM.instanceMatrix.array;
  for(let n=0;n<FB.max;n++){if(!FB.a[n]){continue}
    FB.vy[n]-=9.81*dt;FB.x[n]+=FB.vx[n]*dt;FB.y[n]+=FB.vy[n]*dt;FB.z[n]+=FB.vz[n]*dt;FB.rx[n]+=FB.wx[n]*dt;FB.rz[n]+=FB.wz[n]*dt;
    const g=T.sample(FB.x[n],FB.z[n]);
    if(FB.y[n]-VS*0.45<g){FB.y[n]=g+VS*0.45;if(FB.vy[n]<-3.5&&FB.bn[n]<1){FB.bn[n]++;FB.vy[n]*=-0.25;FB.vx[n]*=0.5;FB.vz[n]*=0.5;SND.crumble(0.6)}else{rubble(n);for(let o=0;o<16;o++)a[n*16+o]=0;FBD=true;continue}}
    if(Math.abs(FB.x[n])>HALF-1||Math.abs(FB.z[n])>HALF-1){FB.a[n]=0;FB.n--;for(let o=0;o<16;o++)a[n*16+o]=0;continue}
    _bo.position.set(FB.x[n],FB.y[n],FB.z[n]);_bo.rotation.set(FB.rx[n],FB.ry[n],FB.rz[n]);_bo.scale.setScalar(FB.t[n]===3?0.5:1);_bo.updateMatrix();_bo.matrix.toArray(a,n*16);FBD=true}
  if(FBD){fbIM.instanceMatrix.needsUpdate=true;FBD=false}}
// bir noktaya hasar: nokta bir bloğun içindeyse can azalır, biterse blok kopar
function bLocal(b,x,y,z){const dx=x-b.x,dz=z-b.z,a=dx*b.c-dz*b.s,c=dx*b.s+dz*b.c,i=Math.floor(a/VS+b.nx/2),k=Math.floor(c/VS+b.nz/2),j=Math.floor((y-b.y0)/VS);
  if(i<0||k<0||j<0||i>=b.nx||k>=b.nz||j>=b.ny)return -1;return b.I(i,j,k)}
function bNear(b,x,z,r){return Math.abs(x-b.x)<b.nx*VS*0.75+r&&Math.abs(z-b.z)<b.nz*VS*0.75+r}
let BHITT=0;
function bldPoint(x,y,z,dmg,vx,vz){for(const b of BLD){if(!bNear(b,x,z,0.5))continue;const q=bLocal(b,x,y,z);if(q<0||!b.alive[q])continue;
  b.hp[q]-=dmg;{const m=Math.hypot(x-b.x,z-b.z)||1;b.hx=(x-b.x)/m;b.hz=(z-b.z)/m}if(b.hp[q]<=0)release(b,q,vx*0.6+(Math.random()-.5),0.5+Math.random(),vz*0.6+(Math.random()-.5));
  else if(b.hp[q]<VHP[b.t[q]]*0.5){bIM.setColorAt(b.id[q],vColor(b,q,true));bIM.instanceColor.needsUpdate=true}
  const now=performance.now();if(now-BHITT>140){BHITT=now;SND.crumble(0.35);if(Math.random()<0.5)dust(x,y,z,0.6)}return true}return false}
// taşıyıcılık: zemine bağlı olmayan ya da çok az ayağa dayanan parçalar çöker
function bSupport(b){const n=b.t.length,seen=new Uint8Array(n),comp=new Int32Array(n).fill(-1),Q=new Int32Array(n);let cid=0;const nx=b.nx,nz=b.nz,L=nx*nz;
  const anchor=q=>{if(q>=L)return false;bPos(b,q,tmp);return T.sample(tmp.x,tmp.z)>b.y0-0.4};
  const size=[],sup=[];
  for(let s=0;s<n;s++){if(!b.alive[s]||seen[s])continue;let h=0,t=0,cnt=0,sp=0;Q[t++]=s;seen[s]=1;
    while(h<t){const q=Q[h++];comp[q]=cid;cnt++;if(anchor(q))sp++;const i=q%nx,k=((q/nx)|0)%nz,j=(q/L)|0;
      const nb=[i>0?q-1:-1,i<nx-1?q+1:-1,k>0?q-nx:-1,k<nz-1?q+nx:-1,j>0?q-L:-1,j<b.ny-1?q+L:-1];
      for(const r of nb)if(r>=0&&b.alive[r]&&!seen[r]){seen[r]=1;Q[t++]=r}}
    size.push(cnt);sup.push(sp);cid++}
  let fell=0;for(let q=0;q<n;q++){if(!b.alive[q])continue;const c=comp[q];if(sup[c]===0||sup[c]*28<size[c]){const j=(q/L)|0;const lat=0.12*j;release(b,q,(b.hx||0)*lat+(Math.random()-.5)*1.2,-0.3,(b.hz||0)*lat+(Math.random()-.5)*1.2);fell++}}
  if(fell>8){SND.collapse(Math.min(1,fell/120));bPos(b,0,tmp);for(let i=0;i<Math.min(14,fell/6);i++)dust(b.x+(Math.random()-.5)*b.nx*VS,b.y0+0.5+Math.random()*2,b.z+(Math.random()-.5)*b.nz*VS,1)}
  b.dirty=false}
function bldHammer(p){const x=p.x,y=p.y,z=p.z;for(const b of BLD){if(!bNear(b,x,z,0.6))continue;for(const[dx,dy,dz]of[[0,0,0],[0.3,0,0],[-0.3,0,0],[0,0,0.3],[0,0,-0.3],[0,-0.3,0]])bldPoint(x+dx,y+dy,z+dz,0.9,0,0)}p.set(x,y,z)}

