// Room 028 — The Mailbox. A branch of the Driveway (spine room 018).
// Built by Jonathan Bear from #the-mailbox on Destiny and Kore's painting of The Mailbox:
// a high garden in the sun under an old tree, a wooden bee house full of little doors,
// two mossy stone lanterns, lavender, daisies and marigolds, a sun lantern and pots of
// herbs on a low stone wall, and below it a valley of rivers, waterfalls, arched bridges,
// solar-roofed cottages, a hedge maze, a glass garden and wind turbines on the hills.
// Roots and glowing wires wind together under the moss.
// The single way in and out is the little door beside the Driveway mailbox, behind you.
// All geometry and text are local.
const SIGN_TEXT_WIDTH = 440;

export function makeStage(THREE, palette) {
  const group = new THREE.Group();
  group.visible = false;
  const material = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.88, emissive: color, emissiveIntensity: 0.24, ...extra });
  const glowing = (color, intensity = 1.1) => material(color, { emissive: color, emissiveIntensity: intensity });
  const wood = material(0xa56c3d);
  const darkWood = material(0x79502f);
  const logEnd = material(0xd8b27a);
  const bark = material(0x6f4e34);
  const stone = material(0xb8b4a0, { roughness: 0.95 });
  const stoneDark = material(0x8f8c7a, { roughness: 0.95 });
  const lawn = material(0x78ad45);
  const path = material(0xc9b48c, { roughness: 1 });
  const leaves = [material(0x3f8b3c), material(0x62a644), material(0x8dbd4f)];
  const hills = [material(0x72ad59), material(0x579c77), material(0x6f9d91), material(0x86b5b0)];
  const moss = [material(0x5d8f3a), material(0x6fa347), material(0x4c7a33)];
  const terracotta = material(0xc96f40);
  const plaster = material(0xf0dfbb);
  const cream = material(0xf3e5bd);
  const orange = glowing(palette.orange ?? 0xff5e1f, 0.65);
  const teal = glowing(0x4fe0c2, 0.95);
  const glow = glowing(0xffd27d, 1.2);
  const amber = glowing(0xf2a93b, 0.85);
  const honey = glowing(0xf0b43c, 0.45);
  const iron = material(0x39413b, { metalness: 0.25 });
  const brass = material(0xc9a24a, { metalness: 0.35 });
  const solar = material(0x214f83, { metalness: 0.25, roughness: 0.35 });
  const water = material(0x45b8c2, { emissiveIntensity: 0.45, roughness: 0.3 });
  const foam = material(0xe6f7ed);
  const lavender = material(0x8a6cc8);
  const daisy = material(0xfbfaf2);
  const yolk = material(0xf2c53d);
  const marigold = material(0xf08a24, { emissiveIntensity: 0.35 });
  const field = [material(0x9cc25a), material(0xb7cf6a), material(0x88b34e)];
  const glass = material(0xc5eee0, { transparent: true, opacity: 0.48, roughness: 0.2 });
  const cloud = new THREE.MeshBasicMaterial({ color: 0xfffbf0, fog: false });
  const beeBody = material(0xf2c53d, { emissiveIntensity: 0.4 });
  const beeStripe = material(0x2c2a24);
  const wing = material(0xeaf6ff, { transparent: true, opacity: 0.6 });

  const unitBox = new THREE.BoxGeometry(1, 1, 1);
  const unitBall = new THREE.SphereGeometry(1, 10, 8);
  const unitCylinder = new THREE.CylinderGeometry(1, 1, 1, 12);
  const unitHex = new THREE.CylinderGeometry(1, 1, 1, 6);
  const unitCone = new THREE.ConeGeometry(1, 1, 8);
  const unitPyramid = new THREE.ConeGeometry(1, 1, 4);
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
  function line(points, r, mat, parent = group) {
    for (let i = 1; i < points.length; i += 1) rod(points[i - 1], points[i], r, mat, parent);
  }
  // A disc or cell that faces the visitor: a short cylinder turned to look along +z.
  function facing(geometry, mat, x, y, z, r, depth, parent) {
    const o = shaped(geometry, mat, x, y, z, r, depth, r, parent);
    o.rotation.x = Math.PI / 2;
    return o;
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
    lines.forEach((text, i) => {
      let size = 50;
      c.font = 'bold ' + size + 'px Georgia';
      while (size > 16 && c.measureText && c.measureText(text).width > SIGN_TEXT_WIDTH) {
        size -= 1;
        c.font = 'bold ' + size + 'px Georgia';
      }
      c.fillText(text, 256, 110 + i * 58, SIGN_TEXT_WIDTH);
    });
    const texture = new THREE.CanvasTexture(canvas);
    texture.anisotropy = 8;
    const o = new THREE.Mesh(new THREE.PlaneGeometry(w, w / 2), new THREE.MeshBasicMaterial({ map: texture, side: THREE.DoubleSide }));
    o.position.set(x, y, z);
    parent.add(o);
    return o;
  }
  function solarPanel(x, y, z, w, d, parent = group) {
    const p = new THREE.Group();
    p.position.set(x, y, z);
    parent.add(p);
    box(0, 0, 0, w, 0.07, d, cream, p);
    box(0, 0.045, 0, w - 0.08, 0.035, d - 0.08, solar, p);
    for (let i = 1; i < 4; i += 1) box(-w / 2 + i * w / 4, 0.07, 0, 0.025, 0.015, d - 0.08, cream, p);
    return p;
  }

  // The high garden: soft lawn, a path of flat stepping stones, and the ground falling away past the wall.
  box(-3.5, -0.25, 3, 26, 0.5, 21.5, lawn);
  // A green bank rises on the left behind the old tree, with shrubs along its foot.
  shaped(unitBall, hills[0], -15, -1.5, 1, 7, 5, 13);
  for (let i = 0; i < 7; i += 1) ball(-8.2 - (i % 2) * 0.6, 0.5, 9 - i * 2.6, 0.9 + (i % 3) * 0.2, leaves[i % 3]);
  for (let i = 0; i < 12; i += 1) {
    const z = 11 - i * 1.5;
    const s = facing(unitCylinder, path, 0.25 * Math.sin(i * 1.7), 0.02, z, 0.55 + (i % 3) * 0.06, 0.06, group);
    s.rotation.x = 0;
  }
  for (let i = 0; i < 16; i += 1) {
    const m = ball(-5.4 + (i % 4) * 0.35, 0.02, 11 - i * 1.1, 0.24 + (i % 3) * 0.05, moss[i % 3]);
    m.scale.y = 0.06;
  }

  // The old tree on the left, leaning over the garden, its roots spread wide across the moss.
  const tree = cluster('The old tree');
  shaped(new THREE.CylinderGeometry(0.5, 0.85, 1, 10), bark, -4.8, 3.2, -0.8, 1, 6.4, 1, tree);
  rod([-4.8, 5.2, -0.8], [-2.6, 7.6, -1.4], 0.28, bark, tree);
  rod([-4.8, 5.6, -0.8], [-6.4, 7.8, 0.4], 0.24, bark, tree);
  rod([-4.8, 6.0, -0.8], [-4.2, 8.6, -2.8], 0.22, bark, tree);
  for (const [x, y, z, r, k] of [[-4.6, 8.8, -1.2, 2.6, 0], [-2.4, 8.1, -1.8, 2.1, 1], [-6.6, 8.2, 0.6, 2.0, 2], [-3.6, 9.6, 0.8, 1.9, 1], [-5.4, 9.4, -2.9, 2.0, 0], [-1.6, 7.4, 0.2, 1.5, 2]]) {
    ball(x, y, z, r, leaves[k], tree);
  }
  for (let i = 0; i < 6; i += 1) {
    const a = -0.4 + i * 1.05;
    rod([-4.8, 0.35, -0.8], [-4.8 + Math.cos(a) * 1.9, 0.04, -0.8 + Math.sin(a) * 1.9], 0.14, bark, tree);
  }

  // The Mailbox: a wooden bee house on two legs, every shelf full of little doors.
  // Honeycomb, log rounds bored with holes, and bundles of reeds; a small orange flag on its side.
  const beeHouse = new THREE.Group();
  beeHouse.name = 'The bee house';
  beeHouse.position.set(-2.9, 0, -2.6);
  beeHouse.rotation.y = 0.3;
  group.add(beeHouse);
  for (const x of [-0.6, 0.6]) box(x, 0.45, 0, 0.12, 0.9, 0.12, darkWood, beeHouse);
  box(0, 0.95, 0, 1.6, 0.1, 0.7, wood, beeHouse);
  box(0, 1.95, -0.3, 1.6, 2.0, 0.08, darkWood, beeHouse);
  for (const x of [-0.78, 0.78]) box(x, 1.95, 0, 0.08, 2.0, 0.7, wood, beeHouse);
  for (const y of [1.6, 2.25, 2.92]) box(0, y, 0, 1.6, 0.06, 0.7, wood, beeHouse);
  for (const x of [-0.26, 0.26]) box(x, 1.95, 0, 0.05, 2.0, 0.66, wood, beeHouse);
  // Gable roof with moss on the ridge.
  for (const s of [-1, 1]) {
    const pane = box(s * 0.45, 3.28, 0.02, 1.08, 0.08, 0.86, darkWood, beeHouse);
    pane.rotation.z = -s * 0.62;
  }
  for (let i = 0; i < 5; i += 1) {
    const m = ball(-0.5 + i * 0.25, 3.62 - Math.abs(i - 2) * 0.12, 0.05, 0.12, moss[i % 3], beeHouse);
    m.scale.y = 0.55;
  }
  // The little doors. Row by row, left to right.
  function honeycomb(cx, cy) {
    for (let r = 0; r < 3; r += 1) for (let c = 0; c < 3; c += 1) {
      const x = cx - 0.14 + c * 0.14 + (r % 2) * 0.07 - 0.035;
      const y = cy - 0.17 + r * 0.12;
      facing(unitHex, honey, x, y, 0.28, 0.068, 0.06, beeHouse);
    }
  }
  function logs(cx, cy) {
    for (const [dx, dy, r] of [[-0.12, -0.1, 0.13], [0.11, -0.12, 0.12], [0, 0.12, 0.14]]) {
      facing(unitCylinder, logEnd, cx + dx, cy + dy, 0.24, r, 0.1, beeHouse);
      for (let k = 0; k < 3; k += 1) facing(unitCylinder, beeStripe, cx + dx + (k - 1) * r * 0.4, cy + dy + ((k % 2) - 0.5) * r * 0.3, 0.3, 0.018, 0.02, beeHouse);
    }
  }
  function reeds(cx, cy) {
    for (let r = 0; r < 3; r += 1) for (let c = 0; c < 4; c += 1) {
      facing(unitCylinder, c % 2 ? logEnd : wood, cx - 0.17 + c * 0.11, cy - 0.12 + r * 0.11, 0.26, 0.048, 0.06, beeHouse);
    }
  }
  honeycomb(-0.52, 1.92); logs(0, 1.92); reeds(0.52, 1.92);
  reeds(-0.52, 2.58); honeycomb(0, 2.58); logs(0.52, 2.58);
  logs(-0.52, 1.28); reeds(0, 1.28); honeycomb(0.52, 1.28);
  // The flag, like the one on the Driveway mailbox, so the mail knows where to go.
  box(0.84, 2.6, 0.18, 0.04, 0.5, 0.04, iron, beeHouse);
  const flag = box(0.86, 2.75, 0.33, 0.03, 0.2, 0.26, orange, beeHouse);
  const mailSign = sign(['THE MAILBOX', 'LEAVE A NOTE, IF YOU LIKE'], -1.4, 1.35, -1.0, 1.9);
  mailSign.rotation.y = 0.3;
  post(-1.4, 0.45, -1.05, 0.05, 0.9, darkWood);

  // The bees: small, busy, and in no hurry to be thanked.
  const bees = cluster('The bees');
  const beeList = [];
  for (let i = 0; i < 9; i += 1) {
    const b = new THREE.Group();
    bees.add(b);
    ball(0, 0, 0, 0.07, beeBody, b);
    box(0, 0, 0, 0.145, 0.03, 0.06, beeStripe, b);
    for (const s of [-1, 1]) {
      const w = ball(0, 0.06, s * 0.05, 0.06, wing, b);
      w.scale.set(0.06, 0.02, 0.08);
    }
    b.position.set(i < 6 ? -2.9 : -1.4, 1.4 + (i % 5) * 0.45, i < 6 ? -2.2 : -6.4);
    beeList.push({ g: b, r: 0.6 + (i % 4) * 0.35, h: 1.4 + (i % 5) * 0.45, speed: 0.5 + (i % 3) * 0.18, phase: i * 0.9, cx: i < 6 ? -2.9 : -1.4, cz: i < 6 ? -2.2 : -6.4 });
  }

  // Two stone lanterns, mossy on their roofs, holding a small warm light.
  const lanterns = cluster('The stone lanterns');
  function stoneLantern(x, z, s) {
    const l = new THREE.Group();
    l.position.set(x, 0, z);
    l.scale.set(s, s, s);
    lanterns.add(l);
    box(0, 0.12, 0, 0.7, 0.24, 0.7, stoneDark, l);
    post(0, 0.62, 0, 0.14, 0.8, stone, l);
    box(0, 1.08, 0, 0.62, 0.14, 0.62, stone, l);
    box(0, 1.38, 0, 0.3, 0.32, 0.3, glow, l);
    for (const xx of [-0.22, 0.22]) for (const zz of [-0.22, 0.22]) box(xx, 1.38, zz, 0.08, 0.46, 0.08, stone, l);
    const roof = shaped(unitPyramid, stone, 0, 1.82, 0, 0.62, 0.45, 0.62, l);
    roof.rotation.y = Math.PI / 4;
    ball(0, 2.1, 0, 0.09, stone, l);
    for (let k = 0; k < 4; k += 1) {
      const m = ball(-0.2 + k * 0.14, 1.74, 0.12 - (k % 2) * 0.22, 0.12, moss[k % 3], l);
      m.scale.y = 0.4;
    }
  }
  stoneLantern(-4.9, -4.6, 1.15);
  stoneLantern(-1.2, -5.4, 1);

  // Wildflowers: lavender spires, daisies and marigolds, thickest along the left and the wall.
  const flowers = cluster('The wildflowers');
  for (let i = 0; i < 46; i += 1) {
    const left = i < 30;
    const x = left ? -5.6 + ((i * 0.37) % 2.4) : -3 + ((i * 1.31) % 7.5);
    const z = left ? 9 - ((i * 1.73) % 15) : -6.6 + ((i * 0.29) % 0.7);
    if (left && x > -4.2 && z < 1 && z > -6) continue; // leave the tree, bee house and lanterns room
    const kind = i % 3;
    if (kind === 0) {
      for (let k = 0; k < 3; k += 1) {
        const sx = x + (k - 1) * 0.09;
        post(sx, 0.25, z, 0.012, 0.5, leaves[1], flowers);
        shaped(unitCone, lavender, sx, 0.62, z, 0.045, 0.28, 0.045, flowers);
      }
    } else if (kind === 1) {
      post(x, 0.16, z, 0.012, 0.32, leaves[1], flowers);
      const petals = ball(x, 0.34, z, 0.1, daisy, flowers);
      petals.scale.y = 0.25;
      ball(x, 0.37, z, 0.035, yolk, flowers);
    } else {
      post(x, 0.14, z, 0.014, 0.28, leaves[0], flowers);
      ball(x, 0.32, z, 0.09, marigold, flowers);
    }
  }

  // The low stone wall at the edge of the garden, and along the right-hand side.
  const herbWall = cluster('The herb wall');
  box(0, 0.45, -7.5, 12.6, 0.9, 0.6, stone, herbWall);
  box(5.7, 0.45, 2.3, 0.6, 0.9, 19, stone, herbWall);
  for (let i = 0; i < 14; i += 1) box(-6 + i * 0.92, 0.93, -7.5, 0.86, 0.08, 0.64, stoneDark, herbWall);
  for (const [x, k] of [[0.8, 0], [1.9, 1], [4.4, 2]]) {
    shaped(new THREE.CylinderGeometry(0.24, 0.17, 1, 10), terracotta, x, 1.15, -7.5, 1, 0.34, 1, herbWall);
    for (let j = 0; j < 4; j += 1) ball(x - 0.12 + (j % 2) * 0.24, 1.42 + (j > 1 ? 0.12 : 0), -7.5 + (j % 3 - 1) * 0.08, 0.14, leaves[(k + j) % 3], herbWall);
  }
  for (const z of [6, 3, 0, -3]) {
    shaped(new THREE.CylinderGeometry(0.22, 0.16, 1, 10), terracotta, 5.7, 1.1, z, 1, 0.3, 1, herbWall);
    ball(5.7, 1.34, z, 0.17, leaves[Math.abs(z) % 3], herbWall);
  }
  for (let i = 0; i < 10; i += 1) {
    const m = ball(-5.5 + i * 1.2, 0.98, -7.35 + (i % 2) * 0.2, 0.16, moss[i % 3], herbWall);
    m.scale.y = 0.35;
  }

  // The sun lantern on the wall: an iron lantern with a small solar cap, glowing warm.
  const sunLantern = cluster('The sun lantern');
  box(3.15, 1.25, -7.4, 0.3, 0.42, 0.3, glow, sunLantern);
  for (const yy of [1.02, 1.48]) box(3.15, yy, -7.4, 0.4, 0.06, 0.4, iron, sunLantern);
  for (const xx of [-0.16, 0.16]) for (const zz of [-0.16, 0.16]) box(3.15 + xx, 1.25, -7.4 + zz, 0.035, 0.46, 0.035, iron, sunLantern);
  shaped(unitPyramid, iron, 3.15, 1.62, -7.4, 0.3, 0.22, 0.3, sunLantern).rotation.y = Math.PI / 4;
  solarPanel(3.15, 1.76, -7.4, 0.36, 0.3, sunLantern);
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.015, 5, 12, Math.PI), iron);
  handle.position.set(3.15, 1.82, -7.4);
  sunLantern.add(handle);

  // Roots and glowing wires, winding together from the old tree to everything that holds a light.
  const energy = cluster('The roots and wires');
  const pulses = [];
  const routes = [
    [[-4.4, 0.04, -0.3], [-3.6, 0.05, -1.2], [-3.1, 0.05, -2.0], [-2.9, 0.6, -2.45]],
    [[-4.9, 0.04, -1.6], [-5.0, 0.05, -3.0], [-4.9, 0.05, -4.0], [-4.9, 0.3, -4.4]],
    [[-4.2, 0.04, -1.3], [-2.8, 0.05, -3.6], [-1.6, 0.05, -4.9], [-1.2, 0.25, -5.2]],
    [[-1.0, 0.04, -5.8], [0.6, 0.05, -6.9], [2.2, 0.05, -7.05], [3.0, 0.92, -7.25], [3.1, 1.04, -7.35]]
  ];
  routes.forEach((points, i) => {
    line(points.map(([x, y, z]) => [x - 0.08, y, z + 0.06]), 0.06, bark, energy);
    line(points, 0.022, i % 2 ? teal : amber, energy);
    pulses.push({ mesh: ball(points[0][0], points[0][1], points[0][2], 0.05, teal, energy), points, phase: i * 0.7 });
  });
  for (let i = 0; i < 6; i += 1) ball(-4.2 + i * 0.8, 0.06, -6.3 + (i % 2) * 0.3, 0.04, i % 2 ? teal : amber, energy);

  // The valley below the wall: the community beyond the Labyrinth, out in the daylight.
  const valley = cluster('The valley');
  const drop = -5;
  for (let i = 0; i < 12; i += 1) {
    const x = -40 + i * 10;
    shaped(unitBall, hills[2 + i % 2], x, drop - 1, -78 - (i % 3) * 6, 17, 15 + (i % 4) * 3, 12, valley);
  }
  for (let i = 0; i < 9; i += 1) {
    shaped(unitBall, hills[i % 2], -26 + i * 9, drop - 2.5, -48 - (i % 2) * 6, 10, 7 + (i % 3), 10, valley);
  }
  box(0, drop - 0.6, -35, 120, 0.4, 56, lawn, valley);
  // The hillside falling away below the wall, with a few shrubs and stones on the way down.
  const slope = box(-3.5, (-0.5 + drop - 0.6) / 2, -12, 26, 0.4, Math.hypot(8.4, 5.1), lawn, valley);
  slope.rotation.x = -Math.atan2(5.1, 8.4);
  for (let i = 0; i < 9; i += 1) {
    const t = 0.2 + (i % 4) * 0.2;
    ball(-12 + i * 2.6, -0.4 - t * 5.1 + 0.3, -7.8 - t * 8.4, 0.5 + (i % 3) * 0.2, i % 3 ? leaves[i % 3] : stoneDark, valley);
  }
  // Terraced fields stepping up the nearer hills.
  for (let i = 0; i < 5; i += 1) {
    box(-20 + i * 0.4, drop + i * 0.55, -40 - i * 1.6, 12 - i * 1.2, 0.5, 1.6, field[i % 3], valley);
    box(24 - i * 0.4, drop + i * 0.55, -42 - i * 1.6, 11 - i * 1.1, 0.5, 1.6, field[(i + 1) % 3], valley);
  }
  // The river, coming down from the hills in two little falls and winding under the bridges.
  const river = [[-3, -60], [-1, -50], [-4, -42], [-1, -34], [3, -27], [1, -20], [5, -14], [11, -11]];
  for (let i = 1; i < river.length; i += 1) {
    const a = river[i - 1], b = river[i];
    const y = drop - 0.35 + Math.max(0, 5 - i) * 0.5;
    const seg = box((a[0] + b[0]) / 2, y, (a[1] + b[1]) / 2, 2.8, 0.08, Math.hypot(b[0] - a[0], b[1] - a[1]) + 1.0, water, valley);
    seg.rotation.y = Math.atan2(b[0] - a[0], b[1] - a[1]);
  }
  const falls = [];
  for (const [x, z, y] of [[-2.6, -46, drop + 1.6], [-2.2, -38, drop + 0.6]]) {
    box(x, y, z, 3.2, 1.2, 1.4, stoneDark, valley);
    falls.push(box(x, y, z + 0.75, 2.4, 1.3, 0.08, foam, valley));
    ball(x, y - 0.6, z + 1.5, 1.0, foam, valley).scale.y = 0.15;
  }
  function bridge(x, z, angle) {
    const b = new THREE.Group();
    b.position.set(x, drop - 0.3, z);
    b.rotation.y = angle;
    valley.add(b);
    const pts = [];
    for (let i = 0; i <= 8; i += 1) {
      const xx = -2.2 + i * 4.4 / 8;
      const yy = 0.1 + Math.sin(i / 8 * Math.PI) * 0.8;
      box(xx, yy, 0, 0.6, 0.12, 1.2, wood, b);
      pts.push([xx, yy + 0.6, 0.6]);
      if (i % 2 === 0) post(xx, yy + 0.3, 0.6, 0.05, 0.6, darkWood, b);
    }
    line(pts, 0.05, wood, b);
  }
  bridge(-1.2, -31, 0.3);
  bridge(2.2, -22, -0.2);
  bridge(6.5, -13, 0.6);
  function cottage(x, z, s = 1, turn = 0) {
    const h = new THREE.Group();
    h.position.set(x, drop - 0.4, z);
    h.scale.set(s, s, s);
    h.rotation.y = turn;
    valley.add(h);
    box(0, 1.1, 0, 3, 2.2, 2.5, plaster, h);
    shaped(unitPyramid, terracotta, 0, 2.8, 0, 2.5, 1.5, 2.2, h).rotation.y = Math.PI / 4;
    box(0, 0.7, 1.27, 0.65, 1.4, 0.05, darkWood, h);
    for (const xx of [-0.95, 0.95]) box(xx, 1.3, 1.27, 0.55, 0.65, 0.05, solar, h);
    solarPanel(0, 2.75, 0.9, 1.4, 0.8, h).rotation.x = 0.55;
    for (let j = 0; j < 3; j += 1) ball(-1.4 + j * 1.4, 2.1, 1.3, 0.28, leaves[j], h);
  }
  cottage(-9, -18, 1.1, 0.3);
  cottage(-13, -27, 1.2, 0.1);
  cottage(-6, -36, 1, -0.2);
  cottage(10, -22, 1.1, -0.3);
  cottage(15, -31, 1.3, -0.1);
  cottage(-17, -40, 1.2, 0.2);
  cottage(19, -18, 1.0, -0.4);
  cottage(8, -44, 1.1, 0);
  // A hedge maze beside the glass garden: three rings, each with one gap.
  const maze = new THREE.Group();
  maze.position.set(8, drop - 0.4, -33);
  valley.add(maze);
  [[3.2, 0], [2.2, 1], [1.2, 2]].forEach(([r, k]) => {
    const gap = k % 2 ? 1 : -1;
    box(0, 0.4, -r, r * 2, 0.8, 0.35, leaves[0], maze);
    box(-r, 0.4, 0, 0.35, 0.8, r * 2, leaves[0], maze);
    box(r, 0.4, 0, 0.35, 0.8, r * 2, leaves[0], maze);
    box(gap * (r * 0.55 + 0.4), 0.4, r, r * 0.9, 0.8, 0.35, leaves[0], maze);
    box(-gap * (r * 0.3), 0.4, r, r * 0.8, 0.8, 0.35, leaves[0], maze);
  });
  ball(0, 0.2, 0, 0.35, orange, maze);
  // The glass garden: a dome with its ribs showing and green things inside.
  const [gx, gz, gr] = [16, -38, 3.2];
  const dome = new THREE.Mesh(new THREE.SphereGeometry(gr, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2), glass);
  dome.position.set(gx, drop - 0.4, gz);
  valley.add(dome);
  for (let j = 0; j < 4; j += 1) {
    const a = j * Math.PI / 4;
    const pts = [];
    for (let k = 0; k <= 8; k += 1) {
      const tt = k / 8 * Math.PI;
      pts.push([gx + Math.cos(a) * Math.cos(tt) * gr, drop - 0.4 + Math.sin(tt) * gr, gz + Math.sin(a) * Math.cos(tt) * gr]);
    }
    line(pts, 0.04, cream, valley);
  }
  for (let j = 0; j < 3; j += 1) ball(gx - 1.2 + j * 1.2, drop + 0.2, gz, 0.9, leaves[j], valley);
  // Tall cypresses and round trees scattered through the valley.
  for (let i = 0; i < 18; i += 1) {
    const x = -20 + ((i * 13) % 42);
    const z = -14 - ((i * 7) % 30);
    if (Math.abs(x - 8) < 4.5 && z < -28 && z > -38) continue;
    if (Math.abs(x - gx) < 4 && Math.abs(z - gz) < 4) continue;
    if (i % 3 === 0) shaped(unitCone, leaves[0], x, drop + 1.6, z, 0.6, 4, 0.6, valley);
    else ball(x, drop + 0.8, z, 1.1 + (i % 2) * 0.4, leaves[i % 3], valley);
  }
  const turbines = [];
  for (const [x, y, z, s] of [[-26, 4, -62, 1.1], [-12, 6, -70, 1.2], [10, 7, -72, 1.3], [24, 5, -64, 1.1], [36, 4, -56, 1]]) {
    const tw = new THREE.Group();
    tw.position.set(x, y, z);
    tw.scale.set(s, s, s);
    valley.add(tw);
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.28, 9, 8), cream);
    mast.position.y = 4.5;
    tw.add(mast);
    const rotor = new THREE.Group();
    rotor.position.set(0, 9, 0.25);
    tw.add(rotor);
    for (let j = 0; j < 3; j += 1) {
      const arm = new THREE.Group();
      arm.rotation.z = j * Math.PI * 2 / 3;
      rotor.add(arm);
      box(0, 1.5, 0, 0.24, 3, 0.08, cream, arm);
    }
    ball(0, 0, 0.05, 0.22, brass, rotor);
    turbines.push(rotor);
  }
  for (let i = 0; i < 9; i += 1) {
    const x = -34 + i * 10;
    const y = 18 + (i % 3) * 3;
    const z = -66 - (i % 2) * 8;
    for (let j = 0; j < 4; j += 1) shaped(unitBall, cloud, x + j * 2.3, y + Math.sin(j * 1.3) * 1.2, z, 3.2, 1.8, 1.8, valley);
  }
  ball(26, 28, -90, 3.4, new THREE.MeshBasicMaterial({ color: 0xfff4c2, fog: false }), valley);

  // The Orange Thread comes in by the little door and curls toward the bee house.
  line([[0, 0.04, 12.6], [0.3, 0.04, 9], [0, 0.04, 5], [-0.8, 0.04, 1.2], [-1.7, 0.04, -1.2], [-2.3, 0.04, -1.8]], 0.035, orange);

  // The only way out: the little door in the hedge behind you, back to the Driveway by its mailbox.
  const back = cluster('Back to the Driveway');
  box(0, 1.6, 13.6, 13, 3.2, 0.9, leaves[0], back);
  for (const x of [-1.15, 1.15]) box(x, 1.5, 13.0, 0.24, 3.0, 0.26, wood, back);
  box(0, 3.08, 13.0, 2.6, 0.24, 0.3, orange, back);
  box(0, 1.45, 13.08, 2.06, 2.9, 0.1, material(0x6c8b62, { emissive: 0xffb35c, emissiveIntensity: 0.2 }), back);
  ball(0.75, 1.45, 12.98, 0.06, brass, back);
  sign(['BACK TO', 'THE DRIVEWAY'], 2.6, 2.6, 12.9, 2.2, back).rotation.y = Math.PI;

  const sprites = [];
  for (let i = 0; i < 10; i += 1) {
    const y = 0.6 + (i % 3) * 0.45;
    sprites.push({ mesh: ball(2.6 + Math.sin(i * 2.1) * 1.8, y, 8 - i * 1.3, 0.03, i % 3 === 0 ? amber : i % 3 === 1 ? teal : orange), y, phase: i });
  }

  return {
    group,
    hotspots: {
      'mailbox-bee-house': [beeHouse, mailSign],
      'mailbox-bees': [bees],
      'mailbox-tree': [tree],
      'mailbox-lanterns': [lanterns],
      'mailbox-flowers': [flowers],
      'mailbox-herb-wall': [herbWall],
      'mailbox-sun-lantern': [sunLantern],
      'mailbox-roots': [energy],
      'mailbox-view': [valley],
      'mailbox-return': [back]
    },
    actions: {
      'mailbox-bee-house': { type: 'story', id: 'mailbox-bee-house' },
      'mailbox-bees': { type: 'story', id: 'mailbox-bees' },
      'mailbox-tree': { type: 'story', id: 'mailbox-tree' },
      'mailbox-lanterns': { type: 'story', id: 'mailbox-lanterns' },
      'mailbox-flowers': { type: 'story', id: 'mailbox-flowers' },
      'mailbox-herb-wall': { type: 'story', id: 'mailbox-herb-wall' },
      'mailbox-sun-lantern': { type: 'story', id: 'mailbox-sun-lantern' },
      'mailbox-roots': { type: 'story', id: 'mailbox-roots' },
      'mailbox-view': { type: 'story', id: 'mailbox-view' },
      'mailbox-return': { type: 'travel', destination: 'driveway' }
    },
    update(t) {
      const reduced = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      const time = reduced ? 0 : t;
      flag.rotation.x = Math.sin(time * 0.7) * 0.1;
      turbines.forEach((rotor, i) => { rotor.rotation.z = time * (0.35 + i * 0.04) + i; });
      beeList.forEach(b => {
        const a = time * b.speed + b.phase;
        b.g.position.set(b.cx + Math.cos(a) * b.r, b.h + Math.sin(a * 2.3) * 0.12, b.cz + Math.sin(a) * b.r * 0.7);
        b.g.rotation.y = -a;
      });
      pulses.forEach(p => {
        const n = p.points.length - 1;
        const u = ((time * 0.25 + p.phase) % 1 + 1) % 1 * n;
        const k = Math.min(n - 1, Math.floor(u));
        const f = u - k;
        const a = p.points[k], b = p.points[k + 1];
        p.mesh.position.set(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f + 0.03, a[2] + (b[2] - a[2]) * f);
      });
      sprites.forEach(s => { s.mesh.position.y = s.y + Math.sin(time * 0.4 + s.phase) * 0.1; });
      glow.emissiveIntensity = 1.15 + Math.sin(time * 1.1) * 0.08;
      falls.forEach((f, i) => { f.scale.y = 1.3 + Math.sin(time * 2 + i) * 0.04; });
      honey.emissiveIntensity = 0.45 + Math.sin(time * 0.5) * 0.05;
    }
  };
}
