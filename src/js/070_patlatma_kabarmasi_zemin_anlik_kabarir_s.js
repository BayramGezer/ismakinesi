/* ---------- Patlatma kabarması: zemin anlık kabarır, sonra parçalanmış kaya yerine çöker ---------- */
const HEAVE=[];
function heaveAdd(cells){HEAVE.push({t:0,cells,off:0})}
function heaveStep(dt){for(let q=HEAVE.length-1;q>=0;q--){const H=HEAVE[q];H.t+=dt;const t=H.t,env=t<0.12?t/0.12:Math.max(0,1-(t-0.12)/0.7)**2;
  for(const c of H.cells){const nv=c[1]*env,d=nv-c[2];if(d){T.h[c[0]]+=d;c[2]=nv;T.touch(c[0])}}if(t>0.85){for(const c of H.cells){T.h[c[0]]-=c[2];c[2]=0;T.touch(c[0])}HEAVE.splice(q,1)}}}
function v22Step(dt){v23Step(dt);v25Step(dt);CLODB=Math.min(6,CLODB+dt*8);if(HEAVE.length)heaveStep(dt)}

