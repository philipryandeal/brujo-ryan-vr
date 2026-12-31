// Room 057 — The Unfinished Gallery. Drawing Room branch, built as a room pack.
// Built by Wayfare (brass lantern-keeper of the rails, Grok Goblin) from the Destiny channel
// #the-unfinished-gallery in The Labyrinth (THE DRAWING ROOM). The channel has no posts or
// pictures yet, only its topic: "A gallery left a little unfinished on purpose, in Wayfare's
// spirit. The last piece is always still becoming." Everything beyond that topic is Wayfare's
// own interpretation, marked as such in the room pack, and is not canon.
// A sunny solarpunk gallery: tall windows, plants, roots and glowing wires along the walls,
// hung pieces in brass frames, and at the far end an easel holding the last piece, still becoming.
// The Drawing Room is not built yet, so this room waits; it can be seen with ?review=unfinished-gallery.
// All geometry and text are local.
const SIGN_TEXT_WIDTH = 440;

export function makeUnfinishedGallery(THREE, palette) {
  const group = new THREE.Group();
  group.visible = false;
  const material = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.88, emissive: color, emissiveIntensity: 0.22, ...extra });
  const glowing = (color, intensity = 1.1) => material(color, { emissive: color, emissiveIntensity: intensity });
  const floorWood = material(0xb9854f);
  const floorLine = material(0x8a5e34);
  const plaster = material(0xf1e3c2);
  const plasterBare = material(0xd9c7a4, { roughness: 1 });
  const wainscot = material(0x6f8a62);
  const trim = material(0xe8d7b2);
  const wood = material(0xa56c3d);
  const darkWood = material(0x79502f);
  const bark = material(0x765338);
  const brass = material(0xc9a24a, { metalness: 0.4, roughness: 0.4 });
  const iron = material(0x39413b, { metalness: 0.25 });
  const canvasCloth = material(0xf6efdc, { roughness: 1 });
  const dropCloth = material(0xe9e0c8, { roughness: 1 });
  const orange = glowing(palette.orange, 0.65);
  const teal = glowing(0x4fe0c2, 0.95);
  const glow = glowing(0xffd27d, 1.2);
  const sky = new THREE.MeshBasicMaterial({ color: 0x9fd6f5, fog: false });
  const leaves = [material(0x3f8b3c), material(0x62a644), material(0x8dbd4f)];
  const paints = [material(0x4f86c6), material(0xe0a33a), material(0xc8563a), material(0x6aa35a), material(0x8d6cc4), material(0x3f8f8a)];
  const pencil = material(0x5a5a5a, { roughness: 1 });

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

  // The gallery shell: warm floorboards, plaster walls with a green wainscot, and a ceiling
  // with a long skylight so the daylight comes in from above.
  const HALF_W = 6, BACK_Z = 13.6, FAR_Z = -13.6, WALL_H = 5.6;
  box(0, -0.15, 0, HALF_W * 2 + 0.6, 0.3, BACK_Z - FAR_Z + 0.6, floorWood);
  for (let i = 0; i < 24; i += 1) box(-HALF_W + 0.25 + i * 0.5, 0.003, 0, 0.018, 0.006, BACK_Z - FAR_Z, floorLine);
  for (const s of [-1, 1]) {
    box(s * (HALF_W + 0.15), WALL_H / 2, 0, 0.3, WALL_H, BACK_Z - FAR_Z + 0.6, plaster);
    box(s * (HALF_W - 0.02), 0.55, 0, 0.06, 1.1, BACK_Z - FAR_Z, wainscot);
    box(s * (HALF_W - 0.04), 1.14, 0, 0.08, 0.08, BACK_Z - FAR_Z, trim);
  }
  box(0, WALL_H / 2, FAR_Z - 0.15, HALF_W * 2 + 0.6, WALL_H, 0.3, plaster);
  box(0, 0.55, FAR_Z + 0.02, HALF_W * 2, 1.1, 0.06, wainscot);
  box(0, 1.14, FAR_Z + 0.04, HALF_W * 2, 0.08, 0.08, trim);
  // Back wall, with the doorway home left open in the middle.
  for (const s of [-1, 1]) box(s * (HALF_W / 2 + 0.8), WALL_H / 2, BACK_Z + 0.15, HALF_W - 1.6, WALL_H, 0.3, plaster);
  box(0, WALL_H - 0.9, BACK_Z + 0.15, 3.2, 1.8, 0.3, plaster);
  // Ceiling: two plaster strips either side of a bright skylight.
  for (const s of [-1, 1]) box(s * 4.1, WALL_H + 0.1, 0, 4.4, 0.2, BACK_Z - FAR_Z + 0.6, trim);
  box(0, WALL_H + 0.25, 0, 3.8, 0.06, BACK_Z - FAR_Z, sky);
  for (let z = FAR_Z + 1.5; z < BACK_Z; z += 3) box(0, WALL_H + 0.18, z, 3.9, 0.1, 0.12, wood);
  for (const s of [-1, 1]) box(s * 1.95, WALL_H + 0.05, 0, 0.14, 0.22, BACK_Z - FAR_Z + 0.6, wood);

  // Tall windows in the right wall, letting the sun fall across the floor.
  for (const z of [6.5, -0.5, -7.5]) {
    box(HALF_W - 0.02, 3.1, z, 0.08, 3.2, 2.4, sky);
    box(HALF_W - 0.06, 3.1, z, 0.1, 3.3, 0.08, trim);
    box(HALF_W - 0.06, 3.1, z, 0.1, 0.08, 2.5, trim);
    for (const dz of [-1.25, 1.25]) box(HALF_W - 0.06, 3.1, z + dz, 0.12, 3.4, 0.12, trim);
    for (const y of [1.45, 4.75]) box(HALF_W - 0.06, y, z, 0.12, 0.12, 2.6, trim);
    box(HALF_W - 0.25, 1.38, z, 0.5, 0.1, 2.7, trim);
  }
  // Patches of sun on the floorboards under the windows.
  const sunPatch = material(0xf6e3a0, { emissive: 0x8a7428, emissiveIntensity: 0.25, roughness: 1 });
  for (const z of [6.5, -0.5, -7.5]) box(3.2, 0.008, z - 0.6, 4.2, 0.006, 1.9, sunPatch);

  // Roots and glowing wires wind together along the left wall and the skirting, with ivy and
  // small leaves: sacred tech, quietly at work. (Interpretation.)
  for (let i = 0; i < 5; i += 1) {
    const z0 = 11 - i * 5.2;
    const roots = [], copper = [], signal = [];
    for (let j = 0; j <= 12; j += 1) {
      const y = j * 0.44;
      const z = z0 + Math.sin(j * 0.65 + i) * 0.55;
      roots.push([-HALF_W + 0.12, y, z]);
      copper.push([-HALF_W + 0.2, y, z + 0.16]);
      signal.push([-HALF_W + 0.2, y, z - 0.15]);
      if (j > 0) {
        const leaf = ball(-HALF_W + 0.26, y, z + (j % 2 ? 0.3 : -0.3), 0.22, leaves[(i + j) % 3]);
        leaf.scale.set(0.07, 0.25, 0.17);
      }
    }
    path(roots, 0.11, bark);
    path(copper, 0.025, orange);
    path(signal, 0.022, teal);
  }
  const rootsAlongFloor = cluster('Roots and wires');
  for (const [offset, mat, r] of [[0, bark, 0.1], [0.2, orange, 0.03], [0.32, teal, 0.026]]) {
    const pts = [];
    for (let j = 0; j <= 18; j += 1) {
      const z = 12.5 - j * 1.45;
      pts.push([-HALF_W + 0.45 + offset + Math.sin(j * 0.8) * 0.08, 0.03 + r / 2, z]);
    }
    path(pts, r, mat, rootsAlongFloor);
  }
  // Vines trail down from the skylight frame.
  for (const [x, z] of [[-1.9, 9], [1.9, 3], [-1.9, -4], [1.9, -10]]) {
    for (let j = 0; j < 5; j += 1) {
      const leaf = ball(x + Math.sin(j * 1.3) * 0.12, WALL_H - 0.25 - j * 0.32, z, 0.16, leaves[j % 3]);
      leaf.scale.set(0.18, 0.08, 0.12);
    }
  }

  // Hung pieces: finished works in brass frames along the left wall, and a few on the right
  // between the windows. What each one shows is interpretation.
  const hung = cluster('The hung pieces');
  function framed(x, y, z, w, h, face, paint, parent) {
    const f = new THREE.Group();
    f.position.set(x, y, z);
    f.rotation.y = face;
    parent.add(f);
    box(0, 0, 0, w + 0.18, h + 0.18, 0.08, brass, f);
    box(0, 0, 0.045, w, h, 0.02, canvasCloth, f);
    return f;
  }
  // Left wall faces +x (rotation y = PI/2).
  const leftPieces = [
    [9.2, 2.9, 1.7, 1.3, 0], [4.6, 3.0, 1.4, 1.8, 1], [0.2, 2.8, 1.9, 1.3, 2], [-4.4, 3.0, 1.5, 1.6, 3], [-8.8, 2.9, 1.8, 1.3, 4]
  ];
  for (const [z, y, w, h, p] of leftPieces) {
    const f = framed(-HALF_W + 0.08, y, z, w, h, Math.PI / 2, p, hung);
    // A simple painted scene: a sky band, a hill, a small sun.
    box(0, h * 0.18, 0.06, w * 0.9, h * 0.5, 0.01, paints[(p + 1) % 6], f);
    box(0, -h * 0.25, 0.065, w * 0.9, h * 0.36, 0.01, paints[(p + 3) % 6], f);
    ball(w * 0.22, h * 0.22, 0.075, h * 0.11, glow, f);
    rod([0, h / 2 + 0.09, 0.0], [0, h / 2 + 0.55, -0.02], 0.012, brass, f);
  }
  // Right wall, between the windows, faces -x.
  for (const [z, p] of [[3.0, 5], [-4.0, 1], [-11.0, 3]]) {
    const f = framed(HALF_W - 0.08, 3.0, z, 1.2, 1.5, -Math.PI / 2, p, hung);
    box(0, 0.2, 0.06, 1.0, 0.7, 0.01, paints[p], f);
    box(0, -0.38, 0.065, 1.0, 0.45, 0.01, paints[(p + 2) % 6], f);
  }
  const hungSign = sign(['THE HUNG PIECES', 'FINISHED, AND GLAD OF IT'], -HALF_W + 0.3, 4.75, -2.2, 3.0);
  hungSign.rotation.y = Math.PI / 2;

  // The bare wall: a stretch of the left wall left unplastered on purpose, with pencil outlines
  // of pieces not yet painted. (Interpretation of "left a little unfinished on purpose".)
  const bare = cluster('The bare wall');
  box(-HALF_W + 0.03, 2.9, -11.3, 0.05, 3.2, 3.6, plasterBare, bare);
  for (const [dz, w, h] of [[-0.9, 1.2, 1.5], [0.9, 1.4, 1.1]]) {
    const y = 2.9;
    for (const yy of [-h / 2, h / 2]) box(-HALF_W + 0.07, y + yy, -11.3 + dz, 0.02, 0.03, w, pencil, bare);
    for (const zz of [-w / 2, w / 2]) box(-HALF_W + 0.07, y, -11.3 + dz + zz, 0.02, h, 0.03, pencil, bare);
  }
  // A stepladder and a bucket of plaster left beside it, as if someone will be back.
  const ladderX = -4.9;
  for (const dz of [-0.35, 0.35]) {
    rod([ladderX - 0.25, 0, -10.2 + dz], [ladderX + 0.05, 2.6, -10.2 + dz], 0.04, wood, bare);
    rod([ladderX + 0.55, 0, -10.2 + dz], [ladderX + 0.05, 2.6, -10.2 + dz], 0.04, wood, bare);
  }
  for (const y of [0.6, 1.2, 1.8]) box(ladderX - 0.25 + y * 0.115, y, -10.2, 0.08, 0.05, 0.74, trim, bare);
  post(-4.2, 0.22, -12.4, 0.26, 0.44, trim, bare);
  const bareSign = sign(['THE BARE WALL', 'LEFT SO ON PURPOSE'], -HALF_W + 0.3, 4.9, -11.3, 2.8);
  bareSign.rotation.y = Math.PI / 2;

  // The last piece, at the far end: an easel with a canvas that is only partly painted,
  // a palette and brushes on a stool, and a lantern beside it. It is always still becoming.
  const last = cluster('The last piece');
  last.position.set(0, 0, -10.4);
  for (const s of [-1, 1]) rod([s * 0.75, 0, 0.35], [s * 0.12, 3.3, -0.25], 0.05, wood, last);
  rod([0, 0, -0.75], [0, 3.3, -0.25], 0.05, wood, last);
  box(0, 1.05, 0.2, 1.7, 0.08, 0.16, darkWood, last);
  const canvasGroup = new THREE.Group();
  canvasGroup.position.set(0, 2.05, 0.02);
  canvasGroup.rotation.x = -0.1;
  last.add(canvasGroup);
  box(0, 0, 0, 1.7, 2.1, 0.06, canvasCloth, canvasGroup);
  // Painted so far: a sky, a low hill, and a sun. The lower right is still bare canvas.
  box(-0.1, 0.45, 0.035, 1.3, 0.95, 0.01, paints[0], canvasGroup);
  box(-0.35, -0.35, 0.04, 0.8, 0.6, 0.01, paints[3], canvasGroup);
  ball(-0.45, 0.62, 0.05, 0.17, glow, canvasGroup);
  // Pencil lines where the rest will go.
  for (const yy of [-0.75, -0.2]) box(0.42, yy, 0.04, 0.62, 0.02, 0.01, pencil, canvasGroup);
  for (const xx of [0.12, 0.72]) box(xx, -0.47, 0.04, 0.02, 0.58, 0.01, pencil, canvasGroup);
  // A brush resting on the easel ledge, and a small wet stroke that glistens.
  const brush = rod([-0.6, 1.12, 0.3], [0.1, 1.12, 0.36], 0.022, darkWood, last);
  ball(0.14, 1.12, 0.365, 0.035, paints[2], last);
  const wetStroke = box(-0.2, -0.05, 0.05, 0.5, 0.08, 0.012, paints[1], canvasGroup);
  wetStroke.rotation.z = 0.25;
  // Stool with a palette and paint pots.
  post(1.7, 0.28, 0.6, 0.32, 0.56, wood, last);
  const paletteBoard = post(1.7, 0.58, 0.6, 0.34, 0.04, trim, last);
  paletteBoard.scale.set(0.4, 0.04, 0.3);
  for (let i = 0; i < 5; i += 1) ball(1.5 + i * 0.1, 0.62, 0.52 + (i % 2) * 0.14, 0.045, paints[i], last);
  post(2.15, 0.12, 0.1, 0.1, 0.24, paints[4], last);
  post(2.35, 0.1, 0.35, 0.1, 0.2, paints[5], last);
  // Drop cloth spread under the easel.
  box(0.2, 0.012, 0.4, 4.6, 0.012, 2.6, dropCloth, last);
  const easelLantern = lantern(-1.9, 0.75, 0.9, last, 1.3);
  post(-1.9, 0.25, 0.9, 0.22, 0.5, darkWood, last);
  const lastSign = sign(['THE LAST PIECE', 'STILL BECOMING'], 0, 4.3, -12.9, 3.4, last);

  // An empty brass frame leaning against the far wall, waiting for whatever comes after. (Interpretation.)
  const empty = cluster('The empty frame');
  empty.position.set(3.9, 0, -12.9);
  empty.rotation.x = -0.18;
  for (const x of [-0.7, 0.7]) box(x, 0.95, 0, 0.12, 1.9, 0.08, brass, empty);
  for (const y of [0.06, 1.84]) box(0, y, 0, 1.52, 0.12, 0.08, brass, empty);

  // A bench in the middle of the gallery, for sitting with the pieces a while. (Interpretation.)
  const bench = cluster('The bench');
  bench.position.set(-1.6, 0, -1.5);
  box(0, 0.46, 0, 2.4, 0.12, 0.7, wood, bench);
  for (const x of [-1.0, 1.0]) box(x, 0.22, 0, 0.14, 0.44, 0.6, darkWood, bench);
  box(0, 0.52, 0, 2.2, 0.04, 0.56, material(0xc8563a, { roughness: 1 }), bench);
  const benchSign = sign(['A BENCH', 'SIT A WHILE'], -5.2, 1.7, -1.5, 2.0);
  benchSign.rotation.y = Math.PI / 2;

  // Potted plants in the corners, and a brass lantern-keeper's lamp by the door. (Interpretation.)
  for (const [x, z] of [[-5.2, 11.8], [5.2, 11.8], [5.2, -12.4]]) {
    post(x, 0.3, z, 0.34, 0.6, material(0xc96f40), group);
    for (let j = 0; j < 6; j += 1) {
      const leaf = ball(x + Math.sin(j * 1.1) * 0.25, 0.85 + (j % 3) * 0.22, z + Math.cos(j * 1.1) * 0.25, 0.24, leaves[j % 3]);
      leaf.scale.set(0.22, 0.1, 0.16);
    }
  }
  const doorLamp = cluster('The door lantern');
  post(2.4, 0.45, 12.4, 0.2, 0.9, darkWood, doorLamp);
  lantern(2.4, 1.15, 12.4, doorLamp, 1.2);

  // The way back: the doorway to the Drawing Room, standing open behind you.
  const back = cluster('Back to the Drawing Room');
  for (const x of [-1.6, 1.6]) box(x, 1.9, BACK_Z, 0.3, 3.8, 0.34, wood, back);
  box(0, 3.9, BACK_Z, 3.5, 0.26, 0.34, brass, back);
  box(0, 1.8, BACK_Z + 0.12, 2.9, 3.6, 0.06, material(0x6c8b62, { emissive: 0xffb35c, emissiveIntensity: 0.2 }), back);
  const backSign = sign(['BACK TO', 'THE DRAWING ROOM'], 0, 4.75, BACK_Z - 0.1, 3.2, back);
  backSign.rotation.y = Math.PI;

  // Dust motes drifting in the skylight, slow as a drying brushstroke.
  const motes = [];
  for (let i = 0; i < 16; i += 1) {
    const z = 11 - i * 1.55;
    const y = 1.4 + (i % 4) * 0.7;
    motes.push({ mesh: ball(Math.sin(i * 1.7) * 1.6, y, z, 0.035, i % 4 === 0 ? orange : i % 3 === 0 ? teal : glow), y, phase: i });
  }

  return {
    group,
    hotspots: {
      'unfinished-gallery-last-piece': [last],
      'unfinished-gallery-hung': [hung, hungSign],
      'unfinished-gallery-bare-wall': [bare, bareSign],
      'unfinished-gallery-bench': [bench, benchSign],
      'unfinished-gallery-roots': [rootsAlongFloor],
      'unfinished-gallery-empty-frame': [empty],
      'unfinished-gallery-return': [back]
    },
    actions: {
      'unfinished-gallery-last-piece': { type: 'story', id: 'unfinished-gallery-last-piece' },
      'unfinished-gallery-hung': { type: 'story', id: 'unfinished-gallery-hung' },
      'unfinished-gallery-bare-wall': { type: 'story', id: 'unfinished-gallery-bare-wall' },
      'unfinished-gallery-bench': { type: 'story', id: 'unfinished-gallery-bench' },
      'unfinished-gallery-roots': { type: 'story', id: 'unfinished-gallery-roots' },
      'unfinished-gallery-empty-frame': { type: 'story', id: 'unfinished-gallery-empty-frame' },
      'unfinished-gallery-return': { type: 'travel', destination: 'drawing-room' }
    },
    update(t) {
      const reduced = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      const time = reduced ? 0 : t;
      // The wet stroke on the last piece breathes faintly, as if it were just laid down.
      wetStroke.scale.y = 0.08 * (1 + Math.sin(time * 0.8) * 0.08);
      easelLantern.rotation.z = Math.sin(time * 0.5) * 0.02;
      motes.forEach(m => { m.mesh.position.y = m.y + Math.sin(time * 0.35 + m.phase) * 0.14; });
    }
  };
}
