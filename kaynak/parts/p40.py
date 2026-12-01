# v0.36c: silindir ve finişer ayrıntıları (tandem titreşimli silindir, asfalt finişeri)
P='/home/claude/ekskavator/parts/';p='/home/claude/ekskavator/index.html';s=open(p).read()
def rep(a,b,cnt=1):
    global s
    n=s.count(a)
    assert n==cnt,(a[:90],n)
    s=s.replace(a,b)
rep("    g.userData.drums=[]}","""    // tandem silindir: orta mafsal, tambur sıyırıcıları, su püskürtme boruları, su tankı, basamaklar, motor kaputu ızgarası, farlar
    {const BK=M('#2a2c31');box(0.5,0.35,0.6,BK,g,0.75,0.85,0);cyl(0.12,0.7,STEEL,g,0.75,0.85,0,null,10);
     for(const x of[-1.7,1.7]){const d=x>0?1:-1;box(0.08,0.06,2.0,BK,g,x+d*0.66,0.5,0);cyl(0.04,2.0,STEEL,g,x+d*0.55,1.18,0,'z',6);for(let i=0;i<6;i++)box(0.04,0.08,0.04,M('#4a90c2'),g,x+d*0.55,1.12,-0.85+i*0.34).noOutline=true}
     rbox(1.2,0.5,1.5,0.12,GDY,g,-0.35,2.2,0);box(0.04,0.4,1.1,BK,g,-0.98,1.55,0);for(let i=0;i<5;i++)box(0.05,0.03,1.0,STEEL,g,-1.0,1.4+i*0.08,0);
     for(const s_ of[-1,1]){box(0.35,0.05,0.25,STEEL,g,0.55,0.75,s_*0.82);box(0.35,0.05,0.25,STEEL,g,0.55,1.05,s_*0.82);box(0.06,0.6,0.06,M('#26282d'),g,0.95,2.45,s_*0.45).noOutline=true}
     box(0.3,0.08,0.6,BK,g,0.7,2.15,0);box(0.4,0.45,0.1,BK,g,0.35,2.4,0.0);
     for(const s_ of[-1,1])for(const x of[-0.5,0.85]){const l=box(0.05,0.1,0.18,GLAMP,g,x<0?-0.95:1.05,1.85,s_*0.5);l.noOutline=true}}
    g.userData.drums=[]}""")
rep("    g.userData.screed=sc}","""    // finişer: helezon (burgu) kanatları, tabla genişletme kolları, iki yan kumanda konsolu ve koltuk, ön itme makaraları, yan basamaklar, egzoz
    {const BK=M('#2a2c31');for(let i=0;i<14;i++){const f=box(0.05,0.32,0.08,STEEL,g,-2.05,0.25,-1.75+i*0.27);f.rotation.x=i*0.6}
     for(const s_ of[-1,1]){box(0.5,0.35,0.3,GDY,sc,-0.05,0.35,s_*2.0);box(0.6,0.04,0.35,STEEL,sc,-0.05,0.05,s_*2.0);
       box(0.45,0.5,0.4,BK,g,-1.75,1.85,s_*0.95);box(0.35,0.08,0.25,M('#c9ccd2'),g,-1.62,2.12,s_*0.95);box(0.5,0.12,0.45,BK,g,-1.2,1.85,s_*0.55);box(0.08,0.45,0.45,BK,g,-1.45,2.1,s_*0.55);
       box(0.6,0.05,0.3,STEEL,g,-1.9,0.75,s_*1.28);box(0.6,0.05,0.3,STEEL,g,-1.9,1.1,s_*1.28)}
     cyl(0.14,0.25,STEEL,g,3.05,0.55,0.6,'z',12);cyl(0.14,0.25,STEEL,g,3.05,0.55,-0.6,'z',12);cyl(0.08,0.8,BK,g,-0.1,2.4,-0.7,null,8)}
    g.userData.screed=sc}""")
open(p,'w').write(s);print('p40 ok')
s=open(p).read()
def rep2(a,b):
    global s
    assert s.count(a)==1,a[:80];s=s.replace(a,b)
rep2("cab:[1.55,2.75,0]","cab:[2.15,2.7,0.2]")
open(p,'w').write(s);print('p40b ok')
