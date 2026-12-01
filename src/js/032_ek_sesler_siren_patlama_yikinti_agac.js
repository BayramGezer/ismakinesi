/* ---------- Ek sesler: siren, patlama, yıkıntı, ağaç ---------- */
const SND={nb:null,t:{}};
function sndOK(){return AU.ctx&&AU.on&&AU.master}
function sndNoise(){if(!SND.nb){const C=AU.ctx,b=C.createBuffer(1,C.sampleRate*4,C.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<d.length;i++){const w=Math.random()*2-1;l=l*0.97+w*0.03;d[i]=w*0.6+l*3}SND.nb=b}return SND.nb}
function sndRate(k,ms){const n=performance.now();if(n-(SND.t[k]||0)<ms)return false;SND.t[k]=n;return true}
function nburst(t,dur,gain,type,f0,f1,q=0.7){const C=AU.ctx,s=C.createBufferSource();s.buffer=sndNoise();const f=C.createBiquadFilter();f.type=type;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+dur);f.Q.value=q;
  const g=C.createGain();g.gain.setValueAtTime(gain,t);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);s.connect(f).connect(g).connect(AU.master);s.start(t,Math.random()*2);s.stop(t+dur+0.05)}
function osc(t,dur,gain,f0,f1,type='sine'){const C=AU.ctx,o=C.createOscillator(),g=C.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(gain,t);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);o.connect(g).connect(AU.master);o.start(t);o.stop(t+dur+0.05)}
SND.siren=d=>{if(!sndOK())return;const C=AU.ctx,t=C.currentTime,o=C.createOscillator(),g=C.createGain(),l=C.createOscillator(),lg=C.createGain();o.type='sawtooth';o.frequency.value=780;l.frequency.value=0.7;lg.gain.value=260;l.connect(lg).connect(o.frequency);
  const f=C.createBiquadFilter();f.type='bandpass';f.frequency.value=900;f.Q.value=0.8;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(0.09,t+0.3);g.gain.setValueAtTime(0.09,t+d-0.3);g.gain.linearRampToValueAtTime(0,t+d);
  o.connect(f).connect(g).connect(AU.master);o.start(t);l.start(t);o.stop(t+d+0.1);l.stop(t+d+0.1)};
SND.blast=()=>{if(!sndOK())return;const t=AU.ctx.currentTime;osc(t,1.8,1.0,68,22);osc(t+0.02,0.6,0.5,140,40);nburst(t,0.25,1.2,'highpass',2500,900);nburst(t,3.8,1.0,'lowpass',2600,90);
  for(let i=0;i<14;i++)nburst(t+0.4+Math.random()*2.2,0.12,0.12+Math.random()*0.15,'bandpass',1200+Math.random()*1500,600,1.5)};
SND.crumble=a=>{if(!sndOK()||!sndRate('cr',70))return;const t=AU.ctx.currentTime;nburst(t,0.35,0.25*a,'bandpass',600,180,0.9);nburst(t,0.08,0.18*a,'bandpass',2400,1500,1.2)};
SND.collapse=a=>{if(!sndOK())return;const t=AU.ctx.currentTime;osc(t,1.2,0.5*a,55,25);nburst(t,2.4,0.7*a,'lowpass',1400,120);for(let i=0;i<10;i++)nburst(t+Math.random()*1.6,0.15,0.15*a,'bandpass',900+Math.random()*900,400,1.3)};
SND.crack=()=>{if(!sndOK()||!sndRate('ck',120))return;const t=AU.ctx.currentTime;nburst(t,0.12,0.35,'bandpass',1800,900,1.5);nburst(t+0.05,0.5,0.15,'bandpass',500,250,1)};
SND.thud=()=>{if(!sndOK()||!sndRate('th',150))return;const t=AU.ctx.currentTime;osc(t,0.5,0.5,75,30);nburst(t,0.6,0.35,'lowpass',900,120)};

