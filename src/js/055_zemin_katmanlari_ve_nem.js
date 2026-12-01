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
function reposeTold(k){const w=WET[wq(k)];
  if(T.c[k]<0.5){switch(mKind(T.m[k])){case 2:return w<0.3?0.62:w<0.8?0.84:0.47;case 1:return w<0.5?0.84:0.49;case 4:return 0.75;case 3:return 0.84;case 0:return w<0.6?0.70:0.55;default:return LOOSE}}
  if(T.h[k]<T.h0[k]-0.3){const m=T.mat(k);if(m==='sand')return w<0.8?0.95:0.62;if(m==='sub')return w>0.7?1.25:3.6;if(m==='top')return w>0.7?1.4:2.6;if(m==='wrock')return 6}
  return INTACT}
// sızma hızı (m/s): kum çabuk emer, kil ve sıkışmış yol neredeyse hiç; asfalt sızdırmaz
function infAt(k,w){if(SWPK[k])return 0.00001;if(T.cc[k]>0||(AS[k]&&T.h[k]-T.b[k]<0.06))return 0;if(T.h[k]-T.b[k]<0.12)return 0.0002;let r;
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

