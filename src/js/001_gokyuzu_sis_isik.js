/* ---------- Gökyüzü, sis, ışık ---------- */
const scene=new THREE.Scene();
scene.fog=new THREE.Fog(lin('#c9e4f6'),70,300);
const SUN=new V3(0.55,0.62,0.42).normalize();
const skyMat=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,
  uniforms:{sun:{value:SUN},night:{value:0},cloud:{value:0}},
  vertexShader:'varying vec3 vd;void main(){vd=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec3 vd;uniform vec3 sun;uniform float night;uniform float cloud;
  void main(){float h=vd.y;vec3 hor=vec3(.80,.90,.97),zen=vec3(.25,.55,.92),gnd=vec3(.45,.62,.38);
  vec3 c=h>0.?mix(hor,zen,pow(clamp(h,0.,1.),.55)):mix(hor,gnd,clamp(-h*4.,0.,1.));
  float d=max(dot(vd,sun),0.);c+=vec3(1.,.95,.8)*(pow(d,900.)*4.+pow(d,12.)*.15);
  c=mix(c,vec3(.55,.59,.64)*(0.8+0.2*clamp(h*2.,0.,1.)),cloud*0.88);
  if(night>0.){vec3 nc=h>0.?mix(vec3(.035,.06,.12),vec3(.004,.008,.025),pow(clamp(h,0.,1.),.5)):vec3(.012,.016,.022);float st=0.;if(h>0.02){vec3 q=floor(vd*210.);float r=fract(sin(dot(q,vec3(12.9898,78.233,37.719)))*43758.5453);st=step(.9965,r)*(0.5+0.5*fract(r*91.7))*smoothstep(0.02,0.25,h);}
  float md=max(dot(vd,normalize(vec3(-.45,.5,-.55))),0.);vec3 mo=vec3(.85,.9,1.)*(step(.99975,md)*1.6+pow(md,60.)*.12);c=mix(c,nc+vec3(st)+mo,night);}
  gl_FragColor=vec4(c,1.);}`});
const sky=new THREE.Mesh(new THREE.SphereGeometry(400,32,16),skyMat);scene.add(sky);
// ortam yansıması: gökyüzünden PMREM
try{const cv=document.createElement('canvas');cv.width=256;cv.height=128;const x=cv.getContext('2d');const g=x.createLinearGradient(0,0,0,128);
  g.addColorStop(0,'#3f8be8');g.addColorStop(0.45,'#bfe0f7');g.addColorStop(0.5,'#d6ecf8');g.addColorStop(0.56,'#6aa84a');g.addColorStop(1,'#35562a');x.fillStyle=g;x.fillRect(0,0,256,128);
  const sx=256*0.6,sy=128*0.29,rg=x.createRadialGradient(sx,sy,1,sx,sy,26);rg.addColorStop(0,'rgba(255,245,220,1)');rg.addColorStop(1,'rgba(255,245,220,0)');x.fillStyle=rg;x.fillRect(0,0,256,128);
  const et=new THREE.CanvasTexture(cv);et.mapping=THREE.EquirectangularReflectionMapping;et.encoding=THREE.sRGBEncoding;
  const pm=new THREE.PMREMGenerator(renderer);scene.environment=pm.fromEquirectangular(et).texture;pm.dispose();et.dispose()}catch(e){}
const camera=new THREE.PerspectiveCamera(52,1,0.1,1100);
scene.add(new THREE.HemisphereLight(lin('#dcefff'),lin('#5d7d3c'),0.75));
const sunL=new THREE.DirectionalLight(lin('#fff4e0'),1.75);sunL.castShadow=true;sunL.shadow.mapSize.set(MOBILE?1024:2048,MOBILE?1024:2048);
Object.assign(sunL.shadow.camera,{left:-24,right:24,top:24,bottom:-24,near:1,far:120});sunL.shadow.bias=-0.0004;sunL.shadow.normalBias=0.03;
scene.add(sunL,sunL.target);
const GRAD=new THREE.DataTexture(new Uint8Array([70,150,215,255]),4,1,THREE.LuminanceFormat);GRAD.minFilter=GRAD.magFilter=THREE.NearestFilter;GRAD.generateMipmaps=false;GRAD.needsUpdate=true;
const TOON=(hex,x={})=>new THREE.MeshToonMaterial(Object.assign({color:lin(hex),gradientMap:GRAD},x));
// kontur: arka yüzü normal boyunca şişirilmiş siyah kabuk
const OUTM=new THREE.MeshBasicMaterial({color:lin('#18181c'),side:THREE.BackSide});
OUTM.onBeforeCompile=sh=>{sh.vertexShader=sh.vertexShader.replace('#include <begin_vertex>','vec3 transformed=position+normal*0.028;')};
const OUTT=new THREE.MeshBasicMaterial({color:lin('#14301a'),side:THREE.BackSide});
OUTT.onBeforeCompile=sh=>{sh.vertexShader=sh.vertexShader.replace('#include <begin_vertex>','vec3 transformed=position+normal*0.06;')};
function outline(root){const list=[];root.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh&&!o.noOutline&&o.material!==GLASS&&!o.isOutline)list.push(o)});
  for(const o of list){const m=new THREE.Mesh(o.geometry,OUTM);m.isOutline=true;m.castShadow=false;m.receiveShadow=false;o.add(m)}}
// bulutlar
{const cm=new THREE.MeshToonMaterial({color:0xffffff,gradientMap:GRAD,fog:false,emissive:lin('#a9c6e0'),emissiveIntensity:0.55}),sg=new THREE.SphereGeometry(1,12,8);let s=17;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
  for(let i=0;i<16;i++){const g=new THREE.Group(),a=rnd()*Math.PI*2,r=180+rnd()*120;g.position.set(Math.cos(a)*r,55+rnd()*60,Math.sin(a)*r);g.lookAt(0,g.position.y,0);
    const n=4+(rnd()*4|0);for(let j=0;j<n;j++){const m=new THREE.Mesh(sg,cm);const sc=6+rnd()*9;m.scale.set(sc*1.5,sc*0.55,sc);m.position.set((j-n/2)*9+rnd()*4,rnd()*3,rnd()*6);g.add(m)}scene.add(g)}}

