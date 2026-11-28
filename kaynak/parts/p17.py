p='/home/claude/ekskavator/index.html';s=open(p).read()
def rep(a,b,cnt=1):
    global s
    n=s.count(a)
    assert n>=1,('MISSING',a[:110])
    if cnt==1: assert n==1,(n,a[:110])
    s=s.replace(a,b)
P='/home/claude/ekskavator/parts/'
# --- module v17 after v16
rep("/* ---------- Makine seçimi ve motorlar ---------- */",open(P+'v17.js').read()+"\n/* ---------- Makine seçimi ve motorlar ---------- */")
# --- map
rep("const N=736,SIZE=230,","const N=MOBILE?801:913,SIZE=320,")
rep("for(let t=0;t<600&&n<52;t++){","HILLS.push([-120,-110,5,700],[-60,-138,4,600],[118,-142,5,700],[146,30,6,800],[104,132,5,700],[-136,122,6,900],[-148,0,5,600],[34,146,3,500],[-96,-42,3.5,450],[150,-96,5,600],[-104,70,3,500],[70,96,3,450],[-10,-140,3,600]);\n  for(let t=0;t<600&&n<0;t++){")
rep("const bench=(4.5*sstep(23.6,27.2,x)+4.5*sstep(44,47.6,x))*sstep(-66,-62,z)*(1-sstep(-8.5,-5,z));","const bench=(4.5*sstep(23.6,27.2,x)+4.5*sstep(44,47.6,x))*sstep(-66,-62,z)*(1-sstep(-8.5,-5,z))*(1-sstep(118,126,x));")
rep("for(let t=0;t<8000&&n<420;t++)","for(let t=0;t<8000&&n<170;t++)")
rep("||Math.hypot(x-SHP.x,z-SHP.z)<10||v15Excl(x,z))continue;","||Math.hypot(x-SHP.x,z-SHP.z)<10||v15Excl(x,z)||streetD(x,z)<5||inField(x,z)||(x>-44&&x<-4&&z>-34&&z<-4))continue;")
# terrain tiles with frustum culling
rep("const tMesh=hfMesh(T,SIZE,SIZE,soilMat);","""const tMesh=hfMesh(T,SIZE,SIZE,soilMat);
{const g=tMesh.geometry,TS=48,nt=Math.ceil((N-1)/TS);tMesh.visible=false;
  for(let tj=0;tj<nt;tj++)for(let ti=0;ti<nt;ti++){const i0=ti*TS,i1=Math.min(N-1,i0+TS),j0=tj*TS,j1=Math.min(N-1,j0+TS),idx=new Uint32Array((i1-i0)*(j1-j0)*6);let q=0;
    for(let j=j0;j<j1;j++)for(let i=i0;i<i1;i++){const a=j*N+i;idx[q++]=a;idx[q++]=a+N;idx[q++]=a+1;idx[q++]=a+N;idx[q++]=a+N+1;idx[q++]=a+1}
    const tg=new THREE.BufferGeometry();for(const k in g.attributes)tg.setAttribute(k,g.attributes[k]);tg.setIndex(new THREE.BufferAttribute(idx,1));
    const cx=-HALF+(i0+i1)/2*DX,cz=-HALF+(j0+j1)/2*DX,r=Math.hypot((i1-i0)*DX,(j1-j0)*DX)/2;tg.boundingSphere=new THREE.Sphere(new THREE.Vector3(cx,2,cz),Math.hypot(r,22));
    const m=new THREE.Mesh(tg,soilMat);m.receiveShadow=true;scene.add(m)}}""")
rep("const k=Math.min(N-1,y*4)*N+Math.min(N-1,x*4),","const k=Math.min(N-1,Math.round(y*(N-1)/143))*N+Math.min(N-1,Math.round(x*(N-1)/143)),")
# fields colour + grass
rep("  if(hf===T&&AS[k]&&h-hf.b[k]<0.06){","  if(hf===T&&FIELDK[k]&&hf.c[k]>0.5&&Math.abs(h-hf.h0[k])<0.05){const f=FIELDK[k]>>1,st=FIELDK[k]&1;p=FCOL[f*2+st]}\n  else if(hf===T&&AS[k]&&h-hf.b[k]<0.06){")
rep("const PAL={","const FCOL=[0,0,C3('#d9b54a'),C3('#c39d38'),C3('#7a5232'),C3('#664428'),C3('#86c046'),C3('#6aa832')];\nconst PAL={")
rep("if(!ROADK[k]&&!AS[k]&&!PADK[k]&&!gDist(k)","if(!ROADK[k]&&!AS[k]&&!PADK[k]&&!FIELDK[k]&&!gDist(k)")
# --- rock truck (articulated)
a=s.index("// şasi\nfor(const s of[-1,1])box(7.6,0.32,0.2,DARK,truck,0.05,1.02,s*0.48);");b=s.index("const hoist=makeCyl(0.12,0.08);let hoists=[hoist];")+len("const hoist=makeCyl(0.12,0.08);let hoists=[hoist];")
s=s[:a]+open(P+'adt.js').read()+s[b:]
rep("let TBOX=[[-3.95,4.4,0.5,1.22,-0.75,0.75],[1.8,4.1,1.0,3.15,-1.2,1.2],[1.95,3.5,0,1.3,-1.45,1.45],[-3.5,-0.55,0,1.3,-1.45,1.45],[4.0,4.4,0.75,1.15,-1.3,1.3]];",
    "let TBOX=[[-3.95,4.3,0.6,1.2,-0.6,0.6],[0.85,2.35,1.55,3.45,-1.05,1.05],[1.95,4.3,0.9,2.25,-0.85,0.85],[1.9,3.6,0,1.3,-1.45,1.45],[-3.5,-0.55,0,1.3,-1.45,1.45]];")
rep("cab:[2.55,2.6,0.45],look:[14,0.8,0.2],camY:2.6,camD:19,hoistPts:[[[1.4,1.15,0],[4.6,-0.12,0],0.9]],exh:[1.6,3.35,1.05]","cab:[1.55,2.75,0],look:[14,0.8,0],camY:2.6,camD:19,hoistPts:[[[0.25,1.15,0],[4.6,-0.12,0],1.0]],exh:[3.55,2.85,0.55]")
rep("  bedG.rotation.z=TRK.tip;tailG.rotation.z=-TRK.tip*1.05;","  if(truck.userData.front)truck.userData.front.rotation.y=TRK.steer*0.85;bedG.rotation.z=TRK.tip;tailG.rotation.z=-TRK.tip*1.05;")
rep("tr:'Kamyon 6x6'","tr:'Kaya kamyonu'")
rep('id="mTr" checked> Kamyon (6x6 damper)','id="mTr" checked> Kaya kamyonu (belden kırma, 6x6)')
# --- mining truck
a=s.index("  // şasi, ön güverte, motor kaputu, ızgara");b=s.index("  const tl=new THREE.Group();bg.add(tl);")+len("  const tl=new THREE.Group();bg.add(tl);")
s=s[:a]+open(P+'mt.js').read()+s[b:]
rep("cab:[4.45,4.75,2.55],look:[24,2.0,0.6]","cab:[4.4,5.45,-2.45],look:[24,2.4,-0.8]")
rep("exh:[2.6,6.0,-1.6]","exh:[3.3,5.25,1.45]")
rep("TBOX:[[-6.0,6.3,1.0,2.7,-1.4,1.4],[3.2,6.4,2.6,5.5,-3.7,3.7],","TBOX:[[-6.0,6.3,1.0,2.7,-1.4,1.4],[3.2,6.6,2.6,6.1,-3.7,3.7],")
rep("[9.55,9.85,0.1,3.75,-3.5,3.5],[9.6,12.3,3.45,3.75,-3.5,3.5]","[9.55,9.85,0.1,4.2,-3.5,3.5],[9.6,12.6,3.95,4.25,-3.7,3.7]")
# --- dozer polish
rep("box(2.75,1.25,1.45,DY,dzG,1.0,1.95,0);\nbox(2.6,0.18,1.25,DY,dzG,1.0,2.62,0);",
    "rbox(2.75,1.25,1.48,0.14,DY,dzG,1.0,1.95,0);\nrbox(2.6,0.14,1.3,0.05,DY,dzG,1.0,2.6,0);for(const s of[-1,1]){for(const x of[0.1,1.0,1.9])cyl(0.025,0.45,DY,dzG,x,2.85,s*0.68,null,6);cyl(0.025,1.9,DY,dzG,1.0,3.08,s*0.68,'x',6)}\n{const LT=M('#fff6c9',0,0,{emissive:lin('#fff3b0'),emissiveIntensity:0.6});for(const s of[-1,1]){const l=box(0.08,0.14,0.22,LT,dzG,2.55,2.7,s*0.55);l.noOutline=true}}\nfor(let q=0;q<4;q++)box(0.03,1.2,0.03,DY,dzG,2.53,1.9,-0.6+q*0.4);")
rep("box(0.7,0.85,2.5,DY,dzG,-2.3,1.65,0);","rbox(0.75,0.9,2.5,0.14,DY,dzG,-2.3,1.65,0);cyl(0.1,0.08,DARK,dzG,-2.3,2.12,0.8,null,10);for(let q=0;q<3;q++)box(0.3,0.04,0.25,STEEL,dzG,-0.9,0.9+q*0.32,-1.25);")
rep("{const x0=-1.75,x1=-0.2,cx=(x0+x1)/2;box(1.7,0.12,2.0,DY,dzG,cx,3.82,0);","{const x0=-1.75,x1=-0.2,cx=(x0+x1)/2;rbox(1.85,0.14,2.15,0.05,DY,dzG,cx,3.84,0);box(0.7,0.25,0.7,DYD,dzG,cx-0.3,4.0,0);{const LT=M('#fff6c9',0,0,{emissive:lin('#fff3b0'),emissiveIntensity:0.6});for(const z of[-0.7,0.7]){box(0.08,0.12,0.2,LT,dzG,x1+0.1,3.78,z).noOutline=true;box(0.08,0.12,0.2,LT,dzG,x0-0.1,3.78,z).noOutline=true}}")
# --- shovel polish
rep("box(5.9,2.7,5.4,SO,shUp,-2.6,2.15,-0.45);","rbox(5.9,2.7,5.4,0.22,SO,shUp,-2.6,2.15,-0.45);")
rep("box(1.7,3.0,6.6,SOD,shUp,-5.95,1.5,0);","rbox(1.7,3.0,6.6,0.3,SOD,shUp,-5.95,1.5,0);")
rep("box(2.6,2.3,2.4,SO,shUp,2.85,4.75,2.15).noOutline=true;","rbox(2.6,2.3,2.4,0.12,SO,shUp,2.85,4.75,2.15).noOutline=true;")
rep("  box(2.2,1.9,2.6,SOD,shUp,3.4,1.45,0)}","  box(2.2,1.9,2.6,SOD,shUp,3.4,1.45,0);\n  {const LT=M('#fff6c9',0,0,{emissive:lin('#fff3b0'),emissiveIntensity:0.6});for(const z of[-2.6,-1.2,0.6])box(0.1,0.25,0.4,LT,shUp,0.36,3.3,z).noOutline=true;for(const z of[-3.0,3.0])box(0.4,0.25,0.1,LT,shUp,-4.0,3.2,z*1.07).noOutline=true}\n  box(2.6,1.6,1.2,SGR,shUp,-0.6,1.6,-3.0);box(2.0,1.4,0.9,SOD,shUp,-3.2,1.5,3.0);for(let q=0;q<4;q++)box(0.6,0.05,0.04,SGR,shUp,-3.2,1.0+q*0.3,3.46)}")
# --- registry: harvester
rep(",'dr','ch','pv','rl','pk'];",",'dr','ch','pv','rl','pk','hv'];")
rep("rl:'Silindir',pk:'Pikap'}","rl:'Silindir',pk:'Pikap',hv:'Harvester'}")
rep("rl:VEH.rl,pk:VEH.pk});","rl:VEH.rl,pk:VEH.pk,hv:VEH.hv});")
rep("{const dk={Digit7:'dr',Digit8:'ch',Digit9:'pv',Digit0:'rl',Minus:'pk'}[e.code];","{const dk={Digit7:'dr',Digit8:'ch',Digit9:'pv',Digit0:'rl',Minus:'pk',Equal:'hv'}[e.code];")
rep("pk:$('mPk').checked};","pk:$('mPk').checked,hv:$('mHv').checked};")
rep('<label><input type="checkbox" id="mPk" checked> Pikap</label>','<label><input type="checkbox" id="mPk" checked> Pikap</label>\n    <label><input type="checkbox" id="mHv" checked> Harvester (ağaç kesme)</label>')
rep("<li><kbd>X</kbd>Dolu delikleri ateşle</li></ul></div>","<li><kbd>X</kbd>Dolu delikleri ateşle (💥 düğmesi)</li></ul></div>\n    <div><h3>Harvester (=)</h3><ul><li><kbd>W</kbd><kbd>S</kbd><kbd>A</kbd><kbd>D</kbd>Sür</li><li><kbd>Space</kbd>Vinç menzilindeki ağacı kes ve tomrukla</li><li>Kalan kütüğü ekskavatör kovası ya da dozerle sök</li></ul></div>")
rep('<span class="tag">prototip v0.16</span>','<span class="tag">prototip v0.17</span>')
open(p,'w').write(s);print('p17 ok')
