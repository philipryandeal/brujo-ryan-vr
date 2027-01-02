// Scene 029 — The Terrace. Spine room 6 of the house, through the Front Porch's far door.
// Built by Nettle (Goblin Keeper) as a room pack (see BUILDERS.md), from the Destiny category
// THE TERRACE and the topic of its one branch, #the-emberwick-terrace: "A low terrace where
// evening light lingers, as it does in Emberwick. Banked warmth, leftover sunset, unhurried talk."
// A sunny, lived-in solarpunk terrace along the side of the house: warm stone flags, a long
// table with mismatched chairs and a jug of lemonade, herbs in pots, a kettle on a small clay
// stove, lanterns waiting for evening, roots and glowing wires winding together up the house
// wall, leaf-shaped solar panels, and an open view over the low railing to the community
// beyond the Labyrinth: cottages with gardens and solar roofs, a lane, greenhouses, wind
// turbines on the hills.
// The way back is the doorway to the Front Porch, behind you. The door onward to the Front Door
// is honest and closed until that room is built, and the low gate down to the Emberwick Terrace
// is closed until that room is built.
// All geometry and text are local.
const SIGN_TEXT_WIDTH = 440;

export function makeStage(THREE, palette) {
  const group = new THREE.Group();
  group.visible = false;
  const material = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.88, emissive: color, emissiveIntensity: 0.22, ...extra });
  const glowing = (color, intensity = 1.1) => material(color, { emissive: color, emissiveIntensity: intensity });
  const wood = material(0xa56c3d);
  const darkWood = material(0x79502f);
  const bark = material(0x765338);
  const trim = material(0xe8d7b2);
  const plaster = material(0xe6d3a8);
  const houseWall = material(0x6f7a6a);
  const flag = material(0xc9a77a, { roughness: 0.95, emissiveIntensity: 0.12 });
  const flagLine = material(0x8f7350, { roughness: 1, emissiveIntensity: 0.12 });
  const lawn = material(0x78ad45);
  const leaves = [material(0x3f8b3c), material(0x62a644), material(0x8dbd4f)];
  const hills = [material(0x72ad59), material(0x579c77), material(0x6f9d91), material(0x86b5b0)];
  const terracotta = material(0xc96f40);
  const cream = material(0xf3e5bd);
  const orange = glowing(palette.orange ?? 0xff5e1f, 0.65);
  const teal = glowing(0x4fe0c2, 0.95);
  const green = glowing(0x7dff9a, 1.0);
  const glow = glowing(0xffd27d, 1.2);
  const iron = material(0x39413b, { metalness: 0.25 });
  const brass = material(0xc9a24a, { metalness: 0.35 });
  const solar = material(0x214f83, { metalness: 0.25, roughness: 0.35 });
  const doorWood = material(0x5a3d27, { roughness: 0.85 });
  const clay = material(0xb5653c);
  const cloth = [material(0xd9534f), material(0xf2c14e), material(0x5b8fd1), material(0xf3e5bd)];
  const cloud = new THREE.MeshBasicMaterial({ color: 0xfffbf0, fog: false });
  const glass = material(0xc5eee0, { transparent: true, opacity: 0.48, roughness: 0.2 });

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
    const length = Math.hypot(dx, dy, dz) || 1;
    const o = post((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, r, length + r * 0.5, mat, parent);
    o.rotation.x = Math.atan2(dz, dy);
    o.rotation.z = -Math.asin(Math.max(-1, Math.min(1, dx / length)));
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
      c.fillText(line, 256, lines.length > 1 ? 100 + i * 62 : 140, SIGN_TEXT_WIDTH);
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
    return l;
  }
  function solarPanel(x, y, z, w, d, parent = group, tilt = -0.35) {
    const p = new THREE.Group();
    p.position.set(x, y, z);
    p.rotation.x = tilt;
    parent.add(p);
    box(0, 0, 0, w, 0.07, d, trim, p);
    box(0, 0.045, 0, w - 0.08, 0.035, d - 0.08, solar, p);
    for (let i = 1; i < 4; i += 1) box(-w / 2 + i * w / 4, 0.07, 0, 0.025, 0.015, d - 0.08, trim, p);
    return p;
  }

  // Ground: lawn falling away toward the community, warm stone flags on the terrace.
  box(10, -1.4, -20, 170, 0.5, 170, lawn);
  box(0, -0.15, 0, 12.4, 0.3, 26, flag);
  for (let i = 0; i < 13; i += 1) box(0, 0.003, 12 - i * 2, 12.4, 0.006, 0.04, flagLine);
  for (let i = 0; i < 6; i += 1) box(-5 + i * 2, 0.003, 0, 0.04, 0.006, 26, flagLine);

  // The house wall on the left, warm plaster over stone, with a tiled eave.
  box(-6.3, 3.0, 0, 0.6, 6.0, 26.4, houseWall);
  box(-6.0, 5.9, 0, 1.4, 0.25, 26.6, terracotta);
  // Behind you: the wall you came through, with the doorway back to the Front Porch.
  box(0, 3.0, 13.2, 12.6, 6.0, 0.5, houseWall);

  // A timber pergola over the near half, with vines and two leaf-shaped solar panels.
  for (const z of [11.5, 7.5, 3.5]) {
    for (const x of [-5.6, 5.6]) post(x, 2.2, z, 0.15, 4.4, wood);
    box(0, 4.45, z, 11.8, 0.2, 0.24, darkWood);
  }
  for (const x of [-5.6, -2.8, 0, 2.8, 5.6]) box(x, 4.62, 7.5, 0.14, 0.14, 8.6, wood);
  for (let i = 0; i < 14; i += 1) {
    const leaf = ball(-5.2 + i * 0.8, 4.55 + Math.sin(i) * 0.1, 3.6 + (i % 2) * 0.3, 0.28, leaves[i % 3]);
    leaf.scale.set(0.34, 0.1, 0.22);
  }
  solarPanel(-2.8, 5.0, 7.6, 2.6, 3.2, group, 0.18);
  solarPanel(2.8, 5.0, 7.6, 2.6, 3.2, group, 0.18);

  // Roots and wires: living roots, copper and turquoise wires wind together up the house wall,
  // with small green lights where they meet. The house mind is quietly at work.
  const energy = cluster('Roots and wires');
  for (let i = 0; i < 5; i += 1) {
    const z0 = 10 - i * 5.2;
    const roots = [], copper = [], signal = [];
    for (let j = 0; j <= 12; j += 1) {
      const y = j * 0.45;
      const z = z0 + Math.sin(j * 0.6 + i) * 0.6;
      roots.push([-5.95, y, z]);
      copper.push([-5.84, y, z + 0.16]);
      signal.push([-5.83, y, z - 0.15]);
      if (j > 0) {
        const leaf = ball(-5.8, y, z + (j % 2 ? 0.32 : -0.32), 0.23, leaves[(i + j) % 3]);
        leaf.scale.set(0.07, 0.25, 0.17);
      }
      if (j === 4 || j === 9) ball(-5.78, y, z, 0.07, green, energy);
    }
    path(roots, 0.12, bark, energy);
    path(copper, 0.025, orange, energy);
    path(signal, 0.022, teal, energy);
  }
  // A small round house-mind lamp on the wall, blinking softly.
  const mindLamp = ball(-5.8, 3.3, 1.2, 0.16, teal, energy);
  box(-5.92, 3.3, 1.2, 0.1, 0.5, 0.5, brass, energy);

  // The long table, lived-in: mismatched chairs, a jug of lemonade, cups, a bowl of plums.
  const table = cluster('The long table');
  box(-2.2, 0.78, -1.0, 1.6, 0.1, 4.6, wood, table);
  for (const [x, z] of [[-2.8, -3.0], [-1.6, -3.0], [-2.8, 1.0], [-1.6, 1.0]]) box(x, 0.38, z, 0.12, 0.76, 0.12, darkWood, table);
  post(-2.2, 1.05, -1.6, 0.18, 0.45, cream, table);
  ball(-2.2, 1.3, -1.6, 0.17, cream, table);
  for (const [x, z, m] of [[-2.6, -0.6, terracotta], [-1.8, -0.4, teal], [-2.5, 0.2, cream]]) post(x, 0.93, z, 0.09, 0.2, m, table);
  post(-1.9, 0.9, -2.4, 0.26, 0.12, trim, table);
  for (const [dx, dz] of [[-0.08, 0], [0.08, 0.05], [0, -0.09]]) ball(-1.9 + dx, 1.0, -2.4 + dz, 0.08, material(0x6d3b7a), table);
  lantern(-2.2, 1.08, -1.0, table, 0.9);
  function chair(x, z, turn, mat, cushion) {
    const c = new THREE.Group();
    c.position.set(x, 0, z);
    c.rotation.y = turn;
    table.add(c);
    box(0, 0.46, 0, 0.62, 0.08, 0.6, mat, c);
    box(0, 0.52, 0, 0.52, 0.06, 0.5, cushion, c);
    for (const [dx, dz] of [[-0.25, -0.24], [0.25, -0.24], [-0.25, 0.24], [0.25, 0.24]]) box(dx, 0.23, dz, 0.07, 0.46, 0.07, darkWood, c);
    box(0, 0.85, 0.27, 0.62, 0.7, 0.07, mat, c);
  }
  chair(-3.6, -2.2, Math.PI / 2, wood, cloth[1]);
  chair(-3.6, 0.2, Math.PI / 2, terracotta, cloth[3]);
  chair(-0.8, -1.8, -Math.PI / 2, darkWood, cloth[2]);
  chair(-0.8, 0.6, -Math.PI / 2, wood, cloth[0]);
  chair(-2.2, 1.9, Math.PI, trim, cloth[1]);
  chair(-2.2, -3.9, 0, terracotta, cloth[3]);

  // Herbs and flowers in pots along the house wall and the railing.
  const plants = cluster('Herbs and pots');
  for (const [x, z, s] of [[-5.2, 4.6, 1], [-5.2, 6.4, 0.8], [-5.1, -5.0, 1.1], [-5.2, -9.6, 0.9], [5.0, 8.8, 0.9], [5.0, -3.2, 1]] ) {
    shaped(unitCylinder, clay, x, 0.3 * s, z, 0.38 * s, 0.6 * s, 0.38 * s, plants);
    ball(x, 0.85 * s, z, 0.5 * s, leaves[Math.round(z) % 3 === 0 ? 0 : 1], plants);
    ball(x + 0.2, 1.1 * s, z - 0.1, 0.3 * s, leaves[2], plants);
  }
  for (let i = 0; i < 8; i += 1) ball(5.0 + (i % 2) * 0.2, 1.25, 3.4 - i * 0.7, 0.09, i % 2 ? material(0xf5a51e) : material(0x8d6cc4), plants);
  // A small clay stove with a kettle, keeping warm for later.
  const stove = cluster('The clay stove');
  shaped(unitCylinder, clay, -5.0, 0.45, -7.2, 0.5, 0.9, 0.5, stove);
  ball(-5.0, 0.45, -6.72, 0.16, material(0x3a2418), stove);
  ball(-5.0, 1.05, -7.2, 0.26, iron, stove);
  shaped(unitCone, iron, -5.0, 1.32, -7.2, 0.1, 0.14, 0.1, stove);

  // Lanterns waiting for evening, hung from the pergola and standing by the railing.
  const lanterns = cluster('Lanterns for evening');
  const hung = lantern(-1.0, 3.7, 5.5, lanterns, 1.1);
  rod([-1.0, 3.95, 5.5], [-1.0, 4.55, 5.5], 0.02, iron, lanterns);
  lantern(5.0, 1.35, 6.2, lanterns, 0.9);
  box(5.0, 0.55, 6.2, 0.3, 1.1, 0.3, darkWood, lanterns);
  lantern(4.9, 0.3, -8.6, lanterns, 0.9);

  // The garden-side railing, low, so the view out to the community stays open.
  // The railing leaves a gap where the low Emberwick gate stands.
  for (const [z0, z1] of [[12, -5.2], [-7.2, -13]]) {
    const mid = (z0 + z1) / 2, len = z0 - z1;
    box(5.8, 1.0, mid, 0.16, 0.12, len, wood);
    box(5.8, 0.18, mid, 0.12, 0.12, len, wood);
    for (let z = z0; z >= z1 - 0.01; z -= 1) box(5.8, 0.58, z, 0.07, 0.85, 0.07, wood);
  }
  // A low stone wall under the railing, and steps' edge down toward the lawn.
  box(6.1, -0.7, -0.4, 0.5, 1.2, 25.6, flagLine);

  // The view: the community beyond the Labyrinth.
  const view = cluster('The community beyond');
  for (let i = 0; i < 4; i += 1) {
    const hill = ball(30 + i * 14, -4, -55 - i * 6, 22, hills[i % hills.length], view);
    hill.scale.set(26, 7 + (i % 2) * 3, 14);
  }
  function cottage(x, z, w, wallMat, roofMat, s = 1) {
    const c = new THREE.Group();
    c.position.set(x, 0.1, z);
    c.scale.set(s, s, s);
    view.add(c);
    box(0, 1.3, 0, w, 2.6, w * 0.8, wallMat, c);
    const roof = shaped(unitCone, roofMat, 0, 3.3, 0, w * 0.78, 1.5, w * 0.62, c);
    roof.rotation.y = Math.PI / 4;
    box(0, 1.0, w * 0.41, 0.6, 1.4, 0.05, doorWood, c);
    for (const xx of [-w * 0.28, w * 0.28]) box(xx, 1.6, w * 0.41, 0.5, 0.5, 0.05, glow, c);
    solarPanel(-w * 0.18, 3.25, w * 0.18, w * 0.42, w * 0.36, c, 0.6);
    for (let j = 0; j < 3; j += 1) ball(-w * 0.5 + j * w * 0.5, 0.35, w * 0.7, 0.4, leaves[j % 3], c);
    return c;
  }
  // Each cottage is turned so its door and windows face the terrace.
  const homes = [
    cottage(12, 5, 3.4, cream, terracotta, 1.15),
    cottage(13, -2.5, 3.8, plaster, material(0x6b8f5a), 1.25),
    cottage(12, -10, 3.4, material(0xd9c39a), terracotta, 1.15),
    cottage(21, -7, 4.0, cream, material(0x8a5a3a), 1.3),
    cottage(19, -16, 3.6, plaster, terracotta, 1.15),
    cottage(22, 2, 3.6, material(0xd9c39a), material(0x6b8f5a), 1.2),
    cottage(14, -18, 3.2, cream, terracotta, 1.0),
    cottage(20, 9, 3.4, plaster, terracotta, 1.1)
  ];
  for (const h of homes) h.rotation.y = -Math.PI / 2;
  // A lane winding between the cottages.
  const lane = material(0xbfa27c, { roughness: 1 });
  for (let i = 0; i < 12; i += 1) box(7.5 + i * 1.6, 0.12, 8 - i * 2.4 + Math.sin(i * 0.8) * 1.2, 2.2, 0.04, 1.2, lane, view);
  // Glasshouses catching the sun.
  for (const [x, z, s] of [[16, -1, 0.9], [24, -14, 1.1]]) {
    box(x, 1.2, z, 3.2 * s, 2.0 * s, 2.2 * s, glass, view);
    const roof = box(x, 0.4 + 1.5 * s, z, 3.3 * s, 0.08, 2.3 * s, glass, view);
    roof.rotation.z = 0.12;
    for (let j = 0; j < 3; j += 1) ball(x - 1 + j, 1.0, z, 0.35, leaves[j], view);
  }
  // Trees among the houses.
  // Trees stand behind and between the houses, never in front of them.
  for (const [x, z, h] of [[17, 6, 3.2], [26, 6, 3.6], [27, -1, 3.0], [26, -11, 3.8], [17, -12, 2.8], [24, -19, 3.4], [30, -6, 3.2], [16, -21, 3.0], [29, 11, 3.6], [31, -15, 3.0]]) {
    post(x, 0.1 + h * 0.35, z, 0.16, h * 0.9, bark, view);
    ball(x, 0.1 + h, z, h * 0.45, leaves[Math.round(x) % 3], view);
  }
  // Washing on a line, and a small garden plot.
  rod([14.5, 2.4, 0.5], [19, 2.4, -0.5], 0.02, trim, view);
  for (let i = 0; i < 4; i += 1) box(15.0 + i * 1.0, 2.0, 0.3 - i * 0.2, 0.7, 0.8, 0.04, cloth[i % 4], view);

  const turbines = [];
  for (const [x, y, z, s] of [[34, -1, -44, 1], [46, 0, -36, 1.2], [24, -2, -48, 0.9]]) {
    const t = new THREE.Group();
    t.position.set(x, y, z);
    t.scale.set(s, s, s);
    group.add(t);
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.28, 9, 8), cream);
    mast.position.y = 4.5;
    t.add(mast);
    const rotor = new THREE.Group();
    rotor.position.set(0, 9, 0.25);
    t.add(rotor);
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
    const x = -20 + i * 10;
    const y = 16 + (i % 3) * 3;
    const z = -60 - (i % 2) * 8;
    for (let j = 0; j < 4; j += 1) shaped(unitBall, cloud, x + j * 2.3, y + Math.sin(j * 1.3) * 1.2, z, 3.2, 1.8, 1.8);
  }
  ball(30, 26, -85, 3.4, new THREE.MeshBasicMaterial({ color: 0xfff1b8, fog: false }));

  // Far end: the house turns the corner, and the door onward to the Front Door is closed.
  box(0, 3.0, -13.2, 12.6, 6.0, 0.5, houseWall);
  const frontDoor = cluster('The door to the Front Door');
  frontDoor.position.set(0.2, 0, -12.9);
  for (const x of [-1.35, 1.35]) box(x, 1.7, 0, 0.2, 3.4, 0.18, trim, frontDoor);
  box(0, 3.5, 0, 2.9, 0.2, 0.18, trim, frontDoor);
  box(0, 1.65, 0.02, 2.5, 3.3, 0.1, doorWood, frontDoor);
  for (const y of [0.85, 2.45]) box(0, y, 0.08, 1.7, 1.1, 0.03, material(0x4c3320, { roughness: 0.85 }), frontDoor);
  ball(0.85, 1.6, 0.12, 0.07, brass, frontDoor);
  sign(['THE FRONT DOOR', 'COME ON IN'], 2.9, 2.15, -12.8, 2.6);

  // A low gate in the garden-side railing, with steps going down: the Emberwick Terrace, later.
  const emberwick = cluster('The gate to the Emberwick Terrace');
  emberwick.position.set(5.8, 0, -6.2);
  for (const z of [-0.9, 0.9]) box(0, 0.75, z, 0.2, 1.5, 0.2, trim, emberwick);
  box(0, 0.7, 0, 0.1, 1.1, 1.6, wood, emberwick);
  box(0, 1.2, 0, 0.12, 0.1, 1.8, trim, emberwick);
  for (let i = 0; i < 3; i += 1) box(0.6 + i * 0.5, -0.35 - i * 0.3, 0, 0.5, 0.12, 1.6, flag, emberwick);
  const emberSign = sign(['EMBERWICK', 'TERRACE', 'NOT YET'], 5.3, 2.3, -6.2, 2.2);
  emberSign.rotation.y = -Math.PI / 2;

  // Behind you: the doorway back to the Front Porch.
  const back = cluster('Back to the Front Porch');
  for (const x of [-1.6, 1.6]) box(x, 1.8, 12.9, 0.3, 3.6, 0.3, trim, back);
  box(0, 3.7, 12.9, 3.5, 0.25, 0.3, trim, back);
  box(0, 1.7, 12.95, 2.9, 3.4, 0.08, material(0x8a6a48, { emissive: 0xffc46b, emissiveIntensity: 0.18 }), back);
  box(0, 1.7, 12.9, 2.9, 3.4, 0.1, material(0x3d4a3a, { emissiveIntensity: 0.1 }), back);
  box(0.9, 1.6, 12.84, 0.07, 0.07, 0.06, brass, back);
  const backSign = sign(['BACK TO', 'THE FRONT PORCH'], -3.0, 2.6, 12.8, 2.4, back);
  backSign.rotation.y = Math.PI;

  const sprites = [];
  for (let i = 0; i < 14; i += 1) {
    const y = 1.0 + (i % 3) * 0.5;
    sprites.push({ mesh: ball(Math.sin(i * 2.1) * 4.2, y, 9 - i * 1.5, 0.035, i % 3 === 0 ? orange : i % 3 === 1 ? teal : green), y, phase: i });
  }

  return {
    group,
    hotspots: {
      'terrace-table': [table],
      'terrace-plants': [plants, stove],
      'terrace-roots': [energy],
      'terrace-lanterns': [lanterns],
      'terrace-view': [view],
      'terrace-emberwick-gate': [emberwick, emberSign],
      'terrace-front-door': [frontDoor],
      'terrace-return': [back]
    },
    actions: {
      'terrace-table': { type: 'story', id: 'terrace-table' },
      'terrace-plants': { type: 'story', id: 'terrace-plants' },
      'terrace-roots': { type: 'story', id: 'terrace-roots' },
      'terrace-lanterns': { type: 'story', id: 'terrace-lanterns' },
      'terrace-view': { type: 'story', id: 'terrace-view' },
      'terrace-emberwick-gate': { type: 'story', id: 'terrace-emberwick-gate' },
      'terrace-front-door': { type: 'story', id: 'terrace-front-door' },
      'terrace-return': { type: 'travel', destination: 'front-porch' }
    },
    update(t) {
      const reduced = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      const time = reduced ? 0 : t;
      hung.rotation.z = Math.sin(time * 0.6) * 0.025;
      mindLamp.scale.setScalar(0.16 * (1 + Math.sin(time * 1.4) * 0.12));
      turbines.forEach((rotor, i) => { rotor.rotation.z = time * (0.35 + i * 0.04) + i; });
      sprites.forEach(s => { s.mesh.position.y = s.y + Math.sin(time * 0.45 + s.phase) * 0.12; });
    }
  };
}
