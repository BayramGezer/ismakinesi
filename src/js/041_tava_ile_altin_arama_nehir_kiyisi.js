/* ---------- Tava ile altın arama (nehir kıyısı) ---------- */
const PAN={on:false,t:0,dep:new Map()};
function panSpot(){const m=curM();if(!m||Math.abs(m.v||0)>0.1)return null;const c=Math.cos(m.yaw||0),s=Math.sin(m.yaw||0);
  for(const r of[0,3,6,9])for(let a=0;a<6.28;a+=0.8){const x=m.x+Math.cos(a)*r,z=m.z+Math.sin(a)*r;if(waterD(x,z)>0.08||Math.abs(z-RIVC(x))<2.2)return{x,z}}return null}
function panStart(){if(PAN.on||!started)return;if(MACH!=='pk'&&CAREER()&&!ACT.pk){toast('Tava için pikabı nehir kıyısına götür');return}const p=panSpot();if(!p){toast('Tava için suyun kenarında dur (nehre 8 m)','pan');return}
  PAN.on=true;PAN.t=0;PAN.p=p;$('panv').classList.add('on');SND.pan()}
function panTick(dt){if(!PAN.on)return;PAN.t+=dt;const c=$('panc'),x=c.getContext('2d'),W=c.width,f=PAN.t/3.2;x.clearRect(0,0,W,W);
  x.fillStyle='#4a4f57';x.beginPath();x.arc(W/2,W/2,W*0.46,0,7);x.fill();x.fillStyle='#6b7079';x.beginPath();x.arc(W/2,W/2,W*0.38,0,7);x.fill();
  x.fillStyle='rgba(90,150,200,.55)';x.beginPath();x.arc(W/2,W/2,W*0.36,0,7);x.fill();
  const n=Math.round(90*(1-f*0.85));for(let i=0;i<n;i++){const a=i*2.4+PAN.t*(3+i%5),r=W*(0.05+0.3*((i*37)%100)/100)*(1-f*0.3);x.fillStyle=i%7?'#8a6a48':'#5b4632';x.fillRect(W/2+Math.cos(a)*r,W/2+Math.sin(a)*r,3,3)}
  if(f>0.6){x.fillStyle='#ffd21a';for(let i=0;i<6;i++){const a=i*1.1;x.fillRect(W/2+Math.cos(a)*W*0.06,W/2+Math.sin(a)*W*0.05+W*0.1,3,2)}}
  if(PAN.t>3.2){PAN.on=false;$('panv').classList.remove('on');const p=PAN.p,key=Math.round(p.x/6)+','+Math.round(p.z/6),dep=PAN.dep.get(key)??1,g0=Math.max(oreAt(p.x,-1.6,p.z),placerG(p.x,p.z)*0.8);
    const g=g0*0.22*dep*(0.6+Math.random()*0.8);PAN.dep.set(key,dep*0.82);ECO.pans++;
    if(g<0.01)toast('Tavada altın yok. Nehir boyunca başka yer dene');else{ECO.gold+=g;ECO.prod+=g;toast('Tavada '+g.toFixed(2)+' g altın! '+(dep<0.5?'(bu nokta tükeniyor)':''))}saveSoon()}}

