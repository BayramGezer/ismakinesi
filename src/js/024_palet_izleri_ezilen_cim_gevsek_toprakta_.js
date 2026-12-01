/* ---------- Palet izleri: ezilen çim, gevşek toprakta tekerlek yolu ---------- */
function trackRutsOld(X0,Z0,yaw,gauge,half,vl,vr,dt,w){if(LBD.on&&onDeck(X0,Z0))return;const c=Math.cos(yaw),s=Math.sin(yaw),offs=w>0.5?[-0.18,0.18]:[0];
  for(const[v0,sg]of[[vl,-1],[vr,1]]){const v=Math.abs(v0);if(v<0.03)continue;
    for(let a=-half;a<=half+0.01;a+=0.3)for(const off of offs){const b=sg*gauge+off,x=X0+c*a+s*b,z=Z0-s*a+c*b,k=T.near(x,z);if(k<0||((T.cc[k]>0||AS[k])&&T.h[k]-T.b[k]<0.05))continue;
      const wt=WET?WET[wq(k)]:0;T.w[k]=Math.min(1,T.w[k]+dt*v*1.6*(1+wt));T.cp[k]=Math.min(1,T.cp[k]+dt*v*(w>0.6?0.06:0.035));
      if(T.c[k]<0.5){const gv=mKind(T.m[k])===4,r=Math.min(0.028*dt*v*(gv?0.15:1+2*wt),T.h[k]-T.b[k]);if(r>0){T.h[k]-=r;T.deposit(x+s*sg,z+c*sg,r*DX*DX*0.6,T.m[k])}}
      else if(!(GPIT&&GPIT[k])&&T.h[k]>T.h0[k]-0.05-0.3*wt)T.h[k]-=0.004*dt*v*(1+9*wt*wt);
      T.touch(k)}}}
function ruts(dt){if(onLoose(ex.x,ex.z))ex.mudT=Math.min(1.2,ex.mudT+(Math.abs(ex.v.l)+Math.abs(ex.v.r))*dt*0.02);trackRutsEx(ex.v.l*TRV+(ex.v.l-ex.v.r)*0.2,ex.v.r*TRV+(ex.v.r-ex.v.l)*0.2,dt,0.6)}
// itilen toprak: tek noktaya değil, ileriye doğru yelpaze şeklinde bırakılır ve hemen doğal şev açısına (34°) oturtulur
const PDB={i0:1e9,i1:-1,j0:1e9,j1:-1};
function pushDep(x,z,dx,dz,vol,mf){const m=Math.hypot(dx,dz)||1;dx/=m;dz/=m;const lx=-dz,lz=dx;const W=[[0.45,0,0.22],[0.8,-0.35,0.13],[0.8,0.35,0.13],[0.85,0,0.16],[1.25,-0.4,0.1],[1.25,0.4,0.1],[1.3,0,0.16]];
  const hs0=T.sample(x,z);for(const[f,l,w]of W){const tx=x+dx*f+lx*l,tz=z+dz*f+lz*l;if(T.sample(tx,tz)>hs0+0.9){T.deposit(x,z,vol*w,mf);PDWALL++}else T.deposit(tx,tz,vol*w,mf)}
  const i=Math.round((x-T.ox)/DX),j=Math.round((z-T.oz)/DX);PDB.i0=Math.min(PDB.i0,i-8);PDB.i1=Math.max(PDB.i1,i+8);PDB.j0=Math.min(PDB.j0,j-8);PDB.j1=Math.max(PDB.j1,j+8)}
function pushSettle(){if(PDB.i1<0)return;if(PDB.i1-PDB.i0<120&&PDB.j1-PDB.j0<120)T.relax(4,PDB.i0,PDB.i1,PDB.j0,PDB.j1);PDB.i0=PDB.j0=1e9;PDB.i1=PDB.j1=-1}
