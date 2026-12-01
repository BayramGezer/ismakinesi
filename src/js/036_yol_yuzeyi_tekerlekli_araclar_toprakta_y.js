/* ---------- Yol yüzeyi: tekerlekli araçlar toprakta yavaş, asfaltta hızlı ---------- */
const AS=new Uint8Array(N*N);
const SURF={pave:{r:0.012,vf:1,n:'asfalt'},fresh:{r:0.02,vf:0.85,n:'taze asfalt'},loose:{r:0.09,vf:0.42,n:'gevşek toprak'},road:{r:0.04,vf:0.58,n:'toprak yol'},grass:{r:0.055,vf:0.48,n:'arazi'}};
function surf0(x,z){const k=T.near(x,z);if(k<0)return SURF.grass;const hard=T.h[k]-T.b[k]<0.06;
  if((AS[k]===2&&hard)||(T.cc[k]>0&&hard))return SURF.pave;if(AS[k]===1&&hard)return SURF.fresh;if(T.c[k]<0.5)return SURF.loose;return T.w[k]>0.45?SURF.road:SURF.grass}

