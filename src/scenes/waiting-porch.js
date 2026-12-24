// Scene 024 — The Waiting Porch. Branch scene off the Verandah: the bench that holds the pause. No one is late.
// Built by Nettle (Goblin Keeper) from the house-spine brief and the Labyrinth channel topic for
// #the-waiting-porch, the Verandah's branch: "When a guest is almost at the door, this bench holds the
// pause. Sit until you are ready to knock; no one is late." A small covered side porch against the
// house wall, off the right side of the Verandah near its far end: a long wooden bench with a faded
// cushion, a coat stand holding one coat somebody means to come back for, a potted fern growing
// slowly, a small lantern lit low, Patience the pigeon on the railing, and a side door that is honest
// and closed. Nothing here is an ordeal; the pause is the whole of it. The one way in and the one way
// back is the doorway to the Verandah, behind you.
// All geometry and text are local.
// Safe width for sign lettering, in logical pixels: inside the orange border with a margin.
const SIGN_TEXT_WIDTH = 440;
// Crisp sign textures: smoothed when a sign is seen at an angle.
function crispTexture(THREE, canvas) {
  const texture = new THREE.CanvasTexture(canvas);
  texture.anisotropy = 8;
  return texture;
}

export function makeWaitingPorch(THREE, palette) {
  const group = new THREE.Group();
  group.visible = false;
  const material = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, ...extra });
  const stone = material(palette.stone, { roughness: 0.95 });
  const hedge = material(palette.hedge, { roughness: 0.98, emissive: palette.hedge, emissiveIntensity: 0.32 });
  const orange = material(palette.orange, { emissive: palette.orange, emissiveIntensity: 0.9 });
  const light = material(palette.light, { emissive: palette.light, emissiveIntensity: 0.4 });
  const lawn = material(0x3f7a3a, { roughness: 1 });
  const boards = material(0x8a6a48, { roughness: 0.9 });
  const boardLine = material(0x6b5036, { roughness: 1 });
  const trim = material(0xd9cfb8, { roughness: 0.85 });
  // The roof's underside faces away from the sky light, so it carries a little glow of its own to read as pale boards.
  const ceiling = material(0xd9cfb8, { roughness: 0.9, emissive: 0xd9cfb8, emissiveIntensity: 0.32 });
  const benchWood = material(0x6e4a2c, { roughness: 0.85 });
  const cushion = material(0x5b7fb5, { roughness: 1 });
  const cushionStripe = material(0xf0d9a0, { roughness: 1 });
  const coat = material(0x7a4a3a, { roughness: 1 });
  const brass = material(0xc9a24a, { roughness: 0.4, metalness: 0.5 });
  const glow = material(0xffc46b, { emissive: 0xffa63a, emissiveIntensity: 1.1 });
  const houseWall = material(0x3b4342, { roughness: 0.95 });
  const doorWood = material(0x5a3d27, { roughness: 0.85 });
  const fern = material(0x3f7a3a, { roughness: 1, emissive: 0x1f4a1c, emissiveIntensity: 0.25 });
  const clay = material(0xb06a45, { roughness: 0.9 });
  const pigeon = material(0x8d93a6, { roughness: 0.9 });
  const pigeonWing = material(0x6b7186, { roughness: 0.9 });
  const pigeonNeck = material(0x6f9a86, { roughness: 0.5, metalness: 0.2 });
  function mesh(geometry, mat, x, y, z, parent = group) {
    const o = new THREE.Mesh(geometry, mat);
    o.position.set(x, y, z);
    parent.add(o);
    return o;
  }
  const box = (x, y, z, w, h, d, mat, parent) => mesh(new THREE.BoxGeometry(w, h, d), mat, x, y, z, parent);
  const ball = (x, y, z, r, mat, parent) => mesh(new THREE.SphereGeometry(r, 12, 9), mat, x, y, z, parent);
  const post = (x, y, z, r, h, mat, parent) => mesh(new THREE.CylinderGeometry(r, r, h, 14), mat, x, y, z, parent);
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

  // The lawn outside, and a small covered side porch: floorboards under a pale roof on slender posts.
  box(0, -0.5, -1, 36, 0.4, 40, lawn);
  box(0, -0.15, -0.5, 11, 0.3, 27, boards);
  for (let i = 0; i < 22; i += 1) box(0, 0.002, 12.5 - i * 1.2, 11, 0.004, 0.05, boardLine);
  // The Orange Thread comes in through the doorway, wanders toward the bench and curls up beside it.
  for (let i = 0; i < 6; i += 1) box(0, 0.03, 11 - i * 2.1, 0.12, 0.03, 1.0, orange);
  for (let i = 0; i < 3; i += 1) box(0.5 + i * 0.6, 0.03, -1.8 - i * 0.5, 0.3, 0.03, 0.12, orange);

  // The roof overhead, on slender posts, with a low railing down the open right side and along the far end.
  box(0, 4.3, -0.5, 12, 0.3, 28, ceiling);
  for (const z of [11.5, 6.5, 1.5, -3.5, -8.5, -13.2]) {
    for (const s of [-1, 1]) {
      post(s * 5.2, 2.15, z, 0.15, 4.3, trim);
      box(s * 5.2, 3.95, z, 0.45, 0.12, 0.45, trim);
    }
  }
  box(5.2, 1.05, -0.8, 0.1, 0.1, 25, trim);
  for (let i = 0; i < 26; i += 1) box(5.2, 0.55, 11.5 - i, 0.06, 1.0, 0.06, trim);
  box(0, 1.05, -13.2, 10.5, 0.1, 0.1, trim);
  for (let i = 0; i < 11; i += 1) box(-5 + i, 0.55, -13.2, 0.06, 1.0, 0.06, trim);
  // The house wall closes the left side: the Waiting Porch sits right beside the house, almost at the door.
  box(-5.6, 3.0, -0.5, 0.6, 6.0, 28, houseWall);
  // Hedges beyond, low and clipped, so the porch feels held by the garden.
  for (let i = 0; i < 12; i += 1) box(8.0, 0.6, 11 - i * 2.2, 1.2, 2.2, 2.1, hedge);
  for (let i = 0; i < 7; i += 1) box(-7.5 + i * 2.5, 0.6, -15.6, 2.4, 2.2, 1.2, hedge);

  // The way back: the doorway to the Verandah, standing open behind you.
  const back = new THREE.Group();
  group.add(back);
  for (const x of [-1.6, 1.6]) box(x, 1.8, 13.4, 0.3, 3.6, 0.3, trim, back);
  box(0, 3.7, 13.4, 3.5, 0.25, 0.3, trim, back);
  box(0, 1.7, 13.5, 2.9, 3.4, 0.08, material(0x303636, { emissive: 0xff5e1f, emissiveIntensity: 0.25 }), back);
  // Turned to face the porch, so a visitor looking back reads it the right way round.
  sign(['BACK TO', 'THE VERANDAH'], 2.9, 3.0, 13.2, 2.2, back).rotation.y = Math.PI;

  // The bench that holds the pause: a long wooden bench against the house wall, with a faded blue cushion.
  const bench = new THREE.Group();
  bench.position.set(-4.35, 0, -4);
  group.add(bench);
  box(0, 0.62, 0, 0.9, 0.12, 4.2, benchWood, bench);
  for (const z of [-1.8, 1.8]) box(0, 0.3, z, 0.8, 0.6, 0.14, benchWood, bench);
  box(-0.4, 1.15, 0, 0.1, 1.0, 4.2, benchWood, bench);
  for (const z of [-1.5, -0.5, 0.5, 1.5]) box(-0.36, 1.15, z, 0.03, 0.9, 0.08, trim, bench);
  box(0.02, 0.72, 0, 0.78, 0.1, 3.9, cushion, bench);
  for (const z of [-1.2, 0, 1.2]) box(0.02, 0.775, z, 0.78, 0.006, 0.14, cushionStripe, bench);
  // On the house wall above the bench, facing the porch.
  const benchSign = sign(['THE WAITING BENCH', 'SIT UNTIL YOU ARE READY'], -5.25, 2.7, -4, 3.6);
  benchSign.rotation.y = Math.PI / 2;

  // A coat stand by the bench with one coat on it, left by somebody who is coming back for it, eventually.
  const stand = new THREE.Group();
  stand.position.set(-4.3, 0, -8.4);
  group.add(stand);
  post(0, 0.05, 0, 0.36, 0.1, benchWood, stand);
  post(0, 1.3, 0, 0.06, 2.5, benchWood, stand);
  for (const a of [0, 1, 2, 3]) {
    const hook = box(Math.sin(a * Math.PI / 2) * 0.18, 2.35, Math.cos(a * Math.PI / 2) * 0.18, 0.05, 0.05, 0.05, brass, stand);
    hook.rotation.y = a * Math.PI / 2;
  }
  const hung = box(0.16, 1.6, 0, 0.22, 1.3, 0.8, coat, stand);
  hung.rotation.z = -0.04;
  box(0.16, 2.22, 0, 0.26, 0.16, 0.5, coat, stand);
  const standSign = sign(['THE COAT STAND', 'SOMEBODY IS COMING BACK'], -5.25, 2.7, -8.6, 3.4);
  standSign.rotation.y = Math.PI / 2;

  // A potted fern at the far end of the bench, and a small lantern on the post beside it, lit low.
  const fernPot = new THREE.Group();
  fernPot.position.set(-4.3, 0, 0.2);
  group.add(fernPot);
  post(0, 0.3, 0, 0.42, 0.6, clay, fernPot);
  for (let i = 0; i < 7; i += 1) {
    const frond = mesh(new THREE.SphereGeometry(0.2, 8, 6), fern, Math.sin(i * 0.9) * 0.28, 0.95 + (i % 3) * 0.14, Math.cos(i * 0.9) * 0.28, fernPot);
    frond.scale.set(0.5, 2.2, 1.4);
    frond.rotation.z = Math.sin(i * 0.9) * 0.6;
    frond.rotation.x = -Math.cos(i * 0.9) * 0.6;
  }
  const fernSign = sign(['THE FERN', 'GROWING SLOWLY'], -5.25, 2.7, 0.4, 2.8);
  fernSign.rotation.y = Math.PI / 2;

  const lantern = new THREE.Group();
  lantern.position.set(-4.7, 0, -12.4);
  group.add(lantern);
  box(0.45, 3.0, 0, 0.9, 0.06, 0.06, brass, lantern);
  const lamp = new THREE.Group();
  lantern.add(lamp);
  box(0.85, 2.7, 0, 0.04, 0.5, 0.04, brass, lamp);
  box(0.85, 2.4, 0, 0.42, 0.08, 0.42, brass, lamp);
  box(0.85, 2.12, 0, 0.34, 0.48, 0.34, glow, lamp);
  box(0.85, 1.86, 0, 0.42, 0.06, 0.42, brass, lamp);
  const lanternSign = sign(['A SMALL LANTERN', 'LIT LOW'], -5.25, 2.6, -11.2, 2.6);
  lanternSign.rotation.y = Math.PI / 2;

  // Patience, a pigeon on the right railing, who has been waiting so long it has become a hobby.
  const bird = new THREE.Group();
  bird.position.set(5.2, 1.1, -1.5);
  group.add(bird);
  const body = ball(0, 0.22, 0, 0.26, pigeon, bird);
  body.scale.set(0.85, 0.8, 1.2);
  const wing = ball(0.02, 0.24, 0.02, 0.2, pigeonWing, bird);
  wing.scale.set(0.9, 0.55, 1.1);
  const neck = ball(0, 0.42, -0.2, 0.13, pigeonNeck, bird);
  const head = ball(0, 0.55, -0.24, 0.14, pigeon, bird);
  const beak = mesh(new THREE.ConeGeometry(0.04, 0.12, 6), brass, 0, 0.53, -0.4, bird);
  beak.rotation.x = -Math.PI / 2;
  for (const x of [-0.07, 0.07]) box(x, 0.02, 0, 0.03, 0.08, 0.03, clay, bird);
  const birdSign = sign(['PATIENCE', 'A PIGEON, WAITING'], 4.2, 2.6, -1.5, 2.8);
  birdSign.rotation.y = -Math.PI / 2;

  // The side door toward the house door, at the far end: honest and closed. Knocking can wait.
  const sideDoor = new THREE.Group();
  sideDoor.position.set(-5.25, 0, -10.4);
  group.add(sideDoor);
  for (const z of [-1.15, 1.15]) box(0.02, 1.6, z, 0.12, 3.2, 0.18, trim, sideDoor);
  box(0.02, 3.3, 0, 0.12, 0.18, 2.5, trim, sideDoor);
  box(0.06, 1.55, 0, 0.1, 3.1, 2.1, doorWood, sideDoor);
  ball(0.14, 1.5, 0.75, 0.07, brass, sideDoor);
  const doorSign = sign(['THE SIDE DOOR', 'NO ONE IS LATE'], -5.15, 4.0, -10.4, 2.8);
  doorSign.rotation.y = Math.PI / 2;

  // Small sprites drift along the porch, slow, like dust in low light.
  const sprites = [];
  for (let i = 0; i < 12; i += 1) {
    const z = 9 - i * 1.8;
    const y = 1.3 + (i % 3) * 0.6;
    sprites.push({ mesh: ball(Math.sin(i * 2.1) * 3.6, y, z, 0.045, i % 4 === 0 ? orange : light), y, phase: i });
  }

  return {
    group,
    hotspots: {
      'porch-bench': [bench, benchSign],
      'porch-coat-stand': [stand, standSign],
      'porch-fern': [fernPot, fernSign],
      'porch-lantern': [lantern, lanternSign],
      'porch-pigeon': [bird, birdSign],
      'porch-side-door': [sideDoor, doorSign],
      'waiting-porch-return': [back]
    },
    actions: {
      'porch-bench': { type: 'story', id: 'porch-bench' },
      'porch-coat-stand': { type: 'story', id: 'porch-coat-stand' },
      'porch-fern': { type: 'story', id: 'porch-fern' },
      'porch-lantern': { type: 'story', id: 'porch-lantern' },
      'porch-pigeon': { type: 'story', id: 'porch-pigeon' },
      'porch-side-door': { type: 'story', id: 'porch-side-door' },
      'waiting-porch-return': { type: 'travel', destination: 'verandah' }
    },
    update(t) {
      // The pigeon blinks by bobbing a hair, the lantern sways, the fern stirs, and the sprites drift.
      head.position.y = 0.55 + Math.sin(t * 0.9) * 0.015;
      lamp.rotation.z = Math.sin(t * 0.6) * 0.025;
      fernPot.rotation.y = Math.sin(t * 0.25) * 0.03;
      sprites.forEach(s => { s.mesh.position.y = s.y + Math.sin(t * 0.45 + s.phase) * 0.14; });
    }
  };
}
