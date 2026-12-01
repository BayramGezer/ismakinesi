/* ---------- Bağlantılar ---------- */
let WETAC=0,SWTM=0;
function v19Step(dt){walkStep(dt);chainStep(dt);v22Step(dt);if(keys.Space&&WALK.on){}}
function v19Frame(dt){WETAC+=dt;if(WETAC>0.6){wetUpdate(WETAC);WETAC=0}rainFrame(dt);walkDraw();chainDraw();
  if(TCH.jump&&WALK.on&&WALK.gnd){WALK.vy=4.2;WALK.gnd=false}
  SWTM+=dt;if(SWTM>2){SWTM=0;if(!SWAMP.done&&SWAMP.v0>0&&swampVol()<SWAMP.v0*0.12){SWAMP.done=true;ECO.swamp=1;toast('Bataklık kurudu! Zemin artık sağlamlaşacak')}}
  $('bWalk').textContent=WALK.on?'🚜 Makineye bin (Enter)':'🚶 Makineden in (Enter)'}
addEventListener('keydown',e=>{if(!started||e.repeat)return;if(e.code==='Enter'||e.code==='NumpadEnter'){walkToggle();e.preventDefault()}if(e.code==='KeyY')toggleRain();
  if(WALK.on){if(['KeyG','KeyQ','KeyE','KeyZ'].includes(e.code))stakeKey(e.code,e.shiftKey);if(e.code==='KeyH')chainKey()}else if(e.code==='KeyH')toast('Zincir için önce makineden in (Enter)')});
$('bRain').onclick=()=>{toggleRain();cv.focus()};$('bWalk').onclick=()=>{walkToggle();cv.focus()};
wetInit();
// ekskavatör detayları: korkuluklar, aynalar, basamak
{const RL=M('#26282d'),MI=M('#1f2226');for(const x of[-0.3,0.45,1.15])cyl(0.022,0.8,RL,upper,x,0.82,1.18,null,6).noOutline=true;cyl(0.022,1.5,RL,upper,0.43,1.22,1.18,'x',6).noOutline=true;
  {const a=cyl(0.015,0.35,RL,upper,1.27,1.75,-1.42,'z',5);a.noOutline=true;box(0.03,0.26,0.16,MI,upper,1.3,1.62,-1.58).noOutline=true}
  box(0.35,0.04,0.3,STEEL,upper,1.0,0.18,-1.42);box(0.3,0.04,0.28,STEEL,chassis,0.9,0.72,-1.45)}

