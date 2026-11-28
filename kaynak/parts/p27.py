p='/home/claude/ekskavator/index.html';s=open(p).read()
def rep(a,b,cnt=1):
    global s
    n=s.count(a);assert n==cnt,(n,cnt,a[:100]);s=s.replace(a,b)
# Gerçek kova profili (Bayram'ın yan foto­ğrafından ölçüldü): üst plaka, yuvarlak sırt, düz taban, dişler tabanın devamı
rep("const SHELL=[[-0.18,0.2],[-0.3,0.5],[-0.12,0.82],[0.3,1.0],[0.8,1.0],[1.2,0.82],[1.45,0.55],[1.55,0.28]];",
    "const SHELL=[[0.15,0.0],[0.11,0.284],[-0.004,0.428],[-0.077,0.617],[-0.01,0.826],[0.155,1.004],[0.377,1.124],[0.616,1.157],[0.813,1.093],[1.073,0.876],[1.311,0.589],[1.5,0.3]];\nconst BK_LIP=[1.5,0.3],BK_TD=[0.596,-0.803],BK_TL=0.34;")
i=s.find("for(const s of[-1,1])ext(SHELL,0.05,STEEL,bkG,s*0.6,0.01);");j=s.find("const soilMesh=mesh(")
assert 0<i<j
NEW=r"""// v0.24 kova: Bayram'ın NUR GROUP kaya kovası fotoğraflarına göre. Profil: üst plaka + yuvarlak sırt + düz taban; yan plakanın ön kenarı ağızdır.
// Dişler TABANIN DEVAMI yönünde (dudaktan dışa, ağız düzlemine ~50° açıyla) uzanır.
{const BY=YD,DK=DARK,SL=STEEL,N=SHELL.length,lip=BK_LIP,td=BK_TD,ta=Math.atan2(td[1],td[0]),tn=[-td[1],td[0]];
  const segN=i=>{const a=SHELL[i],b=SHELL[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1]);let nx=(b[1]-a[1])/l,ny=-(b[0]-a[0])/l;const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;if((mx-0.6)*nx+(my-0.65)*ny<0){nx=-nx;ny=-ny}return[nx,ny,Math.atan2(b[1]-a[1],b[0]-a[0]),l,mx,my]};
  for(const s of[-1,1])ext(SHELL,0.05,BY,bkG,s*0.6,0.01);
  for(let i=0;i<N-1;i++)seg(SHELL[i],SHELL[i+1],0.05,1.22,BY,bkG);
  // kulaklar (iki pim burcu, üst plakaya kaynaklı) + kulak arası takviye
  for(const z of[-0.27,0.27]){ext([[-0.13,-0.1],[0.06,-0.13],[0.2,0.0],[0.15,0.3],[-0.02,0.4],[-0.17,0.3]],0.06,BY,bkG,z,0.012);
    cyl(0.09,0.14,DK,bkG,0,0,z,'z',14);cyl(0.085,0.14,DK,bkG,-0.04,0.26,z,'z',14);cyl(0.045,0.16,SL,bkG,0,0,z,'z',10)}
  seg([0.17,0.0],[0.13,0.29],0.06,0.62,BY,bkG);
  // ağız kenarı: yan plakaların ön kenarı boyunca kalın takviye + üst ön köşe
  for(const s of[-1,1]){const r=seg(SHELL[0],lip,0.08,0.07,BY,bkG);r.position.z=s*0.63}
  box(0.12,0.12,1.34,BY,bkG,0.15,0.0,0);
  // cıvatalı yan kesici: ağız kenarının alt yarısında, kenardan biraz taşar
  {const k=SHELL[0],ux=lip[0]-k[0],uy=lip[1]-k[1],L=Math.hypot(ux,uy),dx=ux/L,dy=uy/L,nx=-dy,ny=dx; // n: kova içine (+y tarafı)
    const P=(t,o)=>[lip[0]-dx*t+nx*o,lip[1]-dy*t+ny*o];
    for(const s of[-1,1]){ext([P(-0.02,-0.05),P(0.62,-0.035),P(0.62,0.1),P(0.0,0.2)],0.045,DK,bkG,s*0.648,0.01);
      for(const t of[0.12,0.3,0.48]){const q=P(t,0.05);cyl(0.026,0.03,SL,bkG,q[0],q[1],s*0.676,'z',6)}}}
  // koyu yan aşınma plakası (tabana ve dudağa yakın üçgen), içinde iki kavisli boşluk
  for(const s of[-1,1]){ext([[0.6,1.1],[0.81,1.05],[1.06,0.85],[1.29,0.57],[1.42,0.4],[1.08,0.5],[0.78,0.74]],0.022,DK,bkG,s*0.632,0.008);
    ext([[0.78,0.98],[1.0,0.8],[1.1,0.74],[0.87,0.92]],0.012,BY,bkG,s*0.645,0.004);ext([[1.0,0.66],[1.2,0.55],[1.26,0.5],[1.08,0.6]],0.012,BY,bkG,s*0.645,0.004)}
  // yan alt kenar aşınma düğmeleri (sırt ve taban kavisi boyunca)
  for(const s of[-1,1])for(let i=3;i<N-2;i++){const[nx,ny,ang,L,mx,my]=segN(i),n=Math.max(1,Math.round(L/0.13));const a=SHELL[i],b=SHELL[i+1];
    for(let q=0;q<n;q++){const t=(q+0.5)/n,o=box(0.07,0.05,0.06,DK,bkG,a[0]+(b[0]-a[0])*t+nx*0.02,a[1]+(b[1]-a[1])*t+ny*0.02,s*0.61);o.rotation.z=ang}}
  // alt kızaklar (sırt/taban dışında 3 aşınma şeridi)
  for(let i=5;i<N-3;i++){const[nx,ny,ang,L,mx,my]=segN(i);for(const z of[-0.38,0,0.38]){const w=box(L+0.02,0.035,0.07,SL,bkG,mx+nx*0.04,my+ny*0.04,z);w.rotation.z=ang}}
  // dudak arkasında taban altındaki topuk blokları (foto 2-3)
  {const[nx,ny,ang,L,mx,my]=segN(N-3);for(let q=0;q<6;q++){const z=-0.52+q*0.208,o=box(0.17,0.085,0.13,DK,bkG,mx+nx*0.06,my+ny*0.06,z);o.rotation.z=ang}}
  // kalın dudak (tabanın son 0.3 m'si)
  seg([lip[0]-td[0]*0.3,lip[1]-td[1]*0.3],lip,0.1,1.3,SL,bkG);
  // dişler: dudağın iki yüzüne kaynaklı adaptör kayışları + burun + kilit pimi + piramit uç; köşe dişler hafif dışa
  const TG=new THREE.ConeGeometry(0.06,0.24,4);TG.rotateY(Math.PI/4);TG.rotateZ(-Math.PI/2);TG.scale(1,0.72,1);
  for(let i=0;i<5;i++){const z=-0.5+i*0.25,g=new THREE.Group();g.position.set(lip[0],lip[1],z);g.rotation.order='YZX';g.rotation.z=ta;if(i===0||i===4)g.rotation.y=(i===0?1:-1)*0.07;bkG.add(g);
    box(0.32,0.035,0.085,DK,g,-0.12,0.065,0);box(0.28,0.035,0.085,DK,g,-0.11,-0.065,0);
    box(0.13,0.11,0.1,DK,g,0.05,0,0);box(0.045,0.12,0.112,DK,g,0.12,0,0);cyl(0.017,0.13,SL,g,0.085,0,0,'z',6);
    mesh(TG,DK,g,BK_TL-0.12,0,0)}
  for(let i=0;i<4;i++){const z=-0.375+i*0.25,g=new THREE.Group();g.position.set(lip[0],lip[1],z);g.rotation.z=ta;bkG.add(g);box(0.11,0.07,0.12,SL,g,0.0,0,0)}}
"""
s=s[:i]+NEW+s[j:]
# fizik noktaları yeni profile
T_=f"new V3(1.5+0.596*0.34,0.3-0.803*0.34,0)"
rep("const TIP=new V3(1.7,0.29,0);","const TIP=new V3(BK_LIP[0]+BK_TD[0]*BK_TL,BK_LIP[1]+BK_TD[1]*BK_TL,0);")
rep("const TEETH=[-0.5,-0.25,0,0.25,0.5].map(z=>({l:new V3(1.7,0.29,z),p:new V3()}));","const TEETH=[-0.5,-0.25,0,0.25,0.5].map(z=>({l:new V3(TIP.x,TIP.y,z),p:new V3()}));")
rep("_td.set(0.998,0.066,0).transformDirection(frame.matrixWorld)","_td.set(BK_TD[0],BK_TD[1],0).transformDirection(frame.matrixWorld)")
rep("for(const z of[-0.55,0,0.55])CP.push({l:new V3(1.74,0.29,z),f:bkG});","for(const z of[-0.55,0,0.55])CP.push({l:new V3(TIP.x,TIP.y,z),f:bkG});")
rep("BKP.push(new V3(1.74,0.29,0),new V3(-0.26,0.32,0),new V3(0.1,0.42,0));","BKP.push(new V3(TIP.x,TIP.y,0),new V3(0.16,0.3,0));")
rep("const PLOW=[];{const cx=0.65,cy=0.55;","const PLOW=[];{const cx=0.6,cy=0.65;")
rep("tr(Be,0.65,0.55,0);const bcx=_ox","tr(Be,0.6,0.65,0);const bcx=_ox")
rep("[bkG,[0.65,0.6],","[bkG,[0.6,0.7],",2)
rep("heapOn&&lx2>-0.15&&lx2<1.55&&ly>0.2+(lx2+0.18)*0.046-0.6","heapOn&&lx2>SHELL[0][0]-0.05&&lx2<BK_LIP[0]&&ly>chY(lx2)-0.6")
rep("heapOn&&lx2>-0.15&&lx2<1.55&&ly<0.2+(lx2+0.18)*0.046+0.02&&ly>0.2+(lx2+0.18)*0.046-0.6","heapOn&&lx2>SHELL[0][0]-0.05&&lx2<BK_LIP[0]&&ly<chY(lx2)+0.02&&ly>chY(lx2)-0.6")
rep("function inPoly(x,y){","function chY(x){const a=SHELL[0],b=SHELL[SHELL.length-1];return a[1]+(x-a[0])*(b[1]-a[1])/(b[0]-a[0])}\nfunction inPoly(x,y){")
# kovaya toprak doğuş noktaları
rep("const edge=t<16,lx=edge?1.0+Math.random()*0.5:0.1+Math.random()*1.2,ly=edge?0.26+r*0.6+Math.random()*0.28:0.3+Math.random()*0.6;",
    "const edge=t<16,lx=edge?0.95+Math.random()*0.5:0.05+Math.random()*1.2,ly=edge?chY(lx)+r*0.6+Math.random()*0.3:0.2+Math.random()*0.85;")
rep("-Math.hypot(lx-1.3,ly-0.5)*1.2","-Math.hypot(lx-1.25,ly-0.55)*1.2")
rep("_l.set(-0.75,0.66,0).transformDirection(bkG.matrixWorld)","_l.set(-0.85,0.52,0).transformDirection(bkG.matrixWorld)")
rep("const EXW=mudMat(WORN),EXS=mudMat(STEEL),","const EXW=mudMat(WORN),EXS=mudMat(STEEL),EXY=mudMat(YD),")
rep("if(q.material===WORN)q.material=EXW;else if(q.material===STEEL)q.material=EXS}","if(q.material===WORN)q.material=EXW;else if(q.material===STEEL)q.material=EXS;else if(q.material===YD)q.material=EXY}")
rep('<span class="tag">prototip v0.23</span>','<span class="tag">prototip v0.24.1</span>')
open(p,'w').write(s);print('p27 ok')
