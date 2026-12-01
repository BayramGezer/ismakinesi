/* ---------- Cevher alanı: nehir kıyısında plaser altın, doğudaki kaya platonun altında cevher kütleleri ---------- */
// malzeme kodu: altın içeren malzeme mf = 2.6 + 20·(g/t). Karışınca kod doğrusal karıştığından altın korunur (seyrelme gerçekçi)
const ORE=g=>2.6+20*g,oreG=mf=>Math.max(0,(mf-2.6)/20);
const RIVC=x=>RZ+Math.sin(x*0.07)*1.5;
var PLC=null,OREB=null;
function placerG(x,z){if(!PLC)return 0;const d=Math.abs(z-RIVC(x));if(d>14)return 0;let g=0;for(const[px,a,w]of PLC)g+=a*Math.exp(-(((x-px)/w)**2));return g*(1-d/14)*(0.55+0.45*Math.sin(x*0.9+z*0.4)**2)}
function oreAt(x,y,z){if(!OREB)return 0;let g=0;
  for(const[cx,cy,cz,rx,ry,rz,pk]of OREB){const q=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(q<1)g=Math.max(g,pk*(1-q*q))}
  if(y>-3.4&&y<0.8&&Math.abs(z-RZ)<17){const p=placerG(x,z);if(p>0)g=Math.max(g,p*(0.45+0.55*sstep(0.8,-2.6,y)))}
  return g}
PLC=[[-62,2.8,14],[-22,2.0,11],[18,3.6,9],[52,2.4,13],[88,3.2,11],[-96,2.2,9]];
OREB=[[72,-1,-38,14,8,10,4.2],[94,-2,-22,7,7,6,6.5],[57,-3,-50,9,6,7,2.6],[84,-8,-40,10,5,8,3.4]];

