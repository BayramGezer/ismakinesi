p='/home/claude/ekskavator/index.html';s=open(p).read()
def rep(a,b,cnt=1):
    global s
    n=s.count(a)
    assert n>=1,('MISSING',a[:120])
    assert n==cnt,(n,cnt,a[:120])
    s=s.replace(a,b)
P='/home/claude/ekskavator/parts/'
rep("/* ---------- Makine seçimi ve motorlar ---------- */",open(P+'v20.js').read()+"\n/* ---------- Makine seçimi ve motorlar ---------- */")
rep("var WET=null,","var DIGK=(()=>{try{const v=parseFloat(localStorage.getItem('ism_digk'));return v>0?v:1.3}catch(e){return 1.3}})(),LI=null,SHVN=9,WET=null,")
rep("function flK","function flK",0) if False else None
s=s.replace("/* ---------- Heightfield ---------- */","function flK(k){return T.c[k]<0.5&&LI&&LI[k]>T.b[k]?LI[k]:T.b[k]}\n/* ---------- Heightfield ---------- */",1)
# HF: intact top tracking
rep("touch(k){const j=(k/this.nx)|0;","touch(k){if(this===T&&LI&&this.c[k]<0.5&&this.h[k]<=LI[k]+0.012){this.c[k]=1;LI[k]=-1e9}const j=(k/this.nx)|0;")
rep("if(ws[q]>0.2){if(this.c[k]>0.5)this.m[k]=mf;this.c[k]=0;","if(ws[q]>0.2){if(this.c[k]>0.5){this.m[k]=mf;if(this===T&&LI)LI[k]=this.h[k]-a}this.c[k]=0;")
rep("this.m[lo])*Math.min(1,m/0.1);this.c[lo]=0;return true}","this.m[lo])*Math.min(1,m/0.1);if(this===T&&LI&&this.c[lo]>0.5)LI[lo]=h[lo]-m;this.c[lo]=0;return true}")
rep("const m=Math.min((ad-lim)*0.4,h[hi]-this.b[hi]);","const m=Math.min((ad-lim)*0.4,h[hi]-(this===T&&LI&&this.c[hi]<0.5&&LI[hi]>this.b[hi]?LI[hi]:this.b[hi]));")
rep("T.c[k]=0;T.m[k]=0.2;","T.c[k]=0;if(LI)LI[k]=-1e9;T.m[k]=0.2;")
rep("T.c[k]=0;T.m[k]=code;","T.c[k]=0;if(LI)LI[k]=-1e9;T.m[k]=code;")
rep("{T.m[k]=T.matF(k);T.c[k]=0}","{T.m[k]=T.matF(k);T.c[k]=0;if(LI)LI[k]=-1e9}")
# cut floors: loose material is cut only down to the intact surface beneath it
for a in ["Math.max(_p1.y,T.b[k])"]: rep(a,"Math.max(_p1.y,flK(k))",3)
rep("Math.max(ty,T.b[k]),rem=hs-tgt;if(rem<=0)return;","Math.max(ty,flK(k)),rem=hs-tgt;if(rem<=0)return;")
s=s.replace("const tgt=Math.max(ty,flK(k)),rem=hs-tgt;if(rem<=0)return;\n    // sağlam","let tgt=Math.max(ty,flK(k)),rem=hs-tgt;if(rem<=0)return;\n    // kova sırtı gevşek toprağa gömülüyse yalnızca süpürdüğü kadarını iter (durduğu yerde delik açmaz)\n    if(!tooth&&T.c[k]<0.5){const lim=Math.max(0,SHVN)*dt*1.4+0.002;if(rem>lim){const ex_=rem-lim;rem=lim;tgt=hs-rem;CUT.V+=ex_*DX*DX*0.2;CUT.S+=ex_*DX*DX*0.2*30e3}}\n    // sağlam",1)
assert "let tgt=Math.max(ty,flK(k))" in s
rep("Math.max(ty,T.b[k])","Math.max(ty,flK(k))")
rep("    if(tooth&&T.c[k]>0.5&&atk<0.25){","    const up_=tooth&&vy>0.35*Math.hypot(vx,vy,vz);\n    if(tooth&&T.c[k]>0.5&&atk<0.25&&!up_){")
rep("if(tooth&&T.c[k]>0.5&&hs-ty<0.035){","if(tooth&&!up_&&T.c[k]>0.5&&hs-ty>1.6){const pv=0.3*DX*DX;CUT.V+=pv;CUT.S+=pv*sigAt(k)*3;return}\n    if(tooth&&T.c[k]>0.5&&hs-ty<0.035){")
rep("if(!tooth){const k=T.near(tmp.x,tmp.z);if(k<0)return;if(pt.n){_l.copy(pt.n).transformDirection(frame.matrixWorld);","if(!tooth){const k=T.near(tmp.x,tmp.z);if(k<0)return;SHVN=9;if(pt.n){_l.copy(pt.n).transformDirection(frame.matrixWorld);SHVN=vx*_l.x+vy*_l.y+vz*_l.z;")
rep("T.c[k]>0.5)m=Math.min(m,tmp.y-T.h[k]","itop(k)>-1e8)m=Math.min(m,tmp.y-itop(k)",2)
rep("T.c[k]>0.5)m=Math.min(m,_p1.y-T.h[k]","itop(k)>-1e8)m=Math.min(m,_p1.y-itop(k)",4)
rep("mag=1.3*A*sig*","mag=DIGK*A*sig*")
# frame + menu glue
rep("v19Frame(dt);ngFrame(dt);","v19Frame(dt);ngFrame2(dt);")
rep("$('bMach').onclick=nextMach;","")
rep("$('bMach').textContent='Makine: '+MNAME[MACH];","$('bMach').textContent='🚜 '+MNAME[MACH]+' ▾';")
rep("function toggleNight(){NG.on=!NG.on;","function toggleNight(){NG.on=!NG.on;for(const k of MORD)LT.hd[k]=NG.on;")
rep("function setMach(m){if(!ACT[m])return;","function setMach(m){if(!ACT[m])return;menuClose&&menuClose();")
rep("wb.onclick=()=>{walkToggle();cv.focus()};t.append(wb)}","wb.onclick=()=>{walkToggle();cv.focus()};t.append(wb);const lb=document.createElement('button');lb.textContent='💡';if(LT.hd[MACH])lb.className='on';lb.onclick=()=>{toggleHead();touchUI()};const bb=document.createElement('button');bb.textContent='🚨';if(LT.bc[MACH])bb.className='on';bb.onclick=()=>{toggleBeacon();touchUI()};t.append(lb,bb)}")
rep("<li><kbd>Enter</kbd>Makineden in / bin</li>","<li><kbd>Enter</kbd>Makineden in / bin</li><li><kbd>U</kbd>Farlar · <kbd>I</kbd> döner tepe lambası</li><li>Alt çubuk: 🚜 Makine, ⚙ Araç (ışıklar, motor, kamera), 💼 İş, ☰ Ayarlar</li>")
rep('<span class="tag">prototip v0.19</span>','<span class="tag">prototip v0.20</span>')
open(p,'w').write(s);print('p20 ok')
