/* ==================== v0.20: sağlam zemin katmanı (gömülen kova delik açmaz), ışık kontrolleri, araç menüsü ==================== */
// LI: gevşek yığının altındaki sağlam zeminin üst kotu (-1e9 = bilinmiyor, tamamı gevşek)
LI=new Float32Array(N*N).fill(-1e9);
function itop(k){return T.c[k]>0.5?T.h[k]:LI[k]}

