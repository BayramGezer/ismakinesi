p='/home/claude/ekskavator/index.html';s=open(p).read()
import os
SKIP=[x for x in os.environ.get('P33SKIP','').split('|') if x]
def rep(a,b,cnt=1):
    global s
    if any(t in a for t in SKIP):return
    n=s.count(a);assert n==cnt,(n,cnt,a[:120]);s=s.replace(a,b)
P='/home/claude/ekskavator/parts/'
# --- uzun çamlar, az yaprak ---
rep("const TRE={n:0,dirty:false};","const TRE={n:0,dirty:false},TH0=10.5;")
rep("const fol=[];for(let i=0;i<3;i++){const c=new THREE.ConeGeometry(2.1-i*0.55,2.6,8);c.translate(0,3.2+i*1.55,0);fol.push(c.toNonIndexed())}",
    "const fol=[];for(let i=0;i<3;i++){const c=new THREE.ConeGeometry(1.35-i*0.33,2.1,7);c.translate(0,7.3+i*1.25,0);fol.push(c.toNonIndexed())}")
rep("const trG=new THREE.CylinderGeometry(0.22,0.3,3.2,7);trG.translate(0,1.6,0);","const trG=new THREE.CylinderGeometry(0.12,0.3,10.2,7);trG.translate(0,5.1,0);")
rep("y<yb+6*s","y<yb+TH0*s")
rep("(3*9.81/(2*6*TRE.s[i]))","(3*9.81/(2*TH0*0.9*TRE.s[i]))")
rep("const L=4.5*TRE.s[i]","const L=TH0*0.75*TRE.s[i]")
rep("L=5.5*s","L=TH0*0.95*s")
rep("TRE.st[i]=1;TRE.th[i]=0.03;TRE.om[i]=0.4;TRE.root[i]=1;SND.crack()","TRE.st[i]=1;TRE.th[i]=Math.max(0.03,TRE.th[i]);TRE.om[i]=0.4;TRE.root[i]=1;SND.roots()")
rep("for(let q=0;q<3;q++){const f=1+q*1.6;","for(let q=0,nq=Math.max(3,Math.floor(TH0*s*0.8/4.2));q<nq;q++){const f=1+q*1.6;")
# --- derin kazı itmesi ---
rep("    const up_=tooth&&vy>0.35*Math.hypot(vx,vy,vz);","    const up_=tooth&&vy>0.35*Math.hypot(vx,vy,vz);if(tooth&&digGuard(k,ty,rem,vx,vy,vz,wx,wz,atk,up_))return;")
rep("    if(tooth&&(vn>0.05||atk>0.15)&&ex.fullT<=0){CUTACC+=vol;","    if(tooth&&(((vn>0.05||atk>0.15)&&ex.fullT<=0)||FORCEIN)){FORCEIN=false;CUTACC+=vol;")
rep("    if(!tooth&&T.c[k]<0.5){const lim=","    if(!tooth&&T.c[k]<0.5&&sideBlocked(wx,wz,hs,vx,vy,vz))return;\n    if(!tooth&&T.c[k]<0.5){const lim=")
# dolu kova ağzının sağlam duvara dayanma kuvveti bir sonraki adımda gövde kuvvetine eklenir
rep("  if(ws>0)BODYP.divideScalar(ws);\n  // tek adımda","  if(BLK.w>0){BODYP.add(BLK.P);ws+=BLK.w;BODYF.add(BLK.F);BLK.F.set(0,0,0);BLK.P.set(0,0,0);BLK.w=0;BLK.n=0}\n  if(ws>0)BODYP.divideScalar(ws);\n  // tek adımda")
# kova oyuğun tavanına alttan dayanınca (kaldırırken) ince tavan kırılır: silindir durmaz, tavan göçer
rep("  PLOWF.copy(_dirF).multiplyScalar(Fcap);CONT.mode=0;ex.relief=true;return 0}","  if(roofBreak())return 1;\n  PLOWF.copy(_dirF).multiplyScalar(Fcap);CONT.mode=0;ex.relief=true;return 0}")
# kazı sırasındaki esnek temas yalnız dudağa yakın taban noktalarında (diş yolunu izleyenler); topuk ve sırt her zaman tam taşıma gücü görür
rep("*0.06*(TCUT>0?Math.min(1,z/0.08):Math.min(1,0.5+z/0.04));","*0.06*(TCUT>0&&p.l.x>0.95?Math.min(1,z/0.08):Math.min(1,0.5+z/0.04));")
# gevşek toprakta kova sırtıyla bastırınca makinenin önü kalkar
rep("  if(pen&&!(oa<-0.02&&oa<ob-0.0015)){const cur=","  if(!pen)looseLift(prev,dt);\n  if(pen&&!(oa<-0.02&&oa<ob-0.0015)){const cur=")
# sağlam zeminde ilk temasta taşıma gücü hemen ~tam: kova sırtı birkaç adımda 12 cm gevşetip batmasın
rep("Math.min(1,0.5+z/0.04));","Math.min(1,0.85+z/0.04));")
rep("const it=itopL(k),rem=Math.min(0.12,it-y);if(rem<=0.002)continue;const sw=swOf(T.matF(k));","const it=itopL(k),rem=Math.min(0.06,it-y);if(rem<=0.002)continue;const sw=swOf(T.matF(k));")
rep("    if(T.c[k]>0.5)continue;const it=itopL(k),h=T.h[k];if(h-it<0.01)continue;","    if(T.c[k]>0.5)continue;const it=itopL(k),h=T.h[k];if(h-it<0.01)continue;if(!DEPY.noRim&&h<RIMY-0.02)continue;")
rep("function bkScoop(){if(ex.tool!=='bucket'||ex.fullT>0)return;bkGrav();","function bkScoop(){if(ex.tool!=='bucket'||ex.fullT>0)return;bkGrav();RIMY=rimLow();")
rep("const lim=Math.max(0,SHVN)*dt*1.4+0.002;","const lim=(Math.max(0,SHVN)*dt*1.4+0.002)*(PRESSF?0.25:1);")
# --- kıskaç ataşmanı ---
rep("(ex.tool==='hammer'?1900:780)","toolMass()",3)
rep("for(const p of(ex.tool==='hammer'?HBKP:BKP))","for(const p of(ex.tool!=='bucket'?HBKP:BKP))")
rep("for(const c of(ex.tool==='hammer'?HCP:CP))","for(const c of(ex.tool!=='bucket'?HCP:CP))")
rep("function plowClear(){let m=1e9;if(ex.tool==='hammer')","function plowClear(){let m=1e9;if(ex.tool!=='bucket')")
rep("for(const t of(ex.tool==='hammer'?[HAMPT]:TEETH))","for(const t of(ex.tool!=='bucket'?[HAMPT]:TEETH))")
rep("CUT.D*=Math.exp(-dt/0.35);","CUT.D*=Math.exp(-dt/0.35);if(ex.tool==='grapple')return;")
rep("hamG.visible=t==='hammer';","hamG.visible=t==='hammer';if(typeof grapG!=='undefined'){grapG.visible=t==='grapple';if(t!=='grapple'&&GRB.held.length)grapRelease()}")
rep("$('bTool').textContent='Ataşman: '+(t==='bucket'?'Kova':'Kırıcı')+' (T)';toast(t==='bucket'?'Kova takıldı':'Kırıcı takıldı: Space ile vur')",
    "$('bTool').textContent='Ataşman: '+({bucket:'Kova',hammer:'Kırıcı',grapple:'Kıskaç'}[t])+' (T)';toast(t==='bucket'?'Kova takıldı':t==='hammer'?'Kırıcı takıldı: Space ile vur':'Tomruk kıskacı takıldı: Space çeneleri aç/kapa, R/F döndür, ←→ eğ')")
rep("if(e.code==='KeyT'&&MACH==='ex')setTool(ex.tool==='bucket'?'hammer':'bucket');","if(e.code==='KeyT'&&MACH==='ex')setTool({bucket:'hammer',hammer:'grapple',grapple:'bucket'}[ex.tool]);")
rep("if(MACH==='ex')setTool(ex.tool==='bucket'?'hammer':'bucket');cv.focus()","if(MACH==='ex')setTool({bucket:'hammer',hammer:'grapple',grapple:'bucket'}[ex.tool]);cv.focus()")
rep("ex.tool==='hammer'?'Kırıcı':'Kova'","ex.tool==='hammer'?'Kırıcı':ex.tool==='grapple'?'Kıskaç':'Kova'")
rep("$('tB').textContent=ex.tool==='hammer'?(ex.hamOn?'vuruyor':'hazır'):ex.load.toFixed(2)+' m³';setBar(HB.gB,ex.tool==='hammer'?(ex.hamOn?1:0):ex.load/CAP);",
    "$('tB').textContent=ex.tool==='hammer'?(ex.hamOn?'vuruyor':'hazır'):ex.tool==='grapple'?(GRB.held.length+' tomruk · '+(GRB.mass/1000).toFixed(1)+' t · '+(ex.gj>0.5?'açık':'kapalı')):ex.load.toFixed(2)+' m³';setBar(HB.gB,ex.tool==='hammer'?(ex.hamOn?1:0):ex.tool==='grapple'?GRB.held.length/4:ex.load/CAP);")
rep("if(ex.tool==='hammer')t.append(holdBtn('Vur','hit'));","if(ex.tool==='hammer')t.append(holdBtn('Vur','hit'));if(ex.tool==='grapple'){const g=document.createElement('button');g.textContent='Kıskaç aç/kapa';g.onclick=()=>grapToggle();t.append(g,holdBtn('Döndür ↺','grL'),holdBtn('Döndür ↻','grR'))}")
rep("\n  hammerTick(dt);if(ACT.dz)dzStep(du,dt);","\n  hammerTick(dt);grapStep(dt);exTreeStep(dt);if(ACT.dz)dzStep(du,dt);")
# --- dorseler ---
rep("VTOOL.lb=(v,u,dt)=>lbTool(v,u,dt);","VTOOL.lb=(v,u,dt)=>trlTool(v,u,dt);")
rep("LBD.on=!!ACT.lb;lbT.visible=!!ACT.lb;","LBD.on=!!ACT.lb;lbT.visible=!!ACT.lb;if(typeof lgPose==='function')lgPose();")
rep("case'lb':return['Yük',","case'lb':if(TRL.att!=='low')return trlLab(v);return['Yük',")
rep("else if(MACH==='lb'){Rl.textContent='Rampa ↕'}","else if(MACH==='lb'){Rl.textContent=TRL.att==='low'?'Rampa ↕':'—';const b=document.createElement('button');b.textContent='Dorse ayır/tak';b.onclick=()=>trlCouple();t.append(b)}")
rep('<span class="tag">prototip v0.28</span>','<span class="tag">prototip v0.30</span>')
# kıskaç zemine girmez: temas varsa (kova yok) silindir durur, zemin göçmez
rep("function exContact(){let n=0,dmax=0;","function exContact(){if(ex.tool==='grapple'){PLOWF.set(0,0,0);CONT.mode=0;return 0}let n=0,dmax=0;")
rep("pts.push([k,tmp.y]);","pts.push([k,tmp.y,p.l.x>0.95]);")
rep("if(Fs<Fcap&&Fs<Freq){// zemin göçer","const yOK=TCUT>0||pts.some(q=>q[2]||yCap(q[0])>0.002);\n  if(Fs<Fcap&&Fs<Freq&&yOK){// zemin göçer")
rep("for(const[k,y]of pts){const it=itopL(k),rem=Math.min(0.06,it-y);","for(const[k,y,tq]of pts){const it=itopL(k),rem=Math.min(0.06,it-y,TCUT>0||tq?1:yCap(k));if(!(TCUT>0||tq))yAdd(k,Math.max(0,rem));")
M='/* ---------- Makine seçimi ve motorlar ---------- */'
rep(M,open(P+'v28.js').read()+'\n'+M)
open(p,'w').write(s);print('p33 ok')
