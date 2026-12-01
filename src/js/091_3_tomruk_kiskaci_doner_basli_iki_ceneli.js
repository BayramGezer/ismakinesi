/* ---------- 3) Tomruk kıskacı (döner başlı, iki çeneli) ----------
   Kova mafsalı kıskacın açısını verir (← →), çeneler Space (dokunmatik: Kıskaç), döner başlık R / F. Çeneler kapanırken boğazdaki tomruklar
   (en çok 4) ve devrilmiş ağaçlar tutulur — devrilmiş ağaç tutulunca budanıp tomruklanır. Açınca tomruklar altlarındaki zemine,
   başka tomrukların üstüne ya da tomruk dorsesinin yataklarına düşer. Tutulan yük hidroliğe ağırlık olarak biner. */
// kova grubunun çocuğu değil (kova fiziği bkG altındaki nesnelerden etkilenmesin): her adımda kova mafsalının dünya matrisini izler
const grapG=new THREE.Group();scene.add(grapG);grapG.visible=false;grapG.matrixAutoUpdate=false;const grRot=new THREE.Group();grRot.position.set(0.78,0.31,0);grapG.add(grRot);const GRJ=[];
{const DK=DARK,ST=STEEL;
  for(const s of[-1,1])ext([[-0.16,-0.1],[-0.24,0.36],[0.3,0.6],[0.36,0.06]],0.05,ST,grapG,s*0.22,0.01);
  box(0.35,0.42,0.42,YEL,grapG,0.32,0.31,0);cyl(0.2,0.24,DK,grapG,0.62,0.31,0,'x',16);
  box(0.26,0.34,0.62,YEL,grRot,0.12,0,0);cyl(0.06,0.7,ST,grRot,0.18,0,0,'z',10);
  for(const sg of[-1,1]){const j=new THREE.Group();j.position.set(0.2,sg*0.1,0);grRot.add(j);
    const P=[[0,0],[0.32,0.16*sg],[0.75,0.24*sg],[1.05,0.12*sg],[1.16,-0.03*sg],[1.02,0.04*sg],[0.72,0.13*sg],[0.32,0.05*sg],[0.04,-0.07*sg]];
    const Q=sg>0?P:P.slice().reverse();for(const z of[-0.27,0.27])ext(Q,0.07,ST,j,z,0.01);box(0.12,0.1,0.62,ST,j,0.75,0.2*sg,0);
    cyl(0.04,0.42,ST,j,0.35,0.12*sg,0,'x',8).rotation.z=Math.PI/2+sg*0.35;GRJ.push({g:j,s:sg})}
  outline(grapG)}
ex.gj=1;ex.gjT=1;ex.grot=0;const GRB={held:[],mass:0};
const GRTH=new V3(1.02,0,0);const _gw=new V3(),_ga=new V3(),_gl=new V3();
function toolMass(){return ex.tool==='hammer'?1900:ex.tool==='grapple'?950+GRB.mass:780}
function grapToggle(){if(ex.tool!=='grapple')return;ex.gjT=ex.gjT>0.5?0:1}
function logLen(l){return 4.2*l.s}
function logMass(l){return Math.PI*0.18*0.18*logLen(l)*850}
function logSegDist(px,py,pz,l){const L=logLen(l)/2,ax=Math.cos(l.a),az=-Math.sin(l.a),dx=px-l.x,dz=pz-l.z,t=Math.max(-L,Math.min(L,dx*ax+dz*az));return Math.hypot(dx-ax*t,py-l.y,dz-az*t)}
function grapGrab(){_gw.copy(GRTH).applyMatrix4(grRot.matrixWorld);const held=new Set(GRB.held.map(h=>h.l));
  // devrilmiş ağaç: önce tomrukla
  tgNear(_gw.x,_gw.z,i=>{if(TRE.st[i]!==2)return;const s=TRE.s[i],L=TH0*s,dx=_gw.x-TRE.x[i],dz=_gw.z-TRE.z[i],t=Math.max(0,Math.min(L,dx*TRE.dx[i]+dz*TRE.dz[i])),ex_=dx-TRE.dx[i]*t,ez=dz-TRE.dz[i]*t;
    if(Math.hypot(ex_,ez)<0.7&&_gw.y<TRE.y[i]+1.6&&_gw.y>TRE.y[i]-0.6){treeLogs(i);toast('Ağaç budanıp tomruklandı')}});
  const cand=[];for(const l of TRE.logs){if(held.has(l))continue;const d=logSegDist(_gw.x,_gw.y,_gw.z,l);if(d<0.62)cand.push([d,l])}
  cand.sort((a,b)=>a[0]-b[0]);const OFF=[[0,0],[-0.3,0.19],[-0.3,-0.19],[-0.58,0]];
  for(const[,l]of cand){if(GRB.held.length>=4)break;const o=OFF[GRB.held.length];
    _ga.set(Math.cos(l.a),0,-Math.sin(l.a));_gl.copy(_ga).transformDirection(_m4.copy(grRot.matrixWorld).invert());
    // tomruk ekseni çenelerin kapandığı düzleme dik (yerel z) ya da ona en yakın yönde tutulur
    const sgn=_gl.z>=0?1:-1;GRB.held.push({l,lc:new V3(GRTH.x+o[0],o[1],0),la:new V3(0,0,sgn)});delete l.tr}
  if(cand.length){SND.thud();grapMass();toast(GRB.held.length+' tomruk tutuldu')}}
const _m4=new THREE.Matrix4();
function grapMass(){GRB.mass=GRB.held.reduce((a,h)=>a+logMass(h.l),0)}
function grapRelease(){if(!GRB.held.length)return;const rel=GRB.held.map(h=>h.l);GRB.held.length=0;grapMass();
  rel.sort((a,b)=>a.y-b.y);const sk=new Set(rel);for(const l of rel){sk.delete(l);l.y=logRest(l,sk);lgTake(l)}logDraw();SND.thud()}
function grapFollow(){grapG.matrix.copy(bkG.matrixWorld);grapG.matrixWorldNeedsUpdate=true;grapG.updateMatrixWorld(true)}
function grapStep(dt,u){if(ex.tool!=='grapple'){return}grapFollow();
  const r=(keys.KeyR?1:0)-(keys.KeyF?1:0)+(TCH.grL?1:0)-(TCH.grR?1:0);ex.grot+=r*1.1*dt;
  const g0=ex.gj;ex.gj+=Math.max(-1.6*dt,Math.min(1.6*dt,ex.gjT-ex.gj));
  if(g0>=0.35&&ex.gj<0.35)grapGrab();if(g0<=0.5&&ex.gj>0.5)grapRelease();
  grRot.rotation.x=ex.grot;for(const j of GRJ)j.g.rotation.z=j.s*(-0.15+ex.gj*0.85);
  grapFollow();if(GRB.held.length){for(const h of GRB.held){_gw.copy(h.lc).applyMatrix4(grRot.matrixWorld);_ga.copy(h.la).transformDirection(grRot.matrixWorld);
      h.l.x=_gw.x;h.l.y=_gw.y;h.l.z=_gw.z;h.l.a=Math.atan2(-_ga.z,_ga.x)}logDraw()}}
// bırakılan tomruğun duracağı kot: zemin, tomruk dorsesi yatakları, alttaki tomruklar
function logRest(l,skip){const L=logLen(l)/2,ax=Math.cos(l.a),az=-Math.sin(l.a);let y=-1e9;
  for(const f of[-0.85,0,0.85]){const x=l.x+ax*L*f,z=l.z+az*L*f;y=Math.max(y,T.sample(x,z)+0.18);const d=lgDeck(x,z);if(d>-1e8)y=Math.max(y,d+0.2)}
  for(let it=0;it<3;it++){let up=false;for(const o of TRE.logs){if(o===l||(skip&&skip.has(o))||GRB.held.some(h=>h.l===o))continue;if(o.y>y+0.1||o.y<y-0.6)continue;
      const dx=l.x-o.x,dz=l.z-o.z,oax=Math.cos(o.a),oaz=-Math.sin(o.a),al=dx*oax+dz*oaz,pp=Math.abs(-dx*oaz+dz*oax),par=Math.abs(ax*oax+az*oaz);
      const reach=par>0.7?(logLen(o)/2+L*0.6):logLen(o)/2+0.25,wid=par>0.7?0.34:L*0.9;
      if(Math.abs(al)<reach&&pp<wid&&o.y+0.34>y){y=o.y+0.34;up=true}}if(!up)break}
  return y}

