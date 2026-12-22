// Scene 018 — The Driveway. Spine scene 2 of the house, the first ordeal.
// Conceived, written and built by Knotwick (Grok Goblin), from Nettle's spine brief.
// A long gravel road that climbs gently away from the Gate. It asks a little of the
// legs and the will, and nothing else: no score, no hurry, a stone to sit on, and a
// silver cord to hold. The Steep Hill stile opens onto the climb (scene 019) and the
// door at the top opens onto the Front Yard (scene 020). All geometry and text are local.
import {groundAt} from '../walk-bounds.js';

// Safe width for sign lettering, in logical pixels: inside the orange border with a margin.
const SIGN_TEXT_WIDTH = 440;
// Crisp sign textures: smoothed when a sign is seen at an angle.
function crispTexture(THREE, canvas) {
  const texture = new THREE.CanvasTexture(canvas);
  texture.anisotropy = 8;
  return texture;
}

export function makeDriveway(THREE, palette) {
  const group = new THREE.Group();
  group.visible = false;
  const material = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, ...extra });
  const stone = material(palette.stone, { roughness: 0.95 });
  const road = material(palette.road, { roughness: 1 });
  const hedge = material(palette.hedge, { roughness: 0.98, emissive: palette.hedge, emissiveIntensity: 0.32 });
  const dark = material(palette.dark);
  const orange = material(palette.orange, { emissive: palette.orange, emissiveIntensity: 0.9 });
  const light = material(palette.light, { emissive: palette.light, emissiveIntensity: 0.4 });
  const silver = material(0xdfe6e3, { emissive: 0xb9f3a4, emissiveIntensity: 0.25, roughness: 0.4 });
  function mesh(geometry, mat, x, y, z, parent = group) {
    const o = new THREE.Mesh(geometry, mat);
    o.position.set(x, y, z);
    parent.add(o);
    return o;
  }
  const box = (x, y, z, w, h, d, mat, parent) => mesh(new THREE.BoxGeometry(w, h, d), mat, x, y, z, parent);
  const ball = (x, y, z, r, mat, parent) => mesh(new THREE.SphereGeometry(r, 12, 9), mat, x, y, z, parent);
  const cone = (x, y, z, r, h, mat, parent) => mesh(new THREE.ConeGeometry(r, h, 8), mat, x, y, z, parent);
  const post = (x, y, z, r, h, mat, parent) => mesh(new THREE.CylinderGeometry(r, r, h, 8), mat, x, y, z, parent);
  const rise = z => groundAt('driveway', { x: 0, z });
  function sign(lines, x, y, z, w = 3.2, parent = group) {
    const canvas = document.createElement('canvas');
    // Drawn at double resolution so the lettering stays crisp at normal view size.
    canvas.width = 1024;
    canvas.height = 512;
    const c = canvas.getContext('2d');
    c.scale?.(2, 2);
    c.fillStyle = '#303636';
    c.fillRect(0, 0, 512, 256);
    c.strokeStyle = '#FF5E1F';
    c.lineWidth = 12;
    c.strokeRect(8, 8, 496, 240);
    c.fillStyle = '#FFFFFF';
    c.textAlign = 'center';
    // Larger, heavier lettering: small in-scene signs were hard to read at normal view size.
    // A long line shrinks as far as it must to stay inside the orange border, whatever font
    // the visitor's computer uses for Georgia (some fallback serifs are much wider).
    lines.forEach((line, i) => {
      let size = 50;
      c.font = 'bold ' + size + 'px Georgia';
      while (size > 16 && c.measureText && c.measureText(line).width > SIGN_TEXT_WIDTH) {
        size -= 1;
        c.font = 'bold ' + size + 'px Georgia';
      }
      // Last resort: if measuring is unavailable, squeeze the line to the safe width.
      c.fillText(line, 256, 110 + i * 58, SIGN_TEXT_WIDTH);
    });
    return mesh(new THREE.PlaneGeometry(w, 1.4), new THREE.MeshBasicMaterial({ map: crispTexture(THREE, canvas), side: THREE.DoubleSide }), x, y, z, parent);
  }

  // The road: a flat apron by the Gate's door, a long slow climb, a flat landing at the top.
  box(0, -0.2, 12, 6.6, 0.4, 4.4, road);
  const slope = Math.atan2(rise(-30) - rise(10), 40);
  const climb = box(0, rise(-10) - 0.2, -10, 6.6, 0.4, 40.1, road);
  climb.rotation.x = slope;
  box(0, rise(-30) - 0.2, -34.6, 11, 0.4, 9.4, road);
  // The Orange Thread runs up the middle of the road, a little ahead of you.
  for (let i = 0; i < 20; i += 1) {
    const z = 11 - i * 2.4;
    box(0, rise(z) + 0.02, z, 0.12, 0.04, 1.1, orange).rotation.x = z < 10 && z > -30 ? slope : 0;
  }
  // Clipped hedges on either side, stepping up with the road, and tall lamp-trees.
  for (let i = 0; i < 20; i += 1) {
    const z = 12.5 - i * 2.2;
    if (z < -29.5) break;
    for (const s of [-1, 1]) {
      if (s < 0 && z < -9 && z > -15) continue; // the gap where the Steep Hill path leaves
      box(s * 4.3, rise(z) + 1.4, z, 1, 2.8, 2.1, hedge);
      if (i % 4 === 1) cone(s * 4.3, rise(z) + 3.9, z, 1.1, 2.4, light);
    }
  }
  for (const s of [-1, 1]) box(s * 6, rise(-34) + 1.4, -34.4, 1, 2.8, 9.4, hedge);
  // To the left, the Steep Hill rises much more steeply than the Driveway.
  cone(-12, 5, -14, 8, 11, hedge);
  cone(-17, 3.5, -6, 6, 7.5, hedge);
  ball(-12, 10.6, -14, 0.4, orange);

  // A mailbox at the bottom of the road. The road writes to its walkers.
  const mailbox = new THREE.Group();
  mailbox.position.set(3.7, 0, 8.2);
  group.add(mailbox);
  post(0, 0.6, 0, 0.08, 1.2, stone, mailbox);
  box(0, 1.35, 0, 0.6, 0.45, 0.9, dark, mailbox);
  const flag = box(0.33, 1.55, -0.1, 0.04, 0.3, 0.2, orange, mailbox);
  const mailboxSign = sign(['MAIL FOR', 'WALKERS'], 3.7, 2.6, 8.2, 2.4);

  // The silver cord: a handrail tied post to post up the right side of the climb.
  // Knotwick tied it, and every few posts it holds a small lamp.
  const cord = new THREE.Group();
  group.add(cord);
  const lamps = [];
  for (let i = 0; i <= 12; i += 1) {
    const z = 7 - i * 3;
    post(3.25, rise(z) + 0.55, z, 0.07, 1.1, stone, cord);
    ball(3.25, rise(z) + 1.08, z, 0.09, silver, cord);
    if (i < 12) {
      const span = box(3.25, (rise(z) + rise(z - 3)) / 2 + 1.05, z - 1.5, 0.04, 0.04, 3.02, silver, cord);
      span.rotation.x = slope;
    }
    if (i % 3 === 0) lamps.push(ball(3.25, rise(z) + 1.32, z, 0.11, orange, cord));
  }
  const cordSign = sign(['HOLD ON', 'IF YOU LIKE'], 3.4, rise(-2) + 2.2, -2, 2.4);

  // The Resting Stone on the landing. Sitting still is also a way of travelling.
  const restingStone = new THREE.Group();
  restingStone.position.set(3.8, rise(-33), -33);
  group.add(restingStone);
  box(0, 0.25, 0, 1.6, 0.5, 1.2, stone, restingStone);
  box(0, 0.53, 0, 1.4, 0.06, 1.0, hedge, restingStone);
  ball(-0.5, 0.62, 0.2, 0.08, light, restingStone);
  const restSign = sign(['REST HERE', 'THE ROAD WILL WAIT'], 3.8, rise(-33) + 2.1, -33, 2.8);

  // The way back: the Gate's door, standing open behind you at the foot of the road.
  const back = new THREE.Group();
  group.add(back);
  for (const x of [-1.5, 1.5]) box(x, 2.2, 14.2, 0.4, 4.4, 0.5, stone, back);
  box(0, 4.5, 14.2, 3.4, 0.4, 0.5, orange, back);
  box(0, 2.1, 14.35, 2.6, 4.2, 0.1, material(0x303636, { emissive: 0xff5e1f, emissiveIntensity: 0.25 }), back);
  back.add(sign(['BACK TO', 'THE GATE'], 0, 5.5, 14.0, 3.2, back));

  // The Steep Hill stile and the Front Yard door are both real passages now.
  const steepHill = new THREE.Group();
  steepHill.position.set(-3.9, rise(-12), -12);
  group.add(steepHill);
  for (const z of [-1.4, 1.4]) box(0, 0.7, z, 0.25, 1.4, 0.25, stone, steepHill);
  for (const y of [0.45, 0.85, 1.25]) box(0, y, 0, 0.12, 0.12, 2.8, dark, steepHill);
  box(-0.3, 0.2, 0, 0.6, 0.3, 1.2, stone, steepHill); // the step of the stile
  const steepSign = sign(['THE STEEP HILL', 'CLIMB IF YOU LIKE'], -3.6, rise(-12) + 2.5, -12, 3.2);
  steepSign.rotation.y = Math.PI / 2;

  const frontYard = new THREE.Group();
  frontYard.position.set(0, rise(-38), -39);
  group.add(frontYard);
  box(0, 2.5, 0, 11, 5.4, 0.5, stone, frontYard);
  for (const x of [-1.5, 1.5]) box(x, 2.2, 0.06, 0.4, 4.6, 0.55, stone, frontYard);
  box(0, 4.6, 0.06, 3.4, 0.4, 0.55, orange, frontYard);
  box(0, 2.2, 0.16, 2.6, 4.4, 0.22, dark, frontYard);
  frontYard.add(sign(['THE FRONT YARD', 'WALK ON IN'], 0, 5.55, 0.28, 3.2, frontYard));
  // Past the wall, the roofline of the house, one window lit.
  box(0, rise(-38) + 7.5, -46, 14, 4, 4, dark);
  cone(0, rise(-38) + 11, -46, 9.5, 4, stone).rotation.y = Math.PI / 4;
  const houseWindow = box(2.5, rise(-38) + 7.8, -43.9, 1.2, 1.2, 0.1, material(palette.orange, { emissive: palette.orange, emissiveIntensity: 0.8 }));

  // Small sprites drift along the road at walking pace, never ahead of anyone.
  const sprites = [];
  for (let i = 0; i < 18; i += 1) {
    const z = 10 - i * 2.6;
    sprites.push({ mesh: ball(Math.sin(i * 2.3) * 2.2, rise(z) + 1.4 + (i % 3) * 0.5, z, 0.05, i % 3 === 0 ? orange : light), y: rise(z) + 1.4 + (i % 3) * 0.5, phase: i });
  }

  return {
    group,
    hotspots: {
      'driveway-mailbox': [mailbox, mailboxSign],
      'silver-cord': [cord, cordSign],
      'resting-stone': [restingStone, restSign],
      'steep-hill-stile': [steepHill, steepSign],
      'front-yard-door': [frontYard],
      'driveway-return': [back]
    },
    actions: {
      'driveway-mailbox': { type: 'story', id: 'driveway-mailbox' },
      'silver-cord': { type: 'story', id: 'silver-cord' },
      'resting-stone': { type: 'story', id: 'resting-stone' },
      'steep-hill-stile': { type: 'travel', destination: 'steep-hill' },
      'front-yard-door': { type: 'travel', destination: 'front-yard' },
      'driveway-return': { type: 'travel', destination: 'threshold' }
    },
    update(t) {
      flag.rotation.z = Math.sin(t * 0.7) * 0.08;
      lamps.forEach((lamp, i) => { lamp.scale.set(1 + Math.sin(t * 1.3 + i) * 0.08, 1 + Math.sin(t * 1.3 + i) * 0.08, 1); });
      sprites.forEach(s => { s.mesh.position.y = s.y + Math.sin(t * 0.9 + s.phase) * 0.15; });
      houseWindow.material.emissiveIntensity = 0.8 + Math.sin(t * 0.25) * 0.15;
    }
  };
}
