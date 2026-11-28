import re
p='/home/claude/ekskavator/index.html';s=open(p).read()
def rep(a,b,cnt=1):
    global s
    n=s.count(a)
    assert n>=1,('MISSING',a[:110])
    if cnt==1: assert n==1,(n,a[:110])
    s=s.replace(a,b)
# ---- modules
a=s.index('/* ---------- Greyder (CAT 140');b=s.index('/* ---------- Makine seçimi ve motorlar ---------- */')
s=s[:a]+open('/home/claude/ekskavator/parts/v15.js').read()+"\n"+open('/home/claude/ekskavator/parts/v16.js').read()+"\n"+s[b:]
# ---- map size / layout
rep("const N=576,SIZE=180,","const N=736,SIZE=230,")
rep("for(let t=0;t<400&&n<34;t++){const x=(r()-.5)*170,z=(r()-.5)*170;","for(let t=0;t<600&&n<52;t++){const x=(r()-.5)*(SIZE-14),z=(r()-.5)*(SIZE-14);if(x>5&&z<-62)continue;")
rep("if(x>15&&x<75&&z>-70&&z<-2)continue;","if(x>15&&z>-70&&z<-2)continue;")
rep("const RD={z:12.5,w:2.5,x0:-86,x1:86}","const RD={z:12.5,w:2.5,x0:-(HALF-4),x1:HALF-4}")
rep("const HAUL=[[22,-30],[8,-35],[-12,-38],[-36,-43],[-56,-50]],HAULW=6.5;\nfunction haulD(x,z){let best=1e9,bt=0,bi=0;for(let q=0;q<HAUL.length-1;q++){const[a,b]=HAUL[q],[c,d]=HAUL[q+1]",
    "const HAUL=[[22,-30],[8,-35],[-12,-38],[-36,-43],[-56,-50]],HAULW=6.5,HAUL2=[[14,-36],[13,-56],[17,-72],[22,-83]],ROADS=[HAUL,HAUL2];\nfunction haulD(x,z){let b=[1e9,0];for(const R of ROADS){const r=roadD(R,x,z);if(r[0]<b[0])b=r}return b}\nfunction roadD(HAUL,x,z){let best=1e9,bt=0,bi=0;for(let q=0;q<HAUL.length-1;q++){const[a,b]=HAUL[q],[c,d]=HAUL[q+1]")
rep("function buildHaul(){const P=[];","function buildHaul(){for(const R of ROADS)buildHaul1(R)}\nfunction buildHaul1(HAUL){const P=[];")
rep("if(T.cc[k]>0)continue;const[d,u]=haulD(x,z);if(d>HAULW+4.5)continue;","if(T.cc[k]>0)continue;const[d,u]=roadD(HAUL,x,z);if(d>HAULW+4.5)continue;")
rep("  buildRoad();buildHaul();flatSites();\n","  buildRoad();buildHaul();flatSites();flatPlant();\n")
rep("for(let t=0;t<6000&&n<320;t++)","for(let t=0;t<8000&&n<420;t++)")
# ---- materials: ore
rep("matF(k){if(this.cc[k]>0)return 2.6;const t=this.mat(k);","matF(k){if(this.cc[k]>0)return 2.6;const t=this.mat(k);if(t!=='loose'&&this===T){const g=oreAt(-HALF+(k%N)*DX,this.h[k]-0.15,-HALF+((k/N)|0)*DX);if(g>0.04)return ORE(g)}")
rep("function tColor(hf,k,o,q){const h=hf.h[k];let p;\n  if(hf.cc[k]>0&&h-hf.b[k]<0.06)",
    "function tColor(hf,k,o,q){const h=hf.h[k];let p;\n  if(hf===T&&AS[k]&&h-hf.b[k]<0.06){p=AS[k]===2?(NZ[k]>0.5?PAL.asA:PAL.asB):PAL.asF}\n  else if(hf===T&&PADK[k]&&hf.c[k]>0.5&&Math.abs(h-hf.h0[k])<0.06)p=NZ[k]>0.5?PAL.lnA:PAL.lnB;\n  else if(hf.cc[k]>0&&h-hf.b[k]<0.06)")
rep("  else if(h-hf.b[k]<0.12)p=PAL.rock;\n  else if(hf.c[k]<0.5&&hf.m[k]>1.3){",
    "  else if(h-hf.b[k]<0.12)p=(hf===T&&oreAt(-HALF+(k%N)*DX,h-0.25,-HALF+((k/N)|0)*DX)>0.7)?(NZ[k]>0.5?PAL.orA:PAL.orB):PAL.rock;\n  else if(hf.c[k]<0.5&&hf.m[k]>=4){p=NZ[k]>0.5?PAL.olA:PAL.olB}\n  else if(hf.c[k]<0.5&&hf.m[k]>1.3){")
rep("const PAL={","const PAL={asA:C3('#4a4b50'),asB:C3('#424348'),asF:C3('#1c1b1d'),lnA:C3('#2c2d31'),lnB:C3('#27282c'),orA:C3('#9a6a3a'),orB:C3('#86603a'),olA:C3('#a8763e'),olB:C3('#8e6638'),")
rep("function bColor(hf,k,o,q){const s=SHADE[k]*(0.88+Math.min(0.15,hf.h[k]*0.3)),t=hf.m[k]+(NZ[k*3%NZ.length]-0.5)*0.5,p=t>0.5?PAL.lSand:PAL.lDirt;",
    "function bColor(hf,k,o,q){const s=SHADE[k]*(0.88+Math.min(0.15,hf.h[k]*0.3)),t=hf.m[k]+(NZ[k*3%NZ.length]-0.5)*0.5,p=hf.m[k]>=4?PAL.olA:hf.m[k]>1.3?PAL.lrA:t>0.5?PAL.lSand:PAL.lDirt;")
rep("function chunkColor(mf,t){if(t===1&&mf>=3)","const OK=[C3('#a8763e'),C3('#8e6638'),C3('#b8864a')];\nfunction chunkColor(mf,t){if(mf>=4){const p=OK[(Math.random()*3)|0],s=0.85+Math.random()*0.3;return _pc.setRGB(p[0]*s,p[1]*s,p[2]*s)}if(t===1&&mf>=3)")
rep("if(!ROADK[k]&&!gDist(k)&&T.w[k]<0.45","if(!ROADK[k]&&!AS[k]&&!PADK[k]&&!gDist(k)&&T.w[k]<0.45")
rep("if(k<0||(T.cc[k]>0&&T.h[k]-T.b[k]<0.05))continue;","if(k<0||((T.cc[k]>0||AS[k])&&T.h[k]-T.b[k]<0.05))continue;")
rep("for(let v=0;v<p.length;v+=3)p[v+2]+=RZ+Math.sin(p[v]*0.07)*1.5;","for(let v=0;v<p.length;v+=3){p[v+2]+=RZ+Math.sin(p[v]*0.07)*1.5;if(Math.abs(p[v])<HALF-1)p[v+1]-=8}")
rep("w.rotation.x=-Math.PI/2;w.position.y=WL;w.receiveShadow=true;scene.add(w);","w.rotation.x=-Math.PI/2;w.position.y=WL;w.receiveShadow=true;w.visible=false;scene.add(w);")
rep("while(HACC>0.003){","const hmf=(()=>{const g=oreAt(tmp.x,tmp.y-0.2,tmp.z);return g>0.05?ORE(g):2})();while(HACC>0.003){")
rep("addChunk(tmp.x+Math.cos(a)*0.25,tmp.y+0.15+r,tmp.z+Math.sin(a)*0.25,2,","addChunk(tmp.x+Math.cos(a)*0.25,tmp.y+0.15+r,tmp.z+Math.sin(a)*0.25,hmf,")
# ---- trucks: surface + water
rep("const trac=0.62*W*0.7,res=(loose?0.07:0.025)*W,P=cf.P*rf;let a;","const sfc=surf(TRK.x,TRK.z),wdp=waterD(TRK.x,TRK.z),trac=0.62*W*0.7,res=(sfc.r+Math.min(0.35,wdp*0.3))*W,P=cf.P*rf;let a;")
rep("TRK.v=Math.max(-cf.vrev,Math.min(cf.vmax,TRK.v+a*dt));","const pv0=TRK.v;TRK.v=Math.max(-cf.vrev,Math.min(cf.vmax,TRK.v+a*dt));{const vm=cf.vmax*sfc.vf*(wdp>0.5?0.5:1);if(TRK.v>vm)TRK.v=Math.max(vm,Math.min(TRK.v,pv0)-3*dt);if(wdp>0.15&&Math.abs(TRK.v)>0.5&&Math.random()<0.3)splash(TRK.x,T.sample(TRK.x,TRK.z)+wdp,TRK.z,Math.min(1,wdp))}")
# ---- registry
rep("const ACT={ex:true,dz:true,tr:true,sh:true,mt:true,gd:true},MORD=['ex','dz','tr','sh','mt','gd'];","const ACT={ex:true,dz:true,tr:true,sh:true,mt:true,gd:true},MORD=['ex','dz','tr','sh','mt','gd','dr','ch','pv','rl','pk'];")
rep("mt:'Maden kamyonu',gd:'Greyder'};","mt:'Maden kamyonu',gd:'Greyder',dr:'Sondaj makinesi',ch:'Şarj aracı',pv:'Asfalt finişeri',rl:'Silindir',pk:'Pikap'};")
rep("const MOBJ=()=>({ex,dz:DZ,tr:TRUCKS[0].TRK,sh:SH,mt:TRUCKS[1].TRK,gd:GD});","const MOBJ=()=>({ex,dz:DZ,tr:TRUCKS[0].TRK,sh:SH,mt:TRUCKS[1].TRK,gd:GD,dr:VEH.dr,ch:VEH.ch,pv:VEH.pv,rl:VEH.rl,pk:VEH.pk});")
rep("if(e.code==='Digit6')setMach('gd');if(e.code==='KeyX')blastStart();",
    "if(e.code==='Digit6')setMach('gd');{const dk={Digit7:'dr',Digit8:'ch',Digit9:'pv',Digit0:'rl',Minus:'pk'}[e.code];if(dk)setMach(dk)}if(e.code==='KeyX')blastStart();if(e.code==='KeyP')panStart();if(e.code==='KeyT'&&MACH==='dr')toggleHT();if(e.code==='KeyB'&&CAREER())(PNL.cur==='shop'?pnlClose():pnlShop());if(e.code==='KeyJ'&&CAREER())(PNL.cur==='tasks'?pnlClose():pnlTasks());if(e.code==='KeyK')(PNL.cur==='holes'?pnlClose():pnlHoles());if(e.code==='KeyL')(PNL.cur==='plant'?pnlClose():pnlPlant());if(e.code==='Escape')pnlClose();")
# ---- camera
rep("function updateCam(dt){const isG=MACH==='gd',","function updateCam(dt){const VV=VEH[MACH],isG=MACH==='gd',")
rep("if(cam.mode){if(isG){","if(cam.mode){if(VV){cPos.set(...VV.cab);VV.g.localToWorld(cPos);cLook.set(...VV.look);VV.g.localToWorld(cLook)}else if(isG){")
rep("const tx=isG?GD.x:","const tx=VV?VV.x:isG?GD.x:")
rep("tz=isG?GD.z:","tz=VV?VV.z:isG?GD.z:")
rep("ty=(isG?gdG.position.y+2.2:","ty=(VV?VV.g.position.y+VV.camY:isG?gdG.position.y+2.2:")
# ---- audio
rep("const isG=MACH==='gd',isD=MACH==='dz'||isG,isT=MACH==='tr'||MACH==='mt',isS=MACH==='sh',M_=curM(),rpm=Math.max(1,M_.rpm)",
    "const isG=MACH==='gd'||!!VEH[MACH],isD=MACH==='dz'||isG,isT=MACH==='tr'||MACH==='mt',isS=MACH==='sh',M_=curM(),rpm=Math.max(1,M_.rpm)")
rep("isG?Math.min(1,GD.pow*0.5):","isG?Math.min(1,(M_.pow||0)*0.5):")
rep("isG?Math.min(1,(GD.fpush*Math.abs(GD.v))/1.2e5):","isG?Math.min(1,((M_.fpush||0)*Math.abs(M_.v||0))/1.2e5+(MACH==='dr'&&VEH.dr.drilling?0.35:0)):")
s=re.sub(r"rn=Math\.max\(0,\(rpm-\(isS\?1000:isT\?TC\.idle:isD\?700:1050\)\)/\(isS\?800:isT\?TC\.rpmMax-TC\.idle:isD\?1100:800\)\)",
  "rn=Math.min(1.3,Math.max(0,(rpm-(isS?1000:isT?TC.idle:VEH[MACH]?VEH[MACH].idleR:isD?700:1050))/(isS?800:isT?TC.rpmMax-TC.idle:VEH[MACH]?VEH[MACH].maxR-VEH[MACH].idleR:isD?1100:800)))",s)
assert 'VEH[MACH].idleR' in s
# ---- hud
rep("function hud(){const VT=viewTruck();if(VT)useTruck(VT);const bv=VT?Bed.volume():0,isG=MACH==='gd',",
    "function hud(){const VT=viewTruck();if(VT)useTruck(VT);const bv=VT?Bed.volume():0,VV=VEH[MACH],isG=MACH==='gd',")
rep("$('lB').textContent=isS?'Kova':","$('lB').textContent=VV?vehLab(VV)[0]:isS?'Kova':")
rep("$('lF').textContent=isT?'Hız':","$('lF').textContent=VV?'Hız':isT?'Hız':")
rep("$('bMach').textContent='Makine: '+MNAME[MACH]+' (1-6)'","$('bMach').textContent='Makine: '+MNAME[MACH]")
rep("  if(isS){$('tB').textContent=SH.load","  if(VV){const L=vehLab(VV);$('tB').textContent=L[1];setBar(HB.gB,L[2]);$('tR').textContent=Math.round(VV.rpm)+' rpm';setBar(HB.gR,VV.rpm/VV.maxR);$('tL').textContent=Math.round(VV.pow*100)+'%';setBar(HB.gL,VV.pow);\n    $('tF').textContent=(Math.abs(VV.v)*3.6).toFixed(1)+' km/sa';setBar(HB.gF,Math.abs(VV.v)/VV.vmax);$('tI').textContent=VV.eng!==2?engTxt:L[3]}\n  else if(isS){$('tB').textContent=SH.load")
rep("    $('tI').textContent=TRK.eng!==2?engTxt:'Kasa açısı '+Math.round(TRK.tip*57.3)+'°'",
    "    $('tI').textContent=TRK.eng!==2?engTxt:'Zemin: '+surf(TRK.x,TRK.z).n+' · kasa '+Math.round(TRK.tip*57.3)+'°'")
# ---- touch UI
rep("  else if(MACH==='gd'){t.append(","  else if(VEH[MACH]){vehTouch(t,L,Rl)}\n  else if(MACH==='gd'){t.append(")
rep("m==='gd'?'Greyder: W/S gaz","VEH[m]?vehHelp(m):m==='gd'?'Greyder: W/S gaz")
# ---- applyMachines
rep("mt:$('mMt').checked,gd:$('mGd').checked};if(!Object.values(sel)","mt:$('mMt').checked,gd:$('mGd').checked,dr:$('mDr').checked,ch:$('mCh').checked,pv:$('mPv').checked,rl:$('mRl').checked,pk:$('mPk').checked};if(!Object.values(sel)")
rep("  if(!ACT.gd){hide([gdG,","  for(const k of VORD){if(ACT[k]){ACT[k]=false;activate(k)}}hideVeh();\n  if(!ACT.gd){hide([gdG,")
# ---- shake groups
rep("sh:{p:0,vp:0,r:0,vr:0,y:0,vy:0},mt:{p:0,vp:0,r:0,vr:0,y:0,vy:0},gd:{p:0,vp:0,r:0,vr:0,y:0,vy:0}};",
    "sh:{p:0,vp:0,r:0,vr:0,y:0,vy:0},mt:{p:0,vp:0,r:0,vr:0,y:0,vy:0},gd:{p:0,vp:0,r:0,vr:0,y:0,vy:0}};for(const id of VORD)SHK[id]={p:0,vp:0,r:0,vr:0,y:0,vy:0};")
rep("const G={ex:chassis,dz:dzG,tr:TRUCKS[0].truck,sh:shG,mt:TRUCKS[1].truck,gd:gdG};","const G=MGRP();",cnt=2)
# ---- init
rep("dzPose();shPose();gdPose();v15Init();","dzPose();shPose();gdPose();v15Init();v16Init();")
rep("CUTACC=CUTMF=0;delivered=0;v15Init();","CUTACC=CUTMF=0;delivered=0;v15Init();v16Reset();")
# ---- HTML
rep('<span class="tag">prototip v0.15</span>','<span class="tag">prototip v0.16</span>')
rep('<div class="idle" id="tI">Otomatik rölanti</div>','<div class="idle" id="tI">Otomatik rölanti</div>\n  <div id="eco"></div>')
rep('<h1>Ekskavatör · toprak fiziği</h1>','<h1>İş makinesi · altın madeni</h1>')
rep('<button id="bBlast">💥 Patlat (X)</button>','<button id="bBlast">💥 Patlat (X)</button>\n  <button id="bPan">🥘 Tava (P)</button>\n  <button id="bSell" class="car">💰 Altın sat</button>\n  <button id="bShop" class="car">🏪 Mağaza (B)</button>\n  <button id="bTasks" class="car">📋 Görevler (J)</button>\n  <button id="bPlant">🏭 Tesis (L)</button>\n  <button id="bHoles">🔬 Sondaj (K)</button>')
rep('<div id="toast"></div>','<div id="pnl" class="pnl"><button id="pnlX" aria-label="Kapat">✕</button><div id="pnlB"></div></div>\n<div id="panv" class="panv"><canvas id="panc" width="180" height="180"></canvas><div>Tava çalkalanıyor…</div></div>\n<div id="toast"></div>')
rep('.hidden{display:none}','.hidden{display:none}\n#eco{font:600 14px Barlow,sans-serif;color:var(--ink);border-top:1px solid rgba(255,255,255,.12);padding-top:6px}#eco:empty{display:none}#eco b{color:var(--y)}#eco span{font-weight:500;font-size:13px;color:var(--mut)}\n.pnl{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);width:min(560px,calc(100vw - 20px));max-height:calc(100vh - 90px);overflow:auto;background:rgba(20,20,23,.96);border-radius:14px;padding:16px 18px;display:none;z-index:12}.pnl.on{display:block}\n.pnl h2{margin:0 0 6px;font:700 26px "Barlow Condensed",sans-serif;color:var(--y)}.pnl h3{margin:12px 0 6px;font:700 17px "Barlow Condensed",sans-serif}.pnl .mut{color:var(--mut);margin:4px 0 8px}\n.pnl .row{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid rgba(255,255,255,.08)}.pnl .row small{color:var(--mut)}.pnl .row button{min-height:38px;background:var(--y);color:#1d1d20;white-space:nowrap}.pnl .row button:disabled{background:#3a3a40;color:#888}.pnl .own{color:#7cbf5a;font-weight:600;white-space:nowrap}\n#pnlX{position:sticky;top:0;float:right;min-height:36px;padding:0 12px}\n.task{padding:8px 10px;border-radius:8px;margin:4px 0;background:rgba(255,255,255,.04)}.task.done{opacity:.55}.task.cur{background:rgba(242,179,26,.16);border-left:3px solid var(--y)}.task small{color:var(--mut)}\n.log{display:flex;gap:1px;margin:4px 0}.log i{display:block;width:12px;height:12px;border-radius:2px}\n.panv{position:fixed;left:50%;top:44%;transform:translate(-50%,-50%);display:none;text-align:center;background:rgba(20,20,23,.85);padding:12px;border-radius:14px;z-index:11;font:600 14px Barlow,sans-serif}.panv.on{display:block}\nbody.career #bDump,body.career #bReset{display:none}body:not(.career) .car{display:none}#bPan,#bBlast{display:none}\n.modes{display:flex;gap:10px;flex-wrap:wrap;margin:6px 0 10px}.modes button{flex:1 1 180px;min-height:54px;font-size:16px}\n.story{color:var(--mut);margin:6px 0}')
rep('body.mobile #bCam,body.mobile #bSnd,body.mobile #bReset{display:none}','body.mobile #bCam,body.mobile #bSnd,body.mobile #bReset,body.mobile #bDump{display:none}body.mobile #eco{font-size:12px}')
rep('<div class="msel" id="msel"><h3>Sahaya çıkacak makineleri seç</h3>',
 '<div class="msel" id="msel"><h3>Oyun modu</h3><div class="modes"><button id="bCar" class="pri">⛏ Kariyer: Altın madeni</button><button id="bCont" class="hidden">▶ Kariyere devam et</button></div>\n    <p class="story">Kariyer: nehir kıyısında tava ile altın ara, sat, makine ve tesis al. Sonra doğudaki kaya platoda sondajla cevheri bul, patlat, kır, liçle, külçe dök. İlerleme tarayıcıya kaydedilir.</p>\n    <h3>Serbest mod: sahaya çıkacak makineler</h3>')
rep('<label><input type="checkbox" id="mGd" checked> Greyder (140 sınıfı, 17 t)</label>',
 '<label><input type="checkbox" id="mGd" checked> Greyder (140 sınıfı, 17 t)</label>\n    <label><input type="checkbox" id="mDr" checked> Sondaj makinesi</label>\n    <label><input type="checkbox" id="mCh" checked> Şarj aracı</label>\n    <label><input type="checkbox" id="mPv"> Asfalt finişeri</label>\n    <label><input type="checkbox" id="mRl"> Silindir</label>\n    <label><input type="checkbox" id="mPk" checked> Pikap</label>')
rep('<div style="margin-top:14px;text-align:right"><button id="bGo" class="pri">Başla</button></div>','<div style="margin-top:14px;text-align:right"><button id="bGo">Serbest modda başla</button></div>')
rep('<div><h3>Genel</h3><ul><li><kbd>1</kbd>-<kbd>6</kbd>Ekskavatör / dozer / kamyon / shovel / maden kamyonu / greyder</li><li><kbd>X</kbd>Üst basamakta patlatma (makineler 26 m uzakta olmalı)</li>',
 '<div><h3>Sondaj (7)</h3><ul><li><kbd>W</kbd><kbd>S</kbd><kbd>A</kbd><kbd>D</kbd>Sür</li><li><kbd>R</kbd><kbd>F</kbd>Direği kaldır / yatır</li><li><kbd>Space</kbd>Del (basılı tut)</li><li><kbd>T</kbd>Patlatma deliği / arama sondajı</li><li><kbd>K</kbd>Sondaj sonuçları</li></ul></div>\n    <div><h3>Şarj (8) · Finişer (9) · Silindir (0) · Pikap (-)</h3><ul><li><kbd>Space</kbd>Şarj: yakındaki deliği doldur</li><li><kbd>F</kbd>/<kbd>R</kbd>Finişer tablası indir / kaldır</li><li><kbd>P</kbd>Tava (suyun kenarında)</li><li><kbd>X</kbd>Dolu delikleri ateşle</li></ul></div>\n    <div><h3>Genel</h3><ul><li><kbd>1</kbd>-<kbd>0</kbd>, <kbd>-</kbd>Makine seç</li><li><kbd>B</kbd>Mağaza · <kbd>J</kbd>Görevler · <kbd>L</kbd>Tesis</li>')
open(p,'w').write(s);print('html+js patched')
s=open(p).read()
def rep2(a,b,cnt=1):
    global s
    n=s.count(a);assert n==cnt,(n,a[:100]);s=s.replace(a,b)
rep2("$('bGo').onclick=start;","$('bGo').onclick=()=>startMode('free');")
rep2("const r=el.getBoundingClientRect();cx=r.left+r.width/2;cy=r.top+r.height/2;if(!started)start();","const r=el.getBoundingClientRect();cx=r.left+r.width/2;cy=r.top+r.height/2;if(!started)return;")
rep2("if(!started)start()});","});")
open(p,'w').write(s);print('extra ok')
s=open(p).read()
s=s.replace("#mmap{position:fixed;inset:auto;right:14px;bottom:72px;","#mmap{position:fixed;inset:auto;right:14px;bottom:130px;")
open(p,'w').write(s)
s=open(p).read()
a=s.index('<div class="msel" id="msel">');b=s.index('<button id="bGo">Serbest modda başla</button></div>')+len('<button id="bGo">Serbest modda başla</button></div>')
blk=s[a:b];s=s[:a]+s[b:]
i=s.index('<section id="help" class="help">')+len('<section id="help" class="help">')
s=s[:i]+'\n  <h2>İş Makinesi Simülatörü</h2>\n  '+blk+'\n  <h2 style="margin-top:18px">Kontroller</h2>'+s[i:].replace('\n  <h2>Kontroller</h2>','',1)
s=s.replace("body.mobile #mmap{inset:auto;left:8px;top:144px;width:84px;height:84px}","body.mobile #mmap{inset:auto;right:8px;top:96px;width:84px;height:84px}")
s=s.replace(".msel{margin-top:12px;}",".msel{margin-top:4px;}")
open(p,'w').write(s)

s=open(p).read()
a=s.index('<div class="tip">')+len('<div class="tip">');b=s.index('</div>',a)
s=s[:a]+'Kariyer: nehir kıyısında pikapla dur, P ile tava çalkala; altını sat, yıkama tesisi kur, ekskavatörle çakılı bunkere dök. Doğudaki gri kaya platoda sondaj makinesiyle arama sondajı yap (T), sonuçlara bak (K). Cevherin üstüne patlatma deliği del, şarj aracıyla doldur (Space), makineleri 30 m uzaklaştır ve X ile ateşle. Cevheri güneydeki tesis bunkerine dök. Tekerlekli araçlar toprak yolda yavaş: finişerle asfalt dök, silindirle sıkıştır. Nehirden kanal açarsan su akar; derin çukura yeraltı suyu sızar, pompa ile boşalt.'+s[b:]
open(p,'w').write(s)
