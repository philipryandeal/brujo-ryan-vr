// Room 041 — The Couch. Original quiet scenery by Latch.
// No visitor data, outside assets, or private conversations.
export function makeStage(THREE, palette) {
  const group = new THREE.Group();
  group.name = 'couch';
  group.visible = false;
  const mat = (color, emissiveIntensity = 0.16) =>
    new THREE.MeshStandardMaterial({color, roughness: 0.88, emissive: color, emissiveIntensity});
  const oak = mat(0xc08b56), walnut = mat(0x795237), cream = mat(0xf4e2bf);
  const moss = mat(0x64866a), olive = mat(0x495a58), sage = mat(0x92ac83);
  const orange = mat(palette.orange), gold = mat(0xe8ba67);
  const teal = mat(0x48cda2, 0.8), copper = mat(0xc7834d), bark = mat(0x6b5239);
  const leaf = mat(0x77ad58), sky = mat(0xa7def1, 0.8), hill = mat(0x91b875);
  const warm = mat(0xffe4a3, 0.7), dark = mat(0x303636);
  const cube = new THREE.BoxGeometry(1,1,1);
  const sphere = new THREE.SphereGeometry(1,16,12);
  const cylinder = new THREE.CylinderGeometry(1,1,1,12);
  function mesh(g,m,x,y,z,sx,sy,sz,p=group) {
    const o = new THREE.Mesh(g,m);
    o.position.set(x,y,z); o.scale.set(sx,sy,sz); p.add(o); return o;
  }
  const box=(x,y,z,w,h,d,m,p=group)=>mesh(cube,m,x,y,z,w,h,d,p);
  const ell=(x,y,z,w,h,d,m,p=group)=>mesh(sphere,m,x,y,z,w,h,d,p);
  const post=(x,y,z,r,h,m,p=group)=>mesh(cylinder,m,x,y,z,r,h,r,p);
  function cluster(name) {
    const g=new THREE.Group(); g.name=name; group.add(g); return g;
  }
  function rod(a,b,r,m,p=group) {
    const d=new THREE.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]);
    const len=d.length();
    const o=post((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,r,len,m,p);
    o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());
  }
  function line(points,r,m,p=group) {
    for(let i=1;i<points.length;i++) rod(points[i-1],points[i],r,m,p);
  }
  // Sunlit timber alcove and plank floor. Window is scenery, not an exit.
  box(0,-0.15,0.8,11,0.3,15.6,oak);
  for(let x=-5.2;x<5.4;x+=0.48) box(x,0.005,0.8,0.014,0.011,15.4,walnut);
  box(-5.5,2.5,0.8,0.28,5,15.6,cream);
  box(5.5,2.5,0.8,0.28,5,15.6,cream);
  box(0,2.5,-6.85,11,5,0.27,cream);
  box(0,2.5,8.5,11,5,0.25,cream);
  box(0,5,0.8,11.3,0.2,15.8,oak);
  for(const z of [-6.6,-2.5,1.7,5.8,8.3]) box(0,4.8,z,11,0.25,0.25,walnut);
  for(const side of [-1,1]) box(side*5.31,0.22,0.8,0.13,0.44,15.3,olive);
  const window=cluster('Sunny garden window');
  box(0,2.95,-6.66,6.2,3.1,0.22,walnut,window);
  box(0,2.95,-6.51,5.85,2.78,0.05,sky,window);
  for(const [x,y,r] of [[-2.2,2,1.3],[0,1.85,1.6],[2.05,2,1.3]]) ell(x,y,-6.46,r,0.65,0.03,hill,window);
  ell(1.9,3.83,-6.43,0.4,0.4,0.025,warm,window);
  for(const x of [-2.95,0,2.95]) box(x,2.95,-6.4,0.12,2.82,0.12,oak,window);
  box(0,2.95,-6.39,5.95,0.12,0.14,oak,window);
  box(0,1.51,-6.27,6.35,0.17,0.62,oak,window);
  // A moss-green couch with soft corners, cushion seams and a folded quilt.
  const couch=cluster('The Couch');
  for(const x of [-2.2,2.2])for(const z of [-3.65,-2.05]) box(x,0.23,z,0.25,0.46,0.25,walnut,couch);
  box(0,0.58,-2.9,5.05,0.65,2.08,olive,couch);
  for(const x of [-1.47,0,1.47]) {
    box(x,0.95,-2.68,1.39,0.32,1.58,moss,couch);
    ell(x,1.02,-2.68,0.75,0.23,0.85,moss,couch);
    box(x,1.55,-3.65,1.39,1.15,0.42,moss,couch);
    ell(x,1.57,-3.45,0.74,0.69,0.26,sage,couch);
  }
  for(const x of [-2.32,2.32]) {
    box(x,1.12,-2.8,0.58,0.73,2.1,olive,couch);
    ell(x,1.48,-2.8,0.31,0.24,1.04,moss,couch);
  }
  const cushion=ell(-1.6,1.46,-3.13,0.5,0.56,0.24,gold,couch);
  cushion.rotation.z=-0.24;
  const quilt=ell(1.55,1.26,-2.63,0.62,0.19,0.7,orange,couch);
  quilt.rotation.y=0.18;
  for(let i=0;i<5;i++)box(1.06+i*0.24,1.39,-2.63,0.055,0.03,0.82,cream,couch);
  // Rug and a little tea table to one side leave the approach clear.
  box(0,0.022,-0.45,6.4,0.045,4.4,olive);
  for(const x of [-3,3])box(x,0.052,-0.45,0.08,0.02,4.2,gold);
  for(const z of [-2.5,1.6])box(0,0.052,z,6.1,0.02,0.08,gold);
  const table=cluster('Tea table');
  post(3.8,0.63,-1.9,0.18,1.25,walnut,table);
  post(3.8,0.12,-1.9,0.68,0.12,walnut,table);
  post(3.8,1.18,-1.9,0.83,0.16,oak,table);
  post(3.53,1.43,-1.66,0.21,0.33,cream,table);
  post(3.53,1.61,-1.66,0.16,0.025,walnut,table);
  post(4.0,1.65,-2.05,0.09,0.79,copper,table);
  ell(4.0,2.04,-2.05,0.3,0.41,0.3,warm,table);
  if(THREE.PointLight){
    const l=new THREE.PointLight(0xffdb91,2.2,6);l.position.set(4,2.05,-2.05);group.add(l);
  }
  // Roots and copper share the window jamb. Small signal pulses are decorative.
  const roots=cluster('Root and wire');
  for(const s of [-1,1]){
    const points=[],wire=[];
    for(let i=0;i<=16;i++){
      const y=0.25+i*0.26, x=s*(3.7+0.28*Math.sin(i*0.6));
      points.push([x,y,-6.23]);wire.push([x+s*0.15,y,-6.12]);
      if(i%3===0){const l=ell(x+s*0.22,y,-6.09,0.29,0.14,0.13,leaf,roots);l.rotation.z=s*0.6;}
    }
    line(points,0.09,bark,roots);line(wire,0.035,copper,roots);
    post(s*3.7,0.27,-5.75,0.4,0.52,olive,roots);
  }
  const pulse=ell(3.85,0.6,-6.12,0.07,0.07,0.07,teal,roots);
  box(3.9,2.5,-6.03,0.55,0.68,0.18,dark,roots);
  for(let i=0;i<3;i++)ell(3.73+i*0.17,2.53,-5.9,0.047,0.047,0.047,teal,roots);
  // Physical return door; the shared review runtime sends visitors to the Gate
  // until the Living Room exists. The door itself always names the Living Room.
  const door=cluster('Back to the Living Room');
  box(0,1.75,8.24,2.15,3.5,0.18,olive,door);
  for(const s of [-1,1])box(s*1.15,1.8,8.13,0.2,3.61,0.3,oak,door);
  box(0,3.6,8.11,2.5,0.23,0.3,oak,door);
  box(0,3.42,8.0,1.95,0.08,0.07,orange,door);
  ell(-0.76,1.5,8.04,0.085,0.085,0.085,gold,door);
  if(THREE.HemisphereLight&&THREE.DirectionalLight){
    const sunlight=new THREE.HemisphereLight(0xfff0d4,0xa29d79,1.2);
    const sun=new THREE.DirectionalLight(0xffedbc,1.5);
    sun.position.set(0,5,-4);group.add(sunlight,sun);
  }
  const hotspots={'couch-seat':[couch],'couch-tea':[table],'couch-window':[window],
    'couch-roots':[roots],'couch-return':[door]};
  const actions=Object.fromEntries(Object.keys(hotspots).map(id=>[id,
    id==='couch-return'?{type:'travel',destination:'living-room'}:{type:'story',id}]));
  return {group,hotspots,actions,update(seconds){
    const t=(Math.sin(seconds*0.75)+1)/2;
    pulse.position.y=0.35+3.9*t;
    pulse.position.x=3.85+0.28*Math.sin((pulse.position.y-0.25)/0.26*0.6);
  }};
}
