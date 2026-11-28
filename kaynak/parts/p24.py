p='/home/claude/ekskavator/index.html';s=open(p).read()
def rep(a,b,cnt=1):
    global s
    n=s.count(a)
    assert n==cnt,(n,cnt,a[:120])
    s=s.replace(a,b)
# Patlat ve Tava düğmeleri: '' stil sayfasındaki display:none'a düşüyordu, hiç görünmüyordu
rep("if(pb)pb.style.display=ps&&(MACH==='pk'||!CAREER())?'':'none';","if(pb)pb.style.display=ps&&(MACH==='pk'||!CAREER())?'block':'none';")
rep("bb=$('bBlast');bb.style.display='';","bb=$('bBlast');bb.style.display='block';{const f=$('bBlastF');if(f){f.style.display=nch&&started?'block':'none';f.textContent='💥 PATLAT ('+nch+')'}}")
# dolu delik varken ekranda büyük patlatma düğmesi (özellikle telefon için)
rep('<button id="bBlast">💥 Patlat (X)</button>','<button id="bBlast">💥 Patlat (X)</button>')
s=s.replace("</body>",'<button id="bBlastF" style="display:none;position:fixed;left:50%;transform:translateX(-50%);bottom:calc(110px + env(safe-area-inset-bottom));z-index:85;background:#c62828;color:#fff;font:800 18px \'Barlow Condensed\',sans-serif;padding:10px 22px;border:3px solid #ffd21a;border-radius:14px;box-shadow:0 4px 16px rgba(0,0,0,.45)">💥 PATLAT</button>\n<script>document.getElementById("bBlastF").onclick=()=>{blastStart();document.getElementById("c").focus()}</script>\n</body>',1)
open(p,'w').write(s);print('p24 ok')
