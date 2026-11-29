p='/home/claude/ekskavator/index.html';s=open(p).read()
def rep(a,b,cnt=1):
    global s
    n=s.count(a);assert n==cnt,(n,cnt,a[:120]);s=s.replace(a,b)
P='/home/claude/ekskavator/parts/'
rep("bodyForce();if(BODYF.lengthSq()>1)","bodyForce2();if(BODYF.lengthSq()>1)")
# sağlam zeminde taşıma gücü birkaç cm'de tam devreye girer (eskiden 8 cm'lik rampa her adımda ucuz "göçme" veriyordu)
#rep("*0.06*Math.min(1,z/0.08)","*0.06*Math.min(1,0.4+z/0.04)")
# dudak + diş ucu taşıma alanı (yalnız diş ucu 0.003 m² çok küçüktü)
rep("*0.003*Math.max(0,atk)","*0.012*Math.max(0,atk)")
rep("cutVol+=rem*DX*DX;cutS+=rem*DX*DX*sk;mfs+=mf*vol;","cutVol+=rem*DX*DX;cutS+=rem*DX*DX*sk;mfs+=mf*vol;if(rem>DZKR){DZKR=rem;DZK=k}")
rep("function dzSoil(dt){const v=DZ.v;","function dzSoil(dt){DZKR=0;DZK=-1;const v=DZ.v;")
# durunca (v<0.05) kesme kuvveti sıfırlanmaz: bıçak hâlâ sağlam zeminin içindeyse direnç tutulur → makine durur, palet patinaj yapar (eskiden kuvvet düşüp yeniden sürünüyor, çukura dalıyordu)
rep("DZ.cut+= (cutS/Math.max(1e-6,cutVol)*Math.min(A,2.5)*(cutVol>0?1:0)-DZ.cut)","DZ.cut+= (dzCutF()-DZ.cut)")
rep("function gdSoil(dt){const v=GD.v,","function gdSoil(dt){GDKR=0;GDK=-1;const v=GD.v,")
rep("cutVol+=rem*DX*DX;cutS+=rem*DX*DX*sk;carry+=vol;","cutVol+=rem*DX*DX;cutS+=rem*DX*DX*sk;carry+=vol;if(rem>GDKR){GDKR=rem;GDK=k}")
rep("(cutVol>0?cutS/cutVol*Math.min(A,1.5):0)","gdCutF(nx,nz)")
rep("if(V<0.01||ex.tool!=='bucket'){if(heapM)heapM.visible=false;return}","if(V<0.01||ex.tool!=='bucket'){if(heapM)heapM.visible=false;hclMesh.visible=false;return}")
rep("  if(poly.length<3){if(heapM)heapM.visible=false;return}\n  const sh=new THREE.Shape();",
    "  if(poly.length<3){if(heapM)heapM.visible=false;hclMesh.visible=false;return}\n  {const R=heapRough(poly,gx,gy);poly=R.poly;heapClods(R.surf,gx,gy,V)}\n  const sh=new THREE.Shape();")
rep("HEAPMAT=TOON('#7a5838')","HEAPMAT=TOON('#7a5838',{flatShading:true})")
rep("HEAPMAT.color.set(heapColor(ex.mf||0)).convertSRGBToLinear();","HEAPMAT.color.set(heapColor(ex.mf||0)).convertSRGBToLinear().multiplyScalar(0.82);")
rep('<span class="tag">prototip v0.26</span>','<span class="tag">prototip v0.27</span>')
# kova/kol makinenin kendisine (palet/üst yapı) dayanınca neden hareket etmediği söylenir
rep("if(col.n>cb){if(col.what!=='arm'&&now2-ex.lastHit>450)sfx.hit(Math.min(1,sv*1.2),col.what);ex.lastHit=now2}","if(col.n>cb){if(col.what!=='arm'&&now2-ex.lastHit>450)sfx.hit(Math.min(1,sv*1.2),col.what);ex.lastHit=now2;if(col.what==='self'&&now2-(ex.lastSelfT||0)>4000){ex.lastSelfT=now2;toast('Kova makineye dayanıyor: önce kolu aç (W) ya da kovayı aç (→)','self')}}")
rep("  bucketStep(dt)}\n\n/* ---------- Palet izleri","  bucketStep(dt);wallStep(dt)}\n\n/* ---------- Palet izleri")
rep('<span class="tag">prototip v0.27</span>','<span class="tag">prototip v0.27.1</span>')
M='/* ---------- Makine seçimi ve motorlar ---------- */'
rep(M,open(P+'v25e.js').read()+'\n'+M)
open(p,'w').write(s);print('p31 ok')
