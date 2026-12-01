# v0.36: oyunun adı Heavy Ground + logo; shovel kovası fotoğraftaki yan profil (yuvarlak arka kabuk); şarj aracı ayrıntıları
P='/home/claude/ekskavator/parts/';p='/home/claude/ekskavator/index.html';s=open(p).read()
def rep(a,b,cnt=1):
    global s
    n=s.count(a)
    assert n==cnt,(a[:90],n)
    s=s.replace(a,b)
rep("<title>Ekskavatör Prototip</title>","<title>Heavy Ground</title>")
rep("<h1>İş makinesi · altın madeni</h1>","<h1>Heavy Ground</h1>")
rep("<h2>İş Makinesi Simülatörü</h2>",open(P+'logo.html').read())

i=s.index('</style>');s=s[:i]+""".hglogo{display:flex;align-items:center;gap:12px;margin:0 0 6px}.hglogo img{width:58px;height:58px;border-radius:13px;box-shadow:0 2px 8px rgba(0,0,0,.45)}
.hglogo span{font:800 34px/1 'Barlow Condensed',Barlow,sans-serif;letter-spacing:.04em}.hglogo .w1{color:#f2b31a}.hglogo .w2{color:transparent;-webkit-text-stroke:1.4px #eef3f9;margin-left:-4px}
"""+s[i:]
# ---- shovel kovası: yan plaka profili fotoğraftaki gibi — düz taban, yuvarlak topuk, aşağı ve arkaya şişkin yuvarlak arka kabuk ----
PROF="[[3.4,2.8],[3.5,2.0],[3.55,1.2],[3.52,0.6],[3.38,0.2],[3.1,-0.18],[2.6,-0.5],[1.9,-0.7],[1.2,-0.72],[0.6,-0.58],[0.15,-0.3],[-0.12,0.1],[-0.2,0.8],[-0.2,1.7],[-0.15,2.4]]"
rep("const prof=[[0,-0.2],[3.3,0],[3.55,1.2],[3.4,2.8],[-0.15,2.4]];","const prof="+PROF+";")
rep("seg([0,-0.2],[-0.15,2.4],0.22,4.6,SO,shBk);","seg([-0.12,0.1],[-0.2,1.0],0.22,4.6,SO,shBk);seg([-0.2,1.0],[-0.15,2.4],0.22,4.6,SO,shBk);")
# alttan boşaltma kapağı: yuvarlak arka kabuğu izleyen eğri plaka (kapak grubunda, açılınca birlikte döner)
rep("seg([0,0],[3.3,0.2],0.2,4.5,SOD,shClam);box(0.2,0.6,4.5,SGR,shClam,3.3,0.15,0);for(const s of[-1,1])box(3.2,0.08,0.08,SGR,shClam,1.65,-0.15,s*1.6)",
    "{const A=[[3.38,0.2],[3.1,-0.18],[2.6,-0.5],[1.9,-0.7],[1.2,-0.72],[0.6,-0.58],[0.15,-0.3],[-0.12,0.1]].map(([x,y])=>[x,y+0.2]);"
    "for(let i=0;i<A.length-1;i++)seg(A[i],A[i+1],0.2,4.5,SOD,shClam);"
    "for(const s of[-1,1])for(let i=1;i<A.length-2;i++)seg(A[i],A[i+1],0.1,0.1,SGR,shClam).position.z=s*1.6;"
    "for(let i=1;i<6;i++){const r=seg(A[i],A[i+1],0.06,4.3,SGR,shClam);r.position.y-=0.11}}")
rep("const SHPTS=[[0,-0.2],[3.3,0],[3.55,1.2],[3.4,2.8],[-0.15,2.4],[3.13,3.47]]","const SHPTS=[[0,-0.2],[3.3,0],[3.55,1.2],[3.4,2.8],[-0.15,2.4],[3.13,3.47],[2.6,-0.5],[1.6,-0.72],[0.6,-0.58]]")
rep("ext([[0.35,0.2],[3.05,0.35],[3.25,1.15],[3.12,2.3],[0.25,2.05]],0.05,SOD,shBk,s*2.43,0.01);",
    "ext([[0.3,-0.12],[1.2,-0.48],[2.5,-0.28],[3.15,0.25],[3.32,1.15],[3.18,2.3],[0.05,2.1],[0.0,0.6]],0.05,SOD,shBk,s*2.43,0.01);")
rep("cyl(0.5,0.16,SOD,shBk,0.35,1.75,s*2.5,'z',22);cyl(0.28,0.2,SGR,shBk,0.35,1.75,s*2.52,'z',16);",
    "cyl(0.55,0.16,SOD,shBk,0.3,0.15,s*2.5,'z',22);cyl(0.3,0.2,SGR,shBk,0.3,0.15,s*2.52,'z',16);")
rep("cyl(0.045,0.22,BLK,shBk,0.35+Math.cos(a)*0.4,1.75+Math.sin(a)*0.4,s*2.53,'z',6)","cyl(0.045,0.22,BLK,shBk,0.3+Math.cos(a)*0.43,0.15+Math.sin(a)*0.43,s*2.53,'z',6)")
# ---- şarj aracı (patlayıcı yükleme kamyonu): ön tampon/ızgara, aynalar, şasi kirişleri, yakıt deposu, basamaklar, arkada hortum bomu ----
rep("box(0.3,0.3,2.4,DARK,g,3.6,0.85,0);cyl(0.07,1.2,DARK,g,2.05,2.4,1.0,null,8);",
    "box(0.3,0.3,2.4,DARK,g,3.6,0.85,0);cyl(0.07,1.2,DARK,g,2.05,2.4,1.0,null,8);"
    "box(0.06,0.55,1.5,DARK,g,3.57,1.35,0);for(let i=0;i<4;i++)box(0.07,0.04,1.4,STEEL,g,3.59,1.15+i*0.13,0);"
    "for(const s of[-1,1]){box(0.05,0.05,0.35,DARK,g,3.35,2.3,s*1.32);box(0.06,0.38,0.2,DARK,g,3.35,2.2,s*1.5);box(0.9,0.06,0.5,DARK,g,2.4,1.12,s*1.05);box(0.35,0.06,0.3,STEEL,g,3.05,0.68,s*1.12);box(0.35,0.06,0.3,STEEL,g,3.05,0.98,s*1.12)}"
    "box(6.2,0.18,0.12,DARK,g,-0.1,0.66,0.42);box(6.2,0.18,0.12,DARK,g,-0.1,0.66,-0.42);cyl(0.28,0.9,STEEL,g,1.05,0.95,-1.0,'x',14);box(0.5,0.45,0.6,DARK,g,1.05,0.95,0.95);"
    "{const bm=new THREE.Group();bm.position.set(-3.1,2.1,0.75);g.add(bm);box(0.25,0.25,0.25,DARK,bm,0,0,0);const a=box(2.4,0.16,0.16,M('#d8402c'),bm,-0.9,0.45,0);a.rotation.z=-0.4;cyl(0.03,2.3,M('#111'),bm,-0.95,0.32,0.12,'x',6).rotation.z=-0.4}"
    "for(const s of[-1,1])box(1.2,0.08,0.7,DARK,g,-1.9,1.05,s*1.08);")
# ---- v0.36b: kova baştan (görsellere göre), ön çene açılır ----
a=s.index("  // kova: yan plakalar, üst plaka");b=s.index("// v0.35 maden kovası ayrıntıları")
blk=s[a:b];k=blk.rstrip().rfind("}")  # dış bloğun kapanışı kalsın
s=s[:a]+"  shBucketBuild();\n}\n"+s[b:]
a=s.index("// v0.35 maden kovası ayrıntıları");b=s.index("// silindirler (kendi rengiyle)")
s=s[:a]+open(P+'v35.js').read()+"\n"+s[b:]
rep("shClam.rotation.z=-0.75*SH.clam","shClam.rotation.z=0.5*SH.clam")
rep("_sa.set(-0.3,-0.45,s*1.6);shBk.localToWorld(_sa);_sb.set(1.6,-0.35,s*1.6);shClam.localToWorld(_sb);placeCyl(SHCYL.clam[i],_sa,_sb,1.0)",
    "_sa.set(-0.5,0.75,s*1.7);shBk.localToWorld(_sa);_sb.set(-0.3,0.4,s*1.7);shClam.localToWorld(_sb);placeCyl(SHCYL.clam[i],_sa,_sb,0.45)")
rep(">prototip v0.35<",">prototip v0.36<")
open(p,'w').write(s);print('p39 ok')
