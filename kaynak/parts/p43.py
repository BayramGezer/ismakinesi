# v0.39: ücretsiz sürüm (dozer + greyder) + tek seferlik "Tam sürüm" kilidi (StoreKit 2, uygulamada)
P='/home/claude/ekskavator/parts/';p='/home/claude/ekskavator/index.html';s=open(p).read()
def rep(a,b,cnt=1):
    global s
    n=s.count(a)
    assert n==cnt,(a[:90],n)
    s=s.replace(a,b)
rep("if(!Object.values(sel).some(v=>v))sel.ex=true;","for(const k in sel)if(mLocked(k))sel[k]=false;if(!Object.values(sel).some(v=>v))sel[mLocked('ex')?'dz':'ex']=true;")
rep("for(const k of MORD)if(ACT[k]){const b=mbtn((k===MACH?'● ':'')+MNAME[k],()=>setMach(k),k===MACH);d.append(b)}}",
    "for(const k of MORD)if(ACT[k]){const b=mbtn((k===MACH?'● ':'')+MNAME[k],()=>setMach(k),k===MACH);d.append(b)}if(fvLocked()){const b=mbtn('Tam sürüm',()=>fvShow());b.classList.add('fvm');b.prepend(fvIc(FV_ICL));d.append(b)}}")
rep(">prototip v0.38<",">prototip v0.39<")
M='/* ---------- Makine seçimi ve motorlar ---------- */'
rep(M,open(P+'v38.js').read()+'\n'+M)
open(p,'w').write(s);print('p43 ok')
