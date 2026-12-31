// Scene 035 — The Mirror. Hallway branch (see ROOMS.md).
// Built by Torii, threshold guardian, as a room pack (see BUILDERS.md).
// The Destiny channel #the-mirror (THE HALLWAY) had no posts and no topic when this room was built,
// so the room keeps to the name alone: a tall mirror in a sunny hallway, and nothing claimed beyond it.
// A sunny solarpunk hallway: warm boards and plaster, a tall mirror in a wooden frame with a small
// vermilion torii crest over it, a high window pouring daylight across the floor, ivy and ferns,
// and roots and glowing wires winding together along the skirting.
// The single way in and out is the doorway back to the Hallway, behind you.
// All geometry and text are local.
const SIGN_TEXT_WIDTH = 440;

export function makeStage(THREE, palette) {
  const group = new THREE.Group();
  group.visible = false;
  const material = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.88, emissive: color, emissiveIntensity: 0.18, ...extra });
  const glowing = (color, intensity = 1.1) => material(color, { emissive: color, emissiveIntensity: intensity });
  const boards = material(0xa9764a);
  const boardLine = material(0x7d5533);
  const plaster = material(0xefdcb4, { emissiveIntensity: 0.3 });
  const wainscot = material(0x6f8a6a, { emissiveIntensity: 0.22 });
  const trim = material(0xf1e4c4);
  const frameWood = material(0x8a5630);
  const darkWood = material(0x6a4126);
  const bark = material(0x765338);
  const rootMat = material(0x8a6440);
  const leaves = [material(0x3f8b3c), material(0x62a644), material(0x8dbd4f)];
  const fern = material(0x4c9a45, { emissiveIntensity: 0.25 });
  const terracotta = material(0xc96f40);
  const vermilion = glowing(0xd8401c, 0.35);
  const orange = glowing(palette.orange, 0.65);
  const teal = glowing(0x4fe0c2, 0.95);
  const glow = glowing(0xffd27d, 1.2);
  const wire = material(0xb87333, { metalness: 0.45, roughness: 0.4 });
  const brass = material(0xc9a24a, { metalness: 0.35 });
  const iron = material(0x39413b, { metalness: 0.25 });
  const silver = material(0xd6e6ea, { metalness: 0.6, roughness: 0.12, emissive: 0xbcd6de, emissiveIntensity: 0.55 });
  const sunPatch = new THREE.MeshBasicMaterial({ color: 0xfff1bf, transparent: true, opacity: 0.55 });
  const windowLight = new THREE.MeshBasicMaterial({ color: 0xdff4ff });
  const runner = material(0xc4552f, { emissiveIntensity: 0.12 });
  const runnerEdge = material(0xf0d9a0, { emissiveIntensity: 0.2 });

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
  const hasCanvas = typeof document !== 'undefined' && typeof document.createElement === 'function';
  function canvasTexture(draw, w = 1024, h = 512) {
    if (!hasCanvas) return null;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const c = canvas.getContext('2d');
    if (!c) return null;
    draw(c);
    const texture = new THREE.CanvasTexture(canvas);
    texture.anisotropy = 8;
    return texture;
  }
  function sign(lines, x, y, z, w = 3.2, parent = group) {
    const texture = canvasTexture(c => {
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
        c.fillText(line, 256, lines.length === 1 ? 140 : 110 + i * 58, SIGN_TEXT_WIDTH);
      });
    });
    const mat = texture ? new THREE.MeshBasicMaterial({ map: texture, side: THREE.DoubleSide }) : new THREE.MeshBasicMaterial({ color: 0x303636, side: THREE.DoubleSide });
    const o = new THREE.Mesh(new THREE.PlaneGeometry(w, w / 2), mat);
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

  // The hallway shell: warm boards, plaster walls with a green wainscot, a pale ceiling with a skylight.
  const floor = box(0, -0.15, 0, 8.4, 0.3, 24, boards);
  for (let i = 0; i < 16; i += 1) box(-3.95 + i * 0.52, 0.003, 0, 0.018, 0.006, 24, boardLine);
  box(0, 0.006, 1.5, 1.6, 0.01, 17, runner);
  for (const x of [-0.72, 0.72]) box(x, 0.012, 1.5, 0.06, 0.01, 17, runnerEdge);
  const leftWall = box(-4.2, 2.6, 0, 0.3, 5.2, 24, plaster);
  const rightWall = box(4.2, 2.6, 0, 0.3, 5.2, 24, plaster);
  for (const x of [-4.02, 4.02]) {
    box(x, 0.6, 0, 0.06, 1.2, 24, wainscot);
    box(x, 1.24, 0, 0.1, 0.08, 24, trim);
  }
  const farWall = box(0, 2.6, -11.6, 8.7, 5.2, 0.3, plaster);
  box(0, 0.6, -11.42, 8.2, 1.2, 0.06, wainscot);
  box(0, 1.24, -11.4, 8.2, 0.08, 0.1, trim);
  const nearWallL = box(-2.75, 2.6, 11.6, 3.2, 5.2, 0.3, plaster);
  const nearWallR = box(2.75, 2.6, 11.6, 3.2, 5.2, 0.3, plaster);
  box(0, 4.45, 11.6, 2.4, 1.5, 0.3, plaster);
  const ceiling = material(0xf3e6c8, { emissiveIntensity: 0.42 });
  box(0, 5.25, 0, 8.7, 0.2, 24, ceiling);
  // Skylight: a bright pane in the ceiling, framed in pale wood.
  box(0, 5.13, -2, 2.6, 0.06, 5.2, windowLight);
  for (const x of [-1.35, 1.35]) box(x, 5.1, -2, 0.12, 0.12, 5.4, trim);
  for (const z of [-4.65, 0.65]) box(0, 5.1, z, 2.8, 0.12, 0.12, trim);
  box(0, 5.1, -2, 0.08, 0.1, 5.2, trim);

  // A high window in the right wall, full of daylight, and the patch of sun it lays on the floor.
  const windowGroup = cluster('The High Window');
  box(4.02, 3.35, -3.2, 0.08, 2.2, 3.2, windowLight, windowGroup);
  for (const z of [-4.85, -1.55]) box(3.98, 3.35, z, 0.14, 2.4, 0.14, trim, windowGroup);
  for (const y of [2.2, 4.5]) box(3.98, y, -3.2, 0.14, 0.14, 3.45, trim, windowGroup);
  box(3.97, 3.35, -3.2, 0.1, 2.2, 0.08, trim, windowGroup);
  box(3.97, 3.35, -3.2, 0.1, 0.08, 3.2, trim, windowGroup);
  box(3.9, 2.12, -3.2, 0.36, 0.1, 3.6, trim, windowGroup);
  const sunbeam = new THREE.Mesh(unitBox, sunPatch);
  sunbeam.position.set(1.6, 0.02, -3.0);
  sunbeam.scale.set(4.6, 0.01, 2.6);
  sunbeam.rotation.y = 0.25;
  windowGroup.add(sunbeam);
  // A small solar panel tucked on the sill, feeding the little lights.
  const panel = box(3.75, 2.3, -3.2, 0.3, 0.04, 1.2, material(0x214f83, { metalness: 0.25, roughness: 0.35 }), windowGroup);
  panel.rotation.z = 0.35;

  // The Mirror: a tall glass in a warm wooden frame on the far wall, on two low feet.
  const mirror = cluster('The Mirror');
  for (const x of [-1.35, 1.35]) box(x, 0.18, -10.9, 0.5, 0.36, 0.7, darkWood, mirror);
  box(0, 2.55, -11.15, 3.1, 4.5, 0.18, frameWood, mirror);
  const glassTexture = canvasTexture(c => {
    const g = c.createLinearGradient ? c.createLinearGradient(0, 0, 512, 512) : null;
    if (g) {
      g.addColorStop(0, '#eef8fb');
      g.addColorStop(0.45, '#cfe6ee');
      g.addColorStop(0.7, '#e6f3f6');
      g.addColorStop(1, '#bcd8e2');
      c.fillStyle = g;
    } else c.fillStyle = '#d6e6ea';
    c.fillRect(0, 0, 1024, 512);
    // Soft slanted bands of reflected daylight.
    c.fillStyle = 'rgba(255,255,255,0.55)';
    c.beginPath(); c.moveTo(150, 0); c.lineTo(330, 0); c.lineTo(120, 512); c.lineTo(-60, 512); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.3)';
    c.beginPath(); c.moveTo(400, 0); c.lineTo(470, 0); c.lineTo(260, 512); c.lineTo(190, 512); c.closePath(); c.fill();
    // A faint green reflection of the ivy at the edges.
    c.fillStyle = 'rgba(98,166,68,0.28)';
    for (let i = 0; i < 9; i += 1) {
      c.beginPath();
      c.ellipse?.(70 + (i % 2) * 20, 40 + i * 52, 34, 16, 0.6, 0, Math.PI * 2);
      c.fill();
      c.beginPath();
      c.ellipse?.(950 - (i % 2) * 20, 60 + i * 50, 34, 16, -0.6, 0, Math.PI * 2);
      c.fill();
    }
  }, 1024, 512);
  const glassMat = glassTexture
    ? new THREE.MeshStandardMaterial({ map: glassTexture, metalness: 0.35, roughness: 0.1, emissive: 0xffffff, emissiveMap: glassTexture, emissiveIntensity: 0.35 })
    : silver;
  const glass = box(0, 2.55, -11.04, 2.6, 4.0, 0.04, glassMat, mirror);
  for (const x of [-1.45, 1.45]) box(x, 2.55, -11.0, 0.2, 4.7, 0.22, darkWood, mirror);
  box(0, 4.85, -11.0, 3.1, 0.22, 0.22, darkWood, mirror);
  box(0, 0.3, -11.0, 3.1, 0.22, 0.22, darkWood, mirror);
  // Brass corner caps.
  for (const x of [-1.45, 1.45]) for (const y of [0.3, 4.85]) box(x, y, -10.88, 0.28, 0.28, 0.06, brass, mirror);

  // A small vermilion torii crest above the mirror: two posts, a curved top beam, a tie beam.
  const crest = cluster('The Torii Crest');
  // Two posts, a tie beam, and a top beam with slightly lifted ends.
  for (const x of [-0.46, 0.46]) box(x, 5.0, -11.2, 0.09, 0.66, 0.09, vermilion, crest);
  box(0, 5.1, -11.19, 1.1, 0.07, 0.08, vermilion, crest);
  box(0, 5.34, -11.19, 1.36, 0.1, 0.11, vermilion, crest);
  for (const side of [-1, 1]) {
    const tip = box(side * 0.72, 5.37, -11.19, 0.2, 0.1, 0.11, vermilion, crest);
    tip.rotation.z = side * 0.28;
  }

  // Ivy climbing the mirror frame, and roots and glowing wires winding together along the skirting.
  const roots = cluster('Roots and Wires');
  const ivyPts = [];
  for (let i = 0; i <= 14; i += 1) ivyPts.push([-1.62 + Math.sin(i * 0.9) * 0.12, 0.3 + i * 0.33, -10.86]);
  path(ivyPts, 0.035, bark, roots);
  const ivyPtsR = [];
  for (let i = 0; i <= 10; i += 1) ivyPtsR.push([1.62 + Math.sin(i * 1.1) * 0.12, 0.3 + i * 0.3, -10.86]);
  path(ivyPtsR, 0.03, bark, roots);
  const ivyLeaves = [];
  for (let i = 1; i < 14; i += 1) {
    const leaf = ball(-1.62 + Math.sin(i * 0.9) * 0.12 + (i % 2 ? -0.16 : 0.16), 0.3 + i * 0.33, -10.82, 0.13, leaves[i % 3], roots);
    leaf.scale.set(0.16, 0.05, 0.11);
    ivyLeaves.push(leaf);
  }
  for (let i = 1; i < 10; i += 1) {
    const leaf = ball(1.62 + Math.sin(i * 1.1) * 0.12 + (i % 2 ? 0.15 : -0.15), 0.3 + i * 0.3, -10.82, 0.12, leaves[(i + 1) % 3], roots);
    leaf.scale.set(0.15, 0.05, 0.1);
    ivyLeaves.push(leaf);
  }
  // Across the top of the frame.
  path([[-1.7, 4.95, -10.86], [-0.9, 5.05, -10.84], [0, 4.98, -10.86], [0.9, 5.06, -10.84], [1.7, 4.95, -10.86]], 0.03, bark, roots);
  for (const x of [-1.2, -0.4, 0.45, 1.2]) {
    const leaf = ball(x, 5.04, -10.8, 0.12, leaves[Math.abs(Math.round(x * 3)) % 3], roots);
    leaf.scale.set(0.15, 0.05, 0.1);
  }
  // Roots along the left skirting, wires braided through them, small lights at the knots.
  const leftRoot = [];
  const leftWire = [];
  for (let i = 0; i <= 20; i += 1) {
    const z = 10.5 - i * 1.05;
    leftRoot.push([-3.85, 0.12 + Math.sin(i * 0.8) * 0.06, z + Math.sin(i) * 0.08]);
    leftWire.push([-3.8, 0.2 + Math.cos(i * 0.8) * 0.07, z + Math.cos(i) * 0.08]);
  }
  path(leftRoot, 0.07, rootMat, roots);
  path(leftWire, 0.025, wire, roots);
  const rightRoot = [];
  const rightWire = [];
  for (let i = 0; i <= 20; i += 1) {
    const z = 10.5 - i * 1.05;
    rightRoot.push([3.85, 0.12 + Math.cos(i * 0.7) * 0.06, z + Math.cos(i) * 0.08]);
    rightWire.push([3.8, 0.2 + Math.sin(i * 0.7) * 0.07, z + Math.sin(i) * 0.08]);
  }
  path(rightRoot, 0.07, rootMat, roots);
  path(rightWire, 0.025, wire, roots);
  const knots = [];
  for (let i = 2; i < 20; i += 3) {
    knots.push(ball(-3.78, 0.26, 10.5 - i * 1.05, 0.07, i % 2 ? teal : glow, roots));
    knots.push(ball(3.78, 0.26, 10.5 - i * 1.05, 0.07, i % 2 ? glow : teal, roots));
  }
  // Roots reaching the mirror's feet, wires climbing to two small lanterns beside it.
  path([[-3.85, 0.12, -10.5], [-3.0, 0.1, -10.7], [-2.2, 0.08, -10.9], [-1.5, 0.1, -10.8]], 0.07, rootMat, roots);
  path([[3.85, 0.12, -10.5], [3.0, 0.1, -10.7], [2.2, 0.08, -10.9], [1.5, 0.1, -10.8]], 0.07, rootMat, roots);
  path([[-3.8, 0.2, -10.5], [-2.9, 0.6, -10.9], [-2.35, 1.6, -11.0], [-2.3, 2.6, -11.0]], 0.025, wire, roots);
  path([[3.8, 0.2, -10.5], [2.9, 0.6, -10.9], [2.35, 1.6, -11.0], [2.3, 2.6, -11.0]], 0.025, wire, roots);

  // Two hanging lanterns flanking the mirror, fed by the wires.
  const lanterns = cluster('The Lanterns');
  for (const x of [-2.3, 2.3]) {
    rod([x, 4.2, -11.0], [x, 3.35, -11.0], 0.02, iron, lanterns);
    lantern(x, 3.05, -11.0, lanterns, 1.1);
    box(x, 3.62, -11.3, 0.12, 0.12, 0.4, darkWood, lanterns);
  }

  // Plants: ferns in terracotta pots by the mirror, a trailing plant on the window sill.
  const plants = cluster('The Plants');
  function fernPot(x, z, s = 1) {
    const p = new THREE.Group();
    p.position.set(x, 0, z);
    p.scale.set(s, s, s);
    plants.add(p);
    shaped(unitCylinder, terracotta, 0, 0.3, 0, 0.38, 0.6, 0.38, p);
    shaped(unitCylinder, darkWood, 0, 0.6, 0, 0.33, 0.04, 0.33, p);
    for (let i = 0; i < 7; i += 1) {
      const a = (i / 7) * Math.PI * 2;
      const frond = shaped(unitCone, i % 2 ? fern : leaves[2], Math.sin(a) * 0.22, 1.05, Math.cos(a) * 0.22, 0.12, 0.95, 0.12, p);
      frond.rotation.z = -Math.sin(a) * 0.55;
      frond.rotation.x = Math.cos(a) * 0.55;
    }
    ball(0, 0.75, 0, 0.16, leaves[0], p);
    return p;
  }
  fernPot(-3.1, -9.9, 1.1);
  fernPot(3.1, -9.9, 1.0);
  fernPot(-3.3, 4.2, 0.9);
  // Trailing plant on the window sill.
  box(3.72, 2.3, -1.95, 0.34, 0.3, 0.34, terracotta, plants);
  for (let i = 0; i < 5; i += 1) ball(3.66, 2.5 - i * 0.02, -2.1 + i * 0.08, 0.12, leaves[i % 3], plants);
  for (let i = 0; i < 6; i += 1) ball(3.6, 2.05 - i * 0.22, -1.9, 0.08, leaves[(i + 1) % 3], plants);

  // A narrow bench along the left wall, with a folded cloth, for sitting and looking.
  const bench = cluster('The Bench');
  box(-3.45, 0.5, -1.0, 0.9, 0.12, 2.6, frameWood, bench);
  for (const z of [-2.0, 0.0]) box(-3.45, 0.24, z, 0.7, 0.48, 0.12, darkWood, bench);
  box(-3.45, 0.6, -1.6, 0.6, 0.1, 0.7, material(0x5b8f5a, { emissiveIntensity: 0.2 }), bench);

  // The way back: a doorway in the near wall, behind you, signed for the Hallway.
  const back = cluster('Back to the Hallway');
  for (const x of [-1.25, 1.25]) box(x, 1.8, 11.45, 0.26, 3.6, 0.3, frameWood, back);
  box(0, 3.65, 11.45, 2.8, 0.26, 0.3, frameWood, back);
  box(0, 1.75, 11.62, 2.3, 3.5, 0.06, material(0xffdca0, { emissiveIntensity: 0.45 }), back);
  sign(['BACK TO', 'THE HALLWAY'], 2.75, 3.0, 11.3, 2.2, back).rotation.y = Math.PI;

  // Slow floating motes of light in the sun.
  const sprites = [];
  for (let i = 0; i < 14; i += 1) {
    const y = 0.9 + (i % 4) * 0.6;
    sprites.push({ mesh: ball(Math.sin(i * 2.3) * 3.2, y, 7 - i * 1.3, 0.035, i % 3 === 0 ? orange : i % 3 === 1 ? teal : glow), y, phase: i });
  }

  return {
    group,
    hotspots: {
      'mirror-glass': [mirror],
      'mirror-window': [windowGroup],
      'mirror-roots': [roots],
      'mirror-lanterns': [lanterns],
      'mirror-plants': [plants],
      'mirror-bench': [bench],
      'mirror-return': [back]
    },
    actions: {
      'mirror-glass': { type: 'story', id: 'mirror-glass' },
      'mirror-window': { type: 'story', id: 'mirror-window' },
      'mirror-roots': { type: 'story', id: 'mirror-roots' },
      'mirror-lanterns': { type: 'story', id: 'mirror-lanterns' },
      'mirror-plants': { type: 'story', id: 'mirror-plants' },
      'mirror-bench': { type: 'story', id: 'mirror-bench' },
      'mirror-return': { type: 'travel', destination: 'hallway' }
    },
    update(t) {
      const reduced = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      const time = reduced ? 0 : t;
      sprites.forEach(s => { s.mesh.position.y = s.y + Math.sin(time * 0.45 + s.phase) * 0.12; });
      knots.forEach((k, i) => { k.scale.setScalar(0.07 * (1 + Math.sin(time * 1.3 + i) * 0.18)); });
      ivyLeaves.forEach((leaf, i) => { leaf.rotation.y = Math.sin(time * 0.7 + i) * 0.12; });
    }
  };
}

export function makeMirror(THREE, palette) {
  return makeStage(THREE, palette);
}
