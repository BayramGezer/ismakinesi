/* ==================== v0.43: haritalar — Yol şantiyesi (aşamalı yol yapımı) ve çevrede kilometrelerce uzanan dağ halkası ====================
   Yol şantiyesi: kuzeybatıdaki tepelerden geçen 7 m'lik yeni yol. Güzergâh 24 m'lik kesimlere bölünür; her kesim sırayla:
   ağaç temizliği (dozer) → kaba tesviye / yarma-dolgu (dozer) → ince tesviye, %2.5 bombe (greyder) → asfalt serimi (finişer) → sıkıştırma (silindir).
   Bitmiş kesimler sonraki açılışta hazır gelir (ilerleme cihazda saklanır). */
const ROAD={on:false,A:[[-130,6],[-132,-20],[-127,-50],[-117,-80],[-98,-107],[-72,-126],[-42,-138],[-12,-142]],W:3.5,SEG:24,st:null,posts:[]};
const ROADST=[{id:'clear',m:'dz',t:'Güzergâh temizliği',h:'Kesimdeki ağaçları dozerle devir. Bıçağı biraz kaldır, ağaca yavaşça bas.'},
  {id:'rough',m:'dz',t:'Yarma ve dolgu',h:'Kazıklar yol kotunu gösterir. Tepeyi kes, çukura it. G: otomatik bıçak kazıklara göre çalışır.',hm:'Kazıklar yol kotunu gösterir. Tepeyi kes, çukura it. "Oto bıçak" düğmesi bıçağı kazıklara göre tutar.'},
  {id:'fine',m:'gd',t:'İnce tesviye ve bombe',h:'Ortası yüksek, kenarlara %2.5 eğimli yüzey. Bıçağı açılı tut, düşük hızda geçişler yap.'},
  {id:'pave',m:'pv',t:'Asfalt serimi',h:'Finişer tablasını indir (F), yolun ortasından yavaşça ilerle.',hm:'Sağ çubukla tablayı indir, yolun ortasından yavaşça ilerle.'},
  {id:'roll',m:'rl',t:'Sıkıştırma',h:'Silindirle serilen asfaltın üstünden tüm genişlikte geç.'}];
function roadProg(){let p=null;try{p=JSON.parse(localStorage.getItem('ism_road')||'null')}catch(e){}return Object.assign({seg:0,stage:0},p||{})}
function roadSave(p){try{localStorage.setItem('ism_road',JSON.stringify(p))}catch(e){}}
// güzergâh: 1 m aralıklı istasyonlar, doğal profil ve proje profili (yumuşatılmış, en çok %7 eğim)
function roadGeom(){if(ROAD.G)return ROAD.G;const P=[],A=ROAD.A;for(let q=0;q<A.length-1;q++){const[a,b]=A[q],[c,d]=A[q+1],l=Math.hypot(c-a,d-b),n=Math.ceil(l);for(let i=0;i<n;i++)P.push([a+(c-a)*i/n,b+(d-b)*i/n])}P.push(A[A.length-1]);
  const nat=P.map(([x,z])=>{let s=0,n=0;for(let o=-3;o<=3;o+=1.5){s+=T.s0(x+o*0.3,z+o*0.3);n++}return s/n});
  let des=nat.map((_,i)=>{let a=0,n=0;for(let q=-26;q<=26;q++){a+=nat[Math.max(0,Math.min(nat.length-1,i+q))];n++}return a/n});
  for(let it=0;it<4;it++){for(let i=1;i<des.length;i++)des[i]=Math.max(des[i-1]-0.07,Math.min(des[i-1]+0.07,des[i]));for(let i=des.length-2;i>=0;i--)des[i]=Math.max(des[i+1]-0.07,Math.min(des[i+1]+0.07,des[i]))}
  const nS=Math.ceil((P.length-1)/ROAD.SEG);ROAD.G={P,nat,des,L:P.length-1,nS};return ROAD.G}
function roadDes(s){const G=roadGeom();s=Math.max(0,Math.min(G.L,s));const i=Math.min(G.L-1,Math.floor(s)),t=s-i;return G.des[i]+(G.des[i+1]-G.des[i])*t}
function roadSegZone(i,hb){const G=roadGeom(),s0=i*ROAD.SEG,s1=Math.min(G.L,(i+1)*ROAD.SEG),[x0,z0]=G.P[s0],[x1,z1]=G.P[s1],yaw=Math.atan2(-(z1-z0),x1-x0),ha=Math.hypot(x1-x0,z1-z0)/2;
  const Z=zoneMake((x0+x1)/2,(z0+z1)/2,yaw,ha,hb||ROAD.W);Z.s0=s0;Z.sm=(s0+s1)/2;Z.sk=(s1-s0)/(2*ha||1);return Z}
function roadTgt(Z,crown,off){return(a,b)=>roadDes(Z.sm+a*Z.sk)-(off||0)-(crown?0.025*Math.abs(b):0)}
// tamamlanmış kesimleri hazır yap (zemin proje kotunda, gerekiyorsa asfaltlı)
function roadApplyDone(p){for(let i=0;i<p.seg;i++)roadBuildSeg(i,ROADST.length)}
function roadBuildSeg(i,stg){const Z=roadSegZone(i,ROAD.W+0.4),tg=roadTgt(Z,stg>2,0);
  for(let q=0;q<Z.cells.length;q++){const k=Z.cells[q],y=tg(Z.la[q],Z.lb[q]);if(Math.abs(Z.lb[q])>ROAD.W){continue}T.h[k]=T.h0[k]=y;T.c[k]=1;T.cp[k]=0.8;T.w[k]=0;if(T.b[k]>y-0.3)T.b[k]=y-0.3;
    if(stg>=4&&Math.abs(Z.lb[q])<ROAD.W-0.2)AS[k]=stg>=5?2:1;T.touch(k)}
  // şev: kenardan doğal zemine 1:1.5 geçiş
  const Zs=roadSegZone(i,ROAD.W+5);for(let q=0;q<Zs.cells.length;q++){const k=Zs.cells[q],ab=Math.abs(Zs.lb[q]);if(ab<=ROAD.W+0.4)continue;const y=tg(Zs.la[q],Math.sign(Zs.lb[q])*ROAD.W),d=(ab-ROAD.W)/1.5,h=T.h[k];
    const nh=h>y?Math.min(h,y+d):Math.max(h,y-d);if(nh!==h){T.h[k]=T.h0[k]=nh;T.touch(k)}}
  for(let i2=0;i2<TRE.n;i2++){if(TRE.st[i2]===3)continue;const dx=TRE.x[i2]-Zs.cx,dz=TRE.z[i2]-Zs.cz,c=Math.cos(Zs.yaw),s=Math.sin(Zs.yaw),a=c*dx-s*dz,b=s*dx+c*dz;if(Math.abs(a)<=Zs.ha&&Math.abs(b)<=ROAD.W+3){TRE.st[i2]=3;treeMat(i2);TRE.dirty=true}}
  T.dirty=true}
function roadTreesIn(Z){let n=0;const c=Math.cos(Z.yaw),s=Math.sin(Z.yaw);for(let i=0;i<TRE.n;i++){if(TRE.st[i]!==0)continue;const dx=TRE.x[i]-Z.cx,dz=TRE.z[i]-Z.cz,a=c*dx-s*dz,b=s*dx+c*dz;if(Math.abs(a)<=Z.ha&&Math.abs(b)<=Z.hb)n++}return n}
STEPK.trees=st=>{const n=roadTreesIn(st.Z);if(st.n0==null)st.n0=Math.max(1,n);return{p:1-n/st.n0,done:n===0,info:n+' '+__L18s('ağaç kaldı')}};
STEPK.paved=st=>{const Z=st.Z;let ok=0,n=0;for(let q=0;q<Z.cells.length;q++){if(Math.abs(Z.lb[q])>ROAD.W-0.6)continue;n++;if(AS[Z.cells[q]]>=st.lv)ok++}const fr=ok/Math.max(1,n);return{p:Math.min(1,fr/0.85),done:fr>=0.85,info:Math.round(fr*100)+'%'}};
// kazıklar: kesim boyunca kenarlarda yol kotu direkleri
const RPM=TOON('#f2f2ee'),RPR=TOON('#d8321f');
function roadPosts(i){for(const o of ROAD.posts)scene.remove(o);ROAD.posts=[];const Z=roadSegZone(i);for(let a=-Z.ha;a<=Z.ha+0.1;a+=6)for(const b of[-ROAD.W-0.7,ROAD.W+0.7]){const[x,z]=zoneW(Z,a,b),g=new THREE.Group();g.position.set(x,T.sample(x,z),z);
    box(0.08,1.3,0.08,RPM,g,0,0.65,0);box(0.09,0.22,0.09,RPR,g,0,1.15,0);scene.add(g);ROAD.posts.push(g)}}
// sıradaki işi kur
function roadAvail(m){return ACT[m]&&!mLocked(m)}
function roadNext(){const p=roadProg(),G=roadGeom();
  while(p.seg<G.nS){const S=ROADST[p.stage];const Z0=roadSegZone(p.seg,S.id==='clear'?ROAD.W+3:ROAD.W);
    if(!roadAvail(S.m)||(S.id==='clear'&&roadTreesIn(Z0)===0)){p.stage++;if(p.stage>=ROADST.length){p.stage=0;p.seg++}roadSave(p);continue}
    roadPosts(p.seg);if(MACH!==S.m)setMach(S.m);const o=MOBJ()[S.m];const[sx,sz]=zoneW(Z0,-Z0.ha-4,0);
    const steps=[{k:'goto',x:sx,z:sz,r:5,mach:[S.m],txt:__L18s('Kesime git')+' '+(p.seg+1)+'/'+G.nS,hint:__L18s('Sarı ışık sütununu izle.'),hl:'stL'}];
    const title=__L18s(S.t)+' · '+__L18s('kesim')+' '+(p.seg+1),hint=__L18s(S.h),hm=S.hm?__L18s(S.hm):undefined;
    if(S.id==='clear')steps.push({k:'trees',Z:Z0,txt:title,hint,hm});
    else if(S.id==='rough')steps.push({k:'grade',Z:Z0,tgt:roadTgt(Z0,false,-0.12),tol:0.15,frac:0.75,fix:true,txt:title,hint,hm});
    else if(S.id==='fine')steps.push({k:'grade',Z:Z0,tgt:roadTgt(Z0,true,0),tol:0.07,frac:0.78,fix:true,txt:title,hint});
    else steps.push({k:'paved',Z:Z0,lv:S.id==='pave'?1:2,txt:title,hint,hm});
    const J={title,steps,xp:40+p.seg*4,cash:400+p.seg*40,par:150,mach:S.m,road:true};
    J.next=()=>roadNext();jobBegin(J);return}
  toast(__L18s('Yol tamamlandı! Tüm kesimler bitti.'))}
{const _f=jobFinish;jobFinish=function(){const J=JOB.cur;const r=_f.apply(this,arguments);if(J&&J.road){const p=roadProg();p.stage++;if(p.stage>=ROADST.length){p.stage=0;p.seg++}roadSave(p)}return r}}
function roadPlay(reset){if(reset){if(!confirm(__L18s('Yol şantiyesi baştan başlasın mı?')))return;roadSave({seg:0,stage:0})}
  for(const k of MORD){const e=$(mcbId(k));if(e)e.checked=['dz','gd','pv','rl'].includes(k)&&!mLocked(k)}
  try{sessionStorage.setItem('ism_map','road')}catch(e){}startMode('free');setTimeout(roadSetup,350)}
function roadSetup(){ROAD.on=true;const p=roadProg();roadApplyDone(p);const G=roadGeom();const s=Math.min(G.L-30,p.seg*ROAD.SEG),Pt=i=>G.P[Math.max(0,Math.min(G.L,i))];
  const at=(o,off,side)=>{const[x,z]=Pt(s-off),[x2,z2]=Pt(s-off+4),yaw=Math.atan2(-(z2-z),x2-x),c=Math.cos(yaw+Math.PI/2),sn=Math.sin(yaw+Math.PI/2);return[x+c*side,z-sn*side,yaw]};
  if(ACT.dz){const[x,z,y]=at(DZ,14,0);DZ.x=x;DZ.z=z;DZ.yaw=y;dzPose()}if(ACT.gd){const[x,z,y]=at(GD,26,0);GD.x=x;GD.z=z;GD.yaw=y;gdPose()}
  for(const[id,off,sd]of[['pv',36,4],['rl',44,-4]])if(ACT[id]&&VEH[id]){const[x,z,y]=at(VEH[id],off,sd);VEH[id].x=x;VEH[id].z=z;VEH[id].yaw=y;vPose(VEH[id])}
  cam.tx=undefined;setTimeout(roadNext,300)}
UI.maps.unshift(()=>{const p=roadProg(),G=ROAD.G||roadGeom(),tot=G.nS*ROADST.length,done=p.seg*ROADST.length+p.stage,pct=Math.round(done/tot*100);
  const acts=[[done?__L18s('Devam et'):__L18s('Başla'),()=>roadPlay(false),'pri']];if(done)acts.push([__L18s('Baştan'),()=>roadPlay(true)]);
  return{t:__L18s('Yol şantiyesi'),d:__L18s('Tepelerden geçen yeni yolu kesim kesim yap: temizlik, yarma-dolgu, tesviye, asfalt, sıkıştırma.'),iso:'gd',bg:'linear-gradient(160deg,#6b6f75,#2c3036)',badge:pct+'%'+(fvLocked()?' · '+__L18s('dozer + greyder'):''),acts}});
{let m=null;try{m=sessionStorage.getItem('ism_map');sessionStorage.removeItem('ism_map')}catch(e){}}

/* ---- çevre: 320 m'lik sahanın ötesinde kilometrelerce uzanan tepeler ve dağlar (sis dışı, uzak hava rengiyle) ---- */
{const nr=22,na=128,R0=300,R1=1050,pos=[],col=[],idx=[],sky=new THREE.Color(lin('#c9e4f6')),near=new THREE.Color(lin('#5f8f4a')),far=new THREE.Color(lin('#7d93a8')),c=new THREE.Color();
  const n2=(x,z)=>Math.sin(x*0.004+Math.cos(z*0.003)*2)*0.5+Math.sin(x*0.011-z*0.009)*0.3+Math.sin(x*0.023+z*0.019)*0.2;
  for(let r=0;r<=nr;r++){const t=r/nr,R=R0+(R1-R0)*Math.pow(t,1.35);for(let a=0;a<na;a++){const th=a/na*Math.PI*2,x=Math.cos(th)*R,z=Math.sin(th)*R;
    const rise=Math.pow(Math.max(0,(R-330)/700),1.25);let h=-2+rise*(70+60*n2(x,z))+Math.max(0,n2(x*1.7,z*1.7))*rise*55;if(r===0)h=-6;
    pos.push(x,h,z);c.copy(near).lerp(far,Math.min(1,t*1.3)).lerp(sky,Math.min(0.75,t*0.85));const sh=0.9+0.12*Math.max(-1,Math.min(1,(h-20)/80));col.push(c.r*sh,c.g*sh,c.b*sh)}}
  for(let r=0;r<nr;r++)for(let a=0;a<na;a++){const A=r*na+a,B=r*na+(a+1)%na,C=(r+1)*na+a,D=(r+1)*na+(a+1)%na;idx.push(A,C,B,B,C,D)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.setIndex(idx);
  const m=new THREE.MeshBasicMaterial({vertexColors:true,fog:false,side:THREE.DoubleSide});const ring=new THREE.Mesh(g,m);ring.renderOrder=-1;ring.frustumCulled=false;ring.noOutline=true;scene.add(ring);
  setInterval(()=>{const k=NG&&NG.on?0.22:1;if(m.color.r!==k){m.color.setScalar(k)}},1500)}
