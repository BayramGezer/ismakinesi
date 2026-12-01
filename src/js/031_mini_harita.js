/* ---------- Mini harita ---------- */
const MM={cv:$('mmap'),bg:document.createElement('canvas'),t:0};MM.bg.width=MM.bg.height=144;
function mmBg(){const ctx=MM.bg.getContext('2d'),img=ctx.createImageData(144,144),col=tMesh.geometry.attributes.color.array,nr=tMesh.geometry.attributes.normal.array;
  for(let y=0;y<144;y++)for(let x=0;x<144;x++){const k=Math.min(N-1,Math.round(y*(N-1)/143))*N+Math.min(N-1,Math.round(x*(N-1)/143)),o=(y*144+x)*4,sh=Math.max(0.55,Math.min(1.25,0.95+(-nr[k*3]*0.6-nr[k*3+2]*0.6)));
    for(let q=0;q<3;q++)img.data[o+q]=Math.min(255,Math.pow(col[k*3+q],1/2.2)*215*sh);img.data[o+3]=255}
  ctx.putImageData(img,0,0)}
function mmDraw(){const c=MM.cv;if(!c||!started)return;const ctx=c.getContext('2d'),W=c.width,S=W/SIZE,P=(x,z)=>[(x+HALF)*S,(HALF-z)*S],RR=(x0,z0,x1,z1)=>{const[a,b]=P(x0,z1);ctx.strokeRect(a,b,(x1-x0)*S,(z1-z0)*S)};
  ctx.save();ctx.translate(0,W);ctx.scale(1,-1);ctx.drawImage(MM.bg,0,0,W,W);ctx.restore();
  ctx.lineWidth=1.5;ctx.strokeStyle='#ff9a1a';RR(DZONE.x-DZONE.w/2,DZONE.z-DZONE.d/2,DZONE.x+DZONE.w/2,DZONE.z+DZONE.d/2);
  {const A=plantArea();ctx.strokeStyle='#c9a227';RR(A.x0,A.z0,A.x1,A.z1);ctx.strokeStyle=PL.built.pad?'#111':'#8a8a8a';RR(A.px0,A.pz0,A.px1,A.pz1)}
  for(const h of HOLES){const[a,b]=P(h.x,h.z);ctx.fillStyle=h.t==='ex'?(h.res?GRC(h.max):'#e8e6e0'):h.charged?'#d8202a':'#ff8a1a';ctx.fillRect(a-1.5,b-1.5,3,3)}
  if(PL.slot>=0&&PL.built.sluice){const s_=SLOTS[PL.slot],[a,b]=P(s_.x,s_.z);ctx.fillStyle='#c9a227';ctx.fillRect(a-3,b-3,6,6)}
  {ctx.fillStyle='#58a6d6';const[a,b]=P(KNP.x,KNP.z);ctx.fillRect(a-3,b-2,6,4);const[h1,h2]=P(25,-91);ctx.fillStyle='#c9a227';ctx.fillRect(h1-3,h2-3,6,6)}
  ctx.fillStyle='#55504a';for(const b of BLD){let al=0;for(let q=0;q<b.alive.length;q+=7)al+=b.alive[q];if(!al)continue;const[a,c_]=P(b.x,b.z);ctx.save();ctx.translate(a,c_);ctx.rotate(b.yaw);ctx.fillRect(-b.nx*VS*S/2,-b.nz*VS*S/2,b.nx*VS*S,b.nz*VS*S);ctx.restore()}
  for(const k of MORD){if(!ACT[k])continue;const o=MOBJ()[k],[a,b]=P(o.x,o.z),cur=k===MACH,r=cur?5:3.5;ctx.save();ctx.translate(a,b);ctx.rotate(o.yaw);ctx.beginPath();ctx.moveTo(r*1.4,0);ctx.lineTo(-r,r*0.8);ctx.lineTo(-r,-r*0.8);ctx.closePath();
    ctx.fillStyle=cur?'#ffd21a':'#f3f1ec';ctx.fill();ctx.lineWidth=1;ctx.strokeStyle='#111';ctx.stroke();ctx.restore()}
  {const[a,b]=P(camera.position.x,camera.position.z);ctx.fillStyle='rgba(255,255,255,.7)';ctx.beginPath();ctx.arc(a,b,2,0,7);ctx.fill()}
  ctx.fillStyle='#fff';ctx.font='600 10px Barlow,sans-serif';ctx.fillText('K',W/2-3,11)}

