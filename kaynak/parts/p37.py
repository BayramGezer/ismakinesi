# v0.34: gerçek sesler, düz ikonlar, joystick görünümü, dil menüsü, model numarası temizliği
P='/home/claude/ekskavator/parts/';p='/home/claude/ekskavator/index.html';s=open(p).read()
def rep(a,b,cnt=1):
    global s
    n=s.count(a)
    assert n==cnt,(a[:90],n)
    s=s.replace(a,b)
rep("T_(n.engG.gain,(rpm>300?1:rpm/300)*","T_(n.engG.gain,smpMute()*(rpm>300?1:rpm/300)*")
rep("T_(n.clOut.gain,ef*(","T_(n.clOut.gain,smpMute()*ef*(")
rep("T_(n.rumG.gain,ef*(","T_(n.rumG.gain,smpMute()*ef*(")
# marka/model numarası arayüzden çıkar
rep("Dozer (D9 sınıfı, 49 t)","Dozer (49 t)")
rep("Shovel (EX5600 sınıfı, 540 t)","Shovel (540 t)")
rep("Greyder (140 sınıfı, 17 t)","Greyder (17 t)")
rep("dz:'D9 sınıfı dozer, ripper'","dz:'49 t paletli dozer, ripper'")
rep("120 t maden ekskavatörü (PC1250 sınıfı), ~6 m³ kova","120 t maden ekskavatörü, ~6 m³ kova")
rep("dz:'Dozer D9'","dz:'Dozer'")
rep(">prototip v0.33<",">prototip v0.34<")
M='/* ---------- Makine seçimi ve motorlar ---------- */'
rep(M,open(P+'v33.js').read()+'\n'+open(P+'v34.js').read()+'\n'+M)
open(p,'w').write(s);print('p37 ok')
