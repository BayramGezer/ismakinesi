p='/home/claude/ekskavator/index.html';s=open(p).read()
def rep(a,b,cnt=1):
    global s
    n=s.count(a)
    assert n==cnt,(n,cnt,a[:120])
    s=s.replace(a,b)
# dokunmatik orta çubuk: yalnızca sürüş/çalışma kontrolleri; ayarlar üstteki menülerde
rep("if(WALK.on){walkTouch(t,L,Rl);return}{const wb=document.createElement('button');wb.textContent='🚶 İn';wb.onclick=()=>{walkToggle();cv.focus()};t.append(wb);const lb=document.createElement('button');lb.textContent='💡';if(LT.hd[MACH])lb.className='on';lb.onclick=()=>{toggleHead();touchUI()};const bb=document.createElement('button');bb.textContent='🚨';if(LT.bc[MACH])bb.className='on';bb.onclick=()=>{toggleBeacon();touchUI()};t.append(lb,bb)}\n  {const m=curM(),eb=document.createElement('button');eb.textContent=m.eng===2?'Motor ■':m.eng===1?'Marş…':'Motor ▶';if(m.eng===2)eb.className='on';eb.onclick=()=>toggleEngine();\n   const cb=document.createElement('button');cb.textContent=cam.mode?'Dış kamera':'Kabin';if(cam.mode)cb.className='on';cb.onclick=()=>{toggleCam();touchUI()};t.append(eb,cb)}",
    "if(WALK.on){walkTouch(t,L,Rl);return}")
rep("    const tl=document.createElement('button');tl.textContent=ex.tool==='bucket'?'Kova':'Kırıcı';tl.onclick=()=>{setTool(ex.tool==='bucket'?'hammer':'bucket');touchUI()};t.append(tl);\n","")
rep("const ab=document.createElement('button');ab.textContent='Oto bıçak';if(DZ.auto)ab.className='on';ab.onclick=dzAuto;t.append(ab,holdBtn('Ripper ▼','rpD')","t.append(holdBtn('Ripper ▼','rpD')")
rep("t.append(holdBtn('Del','hit'));const b=document.createElement('button');b.textContent=VEH.dr.htype==='ex'?'Arama':'Patlatma';b.onclick=toggleHT;t.append(b);","t.append(holdBtn('Del','hit'));")
rep("else if(MACH==='pk'){const b=document.createElement('button');b.textContent='Tava';b.onclick=panStart;t.append(b);Rl.textContent='—'}","else if(MACH==='pk'){Rl.textContent='—'}")
rep("mk('🚜 Bin',walkToggle);","")
# üst menüde telefonda da kamera ve ses görünsün; ataşman ve kamera araç menüsünde
rep("body.mobile .dd .menu{","body.mobile .dd .menu #bCam,body.mobile .dd .menu #bSnd,body.mobile .dd .menu #bReset{display:block}body.mobile .dd .menu{")
open(p,'w').write(s);print('p21 ok')
