/* ---------- Su: kaba ızgarada sanal boru modeli; nehirden kanala/çukura akar, yeraltı suyu derin çukura sızar ---------- */
const WS={s:4};WS.n=Math.ceil(N/WS.s);WS.c=SIZE/(WS.n-1);
{const n=WS.n*WS.n;for(const k of['b','d','fL','fR','fU','fD'])WS[k]=new Float32Array(n);WS.src=new Uint8Array(n);WS.row=new Uint8Array(WS.n)}
const PUMPS=[];
function wsTerrain(){const n=WS.n;for(let j=0;j<n;j++)for(let i=0;i<n;i++){const x=-HALF+i*WS.c,z=-HALF+j*WS.c,q=j*n+i;WS.b[q]=T.sample(x,z)}}
function wsInit(){const n=WS.n;wsTerrain();WS.d.fill(0);for(const k of['fL','fR','fU','fD'])WS[k].fill(0);
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){const x=-HALF+i*WS.c,z=-HALF+j*WS.c,q=j*n+i;WS.src[q]=Math.abs(z-RIVC(x))<2.3?1:0;if(WS.src[q])WS.d[q]=Math.max(0,RIVL-WS.b[q])}WS.row.fill(1);if(typeof swampWater==='function'&&WET)swampWater()}
function wsStep(dt){if(RAINR>0)WS.row.fill(1);const n=WS.n,b=WS.b,d=WS.d,L=WS.fL,R=WS.fR,U=WS.fU,D=WS.fD,G=9.81/WS.c,rw=WS.row,nr=new Uint8Array(n);
  for(let j=0;j<n;j++){if(!rw[j]&&!(j>0&&rw[j-1])&&!(j<n-1&&rw[j+1]))continue;for(let i=0;i<n;i++){const q=j*n+i;if(d[q]<=1e-5&&!WS.src[q]){L[q]=R[q]=U[q]=D[q]=0;continue}
    const H=b[q]+d[q];L[q]=i>0?Math.max(0,L[q]*0.99+dt*G*(H-b[q-1]-d[q-1])):0;R[q]=i<n-1?Math.max(0,R[q]*0.99+dt*G*(H-b[q+1]-d[q+1])):0;
    U[q]=j>0?Math.max(0,U[q]*0.99+dt*G*(H-b[q-n]-d[q-n])):0;D[q]=j<n-1?Math.max(0,D[q]*0.99+dt*G*(H-b[q+n]-d[q+n])):0;
    const o=(L[q]+R[q]+U[q]+D[q])*dt;if(o>d[q]&&o>0){const K=d[q]/o;L[q]*=K;R[q]*=K;U[q]*=K;D[q]*=K}}}
  for(let j=0;j<n;j++){if(!rw[j]&&!(j>0&&rw[j-1])&&!(j<n-1&&rw[j+1]))continue;let wet=false;for(let i=0;i<n;i++){const q=j*n+i;
    let inn=0;if(i>0)inn+=R[q-1];if(i<n-1)inn+=L[q+1];if(j>0)inn+=D[q-n];if(j<n-1)inn+=U[q+n];
    let nd=d[q]+dt*(inn-L[q]-R[q]-U[q]-D[q]);
    if(WS.src[q])nd=Math.max(0,RIVL-b[q]);
    else{if(b[q]+nd<WL&&b[q]<WL)nd+=0.006*dt;else{nd+=RAINR*dt;if(SWS&&SWS[q])nd+=0.0016*dt;if(nd>0)nd=Math.max(0,nd-(INF?INF[q]+0.00002:0.0012)*dt)}}
    d[q]=nd;if(nd>1e-4||WS.src[q])wet=true}nr[j]=wet?1:0}
  for(const p of PUMPS){const i0=Math.round((p.x+HALF)/WS.c),j0=Math.round((p.z+HALF)/WS.c);let got=0;for(let dj=-2;dj<=2;dj++)for(let di=-2;di<=2;di++){const i=i0+di,j=j0+dj;if(i<0||j<0||i>=n||j>=n)continue;const q=j*n+i;if(WS.src[q])continue;const r=Math.min(d[q],0.05*dt);d[q]-=r;got+=r}p.on=got>1e-5;nr[Math.max(0,Math.min(n-1,j0))]=1}
  WS.row=nr}
function waterD(x,z){const i=Math.round((x+HALF)/WS.c),j=Math.round((z+HALF)/WS.c);if(i<0||j<0||i>=WS.n||j>=WS.n)return 0;const q=j*WS.n+i,dd=WS.d[q];return dd>0.01?Math.max(0,WS.b[q]+dd-T.sample(x,z)):0}
const wMesh=(()=>{const n=WS.n,g=new THREE.PlaneGeometry(SIZE,SIZE,n-1,n-1);g.rotateX(-Math.PI/2);
  const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:lin('#2b8ad6'),roughness:0.12,metalness:0.1,transparent:true,opacity:0.86,emissive:lin('#0b3f6e'),emissiveIntensity:0.4}));m.receiveShadow=true;m.frustumCulled=false;scene.add(m);return m})();
function wsDraw(){const n=WS.n,p=wMesh.geometry.attributes.position,a=p.array;for(let q=0;q<n*n;q++){const dd=WS.d[q];a[q*3+1]=dd>0.025?WS.b[q]+dd:WS.b[q]-1.2}p.needsUpdate=true}
const SPL=[];for(let i=0;i<40;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:dustTex,color:lin('#e8f4ff'),transparent:true,depthWrite:false,opacity:0}));s.visible=false;scene.add(s);SPL.push(s)}let splP=0;
function splash(x,y,z,a){const s=SPL[splP++%SPL.length];s.position.set(x+(Math.random()-.5),y,z+(Math.random()-.5));s.life=1;s.a=a;s.vy=1.5+Math.random();s.visible=true}
function drawSplash(dt){for(const s of SPL){if(!s.visible)continue;s.life-=dt*1.6;if(s.life<=0){s.visible=false;continue}s.position.y+=s.vy*dt;s.vy-=4*dt;s.scale.setScalar(0.5+(1-s.life)*1.6);s.material.opacity=s.life*0.6*s.a}}

