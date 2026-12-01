/* ---------- Asfalt / beton kırma: diş bastırınca plaka koparır, altında çakıl temel çıkar ---------- */
function asBreak(k0,wx,wz,vx,vz){let n=0,conc=false,ys=0;const R=0.62;
  const i0=Math.round((wx-R+HALF)/DX),i1=Math.round((wx+R+HALF)/DX),j0=Math.round((wz-R+HALF)/DX),j1=Math.round((wz+R+HALF)/DX);
  for(let j=Math.max(1,j0);j<=Math.min(N-2,j1);j++)for(let i=Math.max(1,i0);i<=Math.min(N-2,i1);i++){const k=j*N+i,x=-HALF+i*DX,z=-HALF+j*DX;if(Math.hypot(x-wx,z-wz)>R)continue;
    if(!(AS[k]||T.cc[k]>0)||T.h[k]-T.b[k]>0.08)continue;if(T.cc[k]>0)conc=true;ys+=T.h[k];n++;
    const top=T.h[k]-0.1;T.h[k]=top;T.b[k]=Math.min(T.b[k],top-2.5);T.c[k]=0;T.m[k]=GRAVEL;LI[k]=top-0.3;AS[k]=0;T.cc[k]=0;ROADK[k]=0;T.cp[k]=0.6;T.w[k]=1;T.touch(k)}
  if(!n)return false;ys/=n;
  const i=addChunk(wx,ys+0.25,wz,2,vx*0.55+(Math.random()-.5)*0.6,1.0+Math.random()*0.8,vz*0.55+(Math.random()-.5)*0.6,0.2,1);
  if(i>=0){DM.slab[i]=1;const a=2.4+Math.random()*0.8;DM.sh[i*3]=a;DM.sh[i*3+1]=0.5;DM.sh[i*3+2]=a*(0.75+Math.random()*0.3);DM.rx[i]=(Math.random()-.5)*0.4;DM.rz[i]=(Math.random()-.5)*0.4;rMesh.setColorAt(i,conc?CCC:ASC);rMesh.instanceColor.needsUpdate=true}
  dust(wx,ys+0.3,wz,0.8);spray(wx,ys+0.05,wz,3,GRAVEL,0.9,1.1,vx*0.3,vz*0.3);sfx.rockHit&&sfx.rockHit(0.6);return true}

