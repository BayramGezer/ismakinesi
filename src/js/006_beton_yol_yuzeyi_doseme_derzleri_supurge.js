/* ---------- Beton yol yüzeyi: döşeme derzleri, süpürge izi, agrega, teker izi, leke ve kılcal çatlaklar ---------- */
function concTex(){const W=2048,H=512,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');let sd=12345;const R=()=>(sd=(sd*16807)%2147483647)/2147483647;
  const SL=512;
  for(let q=0;q<4;q++){const t=0.93+R()*0.12,x0=q*SL;g.fillStyle=`rgb(${Math.round(150*t)},${Math.round(147*t)},${Math.round(140*t)})`;g.fillRect(x0,0,SL,H);
    // şerit içi ton farkı (iki şerit ayrı döküm)
    g.fillStyle=`rgba(${R()<.5?0:255},${R()<.5?0:255},${R()<.5?0:255},0.025)`;g.fillRect(x0,0,SL,H/2)}
  // agrega taneleri
  for(let n=0;n<26000;n++){const x=R()*W,y=R()*H,v=R(),a=0.08+R()*0.2;g.fillStyle=v<0.5?`rgba(60,58,54,${a})`:`rgba(245,243,236,${a})`;const r=0.6+R()*1.4;g.fillRect(x,y,r,r)}
  // süpürge izi: trafik yönüne dik ince çizgiler
  for(let x=0;x<W;x+=2.2){g.strokeStyle=`rgba(${R()<.5?70:240},${R()<.5?68:238},${R()<.5?64:230},${0.03+R()*0.04})`;g.lineWidth=0.8;g.beginPath();g.moveTo(x+R()*1.5,6);g.lineTo(x+R()*3-1.5,H-6);g.stroke()}
  // teker izleri (her şeritte iki koyu bant)
  for(const yc of[0.13,0.37,0.63,0.87]){const gr=g.createLinearGradient(0,(yc-0.06)*H,0,(yc+0.06)*H);gr.addColorStop(0,'rgba(40,38,35,0)');gr.addColorStop(0.5,'rgba(40,38,35,0.18)');gr.addColorStop(1,'rgba(40,38,35,0)');g.fillStyle=gr;g.fillRect(0,(yc-0.06)*H,W,0.12*H)}
  // yağ/lastik lekeleri
  for(let n=0;n<14;n++){const x=R()*W,y=(R()<.5?0.25:0.75)*H+(R()-.5)*90,r=10+R()*38,gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(35,33,30,0.16)');gr.addColorStop(1,'rgba(35,33,30,0)');g.fillStyle=gr;g.beginPath();g.ellipse(x,y,r*1.6,r,0,0,7);g.fill()}
  // kılcal çatlaklar
  for(let n=0;n<7;n++){let x=R()*W,y=R()*H,a=R()*6.28;g.strokeStyle='rgba(45,42,38,0.75)';g.lineWidth=1.6;g.beginPath();g.moveTo(x,y);for(let k=0;k<14+R()*16;k++){a+=(R()-.5)*0.9;x+=Math.cos(a)*7;y+=Math.sin(a)*7;g.lineTo(x,y);if(R()<0.12){g.stroke();g.beginPath();g.moveTo(x,y);a+=(R()-.5)*2}}g.stroke()}
  // köşe kırıkları/yamalar
  for(let q=0;q<4;q++)if(R()<0.6){const x=q*SL+(R()<.5?8:SL-60),y=R()<.5?8:H-60;g.fillStyle='rgba(120,117,110,0.35)';g.beginPath();g.moveTo(x,y);g.lineTo(x+40+R()*20,y+R()*10);g.lineTo(x+R()*15,y+40+R()*20);g.fill()}
  // derzler: enine (döşeme sonu) ve boyuna (orta), koyu kesik + açık dolgu kenarı
  const joint=(x1,y1,x2,y2,w)=>{g.strokeStyle='rgba(225,222,214,0.6)';g.lineWidth=w+3;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();g.strokeStyle='rgba(38,36,33,0.9)';g.lineWidth=w;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke()};
  for(let q=0;q<=4;q++)joint(q*SL,0,q*SL,H,5);joint(0,H/2,W,H/2,3.5);
  // kenar: aşınmış koyu bant ve kenar çizgisi
  for(const[y0,y1]of[[0,14],[H-14,H]]){const gr=g.createLinearGradient(0,y0,0,y1);gr.addColorStop(y0===0?0:1,'rgba(70,66,60,0.55)');gr.addColorStop(y0===0?1:0,'rgba(70,66,60,0)');g.fillStyle=gr;g.fillRect(0,y0,W,14)}
  const t=new THREE.CanvasTexture(c);t.wrapS=THREE.RepeatWrapping;t.wrapT=THREE.ClampToEdgeWrapping;t.anisotropy=renderer.capabilities.getMaxAnisotropy();t.encoding=THREE.sRGBEncoding;return t}
{const i0=Math.ceil((RD.x0+HALF)/DX),i1=Math.floor((RD.x1+HALF)/DX),j0=Math.ceil((RD.z-RD.w+HALF)/DX),j1=Math.floor((RD.z+RD.w+HALF)/DX),nx=i1-i0+1,nz=j1-j0+1;
  const pos=new Float32Array(nx*nz*3),uv=new Float32Array(nx*nz*2),col=new Float32Array(nx*nz*3).fill(1),idx=[];
  const zA=-HALF+j0*DX,zB=-HALF+j1*DX;
  for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const q=j*nx+i,x=-HALF+(i0+i)*DX,z=-HALF+(j0+j)*DX;pos[q*3]=x;pos[q*3+2]=z;uv[q*2]=(x+HALF)/(4.6*4);uv[q*2+1]=(z-zA)/(zB-zA)}
  for(let j=0;j<nz-1;j++)for(let i=0;i<nx-1;i++){const a=j*nx+i,b=a+1,c=a+nx,d=c+1;idx.push(a,c,b,b,c,d)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('uv',new THREE.BufferAttribute(uv,2));g.setAttribute('color',new THREE.BufferAttribute(col,3));g.setIndex(idx);g.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(nx*nz*3),3));
  const m=new THREE.Mesh(g,new THREE.MeshToonMaterial({map:concTex(),vertexColors:true,gradientMap:GRAD,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));m.receiveShadow=true;m.frustumCulled=false;scene.add(m);
  ROADM={m,i0,j0,j1,nx,nz}}
function updRoad(){const R=ROADM,g=R.m.geometry,p=g.attributes.position.array,c=g.attributes.color.array,nr=g.attributes.normal.array;
  for(let j=0;j<R.nz;j++)for(let i=0;i<R.nx;i++){const q=j*R.nx+i,k=(R.j0+j)*N+R.i0+i,h=T.h[k],vis=T.cc[k]>0&&h-T.b[k]<0.06;
    p[q*3+1]=vis?h+0.012:h-0.25;const cr=vis?Math.min(1,(T.h0[k]-T.b[k])/CONC_T*1.4):0,sh=1-0.5*cr;c[q*3]=sh;c[q*3+1]=sh*0.99;c[q*3+2]=sh*0.97;
    const x=(T.h[k-1]-T.h[k+1])/(2*DX),z=(T.h[k-N]-T.h[k+N])/(2*DX),l=1/Math.sqrt(x*x+1+z*z);nr[q*3]=x*l;nr[q*3+1]=l;nr[q*3+2]=z*l}
  g.attributes.position.needsUpdate=true;g.attributes.color.needsUpdate=true;g.attributes.normal.needsUpdate=true}
const bedMat=soilMat.clone();bedMat.map=detail.clone();bedMat.map.repeat.set(4,2);bedMat.map.needsUpdate=true;
let bMesh=hfMesh(Bed,22*0.235,10*0.235,bedMat);bMesh.castShadow=true;
const FCOL=[0,0,C3('#d9b54a'),C3('#c39d38'),C3('#7a5232'),C3('#664428'),C3('#86c046'),C3('#6aa832')];
const PAL={asA:C3('#4a4b50'),asB:C3('#424348'),asF:C3('#1c1b1d'),lnA:C3('#2c2d31'),lnB:C3('#27282c'),orA:C3('#9a6a3a'),orB:C3('#86603a'),olA:C3('#a8763e'),olB:C3('#8e6638'),rbA:C3('#b9b1a3'),rbB:C3('#a39a8b'),lrA:C3('#9d978d'),lrB:C3('#8a857c'),conc:C3('#aeaba3'),cJ:C3('#8e8b84'),cCr:C3('#6f6c67'),grass:C3('#64b23a'),grass2:C3('#529d30'),worn:C3('#8b7445'),top:C3('#5b3321'),subA:C3('#a8582d'),subB:C3('#954b28'),
  sandA:C3('#dccb9d'),sandB:C3('#cdb98a'),rock:C3('#8d8f93'),lDirt:C3('#9c5631'),lSand:C3('#e0d0a4'),bank:C3('#c9b98e'),gvA:C3('#a9a49a'),gvB:C3('#918b81'),swamp:C3('#4f4a2b'),lClA:C3('#a9592f'),lClB:C3('#934b29'),packed:C3('#76583a'),wrA:C3('#8e7c68'),wrB:C3('#766656')};
const NZ=new Float32Array(N*N).map((_,k)=>{const x=(k%N)*DX,z=((k/N)|0)*DX;return 0.5+0.25*Math.sin(x*1.7+Math.sin(z*1.3)*2.5)+0.25*Math.cos(z*2.1+x*0.9)});
const SHADE=new Float32Array(N*N).map((_,k)=>{const x=(k%N)*DX,z=((k/N)|0)*DX;return (0.92+0.06*Math.sin(x*.35+Math.sin(z*.21)*2)+0.04*Math.cos(z*.43+x*.12))*(0.97+Math.random()*0.06)});
const mixC=(a,b,t,o)=>{o[0]=a[0]+(b[0]-a[0])*t;o[1]=a[1]+(b[1]-a[1])*t;o[2]=a[2]+(b[2]-a[2])*t;return o};
const _cc=[0,0,0];
function tColor(hf,k,o,q){const h=hf.h[k];let p;
  if(hf===T&&GPIT&&GPIT[k]&&hf.c[k]>0.5&&Math.abs(h-hf.h0[k])<0.05)p=NZ[k]>0.5?PAL.gvA:PAL.gvB;
  else if(hf===T&&SWPK&&SWPK[k]&&hf.c[k]>0.5&&Math.abs(h-hf.h0[k])<0.05)p=mixC(PAL.grass2,PAL.swamp,Math.min(1,hf.w[k]*1.7),_cc);
  else if(hf===T&&FIELDK[k]&&hf.c[k]>0.5&&Math.abs(h-hf.h0[k])<0.05){const f=FIELDK[k]>>1,st=FIELDK[k]&1;p=FCOL[f*2+st]}
  else if(hf===T&&AS[k]&&h-hf.b[k]<0.06){p=AS[k]===2?(NZ[k]>0.5?PAL.asA:PAL.asB):PAL.asF}
  else if(hf===T&&PADK[k]&&hf.c[k]>0.5&&Math.abs(h-hf.h0[k])<0.06)p=NZ[k]>0.5?PAL.lnA:PAL.lnB;
  else if(hf.cc[k]>0&&h-hf.b[k]<0.06){const cr=Math.min(1,(hf.h0[k]-hf.b[k])/CONC_T*1.6),zz=((k/N)|0)*DX,xx=(k%N)*DX-HALF,jn=false;p=mixC(PAL.conc,PAL.cCr,cr,_cc);p=[p[0],p[1],p[2]]}
  else if(h-hf.b[k]<0.12)p=(hf===T&&oreAt(-HALF+(k%N)*DX,h-0.25,-HALF+((k/N)|0)*DX)>0.7)?(NZ[k]>0.5?PAL.orA:PAL.orB):PAL.rock;
  else if(hf.c[k]<0.5&&hf.m[k]>=4){p=NZ[k]>0.5?PAL.olA:PAL.olB}
  else if(hf.c[k]<0.5&&Math.abs(hf.m[k]-2.2)<0.2){p=NZ[k]>0.5?PAL.gvA:PAL.gvB}
  else if(hf.c[k]<0.5&&hf.m[k]>1.3){p=hf.m[k]>2.2?(NZ[k]>0.5?PAL.rbA:PAL.rbB):(NZ[k]>0.5?PAL.lrA:PAL.lrB)}
  else if(hf.c[k]<0.5&&hf.m[k]>0.12&&hf.m[k]<0.5){p=NZ[k]>0.5?PAL.lClA:PAL.lClB}
  else if(hf.c[k]<0.5){const t=hf.m[k]+(NZ[k]-0.5)*0.55;p=t>0.5?PAL.lSand:PAL.lDirt}
  else if(Math.abs(h-hf.h0[k])<0.03){p=hf.h0[k]<-1.0?PAL.bank:mixC(NZ[k]>0.55?PAL.grass2:PAL.grass,PAL.worn,Math.min(1,hf.w[k]),_cc)}
  else if(h>hf.h0[k]-0.35&&hf.h0[k]>-1)p=PAL.top;
  else if(h<WROCK)p=Math.sin(h*5)>0?PAL.wrA:PAL.wrB;
  else if(h<SANDL)p=Math.sin(h*11)>0?PAL.sandA:PAL.sandB;
  else p=Math.sin(h*8)>0?PAL.subA:PAL.subB;
  // cavity AO: çukurlar koyu, sırtlar açık
  const nx=hf.nx,i=k%nx,j=(k/nx)|0;let s=0,n=0;
  for(const[di,dj]of AOK){const ii=i+di,jj=j+dj;if(ii>=0&&jj>=0&&ii<nx&&jj<hf.nz){s+=hf.h[jj*nx+ii];n++}}
  const cav=n?s/n-h:0,ao=Math.max(0.5,Math.min(1.1,1-cav*0.9)),cp=hf.cp[k],sh=(1+(SHADE[k%SHADE.length]-1)*(1-cp))*ao*(1-0.14*cp);
  o[q]=(p[0]+(PAL.packed[0]-p[0])*cp*0.5)*sh;o[q+1]=(p[1]+(PAL.packed[1]-p[1])*cp*0.5)*sh;o[q+2]=(p[2]+(PAL.packed[2]-p[2])*cp*0.5)*sh}
const AOK=[[2,0],[-2,0],[0,2],[0,-2],[2,2],[-2,2],[2,-2],[-2,-2]];
function bColor(hf,k,o,q){const s=SHADE[k]*(0.88+Math.min(0.15,hf.h[k]*0.3)),t=hf.m[k]+(NZ[k*3%NZ.length]-0.5)*0.5,p=hf.m[k]>=4?PAL.olA:hf.m[k]>1.3?PAL.lrA:t>0.5?PAL.lSand:PAL.lDirt;o[q]=p[0]*s;o[q+1]=p[1]*s;o[q+2]=p[2]*s}
// yalnızca değişen satırları GPU'ya gönder; normaller heightfield'dan doğrudan hesaplanır
function syncRows(hf,mesh,colFn,yOff,j0,j1){const g=mesh.geometry,pa=g.attributes.position,ca=g.attributes.color,na=g.attributes.normal,p=pa.array,col=ca.array,nr=na.array,nx=hf.nx,nz=hf.nz,h=hf.h,d2=2*hf.dx;
  j0=Math.max(0,j0|0);j1=Math.min(nz-1,j1|0);
  for(let j=j0;j<=j1;j++)for(let i=0;i<nx;i++){const k=j*nx+i;p[k*3+1]=(VB&&hf===T&&VB[k]>-1e8?VB[k]:h[k])+yOff;colFn(hf,k,col,k*3);
    const x=(h[i>0?k-1:k]-h[i<nx-1?k+1:k])/d2,z=(h[j>0?k-nx:k]-h[j<nz-1?k+nx:k])/d2,l=1/Math.sqrt(x*x+1+z*z);nr[k*3]=x*l;nr[k*3+1]=l;nr[k*3+2]=z*l}
  const off=j0*nx*3,cnt=(j1-j0+1)*nx*3;for(const a of[pa,ca,na]){a.updateRange.offset=off;a.updateRange.count=cnt;a.needsUpdate=true}hf.dirty=false;if(ROADM&&hf===T&&j1>=ROADM.j0&&j0<=ROADM.j1)updRoad()}
function syncHF(hf,mesh,colFn,yOff){const g=mesh.geometry,p=g.attributes.position.array,col=g.attributes.color.array;
  for(let k=0;k<hf.h.length;k++){p[k*3+1]=hf.h[k]+yOff;colFn(hf,k,col,k*3)}
  g.attributes.position.needsUpdate=true;g.attributes.color.needsUpdate=true;g.computeVertexNormals();hf.dirty=false}

