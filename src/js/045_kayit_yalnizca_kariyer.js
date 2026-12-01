/* ---------- Kayıt (yalnızca kariyer) ---------- */
const SKEY='ismakinesi_kariyer_v17';let SAVT=0,B0=null;
function saveSoon(){SAVT=Math.min(SAVT,2)}
function b64(u8){let s='';for(let i=0;i<u8.length;i+=0x8000)s+=String.fromCharCode.apply(null,u8.subarray(i,i+0x8000));return btoa(s)}
function ub64(s){const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u}
function capOld(){{
  const idx=[],vh=[],vb=[],vm=[];if(!SV.noTerr)for(let k=0;k<N*N;k++){if(Math.abs(T.h[k]-T.h0[k])>0.004||T.c[k]<0.5||T.b[k]!==B0[k]||AS[k]){idx.push(k);vh.push(Math.round(T.h[k]*100));vb.push(Math.round(Math.max(-320,Math.min(320,T.b[k]))*100));vm.push(Math.round(Math.max(-300,Math.min(320,T.m[k]))*100))}}
  const cc=new Uint8Array(idx.length);for(let i=0;i<idx.length;i++)cc[i]=(T.c[idx[i]]<0.5?1:0)|(AS[idx[i]]<<1)|(T.cc[idx[i]]>0?8:0);
  const mach={};for(const k of MORD)if(ACT[k]){const o=MOBJ()[k];mach[k]=[+o.x.toFixed(2),+o.z.toFixed(2),+o.yaw.toFixed(3)]}
  const bl=BLD.map(b=>b64(b.alive));const tr=[];for(let i=0;i<TRE.n;i++)if(TRE.st[i]||TRE.stump[i])tr.push([i,+TRE.x[i].toFixed(2),+TRE.z[i].toFixed(2),TRE.dx[i],TRE.dz[i],TRE.st[i],TRE.root[i],TRE.stump[i]]);const logs=TRE.logs,rbs=TRE.rb.map(R=>[R.x,R.z,R.s,R.ry]);
  const o={v:17,eco:ECO,pl:{built:PL.built,feed:PL.feed,pad:PL.pad,pond:PL.pond,slot:PL.slot,sl:PL.sl},pumps:PUMPS,holes:HOLES.map(h=>({x:h.x,z:h.z,y0:h.y0,depth:h.depth,t:h.t,tgt:h.tgt,done:h.done,charged:h.charged,res:h.res,max:h.max})),mach,bl,tr,logs,rbs,pan:[...PAN.dep],
    ti:b64(new Uint8Array(new Int32Array(idx).buffer)),th:b64(new Uint8Array(new Int16Array(vh).buffer)),tb:b64(new Uint8Array(new Int16Array(vb).buffer)),tm:b64(new Uint8Array(new Int16Array(vm).buffer)),tc:b64(cc)};
  return o}}
function hasSave(){try{return!!localStorage.getItem(SKEY)}catch(e){return false}}
function loadGame(){let o;try{o=JSON.parse(localStorage.getItem(SKEY))}catch(e){return false}if(!o||o.v!==17)return false;return applyOld(o)}
function applyOld(o){
  Object.assign(ECO,o.eco);Object.assign(PL,{feed:o.pl.feed,pad:o.pl.pad,pond:o.pl.pond,slot:o.pl.slot,sl:o.pl.sl});
  const idx=new Int32Array(ub64(o.ti).buffer),vh=new Int16Array(ub64(o.th).buffer),vb=new Int16Array(ub64(o.tb).buffer),vm=new Int16Array(ub64(o.tm).buffer),cc=ub64(o.tc);
  for(let i=0;i<idx.length;i++){const k=idx[i];T.h[k]=vh[i]/100;T.b[k]=vb[i]/100;T.m[k]=vm[i]/100;T.c[k]=(cc[i]&1)?0:1;AS[k]=(cc[i]>>1)&3;if(!(cc[i]&8)&&T.cc[k]>0){T.cc[k]=0;ROADK[k]=0}}
  T.dirty=true;T.dj0=0;T.dj1=N-1;
  for(const id in o.pl.built)if(o.pl.built[id]&&id!=='pump')buildPart(id,false);for(const p of(o.pumps||[])){PUMPS.push(p);PG.pump.position.set(p.x,T.sample(p.x,p.z),p.z);PG.pump.visible=true;PL.built.pump=true}
  HOLES.length=0;for(const h of o.holes)HOLES.push(h);holesDraw();
  for(const k in o.mach)activate(k,{x:o.mach[k][0],z:o.mach[k][1],yaw:o.mach[k][2]});exRestoreScales();
  o.bl.forEach((s,bi)=>{const b=BLD[bi],a=ub64(s);for(let q=0;q<a.length;q++)if(!a[q]&&b.alive[q]){b.alive[q]=0;const id=b.id[q];for(let r=0;r<16;r++){bIM.instanceMatrix.array[id*16+r]=0;bIMO.instanceMatrix.array[id*16+r]=0}}});bIM.instanceMatrix.needsUpdate=bIMO.instanceMatrix.needsUpdate=true;
  for(const[i,x,z,dx,dz,st,root,stp]of o.tr){if(stp){TRE.stump[i]=1;TRE.sx[i]=TRE.x[i];TRE.sz[i]=TRE.z[i];TRE.sy[i]=TRE.y[i]}TRE.x[i]=x;TRE.z[i]=z;TRE.dx[i]=dx;TRE.dz[i]=dz;TRE.st[i]=st===undefined?2:(st===1?2:st);TRE.root[i]=root||0;TRE.th[i]=TRE.st[i]?1.48:0;TRE.y[i]=T.sample(x,z);tgSet(i);treeMat(i)}treesUpd();
  if(o.logs){TRE.logs.length=0;TRE.logs.push(...o.logs);logDraw()}if(o.rbs){TRE.rb.length=0;for(const[x,z,s_,ry]of o.rbs)TRE.rb.push({x,z,s:s_,ry,y:T.sample(x,z)+0.35*s_,pf:-1});rbDraw()}
  PAN.dep=new Map(o.pan||[]);return true}
addEventListener('pagehide',()=>saveGame());document.addEventListener('visibilitychange',()=>{if(document.hidden)saveGame()});

