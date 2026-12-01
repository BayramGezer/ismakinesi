/* ---------- Bataklık ve çakıl ocağı ---------- */
const SWAMP={x:-117,z:89,r:10,lvl:0,v0:0,done:false},GPITC={x:-72,z:-21,r:8.5};
function swampBuild(){SWPK.fill(0);GPIT.fill(0);
  {const S=SWAMP;let H=0,n=0;for(let a=0;a<24;a++){H+=T.sample(S.x+Math.cos(a/24*6.28)*S.r*1.3,S.z+Math.sin(a/24*6.28)*S.r*1.3);n++}H/=n;H=Math.max(H,0.6);S.H=H;
    for(let j=1;j<N-1;j++){const z=-HALF+j*DX;if(Math.abs(z-S.z)>S.r*2)continue;for(let i=1;i<N-1;i++){const x=-HALF+i*DX,r=Math.hypot(x-S.x,z-S.z);if(r>S.r*2)continue;const k=j*N+i;
      const blend=sstep(S.r*1.35,S.r*2,r),bowl=-0.65*(1-sstep(0,S.r*0.95,r)),berm=0.45*Math.exp(-Math.pow((r-S.r*1.12)/(S.r*0.16),2)),t=H+bowl+berm;
      T.h[k]=T.h0[k]=t+(T.h[k]-t)*blend;T.c[k]=1;T.cp[k]=0;if(r<S.r*1.05){SWPK[k]=1;T.w[k]=r<S.r*0.8?0.6:0.3}}}S.lvl=H+0.3}
  {const P=GPITC;for(let j=1;j<N-1;j++){const z=-HALF+j*DX;if(Math.abs(z-P.z)>P.r*1.6)continue;for(let i=1;i<N-1;i++){const x=-HALF+i*DX,r=Math.hypot(x-P.x,z-P.z);if(r>P.r*1.6)continue;const k=j*N+i;
      const bump=3.2*(1-sstep(0,P.r*1.5,r));T.h[k]=T.h0[k]=T.h0[k]+bump;T.h[k]=T.h0[k];T.c[k]=1;if(r<P.r*1.1){GPIT[k]=1;T.w[k]=1}}}}
  for(const R of[[SWAMP.z,SWAMP.r*2],[GPITC.z,GPITC.r*1.6]]){const j0=Math.floor((R[0]-R[1]+HALF)/DX)-1,j1=Math.ceil((R[0]+R[1]+HALF)/DX)+1;syncRows(T,tMesh,tColor,0,j0,j1)}try{updGrass()}catch(e){}reedsBuild()}
function swampWater(){const n=WS.n,S=SWAMP;wsTerrain();let v=0;for(let j=0;j<n;j++)for(let i=0;i<n;i++){const x=-HALF+i*WS.c,z=-HALF+j*WS.c,q=j*n+i,r=Math.hypot(x-S.x,z-S.z);
  if(r<S.r*1.3&&WS.b[q]<S.lvl){WS.d[q]=S.lvl-WS.b[q];v+=WS.d[q]}if(r<S.r*1.2)BASEW[q]=Math.max(BASEW[q],0.55),WET[q]=1}S.v0=v;SWS=new Uint8Array(n*n);for(let j=0;j<n;j++)for(let i=0;i<n;i++){const x=-HALF+i*WS.c,z=-HALF+j*WS.c;if(Math.hypot(x-S.x-3,z-S.z+2)<2.2)SWS[j*n+i]=1}WS.row.fill(1);SWAMP.done=!!(ECO&&ECO.swamp);wColor()}
function swampVol(){const n=WS.n,S=SWAMP;let v=0;const i0=Math.round((S.x-S.r*1.3+HALF)/WS.c),i1=Math.round((S.x+S.r*1.3+HALF)/WS.c),j0=Math.round((S.z-S.r*1.3+HALF)/WS.c),j1=Math.round((S.z+S.r*1.3+HALF)/WS.c);
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++)v+=WS.d[j*n+i];return v}
let REEDS=null;
function reedsBuild(){if(REEDS)scene.remove(REEDS);const S=SWAMP,n=MOBILE?160:320,g=new THREE.ConeGeometry(0.035,1,4);g.translate(0,0.5,0);REEDS=new THREE.InstancedMesh(g,TOON('#6f7a33'),n);const o=new THREE.Object3D(),c=new THREE.Color();let s=11;const r=()=>(s=(s*16807)%2147483647)/2147483647;
  for(let q=0;q<n;q++){const a=r()*6.283,d=S.r*(0.55+r()*0.6),x=S.x+Math.cos(a)*d,z=S.z+Math.sin(a)*d;o.position.set(x,T.sample(x,z)-0.05,z);o.rotation.set((r()-.5)*0.3,r()*6,(r()-.5)*0.3);o.scale.set(1,0.9+r()*1.1,1);o.updateMatrix();REEDS.setMatrixAt(q,o.matrix);
    REEDS.setColorAt(q,c.copy(lin(r()<0.3?'#a08a4c':'#5e7a2c')).multiplyScalar(0.85+r()*0.3))}scene.add(REEDS)}
function swampColor(k,o,q){const w=T.w[k],a=C3('#4e4a2a');return a}

