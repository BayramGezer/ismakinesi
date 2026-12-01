/* ==================== v0.48: güç tasarrufu — ısınma ve pil ====================
   Ölçüm (mobil öykünme): kare başı işin çoğu fizikte. Kullanılmayan ekskavatörün tam fiziği (~7 ms) ve park hâlindeki
   araçlar (~4 ms) her alt adımda hesaplanıyordu; zemin gevşetme her makinenin çevresinde sürekli dönüyordu.
   1) Uyuyan makineler: sürülmeyen, kıpırdamayan makine (ekskavatör, araçlar, kamyonlar) 1.5 s sonra uykuya geçer; fiziği atlanır
      (seyrek yoklanır). Biri ona dokunursa/sürülürse uyanır.
   2) Zemin gevşetme yalnız uyanık makinelerin çevresinde; harita taraması telefonda iki karede bir.
   3) Sessiz mod: 2.5 s dokunuş/tuş yoksa ve hiçbir şey hareket etmiyorsa kare hızı 10'a iner (görüntü aynı kalır). */
const PWR={dmAw:0,quiet:false,lastIn:performance.now(),mv:{},pos:{},vc:0,qT:0,lastF:0};
for(const ev of['pointerdown','pointermove','keydown','wheel','touchstart','touchmove'])addEventListener(ev,()=>{PWR.lastIn=performance.now()},{passive:true});
function pwrPos(k){const o=MOBJ()[k];return o?[o.x,o.z,o.yaw||0]:null}
function pwrAwake(k){const now=performance.now();if(k===MACH)return true;const t=PWR.mv[k];return t!==undefined&&now-t<4000}
// her karede: makinelerin hareketini izle (konum, ekskavatör eklemleri)
function pwrTrack(){const now=performance.now();{const L=PWR.dmL=[];for(let i=0;i<DM.max;i++)if(DM.a[i]&&!DM.sl[i]&&!DM.inB[i])L.push(DM.x[i],DM.z[i]);PWR.dmAw=L.length/2}for(const k of MORD){if(!ACT[k])continue;const p=pwrPos(k);if(!p)continue;const q=PWR.pos[k];
    let mv=!q||Math.abs(p[0]-q[0])>0.01||Math.abs(p[1]-q[1])>0.01||Math.abs(p[2]-q[2])>0.003;
    if(k==='ex'&&ex.v&&(Math.abs(ex.v.swing)+Math.abs(ex.v.boom)+Math.abs(ex.v.arm)+Math.abs(ex.v.bucket)>0.002||ex.lift>0||Math.abs(ex.lv||0)>0.001))mv=true;
    if(VEH[k]&&(VEH[k].lift>0||(k==='wl'&&VEH[k].load>0&&-VEH[k].bt>0.1)))mv=true;
    const m=MOBJ()[k];if(m&&m.eng===1)mv=true;if(mv)PWR.mv[k]=now;PWR.pos[k]=p}}
// makinenin yakınında (R m) hareketli topak var mı
function dmNear(x,z,R){const L=PWR.dmL||[];for(let i=0;i<L.length;i+=2)if(Math.abs(L[i]-x)<R&&Math.abs(L[i+1]-z)<R)return true;return false}
function exAsleep(){return MACH!=='ex'&&!pwrAwake('ex')&&!dmNear(ex.x,ex.z,12)}
// uyuyan ekskavatör: diğer makinelerin adımı aynen çalışır, ekskavatörün kendi fiziği atlanır (çarpışma için yerinde kalır)
{const _st=step;step=function(dt){if(!ACT.ex||!exAsleep()||(++PWR.vc%40===0))return _st.apply(this,arguments);
  const du=(MACH==='dz'&&started&&!WALK.on&&DZ.eng===2)?readDz():Z_DZ(),su=(MACH==='sh'&&started&&!WALK.on&&SH.eng===2)?readSh():Z_SH(),gu=(MACH==='gd'&&started&&!WALK.on&&GD.eng===2)?readGd():Z_GD();
  engTick(ex,dt);engTick(DZ,dt);engTick(GD,dt);for(const c of TRUCKS)engTick(c.TRK,dt);if(frameN%15===0)engBtn();
  hammerTick(dt);if(ACT.dz)dzStep(du,dt);trucksStep(dt);if(ACT.sh)shStep(su,dt);if(ACT.gd)gdStep(gu,dt);v15Step(dt);v19Step(dt);soil(dt);pushSettle();dem(dt);shkStep(dt)}}
// uyuyan araçlar
{const _va=vehStepAll;vehStepAll=function(dt){const lbMove=ACT.lb&&VEH.lb&&Math.abs(VEH.lb.v)>0.02;
  for(const id of VORD){if(!ACT[id])continue;const v=VEH[id];const cur=MACH===id&&started&&!WALK.on;
    if(!cur&&!lbMove&&v.eng!==1&&Math.abs(v.v)<0.02&&!pwrAwake(id)&&!dmNear(v.x,v.z,10)&&((v._k=(v._k||0)+1)%30!==0))continue;
    vehStep(v,(cur&&v.eng===2)?readVeh():Z_VH(),dt)}}}
// uyuyan kamyonlar (sürülmeyen, duran, damperi hareketsiz)
{const _ts=trucksStep;trucksStep=function(dt){for(const c of TACT){const cur=MACH===c.id&&started&&!WALK.on;
    if(!cur&&Math.abs(c.TRK.v||0)<0.02&&!pwrAwake(c.id)&&!dmNear(c.TRK.x,c.TRK.z,12)&&!c.Bed.dirty&&((c._k=(c._k||0)+1)%30!==0))continue;
    useTruck(c);const inp=(cur&&TRK.eng===2)?readTr():{thr:0,st:0,bed:0};trkStep(inp,dt)}}}
// sessiz mod: kare hızını düşür
function pwrQuiet(now){if(!started||!MOBILE&&GFX.k==='hi')return false;if(now-PWR.lastIn<2500)return false;
  const m=curM();if(m&&(Math.abs(m.v||0)>0.03||m.eng===1))return false;if(pwrAwake('ex')&&MACH==='ex'&&ex.v&&Math.abs(ex.v.swing)+Math.abs(ex.v.boom)+Math.abs(ex.v.arm)+Math.abs(ex.v.bucket)>0.002)return false;
  if((m&&dmNear(m.x,m.z,30))||T.dirty)return false;for(const k in keys)if(keys[k])return false;if(TCH.lx||TCH.ly||TCH.rx||TCH.ry)return false;if(JOB&&JOB.cur&&JOB.cur.step&&JOB.cur.step.k==='goto')return true;return true}
{const _gs=gfxSkip;gfxSkip=function(now){const q=pwrQuiet(now);if(q!==PWR.quiet){PWR.quiet=q}if(q){if(now-PWR.lastF<100)return true;PWR.lastF=now;GFX.last=now;return false}PWR.lastF=now;return _gs.apply(this,arguments)}}
{const _hud=hud;hud=function(){pwrTrack();return _hud.apply(this,arguments)}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)PWR.lastIn=performance.now()});
// sürülmeyen ve kıpırdamayan dozer / greyder / shovel da uyur
{const mk=(nm,k,o)=>{const f=__pw[nm];return function(u,dt){const m=o();if(MACH!==k&&m.eng!==1&&!pwrAwake(k)&&!dmNear(m.x,m.z,10)&&((m._k=(m._k||0)+1)%30!==0))return;return f.apply(this,arguments)}};
  const __pw={dzStep,gdStep,shStep};dzStep=mk('dzStep','dz',()=>DZ);gdStep=mk('gdStep','gd',()=>GD);shStep=mk('shStep','sh',()=>SH)}
