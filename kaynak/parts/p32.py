p='/home/claude/ekskavator/index.html';s=open(p).read()
def rep(a,b,cnt=1):
    global s
    n=s.count(a);assert n==cnt,(n,cnt,a[:120]);s=s.replace(a,b)
# v0.28: kova gövdesi sağlam zemine değince taşıma gücü hemen (2 cm'de yarısı, 4 cm'de tamamı) devreye girer.
# Eskiden 8 cm'lik doğrusal rampa yüzünden ilk temasta Fs ~0 çıkıyor, yüklü kovanın ağırlığı bile "zemin göçtü" kararını verdirip
# tabanın altını her adımda 12 cm'e kadar gevşetiyordu → kova tabanı yeri kazıyor, gömülüyordu.
# yalnız dişler o an kesmiyorsa (kova tabanı/sırtı zemine dayanıyor): dişler kesiyorsa kazı akışı eskisi gibi (taban dişin açtığı yolu izler)
rep("    if(tooth)CUT.D=Math.max(CUT.D,hs-ty);","    if(tooth){CUT.D=Math.max(CUT.D,hs-ty);if(wasI&&hs-ty>0.02)TCUT=0.3}")
rep("*0.06*Math.min(1,z/0.08)","*0.06*(TCUT>0?Math.min(1,z/0.08):Math.min(1,0.5+z/0.04))")
# batmayı artıran hareket geri alınırken yalnız suçlu eklem(ler) durdurulur; batmayı artırmayan eklemlerin hareketi kalır (gömülü kovadan çıkış)
rep("  if(pen||(oa<-0.02&&oa<ob-0.0015)){{const nowB",
"""  if(pen&&!(oa<-0.02&&oa<ob-0.0015)){const cur=[ex.swing,ex.boom,ex.arm,ex.bucket],keep=[0,0,0,0],J=['swing','boom','arm','bucket'],bad=q=>q<-0.06&&q<pb-PTOL;
    for(let q=0;q<4;q++){if(cur[q]===prev[q])continue;const a=prev.slice();a[q]=cur[q];[ex.swing,ex.boom,ex.arm,ex.bucket]=a;pose();if(!bad(plowClear()))keep[q]=1}
    let ok=false;if(keep.some(x=>x)){const a=prev.map((v,q)=>keep[q]?cur[q]:v);[ex.swing,ex.boom,ex.arm,ex.bucket]=a;pose();const pq=plowClear();
      if(!bad(pq)){ok=true;pen=false;pa=pq;for(let q=0;q<4;q++)if(!keep[q])ex.v[J[q]]=0;ra=rockClear();col=collisions();PENJ=keep.join('')}}
    // kol/kova hareketi tabanı zemine bastırıyorsa: zemin tepkisi bomu yukarı iter (taban zeminde kayar, batmaz) — bom en az ne kadar kalkmalı
    if(!ok&&(cur[2]!==prev[2]||cur[3]!==prev[3])){for(let db=0.002;db<=0.03;db+=0.002){[ex.swing,ex.boom,ex.arm,ex.bucket]=cur;ex.boom=Math.max(cur[1],prev[1])+db;pose();const pq=plowClear();
        if(!bad(pq)){ok=true;pen=false;pa=pq;ex.v.boom=Math.max(0,ex.v.boom);ra=rockClear();col=collisions();PENJ='b';break}}}
    if(!ok){[ex.swing,ex.boom,ex.arm,ex.bucket]=cur;pose();PENJ='x'}}
  if(pen||(oa<-0.02&&oa<ob-0.0015)){{const nowB""")
rep("var CONT={Fs:0,Fcap:0,Freq:0,mode:-1,n:0,d:0};","var CONT={Fs:0,Fcap:0,Freq:0,mode:-1,n:0,d:0},PENJ='',TCUT=0;")
rep("function wallStep(dt){WCT+=dt;","function wallStep(dt){TCUT=Math.max(0,TCUT-dt);WCT+=dt;")
rep('<span class="tag">prototip v0.27.1</span>','<span class="tag">prototip v0.28</span>')
# batma her adımda 1.5 mm'e kadar kötüleşebiliyordu → saniyede ~18 cm sürünerek gömülme. Eşik 0.3 mm
rep("let pen=pa<-0.06&&pa<pb-0.0015;","const PTOL=TCUT>0?0.0015:0.0003;let pen=pa<-0.06&&pa<pb-PTOL;")
rep("pa=plowClear();pen=pa<-0.06&&pa<pb-0.0015}","pa=plowClear();pen=pa<-0.06&&pa<pb-PTOL}")
open(p,'w').write(s);print('p32 ok')
