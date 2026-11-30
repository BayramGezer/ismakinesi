# v0.33: teknik çizim modu
P='/home/claude/ekskavator/parts/';p='/home/claude/ekskavator/index.html';s=open(p).read()
def rep(a,b,cnt=1):
    global s
    n=s.count(a)
    assert n==cnt,(a[:90],n)
    s=s.replace(a,b)
rep("renderer.render(scene,camera);shakeOff();","if(!bpRender(dt))renderer.render(scene,camera);shakeOff();")
rep("mkMenu('ayar','☰ Ayarlar ▾',['bSave',","mkMenu('ayar','☰ Ayarlar ▾',['bSave','bBP',")
rep('<button id="bSave">💾 Kaydet / Yükle (F6)</button>','<button id="bSave">💾 Kaydet / Yükle (F6)</button>\n  <button id="bBP">📐 Teknik çizim modu (F7)</button>')
rep("if(e.code==='F6'){e.preventDefault();PNL.cur==='save'?pnlClose():pnlSave()}","if(e.code==='F6'){e.preventDefault();PNL.cur==='save'?pnlClose():pnlSave()}if(e.code==='F7'){e.preventDefault();bpSet(!BP.on)}")
rep(">prototip v0.32<",">prototip v0.33<")
# uygulama (iOS) içinde dosyaya aktarma: paylaşım menüsü (Dosyalar'a kaydet, AirDrop…)
rep("const blob=await svGz(svEnc(o));","const blob=await svGz(svEnc(o));\n  if(window.__nativeSave){try{await window.__nativeSave(name,blob);toast('📤 '+name,'sv')}catch(e){if(!(e&&/cancel/i.test(e.message||'')))toast('Dosyaya aktarılamadı','sv')}return}")
M='/* ---------- Makine seçimi ve motorlar ---------- */'
rep(M,open(P+'v32.js').read()+"\n$('bBP').onclick=()=>bpSet(!BP.on);\n"+M)
open(p,'w').write(s);print('p36 ok')
