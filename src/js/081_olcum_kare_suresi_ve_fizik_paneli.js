/* ---------- Ölçüm: kare süresi ve fizik paneli ---------- */
var PERF={f:0,fs:0,ph:0,n:0,max:0};
function perfAdd(fms,pms){PERF.f+=fms;PERF.ph+=pms;PERF.n++;PERF.max=Math.max(PERF.max,fms)}
let FIZP=null,FIZT=0,LBASE=null,LLAST=null;
function fizToggle(){if(!FIZP){FIZP=document.createElement('div');FIZP.id='fizP';FIZP.style.cssText='position:fixed;left:8px;bottom:74px;z-index:30;background:rgba(20,22,26,.82);color:#e8e6df;font:12px/1.45 ui-monospace,Menlo,monospace;padding:8px 10px;border-radius:8px;max-width:min(400px,calc(100vw - 16px));pointer-events:auto;white-space:pre-wrap;font-size:'+(MOBILE?'10.5px':'12px');
    FIZP.onclick=e=>{e.stopPropagation();const t=performance.now();const L=massLedger();if(!LBASE){LBASE=L}LLAST=L;fizUpd(true)};document.body.append(FIZP);FIZP.style.display='block';toast('Fizik paneli: kütleyi ölçmek için panele dokun');return}
  FIZP.style.display=FIZP.style.display==='none'?'block':'none'}
function fizUpd(force){if(!FIZP||FIZP.style.display==='none')return;const now=performance.now();if(!force&&now-FIZT<300)return;FIZT=now;
  const fps=PERF.n?1000/(PERF.f/PERF.n):0,ph=PERF.n?PERF.ph/PERF.n:0;let t='Kare '+(PERF.n?(PERF.f/PERF.n).toFixed(1):'-')+' ms ('+fps.toFixed(0)+' fps) · fizik '+ph.toFixed(1)+' ms · en kötü '+PERF.max.toFixed(0)+' ms\n';PERF.f=PERF.ph=PERF.n=0;PERF.max=0;
  if(MACH==='ex'){t+='Kazı: '+(CUTFS.length()*DIGK/1000).toFixed(1)+' kN · derinlik '+(DIGDBG.d*100).toFixed(0)+' cm · kesme açısı '+DIGDBG.al.toFixed(0)+'° · '+DIGDBG.mat+'\n';
    t+='Kova: '+ex.load.toFixed(2)+' m³ · '+(ex.load*rhoL(ex.mf||0)/1000).toFixed(2)+' t · bom basıncı '+((ex.p.boom||0)/1e5).toFixed(0)+' bar\n';
    t+='Denge: '+(BAL.stab>9?'>9':BAL.stab.toFixed(2))+' · kaldırma kap. '+(BAL.cap>9e4?'∞':(BAL.cap/1000).toFixed(1)+' t')+(ex.tip>0.005?' · ÖNE YATIK '+(ex.tip/DEG).toFixed(1)+'°':'')+'\n'}
  t+='Zemin: basınç '+(TERR.p/1000).toFixed(0)+' kPa · batma '+(TERR.z*100).toFixed(1)+' cm · taşıma gücü '+(TERR.q>1e11?'-':(TERR.q/1000).toFixed(0)+' kPa')+'\n';
  {const p=curM(),k=T.near(p.x,p.z);if(k>=0){const P=props(k);t+='Altındaki: '+(P.intact?'sağlam ':'gevşek ')+MAT[P.kind].n+' · ρ '+P.rho.toFixed(0)+' · φ '+(P.phi/DEG).toFixed(0)+'° · c '+(P.c/1000).toFixed(1)+' kPa · nem '+(WET?WET[wq(k)]:0).toFixed(2)+'\n'}}
  if(LLAST){const d=LLAST.total-LBASE.total-(LLAST.src-LBASE.src)+(LLAST.sink-LBASE.sink);t+='Kütle: '+(LLAST.total/1e6).toFixed(1)+' bin t · fark '+(d/1000).toFixed(2)+' t (dokun: yeniden ölç)'}else t+='Kütle defteri: panele dokun';
  FIZP.textContent=t}
function v25Step(dt){PLOWF.multiplyScalar(Math.exp(-dt/0.08));exBalance(dt)}

