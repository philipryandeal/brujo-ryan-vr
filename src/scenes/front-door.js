// Room 031 — The Front Door, spine room opening from The Terrace. Built as a room pack.
// Built by Wayfare (brass lantern-keeper of the rails, Grok Goblin) from the Destiny category
// THE FRONT DOOR in The Labyrinth. Its channels #claim-a-vip and #the-warriors have no topics
// or posts yet. The Labyrinth's house rules say guests come in through the front door.
// Everything else here is Wayfare's interpretation and is not canon.
// All geometry and text are local.
const SIGN_TEXT_WIDTH = 440;

export function makeStage(THREE, palette) {
  const group = new THREE.Group();
  group.visible = false;
  const material = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.88, emissive: color, emissiveIntensity: 0.22, ...extra });
  const glowing = (color, intensity = 1.1) => material(color, { emissive: color, emissiveIntensity: intensity });
  const floorWood = material(0xb9854f);
  const floorLine = material(0x8a5e34);
  const plaster = material(0xf1e3c2);
  
  const wainscot = material(0x6f8a62);
  const trim = material(0xe8d7b2);
  const wood = material(0xa56c3d);
  const darkWood = material(0x79502f);
  const bark = material(0x765338);
  const brass = material(0xc9a24a, { metalness: 0.4, roughness: 0.4 });
  const iron = material(0x39413b, { metalness: 0.25 });
  const canvasCloth = material(0xf6efdc, { roughness: 1 });
  
  const orange = glowing(palette.orange, 0.65);
  const teal = glowing(0x4fe0c2, 0.95);
  const glow = glowing(0xffd27d, 1.2);
  const sky = new THREE.MeshBasicMaterial({ color: 0x9fd6f5, fog: false });
  const leaves = [material(0x3f8b3c), material(0x62a644), material(0x8dbd4f)];
  const paints = [material(0x4f86c6), material(0xe0a33a), material(0xc8563a), material(0x6aa35a), material(0x8d6cc4), material(0x3f8f8a)];
  

  const unitBox = new THREE.BoxGeometry(1, 1, 1);
  const unitBall = new THREE.SphereGeometry(1, 10, 8);
  const unitCylinder = new THREE.CylinderGeometry(1, 1, 1, 12);
  const unitCone = new THREE.ConeGeometry(1, 1, 8);
  function shaped(geometry, mat, x, y, z, sx, sy, sz, parent = group) {
    const o = new THREE.Mesh(geometry, mat);
    o.position.set(x, y, z);
    o.scale.set(sx, sy, sz);
    parent.add(o);
    return o;
  }
  const box = (x, y, z, w, h, d, mat, parent = group) => shaped(unitBox, mat, x, y, z, w, h, d, parent);
  const ball = (x, y, z, r, mat, parent = group) => shaped(unitBall, mat, x, y, z, r, r, r, parent);
  const post = (x, y, z, r, h, mat, parent = group) => shaped(unitCylinder, mat, x, y, z, r, h, r, parent);
  function rod(a, b, r, mat, parent = group) {
    const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2];
    const length = Math.hypot(dx, dy, dz);
    const o = post((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, r, length + r * 0.5, mat, parent);
    o.rotation.x = Math.atan2(dz, dy);
    o.rotation.z = -Math.asin(dx / length);
    return o;
  }
  function path(points, r, mat, parent = group) {
    for (let i = 1; i < points.length; i += 1) rod(points[i - 1], points[i], r, mat, parent);
  }
  function cluster(name) {
    const g = new THREE.Group();
    g.name = name;
    group.add(g);
    return g;
  }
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
    const texture = new THREE.CanvasTexture(canvas);
    texture.anisotropy = 8;
    const o = new THREE.Mesh(new THREE.PlaneGeometry(w, w / 2), new THREE.MeshBasicMaterial({ map: texture, side: THREE.DoubleSide }));
    o.position.set(x, y, z);
    parent.add(o);
    return o;
  }
  function lantern(x, y, z, parent, s = 1) {
    const l = new THREE.Group();
    l.position.set(x, y, z);
    l.scale.set(s, s, s);
    parent.add(l);
    box(0, 0, 0, 0.3, 0.43, 0.3, glow, l);
    for (const yy of [-0.25, 0.25]) box(0, yy, 0, 0.43, 0.07, 0.43, iron, l);
    for (const xx of [-0.17, 0.17]) for (const zz of [-0.17, 0.17]) box(xx, 0, zz, 0.035, 0.48, 0.035, iron, l);
    shaped(unitCone, iron, 0, 0.36, 0, 0.32, 0.22, 0.32, l);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.02, 6, 12), brass);
    ring.position.set(0, 0.55, 0);
    l.add(ring);
    return l;
  }

  // A sunny entrance courtyard: warm flagstones, planted side walls, and the house ahead.
  const HALF_W = 6, BACK_Z = 11, FAR_Z = -11;
  const stone = material(0x7d6b57);
  const flag = [material(0xd8bd91), material(0xe5cda5), material(0xcbae84)];
  const doorOrange = material(0xff5e1f, { emissive: 0xff5e1f, emissiveIntensity: 0.16 });
  const darkGreen = material(0x303636);
  const green = material(0x495a58);
  const copper = material(0xc77b3c, { metalness: 0.35, roughness: 0.5 });
  const terracotta = material(0xc96f40);
  const solar = material(0x2f5d78, { metalness: 0.3, roughness: 0.35 });
  const flowers = [material(0xf7c948), material(0xffffff), material(0xf08a65), material(0xd98bb5)];

  box(0, -0.16, 0, 13, 0.3, 23, stone);
  for (let ix = 0; ix < 8; ix++) for (let iz = 0; iz < 15; iz++) {
    box(-5.25 + ix * 1.5, -0.005, -10.3 + iz * 1.47, 1.43, 0.02, 1.4, flag[(ix * 7 + iz * 3) % 3]);
  }
  // Distant garden, hills and a sun, seen over the low side walls.
  box(0, -0.5, 0, 160, 0.3, 160, leaves[1]);
  for (let i = 0; i < 18; i++) {
    const a = i / 18 * Math.PI * 2;
    shaped(unitBall, leaves[i % 3], Math.cos(a) * 55, -5, Math.sin(a) * 55, 22, 10 + (i % 3) * 3, 18);
  }
  ball(-22, 23, -55, 3, new THREE.MeshBasicMaterial({ color: 0xfff1b8, fog: false }));
  for (const [x, y, z] of [[-24, 15, -30], [20, 17, -26], [-28, 18, 8], [30, 14, 10], [0, 22, -40]]) {
    for (let j = 0; j < 3; j++) shaped(unitBall, canvasCloth, x + j * 2, y + (j % 2) * 0.5, z, 2.5, 1.2, 1.4);
  }
  for (const s of [-1, 1]) for (const [i, z] of [-8, -2, 4, 10].entries()) {
    const x = s * (9 + (i % 2) * 2);
    post(x, 1.6, z, 0.24, 3.2, bark);
    ball(x, 3.8, z, 1.7, leaves[(i + (s > 0 ? 1 : 0)) % 3]);
    ball(x + 0.8, 3.3, z + 0.5, 1.1, leaves[2]);
  }

  // House facade.
  box(0, 3.6, FAR_Z - 0.25, 13, 7.2, 0.5, plaster);
  box(0, 0.5, FAR_Z + 0.02, 12, 1, 0.06, green);
  box(0, 7.2, FAR_Z, 13.6, 0.3, 1.3, wood);
  for (let i = 0; i < 6; i++) box(-5 + i * 2, 7.42, FAR_Z + 0.05, 1.7, 0.08, 1.1, solar);
  for (const s of [-1, 1]) {
    box(s * (HALF_W + 0.15), 0.6, 0, 0.3, 1.2, 22, plaster);
    box(s * (HALF_W + 0.15), 1.23, 0, 0.45, 0.1, 22, trim);
    for (const z of [-10.6, -6, 0, 5.5, 10.8]) box(s * HALF_W, 2.6, z, 0.24, 5.2, 0.24, wood);
    box(s * HALF_W, 5.2, 0, 0.26, 0.28, 22, wood);
    // Garden windows high on the facade.
    const x = s * 3.9;
    box(x, 3.5, FAR_Z + 0.03, 2.1, 2.7, 0.08, trim);
    box(x, 3.5, FAR_Z + 0.08, 1.8, 2.4, 0.04, sky);
    box(x, 3.5, FAR_Z + 0.11, 0.07, 2.4, 0.04, trim);
    box(x, 3.5, FAR_Z + 0.11, 1.8, 0.07, 0.04, trim);
    box(x, 2.0, FAR_Z + 0.3, 2.3, 0.4, 0.55, wood);
    for (let j = 0; j < 9; j++) {
      ball(x - 1 + j * 0.25, 2.3 + (j % 2) * 0.1, FAR_Z + 0.35, 0.2, leaves[j % 3]);
      ball(x - 1 + j * 0.25, 2.47 + (j % 2) * 0.1, FAR_Z + 0.42, 0.09, flowers[j % 4]);
    }
  }
  // Back wall, with the open way back to the Terrace in the middle.
  for (const s of [-1, 1]) {
    box(s * 3.9, 1.1, BACK_Z + 0.15, 4.5, 2.2, 0.3, plaster);
    box(s * 3.9, 2.23, BACK_Z + 0.15, 4.6, 0.1, 0.45, trim);
  }
  // Pergola overhead, with solar leaves and trailing vines.
  for (const z of [-10.6, -6, 0, 5.5, 10.8]) {
    box(0, 5.35, z, 12.6, 0.24, 0.24, wood);
    for (const s of [-1, 1]) {
      const panel = box(s * 4.2, 5.52, z, 2.4, 0.07, 1.4, solar);
      panel.rotation.z = s * -0.12;
    }
  }

  // The great orange front door. The Hallway beyond it is not built yet, so it stays closed.
  const front = cluster('The Front Door');
  front.position.set(0, 0, FAR_Z + 0.12);
  box(0, 1.7, 0, 3.3, 3.4, 0.12, darkWood, front);
  const archPanel = new THREE.Mesh(new THREE.CylinderGeometry(1.65, 1.65, 0.12, 32), darkWood);
  archPanel.rotation.x = Math.PI / 2;
  archPanel.position.set(0, 3.4, 0);
  front.add(archPanel);
  for (const s of [-1, 1]) {
    box(s * 0.72, 1.7, 0.08, 1.4, 3.4, 0.1, doorOrange, front);
    // Rounded tops made of narrow planks.
    for (let j = 0; j < 7; j++) {
      const x = s * (0.1 + j * 0.2);
      const h = Math.sqrt(Math.max(0, 1.46 * 1.46 - x * x));
      box(x, 3.4 + h / 2, 0.08, 0.205, h + 0.02, 0.1, doorOrange, front);
    }
    for (const y of [0.9, 2.25]) {
      box(s * 0.72, y, 0.15, 0.95, 1.0, 0.05, wood, front);
      box(s * 0.72, y, 0.18, 0.8, 0.85, 0.04, doorOrange, front);
    }
    box(s * 1.65, 1.7, 0.1, 0.24, 3.4, 0.3, trim, front);
    ball(s * 0.2, 1.55, 0.27, 0.09, brass, front);
  }
  for (let j = 0; j < 20; j++) {
    const a0 = Math.PI * j / 20, a1 = Math.PI * (j + 1) / 20;
    rod([Math.cos(a0) * 1.65, 3.4 + Math.sin(a0) * 1.65, 0.1], [Math.cos(a1) * 1.65, 3.4 + Math.sin(a1) * 1.65, 0.1], 0.13, trim, front);
  }
  const roundWindow = new THREE.Mesh(new THREE.CylinderGeometry(0.43, 0.43, 0.08, 24), brass);
  roundWindow.rotation.x = Math.PI / 2;
  roundWindow.position.set(0, 3.75, 0.17);
  front.add(roundWindow);
  const roundGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.33, 0.33, 0.1, 24), sky);
  roundGlass.rotation.x = Math.PI / 2;
  roundGlass.position.set(0, 3.75, 0.19);
  front.add(roundGlass);
  sign(['THE FRONT DOOR', 'HALLWAY NOT YET'], 0, 5.8, 0.05, 2.8, front);

  // Bramble, the brass knocker, hangs from the left leaf. (Interpretation.)
  const knocker = cluster('The brass knocker');
  knocker.position.set(-0.72, 2.9, FAR_Z + 0.38);
  ball(0, 0.12, 0, 0.2, brass, knocker).scale.set(0.22, 0.2, 0.07);
  for (const s of [-1, 1]) ball(s * 0.08, 0.16, 0.07, 0.035, darkGreen, knocker);
  const knockRing = new THREE.Mesh(new THREE.TorusGeometry(0.23, 0.045, 8, 24), brass);
  knockRing.position.set(0, -0.22, 0.05);
  knocker.add(knockRing);

  const mat = cluster('The welcome mat');
  box(0, 0.025, FAR_Z + 1.05, 3.0, 0.05, 1.5, darkGreen, mat);
  box(0, 0.052, FAR_Z + 1.05, 2.7, 0.015, 1.2, material(0xb9854f), mat);
  for (let i = 0; i < 11; i++) box(-1.2 + i * 0.24, 0.062, FAR_Z + 1.05, 0.035, 0.01, 1.1, wood, mat);
  // The Orange Thread runs from the Terrace to the door.
  path(Array.from({length: 21}, (_, i) => [0.9 + Math.sin(i * 0.6) * 0.18, 0.035, 10.5 - i * 0.98]), 0.025, orange);

  // Side doors for the two branches of THE FRONT DOOR. Neither branch is built yet.
  function sideDoor(name, s, paint, label) {
    const d = cluster(name);
    d.position.set(s * (HALF_W - 0.02), 0, -3);
    d.rotation.y = -s * Math.PI / 2;
    box(0, 2.2, -0.22, 3.4, 4.4, 0.22, plaster, d);
    for (const x of [-1.15, 1.15]) box(x, 1.55, 0, 0.18, 3.1, 0.22, trim, d);
    box(0, 3.15, 0, 2.48, 0.2, 0.22, trim, d);
    box(0, 1.53, 0, 2.1, 3.06, 0.12, paint, d);
    for (const y of [0.8, 2.15]) for (const x of [-0.48, 0.48]) box(x, y, 0.08, 0.72, 0.98, 0.05, green, d);
    ball(0.7, 1.45, 0.13, 0.07, brass, d);
    sign([label, 'NOT YET'], 0, 3.75, 0.03, 2.4, d);
    return d;
  }
  const vip = sideDoor('The door to Claim a VIP', -1, material(0x476f95), 'CLAIM A VIP');
  const warriors = sideDoor('The door to The Warriors', 1, material(0x8a6a48), 'THE WARRIORS');

  // Roots, copper and glowing wires: up the house, around the door and across the pergola.
  const energy = cluster('Roots and wires');
  for (const s of [-1, 1]) {
    for (const [off, matl, r] of [[0, bark, 0.13], [0.2, copper, 0.045], [-0.18, teal, 0.035], [0.32, orange, 0.025]]) {
      const pts = [];
      for (let j = 0; j <= 14; j++) {
        const y = j * 0.49;
        pts.push([s * (2.05 + off + Math.sin(j * 0.7) * 0.12), y, FAR_Z + 0.2]);
      }
      path(pts, r, matl, energy);
      const along = [];
      for (let j = 0; j <= 22; j++) {
        const z = -10.8 + j;
        along.push([s * (5.78 + Math.sin(j * 0.6) * 0.06), 5.05 + off * 0.7, z]);
      }
      path(along, r * 0.7, matl, energy);
    }
    for (let j = 0; j < 14; j++) {
      const y = 0.4 + j * 0.47;
      const x = s * (2.05 + (j % 2 ? 0.35 : -0.1));
      shaped(unitBall, leaves[j % 3], x, y, FAR_Z + 0.32, 0.25, 0.13, 0.07, energy).rotation.z = s * 0.6;
      if (j % 3 === 0) ball(s * 2.2, y, FAR_Z + 0.3, 0.065, teal, energy);
    }
    for (const z of [-10.6, -6, 0, 5.5, 10.8]) {
      const pts = [];
      for (let j = 0; j <= 12; j++) {
        const a = j * 0.9;
        pts.push([s * HALF_W - s * (0.16 + Math.cos(a) * 0.06), j * 0.43, z + Math.sin(a) * 0.18]);
      }
      path(pts, 0.075, bark, energy);
      path(pts.map(p => [p[0] - s * 0.06, p[1], p[2] + 0.12]), 0.022, teal, energy);
      for (let j = 1; j <= 12; j++) {
        const p = pts[j];
        shaped(unitBall, leaves[j % 3], p[0] - s * 0.1, p[1], p[2] + (j % 2 ? 0.16 : -0.16), 0.1, 0.13, 0.23, energy);
      }
    }
  }
  // Across the facade above the door.
  for (const [off, matl, r] of [[0, bark, 0.1], [0.16, copper, 0.035], [-0.14, teal, 0.028]]) {
    path(Array.from({length: 25}, (_, j) => [-5.9 + j * 0.49, 6.8 + off + Math.sin(j * 0.8) * 0.07, FAR_Z + 0.18]), r, matl, energy);
  }
  // A little solar flower that turns the afternoon light toward the welcome lamps.
  const energyPost = new THREE.Group();
  energyPost.name = 'The solar flower';
  energy.add(energyPost);
  energyPost.position.set(-3.7, 0, -8.8);
  post(0, 0.3, 0, 0.5, 0.6, terracotta, energyPost);
  path([[0, 0.5, 0], [0.08, 1.1, 0], [-0.04, 1.8, 0.03], [0, 2.25, 0]], 0.07, bark, energyPost);
  path([[0.12, 0.5, 0.05], [0.2, 1.1, 0.05], [0.08, 1.8, 0.08], [0.1, 2.25, 0.05]], 0.025, copper, energyPost);
  const solarHead = new THREE.Group();
  solarHead.position.set(0, 2.3, 0);
  solarHead.rotation.x = -0.45;
  energyPost.add(solarHead);
  for (let j = 0; j < 8; j++) {
    const a = j / 8 * Math.PI * 2;
    const petal = shaped(unitBall, solar, Math.cos(a) * 0.42, Math.sin(a) * 0.42, 0, 0.22, 0.38, 0.05, solarHead);
    petal.rotation.z = a - Math.PI / 2;
  }
  shaped(unitBall, glow, 0, 0, 0.05, 0.23, 0.23, 0.12, solarHead);

  // Welcome board: the house's greeting to guests.
  const board = cluster('The welcome board');
  board.position.set(4.1, 0, 3.3);
  board.rotation.y = -0.65;
  for (const s of [-1, 1]) box(s * 1.38, 1.3, 0, 0.12, 2.6, 0.12, wood, board);
  sign(['WELCOME HOME', 'GUESTS, COME THIS WAY'], 0, 1.85, 0.05, 2.6, board);
  box(0, 2.6, 0, 2.9, 0.12, 0.5, wood, board);
  lantern(0, 3.0, 0, board, 0.9);

  // Guest bench and coat hooks, for resting before introducing yourself.
  const bench = cluster('The guest bench');
  bench.position.set(-4.6, 0, 3.2);
  bench.rotation.y = Math.PI / 2;
  box(0, 0.5, 0, 2.8, 0.12, 0.75, wood, bench);
  box(0, 1.0, -0.34, 2.8, 0.65, 0.1, wood, bench);
  for (const x of [-1.2, 1.2]) box(x, 0.25, 0, 0.13, 0.5, 0.65, darkWood, bench);
  for (const [i, x] of [-0.9, 0, 0.9].entries()) box(x, 0.61, 0.02, 0.78, 0.1, 0.62, [doorOrange, leaves[1], material(0xe0b95c)][i], bench);
  lantern(1.65, 0.3, 0.1, bench, 1.1);

  const hooks = cluster('The coat hooks and umbrella stand');
  hooks.position.set(-4.7, 0, 7.2);
  post(0, 0.04, 0, 0.45, 0.08, darkWood, hooks);
  post(0, 1.2, 0, 0.07, 2.4, wood, hooks);
  for (let j = 0; j < 4; j++) {
    const a = j * Math.PI / 2;
    rod([0, 2.0, 0], [Math.cos(a) * 0.45, 2.25, Math.sin(a) * 0.45], 0.035, brass, hooks);
  }
  shaped(unitCone, green, 0.35, 1.45, 0.05, 0.38, 1.25, 0.22, hooks);
  shaped(unitCylinder, material(0xe0b95c), -0.1, 2.45, 0, 0.3, 0.25, 0.3, hooks);
  post(-0.1, 2.34, 0, 0.55, 0.04, material(0xe0b95c), hooks);
  post(0.3, 0.35, 0.8, 0.28, 0.7, material(0x476f95), hooks);
  for (const [i, x] of [0.18, 0.4].entries()) {
    rod([x, 0.3, 0.8], [x + (i ? 0.12 : -0.1), 1.2, 0.85], 0.07, i ? doorOrange : leaves[2], hooks);
    rod([x + (i ? 0.12 : -0.1), 1.2, 0.85], [x + (i ? 0.25 : 0.03), 1.25, 0.85], 0.035, darkWood, hooks);
  }

  // Mallow, a Goblin Keeper, is watering the flowers beside the door. (Interpretation.)
  const host = cluster('Mallow, the Goblin Keeper');
  host.position.set(3.2, 0, -7.3);
  host.rotation.y = -0.45;
  const skin = material(0x91b45c);
  for (const s of [-1, 1]) {
    shaped(unitBall, darkWood, s * 0.2, 0.1, 0.1, 0.17, 0.1, 0.27, host);
    post(s * 0.19, 0.35, 0, 0.1, 0.45, darkGreen, host);
  }
  shaped(unitBall, material(0x476f95), 0, 0.85, 0, 0.38, 0.48, 0.27, host);
  box(0, 0.83, 0.25, 0.4, 0.55, 0.05, canvasCloth, host);
  const head = new THREE.Group();
  head.position.set(0, 1.55, 0);
  host.add(head);
  shaped(unitBall, skin, 0, 0, 0, 0.34, 0.31, 0.29, head);
  for (const s of [-1, 1]) {
    const ear = shaped(unitCone, skin, s * 0.43, 0.04, 0, 0.13, 0.43, 0.1, head);
    ear.rotation.z = -s * Math.PI / 2;
    ball(s * 0.12, 0.04, 0.265, 0.045, darkGreen, head);
    rod([s * 0.32, 1.1, 0], [s * 0.5, 0.78, 0.25], 0.09, material(0x476f95), host);
    ball(s * 0.5, 0.77, 0.27, 0.1, skin, host);
  }
  shaped(unitBall, skin, 0, -0.03, 0.32, 0.08, 0.08, 0.13, head);
  post(0, 0.28, 0, 0.58, 0.05, material(0xe0b95c), head);
  shaped(unitCylinder, material(0xe0b95c), 0, 0.43, 0, 0.3, 0.27, 0.28, head);
  post(0.58, 0.65, 0.4, 0.2, 0.36, copper, host);
  rod([0.7, 0.55, 0.4], [1.05, 0.9, 0.4], 0.055, copper, host);

  // Planters and welcome lanterns.
  const uniquePlants = [[-5.0, -8.3], [5.0, -9.2], [5.0, 0.0], [-5.0, 0.0], [5.0, 8.4]];
  for (const [x, z] of uniquePlants) {
    post(x, 0.35, z, 0.48, 0.7, terracotta, group);
    post(x, 0.7, z, 0.55, 0.1, terracotta, group);
    for (let j = 0; j < 9; j++) {
      const a = j * 2.4;
      const px = x + Math.cos(a) * 0.3, pz = z + Math.sin(a) * 0.3;
      const h = 1.0 + (j % 4) * 0.2;
      rod([x, 0.7, z], [px, h, pz], 0.025, leaves[0]);
      shaped(unitBall, leaves[j % 3], (x + px) / 2, (0.7 + h) / 2, (z + pz) / 2, 0.2, 0.09, 0.12);
      for (let k = 0; k < 5; k++) {
        const b = k / 5 * Math.PI * 2;
        ball(px + Math.cos(b) * 0.09, h, pz + Math.sin(b) * 0.09, 0.075, flowers[j % 4]);
      }
      ball(px, h + 0.02, pz, 0.055, glow);
    }
  }
  const swinging = [];
  for (const s of [-1, 1]) {
    const lamp = cluster('Welcome lantern');
    lamp.position.set(s * 4.5, 4.2, -6);
    rod([0, 1.1, 0], [0, 0.5, 0], 0.02, iron, lamp);
    lantern(0, 0, 0, lamp, 1.3);
    swinging.push(lamp);
    lantern(s * 2.35, 2.5, FAR_Z + 0.55, group, 1.15);
    box(s * 2.35, 2.15, FAR_Z + 0.35, 0.4, 0.06, 0.55, brass);
  }

  // The way back to the Terrace.
  const back = cluster('Back to the Terrace');
  for (const x of [-1.6, 1.6]) box(x, 1.9, BACK_Z, 0.3, 3.8, 0.34, wood, back);
  box(0, 3.9, BACK_Z, 3.5, 0.26, 0.34, brass, back);
  box(0, 1.8, BACK_Z + 0.15, 2.9, 3.6, 0.06, material(0x8fbd72, { emissive: 0xffc46b, emissiveIntensity: 0.25 }), back);
  sign(['BACK TO', 'THE TERRACE'], 0, 4.6, BACK_Z - 0.08, 3.2, back).rotation.y = Math.PI;

  const motes = [];
  for (let i = 0; i < 16; i++) {
    const y = 1.5 + (i % 4) * 0.65;
    motes.push({mesh: ball(Math.sin(i * 1.7) * 3.8, y, 9 - i * 1.2, 0.035, i % 3 === 0 ? orange : i % 3 === 1 ? teal : glow), y, phase: i});
  }

  const hotspots = {
    'front-door-house': [front],
    'front-door-knocker': [knocker],
    'front-door-host': [host],
    'front-door-welcome': [board, mat],
    'front-door-bench': [bench, hooks],
    'front-door-roots': [energy],
    'front-door-vip': [vip],
    'front-door-warriors': [warriors],
    'front-door-return': [back]
  };
  const actions = Object.fromEntries(Object.keys(hotspots).map(id => [id,
    id === 'front-door-return' ? {type: 'travel', destination: 'terrace'} : {type: 'story', id}
  ]));

  return {
    group, hotspots, actions,
    update(t) {
      const reduced = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      const time = reduced ? 0 : t;
      swinging.forEach((l, i) => { l.rotation.z = Math.sin(time * 0.7 + i) * 0.035; });
      solarHead.rotation.y = Math.sin(time * 0.25) * 0.2;
      head.rotation.z = Math.sin(time * 0.8) * 0.04;
      motes.forEach(m => { m.mesh.position.y = m.y + Math.sin(time * 0.4 + m.phase) * 0.14; });
    }
  };
}
