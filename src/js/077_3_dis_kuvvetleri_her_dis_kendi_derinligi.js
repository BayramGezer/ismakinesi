/* ---------- 3) Diş kuvvetleri: her diş kendi derinliği, hızı ve saldırı açısıyla ---------- */
var TDI=-1;const TDR={d:new Float32Array(5),k:new Int32Array(5),vx:new Float32Array(5),vy:new Float32Array(5),vz:new Float32Array(5)};
const CUTF=new V3(),CUTFS=new V3(),_x=new V3(),_y=new V3(),_tw=new V3();let DIGDBG={F:0,d:0,al:0,mat:'',pen:0};
function tdReset(){TDR.d.fill(0);TDR.k.fill(-1)}
function toothForces(dt){CUTF.set(0,0,0);let dmax=0,km=-1,alm=0,pen=0;const w=1.22*EXSC/TEETH.length,fill=Math.min(1,ex.load/CAP);
  _tw.set(BK_TD[0],BK_TD[1],0).transformDirection(bkG.matrixWorld);
  for(let i=0;i<TEETH.length;i++){const d=Math.min(1.0,TDR.d[i]),k=TDR.k[i];if(d<0.004||k<0)continue;
    _x.set(TDR.vx[i],TDR.vy[i],TDR.vz[i]);let sp=_x.length();
    if(sp>8)continue;if(sp<0.05){_x.copy(vdem);sp=_x.length();if(sp<0.02)continue;sp=0}else _x.divideScalar(sp);if(sp===0)_x.normalize();sp=Math.min(sp,2.5);
    const atk=Math.max(-1,Math.min(1,_x.dot(_tw))),th=Math.acos(atk),al=Math.min(88*DEG,th+30*DEG);
    _y.set(0,1,0).addScaledVector(_x,-_x.y);if(_y.lengthSq()<0.04)_y.set(0,1,0).addScaledVector(_x,-_x.y).add(nO);_y.normalize();
    const P=props(k),q=rhoL(ex.mf||0)*GRAV*fill*0.45;
    wedgeF(d,w,al,P.phi,P.del,P.c,P.c*0.5,P.rho,q,sp,_wo);
    // dişin ucu: zemine girerken uçta taşıma gücü direnci (Terzaghi: c·Nc + γ·d·Nq), uç alanı ~0.003 m²
    const Nq=Math.exp(Math.PI*Math.tan(P.phi))*Math.tan(Math.PI/4+P.phi/2)**2,pp=(P.c*9+P.rho*GRAV*d*Nq)*0.012*Math.max(0,atk);
    // diş ekseni harekete dik ya da ters ise kama yalnızca dişin dar kesitinde oluşur (kova gövdesinin direnci ayrıca hesaplanır)
    const fa=atk>0?0.25+0.75*atk:0.2;CUTF.addScaledVector(_x,-(_wo[0]*fa+pp)).addScaledVector(_y,_wo[1]*fa);pen+=pp;
    if(d>dmax){dmax=d;km=k;alm=al}}
  CUTFS.lerp(CUTF,Math.min(1,dt*20));
  DIGDBG.F=CUTFS.length();DIGDBG.d=dmax;DIGDBG.al=alm/DEG;DIGDBG.pen=pen;if(km>=0)DIGDBG.mat=(T.c[km]>0.5?'sağlam ':'gevşek ')+MAT[props(km).kind].n}

