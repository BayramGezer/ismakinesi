/* ---------- Ek model detayları: hortumlar, korkuluklar, basamaklar, aynalar, lambalar ---------- */
{const HOSE=M('#1e1f22'),LAMP=M('#fff4c2',0,0,{emissive:lin('#fff0a0'),emissiveIntensity:0.7});
  const tube=(pts,r,parent,mat=HOSE)=>{const c=new THREE.CatmullRomCurve3(pts.map(p=>new V3(...p)));const m=mesh(new THREE.TubeGeometry(c,24,r,6,false),mat,parent);return m};
  // bom ve arm üzerinde hidrolik hortumlar
  const gB=new THREE.Group();boomG.add(gB);for(const z of[-0.12,0.12])tube([[0.3,0.45,z],[1.6,0.85,z],[2.7,1.08,z],[4.2,0.82,z],[5.5,0.52,z],[5.85,0.3,z]],0.035,gB);
  const gA=new THREE.Group();armG.add(gA);for(const z of[-0.1,0.1])tube([[-0.5,0.55,z],[0.6,0.5,z],[1.8,0.32,z],[2.6,0.22,z]],0.03,gA);
  outline(gB);outline(gA);
  // üst yapı: korkuluk, basamak, ayna, lamba, kapı çerçevesi
  const gU=new THREE.Group();upper.add(gU);
  for(const x of[-1.55,-0.95,-0.4])cyl(0.022,0.4,YEL,gU,x,1.45,1.12,null,6);cyl(0.022,1.25,YEL,gU,-0.98,1.65,1.12,'x',6);
  box(0.35,0.04,0.3,STEEL,gU,1.1,0.4,-1.42);box(0.35,0.04,0.3,STEEL,gU,0.95,0.05,-1.42);
  for(const[z,s]of[[-1.32,-1],[0.62,1]]){cyl(0.015,0.5,DARK,gU,1.3,1.75,z,null,6);box(0.05,0.22,0.16,DARK,gU,1.33,2.05,z+s*0.06)}
  for(const[x,y,z]of[[1.27,1.98,-0.45],[1.27,1.98,-1.1]]){const l=box(0.08,0.1,0.14,LAMP,gU,x,y,z);l.noOutline=true}

  cyl(0.09,0.06,DARK,gU,-0.4,1.86,0.85,null,8);box(1.2,0.08,0.9,DARK,gU,-1.9,1.43,-0.4);
  outline(gU);
  {const l=box(0.12,0.12,0.16,LAMP,boomG,2.6,1.1,0.32);l.noOutline=true}
  // palet koruyucuları ve basamak
  const gC=new THREE.Group();chassis.add(gC);for(const s of[-1,1]){box(3.0,0.06,0.5,DARK,gC,0,0.88,s*1.15);box(0.3,0.05,0.25,STEEL,gC,0.9,0.95,s*1.5)}outline(gC);
  // dozer: tutamaklar, basamaklar, lambalar, egzoz başlığı
  const gD=new THREE.Group();dzG.add(gD);
  for(const s of[-1,1]){cyl(0.025,1.0,DY,gD,-1.9,2.6,s*1.0,null,6);box(0.4,0.05,0.3,STEEL,gD,-0.9,1.15,s*1.62);box(0.4,0.05,0.3,STEEL,gD,-0.9,0.75,s*1.62)}
  for(const s of[-1,1]){const l=box(0.1,0.14,0.2,LAMP,gD,-0.2,3.75,s*0.6);l.noOutline=true;const l2=box(0.1,0.14,0.2,LAMP,gD,2.5,2.65,s*0.55);l2.noOutline=true}
  cyl(0.13,0.08,DARK,gD,1.85,3.38,0.35,null,10);for(let i=0;i<4;i++)box(0.04,0.04,1.4,DARK,gD,2.0-i*0.5,2.72,0);
  tube([[2.1,2.25,0.9],[2.6,2.0,1.1],[3.0,1.6,1.3]],0.03,gD);tube([[2.1,2.25,-0.9],[2.6,2.0,-1.1],[3.0,1.6,-1.3]],0.03,gD);
  outline(gD)}

