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

