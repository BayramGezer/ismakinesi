/* ---------- Ses (dizel motor + hidrolik sentezi) ---------- */
const AU={on:true};
const sfx={beep(){},clang(){},scrapeRock(){},clank(){},drop(){},hit(){},hammer(){},rockHit(){}};
function audioInit(){if(AU.ctx)return;try{
  const C=new(window.AudioContext||window.webkitAudioContext)();AU.ctx=C;
  const G=(v=0)=>{const g=C.createGain();g.gain.value=v;return g},Fl=(t,f,q=0.7)=>{const b=C.createBiquadFilter();b.type=t;b.frequency.value=f;b.Q.value=q;return b};
  const master=G(0.9),cab=Fl('lowpass',16000),comp=C.createDynamicsCompressor();master.connect(cab).connect(comp).connect(C.destination);AU.master=master;AU.cab=cab;
  const nb=C.createBuffer(1,C.sampleRate*2,C.sampleRate),nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;
  const noise=()=>{const s=C.createBufferSource();s.buffer=nb;s.loop=true;s.start(0,Math.random()*1.5);return s};
  // motor: 6 silindirli 4 zamanlı dizel -> 3. derece yanma baskın, 1. derece dengesizlik, 6/9/12 harmonikler
  const ord=new Float32Array(26),re=new Float32Array(26);[[1,.35],[2,.15],[3,1],[4,.22],[5,.1],[6,.55],[7,.08],[8,.07],[9,.32],[10,.05],[12,.2],[15,.09],[18,.1],[21,.04],[24,.04]].forEach(([n,a])=>ord[n]=a);
  const eng=C.createOscillator();eng.setPeriodicWave(C.createPeriodicWave(re,ord));const engLP=Fl('lowpass',700),engG=G(0);eng.connect(engLP).connect(engG).connect(master);eng.start();
  // yanma tıkırtısı: gürültü, ateşleme frekansıyla genlik modülasyonu
  const cl=noise(),clBP=Fl('bandpass',1500,0.9),clAM=G(0.5),mod=C.createOscillator();mod.type='sawtooth';const modG=G(0.5);mod.connect(modG).connect(clAM.gain);mod.start();
  const clOut=G(0);cl.connect(clBP).connect(clAM).connect(clOut).connect(master);
  const rum=noise(),rumLP=Fl('lowpass',180),rumG=G(0);rum.connect(rumLP).connect(rumG).connect(master);
  const tur=C.createOscillator();tur.type='sine';const turG=G(0);tur.connect(turG).connect(master);tur.start();
  // hidrolik pompa: 9 pistonlu eksenel pompa -> 9. ve 18. derece
  const pu=C.createOscillator();pu.type='triangle';const pu2=C.createOscillator();pu2.type='sine';const puG=G(0),pu2G=G(0);pu.connect(puG).connect(master);pu2.connect(pu2G).connect(master);pu.start();pu2.start();
  const hs=noise(),hsF=Fl('highpass',2800),hsG=G(0);hs.connect(hsF).connect(hsG).connect(master);
  // tahliye valfi: dar bant tıslama + ıslık
  const rl=noise(),rlF=Fl('bandpass',2300,9),rlG=G(0);rl.connect(rlF).connect(rlG).connect(master);
  const rs=C.createOscillator();rs.frequency.value=1480;const lfo=C.createOscillator();lfo.frequency.value=7;const lfoG=G(25);lfo.connect(lfoG).connect(rs.frequency);const rsG=G(0);rs.connect(rsG).connect(master);rs.start();lfo.start();
  // dönüş dişli sesi
  const sw=C.createOscillator();sw.type='sine';const swG=G(0);sw.connect(swG).connect(master);sw.start();
  // kazı sürtünmesi
  const sc=noise(),scF=Fl('bandpass',520,0.6),scG=G(0);sc.connect(scF).connect(scG).connect(master);
  const sl=noise(),slF=Fl('lowpass',140),slG=G(0);sl.connect(slF).connect(slG).connect(master);
  // marş motoru: elektrikli marş vınlaması + sıkıştırma zamanlarıyla dalgalanma
  const stO=C.createOscillator();stO.type='sawtooth';stO.frequency.value=155;const stF=Fl('bandpass',900,1.2),stAM=G(0.5),stL=C.createOscillator();stL.frequency.value=7;const stLG=G(0.45);stL.connect(stLG).connect(stAM.gain);
  const stG=G(0);stO.connect(stF).connect(stAM).connect(stG).connect(master);stO.start();stL.start();
  AU.n={eng,engLP,engG,mod,clOut,rumG,tur,turG,pu,pu2,puG,pu2G,hsG,rlG,rsG,sw,swG,scG,slG,stG,stO};
  const one=(freqs,decay,gain,nf,nq,ng,ntype='bandpass')=>{const t=C.currentTime,o=G(0);o.connect(master);o.gain.setValueAtTime(gain,t);o.gain.exponentialRampToValueAtTime(0.0001,t+decay);
    for(const f of freqs){const s=C.createOscillator();s.frequency.value=f*(0.96+Math.random()*0.08);s.connect(o);s.start(t);s.stop(t+decay+0.05)}
    if(nf){const s=C.createBufferSource();s.buffer=nb;const f=Fl(ntype,nf,nq),g=G(ng);s.connect(f).connect(g).connect(o);s.start(t,Math.random());s.stop(t+decay+0.05)}};
  let lastDrop=0,lastClank=0;
  // ağır çelik darbesi: düşük frekanslı gövde vuruşu + kısa kırılma gürültüsü + boğuk sac tınısı
  sfx.hit=(a,what)=>{const t=C.currentTime,g0=0.18+0.4*a;
    const o=C.createOscillator(),og=G(0);o.frequency.setValueAtTime(110,t);o.frequency.exponentialRampToValueAtTime(48,t+0.16);og.gain.setValueAtTime(g0,t);og.gain.exponentialRampToValueAtTime(0.0001,t+0.3);o.connect(og).connect(master);o.start(t);o.stop(t+0.35);
    const s=C.createBufferSource();s.buffer=nb;const f=Fl('bandpass',what==='truck'?700:900,0.9),ng=G(0);ng.gain.setValueAtTime(g0*1.6,t);ng.gain.exponentialRampToValueAtTime(0.0001,t+0.11);s.connect(f).connect(ng).connect(master);s.start(t,Math.random());s.stop(t+0.15);
    const lp=Fl('lowpass',900),rg=G(0);rg.gain.setValueAtTime(g0*0.12,t);rg.gain.exponentialRampToValueAtTime(0.0001,t+(what==='truck'?0.5:0.3));lp.connect(rg).connect(master);
    for(const fr of[143,238,371]){const r=C.createOscillator();r.frequency.value=fr*(0.97+Math.random()*0.06);r.connect(lp);r.start(t);r.stop(t+0.55)}};
  sfx.scrapeRock=()=>one([],0.18,0.35,3300,2,2);
  sfx.clank=(big)=>{const t=C.currentTime;if(t-lastClank<0.025)return;lastClank=t;if(big)one([95,170],0.1,0.16,900,2.5,2.4);else one([150],0.07,0.12,1250,3,2.2)};
  // kırıcı darbesi: keski uçta sert metal vuruş + gövdeden gelen tok darbe + kısa tınlama
  sfx.hammer=()=>{const t=C.currentTime;one([1320,2210],0.05,0.22,3200,1.5,2.2);
    const o=C.createOscillator(),g=G(0);o.frequency.setValueAtTime(140,t);o.frequency.exponentialRampToValueAtTime(60,t+0.07);g.gain.setValueAtTime(0.38,t);g.gain.exponentialRampToValueAtTime(0.0001,t+0.1);o.connect(g).connect(master);o.start(t);o.stop(t+0.12);
    one([410,690],0.18,0.03,0,0,0)};
  sfx.beep=()=>{const t=C.currentTime,o=C.createOscillator(),g=G(0);o.type='square';o.frequency.value=1150;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(0.05,t+0.01);g.gain.setValueAtTime(0.05,t+0.4);g.gain.linearRampToValueAtTime(0,t+0.42);const f=Fl('bandpass',1150,3);o.connect(f).connect(g).connect(master);o.start(t);o.stop(t+0.45)};
  let lastRk=0;sfx.rockHit=n=>{const t=C.currentTime;if(t-lastRk<0.06)return;lastRk=t;const a=Math.min(1,n/3);one([220,510],0.09,0.06+0.12*a,1800,1.2,2)};
  sfx.drop=(n,metal)=>{const t=C.currentTime;if(t-lastDrop<0.05)return;lastDrop=t;const a=Math.min(1,n/6);
    if(metal){one([70],0.16,0.12+0.22*a,520,0.8,2.2,'lowpass');one([160,290],0.22,0.015+0.02*a,0,0,0)}else one([55],0.24,0.08+0.18*a,300,0.7,2.4,'lowpass')};
}catch(e){AU.ctx=null}}
const trkPh={l:0,r:0};
function audioUpdate(dt){if(!AU.ctx||!AU.n)return;const C=AU.ctx,t=C.currentTime,n=AU.n,on=AU.on&&started;
  const T_=(p,v,k=0.06)=>p.setTargetAtTime(v,t,k);
  T_(AU.master.gain,on?0.9:0,0.1);T_(AU.cab.frequency,cam.mode===1?1300:16000,0.2);
  const isG=MACH==='gd'||!!VEH[MACH],isD=MACH==='dz'||isG,isT=MACH==='tr'||MACH==='mt',isS=MACH==='sh',M_=curM(),rpm=Math.max(1,M_.rpm),f1=rpm/60,rn=Math.min(1.3,Math.max(0,(rpm-(isS?1000:isT?TC.idle:VEH[MACH]?VEH[MACH].idleR:isD?700:1050))/(isS?800:isT?TC.rpmMax-TC.idle:VEH[MACH]?VEH[MACH].maxR-VEH[MACH].idleR:isD?1100:800))),ld=M_.pow||0,big=isS?1.9:isD?1.3:isT?TC.snd:1,ef=Math.min(1,rpm/520);
  T_(n.stG.gain,M_.eng===1?0.07:0,0.03);T_(n.stO.frequency,M_.eng===1?150+20*Math.sin(t*3):150,0.05);
  T_(n.eng.frequency,f1,0.05);T_(n.mod.frequency,3*f1,0.05);
  T_(n.engG.gain,smpMute()*(rpm>300?1:rpm/300)*(0.17+0.08*rn+0.12*ld)*big);T_(n.engLP.frequency,(450+650*rn+1500*ld)*(isS?0.55:isD?0.8:isT?TC.lp:1));
  T_(n.clOut.gain,smpMute()*ef*(0.025+0.035*rn+0.08*ld)*big);T_(n.rumG.gain,smpMute()*ef*(0.06+0.05*rn+0.05*ld)*big);
  T_(n.tur.frequency,1600+2600*rn*(0.6+0.4*ld),0.3);T_(n.turG.gain,ef*(0.003+0.012*rn*ld),0.3);
  const pm=isS?Math.min(1,SH.pow+(SH.relief?0.5:0)):isT?0.1:isG?Math.min(1,(M_.pow||0)*0.5):isD?Math.min(1,DZ.pow*0.6):Math.max(ex.p.boom,ex.p.arm,ex.p.bucket,ex.p.swing)/PREL;
  T_(n.pu.frequency,9*f1);T_(n.pu2.frequency,18*f1);T_(n.puG.gain,ef*(0.008+0.05*pm*Math.min(1,ld*2)));T_(n.pu2G.gain,ef*(0.004+0.02*pm));
  T_(n.hsG.gain,ef*(0.006+0.03*ld));
  const rel=(MACH==='ex'&&ex.relief)||(isS&&SH.relief);T_(n.rlG.gain,rel?0.12:0,0.03);T_(n.rsG.gain,rel?0.035:0,0.03);
  const sv=isS?Math.abs(SH.v.swing)/SHV.swing:MACH!=='ex'?0:Math.abs(ex.v.swing)/SWMAX;T_(n.sw.frequency,360+260*sv);T_(n.swG.gain,0.03*sv);
  const cp=isS?(SH.cutT<0.1?Math.min(1,SH.fcut*SH.cutV/1.2e6+0.25):0):isT?0:isG?Math.min(1,((M_.fpush||0)*Math.abs(M_.v||0))/1.2e5+(MACH==='dr'&&VEH.dr.drilling?0.35:0)):isD?Math.min(1,(DZ.fpush*Math.abs(DZ.v))/2.5e5):Math.min(1,ex.cutP/4e4);T_(n.scG.gain,0.22*cp,0.04);T_(n.slG.gain,0.3*cp,0.04);
  // palet şakırtısı: palet adımı 0.19 m
  // geri vites ikaz sesi
  if(on&&isT&&TRK.v<-0.05){TRK.beepT+=dt;if(TRK.beepT>0.9){TRK.beepT=0;sfx.beep()}}else TRK.beepT=0.85;
  if(!isT&&!isG)for(const k of['l','r']){trkPh[k]+=Math.abs(isS?SH.trk[k]:isD?DZ.trk[k]:ex.trk[k])*dt/(isS?0.62:isD?0.24:0.19);while(trkPh[k]>=1){trkPh[k]-=1;if(on)sfx.clank(isD||isS)}}
  if(on){if(hits.bed)sfx.drop(hits.bed,Bed.volume()<0.4);else if(hits.ground)sfx.drop(hits.ground,false);if(hits.rock)sfx.rockHit(hits.rock)}}

