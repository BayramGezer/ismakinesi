# v0.32: kayıt sistemi (IndexedDB, 3 yer + otomatik, serbest mod, dosyaya aktar/yükle) + kariyer makine kutusu eşleme hatası
P='/home/claude/ekskavator/parts/';p='/home/claude/ekskavator/index.html';s=open(p).read()
def rep(a,b,cnt=1):
    global s
    n=s.count(a)
    assert n==cnt,(a[:90],n)
    s=s.replace(a,b)
# eski kayıt: yakala/uygula olarak ikiye ayrılır
rep("function saveGame(){if(!CAREER()||!started)return;try{","function capOld(){{")
rep("localStorage.setItem(SKEY,JSON.stringify(o));SAVT=45}catch(e){SAVT=90;toast('Kayıt yapılamadı (tarayıcı depolama kapalı ya da dolu)','sv')}}","return o}}")
rep("if(!o||o.v!==17)return false;\n  Object.assign(ECO,o.eco);","if(!o||o.v!==17)return false;return applyOld(o)}\nfunction applyOld(o){\n  Object.assign(ECO,o.eco);")
# kariyer makine kutuları: 'ex2' → mEx2 (önceden 'mEx' oluyordu: kariyer 20 t'siz, 70/120 t bedava başlıyordu)
rep("for(const k of MORD){const el=$('m'+k[0].toUpperCase()+k[1]);if(el)el.checked=(k==='ex'||k==='pk')}","for(const k of MORD){const el=$('m'+k[0].toUpperCase()+k.slice(1));if(el)el.checked=(k==='ex'||k==='pk')}")
# ana menüye dönüş: her iki modda otomatik kayda yaz, bitince yenile
rep("function goMenu(){const car=CAREER();if(!confirm(car?'Ana menüye dönülsün mü? Kariyer kaydedilecek.':'Ana menüye dönülsün mü? Serbest moddaki değişiklikler kaybolur.'))return;if(car){try{saveGame()}catch(e){}}try{sessionStorage.setItem('ism_menu','1')}catch(e){}location.reload()}",
    "function goMenu(){if(!confirm('Ana menüye dönülsün mü? Oyun otomatik kayda yazılacak.'))return;const go=()=>{SV.noAuto=true;location.reload()};svAuto().then(go,go)}")
# her karede otomatik kayıt sayacı (her iki mod)
rep("  if(frameN%10===0)ecoHud()","  svTick(dt);if(frameN%10===0)ecoHud()")
# menüler ve tuş
rep("mkMenu('ayar','☰ Ayarlar ▾',['bSnd',","mkMenu('ayar','☰ Ayarlar ▾',['bSave','bSnd',")
rep('<button id="bReset">Araziyi sıfırla</button>','<button id="bSave">💾 Kaydet / Yükle (F6)</button>\n  <button id="bReset">Araziyi sıfırla</button>')
rep(";if(e.code==='KeyB'&&CAREER())(PNL.cur==='shop'?pnlClose():pnlShop());",";if(e.code==='KeyB'&&CAREER())(PNL.cur==='shop'?pnlClose():pnlShop());if(e.code==='F6'){e.preventDefault();PNL.cur==='save'?pnlClose():pnlSave()}")
rep('<button id="bCont" class="hidden">▶ Kariyere devam et</button>','<button id="bLoadA" class="hidden pri">▶ Devam et</button><button id="bSaves">📂 Kayıtlı oyunlar</button><button id="bCont" class="hidden">▶ Eski kariyer kaydı</button>')
rep("İlerleme tarayıcıya kaydedilir.</p>","Oyun her dakika otomatik kaydedilir; Ayarlar → Kaydet / Yükle'den 3 ayrı kayıt yeri ve dosyaya aktarma var.</p>")
rep("const idx=[],vh=[],vb=[],vm=[];for(let k=0;k<N*N;k++){if(Math.abs(T.h[k]-T.h0[k])>0.004","const idx=[],vh=[],vb=[],vm=[];if(!SV.noTerr)for(let k=0;k<N*N;k++){if(Math.abs(T.h[k]-T.h0[k])>0.004")
rep(">prototip v0.31<",">prototip v0.32<")
M='/* ---------- Makine seçimi ve motorlar ---------- */'
rep(M,open(P+'v31.js').read()+'\n'+M)
open(p,'w').write(s);print('p35 ok')
