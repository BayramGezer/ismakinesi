/* ---------- Ek sesler ---------- */
SND.drill=rock=>{if(!sndOK())return;const t=AU.ctx.currentTime;nburst(t,0.05,rock?0.16:0.08,'bandpass',rock?2200:1200,900,2);osc(t,0.05,0.06,rock?180:120,90,'square')};
SND.crush=()=>{if(!sndOK()||!sndRate('cru',180))return;const t=AU.ctx.currentTime;nburst(t,0.25,0.12,'bandpass',500,250,1);osc(t,0.15,0.06,90,60)};
SND.pan=()=>{if(!sndOK())return;const t=AU.ctx.currentTime;for(let i=0;i<6;i++)nburst(t+i*0.5,0.45,0.08,'bandpass',1500,700,0.8)};

