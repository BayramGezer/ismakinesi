/* ---------- Zemine göre çekiş ---------- */
Object.assign(SURF.pave,{mu:0.8});Object.assign(SURF.fresh,{mu:0.7});Object.assign(SURF.loose,{mu:0.55});Object.assign(SURF.road,{mu:0.62});Object.assign(SURF.grass,{mu:0.6});
Object.assign(SURF,{paveW:{r:0.014,vf:0.95,mu:0.6,n:'ıslak asfalt'},mud:{r:0.15,vf:0.28,mu:0.32,n:'çamur'},sand:{r:0.11,vf:0.38,mu:0.5,n:'kum'},sandW:{r:0.08,vf:0.45,mu:0.58,n:'ıslak kum'},
  clay:{r:0.08,vf:0.45,mu:0.6,n:'kil'},clayI:{r:0.05,vf:0.55,mu:0.62,n:'kil (sağlam)'},clayW:{r:0.14,vf:0.3,mu:0.22,n:'ıslak kil (kaygan)'},gravel:{r:0.06,vf:0.55,mu:0.6,n:'gevşek çakıl'},
  gravelP:{r:0.028,vf:0.82,mu:0.68,n:'çakıl yol'},rubble:{r:0.07,vf:0.45,mu:0.55,n:'moloz'},rockS:{r:0.03,vf:0.7,mu:0.65,n:'kaya'},roadW:{r:0.07,vf:0.42,mu:0.36,n:'çamurlu yol'},
  grassW:{r:0.075,vf:0.42,mu:0.42,n:'ıslak çayır'},swamp:{r:0.26,vf:0.14,mu:0.2,n:'bataklık'}});
function surfBase(x,z){if(LBD.on&&!LBD.skip&&onDeck(x,z))return SURF.deck;const k=T.near(x,z);if(k<0)return SURF.grass;const hard=T.h[k]-T.b[k]<0.06,w=WET?WET[wq(k)]:0.12;
  if((AS[k]===2&&hard)||(T.cc[k]>0&&hard))return w>0.6?SURF.paveW:SURF.pave;if(AS[k]===1&&hard)return SURF.fresh;
  if(SWPK&&SWPK[k]&&w>0.8&&T.c[k]>0.5)return SURF.swamp;
  if(T.c[k]<0.5){const kd=mKind(T.m[k]);if(kd===4)return T.cp[k]>0.35?SURF.gravelP:SURF.gravel;if(kd===2)return w>0.4?SURF.sandW:SURF.sand;if(kd===1)return w>0.5?SURF.clayW:SURF.clay;if(kd===3||kd===5)return SURF.rubble;return w>0.6?SURF.mud:SURF.loose}
  if(GPIT&&GPIT[k])return SURF.gravelP;
  if(T.h[k]<T.h0[k]-0.3){const m=T.mat(k);if(m==='sub')return w>0.5?SURF.clayW:SURF.clayI;if(m==='sand')return w>0.4?SURF.sandW:SURF.sand;return SURF.rockS}
  if(T.w[k]>0.45)return w>0.55?SURF.roadW:SURF.road;return w>0.55?SURF.grassW:SURF.grass}

