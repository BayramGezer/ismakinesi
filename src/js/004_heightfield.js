/* ---------- Heightfield ---------- */
class HF{
  constructor(nx,nz,dx,ox,oz){Object.assign(this,{nx,nz,dx,ox,oz});const n=nx*nz;this.h=new Float32Array(n);this.h0=new Float32Array(n);this.c=new Float32Array(n).fill(1);this.b=new Float32Array(n);this.m=new Float32Array(n);this.w=new Float32Array(n);this.cp=new Float32Array(n);this.cc=new Float32Array(n);this.bo=new Float32Array(n);this.dirty=true;this.dj0=0;this.dj1=nz-1}
  touch(k){if(this===T&&LI&&this.c[k]<0.5&&this.h[k]<=LI[k]+0.012){const L=this.h[k]-LI[k];if(L>0&&LD)this.h[k]=LI[k]+L*rhoL(this.m[k])*LD[k]/rhoBank(k,LI[k]);this.c[k]=1;LI[k]=-1e9;if(LD)LD[k]=1}const j=(k/this.nx)|0;if(j<this.dj0)this.dj0=j;if(j>this.dj1)this.dj1=j;this.dirty=true}
  touchRows(a,b){if(a<this.dj0)this.dj0=Math.max(0,a);if(b>this.dj1)this.dj1=Math.min(this.nz-1,b);this.dirty=true}
  near(x,z){const i=Math.round((x-this.ox)/this.dx),j=Math.round((z-this.oz)/this.dx);return(i<1||j<1||i>=this.nx-1||j>=this.nz-1)?-1:j*this.nx+i}
  inside(x,z){const i=(x-this.ox)/this.dx,j=(z-this.oz)/this.dx;return i>=0&&j>=0&&i<=this.nx-1&&j<=this.nz-1}
  s0(x,z){const h=this.h;this.h=this.h0;const r=this.sample(x,z);this.h=h;return r}
  sample(x,z){let fx=(x-this.ox)/this.dx,fz=(z-this.oz)/this.dx;fx=Math.max(0,Math.min(this.nx-1.001,fx));fz=Math.max(0,Math.min(this.nz-1.001,fz));
    const i=fx|0,j=fz|0,u=fx-i,v=fz-j,h=this.h,a=j*this.nx+i,n=this.nx;
    const r_=h[a]*(1-u)*(1-v)+h[a+1]*u*(1-v)+h[a+n]*(1-u)*v+h[a+n+1]*u*v;if(this===T&&LBD&&LBD.on&&!LBD.skip){const d=deckH(x,z);if(d>r_)return d}return r_}
  deposit(x,z,vol,mf=0){const fx=(x-this.ox)/this.dx,fz=(z-this.oz)/this.dx;if(fx<0||fz<0||fx>this.nx-1.001||fz>this.nz-1.001)return false;
    const i=fx|0,j=fz|0,u=fx-i,v=fz-j,a=j*this.nx+i,n=this.nx,dh=vol/(this.dx*this.dx);
    const ks=[a,a+1,a+n,a+n+1],ws=[(1-u)*(1-v),u*(1-v),(1-u)*v,u*v];
    for(let q=0;q<4;q++){const k=ks[q],a=dh*ws[q];if(a<=0)continue;if(this===T&&LD){if(this.c[k]>0.5){LI[k]=this.h[k];this.c[k]=0;this.m[k]=mf;LD[k]=1;this.h[k]+=a}else{if(LI[k]<-1e8)LI[k]=Math.min(this.h[k],this.h0[k]);const L0=Math.max(0,this.h[k]-itopL(k)),M0=L0*rhoL(this.m[k])*LD[k],mN=L0>1e-4?this.m[k]+(mf-this.m[k])*Math.min(1,a/0.12):mf;this.h[k]+=a;this.m[k]=mN;LD[k]=(M0+a*rhoL(mf))/((L0+a)*rhoL(mN))}if(ws[q]>0.2)this.cp[k]*=0.5;continue}
      this.h[k]+=a;if(ws[q]>0.2){if(this.c[k]>0.5){this.m[k]=mf;if(this===T&&LI)LI[k]=this.h[k]-a}this.c[k]=0;this.cp[k]*=0.5}this.m[k]+=(mf-this.m[k])*Math.min(1,a/0.12)}
    this.touchRows(j,j+1);return true}
  pair(a,b){const h=this.h,d=h[a]-h[b];if(d===0)return false;const hi=d>0?a:b,lo=d>0?b:a,ad=Math.abs(d);if(this===T&&VB&&VB[hi]>-1e8)return false;
    if(ad<=0.47*this.dx)return false;const lim=(this===T&&WET?reposeT(hi):LOOSE+(INTACT-LOOSE)*this.c[hi])*this.dx;if(ad<=lim)return false;
    const m=Math.min((ad-lim)*(this===T&&WET?_PR.mob:0.4),h[hi]-(this===T&&LI&&this.c[hi]<0.5&&LI[hi]>this.b[hi]?LI[hi]:this.b[hi]));if(m<=1e-5)return false;
    const mh=this.c[hi]>0.5?this.matF(hi):this.m[hi];let add=m;
    if(this===T&&LD){add=m*(this.c[hi]>0.5?swOf(mh):LD[hi]);if(this.c[lo]>0.5){LI[lo]=h[lo];LD[lo]=1;this.c[lo]=0;this.m[lo]=mh}else{if(LI[lo]<-1e8)LI[lo]=Math.min(h[lo],this.h0[lo]);const L0=Math.max(0,h[lo]-itopL(lo)),M0=L0*rhoL(this.m[lo])*LD[lo],mN=L0>1e-4?this.m[lo]+(mh-this.m[lo])*Math.min(1,add/0.1):mh;this.m[lo]=mN;LD[lo]=(M0+add*rhoL(mh))/((L0+add)*rhoL(mN))}h[hi]-=m;h[lo]+=add;this.touch(hi);this.touch(lo);return true}
    h[hi]-=m;h[lo]+=add;this.touch(hi);this.touch(lo);if(this.c[lo]>0.5)this.m[lo]=mh;else this.m[lo]+=(mh-this.m[lo])*Math.min(1,add/0.1);if(this===T&&LI&&this.c[lo]>0.5&&!LD)LI[lo]=h[lo]-add;this.c[lo]=0;return true}
  relax(iters,i0=0,i1=this.nx-1,j0=0,j1=this.nz-1){const nx=this.nx,nz=this.nz;let moved=false;i0=Math.max(0,i0);j0=Math.max(0,j0);i1=Math.min(nx-1,i1);j1=Math.min(nz-1,j1);
    for(let it=0;it<iters;it++)for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const a=j*nx+i;
      if(i<nx-1&&this.pair(a,a+1))moved=true;if(j<nz-1&&this.pair(a,a+nx))moved=true}
    if(moved)this.dirty=true;return moved}
  volume(){let s=0;for(let k=0;k<this.h.length;k++)s+=this.h[k]-this.b[k];return s*this.dx*this.dx}
  mat(k){if(this.c[k]<0.5)return'loose';const h=this.h[k];if(h>this.h0[k]-0.35&&this.h0[k]>-1)return'top';return h<WROCK?'wrock':h<SANDL?'sand':'sub'}
  matF(k){if(this.cc[k]>0)return 2.6;if(this===T&&GPIT&&GPIT[k]&&this.c[k]>0.5)return 2.2;const t=this.mat(k);if(t!=='loose'&&this===T){const g=oreAt(-HALF+(k%N)*DX,this.h[k]-0.15,-HALF+((k/N)|0)*DX);if(g>0.04)return ORE(g)}return t==='loose'?this.m[k]:t==='sand'?1:t==='wrock'?1.6:t==='sub'?0.25:0}
}
const T=new HF(N,N,DX,-SIZE/2,-SIZE/2);
let Bed=new HF(23,11,0.235,0.1,-1.175); // kasa yerel koordinatlarında
const sstep=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
const RZ=74;function riverH(x,z){const c=RZ+Math.sin(x*0.07)*1.5,d=Math.abs(z-c);return -2.5+Math.max(0,d-2.6)*1.1}
const HILLS=[[11,5,2.6,26],[-6,9,1.4,40],[-22,-18,3.2,60],[-25,18,2.8,70],[8,24,1.8,35],[30,8,3.5,80],[22,-34,2.4,40],[-33,-4,2.2,55]];
{let s=4242;const r=()=>(s=(s*16807)%2147483647)/2147483647;let n=0;
  HILLS.push([-120,-110,5,700],[-60,-138,4,600],[118,-142,5,700],[146,30,6,800],[104,132,5,700],[-136,122,6,900],[-148,0,5,600],[34,146,3,500],[-96,-42,3.5,450],[150,-96,5,600],[-104,70,3,500],[70,96,3,450],[-10,-140,3,600]);
  for(let t=0;t<600&&n<0;t++){const x=(r()-.5)*(SIZE-14),z=(r()-.5)*(SIZE-14);if(x>5&&z<-62)continue;if(Math.max(Math.abs(x),Math.abs(z))<42)continue;if(Math.abs(z-74)<12)continue;
    if(x>15&&z>-70&&z<-2)continue;if(x<-35&&x>-80&&z<-28&&z>-68)continue;if(Math.hypot(x+20,z+37)<9)continue;
    const big=r()<0.3;HILLS.push([x,z,big?5+r()*5:1.8+r()*3,big?300+r()*500:80+r()*220]);n++}}
// taşıma yolu (maden -> döküm sahası) ve döküm sahası
const HAUL=[[22,-30],[8,-35],[-12,-38],[-36,-43],[-56,-50]],HAULW=6.5,HAUL2=[[14,-36],[13,-56],[17,-72],[22,-83]],ROADS=[HAUL,HAUL2];
function haulD(x,z){let b=[1e9,0];for(const R of ROADS){const r=roadD(R,x,z);if(r[0]<b[0])b=r}return b}
function roadD(HAUL,x,z){let best=1e9,bt=0,bi=0;for(let q=0;q<HAUL.length-1;q++){const[a,b]=HAUL[q],[c,d]=HAUL[q+1],dx=c-a,dz=d-b,L2=dx*dx+dz*dz;let t=((x-a)*dx+(z-b)*dz)/L2;t=Math.max(0,Math.min(1,t));const e=Math.hypot(x-a-dx*t,z-b-dz*t);if(e<best){best=e;bt=t;bi=q}}return[best,bi+bt]}
// beton yol: 5 m genişlik, 25 cm döşeme. Sağlam beton ana kaya gibi davranır (kova/bıçak kesemez); kırıcı/ripper kırar
const SHP={x:9,z:-20},DZONE={x:-64,z:-54,w:28,d:24};const RD={z:12.5,w:2.5,x0:-(HALF-4),x1:HALF-4},CONC_T=0.25,ROADK=new Uint8Array(N*N);let ROADM=null;
function initTerrain(){
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const k=j*N+i,x=-SIZE/2+i*DX,z=-SIZE/2+j*DX;
    let h=0.22*Math.sin(x*.17)*Math.cos(z*.13)+0.12*Math.sin(x*.41+z*.33);
    for(const[hx,hz,ha,hw]of HILLS)h+=ha*Math.exp(-((x-hx)**2+(z-hz)**2)/hw);
    const r=Math.hypot(x,z),flatE=sstep(3,5.5,r);
    const tx=Math.max(0,Math.abs(x-TRUCK.x)-4.3),tz=Math.max(0,Math.abs(z-TRUCK.z)-1.8),flatT=sstep(0,2.5,Math.hypot(tx,tz));
    const edge=sstep(HALF-0.2,HALF-3.5,Math.max(Math.abs(x),Math.abs(z)));
    const flatD=sstep(0,4,Math.hypot(Math.max(0,Math.abs(x-DZONE.x)-DZONE.w/2),Math.max(0,Math.abs(z-DZONE.z)-DZONE.d/2)));
    const flatS=sstep(7.5,10.5,Math.hypot(x-SHP.x,z-SHP.z));
    // maden basamağı: doğuda 4.5 m yüksek, ~60° yüzlü basamak (shovel için kazı aynası)
    const bench=(4.5*sstep(23.6,27.2,x)+4.5*sstep(44,47.6,x))*sstep(-66,-62,z)*(1-sstep(-8.5,-5,z))*(1-sstep(118,126,x));
    h=h*Math.min(flatE,flatT,flatD,flatS)*edge+bench*edge;h=Math.min(h,riverH(x,z));
    T.h[k]=T.h0[k]=h;T.c[k]=1;T.m[k]=bench>0.05?0.45:0;const inZ=Math.abs(x-DZONE.x)<DZONE.w/2&&Math.abs(z-DZONE.z)<DZONE.d/2,inB_=bench>0.05||Math.hypot(x-SHP.x,z-SHP.z)<8;T.w[k]=inZ||inB_?1:0;T.cp[k]=inZ?0.6:inB_?0.3:0;// ana kaya derinde (~-14 m); birkaç tepenin altında yüzeye yaklaşan kaya çıkıntıları
    const g1=Math.exp(-((x-30)**2+(z-8)**2)/70),g2=Math.exp(-((x+22)**2+(z+18)**2)/55),g3=Math.exp(-((x-22)**2+(z+34)**2)/30);
    T.b[k]=Math.max(-14+1.6*Math.sin(x*.07+1)+1.3*Math.cos(z*.06),-14+14.8*g1,-14+14.4*g2,-14+14*g3);if(x>44&&bench>4.6&&z>-61&&z<-9.5)T.b[k]=h-0.08;T.bo[k]=T.b[k];T.cc[k]=0}
  buildRoad();buildHaul();flatSites();flatPlant();
  T.dirty=true;T.dj0=0;T.dj1=N-1;Bed.h.fill(0);Bed.b.fill(0);Bed.c.fill(0);Bed.m.fill(0);Bed.dirty=true}
function buildHaul(){for(const R of ROADS)buildHaul1(R)}
function buildHaul1(HAUL){const P=[];let L=0;for(let q=0;q<HAUL.length-1;q++){const[a,b]=HAUL[q],[c,d]=HAUL[q+1],l=Math.hypot(c-a,d-b),n=Math.ceil(l);for(let i=0;i<n;i++)P.push(T.sample(a+(c-a)*i/n,b+(d-b)*i/n));L+=l}
  const sm=P.map((_,i)=>{let a=0,n=0;for(let q=-18;q<=18;q++){const v=P[Math.max(0,Math.min(P.length-1,i+q))];a+=v;n++}return a/n});
  const segL=[];for(let q=0;q<HAUL.length-1;q++)segL.push(Math.ceil(Math.hypot(HAUL[q+1][0]-HAUL[q][0],HAUL[q+1][1]-HAUL[q][1])));
  for(let k=0;k<N*N;k++){const i=k%N,j=(k/N)|0,x=-HALF+i*DX,z=-HALF+j*DX;if(T.cc[k]>0)continue;const[d,u]=roadD(HAUL,x,z);if(d>HAULW+4.5)continue;
    const q=Math.min(HAUL.length-2,Math.floor(u)),t=u-q;let off=0;for(let w=0;w<q;w++)off+=segL[w];const sx=Math.min(sm.length-1.001,off+t*segL[q]),s0=Math.floor(sx),rh=sm[s0]+(sm[Math.min(sm.length-1,s0+1)]-sm[s0])*(sx-s0);
    const bl=sstep(HAULW,HAULW+4.5,d);T.h[k]=T.h0[k]=rh+(T.h[k]-rh)*bl;if(d<HAULW+0.6){T.w[k]=1;T.cp[k]=0.7;T.m[k]=0.35}}}
function buildRoad(){ROADK.fill(0);const prof=new Float32Array(N),sm=new Float32Array(N);
  for(let i=0;i<N;i++){let a=0,n=0;for(let j=0;j<N;j++){const z=-HALF+j*DX;if(Math.abs(z-RD.z)<RD.w+1){a+=T.h[j*N+i];n++}}prof[i]=a/n}
  for(let i=0;i<N;i++){let a=0,n=0;for(let q=-22;q<=22;q++){a+=prof[Math.max(0,Math.min(N-1,i+q))];n++}sm[i]=a/n}
  for(let i=0;i<N;i++){const x=-HALF+i*DX;if(x<RD.x0||x>RD.x1)continue;
    for(let j=0;j<N;j++){const k=j*N+i,z=-HALF+j*DX,d=Math.abs(z-RD.z);if(d>RD.w+3.5)continue;
      const rh=sm[i],bl=sstep(RD.w,RD.w+3.5,d);T.h[k]=T.h0[k]=rh+(T.h[k]-rh)*bl;
      if(d<=RD.w){T.cc[k]=1;ROADK[k]=1;T.b[k]=T.h[k];T.w[k]=0;T.cp[k]=0}}}}
initTerrain();

