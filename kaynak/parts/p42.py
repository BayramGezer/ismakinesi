# v0.38: grafik ve pil ayarları (kare sınırı, çözünürlük, gölge sıklığı, çim, zemin LOD, boş havuzları çizmeme)
P='/home/claude/ekskavator/parts/';p='/home/claude/ekskavator/index.html';s=open(p).read()
def rep(a,b,cnt=1):
    global s
    n=s.count(a)
    assert n==cnt,(a[:90],n)
    s=s.replace(a,b)
rep("function frame(now){const _f0=performance.now();","function frame(now){if(gfxSkip(now)){requestAnimationFrame(frame);return}const _f0=performance.now();")
rep("audioUpdate(dt);hud();if(!bpRender(dt))renderer.render(scene,camera);","audioUpdate(dt);hud();gfxFrame();if(!bpRender(dt))renderer.render(scene,camera);")
rep("let f=-1;if(!ROADK[k]&&!AS[k]&&!PADK[k]","let f=-1;if(grassKeep(k)&&!ROADK[k]&&!AS[k]&&!PADK[k]")
rep(">prototip v0.37<",">prototip v0.38<")
M='/* ---------- Makine seçimi ve motorlar ---------- */'
rep(M,open(P+'v37.js').read()+'\n'+M)
open(p,'w').write(s);print('p42 ok')
