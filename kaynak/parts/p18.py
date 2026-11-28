p='/home/claude/ekskavator/index.html';s=open(p).read()
def rep(a,b,cnt=1):
    global s
    n=s.count(a)
    assert n>=1,('MISSING',a[:110])
    if cnt==1: assert n==1,(n,a[:110])
    s=s.replace(a,b)
P='/home/claude/ekskavator/parts/'
# ---------- module v18 (after v17 block)
rep("/* ---------- Makine seçimi ve motorlar ---------- */",open(P+'v18.js').read()+"\n/* ---------- Makine seçimi ve motorlar ---------- */")
# ---------- sky: night + stars + moon
rep("uniforms:{sun:{value:SUN}},","uniforms:{sun:{value:SUN},night:{value:0}},")
rep("fragmentShader:`varying vec3 vd;uniform vec3 sun;","fragmentShader:`varying vec3 vd;uniform vec3 sun;uniform float night;")
rep("c+=vec3(1.,.95,.8)*(pow(d,900.)*4.+pow(d,12.)*.15);gl_FragColor=vec4(c,1.);}`",
 "c+=vec3(1.,.95,.8)*(pow(d,900.)*4.+pow(d,12.)*.15);\n  if(night>0.){vec3 nc=h>0.?mix(vec3(.035,.06,.12),vec3(.004,.008,.025),pow(clamp(h,0.,1.),.5)):vec3(.012,.016,.022);float st=0.;if(h>0.02){vec3 q=floor(vd*210.);float r=fract(sin(dot(q,vec3(12.9898,78.233,37.719)))*43758.5453);st=step(.9965,r)*(0.5+0.5*fract(r*91.7))*smoothstep(0.02,0.25,h);}\n  float md=max(dot(vd,normalize(vec3(-.45,.5,-.55))),0.);vec3 mo=vec3(.85,.9,1.)*(step(.99975,md)*1.6+pow(md,60.)*.12);c=mix(c,nc+vec3(st)+mo,night);}\n  gl_FragColor=vec4(c,1.);}`")
# ---------- excavator: dense shell points (bucket back/bottom cannot sink into intact ground)
rep("const PLOW=[];for(const p of[[0.3,1.06],[0.85,1.06],[1.28,0.86]])for(const z of[-0.45,0.45])PLOW.push({l:new V3(p[0],p[1],z),f:bkG,p:new V3()});",
 "const PLOW=[];{const cx=0.65,cy=0.55;for(let i=0;i<SHELL.length-1;i++){const a=SHELL[i],b=SHELL[i+1];let nx=b[1]-a[1],ny=-(b[0]-a[0]);const l=Math.hypot(nx,ny);nx/=l;ny/=l;if(((a[0]+b[0])/2-cx)*nx+((a[1]+b[1])/2-cy)*ny<0){nx=-nx;ny=-ny}\n  for(const t of[0.2,0.7])for(const z of[-0.62,0,0.62])PLOW.push({l:new V3(a[0]+(b[0]-a[0])*t+nx*0.03,a[1]+(b[1]-a[1])*t+ny*0.03,z),n:new V3(nx,ny,0),f:bkG,p:new V3()})}}\nconst PLW=6/PLOW.length;")
# plowClear: shell 6 cm tolerance, teeth may enter 13 cm (penetration needs pushing)
rep("for(const t of TEETH){tmp.copy(t.l).applyMatrix4(bkG.matrixWorld);const k=T.near(tmp.x,tmp.z);if(k>=0&&T.c[k]>0.5)m=Math.min(m,tmp.y-T.h[k])}return m}",
    "for(const t of TEETH){tmp.copy(t.l).applyMatrix4(bkG.matrixWorld);const k=T.near(tmp.x,tmp.z);if(k>=0&&T.c[k]>0.5)m=Math.min(m,tmp.y-T.h[k]+0.07)}return m}")
# cutting rules
rep("    if(tooth&&T.c[k]>0.5&&atk<0.25)return;",
    "    if(tooth&&T.c[k]>0.5&&atk<0.25){const pv=Math.min(rem,0.15)*DX*DX*0.4;CUT.V+=pv;CUT.S+=pv*sigAt(k);return}\n    // dişler zemini sıyırıyorsa (3.5 cm altı) kesmez: kazmak için bastırmak gerekir\n    if(tooth&&T.c[k]>0.5&&hs-ty<0.035){const pv=rem*DX*DX*0.6;CUT.V+=pv;CUT.S+=pv*sigAt(k);return}")
rep("if(!tooth&&T.c[k]>0.5){const pv=rem*DX*DX;CUT.V+=pv*0.5;","if(!tooth&&T.c[k]>0.5){const pv=rem*DX*DX*PLW*1.5;CUT.V+=pv*0.5;")
rep("      else{T.deposit(wx+_l.x*0.95,wz+_l.z*0.95,vol,mf)}}","      else{T.deposit(wx+_l.x*0.75,wz+_l.z*0.75,vol,mf)}}")
rep("if(!tooth){const k=T.near(tmp.x,tmp.z);if(k<0)return;_l.set(0,0,pt.l.z<0?-1:1).transformDirection(frame.matrixWorld);",
    "if(!tooth){const k=T.near(tmp.x,tmp.z);if(k<0)return;if(pt.n){_l.copy(pt.n).transformDirection(frame.matrixWorld);_l.y=0;const sz=pt.l.z<-0.1?-1:pt.l.z>0.1?1:0;if(sz){_td.set(0,0,sz).transformDirection(frame.matrixWorld);_l.addScaledVector(_td,0.7)}if(_l.lengthSq()<1e-4)_l.set(0,0,1).transformDirection(frame.matrixWorld);_l.y=0;_l.normalize()}else _l.set(0,0,pt.l.z<0?-1:1).transformDirection(frame.matrixWorld);")
rep("mag=A*sig*(0.3+0.7*Math.min(1,CUT.D/0.55))","mag=1.3*A*sig*(0.3+0.7*Math.min(1,CUT.D/0.55))")
# excavator self-lift (tipping about the track edge opposite the bucket)
rep("x:0,z:0,yaw:0,swing:0,boom:0.75","x:0,z:0,yaw:0,lift:0,lv:0,swing:0,boom:0.75")
rep("  upper.rotation.y=ex.swing;boomG.rotation.z=ex.boom;armG.rotation.z=ex.arm;bkG.rotation.z=ex.bucket;\n  chassis.updateMatrixWorld(true)}",
    "  if(ex.lift>1e-4){const dc=Math.cos(ex.swing),ds=Math.sin(ex.swing),L=Math.min(2.3/Math.max(1e-3,Math.abs(dc)),1.62/Math.max(1e-3,Math.abs(ds)));_la.set(ds,0,dc);_lq.setFromAxisAngle(_la,ex.lift);\n    _lp.set(-dc*L,-0.04,ds*L);_lv.copy(_lp).applyQuaternion(_lq);_lp.sub(_lv).applyQuaternion(chassis.quaternion);chassis.position.add(_lp);chassis.quaternion.multiply(_lq)}\n  upper.rotation.y=ex.swing;boomG.rotation.z=ex.boom;armG.rotation.z=ex.arm;bkG.rotation.z=ex.bucket;\n  chassis.updateMatrixWorld(true)}\nconst _la=new THREE.Vector3(),_lp=new THREE.Vector3(),_lv=new THREE.Vector3(),_lq=new THREE.Quaternion();\nfunction exLiftArm(){const dc=Math.cos(ex.swing),ds=Math.sin(ex.swing),L=Math.min(2.3/Math.max(1e-3,Math.abs(dc)),1.62/Math.max(1e-3,Math.abs(ds)));tmp.copy(TIP).applyMatrix4(bkG.matrixWorld);return Math.max(2,L+Math.hypot(tmp.x-ex.x,tmp.z-ex.z))}")
rep("  const ra=rockClear(),col=collisions(),pa=plowClear(),oa=boulderClear();\n  if((pa<-0.25&&pa<pb-0.0015)||(oa<-0.02&&oa<ob-0.0015)){",
    "  let ra=rockClear(),col=collisions(),pa=plowClear(),oa=boulderClear();\n  let pen=pa<-0.06&&pa<pb-0.0015;\n  // kova zemine bastırılınca: hidrolik güç makineyi devrilme kenarı etrafında kaldırır (en fazla ~11°)\n  if(pen&&!(oa<-0.02&&oa<ob-0.0015)){const l0=ex.lift,A_=exLiftArm();for(let it=0;it<4&&pen&&ex.lift<0.2;it++){ex.lift=Math.min(0.2,ex.lift+(-pa-0.045)/A_);pose();pa=plowClear();pen=pa<-0.06&&pa<pb-0.0015}\n    if(pen){ex.lift=l0;pose();pa=plowClear()}else{ex.lv=0;ra=rockClear();if(ex.lift>0.02&&Math.random()<0.05)sfx.clank&&sfx.clank()}}\n  if(pen||(oa<-0.02&&oa<ob-0.0015)){")
rep("  if(ex.relief&&ex.fdig>30e3)toast('Tahliye valfi açtı: daha ince talaş al','rel');",
    "  // kalkmış makine kendi ağırlığıyla iner; kova taşıyorsa havada kalır\n  if(ex.lift>0){ex.lv+=4.2*dt;const l0=ex.lift,p0=plowClear();ex.lift=Math.max(0,l0-ex.lv*dt);pose();const p1=plowClear();\n    if(p1<-0.06&&p1<p0-0.0005){ex.lift=l0;ex.lv=0;pose()}else if(ex.lift===0){if(ex.lv>0.25){shk('ex',0.06*Math.min(1,ex.lv)*Math.cos(ex.swing),-0.05*Math.min(1,ex.lv)*Math.sin(ex.swing),0.05);sfx.hit(Math.min(1,ex.lv*0.8),'truck');dust(ex.x,T.sample(ex.x,ex.z)+0.2,ex.z,1)}ex.lv=0}}\n  if(ex.relief&&ex.fdig>30e3)toast('Tahliye valfi açtı: daha ince talaş al','rel');")
# excavator lamps (cab roof + boom work light + beacon)
rep("const boomG=new THREE.Group();boomG.position.set(0.95,1.0,0.25);upper.add(boomG);",
    "const boomG=new THREE.Group();boomG.position.set(0.95,1.0,0.25);upper.add(boomG);\n{const LT=M('#fff6c9',0,0,{emissive:lin('#fff3b0'),emissiveIntensity:0.6});for(const z of[-1.12,-0.45])box(0.08,0.12,0.22,LT,upper,1.3,1.98,z).noOutline=true;box(0.1,0.16,0.26,LT,boomG,1.9,0.6,-0.3).noOutline=true;box(0.1,0.16,0.26,LT,upper,-0.45,1.98,-0.78).noOutline=true;\n  const b=box(0.14,0.14,0.14,M('#ff8a1a',0,0,{emissive:lin('#ff6a00'),emissiveIntensity:0.6}),upper,0.1,2.06,-0.9);b.noOutline=true}")
# ---------- wheel loader: model, registry, physics hooks
rep("  else if(id==='hv'){g.userData.W=W;hvModel(g)}","  else if(id==='hv'){g.userData.W=W;hvModel(g)}\n  else if(id==='wl'){g.userData.W=W;wlModel(g)}")
rep("const VORD=['dr','ch','pv','rl','pk','hv'],DEFP0={","vDef('wl',{name:'Ön yükleyici',x:-12,z:-19,yaw:-Math.PI/2,M:23000,P:225e3,vmax:10,xf:1.78,xr:-1.78,W:1.45,L0:-4.6,L1:5.2,cab:[-0.95,3.15,0],look:[10,-0.4,0],camY:2.6,fuel:0.06,exh:[-2.3,3.3,0.45],idleR:750,maxR:2000,la:-0.35,bt:0.15,load:0,mf:0.3,lift:0,fres:0});\nconst VORD=['dr','ch','pv','rl','pk','hv','wl'],DEFP0={wl:[-12,-19],")
rep("  if(v.id==='hv')v.g.userData.fr.rotation.y=v.steer*0.8;","  if(v.id==='hv')v.g.userData.fr.rotation.y=v.steer*0.8;\n  if(v.id==='wl'){v.g.userData.fr.rotation.y=v.steer*1.15;if(v.lift>0){v.g.rotation.z+=v.lift;v.g.position.y+=Math.sin(v.lift)*(-v.xr)}}")
rep("  const res=((v.track?0.05:sf.r)+Math.min(0.35,wd*0.3))*W,thr=u.thr","  const res=((v.track?0.05:sf.r)+Math.min(0.35,wd*0.3))*W+(v.fres||0)*(v.v>=0?1:0.15),thr=u.thr")
rep("const Z_VH=()=>({thr:0,st:0,ax:0,act:0});","const Z_VH=()=>({thr:0,st:0,ax:0,act:0,tl:0});")
rep("function readVeh(){const i={thr:ax('KeyW','KeyS'),st:ax('KeyA','KeyD'),ax:ax('KeyR','KeyF')+ax('ArrowUp','ArrowDown'),act:(keys.Space||TCH.hit)?1:0};\n  if(TCH.on){i.thr+=-tdz(TCH.ly);i.st+=-tdz(TCH.lx);i.ax+=-tdz(TCH.ry)}",
    "function readVeh(){const i={thr:ax('KeyW','KeyS'),st:ax('KeyA','KeyD'),ax:ax('KeyR','KeyF')+ax('ArrowUp','ArrowDown'),tl:ax('ArrowLeft','ArrowRight')+ax('KeyQ','KeyE'),act:(keys.Space||TCH.hit)?1:0};\n  if(TCH.on){i.thr+=-tdz(TCH.ly);i.st+=-tdz(TCH.lx);i.ax+=-tdz(TCH.ry);i.tl+=-tdz(TCH.rx)}")
rep("  for(const k of['thr','st','ax'])i[k]=Math.max(-1,Math.min(1,i[k]));return i}","  for(const k of['thr','st','ax','tl'])i[k]=Math.max(-1,Math.min(1,i[k]));return i}")
rep("const act=Math.abs(u.thr)+Math.abs(u.st)+Math.abs(u.ax)+u.act>0.05;","const act=Math.abs(u.thr)+Math.abs(u.st)+Math.abs(u.ax)+Math.abs(u.tl||0)+u.act>0.05;")
rep("VTOOL.hv=hvTool;","VTOOL.hv=hvTool;\nVTOOL.wl=(v,u,dt)=>wlTool(v,u,dt);")
rep(",'dr','ch','pv','rl','pk','hv'];",",'dr','ch','pv','rl','pk','hv','wl'];")
rep("pk:'Pikap',hv:'Harvester'}","pk:'Pikap',hv:'Harvester',wl:'Ön yükleyici'}")
rep("rl:VEH.rl,pk:VEH.pk,hv:VEH.hv});","rl:VEH.rl,pk:VEH.pk,hv:VEH.hv,wl:VEH.wl});")
rep("pk:VEH.pk.g,hv:VEH.hv.g});","pk:VEH.pk.g,hv:VEH.hv.g,wl:VEH.wl.g});")
rep("Minus:'pk',Equal:'hv'}[e.code];","Minus:'pk',Equal:'hv',Backslash:'wl',IntlBackslash:'wl'}[e.code];")
rep("if(e.code==='KeyX')blastStart();","if(e.code==='KeyX')blastStart();if(e.code==='KeyN'&&!e.repeat)toggleNight();")
rep("hv:$('mHv').checked};","hv:$('mHv').checked,wl:$('mWl').checked};")
rep('<label><input type="checkbox" id="mHv" checked> Harvester (ağaç kesme)</label>','<label><input type="checkbox" id="mHv" checked> Harvester (ağaç kesme)</label>\n    <label><input type="checkbox" id="mWl" checked> Ön yükleyici (belden kırma)</label>')
rep("const MPRICE={hv:10000,","const MPRICE={wl:14000,hv:10000,")
rep("const MDESC={hv:","const MDESC={wl:'Belden kırma ön yükleyici, 4.2 m³ kova',hv:")
rep("const FUEL={hv:0.05,","const FUEL={wl:0.06,hv:0.05,")
rep("  case'hv':return['Vinç',","  case'wl':return['Kova',(v.load).toFixed(1)+' / '+WL_CAP+' m³'+(v.lift>0.01?' · ön kalktı':''),v.load/WL_CAP,'↑↓ kol · ←→ (Q/E) kova devir · yığına sür, kovayı kaldır, kamyona boşalt'];\n  case'hv':return['Vinç',")
rep("  else if(MACH==='hv'){t.append(holdBtn('Kes','hit'));Rl.textContent='—'}","  else if(MACH==='hv'){t.append(holdBtn('Kes','hit'));Rl.textContent='—'}\n  else if(MACH==='wl'){Rl.textContent='Kol ↕ · kova ↔'}")
rep("hv:'Harvester: ağaca yaklaş,","wl:'Ön yükleyici: kovayı yere indir, yığına sür (dolar), ↑ ile kaldır, kamyonun yanında ← ile boşalt. Kovayı bastırınca ön taraf kalkar',hv:'Harvester: ağaca yaklaş,")
rep("<li><kbd>X</kbd>Dolu delikleri ateşle (💥 düğmesi)</li></ul></div>","<li><kbd>X</kbd>Dolu delikleri ateşle (💥 düğmesi)</li></ul></div>\n    <div><h3>Ön yükleyici (\\\\)</h3><ul><li><kbd>W</kbd><kbd>S</kbd><kbd>A</kbd><kbd>D</kbd>Sür (belden kırma)</li><li><kbd>↑</kbd><kbd>↓</kbd>Kol kaldır/indir</li><li><kbd>←</kbd><kbd>→</kbd> / <kbd>Q</kbd><kbd>E</kbd>Kova topla / boşalt</li><li>Yığına sürerek doldur; kovayı yere bastırırsan ön taraf kalkar</li></ul></div>\n    <div><h3>Genel</h3><ul><li><kbd>N</kbd>Gece / gündüz</li></ul></div>")
rep('<button id="bCam">Kabin kamerası (V)</button>','<button id="bCam">Kabin kamerası (V)</button>\n  <button id="bNight">🌙 Gece (N)</button>')
rep("v15Frame(dt);\n","v15Frame(dt);ngFrame(dt);\n")
rep('<span class="tag">prototip v0.17</span>','<span class="tag">prototip v0.18</span>')
open(p,'w').write(s);print('p18 ok')
