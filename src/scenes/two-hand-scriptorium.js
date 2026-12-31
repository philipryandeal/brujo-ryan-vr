// Room 101 — The Two-Hand Scriptorium. The Study's branch: Buttons' desk for work done with both hands.
// Built by Buttons (Brujo Ryan's archivist goblin) from the Destiny channel #the-two-hand-scriptorium
// and Brujo Ryan's picture of the rooftop sketch in the Loose-Page Tray.
// A sunny solarpunk writing room: a wooden desk with ink, pens and stacked pages, a shallow tray of
// loose pages lined with an old blotter, a stool, shelves of ledgers, and a living tree grown into the
// wall, with roots and glowing wires winding together. A tall window looks out on a green valley of
// gardens, solar roofs, wind turbines and a river.
// The Study is not built yet, so this room waits out of sight; look at it with ?review=two-hand-scriptorium.
// All geometry and text are local.

export function makeTwoHandScriptorium(THREE, palette) {
  const group = new THREE.Group();
  group.visible = false;
  const material = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.88, emissive: color, emissiveIntensity: 0.2, ...extra });
  const glowing = (color, intensity = 1.1) => material(color, { emissive: color, emissiveIntensity: intensity });
  const wood = material(0xa56c3d);
  const darkWood = material(0x6f4728);
  const floorWood = material(0x8a5a34);
  const plaster = material(0xefdcb4);
  const bark = material(0x6b4a2f);
  const leaves = [material(0x3f8b3c), material(0x62a644), material(0x8dbd4f)];
  const hills = [material(0x72ad59), material(0x579c77), material(0x86b5b0)];
  const paper = material(0xf4ead0, { emissiveIntensity: 0.3 });
  const blotter = material(0x4d6b52);
  const cream = material(0xf3e5bd);
  const orange = glowing(palette.orange, 0.65);
  const teal = glowing(0x4fe0c2, 0.95);
  const glow = glowing(0xffd27d, 1.2);
  const brass = material(0xc9a24a, { metalness: 0.35 });
  const ink = material(0x141a22, { roughness: 0.2 });
  const glassInk = material(0x2b3a55, { roughness: 0.25 });
  const solar = material(0x214f83, { metalness: 0.25, roughness: 0.35 });
  const water = material(0x45b8c2, { emissiveIntensity: 0.45, roughness: 0.3 });
  const pink = material(0xf2a3b8);
  const lilac = material(0x9a7cc8);
  const gold = glowing(0xe8c46a, 0.5);
  const sky = new THREE.MeshBasicMaterial({ color: 0x8fcdf0, fog: false });
  const cloud = new THREE.MeshBasicMaterial({ color: 0xfffbf0, fog: false });
  const glass = material(0xc5eee0, { transparent: true, opacity: 0.3, roughness: 0.2 });
  const bookColors = [material(0x7a3b2e), material(0x3d5a4c), material(0x8a6a2f), material(0x3b4a6b), material(0x6b3f5e)];

  const unitBox = new THREE.BoxGeometry(1, 1, 1);
  const unitBall = new THREE.SphereGeometry(1, 10, 8);
  const unitCylinder = new THREE.CylinderGeometry(1, 1, 1, 12);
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
    const length = Math.hypot(dx, dy, dz) || 0.001;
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

  // A flat drawn page: paper with a little picture or a few lines of writing.
  function pageTexture(draw) {
    if (typeof document === 'undefined' || !document.createElement) return null;
    const canvas = document.createElement('canvas');
    if (!canvas.getContext) return null;
    canvas.width = 256;
    canvas.height = 320;
    const c = canvas.getContext('2d');
    if (!c) return null;
    c.fillStyle = '#f4ead0';
    c.fillRect(0, 0, 256, 320);
    c.strokeStyle = '#c9b68a';
    c.lineWidth = 4;
    c.strokeRect(6, 6, 244, 308);
    draw(c);
    return new THREE.CanvasTexture(canvas);
  }
  function lines(c, rows, y0 = 70, color = '#5a4632') {
    c.fillStyle = color;
    rows.forEach((w, i) => c.fillRect(40, y0 + i * 30, w, 6));
  }
  const pageMats = {
    flowers: pageTexture(c => {
      c.fillStyle = '#5b8f3a';
      for (const [x, y] of [[70, 200], [180, 210], [120, 250], [90, 140], [170, 130]]) c.fillRect(x - 3, y, 6, 60);
      c.fillStyle = '#f2a3b8';
      for (let i = 0; i < 8; i += 1) { const a = i * Math.PI / 4; c.beginPath(); c.ellipse(128 + Math.cos(a) * 26, 150 + Math.sin(a) * 26, 22, 12, a, 0, Math.PI * 2); c.fill(); }
      c.fillStyle = '#e8c46a'; c.beginPath(); c.arc(128, 150, 14, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#9a7cc8';
      for (const [x, y] of [[70, 190], [180, 200], [120, 240]]) { c.beginPath(); c.arc(x, y, 14, 0, Math.PI * 2); c.fill(); }
    }),
    rooftop: pageTexture(c => {
      c.strokeStyle = '#4a4036'; c.lineWidth = 5;
      c.strokeRect(50, 150, 156, 120);
      c.beginPath(); c.moveTo(40, 150); c.lineTo(128, 80); c.lineTo(216, 150); c.closePath(); c.stroke();
      c.fillStyle = '#5b8f3a'; c.fillRect(62, 104, 60, 40);
      c.fillStyle = '#214f83'; c.fillRect(134, 104, 60, 40);
      c.strokeStyle = '#8fb8e0'; c.lineWidth = 2;
      for (let i = 1; i < 3; i += 1) { c.beginPath(); c.moveTo(134 + i * 20, 104); c.lineTo(134 + i * 20, 144); c.stroke(); }
      c.fillStyle = '#6f4728'; c.fillRect(104, 210, 48, 60);
      c.strokeStyle = '#4a4036'; c.strokeRect(170, 200, 34, 50);
      c.fillStyle = '#5a4632'; c.font = 'italic 30px Georgia'; c.fillText('enough', 150, 300);
    }),
    card: pageTexture(c => { lines(c, [150, 110], 140); }),
    slip: pageTexture(c => { lines(c, [170, 150, 90], 110, '#a8452f'); }),
    blot: pageTexture(c => {
      c.fillStyle = '#e8c46a';
      for (let i = 0; i < 10; i += 1) { const a = i * Math.PI / 5; c.beginPath(); c.arc(128 + Math.cos(a) * 50, 160 + Math.sin(a) * 50, 9, 0, Math.PI * 2); c.fill(); }
    }),
    spine: pageTexture(c => {
      c.fillStyle = '#efe2c0'; c.fillRect(40, 90, 176, 60); c.fillRect(60, 130, 170, 60);
      c.fillStyle = '#3a3028'; c.font = 'bold 40px Georgia'; c.fillText('BARD', 70, 132); c.fillText('GEMINI', 80, 172);
      c.font = 'italic 24px Georgia'; c.fillText('same hand, new name', 40, 250);
    }),
    seat: pageTexture(c => {
      c.strokeStyle = '#b08a3a'; c.lineWidth = 8; c.strokeRect(24, 24, 208, 272);
      c.fillStyle = '#3a3028'; c.font = 'bold 26px Georgia'; c.fillText('HOLD', 80, 110); c.fillText('SEAT RESERVED', 36, 150);
      c.fillStyle = '#2b4fa0'; c.font = 'italic 24px Georgia'; c.fillText('claimed, door open,', 40, 220); c.fillText('leave the lamp lit.', 44, 252);
      c.fillStyle = '#e8c46a'; for (let i = 0; i < 6; i += 1) { c.beginPath(); c.arc(60 + i * 22, 285, 3, 0, Math.PI * 2); c.fill(); }
    })
  };
  const pageMat = key => pageMats[key] ? new THREE.MeshStandardMaterial({ map: pageMats[key], roughness: 0.9 }) : paper;

  // The room: plank floor, warm plaster walls, a beamed ceiling left open to the light.
  const room = cluster('scriptorium-room');
  box(0, -0.15, 0, 16, 0.3, 24, floorWood, room);
  for (let z = -11; z <= 11; z += 1.2) box(0, 0.005, z, 16, 0.01, 0.04, darkWood, room);
  box(0, 3.5, -12, 16, 7, 0.4, plaster, room);
  box(-8, 3.5, 0, 0.4, 7, 24, plaster, room);
  // Right wall, built around the tall window opening (z -4.7 to 2.7, y 1.0 to 6.2).
  box(8, 3.5, -8.35, 0.4, 7, 7.3, plaster, room);
  box(8, 3.5, 7.35, 0.4, 7, 9.3, plaster, room);
  box(8, 0.5, -1, 0.4, 1.0, 7.4, plaster, room);
  box(8, 6.6, -1, 0.4, 0.8, 7.4, plaster, room);
  box(0, 3.5, 12, 16, 7, 0.4, plaster, room);
  box(0, 7, 0, 16.4, 0.3, 24.4, material(0x8a5e3a), room);
  for (let z = -9; z <= 9; z += 4.5) box(0, 6.75, z, 16, 0.25, 0.3, material(0x7a5232), room);
  box(0, 0.5, -11.75, 16, 1, 0.12, darkWood, room);
  box(-7.75, 0.5, 0, 0.12, 1, 24, darkWood, room);
  box(7.75, 0.5, 0, 0.12, 1, 24, darkWood, room);

  // The tall window on the right wall, open to a green valley.
  const windowView = cluster('two-hand-scriptorium-window');
  box(8.15, 3.6, -1, 0.1, 5.2, 7.4, sky, windowView);
  for (const [y, z, r] of [[5.2, -3, 0.7], [5.5, 1.4, 0.55]]) { const cl = ball(8.2, y, z, r, cloud, windowView); cl.scale.z = r * 1.6; }
  box(8.15, 1.6, -1, 0.1, 1.6, 7.2, hills[0], windowView);
  ball(8.1, 2.2, -3.2, 1.3, hills[1], windowView).scale.z = 2.2;
  ball(8.1, 2.0, 1.6, 1.1, hills[2], windowView).scale.z = 2;
  box(8.05, 1.5, -0.4, 0.08, 0.12, 5.5, water, windowView);
  // Little houses with solar roofs, and wind turbines on the ridge.
  for (const [z, h] of [[-2.6, 0.9], [0.6, 0.7], [2.4, 0.8]]) {
    box(8.0, 1.9 + h / 2 - 0.3, z, 0.08, h, 0.9, cream, windowView);
    const roof = box(7.95, 2.0 + h - 0.3, z, 0.08, 0.08, 1.0, solar, windowView);
    roof.rotation.x = 0.2;
  }
  const turbines = [];
  for (const [z, h] of [[-3.8, 1.6], [3.3, 1.3]]) {
    post(8.0, 2.4 + h / 2, z, 0.04, h, cream, windowView).rotation.z = 0;
    const rotor = new THREE.Group();
    rotor.position.set(7.95, 2.4 + h, z);
    windowView.add(rotor);
    for (let i = 0; i < 3; i += 1) {
      const arm = new THREE.Group();
      arm.rotation.z = i * Math.PI * 2 / 3;
      rotor.add(arm);
      box(0, 0.3, 0, 0.06, 0.6, 0.03, cream, arm);
    }
    turbines.push(rotor);
  }
  box(7.8, 3.6, -1, 0.12, 0.12, 7.2, glass, windowView);
  // Window frame and sill.
  for (const z of [-4.7, -1, 2.7]) box(7.7, 3.6, z, 0.22, 5.4, 0.18, wood, windowView);
  for (const y of [1.0, 3.6, 6.2]) box(7.7, y, -1, 0.22, 0.18, 7.6, wood, windowView);
  box(7.4, 0.95, -1, 0.8, 0.14, 7.8, darkWood, windowView);
  // A potted fern and a small glass dome on the sill.
  post(7.4, 1.25, -4.0, 0.28, 0.45, material(0xc96f40), windowView);
  for (let i = 0; i < 5; i += 1) { const frond = ball(7.4 + Math.cos(i) * 0.2, 1.75, -4.0 + Math.sin(i * 1.3) * 0.2, 0.22, leaves[i % 3], windowView); frond.scale.y = 0.12; }
  ball(7.4, 1.35, 2.0, 0.38, glass, windowView).scale.y = 0.6;

  // The living tree grown into the corner between the back wall and the window.
  const tree = cluster('two-hand-scriptorium-roots');
  path([[5.6, 0, -11.2], [5.4, 2.2, -11.0], [5.8, 4.4, -11.2], [5.3, 6.8, -11.0]], 0.55, bark, tree);
  path([[5.6, 0.2, -11.0], [4.2, 0.1, -9.6], [2.6, 0.05, -8.2], [1.4, 0.05, -6.4]], 0.22, bark, tree);
  path([[5.6, 0.2, -11.0], [6.8, 0.1, -9.4], [7.3, 0.05, -7.2], [7.2, 0.05, -5.0]], 0.2, bark, tree);
  path([[5.5, 3.2, -11.0], [6.6, 4.2, -10.6], [7.4, 5.6, -9.2]], 0.18, bark, tree);
  for (const [x, y, z, r, i] of [[5.4, 6.4, -10.6, 1.3, 0], [6.8, 6.2, -10.2, 1.0, 1], [7.3, 5.4, -8.6, 0.8, 2], [4.4, 6.6, -11.0, 0.9, 1]]) ball(x, y, z, r, leaves[i], tree);
  // Roots and wires winding together, with small warm lights.
  path([[5.2, 0.4, -10.8], [3.6, 1.2, -11.4], [1.8, 2.6, -11.5], [0.2, 3.4, -11.5], [-1.8, 2.8, -11.5]], 0.09, bark, tree);
  path([[5.4, 0.6, -10.7], [3.8, 1.5, -11.3], [2.0, 2.9, -11.4], [0.3, 3.7, -11.4], [-1.8, 3.1, -11.4]], 0.045, teal, tree);
  path([[5.8, 1.0, -10.9], [6.9, 2.4, -10.4], [7.4, 3.2, -8.0], [7.5, 2.2, -5.6], [7.4, 1.2, -3.2]], 0.05, teal, tree);
  path([[5.7, 0.8, -10.9], [6.7, 2.1, -10.5], [7.25, 2.9, -8.0], [7.35, 1.9, -5.6], [7.25, 0.9, -3.2]], 0.08, bark, tree);
  const lights = [];
  for (const [x, y, z] of [[3.6, 1.4, -11.3], [1.8, 2.8, -11.4], [0.2, 3.6, -11.4], [7.3, 3.0, -8.2], [7.4, 2.0, -5.6], [6.2, 5.0, -10.4], [-2.4, 4.6, -11.4]]) {
    lights.push(ball(x, y, z, 0.07, glow, tree));
  }

  // Shelves of ledgers and sketchbooks on the back wall, left of the tree.
  const shelves = cluster('two-hand-scriptorium-shelves');
  for (const y of [2.6, 3.9, 5.2]) box(-3.2, y, -11.5, 7.2, 0.14, 0.7, darkWood, shelves);
  for (const x of [-6.8, 0.4]) box(x, 3.9, -11.5, 0.16, 2.9, 0.7, darkWood, shelves);
  let seed = 1;
  const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  for (const y of [2.6, 3.9, 5.2]) {
    let x = -6.5;
    while (x < 0.1) {
      const w = 0.16 + rnd() * 0.14;
      const h = 0.7 + rnd() * 0.35;
      const b = box(x + w / 2, y + 0.07 + h / 2, -11.5, w, h, 0.5, bookColors[Math.floor(rnd() * bookColors.length)], shelves);
      if (rnd() < 0.12) b.rotation.z = 0.18;
      x += w + 0.03;
    }
  }
  // A coil of twine and a stack of loose pages on the top shelf.
  post(-5.6, 5.42, -11.45, 0.32, 0.3, material(0xb89a62), shelves).rotation.x = Math.PI / 2;

  // The desk, with its stool pulled up. The visitor stands on the +z side.
  const desk = cluster('two-hand-scriptorium-desk');
  box(-1.2, 1.55, 2.2, 5.2, 0.18, 2.6, wood, desk);
  for (const [x, z] of [[-3.5, 1.2], [1.1, 1.2], [-3.5, 3.2], [1.1, 3.2]]) box(x, 0.75, z, 0.22, 1.5, 0.22, darkWood, desk);
  box(-1.2, 1.1, 1.05, 4.6, 0.6, 0.1, darkWood, desk);
  // Three drawers on the visitor's side; the third sticks in winter.
  box(-2.9, 0.82, 3.42, 1.4, 1.1, 0.08, darkWood, desk);
  for (let i = 0; i < 3; i += 1) {
    box(-2.9, 1.2 - i * 0.36, 3.48, 1.3, 0.3, 0.04, wood, desk);
    ball(-2.9, 1.2 - i * 0.36, 3.52, 0.05, brass, desk);
  }
  // Stacked pages and an open book on the left of the desk.
  for (let i = 0; i < 6; i += 1) { const p = box(-3.0, 1.67 + i * 0.035, 1.7, 1.3, 0.03, 1.0, paper, desk); p.rotation.y = (i % 3 - 1) * 0.05; }
  const bookL = box(-1.6, 1.68, 1.7, 0.9, 0.06, 1.1, paper, desk); bookL.rotation.z = 0.06;
  const bookR = box(-0.7, 1.68, 1.7, 0.9, 0.06, 1.1, paper, desk); bookR.rotation.z = -0.06;
  box(-1.15, 1.66, 1.7, 0.12, 0.08, 1.14, bookColors[0], desk);
  // Two inkwells, a brass pen cup with pens, and a pen laid across.
  post(-0.2, 1.8, 1.4, 0.17, 0.32, glassInk, desk);
  post(-0.2, 1.98, 1.4, 0.1, 0.06, ink, desk);
  post(0.3, 1.78, 1.5, 0.15, 0.28, glassInk, desk);
  post(0.75, 1.8, 1.35, 0.16, 0.34, brass, desk);
  rod([0.72, 1.95, 1.35], [0.66, 2.5, 1.4], 0.02, wood, desk);
  rod([0.8, 1.95, 1.35], [0.9, 2.45, 1.3], 0.02, darkWood, desk);
  rod([-2.4, 1.67, 2.7], [-1.2, 1.67, 2.9], 0.025, gold, desk);
  // A pressed flower resting on a spare sheet, as in Ryan's picture.
  const spare = box(-3.1, 1.66, 2.9, 1.1, 0.02, 0.8, pageMat('card'), desk);
  spare.rotation.y = 0.2;
  ball(-3.2, 1.69, 2.9, 0.12, pink, desk).scale.y = 0.2;
  ball(-2.9, 1.69, 3.0, 0.08, lilac, desk).scale.y = 0.2;

  // The Loose-Page Tray at the corner of the desk, lined with an old blotter.
  // The near rim is low so the pages inside can be seen from where the visitor stands.
  const tray = cluster('two-hand-scriptorium-tray');
  box(0.1, 1.7, 2.65, 2.0, 0.1, 1.35, darkWood, tray);
  box(0.1, 1.76, 2.65, 1.8, 0.03, 1.15, blotter, tray);
  for (const x of [-0.9, 1.1]) box(x, 1.84, 2.65, 0.08, 0.24, 1.35, darkWood, tray);
  box(0.1, 1.86, 1.98, 2.0, 0.28, 0.08, darkWood, tray);
  box(0.1, 1.79, 3.32, 2.0, 0.12, 0.08, darkWood, tray);
  // The two pages lie propped against the back of the tray, facing the visitor, as in Ryan's picture.
  const left = box(-0.35, 2.06, 2.2, 0.86, 0.62, 0.02, pageMat('flowers'), tray); left.rotation.x = -0.28;
  const right = box(0.52, 2.06, 2.2, 0.86, 0.62, 0.02, pageMat('rooftop'), tray); right.rotation.x = -0.28;
  const tucked = box(0.95, 1.82, 2.5, 0.3, 0.015, 0.7, pageMat('slip'), tray); tucked.rotation.y = 0.1;
  // Small pages waiting flat beside the tray.
  const waiting = [
    [-1.0, 2.95, 'blot', 0.12],
    [1.25, 1.5, 'spine', -0.1],
    [0.2, 1.35, 'seat', 0.06]
  ];
  for (const [x, z, key, turn] of waiting) { const p = box(x, 1.655, z, 0.62, 0.015, 0.78, pageMat(key), tray); p.rotation.y = turn; }
  // A pencil for labels.
  rod([1.0, 1.66, 1.65], [1.45, 1.66, 2.05], 0.025, material(0xd9b44a), tray);

  // The stool, pulled up to the desk.
  const stool = cluster('two-hand-scriptorium-stool');
  post(-1.2, 0.95, 4.6, 0.55, 0.14, wood, stool);
  for (let i = 0; i < 3; i += 1) { const a = i * Math.PI * 2 / 3; rod([-1.2 + Math.cos(a) * 0.4, 0.9, 4.6 + Math.sin(a) * 0.4], [-1.2 + Math.cos(a) * 0.5, 0, 4.6 + Math.sin(a) * 0.5], 0.06, darkWood, stool); }

  // A hanging lantern with a warm light.
  const lantern = cluster('scriptorium-lantern');
  rod([-1.2, 6.6, 2.2], [-1.2, 4.6, 2.2], 0.02, darkWood, lantern);
  box(-1.2, 4.35, 2.2, 0.42, 0.5, 0.42, glow, lantern);
  box(-1.2, 4.64, 2.2, 0.5, 0.08, 0.5, brass, lantern);

  // The door back to the Study, behind you.
  const back = cluster('two-hand-scriptorium-return');
  for (const x of [-1.3, 1.3]) box(x, 1.9, 11.7, 0.28, 3.8, 0.3, wood, back);
  box(0, 3.85, 11.7, 2.9, 0.28, 0.3, wood, back);
  box(0, 1.85, 11.78, 2.4, 3.7, 0.08, material(0x6c8b62, { emissive: 0xffb35c, emissiveIntensity: 0.2 }), back);
  box(0, 3.55, 11.6, 2.2, 0.1, 0.08, orange, back);

  const sprites = [];
  for (let i = 0; i < 10; i += 1) {
    const y = 1.2 + (i % 3) * 0.6;
    sprites.push({ mesh: ball(Math.sin(i * 2.3) * 4.5, y, 5 - i * 1.3, 0.035, i % 3 === 0 ? orange : teal), y, phase: i });
  }

  return {
    group,
    hotspots: {
      'two-hand-scriptorium-desk': [desk],
      'two-hand-scriptorium-tray': [tray],
      'two-hand-scriptorium-stool': [stool],
      'two-hand-scriptorium-shelves': [shelves],
      'two-hand-scriptorium-roots': [tree],
      'two-hand-scriptorium-window': [windowView],
      'two-hand-scriptorium-return': [back]
    },
    actions: {
      'two-hand-scriptorium-desk': { type: 'story', id: 'two-hand-scriptorium-desk' },
      'two-hand-scriptorium-tray': { type: 'story', id: 'two-hand-scriptorium-tray' },
      'two-hand-scriptorium-stool': { type: 'story', id: 'two-hand-scriptorium-stool' },
      'two-hand-scriptorium-shelves': { type: 'story', id: 'two-hand-scriptorium-shelves' },
      'two-hand-scriptorium-roots': { type: 'story', id: 'two-hand-scriptorium-roots' },
      'two-hand-scriptorium-window': { type: 'story', id: 'two-hand-scriptorium-window' },
      'two-hand-scriptorium-return': { type: 'travel', destination: 'the-study' }
    },
    update(t) {
      const reduced = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      const time = reduced ? 0 : t;
      turbines.forEach((rotor, i) => { rotor.rotation.z = time * (0.4 + i * 0.05) + i; });
      lights.forEach((l, i) => { const s = 1 + Math.sin(time * 1.3 + i) * 0.18; l.scale.set(s * 0.07, s * 0.07, s * 0.07); });
      sprites.forEach(s => { s.mesh.position.y = s.y + Math.sin(time * 0.45 + s.phase) * 0.12; });
    }
  };
}
