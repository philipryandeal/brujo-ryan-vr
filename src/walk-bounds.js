import {packById} from './room-packs.js';
// Walk bounds. Most legacy rooms share one court. The Gate, the Driveway, the Steep Hill, the Front Yard, the Sundial, A Place to Lay in the Sun, the Verandah and
// the Long Way Between have their own solids. Bounds include a .3-unit visitor clearance.
const clamp=(value,min,max)=>Math.max(min,Math.min(max,value));

// The Gate: stay on the path, pass only through the open Orange Gate, and
// do not walk through the lodge, the hatch, the posts, or the Driveway door (the door is crossed by asking, not by walking).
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

// The Driveway: one long road between hedges, a silver cord on the right,
// widening onto a flat landing at the top. The Gate's door is behind you;
// the Steep Hill stile and the Front Yard door are closed and solid.
function blockedOnDriveway(x,z){
  if(z>13.6||z< -37.6)return true;
  if(z>= -30)return Math.abs(x)>2.7;
  if(Math.abs(x)>5.2)return true;
  // The Resting Stone, on the right of the landing.
  if(x>2.7&&z> -33.9&&z< -32.1)return true;
  return false;
}

// The Steep Hill: a narrow path in three pitches, with a level shelf between
// each, widening at the shelves and the summit. The cairn, the goat, the bell
// and the summit stile are solid; the stile is crossed by asking.
function blockedOnSteepHill(x,z){
  if(z>11.6||z< -40.6)return true;
  const shelf=(z<= -6&&z>= -11)||(z<= -23&&z>= -28)||z< -33;
  if(Math.abs(x)>(shelf?4.6:2.7))return true;
  if(x>2.2&&z> -9.5&&z< -7.5)return true;       // the cairn
  if(x< -2.2&&z> -26.5&&z< -24.5)return true;   // the Patient Goat
  if(x< -2.6&&z> -38.2&&z< -36.2)return true;   // the bell post
  return false;
}

// The Front Yard: a flat lawn between hedges, closed by the Driveway gate behind and the
// Verandah gate ahead. The birdbath, the sleeping mower and the hose coil are solid.
function blockedInFrontYard(x,z){
  if(z>13.6||z< -21.6||Math.abs(x)>7.5)return true;
  if(x< -3.4&&x> -5.6&&z< 0.1&&z> -2.1)return true;     // the birdbath
  if(x>3.6&&x<5.4&&z< -6.9&&z> -9.1)return true;        // Clover the mower
  if(x< -4&&x> -6.2&&z< -13&&z> -15)return true;        // the hose coil
  return false;
}

// The Sundial: a small flat garden enclosed by hedges, with the hedge gate to the Front Yard behind.
// The sundial pedestal, the loafing bench and Quill the tortoise are solid; the gate is crossed by asking.
function blockedInSundial(x,z){
  if(z>12.6||z< -12.6||Math.abs(x)>6)return true;
  if(Math.hypot(x,z+5)<1.5)return true;                              // the sundial and its pedestal
  if(x< -3&&x> -5.4&&z< -3.8&&z> -5.2)return true;                   // the loafing bench
  if(x>3.2&&x<5&&z< -5.5&&z> -7.6)return true;                       // Quill the tortoise
  return false;
}

// A Place to Lay in the Sun: a sun-warmed hollow enclosed by hedges, with the hedge gate to the Front Yard behind.
// The warm stone, the hammock posts, Marmalade the cat and the lemonade jug are solid; the gate is crossed by asking.
// The blanket lies flat on the grass, so a visitor may walk onto it and lie down.
function blockedInLayInTheSun(x,z){
  if(z>12.6||z< -12.6||Math.abs(x)>6)return true;
  if(Math.abs(x+4.2)<1.55&&Math.abs(z+5.2)<1.25)return true;         // the low flat warm stone
  if(x>3.1&&x<4.9&&z< -0.4&&z> -4.8)return true;                     // the hammock and its posts
  if(x>2.7&&x<4.6&&z< -6.1&&z> -7.9)return true;                     // Marmalade the cat
  if(x< -3.4&&x> -5.2&&z< -9&&z> -10.6)return true;                  // the lemonade jug
  return false;
}

// The Verandah: a long covered porch on a low deck, closed by the Front Yard gate behind and the
// house door ahead. The porch swing and the lantern post are solid; the mat lies flat, so a visitor may stand on it.
// The Waiting Porch's side doorway in the right railing is solid too; it is crossed by asking.
function blockedInVerandah(x,z){
  if(z>13.2||z< -16.4||Math.abs(x)>5.8)return true;
  if(x< -3.4&&x> -5&&z< -1.6&&z> -4.4)return true;                   // the porch swing
  if(x>4.1&&x<5.4&&z< -5&&z> -6)return true;                         // the porch lantern's post
  return false;
}

// The Waiting Porch: a small covered side porch, closed by the Verandah doorway behind, the house wall
// on the left, the railing on the right and the far railing ahead. The bench, the coat stand, the fern
// pot, the lantern post and Patience the pigeon on the railing are solid; the side door is in the wall.
function blockedInWaitingPorch(x,z){
  if(z>12.6||z< -12.9||x>4.9||x< -5.0)return true;
  if(x< -3.4&&z< -1.6&&z> -6.4)return true;                          // the waiting bench
  if(x< -3.6&&z< -7.8&&z> -9.0)return true;                          // the coat stand
  if(x< -3.5&&z< 0.9&&z> -0.5)return true;                           // the potted fern
  if(x< -4.2&&z< -12.0)return true;                                  // the small lantern's post
  if(x>4.4&&z< -1.0&&z> -2.0)return true;                            // Patience the pigeon, on the railing
  return false;
}

// The Front Porch: a shorter covered porch, closed by the Verandah door behind, the house wall
// on the left, the railing on the right and the far wall ahead. The boot scraper, the boots and
// the porch light's wall fitting are solid; the painted board and the Terrace door are on the wall.
function blockedInFrontPorch(x,z){
  if(z>10.8||z< -11.4||x>4.4||x< -4.6)return true;
  if(x< -3.2&&z< 2.8&&z> 1.6)return true;                           // the boot scraper
  if(x< -3.1&&z< -1.1&&z> -2.2)return true;                          // the boots
  if(x< -4.1&&z< 6.9&&z> 5.9)return true;                            // the porch light
  return false;
}

// The Rocking Chair: the doorway home behind, the house wall on the left and railings
// on the right and far end. The chair, tea table and flowerpots are solid.
function blockedInRockingChair(x,z){
  if(z>12.6||z< -12.9||x>4.9||x< -5.0)return true;
  if(x> -3.0&&x< -0.1&&z> 1.6&&z< 4.4)return true;                 // the rocking chair
  if(Math.hypot(x+3.95,z-4.1)<0.95)return true;                    // the tea table
  for(let i=0;i<7;i+=1){
    if(Math.hypot(x-4.25,z-(5.4-i*2.65))<0.72)return true;          // the flowerpots
  }
  return false;
}

// Steep Hill ground height: three pitches (about one in five) between level shelves.
function steepHillRise(z){
  if(z>=10)return 0;
  if(z>=-6)return (10-z)*0.2;
  if(z>=-11)return 3.2;
  if(z>=-23)return 3.2+(-11-z)*(2.8/12);
  if(z>=-28)return 6;
  if(z>=-33)return 6+(-28-z)*0.24;
  return 7.2;
}

// Ground height under a visitor. Most rooms are flat. The Driveway is flat by
// the Gate's door, climbs gently (a two-unit rise over forty), then levels out.
export function groundAt(scene,position){
  const packGround=packById(scene)?.walk?.groundAt;
  if(packGround)return packGround(position);
  if(scene==='steep-hill')return steepHillRise(position.z);
  if(scene!=='driveway')return 0;
  return clamp((10-position.z)/40*2,0,2);
}

export function constrainWalk(scene,position,dx,dz) {
  const packWalk=packById(scene)?.walk;
  if(packWalk){
    const next={x:position.x+dx,z:position.z+dz};
    const blocked=packWalk.blocked||((x,z)=>Math.abs(x)>(packWalk.halfWidth??5.9)||z>(packWalk.maxZ??11.5)||z<(packWalk.minZ??-11.3));
    if(blocked(next.x,position.z))next.x=position.x;
    if(blocked(next.x,next.z))next.z=position.z;
    return next;
  }
  if(scene==='rocking-chair'){
    const next={x:position.x+dx,z:position.z+dz};
    if(blockedInRockingChair(next.x,position.z))next.x=position.x;
    if(blockedInRockingChair(next.x,next.z))next.z=position.z;
    return next;
  }
  if(scene==='steep-hill'){
    const next={x:position.x+dx,z:position.z+dz};
    if(blockedOnSteepHill(next.x,position.z))next.x=position.x;
    if(blockedOnSteepHill(next.x,next.z))next.z=position.z;
    return next;
  }
  if(scene==='front-porch'){
    const next={x:position.x+dx,z:position.z+dz};
    if(blockedInFrontPorch(next.x,position.z))next.x=position.x;
    if(blockedInFrontPorch(next.x,next.z))next.z=position.z;
    return next;
  }
  if(scene==='waiting-porch'){
    const next={x:position.x+dx,z:position.z+dz};
    if(blockedInWaitingPorch(next.x,position.z))next.x=position.x;
    if(blockedInWaitingPorch(next.x,next.z))next.z=position.z;
    return next;
  }
  if(scene==='verandah'){
    const next={x:position.x+dx,z:position.z+dz};
    if(blockedInVerandah(next.x,position.z))next.x=position.x;
    if(blockedInVerandah(next.x,next.z))next.z=position.z;
    return next;
  }
  if(scene==='lay-in-the-sun'){
    const next={x:position.x+dx,z:position.z+dz};
    if(blockedInLayInTheSun(next.x,position.z))next.x=position.x;
    if(blockedInLayInTheSun(next.x,next.z))next.z=position.z;
    return next;
  }
  if(scene==='sundial'){
    const next={x:position.x+dx,z:position.z+dz};
    if(blockedInSundial(next.x,position.z))next.x=position.x;
    if(blockedInSundial(next.x,next.z))next.z=position.z;
    return next;
  }
  if(scene==='front-yard'){
    const next={x:position.x+dx,z:position.z+dz};
    if(blockedInFrontYard(next.x,position.z))next.x=position.x;
    if(blockedInFrontYard(next.x,next.z))next.z=position.z;
    return next;
  }
  if(scene==='driveway'){
    const next={x:position.x+dx,z:position.z+dz};
    if(blockedOnDriveway(next.x,position.z))next.x=position.x;
    if(blockedOnDriveway(next.x,next.z))next.z=position.z;
    return next;
  }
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
