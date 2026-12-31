// Room 037 — The Grandfather Clock. A sunlit alcove off the future Hallway.
// Its clock and example register are authored scenery, never a visitor log.
export function makeStage(THREE, palette) {
  const group = new THREE.Group();
  group.visible = false;
  const mat = (color, extra = {}) => new THREE.MeshStandardMaterial({
    color, roughness: 0.84, emissive: color, emissiveIntensity: 0.18, ...extra
  });
  const glow = (color, intensity = 0.8) => mat(color, { emissiveIntensity: intensity });
  const oak = mat(0xb17b46), walnut = mat(0x624936), honey = mat(0xe0bb80);
  const plaster = mat(0xefe6ce), floor = mat(0xc69c68), brass = mat(0xc6a052, { metalness: 0.4 });
  const dark = mat(palette.dark), green = mat(palette.hedge), amber = glow(palette.orange);
  const signal = glow(0x62d5ab, 0.65), light = glow(0xffe4a8, 0.5);
  const foliage = [mat(0x417d43), mat(0x76a952), mat(0xa5c97b)];
  const paper = mat(0xffefd1), glass = mat(0xb7d9ce, { transparent: true, opacity: 0.13, roughness: 0.18, depthWrite: false });
  const cube = new THREE.BoxGeometry(1, 1, 1);
  const sphere = new THREE.SphereGeometry(1, 12, 8);
  const cylinder = new THREE.CylinderGeometry(1, 1, 1, 32);
  function mesh(geometry, material, x, y, z, sx=1, sy=1, sz=1, parent=group) {
    const object = new THREE.Mesh(geometry, material);
    object.position.set(x,y,z);
    object.scale.set(sx,sy,sz);
    parent.add(object);
    return object;
  }
  const box = (x,y,z,w,h,d,m,p=group) => mesh(cube,m,x,y,z,w,h,d,p);
  const ball = (x,y,z,r,m,p=group) => mesh(sphere,m,x,y,z,r,r,r,p);
  function cluster(name,x=0,y=0,z=0) {
    const g = new THREE.Group();
    g.name=name; g.position.set(x,y,z); group.add(g); return g;
  }
  function rod(a,b,r,m,p=group) {
    const delta = new THREE.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]);
    const length = delta.length();
    if (!length) return;
    const o = mesh(cylinder,m,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,r,length,r,p);
    o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),delta.normalize());
    return o;
  }
  function pathway(points,r,m,p=group) {
    for(let i=1;i<points.length;i++) rod(points[i-1],points[i],r,m,p);
  }
  function plaque(lines,w,h,x,y,z,p=group) {
    const canvas=document.createElement('canvas');
    canvas.width=768;canvas.height=384;
    const c=canvas.getContext('2d');
    c.fillStyle='#303636';c.fillRect(0,0,768,384);
    c.strokeStyle='#FF5E1F';c.lineWidth=12;c.strokeRect(12,12,744,360);
    c.fillStyle='#FFFFFF';c.textAlign='center';c.textBaseline='middle';
    lines.forEach((line,i)=>{
      c.font=(i===0?'bold 48px':'35px')+' Georgia';
      c.fillText(line,384,192+(i-(lines.length-1)/2)*72,700);
    });
    const texture=new THREE.CanvasTexture(canvas);
    texture.anisotropy=4;
    return mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:texture}),x,y,z,1,1,1,p);
  }

  // A compact, warm timber room, with two open-looking garden windows flanking the clock.
  box(0,-0.16,1.6,12,0.32,20,floor);
  for(let x=-5.75;x<6;x+=0.5) box(x,0.004,1.6,0.018,0.008,20,walnut);
  box(-6,2.6,1.6,0.35,5.2,20,plaster);
  box(6,2.6,1.6,0.35,5.2,20,plaster);
  box(0,5.22,1.6,12.4,0.22,20.3,honey);
  box(0,2.6,-8.5,12,5.2,0.34,plaster);
  box(0,2.6,11.5,12,5.2,0.35,plaster);
  for(const z of [-7.9,-2.6,2.7,8.2]) box(0,5.02,z,12,0.24,0.28,oak);
  for(const x of [-5.75,5.75]) {
    for(const z of [-8,-3,2,7,11]) box(x,2.52,z,0.25,5.04,0.28,oak);
    box(x,0.18,1.5,0.15,0.36,19.7,oak);
  }

  // Window scenes are painted within the frames; no actual passage through a window.
  function windowAt(x) {
    const w=cluster('Garden window',x,2.8,-8.22);
    box(0,0,0,2.65,3.34,0.15,walnut,w);
    const canvas=document.createElement('canvas');
    canvas.width=512;canvas.height=640;
    const c=canvas.getContext('2d');
    c.fillStyle='#9ED8E8';c.fillRect(0,0,512,640);
    c.fillStyle='#FFF3CA';c.beginPath();c.arc(360,126,60,0,Math.PI*2);c.fill();
    const hills=(color,top,offset)=>{
      c.fillStyle=color;c.beginPath();c.moveTo(0,640);c.lineTo(0,top);
      for(let i=0;i<=512;i+=16)c.lineTo(i,top+Math.sin(i/110+offset)*48);
      c.lineTo(512,640);c.closePath();c.fill();
    };
    hills('#8FB9A3',270,1);hills('#6E9F68',382,3);hills('#95BF69',488,0);
    c.fillStyle='#EBD4A0';c.fillRect(0,565,512,75);
    const texture=new THREE.CanvasTexture(canvas);
    mesh(new THREE.PlaneGeometry(2.38,3.08),new THREE.MeshBasicMaterial({map:texture}),0,0,0.09,1,1,1,w);
    box(0,0,0.16,0.09,3.14,0.12,honey,w);
    box(0,0,0.16,2.48,0.09,0.12,honey,w);
    box(0,-1.68,0.17,2.8,0.16,0.55,oak,w);
    // A strip of light across the floor makes the room look inhabited by the sun.
    box(x,0.015,-4.9,2.5,0.012,4.0,light);
  }
  windowAt(-3.7);windowAt(3.7);

  // The clock is a substantial built-in cabinet, with an inspectable dial and pendulum.
  const clock=cluster('The Grandfather Clock',0,0,-7.2);
  box(0,0.18,0,2.85,0.36,1.28,walnut,clock);
  box(0,2.13,-0.16,2.35,3.72,0.9,oak,clock);
  box(0,1.66,0.38,1.66,2.26,0.12,dark,clock);
  for(const s of [-1,1]){
    box(s*1.06,2.15,0.52,0.21,3.5,0.24,walnut,clock);
    box(s*0.86,1.65,0.55,0.10,2.35,0.15,honey,clock);
    box(s*1.03,2.96,0.63,0.20,0.13,0.12,brass,clock);
  }
  box(0,2.83,0.48,2.39,0.16,0.20,honey,clock);
  box(0,0.49,0.54,1.88,0.14,0.16,honey,clock);
  box(0,4.06,0,2.63,0.26,1.1,walnut,clock);
  box(0,4.25,0.02,2.31,0.17,0.98,honey,clock);
  // Crown with brass sun motif and corner finials.
  for(const s of [-1,1]) ball(s*0.99,4.45,0.08,0.14,brass,clock);
  const ornament=mesh(new THREE.TorusGeometry(0.2,0.04,8,24),brass,0,4.43,0.55,1,1,1,clock);
  ball(0,4.43,0.57,0.10,amber,clock);

  const dial=cluster('The Clock Face',0,3.39,-6.57);
  const bezel=mesh(cylinder,brass,0,0,0,0.87,0.12,0.87,dial);bezel.rotation.x=Math.PI/2;
  const faceCanvas=document.createElement('canvas');
  faceCanvas.width=768;faceCanvas.height=768;
  const c=faceCanvas.getContext('2d');
  c.fillStyle='#F9E8C6';c.beginPath();c.arc(384,384,376,0,Math.PI*2);c.fill();
  c.strokeStyle='#614A36';c.lineWidth=9;c.beginPath();c.arc(384,384,351,0,Math.PI*2);c.stroke();
  const numerals=['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'];
  c.fillStyle='#303636';c.textAlign='center';c.textBaseline='middle';c.font='bold 54px Georgia';
  for(let i=0;i<60;i++){
    const a=i*Math.PI/30-Math.PI/2;
    c.beginPath();c.moveTo(384+Math.cos(a)*(i%5?322:304),384+Math.sin(a)*(i%5?322:304));
    c.lineTo(384+Math.cos(a)*339,384+Math.sin(a)*339);c.lineWidth=i%5?2:5;c.stroke();
  }
  numerals.forEach((n,i)=>{
    const a=i*Math.PI/6-Math.PI/2;
    c.fillText(n,384+Math.cos(a)*252,384+Math.sin(a)*252);
  });
  c.font='24px Georgia';c.fillText('The Hallway',384,476);
  const face=mesh(new THREE.CircleGeometry(0.81,64),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(faceCanvas)}),0,0,0.075,1,1,1,dial);
  // An intentionally decorative reading, not a live clock or timestamp.
  const hour=box(0,0.21,0.11,0.065,0.45,0.035,dark,dial);
  hour.rotation.z=-Math.PI/3;hour.position.set(0.18,0.105,0.11);
  const minute=box(0,0.28,0.13,0.04,0.56,0.035,walnut,dial);
  minute.rotation.z=Math.PI/3;minute.position.set(-0.242,0.14,0.13);
  ball(0,0,0.16,0.085,brass,dial);

  const mechanism=cluster('The Pendulum',0,0,-6.69);
  const pivot=new THREE.Group();pivot.position.set(0,2.70,0.06);mechanism.add(pivot);
  box(0,-0.72,0,0.045,1.44,0.055,brass,pivot);
  const bob=mesh(cylinder,brass,0,-1.45,0,0.36,0.08,0.36,pivot);bob.rotation.x=Math.PI/2;
  const bobSun=mesh(new THREE.TorusGeometry(0.22,0.025,8,24),amber,0,-1.45,0.065,1,1,1,pivot);
  for(const s of [-1,1]){
    box(s*0.58,1.81,0.03,0.045,1.48,0.045,brass,mechanism);
    const weight=mesh(cylinder,brass,s*0.58,1.27,0.07,0.095,0.48,0.095,mechanism);
  }
  box(0,1.66,0.20,1.63,2.12,0.035,glass,mechanism);
  plaque(['TICK • TOCK','No hour is owed'],1.65,0.51,0,0.18,0.7,clock);

  // A record-keeper's writing desk; the book contains examples, not real messages.
  const register=cluster('The Hour Book',-3.65,0,-2.1);
  box(0,1.02,0,2.45,0.18,1.25,oak,register);
  for(const x of [-1.03,1.03])for(const z of [-0.47,0.47])box(x,0.5,z,0.16,1,0.16,walnut,register);
  box(0,1.14,-0.05,1.67,0.11,0.84,green,register);
  for(const s of [-1,1]){
    const page=box(s*0.4,1.23,-0.05,0.77,0.09,0.79,paper,register);page.rotation.z=s*0.025;
    for(let i=0;i<5;i++)box(s*0.4,1.28,-0.34+i*0.13,0.59,0.013,0.018,honey,register);
  }
  box(0,1.28,-0.05,0.045,0.035,0.76,walnut,register);
  plaque(['THE HOUR BOOK','WHEN • WHO • WHAT'],2.10,0.86,0,1.85,-0.57,register);
  box(-0.94,1.23,0.36,0.18,0.23,0.18,dark,register);
  rod([-0.94,1.31,0.36],[-0.75,1.82,0.29],0.025,brass,register);

  // Living root and signal cable share the wall, powering a quiet little lamp.
  const roots=cluster('Roots and Wires',4.75,0,-2.5);
  box(0.5,2.08,-0.25,0.20,4.16,0.82,green,roots);
  for(let i=0;i<3;i++) {
    const pts=[],copper=[],greenWire=[];
    for(let j=0;j<=12;j++){
      const y=j*0.34,z=-0.75+i*0.65+Math.sin(j*0.55+i)*0.26;
      pts.push([0.27,y,z]);copper.push([0.08,y,z+0.12]);greenWire.push([0.05,y,z-0.13]);
      if(j%2===0){
        const leaf=ball(0.04,y,z+0.24,0.22,foliage[(i+j)%3],roots);
        leaf.scale.set(0.12,0.22,0.36);
      }
    }
    pathway(pts,0.10,walnut,roots);pathway(copper,0.031,amber,roots);pathway(greenWire,0.025,signal,roots);
  }
  box(0.02,2.66,0,0.45,0.52,0.42,light,roots);
  for(const yy of [2.38,2.95])box(0.02,yy,0,0.56,0.08,0.55,brass,roots);
  plaque(['ROOT & COPPER','A patient current'],1.5,0.55,0.28,1.2,0.9,roots).rotation.y=-Math.PI/2;
  // A long unobstructed runner from the Hallway door to the clock.
  box(0,0.024,2.1,2.8,0.04,14.1,green);
  for(const x of [-1.26,1.26])box(x,0.049,2.1,0.06,0.015,13.9,honey);

  // The only way home. The pack runtime redirects it to the Gate only in standalone review.
  const door=cluster('Back to the Hallway',0,0,11.25);
  box(0,1.70,0,2.26,3.4,0.21,green,door);
  for(const s of [-1,1])box(s*1.23,1.74,-0.09,0.23,3.48,0.3,oak,door);
  box(0,3.51,-0.09,2.7,0.28,0.34,oak,door);
  box(0,3.32,-0.23,2.08,0.055,0.08,amber,door);
  ball(-0.72,1.5,-0.19,0.095,brass,door);
  plaque(['THE HALLWAY','Way home'],1.86,0.73,0,2.49,-0.15,door).rotation.y=Math.PI;

  const hotspots={
    'grandfather-clock-face':[dial],
    'grandfather-clock-pendulum':[mechanism],
    'grandfather-clock-register':[register],
    'grandfather-clock-roots':[roots],
    'grandfather-clock-return':[door]
  };
  const actions=Object.fromEntries(Object.keys(hotspots).map(id=>[id,
    id==='grandfather-clock-return'?{type:'travel',destination:'hallway'}:{type:'story',id}]));
  return {group,hotspots,actions,update(seconds){pivot.rotation.z=0.105*Math.sin(seconds*Math.PI);}};
}
