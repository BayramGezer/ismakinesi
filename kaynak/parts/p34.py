# v0.31: maden ekskavatörü (120 t, ex3 park yuvası) + kendini kaldırma (geometrik çözüm, 24°'ye kadar)
import re
P='/home/claude/ekskavator/parts/';p='/home/claude/ekskavator/index.html';s=open(p).read()
def rep(a,b,cnt=1):
    global s
    n=s.count(a)
    assert n==cnt,(a[:90],n)
    s=s.replace(a,b)
# eski exSwap'ı çıkar (v30.js'teki genel sürüm geçerli)
i=s.index('function exSwap(){');j=s.index('\nfunction exSetBig',i);s=s[:i]+'function exSwapOld(){}'+s[j:]
# dL/dθ ölçekli makinede EXSC ile büyür (önceden yoktu: 70 t'de eklem torku 1/s, hızı s katıydı)
rep("const dLdt=j=>{const f=CYLLEN[j],t=ex[j];const d=(f(t+1e-3)-f(t-1e-3))/2e-3;return Math.abs(d)<0.05?(d<0?-0.05:0.05):d};",
    "const dLdt=j=>{const f=CYLLEN[j],t=ex[j];const d=(f(t+1e-3)-f(t-1e-3))/2e-3;return (Math.abs(d)<0.05?(d<0?-0.05:0.05):d)*EXSC};")
rep("for(const j in CYL){CYL[j].Ap=CYL0[j].Ap*s*s;CYL[j].Ar=CYL0[j].Ar*s*s;CYL[j].Q=CYL0[j].Q*s*s*s}",
    "for(const j in CYL){const e=j==='boom'?3:2;CYL[j].Ap=CYL0[j].Ap*s**e;CYL[j].Ar=CYL0[j].Ar*s**e;CYL[j].Q=CYL0[j].Q*s**(j==='boom'?3.5:3)}")
rep("piv.visible=!!ACT.ex2&&EXP.x<5000","piv.visible=!!ACT[PSLOT]&&EXP.x<5000")
rep("PARKG.visible=!!ACT.ex2&&EXP.x<5000","PARKG.visible=!!ACT[PSLOT]&&EXP.x<5000")
rep("function v23Step(dt){ovStep(dt);parkUpd()}","function v23Step(dt){ovStep(dt);parkUpd();inSlot('ex3',parkUpd)}")
rep("if(ECO.exBig)exSetBig(true);","exRestoreScales();")
rep("if(e.code==='Digit1'){if(MACH==='ex'&&ACT.ex2)setMach('ex2');else setMach('ex')}",
    "if(e.code==='Digit1'){if(MACH==='ex'&&(ACT.ex2||ACT.ex3))setMach(ACT.ex2&&ACT.ex3?(EXNXT=EXNXT==='ex2'?'ex3':'ex2'):ACT.ex2?'ex2':'ex3');else setMach('ex')}")
rep("function setMach(m){if(m==='ex2'){if(!ACT.ex2)return;if(!ACT.ex){toast('Önce 20 t ekskavatörü de sahaya çıkar');return}exSwap();m='ex'}",
    "function setMach(m){if(m==='ex2'||m==='ex3'){if(!ACT[m])return;if(!ACT.ex){toast('Önce ilk ekskavatörü de sahaya çıkar');return}inSlot(m,exSwap);m='ex'}")
rep("function activate(k,pos){if(k==='ex2')exInitPark();",
    "function activate(k,pos){if(k==='ex3'){exInitPark3();if(!PARKG3){ACT.ex3=true;EXP3.x=(pos||DEFP.ex3).x;EXP3.z=(pos||DEFP.ex3).z;inSlot('ex3',parkBuild)}}if(k==='ex2')exInitPark();")
rep("else if(k==='ex2')parkUpd();","else if(k==='ex2')parkUpd();else if(k==='ex3')inSlot('ex3',parkUpd);")
rep("case'ex2':return PARKG?[PARKG]:[];","case'ex2':return PARKG?[PARKG]:[];case'ex3':return PARKG3?[PARKG3]:[];")
rep("ex2:PARKG||EMPTYG,","ex2:PARKG||EMPTYG,ex3:PARKG3||EMPTYG,")
rep("ex2:EXP||{x:9000,z:9000,yaw:0,eng:0,v:0},","ex2:EXP||{x:9000,z:9000,yaw:0,eng:0,v:0},ex3:EXP3||{x:9000,z:9000,yaw:0,eng:0,v:0},")
rep("||(ACT.ex2&&EXP&&Math.hypot(px-EXP.x,pz-EXP.z)<2.5*EXP.s+r))","||(ACT.ex2&&EXP&&Math.hypot(px-EXP.x,pz-EXP.z)<2.5*EXP.s+r)||(ACT.ex3&&EXP3&&Math.hypot(px-EXP3.x,pz-EXP3.z)<2.5*EXP3.s+r))")
rep("ex2:2.6*(EXP&&EXP.s||1),","ex2:2.6*(EXP&&EXP.s||1),ex3:2.6*(EXP3&&EXP3.s||1),")
rep("ex2:1.65*(EXP&&EXP.s||1),","ex2:1.65*(EXP&&EXP.s||1),ex3:1.65*(EXP3&&EXP3.s||1),")
rep("MORD=['ex','ex2',","MORD=['ex','ex2','ex3',")
rep("const MNAME={ex:'Ekskavatör',","const MNAME={ex:'Ekskavatör',ex3:'Maden ekskavatörü (120 t)',")
rep("const MMASS={ex:21000,","const MMASS={ex:21000,ex2:70875,ex3:122472,")
rep("const MPRICE={ex2:65000,","const MPRICE={ex2:65000,ex3:120000,")
rep("const MDESC={ex2:","const MDESC={ex3:'120 t maden ekskavatörü (PC1250 sınıfı), ~6 m³ kova: kamyon yükler, kovayla kendini kaldırır',ex2:")
rep("const FUEL={ex2:0.22,","const FUEL={ex2:0.22,ex3:0.38,")
rep("SHK.ex2={p:0,vp:0,r:0,vr:0,y:0,vy:0};","SHK.ex2={p:0,vp:0,r:0,vr:0,y:0,vy:0};SHK.ex3={p:0,vp:0,r:0,vr:0,y:0,vy:0};")
rep("ex2:$('mEx2').checked,","ex2:$('mEx2').checked,ex3:$('mEx3').checked,")
rep("else if(EXP){EXP.x=EXP.z=9000;parkUpd()}","else if(EXP){EXP.x=EXP.z=9000;parkUpd()}exInitPark3();if(ACT.ex3){if(EXP3.x>5000){EXP3.x=DEFP.ex3.x;EXP3.z=DEFP.ex3.z;EXP3.yaw=DEFP.ex3.yaw}inSlot('ex3',parkBuild)}else if(EXP3){EXP3.x=EXP3.z=9000;inSlot('ex3',parkUpd)}")
rep('<label><input type="checkbox" id="mEx2" checked> Büyük ekskavatör (70 t)</label>','<label><input type="checkbox" id="mEx2" checked> Büyük ekskavatör (70 t)</label>\n    <label><input type="checkbox" id="mEx3" checked> Maden ekskavatörü (120 t)</label>')
# kendini kaldırma
rep("else if(md===2){const l0=ex.lift,A_=exLiftArm(),lmax=Math.min(0.2,l0+0.15*dt);for(let it=0;it<4&&pen&&ex.lift<lmax;it++){ex.lift=Math.min(lmax,ex.lift+(-pa-0.045)/A_);pose();pa=plowClear();pen=pa<-0.06&&pa<pb-PTOL}",
    "else if(md===2){const l0=ex.lift,lmax=Math.min(LIFTMAX,l0+LIFTRATE*dt);pa=liftSolve(pa,pb,PTOL,lmax);pen=pa<-0.06&&pa<pb-PTOL;")
rep("ex.boom=prev[1];ex.lift=Math.min(0.2,ex.lift+Math.min(0.15*dt,db*1.2));","ex.boom=prev[1];ex.lift=Math.min(LIFTMAX,ex.lift+Math.min(LIFTRATE*dt,db*1.2));")
# makinenin önü yalnız zemin tepkisi büyük ölçüde dikeyken kalkar (duvara yatay dayanan kova makineyi tırmandırmaz)
rep("Freq=dcp>0.3&&_dirF.y>0.2?","Freq=dcp>0.3&&_dirF.y>LIFTDY?")
# itilen toprak 0.9 m'den yüksek dik duvarın tepesine bırakılmaz: kaynak hücrede (hendekte) kalır
rep("  for(const[f,l,w]of W)T.deposit(x+dx*f+lx*l,z+dz*f+lz*l,vol*w,mf);",
    "  const hs0=T.sample(x,z);for(const[f,l,w]of W){const tx=x+dx*f+lx*l,tz=z+dz*f+lz*l;if(T.sample(tx,tz)>hs0+0.9){T.deposit(x,z,vol*w,mf);PDWALL++}else T.deposit(tx,tz,vol*w,mf)}")
rep("<kbd>1</kbd> ekskavatördeyken tekrar basınca büyük ekskavatöre (70 t) geçer","<kbd>1</kbd> ekskavatördeyken tekrar bastıkça 20 t → 70 t → 120 t maden ekskavatörü arasında geçer · kovayı yere bastırınca (bom aşağı) makinenin önü/yanı kalkar")
rep(">prototip v0.30<",">prototip v0.31<")
M='/* ---------- Makine seçimi ve motorlar ---------- */'
rep(M,open(P+'v30.js').read()+'\n'+M)
open(p,'w').write(s);print('p34 ok')
