/* ==================== v0.16: kariyer modu, cevher, sondaj, şarj, tesis, asfalt, su ==================== */
let MODE='free';const CAREER=()=>MODE==='career';
const ECO={money:300,gold:0,price:85,sold:0,prod:0,pans:0,sluiceG:0,assays:0,best:0,blasts:0,holesBl:0,oreT:0,buyT:0,paved:0,fuel:0,tasks:{},t:0};
const fmt$=v=>'$'+Math.round(v).toLocaleString('tr-TR');
const fmtG=g=>g<1000?g.toFixed(g<10?2:1)+' g':(g/1000).toFixed(2)+' kg';
function pay(c,what){if(!CAREER()||c<=0)return true;if(ECO.money<c){toast('Yetersiz para: '+fmt$(c)+' gerekiyor'+(what?' · '+what:''),'nomoney');return false}ECO.money-=c;return true}
function earn(v){if(CAREER())ECO.money+=v}

