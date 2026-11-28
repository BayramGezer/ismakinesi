p='/home/claude/ekskavator/index.html';s=open(p).read()
def rep(a,b,cnt=1):
    global s
    n=s.count(a)
    assert n==cnt,(n,cnt,a[:120])
    s=s.replace(a,b)
# kamera modları: 0 serbest, 1 kabin (etrafa bakılabilir), 2 takip, 3 üstten
rep("const cam={yaw:Math.PI+0.55,pitch:0.38,dist:19,mode:0,ty:0};","const cam={yaw:Math.PI+0.55,pitch:0.38,dist:19,mode:0,ty:0,cy:0,cp:0,fo:0,fT:0};const CAMN=['Serbest kamera','Kabin kamerası','Takip kamerası','Üstten kamera'];")
rep("function toggleCam(){cam.mode^=1;$('bCam').textContent=cam.mode?'Takip kamerası (V)':'Kabin kamerası (V)'}",
 "function setCam(m){cam.mode=m;cam.cy=0;cam.cp=0;cam.fo=0;cam.tx=undefined;if(m===3)cam.dist=Math.max(cam.dist,30);$('bCam').textContent='🎥 '+CAMN[m]+' → '+CAMN[(m+1)%4].split(' ')[0]+' (V)';toast(CAMN[m]+(m===1?' · sürükleyerek etrafa bak, çift tıkla öne dön':m===2?' · makinenin arkasından izler, sürükleyince geçici döner':m===3?' · tepeden bakış':' · sürükleyerek etrafında dön'))}\nfunction toggleCam(){setCam((cam.mode+1)%4)}")
# kabin: bakış yönüne kullanıcı ofseti uygula
rep("else{cPos.set(0.25,1.55,-0.78);upper.localToWorld(cPos);cLook.set(7,-0.7,-0.2);upper.localToWorld(cLook)}camera.position.copy(cPos);camera.lookAt(cLook);return}",
 "else{cPos.set(0.25,1.55,-0.78);upper.localToWorld(cPos);cLook.set(7,-0.7,-0.2);upper.localToWorld(cLook)}\n    {const dx=cLook.x-cPos.x,dy=cLook.y-cPos.y,dz=cLook.z-cPos.z,h=Math.hypot(dx,dz),y0=Math.atan2(dz,dx)+cam.cy,p0=Math.max(-1.35,Math.min(1.2,Math.atan2(dy,h)+cam.cp));cLook.set(cPos.x+Math.cos(y0)*Math.cos(p0)*10,cPos.y+Math.sin(p0)*10,cPos.z+Math.sin(y0)*Math.cos(p0)*10)}\n    camera.position.copy(cPos);camera.lookAt(cLook);return}")
rep("  if(cam.mode){if(VV){cPos.set(...VV.cab)","  if(cam.mode===1){if(VV){cPos.set(...VV.cab)")
# takip ve üstten: kamera açısı makinenin yönüne yumuşakça döner
rep("  cam.ty+=(ty-cam.ty)*Math.min(1,dt*4);cLook.set(cam.tx,cam.ty,cam.tz);\n  camera.position.set(",
 "  cam.ty+=(ty-cam.ty)*Math.min(1,dt*4);cLook.set(cam.tx,cam.ty,cam.tz);\n  if(cam.mode>=2){const m=curM(),hy=MACH==='ex'?ex.yaw+ex.swing:MACH==='sh'?SH.yaw+(SH.swing||0):m.yaw;if(performance.now()-cam.fT>1500)cam.fo*=Math.pow(0.15,dt);let tg=Math.PI-hy+cam.fo,d=tg-cam.yaw;d=Math.atan2(Math.sin(d),Math.cos(d));cam.yaw+=d*Math.min(1,dt*(cam.mode===3?2:3.2));if(cam.mode===3)cam.pitch+=(1.38-cam.pitch)*Math.min(1,dt*3)}\n  camera.position.set(")
# sürükleme: moda göre
rep("if(!drag)return;cam.yaw-=(e.clientX-drag.x)*0.005;cam.pitch=Math.max(0.05,Math.min(1.45,cam.pitch+(e.clientY-drag.y)*0.005));drag={x:e.clientX,y:e.clientY}});",
 "if(!drag)return;const ddx=e.clientX-drag.x,ddy=e.clientY-drag.y;if(cam.mode===1&&!WALK.on){cam.cy=Math.max(-2.7,Math.min(2.7,cam.cy-ddx*0.005));cam.cp=Math.max(-1.1,Math.min(0.9,cam.cp-ddy*0.004))}else if(cam.mode===2&&!WALK.on){cam.fo-=ddx*0.005;cam.fT=performance.now();cam.pitch=Math.max(0.05,Math.min(1.45,cam.pitch+ddy*0.005))}else{cam.yaw-=ddx*0.005;if(cam.mode!==3||WALK.on)cam.pitch=Math.max(0.05,Math.min(1.45,cam.pitch+ddy*0.005))}drag={x:e.clientX,y:e.clientY}});\ncv.addEventListener('dblclick',()=>{cam.cy=0;cam.cp=0;cam.fo=0});")
rep("T_(AU.cab.frequency,cam.mode?1300:16000,0.2);","T_(AU.cab.frequency,cam.mode===1?1300:16000,0.2);")
rep("function walkCam(dt){const tx=WALK.x,tz=WALK.z,ty=WALK.y+1.5;if(cam.mode){","function walkCam(dt){const tx=WALK.x,tz=WALK.z,ty=WALK.y+1.5;if(cam.mode===1){")
open(p,'w').write(s);print('p23 ok')
s=open(p).read()
a='<button id="bCam">Kabin kamerası (V)</button>'
assert s.count(a)==1
s=s.replace(a,'<button id="bCam">🎥 Serbest kamera → Kabin (V)</button>')
open(p,'w').write(s)
