# v0.40: dozer ve greyder ayrıntıları
P='/home/claude/ekskavator/parts/';p='/home/claude/ekskavator/index.html';s=open(p).read()
def rep(a,b,cnt=1):
    global s
    n=s.count(a)
    assert n==cnt,(a[:90],n)
    s=s.replace(a,b)
rep("case'dz':return[dzG,...dzArms.map(c=>c.g),...dzLift.map(c=>c.g),dzTiltC.g,...dzRipC.map(c=>c.g)]","case'dz':return[dzG,...dzArms.map(c=>c.g),...dzLift.map(c=>c.g),dzTiltC.g,...dzRipC.map(c=>c.g),...dzRipL.map(c=>c.g)]")
rep("hide([dzG,...dzArms.map(c=>c.g),...dzLift.map(c=>c.g),dzTiltC.g,...dzRipC.map(c=>c.g)])","hide([dzG,...dzArms.map(c=>c.g),...dzLift.map(c=>c.g),dzTiltC.g,...dzRipC.map(c=>c.g),...dzRipL.map(c=>c.g)])")
rep(">prototip v0.39<",">prototip v0.40<")
M='/* ---------- Makine seçimi ve motorlar ---------- */'
rep(M,open(P+'v39.js').read()+'\n'+M)
open(p,'w').write(s);print('p44 ok')
