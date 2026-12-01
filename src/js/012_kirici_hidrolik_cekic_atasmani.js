/* ---------- Kırıcı (hidrolik çekiç) ataşmanı ---------- */
ex.tool='bucket';ex.hamT=0;ex.fullT=0;
const BKMESH=[...bkG.children];
const hamG=new THREE.Group();bkG.add(hamG);hamG.visible=false;
for(const s of[-1,1])ext([[-0.16,-0.1],[-0.24,0.36],[0.3,0.6],[0.36,0.06]],0.05,STEEL,hamG,s*0.22,0.01);
box(1.1,0.5,0.5,YEL,hamG,0.8,0.33,0);box(0.3,0.56,0.56,DARK,hamG,0.32,0.33,0);
cyl(0.17,0.22,DARK,hamG,1.44,0.31,0,'x',16);cyl(0.075,0.5,STEEL,hamG,1.7,0.31,0,'x',12);
{const cg=new THREE.ConeGeometry(0.075,0.16,12);cg.rotateZ(-Math.PI/2);mesh(cg,STEEL,hamG,2.02,0.31,0)}
outline(hamG);
const HAMBOX=[0.1,2.0,0.05,0.62,-0.27,0.27];
const HAMPT={l:new V3(2.08,0.31,0),p:new V3()};
const HPLOW=[[0.3,0.08],[0.9,0.08],[1.4,0.12],[0.9,0.58],[1.4,0.52]].map(p=>({l:new V3(p[0],p[1],0),f:bkG,p:new V3()}));
const HBKP=[[0.15,0.1],[0.15,0.58],[0.8,0.08],[0.8,0.58],[1.35,0.1],[1.35,0.56],[2.08,0.31]].map(p=>new V3(p[0],p[1],0));
function setTool(t){ex.tool=t;if(typeof touchUI==='function')setTimeout(touchUI,0);for(const o of BKMESH)o.visible=t==='bucket';hamG.visible=t==='hammer';if(typeof grapG!=='undefined'){grapG.visible=t==='grapple';if(t!=='grapple'&&GRB.held.length)grapRelease()}
  for(let i=0;i<DM.max;i++)if(DM.a[i])DM.inB[i]=0;
  $('bTool').textContent='Ataşman: '+({bucket:'Kova',hammer:'Kırıcı',grapple:'Kıskaç'}[t])+' (T)';toast(t==='bucket'?'Kova takıldı':t==='hammer'?'Kırıcı takıldı: Space ile vur':'Tomruk kıskacı takıldı: Space çeneleri aç/kapa, R/F döndür, ←→ eğ')}
let HACC=0;
let CACC=0;
// beton döşeme delindiyse altı sıkışmış dolgu (kazılabilir)
function concBreak(q){if(T.cc[q]>0&&T.b[q]<=T.h0[q]-CONC_T){T.b[q]=T.bo[q];T.cc[q]=0;T.c[q]=1;T.cp[q]=1;T.touch(q)}}
function hammerBlow(){tmp.copy(HAMPT.l).applyMatrix4(bkG.matrixWorld);bldHammer(tmp);sfx.hammer();shk('ex',0.035*Math.cos(ex.swing)*(Math.random()<.5?1:-1),0.03*Math.sin(ex.swing)*(Math.random()<.5?1:-1),0.015);
  let best=-1,bd=1e9;for(let i=0;i<DM.max;i++){if(!DM.a[i]||DM.t[i]!==1)continue;const d=Math.hypot(DM.x[i]-tmp.x,DM.y[i]-tmp.y,DM.z[i]-tmp.z)-DM.r[i];if(d<bd){bd=d;best=i}}
  if(best>=0&&bd<0.3){wake(best);DM.px[best]=DM.x[best];DM.pz[best]=DM.z[best];DM.hp[best]--;if(Math.random()<0.5)dust(tmp.x,tmp.y,tmp.z,0.5);if(DM.hp[best]<=0)splitRock(best);return}
  const k=T.near(tmp.x,tmp.z);if(k<0)return;
  if((AS[k]||T.cc[k]>0)&&T.h[k]-T.b[k]<0.08&&tmp.y<T.h[k]+0.2){asBreak(k,tmp.x,tmp.z,(Math.random()-.5)*0.6,(Math.random()-.5)*0.6);return}
  if(tmp.y<=T.b[k]+0.12&&T.h[k]-T.b[k]<0.3){const i0=k%N,j0=(k/N)|0;let vol=0;
    let cv=0;for(let dj=-1;dj<=1;dj++)for(let di=-1;di<=1;di++){const q=(j0+dj)*N+i0+di,cq=T.cc[q]>0,d=(di||dj)?(cq?0.03:0.022):(cq?0.065:0.055);if(!cq&&T.b[q]-d<-6)continue;
      const exposed=T.h[q]-T.b[q]<0.3;T.b[q]-=d;if(cq)cv+=d*DX*DX;else vol+=d*DX*DX;if(exposed)T.h[q]=Math.max(T.b[q],T.h[q]-d);if(cq)concBreak(q)}
    T.touchRows(j0-1,j0+1);HACC+=vol*1.5;CACC+=cv*1.5;
    while(CACC>0.004){const r=0.06+0.17*Math.pow(Math.random(),1.4),v=volR(r);if(v>CACC)break;CACC-=v;const a=Math.random()*6.28;
      addChunk(tmp.x+Math.cos(a)*0.3,tmp.y+0.12+r,tmp.z+Math.sin(a)*0.3,3,Math.cos(a)*0.8,0.8+Math.random(),Math.sin(a)*0.8,r,1)}
    const hmf=(()=>{const g=oreAt(tmp.x,tmp.y-0.2,tmp.z);return g>0.05?ORE(g):2})();while(HACC>0.003){const r=0.05+0.14*Math.pow(Math.random(),1.6),v=volR(r);if(v>HACC)break;HACC-=v;const a=Math.random()*6.28;
      addChunk(tmp.x+Math.cos(a)*0.25,tmp.y+0.15+r,tmp.z+Math.sin(a)*0.25,hmf,Math.cos(a)*1.1,1.4+Math.random()*1.4,Math.sin(a)*1.1,r,1)}
    if(Math.random()<0.6)dust(tmp.x,tmp.y+0.2,tmp.z,1)}}

