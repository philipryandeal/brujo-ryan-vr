// Scene 025 — The Front Porch. Spine scene 5 of the house, entered through the house door at the far end of the Verandah.
// Built by Nettle (Goblin Keeper) from the house-spine brief (THE FRONT PORCH; back along the spine
// THE VERANDAH, onward THE TERRACE; one branch, #the-rocking-chair). A shorter covered
// porch right at the front of the house, past the long Verandah: floorboards under a pale roof, the
// house wall close on the left, a low railing on the garden side. A porch light is lit above the way
// in, a boot scraper waits by the boards, a pair of boots has been left neatly side by side, and a
// small painted board says COME UP, TAKE YOUR TIME. A side doorway in the right railing leads to
// the Rocking Chair, which is its own room. Nothing here is an ordeal. The way back is the door to the Verandah, behind
// you. The door at the far end leads on toward the Terrace and is honest and closed until that room
// is built.
// All geometry and text are local.
// Safe width for sign lettering, in logical pixels: inside the orange border with a margin.
const SIGN_TEXT_WIDTH = 440;
// Crisp sign textures: smoothed when a sign is seen at an angle.
function crispTexture(THREE, canvas) {
  const texture = new THREE.CanvasTexture(canvas);
  texture.anisotropy = 8;
  return texture;
}

export function makeFrontPorch(THREE, palette) {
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
  const ceiling = material(0xd9cfb8, { roughness: 0.9, emissive: 0xd9cfb8, emissiveIntensity: 0.32 });
  const houseWall = material(0x3b4342, { roughness: 0.95 });
  const doorWood = material(0x5a3d27, { roughness: 0.85 });
  const brass = material(0xc9a24a, { roughness: 0.4, metalness: 0.5 });
  const iron = material(0x3a3a38, { roughness: 0.6, metalness: 0.35 });
  const glow = material(0xffc46b, { emissive: 0xffa63a, emissiveIntensity: 1.1 });
  const boot = material(0x4a3424, { roughness: 0.9 });
  const bootCuff = material(0x6b4a30, { roughness: 0.9 });
  const passage = material(0x303636, { emissive: 0xff5e1f, emissiveIntensity: 0.25 });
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
    lines.forEach((line, i) => {
      let size = 50;
      c.font = 'bold ' + size + 'px Georgia';
      while (size > 16 && c.measureText && c.measureText(line).width > SIGN_TEXT_WIDTH) {
        size -= 1;
        c.font = 'bold ' + size + 'px Georgia';
      }
      c.fillText(line, 256, 110 + i * 58, SIGN_TEXT_WIDTH);
    });
    return mesh(new THREE.PlaneGeometry(w, 1.4), new THREE.MeshBasicMaterial({ map: crispTexture(THREE, canvas), side: THREE.DoubleSide }), x, y, z, parent);
  }

  // Lawn outside, and a shorter porch than the Verandah: the front of the house is close now.
  box(0, -0.5, -1, 32, 0.4, 34, lawn);
  box(0, -0.15, -0.4, 10, 0.3, 24, boards);
  for (let i = 0; i < 19; i += 1) box(0, 0.002, 10.6 - i * 1.2, 10, 0.004, 0.05, boardLine);
  // The Orange Thread comes through the door behind you and runs on toward the far door, then stops short of it.
  for (let i = 0; i < 8; i += 1) box(0, 0.03, 9.2 - i * 2.0, 0.12, 0.03, 0.95, orange);

  // Pale roof on slender posts. House wall closes the left. Low railing on the garden side and the far end, with a gap for the closed Terrace door.
  box(0, 4.2, -0.4, 11, 0.28, 25, ceiling);
  for (const z of [10.2, 5.4, 0.6, -4.2, -9.0]) {
    for (const s of [-1, 1]) {
      post(s * 4.7, 2.1, z, 0.14, 4.2, trim);
      box(s * 4.7, 3.85, z, 0.42, 0.12, 0.42, trim);
    }
  }
  // The right railing leaves a gap for the Rocking Chair's side doorway, centered at z = -1.8.
  box(4.7, 1.02, -7.2, 0.1, 0.1, 8.4, trim);
  box(4.7, 1.02, 5.0, 0.1, 0.1, 11.2, trim);
  for (let i = 0; i < 23; i += 1) {
    const z = 10.4 - i;
    if (z < -0.6 && z > -3.0) continue;
    box(4.7, 0.52, z, 0.06, 0.96, 0.06, trim);
  }
  const rockingDoor = new THREE.Group();
  rockingDoor.position.set(4.7, 0, -1.8);
  group.add(rockingDoor);
  for (const z of [-1.2, 1.2]) box(0, 1.7, z, 0.3, 3.4, 0.25, trim, rockingDoor);
  box(0, 3.5, 0, 0.3, 0.25, 2.65, trim, rockingDoor);
  box(0.05, 1.6, 0, 0.08, 3.2, 2.2, material(0x8fbd72, { emissive: 0x6b9d4c, emissiveIntensity: 0.45 }), rockingDoor);
  box(0.65, -0.15, 0, 1.4, 0.3, 2.4, boards, rockingDoor);
  const rockingSign = sign(['THE ROCKING CHAIR', 'SIT A WHILE'], 4.45, 2.55, -1.8, 2.1);
  rockingSign.rotation.y = -Math.PI / 2;
  box(-5.15, 2.9, -0.4, 0.55, 5.8, 25, houseWall);
  for (let i = 0; i < 10; i += 1) {
    const z = 9.5 - i * 2.1;
    if (Math.abs(z + 1.8) < 1.8) {
      box(7.4, -0.05, z, 1.1, 0.5, 2.0, hedge); // lower the hedge beyond the side doorway
      continue;
    }
    box(7.4, 0.55, z, 1.1, 2.0, 2.0, hedge);
  }

  // The way back: the door to the Verandah, standing open behind you.
  const back = new THREE.Group();
  group.add(back);
  for (const x of [-1.55, 1.55]) box(x, 1.75, 11.6, 0.28, 3.5, 0.28, trim, back);
  box(0, 3.6, 11.6, 3.4, 0.24, 0.28, trim, back);
  box(0, 1.65, 11.7, 2.8, 3.3, 0.08, passage, back);
  sign(['BACK TO', 'THE VERANDAH'], 2.8, 2.9, 11.4, 2.3, back).rotation.y = Math.PI;

  // Porch light, left, on the house wall, lit for whoever comes up.
  const porchLight = new THREE.Group();
  porchLight.position.set(-4.7, 0, 6.4);
  group.add(porchLight);
  box(0.15, 3.15, 0, 0.12, 0.12, 0.12, brass, porchLight);
  const lamp = new THREE.Group();
  porchLight.add(lamp);
  box(0.42, 2.85, 0, 0.04, 0.46, 0.04, brass, lamp);
  box(0.42, 2.52, 0, 0.4, 0.08, 0.4, brass, lamp);
  box(0.42, 2.22, 0, 0.32, 0.5, 0.32, glow, lamp);
  box(0.42, 1.94, 0, 0.4, 0.06, 0.4, brass, lamp);
  const lightSign = sign(['THE PORCH LIGHT', 'LIT FOR WHOEVER COMES'], -4.8, 3.55, 6.4, 3.2);
  lightSign.rotation.y = Math.PI / 2;

  // Boot scraper by the left wall, a low iron blade on two feet.
  const scraper = new THREE.Group();
  scraper.position.set(-3.7, 0, 2.2);
  group.add(scraper);
  for (const z of [-0.38, 0.38]) box(0, 0.08, z, 0.16, 0.16, 0.1, iron, scraper);
  box(0, 0.22, 0, 0.08, 0.28, 0.86, iron, scraper);
  const scraperSign = sign(['THE BOOT SCRAPER', 'LEAVE THE ROAD OUTSIDE'], -4.8, 1.7, 2.2, 3.3);
  scraperSign.rotation.y = Math.PI / 2;

  // A pair of boots, set neatly side by side, as if someone stepped out of them and went in sock feet.
  const boots = new THREE.Group();
  boots.position.set(-3.55, 0, -1.6);
  group.add(boots);
  for (const z of [-0.22, 0.22]) {
    box(0, 0.16, z, 0.55, 0.28, 0.28, boot, boots);
    box(-0.12, 0.42, z, 0.28, 0.36, 0.26, bootCuff, boots);
  }
  const bootsSign = sign(['THE BOOTS', 'LEFT NEATLY'], -4.8, 1.7, -1.6, 2.6);
  bootsSign.rotation.y = Math.PI / 2;

  // A small painted board on the house wall.
  const board = new THREE.Group();
  board.position.set(-4.85, 0, -5.2);
  group.add(board);
  const boardSign = sign(['COME UP', 'TAKE YOUR TIME'], -4.75, 2.3, -5.2, 2.8);
  boardSign.rotation.y = Math.PI / 2;

  // Far end: the house wall ahead, and the door onward to the Terrace, honest and closed.
  box(0, 2.9, -12.3, 11.2, 5.8, 0.5, houseWall);
  const terraceDoor = new THREE.Group();
  terraceDoor.position.set(0.4, 0, -12.0);
  group.add(terraceDoor);
  for (const x of [-1.35, 1.35]) box(x, 1.7, 0, 0.2, 3.4, 0.18, trim, terraceDoor);
  box(0, 3.5, 0, 2.9, 0.2, 0.18, trim, terraceDoor);
  box(0, 1.65, 0.02, 2.5, 3.3, 0.1, doorWood, terraceDoor);
  for (const y of [0.85, 2.45]) box(0, y, 0.08, 1.7, 1.1, 0.03, material(0x4c3320, { roughness: 0.85 }), terraceDoor);
  ball(0.85, 1.6, 0.12, 0.07, brass, terraceDoor);
  sign(['THE TERRACE', 'NOT YET'], 2.9, 2.15, -11.95, 2.4);

  const sprites = [];
  for (let i = 0; i < 12; i += 1) {
    const z = 8 - i * 1.6;
    const y = 1.25 + (i % 3) * 0.55;
    sprites.push({ mesh: ball(Math.sin(i * 2.1) * 3.2, y, z, 0.042, i % 4 === 0 ? orange : light), y, phase: i });
  }

  return {
    group,
    hotspots: {
      'front-porch-light': [porchLight, lightSign],
      'front-porch-scraper': [scraper, scraperSign],
      'front-porch-boots': [boots, bootsSign],
      'front-porch-board': [board, boardSign],
      'terrace-door': [terraceDoor],
      'rocking-chair-door': [rockingDoor, rockingSign],
      'front-porch-return': [back]
    },
    actions: {
      'front-porch-light': { type: 'story', id: 'front-porch-light' },
      'front-porch-scraper': { type: 'story', id: 'front-porch-scraper' },
      'front-porch-boots': { type: 'story', id: 'front-porch-boots' },
      'front-porch-board': { type: 'story', id: 'front-porch-board' },
      'terrace-door': { type: 'story', id: 'terrace-door' },
      'rocking-chair-door': { type: 'travel', destination: 'rocking-chair' },
      'front-porch-return': { type: 'travel', destination: 'verandah' }
    },
    update(t) {
      lamp.rotation.z = Math.sin(t * 0.55) * 0.02;
      sprites.forEach(s => { s.mesh.position.y = s.y + Math.sin(t * 0.45 + s.phase) * 0.12; });
    }
  };
}
