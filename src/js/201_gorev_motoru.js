/* ==================== v0.42: görev motoru — iş ilanları (bitmeyen), eğitim dersleri, proje kotu kazıkları ve kes/doldur haritası ====================
   Bir iş adımlardan oluşur: git, koşul (motor, bıçak...), tesviye (hedef yüzeye ±tolerans), kazı/dolgu hacmi, taşınan hacim.
   Tesviye hedefi bir düzlemdir (yatay, boyuna ya da enine eğimli); zeminde kazıklar (proje kotu) ve kırmızı/mavi/yeşil kes-doldur haritası görünür. */
const JOB={cur:null,board:[],tick:0,vis:null};
function cur$(v){return(LANG==='tr'?'₺':'$')+Math.round(v).toLocaleString()}
const PROF=(()=>{let p=null;try{p=JSON.parse(localStorage.getItem('ism_prof')||'null')}catch(e){}return Object.assign({xp:0,cash:0,done:0,stars:0,tut:{},daily:''},p||{})})();
function profSave(){try{localStorage.setItem('ism_prof',JSON.stringify(PROF))}catch(e){}}
const RANKS=[[0,'Çırak'],[150,'Operatör'],[450,'Usta operatör'],[1000,'Kıdemli usta'],[1800,'Ustabaşı'],[3000,'Şantiye şefi'],[5000,'Proje müdürü']];
function rankOf(xp){let r=0;for(let i=0;i<RANKS.length;i++)if(xp>=RANKS[i][0])r=i;return r}
function rankName(r){return __L18s(RANKS[r][1])}
function rng32(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function todayStr(){const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}

/* ---- bölge: yerel eksenli dikdörtgen (a: boyuna, b: enine), hücreler ve başlangıç yükseklikleri ---- */
function zoneMake(cx,cz,yaw,ha,hb){const c=Math.cos(yaw),s=Math.sin(yaw),R=Math.hypot(ha,hb)+DX,cells=[],la=[],lb=[];
  const i0=Math.max(1,Math.floor((cx-R+HALF)/DX)),i1=Math.min(N-2,Math.ceil((cx+R+HALF)/DX)),j0=Math.max(1,Math.floor((cz-R+HALF)/DX)),j1=Math.min(N-2,Math.ceil((cz+R+HALF)/DX));
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const x=-HALF+i*DX,z=-HALF+j*DX,dx=x-cx,dz=z-cz,a=c*dx-s*dz,b=s*dx+c*dz;if(Math.abs(a)<=ha&&Math.abs(b)<=hb){const k=j*N+i;cells.push(k);la.push(a);lb.push(b)}}
  const h0=new Float32Array(cells.length);let m=0;for(let q=0;q<cells.length;q++){h0[q]=T.h[cells[q]];m+=h0[q]}m/=Math.max(1,cells.length);
  let v=0;for(let q=0;q<cells.length;q++)v+=(h0[q]-m)**2;return{cx,cz,yaw,ha,hb,cells,la:Float32Array.from(la),lb:Float32Array.from(lb),h0,mean:m,std:Math.sqrt(v/Math.max(1,cells.length))}}
function zoneW(Z,a,b){const c=Math.cos(Z.yaw),s=Math.sin(Z.yaw);return[Z.cx+c*a+s*b,Z.cz-s*a+c*b]}
// uygun şantiye yeri: yol, tesis, bina, su, ağaç ve beton dışında; eğimi az; kazı derinliği için kaya yeterince derinde
function siteOk(x,z,ha,hb,depth){const R=Math.hypot(ha,hb);if(Math.abs(x)>HALF-R-8||Math.abs(z)>HALF-R-8)return false;
  for(const[a,b]of[[0,0],[1,1],[1,-1],[-1,1],[-1,-1],[0,1],[0,-1],[1,0],[-1,0]]){const px=x+a*ha*0.9,pz=z+b*hb*0.9;if(forestBad(px,pz)&&Math.hypot(px,pz)>=16)return false;const k=T.near(px,pz);if(k<0)return false;
    if(ROADK[k]||AS[k]||PADK[k]||T.cc[k]>0||T.w[k]>0.03||T.h0[k]<-0.6||T.h[k]-T.b[k]<depth+0.6)return false}
  for(let i=0;i<TRE.n;i++){if(TRE.st&&TRE.st[i]>0)continue;if(Math.hypot(TRE.x[i]-x,TRE.z[i]-z)<R+2)return false}
  for(const k of MORD){if(!ACT[k]||k===MACH)continue;const o=MOBJ()[k];if(o&&Math.hypot(o.x-x,o.z-z)<R+6)return false}return true}
function siteFind(mx,mz,myaw,ha,hb,depth,dmin,dmax,ahead){let best=null;
  for(let t=0;t<90;t++){const d=dmin+Math.random()*(dmax-dmin),a=ahead?myaw+(Math.random()-0.5)*0.9:Math.random()*Math.PI*2,x=mx+Math.cos(a)*d,z=mz-Math.sin(a)*d;
    const yaw=ahead?myaw:(Math.random()<0.5?myaw:Math.random()*Math.PI);if(!siteOk(x,z,ha,hb,depth))continue;const Z=zoneMake(x,z,yaw,ha,hb);const sc=Z.std+d*0.004;if(!best||sc<best.sc)best={Z,sc};if(best.sc<0.12&&t>20)break}
  return best&&best.Z}

/* ---- görsel: kes/doldur haritası, kazıklar, sınır çizgisi, hedef işareti ---- */
const JOBM={ov:new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:0.9,depthWrite:false,toneMapped:false,fog:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),
  ln:new THREE.LineBasicMaterial({color:lin('#ffd21f'),transparent:true,opacity:0.95,depthWrite:false}),beam:new THREE.MeshBasicMaterial({color:lin('#ffd21f'),transparent:true,opacity:0.28,depthWrite:false,side:THREE.DoubleSide})};
function visClear(){const V=JOB.vis;if(!V)return;for(const o of V.objs){scene.remove(o);o.geometry&&o.geometry.dispose()}for(const s of V.stakes)if(STAKES.includes(s))stkDel(s);JOB.vis=null}
function visZone(Z,tgt){const V=JOB.vis||(JOB.vis={objs:[],stakes:[]});
  const na=Math.max(2,Math.round(Z.ha*2/1.0)),nb=Math.max(2,Math.round(Z.hb*2/1.0)),pos=new Float32Array((na+1)*(nb+1)*3),col=new Float32Array((na+1)*(nb+1)*3),idx=[];
  for(let j=0;j<nb;j++)for(let i=0;i<na;i++){const a=j*(na+1)+i;idx.push(a,a+na+1,a+1,a+1,a+na+1,a+na+2)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('color',new THREE.BufferAttribute(col,3));g.setIndex(idx);
  const ov=new THREE.Mesh(g,JOBM.ov);ov.renderOrder=3;ov.frustumCulled=false;ov.noOutline=true;scene.add(ov);V.objs.push(ov);V.ov={m:ov,na,nb,Z,tgt};
  const lp=[];const per=[[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]];for(let e=0;e<4;e++){const[a0,b0]=per[e],[a1,b1]=per[e+1];for(let t=0;t<=12;t++){const u=t/12;lp.push(0,0,0);}}
  const lg=new THREE.BufferGeometry();lg.setAttribute('position',new THREE.BufferAttribute(new Float32Array(lp),3));const ln=new THREE.Line(lg,JOBM.ln);ln.frustumCulled=false;ln.renderOrder=4;scene.add(ln);V.objs.push(ln);V.ln={m:ln,Z};
  if(tgt){const _t=toast;toast=()=>{};try{for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,1],[0,0]]){const A=a*(Z.ha+0.6),B=b*(Z.hb+0.6),[x,z]=zoneW(Z,A,B);stkAdd(x,z);const s=STAKES[STAKES.length-1];if(s&&s.x===x){s.y=tgt(A,B);stkLabel(s);stkDraw(s);V.stakes.push(s)}}}finally{toast=_t}}
  visUpd()}
function visBeam(x,z,r){const V=JOB.vis||(JOB.vis={objs:[],stakes:[]});const b=new THREE.Mesh(new THREE.CylinderGeometry(r,r,26,24,1,true),JOBM.beam);b.position.set(x,T.sample(x,z)+13,z);b.noOutline=true;b.renderOrder=5;scene.add(b);V.objs.push(b);
  const rg=new THREE.Mesh(new THREE.RingGeometry(r-0.25,r,40),JOBM.beam);rg.rotation.x=-Math.PI/2;rg.position.set(x,T.sample(x,z)+0.12,z);rg.noOutline=true;scene.add(rg);V.objs.push(rg);V.beam=b}
const _jc=new THREE.Color();
function visUpd(){const V=JOB.vis;if(!V)return;
  if(V.ov){const{m,na,nb,Z,tgt}=V.ov,P=m.geometry.attributes.position.array,C=m.geometry.attributes.color.array,tol=JOB.cur&&JOB.cur.step&&JOB.cur.step.tol||0.1;let q=0;
    for(let j=0;j<=nb;j++)for(let i=0;i<=na;i++){const a=-Z.ha+2*Z.ha*i/na,b=-Z.hb+2*Z.hb*j/nb,[x,z]=zoneW(Z,a,b),h=T.sample(x,z);P[q*3]=x;P[q*3+1]=h+0.06;P[q*3+2]=z;
      if(tgt){const d=h-tgt(a,b);if(d>tol)_jc.set('#ff3b1f').lerp(_jc.clone().set('#b0100a'),Math.min(0.6,(d-tol)/1.2));else if(d<-tol)_jc.set('#2f8bff').lerp(_jc.clone().set('#0b3aa8'),Math.min(0.6,(-d-tol)/1.2));else _jc.set('#36e04a')}else _jc.set('#ffd21f');
      C[q*3]=_jc.r;C[q*3+1]=_jc.g;C[q*3+2]=_jc.b;q++}
    m.geometry.attributes.position.needsUpdate=true;m.geometry.attributes.color.needsUpdate=true;m.visible=!!tgt||true}
  if(V.ln){const{m,Z}=V.ln,P=m.geometry.attributes.position.array,per=[[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]];let q=0;
    for(let e=0;e<4;e++){const[a0,b0]=per[e],[a1,b1]=per[e+1];for(let t=0;t<=12;t++){const u=t/12,a=(a0+(a1-a0)*u)*Z.ha,b=(b0+(b1-b0)*u)*Z.hb,[x,z]=zoneW(Z,a,b);P[q*3]=x;P[q*3+1]=T.sample(x,z)+0.12;P[q*3+2]=z;q++}}m.geometry.attributes.position.needsUpdate=true}
  for(const s of V.stakes)if(STAKES.includes(s)){stkLabel(s);stkDraw(s)}}

/* ---- adım ölçümü ---- */
const STEPK={};// ek adım türleri: STEPK[tür]=st=>({p,done,info})
function stepEval(st){const J=JOB.cur;if(STEPK[st.k])return STEPK[st.k](st);
  if(st.k==='goto'){const o=MOBJ()[MACH];const d=Math.hypot(o.x-st.x,o.z-st.z);return{p:(st.mach&&!st.mach.includes(MACH))?0:Math.max(0,Math.min(1,1-(d-st.r)/Math.max(1,st.d0-st.r))),done:d<=st.r&&(!st.mach||st.mach.includes(MACH)),info:d.toFixed(0)+' m'}}
  if(st.k==='cond'){const ok=!!st.fn();return{p:ok?1:0,done:ok,info:''}}
  if(st.k==='grade'){const Z=st.Z;let ok=0,cut=0,fill=0,err=0;const n=Z.cells.length;
    for(let q=0;q<n;q++){const d=T.h[Z.cells[q]]-st.tgt(Z.la[q],Z.lb[q]);if(Math.abs(d)<=st.tol)ok++;else if(d>0)cut+=d-st.tol;else fill+=-d-st.tol;err+=Math.abs(d)}
    const fr=ok/Math.max(1,n),a2=DX*DX;st.err=err/Math.max(1,n);return{p:Math.min(1,fr/st.frac),done:fr>=st.frac,info:__L18s('Doğru')+' '+Math.round(fr*100)+'% · '+__L18s('kes')+' '+(cut*a2).toFixed(1)+' m³ · '+__L18s('doldur')+' '+(fill*a2).toFixed(1)+' m³'}}
  if(st.k==='cut'||st.k==='fill'){const Z=st.Z;let v=0;for(let q=0;q<Z.cells.length;q++){const d=T.h[Z.cells[q]]-Z.h0[q];if(st.k==='cut'?d<0:d>0)v+=Math.abs(d)}v*=DX*DX;return{p:Math.min(1,v/st.V),done:v>=st.V,info:v.toFixed(1)+' / '+st.V.toFixed(1)+' m³'}}
  if(st.k==='vol'){const v=st.get()-st.v0;return{p:Math.min(1,v/st.V),done:v>=st.V,info:Math.max(0,v).toFixed(1)+' / '+st.V.toFixed(1)+' m³'}}
  return{p:0,done:false,info:''}}

/* ---- iş akışı ---- */
function jobBegin(J){jobAbort(true);J.si=-1;J.t0=performance.now();JOB.cur=J;jobNext();jobUI()}
function jobNext(){const J=JOB.cur;if(!J)return;visClear();J.si++;if(J.si>=J.steps.length){jobFinish();return}
  const st=J.steps[J.si];J.step=st;if(st.prep)st.prep(st);
  if(st.k==='goto'){const o=MOBJ()[MACH];st.d0=Math.max(st.r+1,Math.hypot(o.x-st.x,o.z-st.z));visBeam(st.x,st.z,st.r)}
  if(st.k==='grade'){// doğal zemin zaten hedefteyse iş kalmaz: hedefi biraz aşağı al (kazı + itme işi doğsun)
    const t0=st.tgt,Z=st.Z;let off=0;const fr=o=>{let n=0;for(let q=0;q<Z.cells.length;q++)if(Math.abs(Z.h0[q]-t0(Z.la[q],Z.lb[q])-o)<=st.tol)n++;return n/Math.max(1,Z.cells.length)};
    while(!st.fix&&fr(off)>0.3&&off>-1.2)off-=0.06;if(off)st.tgt=(a,b)=>t0(a,b)+off;visZone(st.Z,st.tgt)}else if(st.Z){visZone(st.Z,null)}
  if(st.k==='vol')st.v0=st.get();
  if(st.say)toast(st.say);jobUI()}
function jobAbort(quiet){if(!JOB.cur)return;visClear();JOB.cur=null;document.querySelectorAll('.tut-hl').forEach(e=>e.classList.remove('tut-hl'));document.querySelectorAll('.tut-dir').forEach(e=>e.remove());if(!quiet)toast(__L18s('İş bırakıldı'));jobUI()}
function jobFinish(){const J=JOB.cur;visClear();JOB.cur=null;const sec=(performance.now()-J.t0)/1000;
  let stars=1;if(J.par){stars=sec<=J.par?3:sec<=J.par*1.6?2:1}else stars=3;const gs=J.steps.find(s=>s.k==='grade');if(gs&&gs.err!=null&&gs.err>gs.tol*1.2)stars=Math.max(1,stars-1);
  const r0=rankOf(PROF.xp);let xp=Math.round((J.xp||0)*(0.7+0.15*stars)),cash=Math.round((J.cash||0)*(0.7+0.15*stars));
  PROF.xp+=xp;PROF.cash+=cash;PROF.done++;PROF.stars+=stars;if(J.daily)PROF.daily=todayStr();if(J.tut)PROF.tut[J.tut]=1;profSave();
  if(CAREER()&&cash){ECO.money+=cash;ecoHud&&ecoHud()}
  JOB.board=[];jobUI();jobDone(J,stars,xp,cash,sec,rankOf(PROF.xp)>r0)}
setInterval(()=>{if(!started||!JOB.cur)return;const J=JOB.cur,st=J.step;if(!st)return;const e=stepEval(st);J.ev=e;
  if(st.k==='grade'&&++JOB.tick%2===0)visUpd();else if(st.k!=='grade'&&JOB.vis&&JOB.vis.ln&&++JOB.tick%4===0)visUpd();
  jobBar(e);if(e.done){if(st.k!=='goto'&&st.k!=='cond')sfxOk();setTimeout(()=>{if(JOB.cur===J&&J.step===st)jobNext()},st.k==='goto'||st.k==='cond'?150:600);st.k+='_ok'}},250);
function sfxOk(){try{const AC=AU&&AU.ctx;if(!AC)return;const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type='triangle';o.frequency.setValueAtTime(660,t);o.frequency.setValueAtTime(990,t+0.09);g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(0.18,t+0.02);g.gain.exponentialRampToValueAtTime(0.0001,t+0.35);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+0.4)}catch(e){}}

/* ---- iş üretimi ---- */
function jobAvail(){return MORD.filter(k=>ACT[k]&&!mLocked(k))}
const JOBK={
  pad:{m:['dz'],t:'Platform tesviyesi',d:'Alanı proje kotuna düzle (kazıklar). Kırmızı yerleri kes, maviyi doldur.',make(r,R){const ha=4+R()*2+r*0.6,hb=4+R()*2+r*0.6;return{ha,hb,depth:0.3,tol:0.12-Math.min(0.04,r*0.008),frac:0.8,tgt:Z=>()=>Z.mean,xp:40+ha*hb*0.9,cash:300+ha*hb*12,par:60+ha*hb*2.2}}},
  pit:{m:['dz'],t:'Temel çukuru',d:'Alanı kazıklardaki kota kadar kaz, toprağı dışarı it.',make(r,R){const ha=3.5+R()*1.5+r*0.4,hb=3.5+R()*1.5+r*0.4,dp=0.5+R()*0.4+r*0.12;return{ha,hb,depth:dp+0.3,tol:0.14,frac:0.78,tgt:Z=>()=>Z.mean-dp,xp:60+ha*hb*dp*2,cash:450+ha*hb*dp*30,par:90+ha*hb*dp*5,sub:'-'+dp.toFixed(1)+' m'}}},
  ramp:{m:['dz'],rk:2,t:'Rampa',d:'Boyuna eğimli rampayı kazık kotlarına göre şekillendir.',make(r,R){const ha=7+R()*3+r*0.5,hb=2.6+R()*0.6,sl=(0.06+R()*0.04)*(R()<0.5?1:-1);return{ha,hb,depth:ha*Math.abs(sl)+0.3,tol:0.13,frac:0.75,tgt:Z=>(a)=>Z.mean+sl*a,xp:80+ha*hb*1.6,cash:600+ha*hb*20,par:90+ha*hb*3,sub:'%'+Math.round(Math.abs(sl)*100)}}},
  road:{m:['gd'],t:'Yol tesviyesi',d:'Yol şeridini düz ve pürüzsüz bir yüzeye getir.',make(r,R){const ha=9+R()*5+r*1.2,hb=1.9+R()*0.5;return{ha,hb,depth:0.3,tol:0.09-Math.min(0.03,r*0.006),frac:0.8,tgt:Z=>()=>Z.mean,ahead:true,xp:45+ha*hb*1.2,cash:350+ha*hb*16,par:60+ha*hb*2.4}}},
  cross:{m:['gd'],rk:2,t:'Enine eğimli yol',d:'Yağmur suyu aksın diye yolu %2–3 enine eğimle tesviye et.',make(r,R){const ha=9+R()*4+r,hb=2+R()*0.4,sl=0.02+R()*0.012;return{ha,hb,depth:0.3,tol:0.08,frac:0.75,tgt:Z=>(a,b)=>Z.mean+sl*b,ahead:true,xp:70+ha*hb*1.5,cash:500+ha*hb*20,par:70+ha*hb*2.8,sub:'%'+(sl*100).toFixed(1)}}},
  trench:{m:['ex','ex2','ex3'],t:'Kanal kazısı',d:'Kanalı kazık kotuna kadar kaz; kazı toprağını kenara dök.',make(r,R){const ha=4+R()*2.5+r*0.5,hb=0.9+R()*0.3,dp=0.8+R()*0.5+r*0.1;return{ha,hb,depth:dp+0.3,tol:0.18,frac:0.72,tgt:Z=>()=>Z.mean-dp,xp:60+ha*hb*dp*6,cash:450+ha*hb*dp*80,par:120+ha*hb*dp*14,sub:'-'+dp.toFixed(1)+' m'}}},
  load:{m:['ex','ex2','ex3','wl','sh'],need:['tr','mt'],t:'Kamyon yükleme',d:'Kamyona malzeme yükle ve kantar/döküm sahasına teslim ettir.',make(r,R){const V=8+R()*8+r*3;return{V,vol:true,xp:50+V*3,cash:400+V*40,par:120+V*14,sub:V.toFixed(0)+' m³'}}},
  stock:{m:['wl'],t:'Stok sahası',d:'Gevşek malzemeyi işaretli stok sahasına yığ.',make(r,R){const ha=3+R(),hb=3+R(),V=4+R()*4+r;return{ha,hb,depth:0,fillV:V,xp:40+V*5,cash:300+V*50,par:90+V*16,sub:V.toFixed(0)+' m³'}}},
  haul:{m:['tr','mt'],t:'Nakliye',d:'Yüklenen malzemeyi döküm sahasına taşı.',make(r,R){const V=10+R()*10+r*3;return{V,vol:true,xp:40+V*2.5,cash:300+V*30,par:150+V*10,sub:V.toFixed(0)+' m³'}}}};
function jobMake(kind,m,r,R,daily){const K=JOBK[kind],p=K.make(r,R);const J={kind,mach:m,title:__L18s(K.t),desc:__L18s(K.d),sub:p.sub||'',xp:Math.round(p.xp*(daily?2:1)),cash:Math.round(p.cash/10)*10*(daily?2:1),par:Math.round(p.par),daily,p,
    size:p.ha?Math.round(p.ha*2)+'×'+Math.round(p.hb*2)+' m':''};return J}
function jobOffers(){const av=jobAvail(),r=rankOf(PROF.xp),out=[];const kinds=Object.keys(JOBK).filter(k=>{const K=JOBK[k];return(!K.rk||r>=K.rk)&&K.m.some(m=>av.includes(m))&&(!K.need||K.need.some(m=>av.includes(m)))});
  if(!kinds.length)return out;for(let i=0;i<3;i++){const kind=kinds[(Math.random()*kinds.length)|0],K=JOBK[kind],ms=K.m.filter(m=>av.includes(m));out.push(jobMake(kind,ms[(Math.random()*ms.length)|0],r,Math.random,false))}
  if(PROF.daily!==todayStr()){const R=rng32(+todayStr().replace(/-/g,'')),kind=kinds[(R()*kinds.length)|0],K=JOBK[kind],ms=K.m.filter(m=>av.includes(m));out.unshift(jobMake(kind,ms[(R()*ms.length)|0],r,R,true))}
  return out}
// kabul: makineye geç, yer bul, adımları kur (önce şantiyeye git, sonra iş)
function jobAccept(o){const m=o.mach;if(MACH!==m)setMach(m);if(MACH!==m){toast(__L18s('Bu makine sahada değil'));return}
  const M0=MOBJ()[m],p=o.p,steps=[];
  if(p.vol){steps.push({k:'vol',V:p.V,get:()=>delivered,txt:o.title+' · '+o.sub,hint:__L18s('Kamyonu doldur, kamyonla döküm/kantar sahasına götürüp boşalt.')})}
  else{const Z=siteFind(M0.x,M0.z,M0.yaw,p.ha,p.hb,p.depth,16,48,!!p.ahead);if(!Z){toast(__L18s('Yakında uygun yer bulunamadı; makineyi açık bir alana sür ve tekrar dene.'));return}
    const near=zoneW(Z,-(p.ha+3)*(p.ahead?1:0),0);steps.push({k:'goto',x:p.ahead?near[0]:Z.cx,z:p.ahead?near[1]:Z.cz,r:p.ahead?3.5:Math.max(p.ha,p.hb)+3,mach:[m],txt:__L18s('Şantiyeye git'),hint:__L18s('Sarı ışık sütununu izle; mini haritada da görünür.')});
    if(p.fillV)steps.push({k:'fill',Z,V:p.fillV,txt:o.title+' · '+o.sub,hint:__L18s('Malzemeyi sarı çerçevenin içine dök.')});
    else steps.push({k:'grade',Z,tgt:p.tgt(Z),tol:p.tol,frac:p.frac,txt:o.title+(o.sub?' · '+o.sub:''),hm:m==='dz'?__L18s('Kırmızı: kes · mavi: doldur · yeşil: tamam. "Oto bıçak" düğmesi bıçağı kazıklara göre tutar.'):undefined,hl:m==='dz'?'tAuto':undefined,hint:m==='dz'?__L18s('Kırmızı: kes · mavi: doldur · yeşil: tamam. Kazıklar proje kotunu gösterir; G ile otomatik bıçak kazıklara göre düzler.'):m==='gd'?__L18s('Kırmızı: kes · mavi: doldur · yeşil: tamam. Bıçağı açılı tut, düşük hızda birkaç geçiş yap.'):__L18s('Kırmızı: kes · mavi: doldur · yeşil: tamam. Kazıyı kanal içinde tut, toprağı dışarı dök.')})}
  jobBegin({title:o.title,steps,xp:o.xp,cash:o.cash,par:o.par,daily:o.daily,mach:m})}

/* ---- arayüz: iş şeridi, ilan panosu, sonuç ---- */
const JBAR=uiEl('div','jobbar');JBAR.id='jobbar';document.body.append(JBAR);
function jobUI(){JBAR.innerHTML='';JBAR.classList.toggle('on',started);const J=JOB.cur;document.body.classList.toggle('hasjob',!!J);
  if(!J){const b=uiBtn('İş ilanları',()=>jobBoard(),'jb-open');b.prepend(uiIc('map'));const rk=uiEl('span','jb-rank',rankName(rankOf(PROF.xp)));JBAR.append(b,rk);return}
  const st=J.step||{};const top=uiEl('div','jb-top');top.append(uiEl('b','jb-t',st.txt||J.title),uiEl('span','jb-n',(J.si+1)+'/'+J.steps.length));
  const x=uiBtn('✕',()=>{if(confirm(__L18s('İş bırakılsın mı?')))jobAbort()},'jb-x');top.append(x);
  const bar=uiEl('div','jb-bar');const fill=uiEl('i','');bar.append(fill);const info=uiEl('div','jb-info','');const hint=uiEl('div','jb-hint',(TCH.on&&st.hm)||st.hint||'');
  JBAR.append(top,bar,info,hint);if(typeof tutHL==='function')setTimeout(tutHL,0);JBAR._f=fill;JBAR._i=info;JBAR.onclick=e=>{if(e.target===JBAR||e.target.closest('.jb-top')&&!e.target.closest('.jb-x'))JBAR.classList.toggle('mini')}}
function jobBar(e){if(!JBAR._f)return;JBAR._f.style.width=Math.round(e.p*100)+'%';JBAR._i.textContent=e.info||''}
function jobBoard(){if(!started)return;const ov=uiEl('div','uipov');const card=uiEl('div','uipcard wide jbcard');ov.append(card);
  const r=rankOf(PROF.xp),nx=RANKS[r+1],h=uiEl('div','jb-prof');h.append(uiEl('h2','',__L18s('İş ilanları')));
  const pr=uiEl('div','jb-pr');pr.append(uiEl('b','',rankName(r)));const xb=uiEl('div','jb-xp');const xi=uiEl('i','');xi.style.width=(nx?Math.round((PROF.xp-RANKS[r][0])/(nx[0]-RANKS[r][0])*100):100)+'%';xb.append(xi);pr.append(xb,uiEl('span','',PROF.xp+' XP'+(nx?' / '+nx[0]:'')));
  pr.append(uiEl('span','jb-cash',cur$(PROF.cash)+' · '+PROF.done+' '+__L18s('iş')+' · ★'+PROF.stars));h.append(pr);card.append(h);
  if(!JOB.board.length)JOB.board=jobOffers();const g=uiEl('div','jb-grid');
  if(!JOB.board.length)g.append(uiEl('p','',__L18s('Sahadaki makinelerle yapılabilecek iş yok. Ana menüden makine ekle.')));
  for(const o of JOB.board){const c=uiEl('div','fe-card jb-card'+(o.daily?' daily':''));const ph=uiEl('div','fe-mimg');const im=uiEl('img','');im.alt='';im.dataset.iso=o.mach;ph.append(im);if(o.daily)ph.append(uiEl('span','fe-badge',__L18s('Günün işi')+' ×2'));
    const b=uiEl('div','fe-cbody');b.append(uiEl('h3','',o.title+(o.sub?' · '+o.sub:'')),uiEl('p','',o.desc));const meta=uiEl('div','jb-meta');meta.append(uiEl('span','',mName(o.mach)));if(o.size)meta.append(uiEl('span','',o.size));meta.append(uiEl('span','','⏱ '+Math.round(o.par/60)+' '+__L18s('dk')));b.append(meta);
    const rw=uiEl('div','fe-row');rw.append(uiEl('span','jb-rw','+'+o.xp+' XP · '+cur$(o.cash)),uiBtn(__L18s('Kabul et'),()=>{ov.remove();jobAccept(o)},'pri'));b.append(rw);c.append(ph,b);g.append(c)}
  card.append(g);const ft=uiEl('div','fe-row jb-ft');if(JOB.cur)ft.append(uiBtn(__L18s('Mevcut işi bırak'),()=>{jobAbort();ov.remove();jobBoard()}));ft.append(uiBtn(__L18s('Yeni ilanlar'),()=>{JOB.board=[];ov.remove();jobBoard()}),uiBtn(__L18s('Kapat'),()=>ov.remove()));card.append(ft);
  ov.onclick=e=>{if(e.target===ov)ov.remove()};document.body.append(ov);isoFill(card)}
function jobDone(J,stars,xp,cash,sec,up){const ov=uiEl('div','uipov');const card=uiEl('div','uipcard jbdone');ov.append(card);
  card.append(uiEl('div','fe-kick',J.tut?__L18s('Ders tamam'):__L18s('İş tamam')),uiEl('h2','',J.title));const s=uiEl('div','jb-stars');for(let i=0;i<3;i++)s.append(uiEl('span',i<stars?'on':'','★'));card.append(s);
  card.append(uiEl('p','','+'+xp+' XP · '+cur$(cash)+' · '+Math.floor(sec/60)+':'+String(Math.round(sec%60)).padStart(2,'0')));
  if(up)card.append(uiEl('p','jb-up',__L18s('Yeni rütbe')+': '+rankName(rankOf(PROF.xp))));
  const r=uiEl('div','fe-row');if(J.next)r.append(uiBtn(J.tut?__L18s('Sonraki ders'):__L18s('Sonraki iş'),()=>{ov.remove();J.next()},'pri'));else r.append(uiBtn(__L18s('Yeni iş'),()=>{ov.remove();jobBoard()},'pri'));r.append(uiBtn(__L18s('Kapat'),()=>ov.remove()));card.append(r);document.body.append(ov)}
{const _st=start;start=function(){const r=_st.apply(this,arguments);setTimeout(jobUI,50);return r}}
{const b=document.createElement('button');b.id='bJobs';b.textContent='İş ilanları';b.onclick=()=>{menuClose();jobBoard()};if(MENU.is)MENU.is.m.append(b)}
addEventListener('keydown',e=>{if(!started||e.repeat)return;if(e.code==='KeyO'){if(document.querySelector('.jbcard'))document.querySelector('.jbcard').parentElement.remove();else jobBoard()}});
