/* ---------- Bağlantı ---------- */
function v15Excl(x,z){return [-62,-22,18,52].some(sx=>Math.hypot(x-sx,z-(RZ+Math.sin(sx*0.07)*1.5-9))<9)||(x>8&&z<-68)||VORD.some(k=>Math.hypot(x-DEFP0[k][0],z-DEFP0[k][1])<6)||bSites().some(b=>Math.hypot(x-b.x,z-b.z)<Math.max(b.nx,b.nz)*VS*0.75+3)||Math.hypot(x-GD.x,z-GD.z)<7||(Math.abs(x-KNP.x)<10&&Math.abs(z-KNP.z)<7)}
function v15Init(){buildBld();placeTrees();knPlace();BL.t=0;FB.a.fill(0);FB.n=0;fbIM.instanceMatrix.array.fill(0);fbIM.instanceMatrix.needsUpdate=true;TRIPS=0;MM.t=0}
function v15Step(dt){STEPN++;toolContacts(dt);v16Step(dt)}
function v15Frame(dt){fbStep(dt);treeStep(dt);if(frameN%30===7)for(const b of BLD)if(b.dirty||frameN%120===7)bSupport(b);knStep();
  if(BL.t>0){BL.t-=dt;if(BL.t<=0){BL.t=0;const L=(BL.list||[]).filter(h=>HOLES.includes(h));if(L.length)blastHoles(L)}}
  if(CAMSHK>0){const a=CAMSHK*0.5;camera.position.x+=(Math.random()-.5)*a;camera.position.y+=(Math.random()-.5)*a;camera.position.z+=(Math.random()-.5)*a;CAMSHK=Math.max(0,CAMSHK-dt*0.9)}
  v16Frame(dt);MM.t-=dt;if(MM.t<=0){MM.t=2;mmBg()}if(frameN%3===0)mmDraw()}

