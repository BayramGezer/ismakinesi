/* ==================== v0.19: katmanlı zemin + nem, yağmur, bataklık, kazık + otomatik tesviye, yaya mod, zincir ==================== */
const cl_=(v,a,b)=>v<a?a:v>b?b:v;
/* ---------- Zemin katmanları ve nem ---------- */
// gevşek malzeme kodları: 0 üst toprak, 0.25 kil, 1 kum, 1.6 ayrışmış kaya, 2.2 çakıl, ≥2.6 cevher
const CLAY=0.25,GRAVEL=2.2;
function mKind(m){return m<0.12?0:m<0.6?1:m<1.3?2:m<1.9?3:m<2.45?4:5}
WET=new Float32Array(WS.n*WS.n).fill(0.12);INF=new Float32Array(WS.n*WS.n).fill(0.002);
const BASEW=new Float32Array(WS.n*WS.n).fill(0.12);
GPIT=new Uint8Array(N*N);SWPK=new Uint8Array(N*N);
const WSK=WS.c/DX;
function wq(k){const i=k%N,j=(k/N)|0;return Math.min(WS.n-1,Math.round(j/WSK))*WS.n+Math.min(WS.n-1,Math.round(i/WSK))}
function wetK(k){return WET[wq(k)]}
// şev açısı (tan): kum kuruyken akar, nemliyken diker durur, doygunken yayılır; ıslak kil çöker
function reposeT(k){const w=WET[wq(k)];
  if(T.c[k]<0.5){switch(mKind(T.m[k])){case 2:return w<0.3?0.62:w<0.8?0.84:0.47;case 1:return w<0.5?0.84:0.49;case 4:return 0.75;case 3:return 0.84;case 0:return w<0.6?0.70:0.55;default:return LOOSE}}
  if(T.h[k]<T.h0[k]-0.3){const m=T.mat(k);if(m==='sand')return w<0.8?0.95:0.62;if(m==='sub'&&w>0.7)return 1.25}
  return INTACT}
// sızma hızı (m/s): kum çabuk emer, kil ve sıkışmış yol neredeyse hiç; asfalt sızdırmaz
function infAt(k,w){if(T.cc[k]>0||(AS[k]&&T.h[k]-T.b[k]<0.06))return 0;if(T.h[k]-T.b[k]<0.12)return 0.0002;let r;
  if(T.c[k]<0.5)r=[0.0025,0.0003,0.012,0.004,0.008,0.003][mKind(T.m[k])];
  else if(GPIT[k])r=0.008;
  else{const m=T.mat(k);if(m==='top'){const nat=Math.abs(T.h[k]-T.h0[k])<0.03;r=nat?(T.w[k]>0.45?0.0004:0.0026):0.0015}else r=m==='sand'?0.012:m==='sub'?0.0002:0.0005}
  return r*(1-0.75*T.cp[k])*(w>0.7?1-0.5*(w-0.7)/0.3:1)}
function wetInit(){const n=WS.n;for(let j=0;j<n;j++)for(let i=0;i<n;i++){const x=-HALF+i*WS.c,z=-HALF+j*WS.c,q=j*n+i,d=Math.abs(z-RIVC(x));BASEW[q]=d<6?0.7:d<14?0.35:0.12;WET[q]=BASEW[q]}}
let WETT=0;
// su rengi: nehir mavi, bataklık bulanık yeşil-kahve, çamurlu birikinti kahverengi
const WCOL=new Float32Array(WS.n*WS.n*3),WC_B=C3('#2b8ad6'),WC_S=C3('#5b6436'),WC_M=C3('#8a7350');
wMesh.geometry.setAttribute('color',new THREE.BufferAttribute(WCOL,3));wMesh.material.vertexColors=true;wMesh.material.color.setRGB(1,1,1);wMesh.material.needsUpdate=true;
function wColor(){const n=WS.n;for(let j=0;j<n;j++){const kj=Math.min(N-1,Math.round(j*WSK))*N;for(let i=0;i<n;i++){const q=j*n+i,k=kj+Math.min(N-1,Math.round(i*WSK));let c=WC_B;
  if(!WS.src[q]){if(SWPK[k])c=WC_S;else if(WS.d[q]<0.6&&(T.c[k]<0.5||T.h[k]<T.h0[k]-0.1||T.w[k]>0.45))c=WC_M}WCOL[q*3]=c[0];WCOL[q*3+1]=c[1];WCOL[q*3+2]=c[2]}}wMesh.geometry.attributes.color.needsUpdate=true}
function wetUpdate(dt){const n=WS.n,d=WS.d,rk=RAIN.k;for(let j=0;j<n;j++){const kj=Math.min(N-1,Math.round(j*WSK))*N;for(let i=0;i<n;i++){const q=j*n+i,k=kj+Math.min(N-1,Math.round(i*WSK));let w=WET[q];
    if(d[q]>0.01||WS.src[q])w=1;else if(rk>0.2)w=Math.min(1,w+0.006*dt*rk*(1+INF[q]*300));else w=Math.max(BASEW[q],w-0.0035*dt);
    WET[q]=w;INF[q]=infAt(k,w)}}wColor()}

/* ---------- Yağmur ---------- */
const RAIN={on:false,k:0,wetG:0,t:0};
const RN=MOBILE?700:1600,rGeo=new THREE.BufferGeometry(),rPos=new Float32Array(RN*6);rGeo.setAttribute('position',new THREE.BufferAttribute(rPos,3));
const rMat=new THREE.LineBasicMaterial({color:lin('#c8d6e6'),transparent:true,opacity:0,depthWrite:false});const rLines=new THREE.LineSegments(rGeo,rMat);rLines.frustumCulled=false;rLines.visible=false;scene.add(rLines);
const rDrop=new Float32Array(RN*3);for(let i=0;i<RN;i++){rDrop[i*3]=(Math.random()-.5)*50;rDrop[i*3+1]=Math.random()*24;rDrop[i*3+2]=(Math.random()-.5)*50}
function toggleRain(){RAIN.on=!RAIN.on;$('bRain').textContent=RAIN.on?'☀️ Yağmuru durdur (Y)':'🌧 Yağmur (Y)';toast(RAIN.on?'Yağmur başladı: kil kayganlaşır, çukurlarda su birikir':'Yağmur dindi: zemin yavaş yavaş kurur');saveSoon&&CAREER()&&saveSoon()}
function rainFrame(dt){const tg=RAIN.on?1:0;RAIN.k+=cl_(tg-RAIN.k,-dt*0.25,dt*0.25);RAIN.wetG=cl_(RAIN.wetG+(RAIN.k>0.3?dt/40:-dt/150),0,1);RAINR=RAIN.k*0.001;
  rLines.visible=RAIN.k>0.01;rMat.opacity=0.42*RAIN.k;
  if(rLines.visible){const cx=camera.position.x,cy=camera.position.y,cz=camera.position.z,n=Math.round(RN*RAIN.k);
    for(let i=0;i<RN;i++){let y=rDrop[i*3+1]-dt*14;if(y<-6)y+=24;rDrop[i*3+1]=y;const o=i*6;if(i>=n){rPos[o+1]=rPos[o+4]=-999;continue}
      let x=rDrop[i*3],z=rDrop[i*3+2];x=((x-cx*0.0)%50+75)%50-25;z=((z)%50+75)%50-25;const X=cx+x,Z=cz+z,Y=cy+y-8;
      rPos[o]=X;rPos[o+1]=Y;rPos[o+2]=Z;rPos[o+3]=X-0.12;rPos[o+4]=Y-0.75;rPos[o+5]=Z-0.06}
    rGeo.attributes.position.needsUpdate=true;
    if(Math.random()<RAIN.k*dt*6){const x=cx+(Math.random()-.5)*30,z=cz+(Math.random()-.5)*30;if(waterD(x,z)>0.03)splash(x,T.sample(x,z)+waterD(x,z),z,0.25)}}
  // yağmur sesi (filtreli gürültü)
  if(AU.ctx&&!RAIN.au){try{const C=AU.ctx,b=C.createBuffer(1,C.sampleRate*2,C.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const s=C.createBufferSource();s.buffer=b;s.loop=true;
    const f=C.createBiquadFilter();f.type='bandpass';f.frequency.value=2600;f.Q.value=0.4;const g=C.createGain();g.gain.value=0;s.connect(f).connect(g).connect(AU.master);s.start();RAIN.au=g}catch(e){RAIN.au=1}}
  if(RAIN.au&&RAIN.au.gain)RAIN.au.gain.value=AU.on?0.22*RAIN.k:0;
  soilMat.color.setScalar(1-0.22*RAIN.wetG)}
// gece + yağmur birlikte: sis, ışık, gökyüzü
function envApply(s){const r=RAIN.k;_nc.copy(DAYC.fog).lerp(_rc.set(lin('#8e98a2')),r*0.85).lerp(NIGHTC.fog,s);scene.fog.color.copy(_nc);
  scene.fog.near=(70-35*r)*(1-s)+(30-10*r)*s;scene.fog.far=(300-150*r)*(1-s)+(180-60*r)*s;
  if(HEMI)HEMI.intensity=DAYC.hemi*(1-0.3*r)*(1-s)+NIGHTC.hemi*s;sunL.intensity=DAYC.sun*(1-0.62*r)*(1-s)+NIGHTC.sun*(1-0.5*r)*s;sunL.color.copy(_nc.copy(DAYC.sunC).lerp(NIGHTC.sunC,s));
  skyMat.uniforms.night.value=s;skyMat.uniforms.cloud.value=r}
const _rc=new THREE.Color();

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

/* ---------- Zemine göre çekiş ---------- */
Object.assign(SURF.pave,{mu:0.8});Object.assign(SURF.fresh,{mu:0.7});Object.assign(SURF.loose,{mu:0.55});Object.assign(SURF.road,{mu:0.62});Object.assign(SURF.grass,{mu:0.6});
Object.assign(SURF,{paveW:{r:0.014,vf:0.95,mu:0.6,n:'ıslak asfalt'},mud:{r:0.15,vf:0.28,mu:0.32,n:'çamur'},sand:{r:0.11,vf:0.38,mu:0.5,n:'kum'},sandW:{r:0.08,vf:0.45,mu:0.58,n:'ıslak kum'},
  clay:{r:0.08,vf:0.45,mu:0.6,n:'kil'},clayI:{r:0.05,vf:0.55,mu:0.62,n:'kil (sağlam)'},clayW:{r:0.14,vf:0.3,mu:0.22,n:'ıslak kil (kaygan)'},gravel:{r:0.06,vf:0.55,mu:0.6,n:'gevşek çakıl'},
  gravelP:{r:0.028,vf:0.82,mu:0.68,n:'çakıl yol'},rubble:{r:0.07,vf:0.45,mu:0.55,n:'moloz'},rockS:{r:0.03,vf:0.7,mu:0.65,n:'kaya'},roadW:{r:0.07,vf:0.42,mu:0.36,n:'çamurlu yol'},
  grassW:{r:0.075,vf:0.42,mu:0.42,n:'ıslak çayır'},swamp:{r:0.26,vf:0.14,mu:0.2,n:'bataklık'}});
function surf(x,z){const k=T.near(x,z);if(k<0)return SURF.grass;const hard=T.h[k]-T.b[k]<0.06,w=WET?WET[wq(k)]:0.12;
  if((AS[k]===2&&hard)||(T.cc[k]>0&&hard))return w>0.6?SURF.paveW:SURF.pave;if(AS[k]===1&&hard)return SURF.fresh;
  if(SWPK&&SWPK[k]&&w>0.8&&T.c[k]>0.5)return SURF.swamp;
  if(T.c[k]<0.5){const kd=mKind(T.m[k]);if(kd===4)return T.cp[k]>0.35?SURF.gravelP:SURF.gravel;if(kd===2)return w>0.4?SURF.sandW:SURF.sand;if(kd===1)return w>0.5?SURF.clayW:SURF.clay;if(kd===3||kd===5)return SURF.rubble;return w>0.6?SURF.mud:SURF.loose}
  if(GPIT&&GPIT[k])return SURF.gravelP;
  if(T.h[k]<T.h0[k]-0.3){const m=T.mat(k);if(m==='sub')return w>0.5?SURF.clayW:SURF.clayI;if(m==='sand')return w>0.4?SURF.sandW:SURF.sand;return SURF.rockS}
  if(T.w[k]>0.45)return w>0.55?SURF.roadW:SURF.road;return w>0.55?SURF.grassW:SURF.grass}

/* ---------- Kazıklar (kot) ve dozerin kazığa göre otomatik tesviyesi ---------- */
const STAKES=[];const stkMat=TOON('#c89b62'),stkTape=new THREE.MeshBasicMaterial({color:lin('#ff3fa4')});
function stkLabel(s){const c=document.createElement('canvas');c.width=128;c.height=48;const x=c.getContext('2d'),d=s.y-T.sample(s.x,s.z);x.fillStyle=d>=0?'#1f6fd1':'#d1421f';x.fillRect(0,0,128,48);x.fillStyle='#fff';x.font='700 30px Barlow,sans-serif';x.textAlign='center';x.fillText((d>=0?'D +':'K ')+(d>=0?d:-d).toFixed(2),64,35);
  const t=new THREE.CanvasTexture(c);if(s.lab){s.lab.material.map.dispose();s.lab.material.map=t;s.lab.material.needsUpdate=true}else{s.lab=new THREE.Sprite(new THREE.SpriteMaterial({map:t,depthTest:false}));s.lab.scale.set(0.9,0.34,1);s.lab.renderOrder=8;scene.add(s.lab)}}
function stkDraw(s){const g=T.sample(s.x,s.z);s.peg.position.set(s.x,g+0.55,s.z);s.tape.position.set(s.x,s.y,s.z);s.lab.position.set(s.x,Math.max(g,s.y)+1.45,s.z)}
function stkAdd(x,z){if(STAKES.length>=40){toast('En fazla 40 kazık');return}const s={x,z,y:T.sample(x,z)};s.peg=box(0.07,1.1,0.07,stkMat,scene,0,0,0);s.tape=box(0.5,0.035,0.05,stkTape,scene,0,0,0);s.tape.noOutline=true;
  {const f=box(0.02,0.12,0.2,M('#ff5a1f'),s.peg,0,0.5,0.1);f.noOutline=true}stkLabel(s);stkDraw(s);STAKES.push(s);toast('Kazık çakıldı · Q/E: kot ±0.25 m (Shift ile ±0.05) · Z: sök · dozerde G (otomatik bıçak) kazıklara göre düzler')}
function stkNear(x,z,R=3){let b=null,bd=R;for(const s of STAKES){const d=Math.hypot(s.x-x,s.z-z);if(d<bd){bd=d;b=s}}return b}
function stkDel(s){scene.remove(s.peg,s.tape,s.lab);STAKES.splice(STAKES.indexOf(s),1)}
// kazıklardan ağırlıklı en küçük kareler düzlemi (1 kazık: yatay, 2 kazık: aralarında eğim, 3+: eğimli/kavisli yüzey)
function stakeGrade(x,z){let A00=0,A01=0,A02=0,A11=0,A12=0,A22=0,b0=0,b1=0,b2=0,n=0,dm=1e9;
  for(const s of STAKES){const dx=s.x-x,dz=s.z-z,d2=dx*dx+dz*dz;if(d2>45*45)continue;dm=Math.min(dm,d2);const w=1/(d2+9);n++;A00+=w;A01+=w*dx;A02+=w*dz;A11+=w*dx*dx;A12+=w*dx*dz;A22+=w*dz*dz;b0+=w*s.y;b1+=w*s.y*dx;b2+=w*s.y*dz}
  if(!n||dm>30*30)return null;const lam=1e-3*A00;A11+=lam;A22+=lam;
  const det=A00*(A11*A22-A12*A12)-A01*(A01*A22-A12*A02)+A02*(A01*A12-A11*A02);if(Math.abs(det)<1e-12)return b0/A00;
  return(b0*(A11*A22-A12*A12)-A01*(b1*A22-A12*b2)+A02*(b1*A12-A11*b2))/det}
const _sv=new THREE.Vector3();
function dzStake(dt,rf){if(!STAKES.length)return false;_p1.set(3.62,DZ.bl,0);dzG.localToWorld(_p1);const gC=stakeGrade(_p1.x,_p1.z);if(gC===null){DZ.stk=false;return false}
  _p2.set(3.62,DZ.bl-DZ.tilt*(2/4.3),-2);dzG.localToWorld(_p2);_sv.set(3.62,DZ.bl+DZ.tilt*(2/4.3),2);dzG.localToWorld(_sv);const gL=stakeGrade(_p2.x,_p2.z),gR=stakeGrade(_sv.x,_sv.z);
  const cp=Math.cos(dzG.rotation.z),mx=0.95*Math.max(0.6,rf)*dt;if(DZ.v>1.5)DZ.v-=Math.min(DZ.v-1.5,3*dt);DZ.bl=cl_(DZ.bl+cl_((gC-_p1.y)/cp,-mx,mx),-0.55,1.45);
  if(gL!==null&&gR!==null){const eT=((gR-gL)-(_sv.y-_p2.y))*4.3/4;DZ.tilt=cl_(DZ.tilt+cl_(eT,-0.4*dt,0.4*dt),-0.45,0.45)}
  if(!DZ.stk)toast('Dozer kazık kotuna göre tesviye ediyor');DZ.stk=true;return true}

/* ---------- Yaya mod ---------- */
const WALK={on:false,x:0,z:0,y:0,vy:0,yaw:0,ph:0,gnd:true,anc:null,pend:null};
const wkG=new THREE.Group();scene.add(wkG);wkG.visible=false;
{const VE=M('#ff7a1a'),SK=M('#e0b48c'),PA=M('#2f3a4c'),HH=M('#ffd21a'),BO=M('#3b2a1d');
  const legs=[];for(const s of[-1,1]){const l=new THREE.Group();l.position.set(0,0.92,s*0.11);wkG.add(l);box(0.15,0.86,0.16,PA,l,0,-0.43,0);box(0.26,0.1,0.15,BO,l,0.05,-0.87,0);legs.push(l)}
  box(0.26,0.6,0.42,VE,wkG,0,1.22,0);for(const s of[-1,1]){const b=box(0.27,0.05,0.43,M('#e8f0f0'),wkG,0,1.12+s*0.12,0);b.noOutline=true}
  const arms=[];for(const s of[-1,1]){const a=new THREE.Group();a.position.set(0,1.48,s*0.26);wkG.add(a);box(0.12,0.56,0.12,VE,a,0,-0.25,0);box(0.1,0.1,0.1,SK,a,0,-0.57,0);arms.push(a)}
  box(0.2,0.08,0.18,SK,wkG,0,1.56,0);rbox(0.22,0.24,0.22,0.06,SK,wkG,0,1.72,0);{const h=cyl(0.15,0.1,HH,wkG,0,1.86,0,null,12);cyl(0.19,0.025,HH,wkG,0.03,1.82,0,null,14)}
  wkG.userData={legs,arms};outline(wkG)}
function mHalf(id){return{ex:2.6,dz:3.4,tr:5.6,mt:6.6,sh:6.5,gd:5.0}[id]||(VEH[id]?Math.max(-VEH[id].L0,VEH[id].L1):3)}
function walkBlock(x,z){const O=MOBJ();for(const id of MORD){if(!ACT[id])continue;const m=O[id],c=Math.cos(m.yaw),s=Math.sin(m.yaw),dx=x-m.x,dz=z-m.z,lx=dx*c-dz*s,lz=dx*s+dz*c,hw=VEH[id]?VEH[id].W+0.15:{ex:1.65,dz:1.9,tr:1.5,mt:3.8,sh:4.5,gd:1.3}[id]||1.5;
  if(Math.abs(lx)<mHalf(id)*0.9+0.25&&Math.abs(lz)<hw+0.25)return true}return false}
function nearMach(x,z,pad){let best=null,bd=1e9;const O=MOBJ();for(const id of MORD){if(!ACT[id])continue;const m=O[id];const d=Math.hypot(m.x-x,m.z-z)-mHalf(id);if(d<pad&&d<bd){bd=d;best=id}}return best}
function walkOn(){if(WALK.on)return;const m=curM(),c=Math.cos(m.yaw),s=Math.sin(m.yaw),b=(VEH[MACH]?VEH[MACH].W:MACH==='sh'?4:MACH==='mt'?3.8:1.7)+1.2;
  WALK.x=m.x-s*b;WALK.z=m.z-c*b;if(walkBlock(WALK.x,WALK.z)){WALK.x=m.x+s*b;WALK.z=m.z+c*b}WALK.y=T.sample(WALK.x,WALK.z);WALK.vy=0;WALK.yaw=m.yaw;WALK.on=true;wkG.visible=true;cam.tx=undefined;cam.dist0=cam.dist;cam.dist=6;cam.pitch=Math.min(cam.pitch,0.35);
  toast('Yaya: WASD yürü, Shift koş, Space zıpla · Enter: makineye bin · G kazık · H zincir/kanca');touchUI();cv.focus()}
function walkOff(id){WALK.on=false;wkG.visible=false;WALK.pend=null;WALK.anc=null;if(cam.dist0)cam.dist=cam.dist0;cam.tx=undefined;if(id&&id!==MACH)setMach(id);else{touchUI();engBtn()}}
function walkToggle(){if(!started)return;if(!WALK.on){walkOn();return}const id=nearMach(WALK.x,WALK.z,2.5);if(id)walkOff(id);else toast('Binmek için bir makinenin yanına git')}
function walkStep(dt){if(!WALK.on)return;let f=ax('KeyW','KeyS'),r=-ax('KeyA','KeyD');if(TCH.on){f+=-tdz(TCH.ly);r+=tdz(TCH.lx)}const run=keys.ShiftLeft||keys.ShiftRight;
  const c=Math.cos(cam.yaw),s=Math.sin(cam.yaw);let mx=-c*f+s*r,mz=-s*f-c*r;const L=Math.hypot(mx,mz);
  const wd=waterD(WALK.x,WALK.z),sp=(run?3.6:1.6)*(wd>0.35?0.45:1)*(surf(WALK.x,WALK.z)===SURF.swamp?0.6:1);
  if(L>0.05){mx/=Math.max(1,L);mz/=Math.max(1,L);const nx=cl_(WALK.x+mx*sp*dt,-HALF+2,HALF-2),nz=cl_(WALK.z+mz*sp*dt,-HALF+2,HALF-2),h0=T.sample(WALK.x,WALK.z),h1=T.sample(nx,nz);
    if(((h1-h0)/(sp*dt+1e-6)<1.4||!WALK.gnd)&&!walkBlock(nx,nz)){WALK.x=nx;WALK.z=nz}WALK.yaw=Math.atan2(-mz,mx);WALK.ph+=dt*sp*3.2}else WALK.ph*=0.9;
  const g=T.sample(WALK.x,WALK.z);if(keys.Space&&WALK.gnd){WALK.vy=4.2;WALK.gnd=false}WALK.vy-=9.81*dt;WALK.y+=WALK.vy*dt;if(WALK.y<=g){WALK.y=g;WALK.vy=0;WALK.gnd=true}else if(WALK.y-g>0.05)WALK.gnd=WALK.vy<=0&&WALK.y-g<0.06;
  // kayaya ankraj delme
  if(WALK.anc){const a=WALK.anc;if(!DM.a[a.i]||Math.hypot(DM.x[a.i]-WALK.x,DM.z[a.i]-WALK.z)>DM.r[a.i]+1.8){WALK.anc=null;toast('Delme yarıda kaldı')}
    else{a.t+=dt;if(Math.random()<dt*8)sfx.hammer&&sfx.hammer(0.25);if(Math.random()<dt*10)dust(DM.x[a.i],DM.y[a.i]+DM.r[a.i],DM.z[a.i],0.3);if(a.t>=1.8){WALK.anc=null;WALK.pend={t:'r',i:a.i};toast('Ankraj takıldı, zincir elinde: bir makinenin yanına git, H ile bağla')}}}}
function walkDraw(){if(!WALK.on)return;wkG.position.set(WALK.x,WALK.y,WALK.z);wkG.rotation.y=WALK.yaw;const a=Math.sin(WALK.ph)*0.55,U=wkG.userData;U.legs[0].rotation.z=a;U.legs[1].rotation.z=-a;U.arms[0].rotation.z=-a*0.8;U.arms[1].rotation.z=a*0.8}
const _wl=new THREE.Vector3();
function walkCam(dt){const tx=WALK.x,tz=WALK.z,ty=WALK.y+1.5;if(cam.mode){camera.position.set(tx+Math.cos(WALK.yaw)*0.1,WALK.y+1.65,tz-Math.sin(WALK.yaw)*0.1);_wl.set(tx-Math.cos(cam.yaw)*10,WALK.y+1.65-Math.tan(cam.pitch-0.2)*10,tz-Math.sin(cam.yaw)*10);camera.lookAt(_wl);wkG.visible=false;return}
  wkG.visible=true;cam.tx=cam.tx===undefined?tx:cam.tx+(tx-cam.tx)*Math.min(1,dt*8);cam.tz=cam.tz===undefined?tz:cam.tz+(tz-cam.tz)*Math.min(1,dt*8);cam.ty+=(ty-cam.ty)*Math.min(1,dt*6);cLook.set(cam.tx,cam.ty,cam.tz);
  camera.position.set(cLook.x+Math.cos(cam.pitch)*Math.cos(cam.yaw)*cam.dist,cLook.y+Math.sin(cam.pitch)*cam.dist,cLook.z+Math.cos(cam.pitch)*Math.sin(cam.yaw)*cam.dist);
  const g=T.sample(camera.position.x,camera.position.z)+0.4;if(camera.position.y<g)camera.position.y=g;camera.lookAt(cLook)}
function walkTouch(t,L,Rl){const mk=(lab,fn)=>{const b=document.createElement('button');b.textContent=lab;b.onclick=()=>{fn();cv.focus()};t.append(b)};
  mk('🚜 Bin',walkToggle);mk('📍 Kazık',()=>stakeKey('KeyG'));mk('▲ Kot',()=>stakeKey('KeyE'));mk('▼ Kot',()=>stakeKey('KeyQ'));mk('⛓ Zincir',chainKey);t.append(holdBtn('Zıpla','jump'));L.textContent='Yürü';Rl.textContent='—'}
function stakeKey(code,fine){if(code==='KeyG'){const x=WALK.x+Math.cos(WALK.yaw)*0.8,z=WALK.z-Math.sin(WALK.yaw)*0.8;if(stkNear(x,z,1.2)){toast('Burada zaten kazık var');return}stkAdd(x,z);return}
  const s=stkNear(WALK.x,WALK.z,3.5);if(!s){toast('Yakında kazık yok (G ile çak)');return}
  if(code==='KeyZ'){stkDel(s);toast('Kazık söküldü');return}const d=(fine?0.05:0.25)*(code==='KeyE'?1:-1);s.y+=d;stkLabel(s);stkDraw(s);const o=s.y-T.sample(s.x,s.z);toast('Kazık kotu '+(o>=0?'+':'')+o.toFixed(2)+' m · '+(o>0.02?'dolgu':o<-0.02?'kazı':'mevcut zemin'))}

/* ---------- Zincir ve kanca: makine ↔ makine, makine ↔ kaya ---------- */
const CH=[];const MMASS={ex:21000,dz:48000,tr:30000,mt:160000,sh:540000,gd:17000};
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

/* ---------- Bağlantılar ---------- */
let WETAC=0,SWTM=0;
function v19Step(dt){walkStep(dt);chainStep(dt);if(keys.Space&&WALK.on){}}
function v19Frame(dt){WETAC+=dt;if(WETAC>0.6){wetUpdate(WETAC);WETAC=0}rainFrame(dt);walkDraw();chainDraw();
  if(TCH.jump&&WALK.on&&WALK.gnd){WALK.vy=4.2;WALK.gnd=false}
  SWTM+=dt;if(SWTM>2){SWTM=0;if(!SWAMP.done&&SWAMP.v0>0&&swampVol()<SWAMP.v0*0.12){SWAMP.done=true;ECO.swamp=1;toast('Bataklık kurudu! Zemin artık sağlamlaşacak')}}
  $('bWalk').textContent=WALK.on?'🚜 Makineye bin (Enter)':'🚶 Makineden in (Enter)'}
addEventListener('keydown',e=>{if(!started||e.repeat)return;if(e.code==='Enter'||e.code==='NumpadEnter'){walkToggle();e.preventDefault()}if(e.code==='KeyY')toggleRain();
  if(WALK.on){if(['KeyG','KeyQ','KeyE','KeyZ'].includes(e.code))stakeKey(e.code,e.shiftKey);if(e.code==='KeyH')chainKey()}else if(e.code==='KeyH')toast('Zincir için önce makineden in (Enter)')});
$('bRain').onclick=()=>{toggleRain();cv.focus()};$('bWalk').onclick=()=>{walkToggle();cv.focus()};
wetInit();
// ekskavatör detayları: korkuluklar, aynalar, basamak
{const RL=M('#26282d'),MI=M('#1f2226');for(const x of[-0.3,0.45,1.15])cyl(0.022,0.8,RL,upper,x,0.82,1.18,null,6).noOutline=true;cyl(0.022,1.5,RL,upper,0.43,1.22,1.18,'x',6).noOutline=true;
  {const a=cyl(0.015,0.35,RL,upper,1.27,1.75,-1.42,'z',5);a.noOutline=true;box(0.03,0.26,0.16,MI,upper,1.3,1.62,-1.58).noOutline=true}
  box(0.35,0.04,0.3,STEEL,upper,1.0,0.18,-1.42);box(0.3,0.04,0.28,STEEL,chassis,0.9,0.72,-1.45)}
