/* ---------- Delik patlatma: dolu delikler aynı anda ateşlenir ---------- */
function blastStart(){if(!started)return;const ch=HOLES.filter(h=>h.charged);if(!ch.length){const nb=HOLES.filter(h=>h.t==='bl'&&h.done).length;toast(nb?'Delikler boş: şarj aracını (8) her deliğin yanına getir ve Space basılı tut, sonra Patlat':'Önce sondaj makinesiyle (7) patlatma deliği del: R direği kaldır, T ile "Patlatma deliği", Space ile del');return}
  if(BL.t>0)return;for(const k of MORD){if(!ACT[k])continue;const o=MOBJ()[k];for(const h of ch)if(Math.hypot(o.x-h.x,o.z-h.z)<30){toast(MNAME[k]+' patlatma alanına çok yakın: 30 m uzaklaş');return}}
  BL.t=4;BL.list=ch;toast('Patlatma! Siren çalıyor, 4 sn');SND.siren(4)}
function blastHoles(list){const R=2.3,FR=new Set(),HV=[];let rocks=Math.min(150,DM.max-DM.n-150),cx=0,cz=0;
  for(const h of list){cx+=h.x/list.length;cz+=h.z/list.length;const bot=h.y0-h.depth,i0=Math.round((h.x-R+HALF)/DX),i1=Math.round((h.x+R+HALF)/DX),j0=Math.round((h.z-R+HALF)/DX),j1=Math.round((h.z+R+HALF)/DX);
    // serbest yüz: en alçak yön
    let fx=0,fz=0,lo=1e9;for(let a=0;a<8;a++){const dx=Math.cos(a*0.785),dz=Math.sin(a*0.785),y=T.sample(h.x+dx*4.5,h.z+dz*4.5);if(y<lo){lo=y;fx=dx;fz=dz}}const free=lo<h.y0-1.2;
    for(let j=Math.max(1,j0);j<=Math.min(N-2,j1);j++)for(let i=Math.max(1,i0);i<=Math.min(N-2,i1);i++){const k=j*N+i,x=-HALF+i*DX,z=-HALF+j*DX,r=Math.hypot(x-h.x,z-h.z);if(r>R||FR.has(k))continue;
      const top=T.h[k];if(top-bot<0.1)continue;FR.add(k);const f=top-bot;let g=0;for(let q=0.2;q<f;q+=0.7)g+=oreAt(x,top-q,z);g/=Math.max(1,Math.ceil(f/0.7));
      const code=g>0.05?ORE(g):(T.c[k]<0.5?T.m[k]:1.6),sw=f*(free?(T.c[k]>0.5?1.32:1.05):(T.c[k]>0.5?0.97:0.95)),tf=free?0.3:0,stay=Math.max(0.05,sw*(1-tf)-(free?0:0.5*Math.max(0,1-r/R)));
      const _it=itopL(k),mR=T.c[k]>0.5?bankCol(k,top)-bankCol(k,bot):Math.max(0,top-Math.max(bot,_it))*rhoL(T.m[k])*LD[k]+Math.max(0,bankCol(k,Math.max(bot,_it))-bankCol(k,bot));
      T.h[k]=bot+stay;T.b[k]=Math.min(T.b[k],bot-0.02);T.c[k]=0;LI[k]=bot;T.m[k]=code;LD[k]=Math.max(0.5,Math.min(swOf(code)*1.05,mR*(1-tf)/(stay*rhoL(code))));T.cp[k]=0;T.w[k]=0;T.cc[k]=0;AS[k]=0;T.touch(k);HV.push([k,(free?0.3:0.85)*(1-r/R)+0.08,0]);
      if(tf>0){const th=sw*tf*DX*DX;for(let q=0;q<2;q++){const d=1.5+Math.random()*6;T.deposit(x+fx*d+(Math.random()-.5),z+fz*d+(Math.random()-.5),th/2,code)}}}
    const nr=Math.min(rocks,free?8:4);rocks-=nr;for(let q=0;q<nr;q++){const r=0.14+Math.pow(Math.random(),1.6)*0.32,g=oreAt(h.x,h.y0-1.5,h.z);addChunk(h.x+(Math.random()-.5)*2,h.y0+r+0.4,h.z+(Math.random()-.5)*2,g>0.05?ORE(g):2,free?fx*(2+Math.random()*5)+(Math.random()-.5)*2:(Math.random()-.5)*1.6,free?1.5+Math.random()*3:0.5+Math.random()*1.3,free?fz*(2+Math.random()*5)+(Math.random()-.5)*2:(Math.random()-.5)*1.6,r,1)}
    for(let q=0;q<3;q++)dust(h.x+(Math.random()-.5)*3,h.y0+Math.random()*3,h.z+(Math.random()-.5)*3,1);for(let q=0;q<2;q++)smoke(h.x,h.y0+1+Math.random()*2,h.z,0.25,1,fx,fz)}
  {const i=Math.round((cx+HALF)/DX),j=Math.round((cz+HALF)/DX);T.touchRows(j-40,j+40);for(let it=0;it<3;it++)T.relax(5,i-40,i+40,j-40,j+40)}heaveAdd(HV);
  for(const h of list){const ix=HOLES.indexOf(h);if(ix>=0)HOLES.splice(ix,1)}holesDraw();
  ECO.blasts++;ECO.holesBl+=list.length;CAMSHK=Math.max(0.2,1.3-Math.hypot(camera.position.x-cx,camera.position.z-cz)/120);SND.blast();
  for(const k of MORD){if(!ACT[k])continue;const o=MOBJ()[k],d=Math.hypot(o.x-cx,o.z-cz),a=Math.max(0,0.12*(1-d/120));shk(k,a*(Math.random()-.5)*2,a*(Math.random()-.5)*2,a*0.6)}
  toast(list.length+' delik patlatıldı: kaya gevşedi, yükleyebilirsin');saveSoon()}

