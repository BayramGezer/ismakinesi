p='/home/claude/ekskavator/index.html';s=open(p).read()
def rep(a,b,cnt=1):
    global s
    n=s.count(a);assert n==cnt,(n,cnt,a[:120]);s=s.replace(a,b)
P='/home/claude/ekskavator/parts/'
# --- yükseklik alanı: dökülen malzeme gevşek katman olur, sıkışma çarpanı karışır (kütle korunur)
rep("for(let q=0;q<4;q++){const k=ks[q],a=dh*ws[q];this.h[k]+=a;if(ws[q]>0.2){if(this.c[k]>0.5){this.m[k]=mf;if(this===T&&LI)LI[k]=this.h[k]-a}this.c[k]=0;this.cp[k]*=0.5}this.m[k]+=(mf-this.m[k])*Math.min(1,a/0.12)}",
    "for(let q=0;q<4;q++){const k=ks[q],a=dh*ws[q];if(a<=0)continue;if(this===T&&LD){if(this.c[k]>0.5){LI[k]=this.h[k];this.c[k]=0;this.m[k]=mf;LD[k]=1;this.h[k]+=a}else{if(LI[k]<-1e8)LI[k]=Math.min(this.h[k],this.h0[k]);const L0=Math.max(0,this.h[k]-itopL(k)),M0=L0*rhoL(this.m[k])*LD[k],mN=L0>1e-4?this.m[k]+(mf-this.m[k])*Math.min(1,a/0.12):mf;this.h[k]+=a;this.m[k]=mN;LD[k]=(M0+a*rhoL(mf))/((L0+a)*rhoL(mN))}if(ws[q]>0.2)this.cp[k]*=0.5;continue}\n      this.h[k]+=a;if(ws[q]>0.2){if(this.c[k]>0.5){this.m[k]=mf;if(this===T&&LI)LI[k]=this.h[k]-a}this.c[k]=0;this.cp[k]*=0.5}this.m[k]+=(mf-this.m[k])*Math.min(1,a/0.12)}")
rep("const m=Math.min((ad-lim)*0.4,h[hi]-(this===T&&LI&&this.c[hi]<0.5&&LI[hi]>this.b[hi]?LI[hi]:this.b[hi]));if(m<=1e-5)return false;\n    h[hi]-=m;h[lo]+=m;this.touch(hi);this.touch(lo);const mh=this.c[hi]>0.5?this.matF(hi):this.m[hi];if(this.c[lo]>0.5)this.m[lo]=mh;else this.m[lo]+=(mh-this.m[lo])*Math.min(1,m/0.1);if(this===T&&LI&&this.c[lo]>0.5)LI[lo]=h[lo]-m;this.c[lo]=0;return true}",
    "const m=Math.min((ad-lim)*(this===T&&WET?_PR.mob:0.4),h[hi]-(this===T&&LI&&this.c[hi]<0.5&&LI[hi]>this.b[hi]?LI[hi]:this.b[hi]));if(m<=1e-5)return false;\n    const mh=this.c[hi]>0.5?this.matF(hi):this.m[hi];let add=m;\n    if(this===T&&LD){add=m*(this.c[hi]>0.5?swOf(mh):LD[hi]);if(this.c[lo]>0.5){LI[lo]=h[lo];LD[lo]=1;this.c[lo]=0;this.m[lo]=mh}else{if(LI[lo]<-1e8)LI[lo]=Math.min(h[lo],this.h0[lo]);const L0=Math.max(0,h[lo]-itopL(lo)),M0=L0*rhoL(this.m[lo])*LD[lo],mN=L0>1e-4?this.m[lo]+(mh-this.m[lo])*Math.min(1,add/0.1):mh;this.m[lo]=mN;LD[lo]=(M0+add*rhoL(mh))/((L0+add)*rhoL(mN))}h[hi]-=m;h[lo]+=add;this.touch(hi);this.touch(lo);return true}\n    h[hi]-=m;h[lo]+=add;this.touch(hi);this.touch(lo);if(this.c[lo]>0.5)this.m[lo]=mh;else this.m[lo]+=(mh-this.m[lo])*Math.min(1,add/0.1);if(this===T&&LI&&this.c[lo]>0.5&&!LD)LI[lo]=h[lo]-add;this.c[lo]=0;return true}")
rep("function reposeT(k){const w=WET[wq(k)];","function reposeTold(k){const w=WET[wq(k)];")
rep("touch(k){if(this===T&&LI&&this.c[k]<0.5&&this.h[k]<=LI[k]+0.012){this.c[k]=1;LI[k]=-1e9}","touch(k){if(this===T&&LI&&this.c[k]<0.5&&this.h[k]<=LI[k]+0.012){const L=this.h[k]-LI[k];if(L>0&&LD)this.h[k]=LI[k]+L*rhoL(this.m[k])*LD[k]/rhoBank(k,LI[k]);this.c[k]=1;LI[k]=-1e9;if(LD)LD[k]=1}")
rep("function flK(k){return T.c[k]<0.5&&LI&&LI[k]>T.b[k]?LI[k]:T.b[k]}","function flK(k){if(T.c[k]<0.5&&LI&&LI[k]<-1e8)LI[k]=Math.min(T.h[k],T.h0[k]);return T.c[k]<0.5&&LI&&LI[k]>T.b[k]?LI[k]:T.b[k]}")
rep("const sigAt=k=>{const m=T.mat(k);return SIG[m]*(1+(m==='loose'?4:1.8)*T.cp[k])};","const sigAt=k=>digSig(k);")
rep("(T.c[k]>0.5?SWELL:1)","cutMul(k)",4)
rep("(intact?SWELL:1)","cutMul(k)")
rep("*DX*DX*SWELL","*DX*DX*swK(k)",3)
rep("nh=vb+L*1.12","nh=vb+L*swOf(mf)")
# ripper: sağlam zemini yerinde gevşetir (kabarır), toprak kaybolmaz
rep("if(depth>0.05){if(T.c[k]>0.5){T.m[k]=T.matF(k);T.c[k]=0;if(LI)LI[k]=-1e9}T.h[k]-=0.015*v*dt*10;_p2.set(-3.4,0,0.55);dzG.localToWorld(_p2);T.deposit(_p2.x,_p2.z,0.004*v*dt*10,T.m[k]);_p2.set(-3.4,0,-0.55);dzG.localToWorld(_p2);T.deposit(_p2.x,_p2.z,0.004*v*dt*10,T.m[k]);T.touch(k)}",
    "if(depth>0.05&&T.c[k]>0.5&&v>0.05){const mf=T.matF(k),dd=Math.min(depth,0.9);T.m[k]=mf;T.c[k]=0;LI[k]=T.h[k]-dd;LD[k]=1;T.h[k]+=dd*(swOf(mf)-1);T.cp[k]=0;T.touch(k)}")
# eski iz fonksiyonu devre dışı (yenisi v25'te), yüzey: eski -> surfBase
rep("function trackRuts(X0,Z0,yaw,gauge,half,vl,vr,dt,w){","function trackRutsOld(X0,Z0,yaw,gauge,half,vl,vr,dt,w){")
rep("function surf(x,z){if(LBD.on","function surfBase(x,z){if(LBD.on")
rep("trackRuts(ex.x,ex.z,ex.yaw,1.15*EXSC,1.8*EXSC,","trackRutsEx(")
rep("DZ.trk.r,dt,0.61)","DZ.trk.r,dt,0.61,DZ.M)")
rep("SH.v.r,dt*2.2,1.0)","SH.v.r,dt,1.0,540e3)")
rep("dt*(v.M/20000),v.track?0.5:0.35)","dt,v.track?0.6:0.35,v.M+(v.load||0)*1600)")
rep("GD.v,GD.v,dt,0.46)","GD.v,GD.v,dt,0.46,GD.M)",2)
rep("cf.rutW)","cf.rutW,cf.m0+Bed.volume()*1700)")
# topaklar kesilen hacimden çıkar (fazladan toprak oluşmaz)
rep("if(tooth&&wasI&&CLODB>=1&&Math.random()<Math.min(0.5,rem*2.2+(sod?0.25:0))){CLODB--;const ci=addChunk(wx,Math.max(ty,tgt)+0.2,wz,mf,vx*0.35+(Math.random()-.5)*0.8,0.6+Math.random()*1.2,vz*0.35+(Math.random()-.5)*0.8,0.08+Math.random()*0.1,0);",
    "if(tooth&&wasI&&CLODB>=1&&CUTACC>0.06&&Math.random()<Math.min(0.5,rem*2.2+(sod?0.25:0))){CLODB--;const ci=addChunk(wx,Math.max(ty,tgt)+0.2,wz,mf,vx*0.35+(Math.random()-.5)*0.8,0.6+Math.random()*1.2,vz*0.35+(Math.random()-.5)*0.8,0.08+Math.random()*0.1,0);if(ci>=0){const cv=Math.min(CUTACC,DM.v[ci]),f=1-cv/CUTACC;CUTACC-=cv;CUTMF*=f;CUTZ*=f;CUTW*=f}")
rep("_p1.y-=0.15;const r=0.24+Math.random()*0.06;","_p1.y-=0.15;const r=rVol(0.11);")
# defter: bilerek çıkan/giren malzeme
rep("if(Math.abs(X[i])>SIZE/2-0.3||Math.abs(Z[i])>SIZE/2-0.3||Y[i]<-8){killChunk(i);continue}","if(Math.abs(X[i])>SIZE/2-0.3||Math.abs(Z[i])>SIZE/2-0.3||Y[i]<-40){ledAdd('harita dışı',-DM.v[i]*rhoL(DM.mf[i]));killChunk(i);continue}")
rep("function feed(id,v,mf){","function feed(id,v,mf){ledAdd('tesis girişi',-v*rhoL(mf));")
# kazı kuvveti: dişlerin kama kuvveti hidroliğe; kova yükü gerçek gevşek yoğunlukla
rep("if(!ham)for(const t of TEETH)proc(t,bkG,true);","if(!ham){const v0=CUT.V,s0=CUT.S;tdReset();for(let ti=0;ti<TEETH.length;ti++){TDI=ti;proc(TEETH[ti],bkG,true)}TDI=-1;CUT.V=v0;CUT.S=s0;toothForces(dt)}else CUTFS.set(0,0,0);")
rep("const cutK=(k,ty,vx,vy,vz,tooth,wx,wy,wz,atk=1)=>{const hs=T.h[k];if(ty>=hs)return;","const cutK=(k,ty,vx,vy,vz,tooth,wx,wy,wz,atk=1)=>{const hs=T.h[k];if(ty>=hs)return;if(tooth&&TDI>=0){const dd=hs-ty;if(dd>TDR.d[TDI]){TDR.d[TDI]=dd;TDR.k[TDI]=k}}")
rep("atk=sp<0.02?0:(vx*_td.x+vy*_td.y+vz*_td.z)/sp}","atk=sp<0.02?0:(vx*_td.x+vy*_td.y+vz*_td.z)/sp;if(TDI>=0){TDR.vx[TDI]=vx;TDR.vy[TDI]=vy;TDR.vz[TDI]=vz}}")
rep("Fs.multiplyScalar(mag)}","Fs.multiplyScalar(mag)}\n  Fs.addScaledVector(CUTFS,DIGK);mag=Fs.length();")
rep("const lm=ex.load*LOOSE_DENS","const lm=ex.load*rhoL(ex.mf||0)")
# zorluk: 1.0 = fiziksel değerler
rep("var DIGK=(()=>{try{const v=parseFloat(localStorage.getItem('ism_digk'));return v>0?v:1.3}catch(e){return 1.3}})()","var DIGK=(()=>{try{const v=parseFloat(localStorage.getItem('ism_digk2'));return v>0?v:1.0}catch(e){return 1.0}})()")
rep("function digName(v){return v<0.95?'Çok yumuşak':v<1.15?'Kolay':v<1.45?'Normal':v<1.85?'Sert':'Çok sert'}","function digName(v){return v<0.7?'Çok yumuşak':v<0.9?'Kolay':v<1.12?'Gerçekçi':v<1.5?'Sert':'Çok sert'}")
rep("r.type='range';r.min='0.8';r.max='2.2';","r.type='range';r.min='0.5';r.max='2';")
# devrilme: ön kenar etrafında dönme
rep("    _lp.set(-dc*L,-0.04,ds*L);_lv.copy(_lp).applyQuaternion(_lq);_lp.sub(_lv).applyQuaternion(chassis.quaternion);chassis.position.add(_lp);chassis.quaternion.multiply(_lq)}\n  upper.rotation.y=ex.swing;",
    "    _lp.set(-dc*L,-0.04,ds*L);_lv.copy(_lp).applyQuaternion(_lq);_lp.sub(_lv).applyQuaternion(chassis.quaternion);chassis.position.add(_lp);chassis.quaternion.multiply(_lq)}\n  if(ex.tip>1e-4){const dc=Math.cos(ex.swing),ds=Math.sin(ex.swing),L=EXSC*Math.min(2.3/Math.max(1e-3,Math.abs(dc)),1.62/Math.max(1e-3,Math.abs(ds)));_la.set(ds,0,dc);_lq.setFromAxisAngle(_la,-ex.tip);\n    _lp.set(dc*L,-0.04,-ds*L);_lv.copy(_lp).applyQuaternion(_lq);_lp.sub(_lv).applyQuaternion(chassis.quaternion);chassis.position.add(_lp);chassis.quaternion.multiply(_lq)}\n  upper.rotation.y=ex.swing;")
rep("function v22Step(dt){v23Step(dt);","function v22Step(dt){v23Step(dt);v25Step(dt);")
rep("buildWorld();swampBuild();h0Sync();VB&&ovReset();","buildWorld();swampBuild();h0Sync();VB&&ovReset();if(LD){LD.fill(1);liInit()}",2)
rep("T.h[k]=nh;T.c[k]=0;if(LI)LI[k]=-1e9;T.m[k]=0.2;","T.h[k]=nh;T.c[k]=0;LI[k]=nh;LD[k]=1;T.m[k]=0.2;")
rep("T.h[k]=bot+stay;T.b[k]=Math.min(T.b[k],bot-0.02);T.c[k]=0;if(LI)LI[k]=-1e9;T.m[k]=code;",
    "const _it=itopL(k),mR=T.c[k]>0.5?bankCol(k,top)-bankCol(k,bot):Math.max(0,top-Math.max(bot,_it))*rhoL(T.m[k])*LD[k]+Math.max(0,bankCol(k,Math.max(bot,_it))-bankCol(k,bot));\n      T.h[k]=bot+stay;T.b[k]=Math.min(T.b[k],bot-0.02);T.c[k]=0;LI[k]=bot;T.m[k]=code;LD[k]=Math.max(0.5,Math.min(swOf(code)*1.05,mR*(1-tf)/(stay*rhoL(code))));")
rep("function frame(now){","function frame(now){const _f0=performance.now();")
rep("  while(acc>=H&&n<8){step(H);acc-=H;n++}if(n>=8)acc=0;","  const _ps=performance.now();while(acc>=H&&n<8){step(H);acc-=H;n++}if(n>=8)acc=0;const _pms=performance.now()-_ps;")
rep("renderer.render(scene,camera);shakeOff();","renderer.render(scene,camera);shakeOff();perfAdd(performance.now()-_f0,_pms);fizUpd();")
rep('<button id="bReset">Araziyi sıfırla</button>','<button id="bReset">Araziyi sıfırla</button>\n  <button id="bFiz">🔬 Fizik paneli (F9)</button>\n  <button id="bRight">⤴ Makineyi doğrult</button>')
rep("ay=mkMenu('ayar','☰ Ayarlar ▾',['bSnd','bHelp','bQR','bReset']);","ay=mkMenu('ayar','☰ Ayarlar ▾',['bSnd','bHelp','bQR','bReset','bFiz','bRight']);")
rep("addEventListener('keydown',e=>{keys[e.code]=true;","addEventListener('keydown',e=>{keys[e.code]=true;if(e.code==='F9'&&!e.repeat){e.preventDefault();fizToggle()}")
rep('<span class="tag">prototip v0.24.1</span>','<span class="tag">prototip v0.25</span>')
rep("/* ---------- Makine seçimi ve motorlar ---------- */",open(P+'v25.js').read()+"\n"+open(P+'v25b.js').read()+"\n/* ---------- Makine seçimi ve motorlar ---------- */")
open(p,'w').write(s);print('p28 ok')
