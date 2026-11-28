p='/home/claude/ekskavator/index.html';s=open(p).read()
def rep(a,b,cnt=1):
    global s
    n=s.count(a)
    assert n==cnt,(n,cnt,a[:120])
    s=s.replace(a,b)
P='/home/claude/ekskavator/parts/'
rep("/* ---------- Makine seçimi ve motorlar ---------- */",open(P+'v22.js').read()+"\n/* ---------- Makine seçimi ve motorlar ---------- */")
rep("buildWorld();swampBuild();","buildWorld();swampBuild();h0Sync();",2)
rep("function v19Step(dt){walkStep(dt);chainStep(dt);","function v19Step(dt){walkStep(dt);chainStep(dt);v22Step(dt);")
# asfalt/beton: diş bastırınca kırılır
rep("  const cutK=(k,ty,vx,vy,vz,tooth,wx,wy,wz,atk=1)=>{const hs=T.h[k];if(ty>=hs)return;",
    "  const cutK=(k,ty,vx,vy,vz,tooth,wx,wy,wz,atk=1)=>{const hs=T.h[k];if(ty>=hs)return;\n    if((AS[k]||T.cc[k]>0)&&hs-T.b[k]<0.08){if(tooth&&hs-ty>0.045&&asBreak(k,wx,wz,vx,vz)){CUT.V+=0.06*DX*DX;CUT.S+=0.06*DX*DX*300e3}else{CUT.V+=0.02*DX*DX;CUT.S+=0.02*DX*DX*400e3}return}")
# topaklar ve çim parçaları
rep("    const sk=sigAt(k),mf=T.matF(k);let vol=","    const sk=sigAt(k),mf=T.matF(k),wasI=T.c[k]>0.5,sod=wasI&&Math.abs(hs-T.h0[k])<0.05&&T.w[k]<0.45&&!(FIELDK&&FIELDK[k]);let vol=")
rep("if(tooth)ex.mudB=Math.min(1.2,ex.mudB+rem*DX*DX*0.12)};",
    "if(tooth)ex.mudB=Math.min(1.2,ex.mudB+rem*DX*DX*0.12);\n    if(tooth&&wasI&&CLODB>=1&&Math.random()<Math.min(0.5,rem*2.2+(sod?0.25:0))){CLODB--;const ci=addChunk(wx,Math.max(ty,tgt)+0.2,wz,mf,vx*0.35+(Math.random()-.5)*0.8,0.6+Math.random()*1.2,vz*0.35+(Math.random()-.5)*0.8,0.08+Math.random()*0.1,0);if(ci>=0&&sod){cMesh.setColorAt(ci,SODC);cMesh.instanceColor.needsUpdate=true}}};")
# taze kazılmış sağlam duvarlar dik durur (kil 75°, toprak 69°, kaya 80°); ıslanınca çöker
rep("if(m==='sand')return w<0.8?0.95:0.62;if(m==='sub'&&w>0.7)return 1.25}","if(m==='sand')return w<0.8?0.95:0.62;if(m==='sub')return w>0.7?1.25:3.6;if(m==='top')return w>0.7?1.4:2.6;if(m==='wrock')return 6}")
# plaka topakları: yuvarlanmaz, yassı kalır
rep("DM.rx[i]+=dz/R[i];DM.rz[i]-=dx/R[i];","if(DM.slab[i]){DM.rx[i]*=0.96;DM.rz[i]*=0.96}else{DM.rx[i]+=dz/R[i];DM.rz[i]-=dx/R[i]}")
rep("  DM.t[i]=t;DM.sl[i]=0;","  if(DM.slab&&DM.slab[i]){DM.slab[i]=0;DM.sh[i*3]=0.8+Math.random()*0.45;DM.sh[i*3+1]=0.55+Math.random()*0.35;DM.sh[i*3+2]=0.8+Math.random()*0.45}\n  DM.t[i]=t;DM.sl[i]=0;")
# patlatma: serbest yüz yoksa kaya yerinde kabarır ve aşağı çöker, havaya saçılmaz
rep("function blastHoles(list){const R=2.3,FR=new Set();","function blastHoles(list){const R=2.3,FR=new Set(),HV=[];")
rep("sw=f*(T.c[k]>0.5?1.32:1.05),tf=free?0.3:0,stay=sw*(1-tf);","sw=f*(free?(T.c[k]>0.5?1.32:1.05):(T.c[k]>0.5?0.97:0.95)),tf=free?0.3:0,stay=Math.max(0.05,sw*(1-tf)-(free?0:0.5*Math.max(0,1-r/R)));")
rep("AS[k]=0;T.touch(k);\n      if(tf>0)","AS[k]=0;T.touch(k);HV.push([k,(free?0.3:0.85)*(1-r/R)+0.08,0]);\n      if(tf>0)")
rep("const nr=Math.min(rocks,8);rocks-=nr;","const nr=Math.min(rocks,free?8:4);rocks-=nr;")
rep("fx*(2+Math.random()*6)+(Math.random()-.5)*3,3+Math.random()*7,fz*(2+Math.random()*6)+(Math.random()-.5)*3,r,1)}",
    "free?fx*(2+Math.random()*5)+(Math.random()-.5)*2:(Math.random()-.5)*1.6,free?1.5+Math.random()*3:0.5+Math.random()*1.3,free?fz*(2+Math.random()*5)+(Math.random()-.5)*2:(Math.random()-.5)*1.6,r,1)}")
rep("  {const i=Math.round((cx+HALF)/DX),j=Math.round((cz+HALF)/DX);T.touchRows(j-40,j+40);for(let it=0;it<3;it++)T.relax(5,i-40,i+40,j-40,j+40)}",
    "  {const i=Math.round((cx+HALF)/DX),j=Math.round((cz+HALF)/DX);T.touchRows(j-40,j+40);for(let it=0;it<3;it++)T.relax(5,i-40,i+40,j-40,j+40)}heaveAdd(HV);")
rep('<span class="tag">prototip v0.21</span>','<span class="tag">prototip v0.22</span>')
open(p,'w').write(s);print('p25 ok')
