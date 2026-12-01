/* ---------- v0.30: kovayla gevşek toprağa bastırınca makinenin önü kalkar ----------
   Gevşek toprakta kova sırtının taşıma tepkisi (bodyForce2) makinenin önünü kaldırmaya yeten kuvveti (devrilme kenarı etrafındaki
   ağırlık momenti / kol) aşarsa bom daha aşağı inmez; bom hareketi makinenin önünü kaldırır (sağlam zemindeki exContact mod 2 ile aynı). */
const _llr=new V3(),_llp=new V3();var LLIFT={n:0};
function looseFreq(px,pz){const dc=Math.cos(ex.swing),ds=Math.sin(ex.swing),L=EXSC*Math.min(2.3/Math.max(1e-3,Math.abs(dc)),1.62/Math.max(1e-3,Math.abs(ds)));
  _llr.set(dc,0,-ds).applyQuaternion(chassis.quaternion);_llr.y=0;_llr.normalize();_llp.copy(chassis.position).addScaledVector(_llr,-L);
  const d=(px-_llp.x)*_llr.x+(pz-_llp.z)*_llr.z;return d>0.3?Math.max(0,exMassMoment(_llp,_llr))/d:1e12}
function looseLift(prev,dt){if(ex.tool!=='bucket'||!ex.u||ex.u.boom>-0.1||BODYF.y<=1||TCUT>0)return;const db=prev[1]-ex.boom;if(db<=0)return;
  const Fq=looseFreq(BODYP.x,BODYP.z);if(BODYF.y<Fq*0.95)return;
  ex.boom=prev[1];ex.lift=Math.min(LIFTMAX,ex.lift+Math.min(LIFTRATE*dt,db*1.2));ex.liftHold=0.15;ex.lv=0;pose();LLIFT.n++}

// kova boşluğuna gevşek toprak ancak ağız kenarı toprağın içindeyse (toprak kenardan taşıp girebilir) alınır: ağzı yukarıda, sırtıyla bastırılan kova toprağı "yutmaz"
var RIMY=0,PRESSF=false;const _rim=new V3();function rimLow(){let y=1e9;for(const p of[SHELL[0],SHELL[SHELL.length-1]]){_rim.set(p[0],p[1],0).applyMatrix4(bkG.matrixWorld);y=Math.min(y,_rim.y)}return y}

/* v0.30 kova sırtı/tabanı ile bastırma: dişler kesmiyorken taban altındaki sağlam zemin en fazla ~5 cm göçer (basınç ampulü sıkışır),
   sonrası taşıma; kuvvet artarsa makinenin önü kalkar. Diş kesimi (TCUT) sürerken sınır yok. */
var YLD=new Map(),YDt=0;const YCAP=0.05;
function yCap(k){const e=YLD.get(k);return e&&YDt-e.t<2?Math.max(0,YCAP-e.d):YCAP}
function yAdd(k,r){const e=YLD.get(k);if(e&&YDt-e.t<2){e.d+=r;e.t=YDt}else YLD.set(k,{d:r,t:YDt});if(YLD.size>4000)YLD.clear()}

