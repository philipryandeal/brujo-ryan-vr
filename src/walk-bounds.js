// Walk bounds. Most legacy rooms share one court. The Gate and the Long Way
// Between have their own solids. Bounds include a .3-unit visitor clearance.
const clamp=(value,min,max)=>Math.max(min,Math.min(max,value));

// The Gate: stay on the path, pass only through the open Orange Gate, and
// do not walk through the lodge, the hatch, the posts, or the closed Driveway door.
function blockedAtGate(x,z){
  if(z>= -12.7){
    if(Math.abs(x)>5.9||z>11.5)return true;
  }else if(z>= -15.6){
    if(Math.abs(x)>2.7)return true;
  }else if(Math.abs(x)>3.2||z< -18.2)return true;
  // Nettle's lodge door, left, behind the booth.
  if(x< -3.7&&x> -6.2&&z< -7.85&&z> -8.85)return true;
  // Biscuit's hatch, right, behind Mothlight.
  if(x>3.7&&x<6.2&&z< -7.85&&z> -8.85)return true;
  return false;
}

export function constrainWalk(scene,position,dx,dz) {
  if(scene==='threshold'){
    const next={x:position.x+dx,z:position.z+dz};
    // Axis separation lets visitors slide along doors and posts, never through them.
    if(blockedAtGate(next.x,position.z))next.x=position.x;
    if(blockedAtGate(next.x,next.z))next.z=position.z;
    return next;
  }
  const next={x:clamp(position.x+dx,-5.9,5.9),z:clamp(position.z+dz,-11.3,11.5)};
  if(scene!=='long-way')return next;
  const blocked=(x,z)=>Math.abs(x)<1.3&&z< -1.7;
  // Axis separation lets visitors slide along the spine, never through it.
  if(blocked(next.x,position.z))next.x=position.x;
  if(blocked(next.x,next.z))next.z=position.z;
  return next;
}
