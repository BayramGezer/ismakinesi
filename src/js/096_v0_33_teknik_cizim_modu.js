/* ==================== v0.33: Teknik çizim modu ====================
   Sahne bir kez "bilgi" malzemesiyle (normal, doğrusal derinlik, dünya Y, zemin bayrağı) kayan noktalı
   bir hedefe çizilir; tam ekran bir geçiş bundan kenar çizgileri, eş yükselti eğrileri ve 10 m ızgara üretir.
   Temas noktaları (diş kesmesi, kova tabanı baskısı, bıçak itmesi) kırmızı parlar, yanında kuvvet etiketi çıkar. */
const BP={on:false,ok:null,rt:null,mat:null,cm:null,qs:null,qc:null,hid:[],hidT:0,el:null,G:[],t:0};
function bpSupported(){if(BP.ok!==null)return BP.ok;const gl=renderer.getContext();
  BP.ok=!!(renderer.capabilities.isWebGL2?(gl.getExtension('EXT_color_buffer_float')||gl.getExtension('EXT_color_buffer_half_float')):(gl.getExtension('OES_texture_half_float')&&gl.getExtension('EXT_color_buffer_half_float')));
  BP.ftype=renderer.capabilities.isWebGL2&&gl.getExtension('EXT_color_buffer_float')?THREE.FloatType:THREE.HalfFloatType;return BP.ok}
function bpInit(){if(BP.rt)return;const v=new THREE.Vector2();renderer.getDrawingBufferSize(v);
  BP.rt=new THREE.WebGLRenderTarget(v.x,v.y,{type:BP.ftype,format:THREE.RGBAFormat,minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter,depthBuffer:true,stencilBuffer:false});
  BP.mat=new THREE.ShaderMaterial({side:THREE.DoubleSide,uniforms:{bpT:{value:0}},
    vertexShader:`uniform float bpT;varying vec3 vN;varying float vD;varying float vY;
#include <common>
void main(){
#include <beginnormal_vertex>
#include <defaultnormal_vertex>
#include <begin_vertex>
#include <project_vertex>
vN=transformedNormal;vD=-mvPosition.z;vec4 wp=vec4(transformed,1.0);
#ifdef USE_INSTANCING
wp=instanceMatrix*wp;
#endif
vY=(modelMatrix*wp).y;}`,
    fragmentShader:`uniform float bpT;varying vec3 vN;varying float vD;varying float vY;
void main(){vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;gl_FragColor=vec4(n.xy,bpT>0.5?-vD:vD,vY);}`});
  const G=[];for(let i=0;i<4;i++)G.push(new THREE.Vector4(0,0,1,0));
  BP.cm=new THREE.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{tex:{value:BP.rt.texture},px:{value:new THREE.Vector2(1/v.x,1/v.y)},th:{value:1},asp:{value:1},cw:{value:new THREE.Matrix4()},glw:{value:G},tm:{value:0}},
    vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader:`uniform sampler2D tex;uniform vec2 px;uniform float th,asp,tm;uniform mat4 cw;uniform vec4 glw[4];varying vec2 vUv;
vec3 wp(vec2 uv,float d){return (cw*vec4((uv.x*2.-1.)*th*asp*d,(uv.y*2.-1.)*th*d,-d,1.)).xyz;}
float iv(float d){return d<1e-4?0.:1./d;}
void main(){vec4 c=texture2D(tex,vUv);float d=abs(c.b);
 vec3 BG=vec3(.055,.066,.09);vec2 sp=vUv/px;
 // ekran ızgarası (yalnızca boş arka planda, çok silik)
 vec2 gq=abs(fract(sp/48.+.5)-.5)*48.;float sg=step(min(gq.x,gq.y),.5);
 vec3 col=BG+sg*vec3(.025,.03,.04);float ln=0.,lc=0.,lg=0.;
 if(d>1e-4){bool ter=c.b<0.;
  vec4 L=texture2D(tex,vUv-vec2(px.x,0.)),R=texture2D(tex,vUv+vec2(px.x,0.)),D=texture2D(tex,vUv-vec2(0.,px.y)),U=texture2D(tex,vUv+vec2(0.,px.y));
  // normal kırığı
  float en=max(max(length(c.rg-L.rg),length(c.rg-R.rg)),max(length(c.rg-D.rg),length(c.rg-U.rg)));
  // derinlik süreksizliği: düzlemde 1/d ekranda doğrusal → ikinci fark
  float id=iv(d),dx=abs(iv(abs(L.b))+iv(abs(R.b))-2.*id)/id,dy=abs(iv(abs(D.b))+iv(abs(U.b))-2.*id)/id;
  float ed=max(dx,dy);
  // zemin/makine sınırı ve boşluk sınırı her zaman çizgi
  float es=0.;if(abs(L.b)<1e-4||abs(R.b)<1e-4||abs(D.b)<1e-4||abs(U.b)<1e-4)es=1.;
  if((L.b<0.)!=ter||(R.b<0.)!=ter||(D.b<0.)!=ter||(U.b<0.)!=ter)es=1.;
  vec3 p=wp(vUv,d),pr=wp(vUv+vec2(px.x,0.),abs(R.b)),pu=wp(vUv+vec2(0.,px.y),abs(U.b));
  if(ter){col=BG*1.0+vec3(.06,.075,.1)*clamp(c.g*0.9+0.35,0.,1.)+vec3(.03,.035,.045)*clamp(-c.r*0.8,0.,1.);
   ln=max(es,max(smoothstep(.55,.9,en),smoothstep(.06,.16,ed)));
   // eş yükselti: 1 m (her 5 m kalın)
   float h0=floor(c.a*2.),h1=floor(R.a*2.),h2=floor(U.a*2.);if(h0!=h1||h0!=h2)lc=(1.-clamp((d-50.)/150.,0.,.6))*(mod(max(h0,max(h1,h2)),5.)<.5?1.:.6);
   // 10 m ızgara
   vec2 q0=floor(p.xz/5.),q1=floor(pr.xz/5.),q2=floor(pu.xz/5.);if(any(notEqual(q0,q1))||any(notEqual(q0,q2)))lg=1.-clamp((d-25.)/70.,0.,1.);
  }else{col=vec3(.085,.1,.135)+vec3(.02,.025,.03)*clamp(c.g*.5+.5,0.,1.);
   ln=max(es,max(smoothstep(.3,.6,en),smoothstep(.04,.1,ed)));}
  float fd=clamp((d-60.)/220.,0.,1.);
  vec3 LC=ter?vec3(.46,.55,.66):vec3(.9,.93,.97);
  col=mix(col,vec3(.2,.25,.33),lg*.55*(1.-fd));col=mix(col,vec3(.45,.56,.7),lc*.85*(1.-fd*.7));
  col=mix(col,LC,ln*(1.-fd*.7));col=mix(col,BG,fd*.65);
 }
 // temas parlamaları: kırmızı ışıma + yakındaki çizgiler kızarır
 float g=0.;for(int i=0;i<4;i++){vec4 q=glw[i];if(q.w<=0.)continue;vec2 dv=(sp-q.xy)/q.z;g+=q.w*exp(-dot(dv,dv));}
 g=clamp(g,0.,1.5);float fl=.85+.15*sin(tm*31.)*sin(tm*17.);
 col=mix(col,vec3(1.,.27,.16),clamp(ln*g*1.4,0.,1.));col+=vec3(.9,.18,.08)*g*.55*fl;
 vec2 vg=vUv-.5;col*=1.-dot(vg,vg)*.35;
 gl_FragColor=vec4(col,1.);}`});
  BP.qs=new THREE.Scene();BP.qc=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
  const q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),BP.cm);q.frustumCulled=false;BP.qs.add(q);
  // etiket katmanı
  const el=document.createElement('div');el.id='bpL';el.innerHTML='<svg width="100%" height="100%"></svg>';document.body.appendChild(el);BP.el=el;BP.svg=el.firstChild;
  for(let i=0;i<4;i++){const t=document.createElement('div');t.className='bpT';el.appendChild(t);
    const ln=document.createElementNS('http://www.w3.org/2000/svg','polyline');BP.svg.appendChild(ln);
    BP.G.push({x:0,y:0,z:0,k:0,a:0,txt:'',el:t,ln})}
}
function bpSize(){if(!BP.rt)return;const v=new THREE.Vector2();renderer.getDrawingBufferSize(v);BP.rt.setSize(v.x,v.y);BP.cm.uniforms.px.value.set(1/v.x,1/v.y)}
addEventListener('resize',()=>setTimeout(bpSize,0));
function bpSet(on){if(on&&!bpSupported()){toast('Bu cihazda mühendis görünümü desteklenmiyor');return}
  BP.on=!!on;if(on){bpInit();bpSize()}if(BP.el)BP.el.style.display=on?'block':'none';
  document.body.classList.toggle('bp',BP.on);try{localStorage.setItem('ism_bp',on?'1':'0')}catch(e){}
  const b=$('bBP');if(b)b.textContent=on?'📐 Mühendis görünümü: AÇIK (F7)':'📐 Mühendis görünümü (F7)'}
// temas toplama (her karede): [dünya noktası, etiket, şiddet]
const _bpv=new THREE.Vector3(),_bpb=new THREE.Box3();
function bpContacts(){const L=[];const M=MACH;
  if(M==='ex'||M==='ex2'||M==='ex3'){
    if(ex.fdig>4e3&&ex.tool!=='grapple'){const t=ex.tool==='hammer'?HAMPT:TEETH[2];_bpv.copy(t.l).applyMatrix4(bkG.matrixWorld);
      L.push([_bpv.x,_bpv.y,_bpv.z,(ex.tool==='hammer'?'KIRICI DARBESİ ':'KESME KUVVETİ ')+Math.round(ex.fdig/1000)+' kN',Math.min(1,0.35+ex.fdig/120e3)])}
    if(CONT.n>0&&CONT.mode>=0&&CONT.Fs>15e3){const m=CONT.mode,lb=m===2?'MAKİNE KALKIYOR':m===1?'ZEMİN GÖÇÜYOR':'TAHLİYE · SIKIŞMA';
      if(!L.length||Math.hypot(PLOWP.x-L[0][0],PLOWP.y-L[0][1],PLOWP.z-L[0][2])>0.4)L.push([PLOWP.x,PLOWP.y,PLOWP.z,lb+' '+Math.round(CONT.Fs/1000)+' kN',Math.min(1,0.4+CONT.Fs/150e3)]);
      else L[0][3]+=' · '+lb}}
  else if(M==='dz'&&DZ.fpush>8e3){_bpb.setFromObject(bladeG);_bpb.getCenter(_bpv);L.push([_bpv.x,_bpb.min.y+0.05,_bpv.z,'İTME KUVVETİ '+Math.round(DZ.fpush/1000)+' kN',Math.min(1,0.35+DZ.fpush/400e3)])}
  else if(M==='sh'&&SH.fcut>2e4){_bpb.setFromObject(shBk);_bpb.getCenter(_bpv);L.push([_bpv.x,_bpb.min.y+0.1,_bpv.z,'KESME KUVVETİ '+Math.round(SH.fcut/1000)+' kN',Math.min(1,0.35+SH.fcut/SH_FMAX)])}
  return L}
// kabin görünümü: içeriden bakarken aktif makinenin anahat kabukları (ters yüzlü) görüşü kapatmasın
const CABV={g:null,list:[]};
function cabVis(){const g=cam.mode===1&&!WALK.on&&started?(MGRP()[MACH]||null):null;if(g===CABV.g)return;
  for(const o of CABV.list)o.visible=true;CABV.list=[];CABV.g=g;if(g)g.traverse(o=>{if(o.isOutline&&o.visible){o.visible=false;CABV.list.push(o)}})}
function bpRender(dt){cabVis();if(!BP.on||!BP.rt)return false;BP.mat.side=CABV.g?THREE.FrontSide:THREE.DoubleSide;BP.t+=dt||0.016;
  // gizlenecekler: gökyüzü, anahat kabukları, sprite'lar, çizgiler, görünmez saydamlar
  BP.hidT-=dt||0.016;if(BP.hidT<=0){BP.hidT=1;BP.hid=[];scene.traverse(o=>{if(o.isMesh&&o!==sky&&!o.isInstancedMesh){const g=o.geometry;if(!g.boundingSphere)g.computeBoundingSphere();o.userData.bpT=o.material===soilMat||g.boundingSphere.radius>100?1:0}if(o===sky||o.isOutline||o.material===GLASS||(o.material===tuftMat)||o.isSprite||o.isPoints||o.isLine||(o.isMesh&&o.material&&o.material.transparent&&(o.material.opacity<0.05||(o.material.opacity<0.6&&!o.userData.bpT))))BP.hid.push(o)})}
  const vis=BP.hid.map(o=>o.visible);for(const o of BP.hid)o.visible=false;
  const au=renderer.shadowMap.autoUpdate;renderer.shadowMap.autoUpdate=false;
  const cc=renderer.getClearColor(new THREE.Color()),ca=renderer.getClearAlpha();
  const OBR=THREE.Object3D.prototype.onBeforeRender,u=BP.mat.uniforms.bpT;
  THREE.Object3D.prototype.onBeforeRender=function(){const f=this.userData.bpT?1:0;if(f!==u.value){u.value=f;BP.mat.uniformsNeedUpdate=true}};
  scene.overrideMaterial=BP.mat;renderer.setRenderTarget(BP.rt);renderer.setClearColor(0,0);renderer.clear();
  try{renderer.render(scene,camera)}finally{scene.overrideMaterial=null;THREE.Object3D.prototype.onBeforeRender=OBR;renderer.setRenderTarget(null);renderer.setClearColor(cc,ca);renderer.shadowMap.autoUpdate=au;BP.hid.forEach((o,i)=>o.visible=vis[i])}
  // parlamalar + etiketler
  const C=bpContacts(),W=innerWidth,H=innerHeight,v=new THREE.Vector2();renderer.getDrawingBufferSize(v);const sx=v.x/W;
  const U=BP.cm.uniforms;
  for(let i=0;i<4;i++){const g=BP.G[i],c=C[i];
    if(c){g.x=c[0];g.y=c[1];g.z=c[2];g.txt=c[3];g.k+=(c[4]-g.k)*Math.min(1,(dt||0.016)*14);g.a=0.35}else{g.a-=dt||0.016;g.k*=Math.exp(-(dt||0.016)*8)}
    _bpv.set(g.x,g.y,g.z).project(camera);const on=g.k>0.03&&_bpv.z<1&&Math.abs(_bpv.x)<1.2&&Math.abs(_bpv.y)<1.2;
    const X=(_bpv.x*0.5+0.5)*W,Y=(1-(_bpv.y*0.5+0.5))*H;
    U.glw.value[i].set(X*sx,(H-Y)*sx,(26+18*g.k)*sx,on?g.k:0);
    if(on&&g.a>0){const lx=X+(X<W*0.7?70:-70),ly=Y-62,tw=g.el.offsetWidth||120;g.el.textContent=g.txt;g.el.style.display='block';
      const tx=lx>X?lx:lx-tw;g.el.style.transform='translate('+tx.toFixed(0)+'px,'+(ly-18).toFixed(0)+'px)';
      g.ln.setAttribute('points',X.toFixed(0)+','+Y.toFixed(0)+' '+lx.toFixed(0)+','+ly.toFixed(0)+' '+(lx>X?lx+tw:lx-tw).toFixed(0)+','+ly.toFixed(0));g.ln.style.display=''}
    else{g.el.style.display='none';g.ln.style.display='none'}}
  U.th.value=Math.tan(camera.fov*Math.PI/360);U.asp.value=camera.aspect;U.cw.value.copy(camera.matrixWorld);U.tm.value=BP.t;
  renderer.render(BP.qs,BP.qc);return true}
{const st=document.createElement('style');st.textContent=`#bpL{position:fixed;inset:0;pointer-events:none;z-index:5;display:none}#bpL svg{position:absolute;inset:0}
#bpL polyline{fill:none;stroke:#ff5a3c;stroke-width:1.2;opacity:.9}
body.bp .panel{background:rgba(9,12,18,.72)!important;border:1px solid rgba(150,170,200,.28);box-shadow:none!important;font-family:ui-monospace,Menlo,Consolas,monospace}
body.bp .panel .bar{background:rgba(150,170,200,.12)}body.bp .panel .bar i{background:#d9e2ee!important}body.bp .panel .bar i.red{background:#ff5a3c!important}
body.bp canvas:not(#c){filter:grayscale(1) contrast(1.2) brightness(.75)}
.bpT{position:absolute;left:0;top:0;display:none;font:600 11px/1.2 ui-monospace,Menlo,Consolas,monospace;letter-spacing:.12em;color:#ff6a4d;white-space:nowrap;text-shadow:0 0 6px rgba(255,70,40,.6)}`;document.head.appendChild(st)}
addEventListener('load',()=>{let v=null;try{v=localStorage.getItem('ism_bp')}catch(e){}if(v==='1')setTimeout(()=>bpSet(true),50)});

$('bBP').onclick=()=>bpSet(!BP.on);
