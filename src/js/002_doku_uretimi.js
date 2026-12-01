/* ---------- Doku üretimi ---------- */
function noiseTex(size,seed,lo,hi,specks){const cv=document.createElement('canvas');cv.width=cv.height=size;const x=cv.getContext('2d');const img=x.createImageData(size,size);
  let s=seed;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
  const oct=[8,16,32,64].map(n=>{const g=new Float32Array(n*n);for(let i=0;i<g.length;i++)g[i]=rnd();return{n,g}});
  for(let j=0;j<size;j++)for(let i=0;i<size;i++){let v=0,w=0.5;for(const o of oct){const fx=i/size*o.n,fy=j/size*o.n,ix=fx|0,iy=fy|0,u=fx-ix,t=fy-iy,n=o.n;
      const a=o.g[(iy%n)*n+ix%n],b=o.g[(iy%n)*n+(ix+1)%n],c=o.g[((iy+1)%n)*n+ix%n],d=o.g[((iy+1)%n)*n+(ix+1)%n];
      const su=u*u*(3-2*u),st=t*t*(3-2*t);v+=w*((a*(1-su)+b*su)*(1-st)+(c*(1-su)+d*su)*st);w*=0.5}
    v/=0.9375;if(specks&&rnd()<specks)v=rnd()<0.5?v*0.6:Math.min(1,v*1.3);
    const g=(lo+(hi-lo)*v)*255,k=(j*size+i)*4;img.data[k]=img.data[k+1]=img.data[k+2]=g;img.data[k+3]=255}
  x.putImageData(img,0,0);const t=new THREE.CanvasTexture(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;return t}
const detail=noiseTex(256,7,0.88,1.0,0.02);detail.encoding=THREE.sRGBEncoding;detail.repeat.set(26,26);
const bump=noiseTex(256,11,0,1,0.06);bump.repeat.set(26,26);
const dustTex=(()=>{const cv=document.createElement('canvas');cv.width=cv.height=64;const x=cv.getContext('2d');const g=x.createRadialGradient(32,32,2,32,32,31);g.addColorStop(0,'rgba(255,255,255,.9)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return new THREE.CanvasTexture(cv)})();

