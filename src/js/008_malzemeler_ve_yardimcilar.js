/* ---------- Malzemeler ve yardımcılar ---------- */
const M=(hex,r,m,x={})=>TOON(hex,x);
const YEL=M('#ffc21c'),YD=M('#e0a312'),DARK=M('#2c2f36'),STEEL=M('#5f6670'),WORN=M('#566170');
const CHROME=new THREE.MeshStandardMaterial({color:lin('#e8eaee'),roughness:0.12,metalness:1}),GLASS=new THREE.MeshStandardMaterial({color:lin('#8fc3e0'),roughness:0.05,metalness:0.2,transparent:true,opacity:0.38}),RUBBER=M('#222226');
const ORG=M('#e0591f'),SOILM=TOON('#9c5631',{map:detail});
function mesh(geo,mat,parent,x=0,y=0,z=0){const o=new THREE.Mesh(geo,mat);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;parent.add(o);return o}
function box(w,h,d,mat,parent,x,y,z){return mesh(new THREE.BoxGeometry(w,h,d),mat,parent,x,y,z)}
function cyl(r,h,mat,parent,x,y,z,axis,seg=18){const g=new THREE.CylinderGeometry(r,r,h,seg);if(axis==='z')g.rotateX(Math.PI/2);if(axis==='x')g.rotateZ(Math.PI/2);return mesh(g,mat,parent,x,y,z)}
function ext(pts,depth,mat,parent,z=0,bev=0.03){const s=new THREE.Shape();pts.forEach((p,i)=>i?s.lineTo(p[0],p[1]):s.moveTo(p[0],p[1]));
  const g=new THREE.ExtrudeGeometry(s,{depth,bevelEnabled:bev>0,bevelSize:bev,bevelThickness:bev,bevelSegments:2});g.translate(0,0,-depth/2);return mesh(g,mat,parent,0,0,z)}
function rbox(w,h,d,r,mat,parent,x=0,y=0,z=0){const b=Math.min(r*0.6,w/4,h/4,d/4),W=w-2*b,H=h-2*b,R=Math.min(r,W/2,H/2)*0.7,s=new THREE.Shape();
  s.moveTo(-W/2+R,-H/2);s.lineTo(W/2-R,-H/2);s.quadraticCurveTo(W/2,-H/2,W/2,-H/2+R);s.lineTo(W/2,H/2-R);s.quadraticCurveTo(W/2,H/2,W/2-R,H/2);s.lineTo(-W/2+R,H/2);s.quadraticCurveTo(-W/2,H/2,-W/2,H/2-R);s.lineTo(-W/2,-H/2+R);s.quadraticCurveTo(-W/2,-H/2,-W/2+R,-H/2);
  const g=new THREE.ExtrudeGeometry(s,{depth:Math.max(0.001,d-2*b),bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:2,curveSegments:4});g.translate(0,0,-(d-2*b)/2);return mesh(g,mat,parent,x,y,z)}
function seg(a,b,th,w,mat,parent){const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy);const o=box(L+0.02,th,w,mat,parent,(a[0]+b[0])/2,(a[1]+b[1])/2,0);o.rotation.z=Math.atan2(dy,dx);return o}

