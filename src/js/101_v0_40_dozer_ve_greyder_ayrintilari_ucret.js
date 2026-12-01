/* ==================== v0.40: dozer ve greyder ayrıntıları (ücretsiz sürümün vitrini) ==================== */
// --- Dozer (D9 sınıfı): ağır itme kolları, bıçak taşıma muylusu ve braketleri, taşma koruyucu, köşe uçları, paralelogram ripper
{const D=new THREE.Group();bladeG.add(D);
  // taşma (spill) koruyucu: bıçağın üst kenarında öne eğik plaka + kaburgalar
  const sp=box(0.07,0.42,2.6,DY,D,0.02,2.12,0);sp.rotation.z=-0.18;
  for(const z of[-1.1,-0.37,0.37,1.1]){const r=box(0.22,0.4,0.06,DYD,D,-0.08,2.0,z);r.rotation.z=-0.18}
  // köşe uçları (end bit) ve kesici kenar cıvataları
  for(const s of[-1,1]){box(0.16,0.34,0.36,STEEL,D,0.04,0.17,s*1.98)}
  for(let i=0;i<9;i++){const c=cyl(0.025,0.03,DARK,D,0.09,0.06,-1.7+i*0.425,'x',6);c.noOutline=true}
  // itme kolu muylusu (bıçak arkasında), kaldırma silindiri braketleri, tilt braketi
  for(const s of[-1,1]){cyl(0.16,0.34,DARK,D,-0.5,0.45,s*1.6,'z',12);box(0.36,0.42,0.1,DYD,D,-0.48,0.45,s*1.42);
    for(const d of[-0.11,0.11])box(0.32,0.34,0.05,DYD,D,-0.6,1.55,s*0.95+d)}
  box(0.3,0.3,0.12,DYD,D,-0.62,1.25,1.33);
  outline(D)}
// itme kolları gerçek D9'daki gibi kalın kutu kesit (eski ince çubuk yerine)
{const G=new THREE.BoxGeometry(0.34,1,0.3);for(const l of dzArms){l.b.geometry=G;for(const c of l.b.children)if(c.isOutline)c.geometry=G}}
// palet şasisi: avara yay muhafazası, palet koruyucular, makaraları örten yan plaka
{const P=new THREE.Group();dzG.add(P);
  for(const s of[-1,1]){const z=s*1.125;
    box(1.25,0.32,0.36,DYD,P,1.05,0.62,z);                       // ön avara yay muhafazası
    box(3.0,0.1,0.08,DARK,P,0.05,0.32,z+s*0.27);                  // makara koruyucu
    for(const x of[-1.25,-0.35,0.55,1.45])box(0.12,0.26,0.06,DARK,P,x,0.42,z+s*0.27);
    box(0.5,0.08,0.4,STEEL,P,-0.2,2.05,s*1.42);                   // çamurluk üstü basamak
    cyl(0.025,1.1,DARK,P,-0.95,2.6,s*1.55,'x',6);for(const x of[-1.45,-0.45])cyl(0.025,0.55,DARK,P,x,2.33,s*1.55,null,6)}
  // kaput yan kapak ayrımları, ön ızgara koruma çerçevesi
  for(const s of[-1,1]){for(const x of[0.2,1.4])box(0.03,1.0,0.02,DYD,P,x,1.95,s*0.745);box(0.12,1.45,0.1,DYD,P,2.5,1.9,s*0.76)}
  box(0.12,0.12,1.62,DYD,P,2.5,2.62,0);
  outline(P)}
// ripper: paralelogram bağlantı (üst ve alt kollar) + kiriş uçlarında kulaklar
const dzRipL=[makeLink(0.12,0.16),makeLink(0.12,0.16),makeLink(0.14,0.2),makeLink(0.14,0.2)];
for(const l of dzRipL){l.b.material=DARK;outline(l.g)}
{const R=new THREE.Group();ripG.add(R);for(const s of[-1,1]){box(0.42,0.5,0.08,DY,R,-3.15,1.35,s*0.6)}cyl(0.09,1.3,STEEL,R,-3.05,1.15,0,'z',10);outline(R)}
{const _dl=dzDrawLinks;dzDrawLinks=function(){_dl();for(let i=0;i<2;i++){const s=i?1:-1;
  _p1.set(-2.55,1.62,s*0.42);dzG.localToWorld(_p1);_p2.set(-3.05,1.48-DZ.rp,s*0.42);dzG.localToWorld(_p2);placeLink(dzRipL[i],_p1,_p2);
  _p1.set(-2.62,0.88,s*0.62);dzG.localToWorld(_p1);_p2.set(-3.1,1.12-DZ.rp,s*0.62);dzG.localToWorld(_p2);placeLink(dzRipL[2+i],_p1,_p2)}}}
// --- Greyder (140 sınıfı): mafsal silindirleri, ön dingil bağlantısı, daire döndürme dişlisi, bıçak yan kaydırma silindiri, kaput tutamakları
{const Q=new THREE.Group();gdG.add(Q);
  for(const s of[-1,1]){cyl(0.07,0.95,DARK,Q,-0.35,1.3,s*0.42,'x',10);cyl(0.04,0.4,CHROME,Q,0.25,1.3,s*0.42,'x',8)}   // mafsal (direksiyon) silindirleri
  box(0.14,0.12,1.75,DARK,Q,GD_XF-0.32,GD_RW+0.12,0);                       // ön tekerlek bağlantı (rot) çubuğu
  cyl(0.06,0.7,DARK,Q,GD_XF+0.12,GD_RW+0.42,0.45,'z',8);                    // ön tekerlek eğme silindiri
  for(const s of[-1,1]){cyl(0.02,2.0,DARK,Q,-3.45,2.48,s*0.62,'x',6);for(const x of[-4.3,-2.6])cyl(0.02,0.1,DARK,Q,x,2.43,s*0.62,null,6)}   // kaput tutamakları
  box(0.5,0.12,0.5,DARK,Q,-3.0,2.45,0);                                     // hava filtresi tabanı
  box(0.03,0.75,0.02,GDYD,Q,-3.2,1.86,0.755);box(0.03,0.75,0.02,GDYD,Q,-3.2,1.86,-0.755);
  outline(Q)}
{const C=new THREE.Group();gdC.add(C);box(0.42,0.26,0.36,DARK,C,0.62,0.12,0);cyl(0.11,0.22,DARK,C,0.62,0.33,0,null,10);   // daire döndürme dişli kutusu
  for(let i=0;i<24;i++){const a=i/24*Math.PI*2,t=box(0.06,0.06,0.08,STEEL,C,Math.cos(a)*0.96,0,Math.sin(a)*0.96);t.rotation.y=-a;t.noOutline=true}
  outline(C)}
{const B=new THREE.Group();gdB.add(B);cyl(0.055,2.0,DARK,B,-0.36,0.47,-0.35,'z',10);cyl(0.032,1.1,CHROME,B,-0.36,0.47,1.15,'z',8);   // yan kaydırma silindiri
  for(const z of[-1.3,1.6])box(0.16,0.14,0.1,GDYD,B,-0.33,0.47,z);outline(B)}

