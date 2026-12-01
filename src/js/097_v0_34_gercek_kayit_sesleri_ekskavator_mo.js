/* ==================== v0.34: gerçek kayıt sesleri (ekskavatör motoru, dozer motoru, patlatma) ====================
   snd/*.mp3 yüklenirse bu makinelerde motor sentezinin gövdesi (harmonikler, yanma tıkırtısı, uğultu) kayıtla değişir;
   marş, hidrolik, valf, palet, kazı sesleri sentezde kalır. Dosya gelmezse eski sentez çalışır. */
const SMP={b:{},s:{},g:{},on:null,ld:0};
function smpKey(){return MACH==='ex'||MACH==='ex2'||MACH==='ex3'?'ex':MACH==='dz'?'dz':null}
function smpMute(){return SMP.on?0:1}
function smpDecode(C,ab){return new Promise(res=>{try{const p=C.decodeAudioData(ab,res,()=>res(null));if(p&&p.catch)p.catch(()=>res(null))}catch(e){res(null)}})}
async function smpLoad(){const C=AU.ctx;if(!C||SMP.ld)return;SMP.ld=1;
  for(const[k,u]of[['ex','snd/excavator.mp3'],['dz','snd/dozer.mp3'],['blast','snd/blast.mp3']]){
    try{const r=await fetch(u);if(!r.ok)continue;const b=await smpDecode(C,await r.arrayBuffer());if(!b)continue;SMP.b[k]=b;
      if(k!=='blast'){const s=C.createBufferSource(),g=C.createGain();s.buffer=b;s.loop=true;s.loopStart=0.04;s.loopEnd=b.duration-0.04;g.gain.value=0;s.connect(g).connect(AU.master);s.start(0,0.04);SMP.s[k]=s;SMP.g[k]=g}}catch(e){}}}
{const _ai=audioInit;audioInit=function(){_ai();if(AU.ctx)smpLoad()}}
{const _au=audioUpdate;audioUpdate=function(dt){const k=smpKey();SMP.on=k&&SMP.s[k]?k:null;_au(dt);if(!AU.ctx||!AU.n)return;
  const t=AU.ctx.currentTime,on=AU.on&&started;
  for(const q in SMP.g){let v=0,r=1;if(on&&q===SMP.on){const M_=curM(),rpm=Math.max(1,M_.rpm),ld=M_.pow||0,ef=Math.min(1,rpm/520);
      const idle=q==='dz'?700:1050,span=q==='dz'?1100:800,rn=Math.min(1.3,Math.max(0,(rpm-idle)/span));
      v=(rpm>300?1:rpm/300)*ef*(0.42+0.22*rn+0.3*ld);r=Math.min(1.2,Math.max(0.5,0.72+0.3*rn+0.06*ld))}
    SMP.g[q].gain.setTargetAtTime(v,t,0.08);SMP.s[q].playbackRate.setTargetAtTime(r,t,0.12)}}}
{const _bl=SND.blast;SND.blast=function(){if(!sndOK())return;const b=SMP.b.blast;if(!b)return _bl&&_bl();
  const C=AU.ctx,s=C.createBufferSource(),g=C.createGain();s.buffer=b;g.gain.value=1.1;s.connect(g).connect(AU.master);s.start()}}

