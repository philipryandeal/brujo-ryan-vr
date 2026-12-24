// Scene 023 — The Verandah. Spine scene 4 of the house, entered from the far end of the Front Yard.
// Built by Nettle (Grok Goblin) from the house-spine brief (THE VERANDAH — pause: a place to wait
// before the knock; back along the spine THE FRONT YARD, onward THE FRONT PORCH; one branch,
// #the-waiting-porch, "the bench that holds the pause. No one is late."). A long covered porch
// along the front of the house, raised on a low deck: floorboards under a roof on slender posts,
// a railing looking back over the lawn, a porch swing swaying almost not at all, a lantern on a
// hook keeping a low light, and a woven mat before the house door that says WIPE YOUR FEET, TAKE
// YOUR TIME. Nothing here is an ordeal; waiting is the whole of it. The way back is the gate to
// the Front Yard, behind you. The house door at the far end leads on toward the Front Porch and
// is honest and closed until that room is built.
// (#the-waiting-porch, the Verandah's branch, is built: a side doorway in the right railing, near the
// far end and almost at the house door, opens onto it, scene id waiting-porch. There is still no bench
// here, so the waiting porch keeps its own bench.)
// All geometry and text are local.
// Safe width for sign lettering, in logical pixels: inside the orange border with a margin.
const SIGN_TEXT_WIDTH = 440;
// Crisp sign textures: smoothed when a sign is seen at an angle.
function crispTexture(THREE, canvas) {
  const texture = new THREE.CanvasTexture(canvas);
  texture.anisotropy = 8;
  return texture;
}

export function makeVerandah(THREE, palette) {
  const group = new THREE.Group();
  group.visible = false;
  const material = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, ...extra });
  const stone = material(palette.stone, { roughness: 0.95 });
  const dark = material(palette.dark);
  const hedge = material(palette.hedge, { roughness: 0.98, emissive: palette.hedge, emissiveIntensity: 0.32 });
  const orange = material(palette.orange, { emissive: palette.orange, emissiveIntensity: 0.9 });
  const light = material(palette.light, { emissive: palette.light, emissiveIntensity: 0.4 });
  const boards = material(0x8a6a48, { roughness: 0.9 });
  const boardLine = material(0x6b5036, { roughness: 1 });
  const trim = material(0xd9cfb8, { roughness: 0.85 });
  // The roof's underside faces away from the sky light, so it carries a little glow of its own to read as pale boards.
  const ceiling = material(0xd9cfb8, { roughness: 0.9, emissive: 0xd9cfb8, emissiveIntensity: 0.32 });
  const lawn = material(0x3f7a3a, { roughness: 1 });
  const chain = material(0x9a9a92, { roughness: 0.5, metalness: 0.4 });
  const cushion = material(0xc8563a, { roughness: 1 });
  const brass = material(0xc9a24a, { roughness: 0.4, metalness: 0.5 });
  const glow = material(0xffc46b, { emissive: 0xffa63a, emissiveIntensity: 1.1 });
  const mat = material(0xb59a6a, { roughness: 1 });
  const matBand = material(0x7d6440, { roughness: 1 });
  const doorWood = material(0x5a3d27, { roughness: 0.85 });
  function mesh(geometry, mat_, x, y, z, parent = group) {
    const o = new THREE.Mesh(geometry, mat_);
    o.position.set(x, y, z);
    parent.add(o);
    return o;
  }
  const box = (x, y, z, w, h, d, m, parent) => mesh(new THREE.BoxGeometry(w, h, d), m, x, y, z, parent);
  const ball = (x, y, z, r, m, parent) => mesh(new THREE.SphereGeometry(r, 12, 9), m, x, y, z, parent);
  const cone = (x, y, z, r, h, m, parent) => mesh(new THREE.ConeGeometry(r, h, 8), m, x, y, z, parent);
  const post = (x, y, z, r, h, m, parent) => mesh(new THREE.CylinderGeometry(r, r, h, 12), m, x, y, z, parent);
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

  // The lawn below the deck, and the deck itself: a long porch, floorboards running across it.
  box(0, -0.5, -4, 40, 0.4, 44, lawn);
  box(0, -0.15, -3.5, 13, 0.3, 34, boards);
  for (let i = 0; i < 28; i += 1) box(0, 0.002, 12.5 - i * 1.2, 13, 0.004, 0.05, boardLine);
  // The Orange Thread comes up onto the deck and runs along it, slowly.
  for (let i = 0; i < 12; i += 1) box(0, 0.03, 11 - i * 2.1, 0.12, 0.03, 1.0, orange);

  // The roof overhead, on slender posts down both sides, with a low railing looking out over the lawn.
  // The underside of the roof is pale boards, so the porch reads as shaded rather than dark.
  box(0, 4.5, -3.5, 14, 0.3, 35, ceiling);
  for (let i = 0; i < 6; i += 1) {
    const z = 12 - i * 5;
    for (const s of [-1, 1]) {
      post(s * 6.1, 2.25, z, 0.16, 4.5, trim);
      box(s * 6.1, 4.1, z, 0.5, 0.12, 0.5, trim);
    }
  }
  // The right railing leaves a gap near the far end for the Waiting Porch's side doorway.
  for (const s of [-1, 1]) {
    if (s === 1) {
      box(s * 6.1, 1.05, 2.75, 0.1, 0.1, 20.5, trim);
      box(s * 6.1, 1.05, -14.75, 0.1, 0.1, 10.5, trim);
    } else {
      box(s * 6.1, 1.05, -3.5, 0.1, 0.1, 33, trim);
    }
    for (let i = 0; i < 33; i += 1) {
      const z = 12.5 - i;
      if (s === 1 && z < -7.4 && z > -9.6) continue; // the gap for the side doorway
      box(s * 6.1, 0.55, z, 0.06, 1.0, 0.06, trim);
    }
  }

  // The Waiting Porch's side doorway: a small doorway in the right railing, near the far end, almost at the house door.
  const waitingDoor = new THREE.Group();
  waitingDoor.position.set(6.1, 0, -8.5);
  group.add(waitingDoor);
  for (const z of [-1.25, 1.25]) box(0, 1.7, z, 0.3, 3.4, 0.25, trim, waitingDoor);
  box(0, 3.5, 0, 0.3, 0.25, 2.75, trim, waitingDoor);
  box(0.05, 1.6, 0, 0.08, 3.2, 2.25, material(0x303636, { emissive: 0xff5e1f, emissiveIntensity: 0.25 }), waitingDoor);
  const waitingSign = sign(['THE WAITING PORCH', 'SIT A WHILE'], 5.3, 4.0, -8.5, 2.6);
  waitingSign.rotation.y = -Math.PI / 2;
  // Hedges beyond the railing, low and clipped, so the porch feels held by the garden.
  for (let i = 0; i < 15; i += 1) for (const s of [-1, 1]) box(s * 9.2, 0.6, 12 - i * 2.2, 1.2, 2.2, 2.1, hedge);

  // The way back: the gate to the Front Yard, standing open behind you under its porch gable.
  const back = new THREE.Group();
  group.add(back);
  for (const x of [-3, 3]) box(x, 1.5, 14.2, 0.4, 3, 0.4, stone, back);
  box(0, 3.15, 14.2, 6.8, 0.3, 0.6, stone, back);
  box(0, 1.2, 14.35, 5.4, 2.4, 0.1, material(0x303636, { emissive: 0xff5e1f, emissiveIntensity: 0.25 }), back);
  // Turned to face the porch, so a visitor looking back reads it the right way round.
  sign(['BACK TO', 'THE FRONT YARD'], 0, 4.2, 14.0, 3.2, back).rotation.y = Math.PI;

  // The porch swing, left of the deck, hung from the roof beams on two chains. It sways almost not at all.
  const swingGroup = new THREE.Group();
  swingGroup.position.set(-4.2, 0, -3);
  group.add(swingGroup);
  const swing = new THREE.Group();
  swing.position.set(0, 4.35, 0);
  swingGroup.add(swing);
  for (const z of [-1.0, 1.0]) box(0, -1.65, z, 0.04, 3.3, 0.04, chain, swing);
  box(0, -3.35, 0, 0.8, 0.1, 2.3, trim, swing);
  box(0, -3.05, -1.1, 0.8, 0.55, 0.08, trim, swing);
  box(0, -3.27, 0, 0.7, 0.1, 2.1, cushion, swing);
  for (const z of [-1.15, 1.15]) box(0, -3.2, z, 0.85, 0.08, 0.08, trim, swing);
  const swingSign = sign(['THE PORCH SWING', 'SWAY A WHILE'], -4.2, 2.6, -5.6, 2.8);
  swingSign.rotation.y = Math.PI / 2;

  // The porch lantern, right of the deck, on a brass hook from a post. A low light, kept for whoever waits.
  const lantern = new THREE.Group();
  lantern.position.set(4.6, 0, -5.5);
  group.add(lantern);
  box(-0.5, 3.1, 0, 1.1, 0.06, 0.06, brass, lantern);
  const lamp = new THREE.Group();
  lantern.add(lamp);
  box(0, 2.75, 0, 0.04, 0.6, 0.04, chain, lamp);
  box(0, 2.42, 0, 0.46, 0.08, 0.46, brass, lamp);
  box(0, 2.12, 0, 0.36, 0.52, 0.36, glow, lamp);
  box(0, 1.84, 0, 0.46, 0.06, 0.46, brass, lamp);
  const lanternSign = sign(['THE PORCH LANTERN', 'LIT LOW'], 4.6, 3.9, -5.5, 2.8);
  lanternSign.rotation.y = -Math.PI / 2;

  // The woven mat before the house door.
  const doormat = new THREE.Group();
  doormat.position.set(0, 0, -13.4);
  group.add(doormat);
  box(0, 0.02, 0, 2.2, 0.04, 1.2, mat, doormat);
  for (const z of [-0.42, 0.42]) box(0, 0.041, z, 2.0, 0.004, 0.08, matBand, doormat);
  // Beside the door on the house wall, not in front of it, so the door stays in view.
  const matSign = sign(['THE MAT', 'WIPE YOUR FEET'], -2.8, 1.9, -17.2, 2.2);

  // The far end: the front wall of the house, with the house door. It leads on toward the Front Porch
  // and is honest and closed until that room is built.
  box(0, 3.2, -17.6, 16, 6.4, 0.6, material(0x3b4342, { roughness: 0.95 }));
  for (const x of [-5.5, 5.5]) box(x, 3.0, -17.25, 1.3, 1.8, 0.08, material(palette.light, { emissive: palette.light, emissiveIntensity: 0.25 }));
  const houseDoor = new THREE.Group();
  houseDoor.position.set(0, 0, -17.2);
  group.add(houseDoor);
  for (const x of [-1.45, 1.45]) box(x, 1.8, 0, 0.22, 3.6, 0.2, trim, houseDoor);
  box(0, 3.7, 0, 3.1, 0.22, 0.2, trim, houseDoor);
  box(0, 1.75, -0.02, 2.7, 3.5, 0.12, doorWood, houseDoor);
  for (const y of [0.9, 2.6]) box(0, y, 0.05, 1.9, 1.2, 0.03, material(0x4c3320, { roughness: 0.85 }), houseDoor);
  ball(0.95, 1.7, 0.1, 0.08, brass, houseDoor);
  // On the house wall to the right of the door, below the roof edge, so it can be read from the porch.
  sign(['THE FRONT PORCH', 'NOT YET'], 2.8, 1.9, -17.2, 2.2);

  // Small sprites drift along the porch, slow, like dust in a shaft of low light.
  const sprites = [];
  for (let i = 0; i < 14; i += 1) {
    const z = 9 - i * 1.7;
    const y = 1.3 + (i % 3) * 0.6;
    sprites.push({ mesh: ball(Math.sin(i * 2.1) * 4.5, y, z, 0.045, i % 4 === 0 ? orange : light), y, phase: i });
  }

  return {
    group,
    hotspots: {
      'verandah-swing': [swingGroup, swingSign],
      'verandah-lantern': [lantern, lanternSign],
      'verandah-mat': [doormat, matSign],
      'front-porch-door': [houseDoor],
      'waiting-porch-door': [waitingDoor, waitingSign],
      'verandah-return': [back]
    },
    actions: {
      'verandah-swing': { type: 'story', id: 'verandah-swing' },
      'verandah-lantern': { type: 'story', id: 'verandah-lantern' },
      'verandah-mat': { type: 'story', id: 'verandah-mat' },
      'front-porch-door': { type: 'story', id: 'front-porch-door' },
      'waiting-porch-door': { type: 'travel', destination: 'waiting-porch' },
      'verandah-return': { type: 'travel', destination: 'front-yard' }
    },
    update(t) {
      swing.rotation.x = Math.sin(t * 0.5) * 0.035;
      lamp.rotation.z = Math.sin(t * 0.7) * 0.02;
      sprites.forEach(s => { s.mesh.position.y = s.y + Math.sin(t * 0.5 + s.phase) * 0.14; });
    }
  };
}
