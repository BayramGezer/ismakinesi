/* ---------- v0.49 Traktör (~110 hp, 4x4, ~5.6 t) + 3 gövdeli kulaklı pulluk ----------
   Pulluk 3 nokta askısıyla kalkar/iner (R/F, ↑/↓, sağ çubuk). İnince her gövde ~40 cm genişlikte,
   ayarlanan derinlikte (en çok 28 cm) toprağı keser, gevşetir ve sağa devirir: solda açık çizi, sağda sırt kalır.
   Çeki kuvveti = özgül direnç (sıkı toprak ~70 kPa, sürülmüş ~25 kPa) × kesit × hız etkisi; kayaya değerse makine durur. */
const TKD={HX:-1.95,dmax:0.28,lift:0.35,B:[[-0.35,-0.4],[-1.2,0],[-2.05,0.4]],bw:0.4};
let PLT=null,PLOWK=null;// her hücrenin en son sürüldüğü an (s): aynı geçişte tekrar sayılmasın
function tkModel(g,W){
  const KH=-1.95,KB=[[-0.35,-0.4],[-1.2,0],[-2.05,0.4]];// 038'de çağrılır: TKD henüz yok
  const BODY=M('#2f6e74'),BD=M('#24575c'),CR=M('#e8e2cf'),BK=M('#26282d'),PLC=M('#b8402f'),MB=M('#a9b1ba'),CP=M('#26282d');
  const wheel=(x,z,r,w,lugs,front)=>{const wg=new THREE.Group();wg.position.set(x,r,z);g.add(wg);const sp=new THREE.Group();wg.add(sp);
    cyl(r*0.93,w,RUBBER,sp,0,0,0,'z',24);
    // çapraz (V) tırnaklar
    for(let i=0;i<lugs;i++){const a=i/lugs*6.283;for(const h of[-1,1]){const l=box(0.13,r*0.12,w*0.5,RUBBER,sp,Math.cos(a)*r*0.95,Math.sin(a)*r*0.95,h*w*0.25);l.rotation.z=a;l.rotation.x=h*0.5;l.noOutline=true}}
    cyl(r*0.62,w+0.02,CR,sp,0,0,0,'z',16);cyl(r*0.2,w+0.06,BK,sp,0,0,0,'z',10);
    for(let i=0;i<8;i++){const a=i/8*6.283;const b=cyl(0.03,w+0.08,STEEL,sp,Math.cos(a)*r*0.3,Math.sin(a)*r*0.3,0,'z',6);b.noOutline=true}
    W.push({g:wg,s:sp,front,r});return wg};
  // dingiller: arka Ø1.7 m, ön Ø1.2 m (ön çeker)
  for(const s of[-1,1]){wheel(-1.25,s*0.86,0.85,0.5,20,false);wheel(1.35,s*0.84,0.6,0.36,16,true)}
  // şasi, motor bloğu, ön dingil köprüsü, arka diferansiyel
  box(3.3,0.38,0.62,BK,g,0.55,0.78,0);box(0.28,0.24,1.4,BK,g,1.35,0.6,0);cyl(0.13,0.4,BK,g,1.35,0.6,0,'x',10);
  cyl(0.17,1.25,BK,g,-1.25,0.85,0,'z',12);box(0.75,0.75,0.75,BK,g,-1.25,0.95,0);
  // motor kaputu: öne doğru hafif alçalan, ızgara, farlar
  {const hp=[[-0.05,1.05],[2.1,1.05],[2.15,1.65],[1.9,1.78],[-0.05,1.86]];ext(hp,0.92,BODY,g,0,0.05);
   box(2.1,0.05,0.96,CR,g,1.02,1.4,0).noOutline=true;
   for(const s of[-1,1])for(let i=0;i<6;i++)box(0.06,0.32,0.02,BK,g,1.15+i*0.13,1.45,s*0.475).noOutline=true;
   box(0.05,0.55,0.8,BK,g,2.17,1.36,0);for(let i=0;i<6;i++)box(0.06,0.03,0.74,STEEL,g,2.19,1.15+i*0.08,0).noOutline=true;
   for(const s of[-1,1]){const l=box(0.05,0.1,0.22,GLAMP,g,2.2,1.6,s*0.3);l.noOutline=true}}
  // ön ağırlık seti
  box(0.2,0.3,0.7,BK,g,2.3,0.95,0);{const WG=M('#3a3d44');for(let i=0;i<7;i++)box(0.42,0.4,0.11,WG,g,2.6,0.98,-0.39+i*0.13);box(0.1,0.12,0.5,BK,g,2.62,1.25,0)}
  // egzoz (sağ ön dikme yanında), hava ön temizleyici (sol)
  cyl(0.055,1.35,BK,g,-0.02,2.25,0.55,null,8);cyl(0.1,0.5,STEEL,g,-0.02,1.9,0.55,null,10);
  cyl(0.07,0.75,BK,g,-0.02,2.15,-0.55,null,8);cyl(0.11,0.18,BK,g,-0.02,2.58,-0.55,null,10);
  // yakıt deposu, basamaklar
  rbox(0.85,0.45,0.32,0.08,BODY,g,-0.35,1.0,-0.62);for(const y of[0.55,0.85])box(0.38,0.04,0.28,STEEL,g,-0.6,y,-0.86);
  // arka çamurluklar (lastik üstünde kavis)
  for(const s of[-1,1]){const pts=[];for(let i=0;i<=12;i++){const a=0.18+i/12*(Math.PI-0.36);pts.push([-1.25+Math.cos(a)*0.98,0.85+Math.sin(a)*0.98])}
    for(let i=12;i>=0;i--){const a=0.18+i/12*(Math.PI-0.36);pts.push([-1.25+Math.cos(a)*0.92,0.85+Math.sin(a)*0.92])}
    ext(pts,0.58,BODY,g,s*0.86,0.02);box(0.55,0.05,0.42,BD,g,-1.25,1.66,s*0.6)}
  // kabin: arka dingil üstünde, 4 dikme, geniş camlar, beyaz tavan
  {const x0=-1.75,x1=-0.1,cx=(x0+x1)/2,yb=1.62,yt=2.92,zh=0.68;
   box(x1-x0,0.12,2*zh,BK,g,cx,yb,0);
   for(const[x,z]of[[x0,-zh],[x0,zh],[x1,-zh],[x1,zh]])box(0.07,yt-yb,0.07,CP,g,x,(yb+yt)/2,z).noOutline=true;
   rbox(x1-x0+0.2,0.14,2*zh+0.2,0.06,CR,g,cx,yt+0.05,0).noOutline=true;
   box(0.02,yt-yb-0.12,2*zh-0.08,GLASS,g,x1,(yb+yt)/2,0);box(0.02,yt-yb-0.12,2*zh-0.08,GLASS,g,x0,(yb+yt)/2+0.05,0);
   for(const s of[-1,1])box(x1-x0-0.08,yt-yb-0.12,0.02,GLASS,g,cx,(yb+yt)/2,s*zh);
   // koltuk, direksiyon, konsol
   box(0.45,0.12,0.45,BK,g,-1.15,1.95,0);box(0.1,0.55,0.45,BK,g,-1.38,2.2,0);
   {const sw=cyl(0.19,0.035,BK,g,-0.55,2.25,0,null,16);sw.rotation.z=0.75;cyl(0.03,0.55,BK,g,-0.42,2.0,0,null,6).rotation.z=0.75}
   box(0.4,0.3,0.15,BK,g,-0.95,1.85,0.5);box(0.25,0.06,0.1,M('#c9ccd2'),g,-0.95,2.02,0.5);
   // aynalar, döner ışık, tavan farları
   for(const s of[-1,1]){box(0.04,0.04,0.38,BK,g,-0.15,2.55,s*0.88);box(0.04,0.28,0.18,BK,g,-0.15,2.45,s*1.05)}
   {const b=box(0.14,0.14,0.14,M('#ff8a1a',0,0,{emissive:lin('#ff6a00'),emissiveIntensity:0.6}),g,-1.55,3.06,-0.5);b.noOutline=true}
   for(const s of[-1,1]){const l=box(0.05,0.08,0.16,GLAMP,g,-0.05,2.88,s*0.45);l.noOutline=true}}
  // arka: 3 nokta askısı kulesi, kaldırma kolları mili, kuyruk mili
  box(0.18,0.55,0.5,BK,g,-1.68,1.15,0);cyl(0.06,1.0,STEEL,g,-1.6,1.48,0,'z',8);cyl(0.05,0.2,STEEL,g,-1.78,0.85,0,'x',8);
  // pulluk grubu: köken = uç (demir) düzlemi, askı pimleri x=0'da
  const pg=new THREE.Group();pg.position.set(KH,0.5,0);g.add(pg);tkPlough(pg,KB,PLC,CR);
  // askı kolları (her karede iki uç arasında yeniden yerleşir)
  const link=(r,mat)=>{const m=cyl(r,1,mat,g,0,0,0,null,8);m.userData.link=true;return m};
  g.userData.tk={pg,low:[link(0.05,BK),link(0.05,BK)],top:link(0.045,M('#d8b23a')),lift:[link(0.035,STEEL),link(0.035,STEEL)]}}
// pulluk modeli: A çatılı askı kulesi, kutu kiriş, kavisli ayaklar, burulmuş kulaklar, üçgen demirler, yan tabanlar, diskli kesiciler, derinlik tekerleği
function tkPlough(pg,KB,PLC,CR){const MB=M('#b9c1c9'),SH=M('#6f767e'),BK=M('#2a2c31');MB.side=THREE.DoubleSide;
  // askı kulesi: alt pimler (y 0.55, z ±0.45), üst kol pimi (y 1.15)
  for(const s of[-1,1]){const b=box(0.08,0.72,0.06,PLC,pg,-0.07,0.85,s*0.24);b.rotation.x=s*0.62;box(0.12,0.12,0.08,PLC,pg,0,0.55,s*0.45);cyl(0.035,0.14,STEEL,pg,0,0.55,s*0.5,'z',8)}
  box(0.14,0.12,0.12,PLC,pg,-0.12,1.15,0);cyl(0.035,0.16,STEEL,pg,-0.03,1.15,0,'z',8);cyl(0.045,0.95,PLC,pg,0,0.55,0,'z',10);
  for(const s of[-1,1]){const st=box(0.07,0.07,0.75,PLC,pg,-0.35,0.78,s*0.22-0.25);st.rotation.y=s*0.55}
  // ana kiriş: kare kutu profil, çapraz
  const A=[-0.12,-0.48],B=[-2.4,0.58],L=Math.hypot(B[0]-A[0],B[1]-A[1]),ang=Math.atan2(-(B[1]-A[1]),B[0]-A[0]);
  {const bm=box(L,0.16,0.16,PLC,pg,(A[0]+B[0])/2,0.82,(A[1]+B[1])/2);bm.rotation.y=ang;const cap=box(0.02,0.16,0.16,BK,pg,B[0]-0.01,0.82,B[1]);cap.rotation.y=ang}
  const beamZ=x=>A[1]+(x-A[0])*(B[1]-A[1])/(B[0]-A[0]);
  // kulak yüzeyi: alt kenar demirin arkasında, yükseldikçe ve geriye gittikçe sağa (çiziye) burulur
  const mold=(px,pz)=>{const nu=8,nv=5,P=[],I=[];for(let i=0;i<=nu;i++){const u=i/nu;for(let j=0;j<=nv;j++){const v=j/nv,zb=pz-0.19+0.38*Math.min(1,u*1.6);
      P.push(px+0.1-u*0.95+v*0.1*(1-u),0.015+v*(0.36+0.1*u),zb+v*(0.04+0.55*u*u)+0.05*Math.sin(v*3.14)*(1-u))}}
    for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=i*(nv+1)+j,b=a+nv+1;I.push(a,b,a+1,b,b+1,a+1)}
    const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(P,3));G.setIndex(I);G.computeVertexNormals();return mesh(G,MB,pg,0,0,0)};
  for(const[px,pz]of KB){
    mold(px,pz);
    // demir (uç): sivri burunlu üçgen plaka, kesme kenarı çapraz
    {const sh=new THREE.Shape();sh.moveTo(0.32,0.19);sh.lineTo(-0.12,0.19);sh.lineTo(-0.02,-0.2);sh.lineTo(0.1,-0.18);sh.lineTo(0.32,0.19);
     const G=new THREE.ExtrudeGeometry(sh,{depth:0.025,bevelEnabled:false});const m=mesh(G,SH,pg,px+0.02,0.0,pz);m.rotation.x=-Math.PI/2}
    box(0.7,0.13,0.02,STEEL,pg,px-0.25,0.075,pz-0.2);// yan taban (landside)
    // ayak (kavisli): kirişten demir arkasına
    {const bz=beamZ(px+0.05),pts=[[0.04,0.74],[0.16,0.74],[0.2,0.5],[0.12,0.16],[0.02,0.05],[-0.1,0.05],[0.0,0.2],[0.06,0.5],[0.0,0.74]];
     const sh=new THREE.Shape();pts.forEach((p,i)=>i?sh.lineTo(p[0],p[1]):sh.moveTo(p[0],p[1]));const G=new THREE.ExtrudeGeometry(sh,{depth:0.05,bevelEnabled:false});G.translate(0,0,-0.025);
     const m=mesh(G,PLC,pg,px-0.05,0,(bz+pz-0.15)/2);box(0.2,0.08,Math.abs(bz-(pz-0.15))+0.06,PLC,pg,px+0.05,0.76,(bz+pz-0.15)/2)}
    // diskli kesici: kirişten çatallı kolla
    {const cz=pz-0.2,cx=px+0.5;cyl(0.22,0.015,SH,pg,cx,0.25,cz,'z',20);cyl(0.05,0.07,BK,pg,cx,0.25,cz,'z',8);
     const bz=beamZ(cx+0.1);box(0.05,0.6,0.05,PLC,pg,cx+0.06,0.55,cz);box(0.08,0.08,Math.abs(bz-cz)+0.05,PLC,pg,cx+0.06,0.82,(bz+cz)/2)}}
  // derinlik tekerleği: kiriş arkasından kollu, tam derinlikte zemine basar
  {const wx=-2.2,wz=-0.62,wy=0.52;cyl(0.24,0.14,RUBBER,pg,wx,wy,wz,'z',16);cyl(0.14,0.16,CR,pg,wx,wy,wz,'z',10);
   const bz=beamZ(-2.0);box(0.06,0.34,0.06,PLC,pg,wx+0.12,wy+0.2,wz+0.1);box(0.3,0.06,0.06,PLC,pg,wx+0.15,0.82,wz+0.1);box(0.06,0.06,Math.abs(bz-wz)+0.05,PLC,pg,-2.0,0.82,(bz+wz+0.1)/2);
   {const sc=cyl(0.02,0.3,STEEL,pg,wx+0.05,0.72,wz+0.1,null,6);sc.rotation.z=0.3}}}
const _tkV=new THREE.Vector3(),_tkU=new THREE.Vector3(0,1,0);
function tkLink(m,a,b){_tkV.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]);const L=_tkV.length()||1e-3;m.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);m.scale.set(1,L,1);m.quaternion.setFromUnitVectors(_tkU,_tkV.multiplyScalar(1/L))}
// pulluğun yer seviyesine göre konumu: pl<lift kalkık (uç zeminden 0.5 m'ye kadar yukarıda), üstü derinlik
function tkClr(v){const p=v.pl||0;return p<TKD.lift?0.5*(1-p/TKD.lift):-TKD.dmax*(p-TKD.lift)/(1-TKD.lift)}
function tkW(v,a,b){const c=Math.cos(v.yaw),s=Math.sin(v.yaw);return[v.x+c*a+s*b,v.z-s*a+c*b]}
function tkPose(v){const U=v.g.userData.tk;if(!U)return;
  // zeminin traktör yerel koordinatındaki yüksekliği (pulluk ortası): eğim ve gövde yüksekliği hesaba katılır
  const[mx,mz]=tkW(v,TKD.HX-1.2,0);_tkV.set(mx,T.sample(mx,mz),mz);v.g.worldToLocal(_tkV);
  const y=Math.max(-0.6,Math.min(1.4,_tkV.y+tkClr(v)));U.pg.position.y=y;
  for(const i of[0,1]){const s=i?1:-1;tkLink(U.low[i],[-1.62,0.62,s*0.42],[TKD.HX,y+0.55,s*0.45]);tkLink(U.lift[i],[-1.62,1.48,s*0.42],[-1.85,y+0.62,s*0.42])}
  tkLink(U.top,[-1.7,1.35,0],[TKD.HX,y+1.15,0])}
// sürülmüş toprak rengi: koyu kahve, çizi yönünde açık/koyu şeritler (tarla rengiyle uyumlu)
{const _tc=tColor,A=C3('#76512f'),B=C3('#4a311d');tColor=function(hf,k,o,q){_tc(hf,k,o,q);
  if(hf===T&&PLOWK&&PLOWK[k]&&hf.c[k]<0.5&&hf.h[k]-hf.b[k]>0.12&&hf.m[k]<1.3){const t=(PLOWK[k]-1)/200,r=0.9+0.2*NZ[k];o[q]=(B[0]+(A[0]-B[0])*t)*r;o[q+1]=(B[1]+(A[1]-B[1])*t)*r;o[q+2]=(B[2]+(A[2]-B[2])*t)*r}}}
{const _vp=vPose;vPose=function(v){_vp(v);if(v.id==='tk'){tkPose(v);v.g.updateMatrixWorld(true)}}}
// toprak işleme + çeki kuvveti
VTOOL.tk=(v,u,dt)=>{if(v.eng===2)v.pl=Math.max(0,Math.min(1,(v.pl||0)-u.ax*dt*0.65));
  const d=Math.max(0,-tkClr(v));v.pdep=d;let F=0;
  if(d>0.01){F+=800*9.81*0.3;// pulluk ağırlığının sürtünmesi
    if(!PLT){PLT=new Float32Array(T.h.length);PLOWK=new Uint8Array(T.h.length)}
    const now=performance.now()/1000,vv=v.v;let intactW=0,looseW=0,rock=0,nNew=0;
    for(let bi=0;bi<TKD.B.length;bi++){const[px,pz]=TKD.B[bi];
      for(let q=0;q<4;q++){const zl=pz-0.15+q*0.1,[x,z]=tkW(v,TKD.HX+px+0.12,zl),k=T.near(x,z);if(k<0)continue;
        const room=T.h[k]-T.b[k];if(room<d)rock+=0.25;
        if(T.c[k]>0.5||now-PLT[k]<3)intactW+=0.1;else looseW+=0.1;// bu geçişte yeni sürülen hücre: önündeki gövde gevşetmiş olsa da kendi dilimi sıkı
        if(vv<=0.05||now-PLT[k]<4)continue;PLT[k]=now;nNew++;
        const dd=Math.min(d,Math.max(0,room-0.01));if(dd<0.02)continue;const mf=T.matF(k);
        if(AS[k]||T.cc[k]>0)continue;
        if(T.c[k]>0.5){T.m[k]=mf;T.c[k]=0;LI[k]=T.h[k]-dd;LD[k]=1;T.h[k]+=dd*(swOf(mf)-1)}
        // çizi deseni: hücrenin pulluğa göre yanal konumu → sırt/oluk (her gövde ~40 cm'lik bir dilim devirir)
        {const ci=k%N,cj=(k/N)|0,cx=-HALF+ci*DX-v.x,cz=-HALF+cj*DX-v.z,lat=cx*Math.sin(v.yaw)+cz*Math.cos(v.yaw),ph=Math.cos(lat/TKD.bw*6.283);
         T.h[k]+=(0.07*ph+(Math.random()-0.5)*0.04)*dd/TKD.dmax;PLOWK[k]=1+Math.round((ph*0.5+0.5)*200)}
        T.cp[k]=0;
        // devirme: sol uçtaki şeritten toprak alınır (açık çizi), sağ dışa yığılır (sırt)
        if(bi===0&&q<2){const dv=Math.min(dd*0.55,Math.max(0,T.h[k]-T.b[k]-0.02));if(dv>0){T.h[k]-=dv;const[rx,rz]=tkW(v,TKD.HX+px+0.12-0.6,TKD.B[2][1]+0.42);T.deposit(rx,rz,dv*DX*DX,mf);for(const[ox,oz]of[[0,0],[DX,0],[0,DX],[DX,DX]]){const kk=T.near(rx-DX/2+ox,rz-DX/2+oz);if(kk>=0&&!PLOWK[kk]){PLOWK[kk]=170;T.cp[kk]=0}}}}
        T.touch(k)}}
    if(nNew){v.plA=(v.plA||0)+nNew*DX*DX*0.8;if(Math.random()<0.15*nNew){const[x,z]=tkW(v,TKD.HX-2.2,0.6);dust(x,T.sample(x,z)+0.3,z,1)}}
    // özgül direnç: sıkı ~75 kPa, sürülmüş ~28 kPa; hızla artar (toprak savrulması)
    const A=d,sp=Math.max(0,vv);F+=(intactW*75e3+looseW*28e3)*A*(0.3+0.7*Math.min(1,sp/0.6)+0.08*sp*sp);// duran pullukta toprak direnci yok denecek kadar az
    if(rock>0.1){F+=90e3*Math.min(1,rock);if(sp>0.4&&Math.random()<0.2)shk('tk',-0.08,(Math.random()-.5)*0.04,0.02)}
    if(vv<-0.05)F+=40e3}
  v.fres=F};
// arayüz: panel, dokunmatik etiket, yardım, kısayol
{const _vl=vehLab;vehLab=function(v){if(v.id!=='tk')return _vl(v);const d=v.pdep||0;
  return[__L18s('Pulluk'),(v.pl||0)<TKD.lift?__L18s('kalkık'):(d*100).toFixed(0)+' cm · '+__L18s('sürülen')+' '+Math.round(v.plA||0)+' m²',d/TKD.dmax,
    __L18s('F/↓ pulluğu indir, R/↑ kaldır · indirip ileri sür · geri giderken kaldır · zemin:')+' '+surf(v.x,v.z).n]}}
{const _vt=vehTouch;vehTouch=function(t,L,Rl){_vt(t,L,Rl);if(MACH==='tk')Rl.textContent=__L18s('Pulluk ↓ indir · ↑ kaldır')}}
{const _vh=vehHelp;vehHelp=function(m){return m==='tk'?__L18s('Traktör: F/↓ pulluğu indir, ileri sür; toprak sürülür ve devrilir. R/↑ ile kaldır. Geri giderken ve dönüşte pulluğu kaldır.'):_vh(m)}}

// iş: tarla sürme
JOBK.plow={m:['tk'],t:'Tarla sürme',d:'İşaretli tarlayı pullukla baştan sona sür.',make(r,R){const ha=7+R()*3+r*0.8,hb=4+R()*2+r*0.4;return{ha,hb,depth:0.4,plow:true,frac:0.85,xp:40+ha*hb*0.8,cash:300+ha*hb*10,par:80+ha*hb*3.2,sub:Math.round(ha*hb*4)+' m²'}}};
STEPK.plow=st=>{const Z=st.Z;let ok=0;if(PLT)for(let q=0;q<Z.cells.length;q++)if(PLT[Z.cells[q]]>=st.t0)ok++;const fr=ok/Math.max(1,Z.cells.length);
  return{p:Math.min(1,fr/st.frac),done:fr>=st.frac,info:__L18s('Sürülen')+' '+Math.round(fr*100)+'%'}};
{const _ja=jobAccept;jobAccept=function(o){if(!o.p||!o.p.plow)return _ja(o);const m=o.mach;if(MACH!==m)setMach(m);if(MACH!==m){toast(__L18s('Bu makine sahada değil'));return}
  const M0=MOBJ()[m],p=o.p,Z=siteFind(M0.x,M0.z,M0.yaw,p.ha,p.hb,p.depth,16,48,false);if(!Z){toast(__L18s('Yakında uygun yer bulunamadı; makineyi açık bir alana sür ve tekrar dene.'));return}
  const steps=[{k:'goto',x:Z.cx,z:Z.cz,r:Math.max(p.ha,p.hb)+3,mach:[m],txt:__L18s('Tarlaya git'),hint:__L18s('Sarı ışık sütununu izle; mini haritada da görünür.')},
    {k:'plow',Z,frac:p.frac,prep:st=>{st.t0=performance.now()/1000},txt:o.title+' · '+o.sub,hint:__L18s('Pulluğu indir (F/↓), tarlanın bir ucundan öbür ucuna düz sür; uçta kaldır, dön, yanına bindirerek geri gel.'),hm:__L18s('Sağ çubuğu aşağı it: pulluk iner. Tarlayı uçtan uca düz sür; uçta yukarı it, dön, yanına bindirerek geri gel.')}];
  jobBegin({title:o.title,steps,xp:o.xp,cash:o.cash,par:o.par,daily:o.daily,mach:m})}}
// eğitim dersi: traktör ve pulluk
TUTL.push({id:'tk',m:'tk',t:'Traktör ve pulluk',d:'Pulluğu indirme, düz sürme, uçta kaldırma.',steps:()=>[
  Object.assign({k:'cond',fn:()=>VEH.tk.eng===2,txt:__L18s('Motoru çalıştır')},H_ENG),
  {k:'cond',fn:()=>(VEH.tk.pl||0)>0.75,txt:__L18s('Pulluğu indir'),hint:__L18s('F ya da ↓ basılı tut: pulluk iner. Göstergede derinlik görünür.'),hm:__L18s('Sağ çubuğu aşağı çek: pulluk iner.'),hl:'stR',dir:[0,1]},
  {k:'plow',prep(st){st.Z=tutAhead(9,6,0.6,0.4);st.t0=performance.now()/1000},frac:0.75,txt:__L18s('Çerçeveyi baştan sona sür'),hint:__L18s('W ile düz ve sabit sür. Motor zorlanırsa pulluğu biraz kaldır (R).'),hm:__L18s('Sol çubukla düz ve sabit sür. Motor zorlanırsa sağ çubuğu biraz yukarı it.'),hl:'stL',dir:[0,-1]},
  {k:'cond',fn:()=>(VEH.tk.pl||0)<0.2,txt:__L18s('Uçta pulluğu kaldır'),hint:__L18s('R ya da ↑: pulluk kalkar. Dönüşte ve geri giderken pulluk hep yukarıda olmalı.'),hm:__L18s('Sağ çubuğu yukarı it: pulluk kalkar. Dönüşte ve geri giderken pulluk yukarıda olmalı.'),hl:'stR',dir:[0,-1]}]});
