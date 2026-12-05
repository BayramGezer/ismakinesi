/* ---------- Ana bağlantılar ---------- */
function v16Init(){buildWorld();swampBuild();h0Sync();VB&&ovReset();if(LD){LD.fill(1);liInit()}if(!PROPS)PROPS=buildProps();if(B0===null)B0=new Float32Array(T.b);capDef();buildPlantModels();wsInit();holesDraw();hideVeh();for(const id of VORD)if(ACT[id])vPose(VEH[id])}
function v16Step(dt){vehStepAll(dt)}
let WSA=0,WST=0,ECT=0;
function v16Frame(dt){WSA+=dt;let n=0;while(WSA>1/30&&n<2){wsStep(1/30);WSA-=1/30;n++}if(n>=2)WSA=0;WST+=dt;if(WST>0.6){WST=0;wsTerrain()}if(frameN%2===0)wsDraw();drawSplash(dt);
  intakes(dt);plantStep(dt);panTick(dt);
  if(CAREER()){for(const k of MORD){if(!ACT[k])continue;const m=MOBJ()[k];if(m.eng===2){const f=(FUEL[k]||0.05)*(0.25+(m.pow||0));ECO.money-=f*dt;ECO.fuel+=f*dt}}if(ECO.money<0)ECO.money=0;
    ECO.t+=dt;if(frameN%60===0)ECO.price=Math.max(60,Math.min(110,ECO.price*(1+(Math.random()-.5)*0.01)));SAVT-=dt;if(SAVT<=0)saveGame();if(frameN%30===0)taskTick()}
  for(const id of VORD)if(ACT[id])vPose(VEH[id]);
  svTick(dt);if(frameN%10===0)ecoHud()}
const FUEL={tk:0.025,fl:0.015,ex2:0.22,ex3:0.38,lb:0.05,wl:0.06,hv:0.05,ex:0.08,dz:0.15,tr:0.08,sh:1.2,mt:0.6,gd:0.08,dr:0.1,ch:0.06,pv:0.06,rl:0.04,pk:0.02};
function ecoHud(){const e=$('eco');if(!e)return;const ps=panSpot(),pb=$('bPan');if(pb)pb.style.display=ps&&(MACH==='pk'||!CAREER())?'block':'none';
  const nch=HOLES.filter(h=>h.charged).length,nbl=HOLES.filter(h=>h.t==='bl'&&h.done&&!h.charged).length,bb=$('bBlast');bb.style.display='block';{const f=$('bBlastF');if(f){f.style.display=nch&&started?'block':'none';f.textContent='💥 PATLAT ('+nch+')'}}bb.textContent=nch?'💥 Patlat ('+nch+' dolu)':'💥 Patlatma';bb.classList.toggle('pri',nch>0);
  const hint=nch?'Patlatmaya hazır: makineleri 30 m uzaklaştır → 💥 Patlat (X)':nbl?nbl+' boş delik: şarj aracını (8) deliğin yanına getir, Space basılı tut':(MACH==='dr'?'Sondaj: R ile direği kaldır, T ile delik tipi, Space ile del':'');
  if(!CAREER()){e.innerHTML=(ECO.prod>0?'Altın '+fmtG(ECO.gold):'')+(hint?'<br><span>'+hint+'</span>':'');return}const ct=curTask();
  e.innerHTML='<b>'+fmt$(ECO.money)+'</b> · altın <b>'+fmtG(ECO.gold)+'</b> ('+fmt$(ECO.price)+'/g)'+(ct?'<br><span>▶ '+ct.t+'</span>':'')+(hint?'<br><span>'+hint+'</span>':'')}

function v16Reset(){HOLES.length=0;holesDraw();AS.fill(0);buildWorld();swampBuild();h0Sync();VB&&ovReset();if(LD){LD.fill(1);liInit()}wsInit();PL.parcels=[];PL.feed={t:0,g:0};PL.pad={t:0,rem:0};PL.pond=0;PL.sl={v:0,mf:0};if(PL.built.pad)padMark(true);PAN.dep.clear()}
function freeSetup(){PL.slot=0;for(const p of PARTS)if(p.id!=='pump')buildPart(p.id,false)}
function toggleHT(){const v=VEH.dr;v.htype=v.htype==='ex'?'bl':'ex';v.hole=null;toast(v.htype==='ex'?'Arama sondajı: 30 m, karot analizi':'Patlatma deliği: 6 m');touchUI()}

