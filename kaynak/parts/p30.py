p='/home/claude/ekskavator/index.html';s=open(p).read()
def rep(a,b,cnt=1):
    global s
    n=s.count(a);assert n==cnt,(n,cnt,a[:120]);s=s.replace(a,b)
P='/home/claude/ekskavator/parts/'
# kova içeriği artık sürekli hacim: kovada topak doğurma ve "yer yok → önüne it" kaldırıldı
rep("  while(CUTACC>=volR(nextR)){const m=CUTMF/CUTACC,v=volR(nextR),lz=CUTW>0?CUTZ/CUTW:0;if(!spawnInBucket(m,lz)){ex.fullT=0.4;break}const f=1-v/CUTACC;CUTZ*=f;CUTW*=f;CUTACC-=v;CUTMF-=m*v}\n  if(ex.fullT>0&&CUTACC>0){tmp.copy(TIP).applyMatrix4(bkG.matrixWorld);_l.set(1,0,0).transformDirection(bkG.matrixWorld);pushDep(tmp.x,tmp.z,_l.x,_l.z,CUTACC,CUTMF/CUTACC);CUTACC=0;CUTMF=0;CUTZ=CUTW=0}}",
    "  bucketStep(dt)}")
# kesilen toprak: dişler ağız yönünde ya da diş ekseni boyunca ilerliyorsa kovaya girer (yalnız ağız normaline bakılmıyor)
rep("if(tooth&&vn>0.05&&ex.fullT<=0){CUTACC+=vol","if(tooth&&(vn>0.05||atk>0.15)&&ex.fullT<=0){CUTACC+=vol",2)
rep("DM.bc=bc;ex.load=bv+CUTACC;ex.mf=bv?bm/bv:ex.mf;","DM.bc=bc;ex.load=bv+CUTACC;ex.mf=(bv+CUTACC)>1e-6?(bm+CUTMF)/(bv+CUTACC):ex.mf;")
rep("CAP=1.05*s**3;","CAP=CAP0*s**3;")
# kova silindiri: CAT 320 sınıfı ISO kova koparma kuvvetine (~140 kN) göre (Ø140 mm); eski Ø120 ile 100 kN çıkıyordu
rep("bucket:{Ap:0.01131,Ar:0.00564,Q:0.0035}","bucket:{Ap:0.0154,Ar:0.0077,Q:0.0042}")
# kesmede kopan topaklar daha az ve alçak (uçuşan toprak)
rep("CLODB--;const ci=addChunk(wx,Math.max(ty,tgt)+0.2,wz,mf,vx*0.35+(Math.random()-.5)*0.8,0.6+Math.random()*1.2,vz*0.35+(Math.random()-.5)*0.8,0.08+Math.random()*0.1,0);","CLODB-=1.5;const ci=addChunk(wx,Math.max(ty,tgt)+0.12,wz,mf,vx*0.25+(Math.random()-.5)*0.4,0.2+Math.random()*0.4,vz*0.25+(Math.random()-.5)*0.4,0.07+Math.random()*0.08,0);")
rep("  if(CUT.V>1e-5&&vl>1e-3){const A=Math.min(3,CUT.V/(CUT.L+0.06))","  if(false&&CUT.V>1e-5&&vl>1e-3){const A=Math.min(3,CUT.V/(CUT.L+0.06))")
rep("  if(PLOWF.lengthSq()>1){","  bodyForce();if(BODYF.lengthSq()>1){tau.boom+=torque(pB,BODYP,BODYF,AX);tau.arm+=torque(pA,BODYP,BODYF,AX);tau.bucket+=torque(pK,BODYP,BODYF,AX)}\n  if(PLOWF.lengthSq()>1){")
rep("mag=Fs.length()+PLOWF.length();","mag=Fs.length()+PLOWF.length()+BODYF.length();")
rep("perfAdd(performance.now()-_f0,_pms);fizUpd();","perfAdd(performance.now()-_f0,_pms);fizUpd();bkHeapDraw();")
rep("/* ---------- Makine seçimi ve motorlar ---------- */",open(P+'v25d.js').read()+"\n/* ---------- Makine seçimi ve motorlar ---------- */")
rep('<span class="tag">prototip v0.25.1</span>','<span class="tag">prototip v0.26</span>')
open(p,'w').write(s);print('p30 ok')
