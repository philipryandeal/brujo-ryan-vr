// Scene 026 — The Rocking Chair. The Front Porch's only branch: sit, look out, and go on when ready.
// Built by Nettle (Goblin Keeper) from the house-spine brief and Ryan's painting of the Rocking Chair.
// A sunny solarpunk porch: a wooden rocking chair with a patchwork quilt, tea and lanterns, roots and
// glowing wires, and a view over a green valley with greenhouses and wind turbines.
// The single way in and out is the doorway to the Front Porch behind you.
// All geometry and text are local.
const SIGN_TEXT_WIDTH = 440;

export function makeRockingChair(THREE, palette) {
  const group = new THREE.Group();
  group.visible = false;
  const material = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.88, emissive: color, emissiveIntensity: 0.24, ...extra });
  const glowing = (color, intensity = 1.1) => material(color, { emissive: color, emissiveIntensity: intensity });
  const wood = material(0xa56c3d);
  const darkWood = material(0x79502f);
  const bark = material(0x765338);
  const trim = material(0xe8d7b2);
  const plaster = material(0xf0dfbb);
  const lawn = material(0x78ad45);
  const leaves = [material(0x3f8b3c), material(0x62a644), material(0x8dbd4f)];
  const hills = [material(0x72ad59), material(0x579c77), material(0x6f9d91), material(0x86b5b0)];
  const terracotta = material(0xc96f40);
  const cream = material(0xf3e5bd);
  const orange = glowing(palette.orange, 0.65);
  const teal = glowing(0x4fe0c2, 0.95);
  const glow = glowing(0xffd27d, 1.2);
  const iron = material(0x39413b, { metalness: 0.25 });
  const brass = material(0xc9a24a, { metalness: 0.35 });
  const water = material(0x45b8c2, { emissiveIntensity: 0.45, roughness: 0.3 });
  const foam = material(0xe6f7ed);
  const solar = material(0x214f83, { metalness: 0.25, roughness: 0.35 });
  const marigold = material(0xf5a51e);
  const lavender = material(0x8d6cc4);
  const cloud = new THREE.MeshBasicMaterial({ color: 0xfffbf0, fog: false });
  const glass = material(0xc5eee0, { transparent: true, opacity: 0.48, roughness: 0.2 });

  // Small shared geometries keep this garden porch light on phones.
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
    return l;
  }
  function solarPanel(x, y, z, w, d, parent = group) {
    const p = new THREE.Group();
    p.position.set(x, y, z);
    p.rotation.z = -0.2;
    parent.add(p);
    box(0, 0, 0, w, 0.07, d, trim, p);
    box(0, 0.045, 0, w - 0.08, 0.035, d - 0.08, solar, p);
    for (let i = 1; i < 4; i += 1) box(-w / 2 + i * w / 4, 0.07, 0, 0.025, 0.015, d - 0.08, trim, p);
    box(0, 0.07, 0, w - 0.08, 0.015, 0.025, trim, p);
    return p;
  }

  // Warm floorboards and a roof that shelters the chair, then opens to the sunny sky.
  box(15, -0.65, -20, 150, 0.5, 160, lawn);
  box(0, -0.15, -0.5, 11, 0.3, 27, wood);
  for (let i = 0; i < 22; i += 1) box(-5.25 + i * 0.5, 0.003, -0.5, 0.018, 0.006, 27, darkWood);
  box(-5.6, 2.65, -0.5, 0.6, 5.3, 27, plaster);
  const ceiling = material(0xc99560, { emissiveIntensity: 0.55 });
  box(-2.0, 4.35, 6.5, 7.8, 0.2, 15, ceiling);
  box(-2.0, 4.52, 6.5, 8, 0.16, 15, terracotta);
  for (const z of [11.5, 6.5, 1.5, -3.5, -8.5, -13.2]) {
    box(0, 4.15, z, 10.8, 0.2, 0.25, darkWood);
    for (const s of [-1, 1]) {
      post(s * 5.2, 2.1, z, 0.17, 4.2, wood);
      rod([s * 5.2, 3.1, z], [s * 4.1, 4.15, z], 0.09, wood);
    }
  }
  for (const x of [-5.2, -1.7, 1.7, 5.2]) box(x, 4.25, -7, 0.15, 0.16, 13, wood);
  solarPanel(-2.8, 4.85, 1.0, 2.8, 3.5);
  solarPanel(1.4, 4.85, -1.4, 2.8, 3.5);

  // The garden-side railing and the far railing hold the porch; there is no door beyond them.
  box(5.2, 1.08, -0.8, 0.16, 0.13, 25, wood);
  box(5.2, 0.2, -0.8, 0.1, 0.1, 25, wood);
  for (let i = 0; i < 26; i += 1) box(5.2, 0.63, 11.5 - i, 0.07, 0.9, 0.07, wood);
  box(0, 1.08, -13.2, 10.5, 0.13, 0.16, wood);
  box(0, 0.2, -13.2, 10.5, 0.1, 0.1, wood);
  for (let i = 0; i < 15; i += 1) box(-5.2 + i * 10.4 / 14, 0.63, -13.2, 0.07, 0.9, 0.07, wood);

  // Ivy, living roots and copper and turquoise wires grow together along the house wall.
  for (let i = 0; i < 5; i += 1) {
    const z0 = 10 - i * 5.4;
    const roots = [], copper = [], signal = [];
    for (let j = 0; j <= 10; j += 1) {
      const y = j * 0.42;
      const z = z0 + Math.sin(j * 0.65 + i) * 0.65;
      roots.push([-5.25, y, z]);
      copper.push([-5.13, y, z + 0.15]);
      signal.push([-5.12, y, z - 0.14]);
      if (j > 0) {
        const leaf = ball(-5.08, y, z + (j % 2 ? 0.3 : -0.3), 0.23, leaves[(i + j) % 3]);
        leaf.scale.set(0.07, 0.25, 0.17);
      }
    }
    path(roots, 0.12, bark);
    path(copper, 0.025, orange);
    path(signal, 0.022, teal);
  }
  const energy = cluster('Sun and roots');
  for (const [offset, mat, r] of [[0, bark, 0.11], [-0.2, orange, 0.035], [-0.34, teal, 0.03]]) {
    const pts = [];
    for (let j = 0; j <= 16; j += 1) {
      const z = 11.5 - j * 1.53;
      pts.push([4.85 + offset + Math.sin(j * 0.8) * 0.08, 0.04 + r / 2, z]);
    }
    path(pts, r, mat, energy);
  }
  path([[4.85, 0.08, -4], [5.0, 1.2, -3.5], [5.0, 2.7, -3.65], [5.0, 4.15, -3.5]], 0.045, teal, energy);
  path([[4.85, 0.08, 1.8], [5.0, 1.4, 1.5], [5.0, 2.8, 1.65], [5.0, 4.15, 1.5]], 0.035, orange, energy);

  // A wooden window in the warm plaster wall, behind the chair.
  box(-5.27, 2.15, -2.0, 0.1, 2.2, 1.7, darkWood);
  box(-5.2, 2.15, -2.0, 0.05, 1.94, 1.44, material(0x648c80));
  box(-5.15, 2.15, -2.0, 0.06, 2.0, 0.08, wood);
  for (const y of [1.65, 2.15, 2.65]) box(-5.15, y, -2.0, 0.06, 0.06, 1.5, wood);
  box(-5.08, 1.02, -2.0, 0.35, 0.12, 1.95, wood);

  // The Rocking Chair, angled toward the garden and the visitor, with a patchwork quilt.
  const chair = cluster('The Rocking Chair');
  chair.position.set(-1.55, 0, 3.0);
  chair.rotation.y = 0.62;
  const rocker = new THREE.Group();
  rocker.scale.set(1.18, 1.18, 1.18);
  chair.add(rocker);
  for (const s of [-1, 1]) {
    const x = s * 0.62;
    const curve = [];
    for (let j = 0; j <= 12; j += 1) {
      const z = -1.1 + j * 2.2 / 12;
      curve.push([x, 0.09 + 0.24 * Math.pow(z / 1.1, 2), z]);
    }
    path(curve, 0.075, darkWood, rocker);
    rod([x, 0.12, 0.55], [x, 1.13, 0.55], 0.065, wood, rocker);
    rod([x, 0.12, -0.52], [x * 1.04, 2.05, -0.78], 0.075, wood, rocker);
    ball(x * 1.04, 2.07, -0.78, 0.1, wood, rocker);
    box(s * 0.68, 1.13, 0.02, 0.17, 0.08, 1.35, wood, rocker);
    rod([x, 0.35, -0.5], [x, 0.35, 0.55], 0.04, wood, rocker);
  }
  box(0, 0.7, 0, 1.35, 0.12, 1.15, wood, rocker);
  for (const [y, z] of [[1.08, -0.6], [1.91, -0.76], [0.4, -0.5]]) box(0, y, z, 1.4, 0.14, 0.1, darkWood, rocker);
  for (let i = -2; i <= 2; i += 1) rod([i * 0.23, 0.74, -0.53], [i * 0.23, 1.9, -0.74], 0.035, wood, rocker);
  const patches = [material(0x4e7850), material(0xd58a3d), cream, material(0x9caf72), material(0xb9653c)];
  box(0, 1.39, -0.55, 0.96, 1.1, 0.09, patches[0], rocker).rotation.x = -0.16;
  for (let row = 0; row < 4; row += 1) for (let col = 0; col < 3; col += 1) {
    const p = box(-0.3 + col * 0.3, 1.0 + row * 0.26, -0.46 - row * 0.041, 0.27, 0.23, 0.035, patches[(row + col * 2) % 5], rocker);
    p.rotation.x = -0.16;
  }
  for (let row = 0; row < 3; row += 1) for (let col = 0; col < 3; col += 1) {
    box(-0.3 + col * 0.3, 0.79, -0.34 + row * 0.32, 0.29, 0.07, 0.31, patches[(row * 2 + col + 1) % 5], rocker);
  }
  for (let col = 0; col < 3; col += 1) {
    box(-0.3 + col * 0.3, 0.57, 0.61, 0.29, 0.4, 0.055, patches[(col + 2) % 5], rocker);
    for (let f = 0; f < 3; f += 1) box(-0.39 + col * 0.3 + f * 0.09, 0.32, 0.62, 0.035, 0.12, 0.035, cream, rocker);
  }

  // A little round table beside the chair holds tea and a lantern.
  const table = cluster('Tea table');
  table.position.set(-3.95, 0, 4.1);
  post(0, 0.88, 0, 0.7, 0.11, wood, table);
  for (let i = 0; i < 3; i += 1) {
    const a = i * Math.PI * 2 / 3;
    rod([Math.cos(a) * 0.52, 0, Math.sin(a) * 0.52], [Math.cos(a) * 0.38, 0.85, Math.sin(a) * 0.38], 0.07, darkWood, table);
  }
  lantern(-0.22, 1.23, -0.16, table, 1);
  post(0.25, 0.96, 0.2, 0.2, 0.035, cream, table);
  post(0.25, 1.08, 0.2, 0.12, 0.23, cream, table);
  post(0.25, 1.2, 0.2, 0.095, 0.012, darkWood, table);
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.025, 6, 12), cream);
  handle.position.set(0.39, 1.08, 0.2);
  table.add(handle);
  path([[-3.95, 0.04, 4.1], [-4.5, 0.04, 4.4], [-5.1, 0.04, 4.2]], 0.035, teal, table);

  // Honey, the hanging lantern, tends the light and hums to the roots.
  const hanging = cluster('Honey the lantern');
  hanging.position.set(2.15, 4.1, -1.2);
  post(0, -0.35, 0, 0.025, 0.7, iron, hanging);
  lantern(0, -1.05, 0, hanging, 1.25);
  rod([2.15, 4.12, -1.2], [2.15, 4.12, -3.5], 0.07, darkWood, hanging);

  // Marigolds, lavender and herbs in terracotta pots along the right railing.
  const garden = cluster('Railing flowers');
  for (let i = 0; i < 7; i += 1) {
    const z = 5.4 - i * 2.65;
    const x = 4.25;
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.32, 0.7, 12), terracotta);
    pot.position.set(x, 0.35, z);
    garden.add(pot);
    post(x, 0.7, z, 0.52, 0.12, terracotta, garden);
    post(x, 0.765, z, 0.43, 0.025, darkWood, garden);
    for (let j = 0; j < 5; j += 1) {
      const a = j * 2.4;
      const fx = x + Math.cos(a) * 0.25, fz = z + Math.sin(a) * 0.25;
      const fy = 1.0 + (j % 3) * 0.15;
      rod([x, 0.75, z], [fx, fy, fz], 0.025, leaves[0], garden);
      const leaf = ball((x + fx) / 2, (0.75 + fy) / 2, (z + fz) / 2, 0.16, leaves[j % 3], garden);
      leaf.scale.set(0.22, 0.1, 0.12);
      if (i % 3 === 0) ball(fx, fy, fz, 0.15, i === 3 ? marigold : leaves[2], garden);
      else if (i % 3 === 1) shaped(unitBall, lavender, fx, fy + 0.1, fz, 0.07, 0.24, 0.07, garden);
      else {
        ball(fx, fy, fz, 0.16, marigold, garden);
        ball(fx - 0.1, fy + 0.04, fz + 0.1, 0.065, orange, garden);
      }
    }
  }

  // The valley: rolling hills, a stream with small waterfalls, bridges, cottages and greenhouses.
  const valley = cluster('The sunny valley');
  for (let i = 0; i < 12; i += 1) {
    const x = -35 + i * 10;
    shaped(unitBall, hills[2 + i % 2], x, -3, -64 - (i % 3) * 5, 17, 13 + (i % 4) * 2, 12, valley);
  }
  for (let i = 0; i < 9; i += 1) {
    shaped(unitBall, hills[i % 2], -22 + i * 9, -3.5, -37 - (i % 2) * 5, 10, 6 + (i % 3), 10, valley);
  }
  const stream = [[18, -12], [12, -17], [8, -22], [12, -27], [9, -32], [4, -38], [7, -44], [3, -51]];
  for (let i = 1; i < stream.length; i += 1) {
    const a = stream[i - 1], b = stream[i];
    const segment = box((a[0] + b[0]) / 2, -0.20 + i * 0.012, (a[1] + b[1]) / 2, 4.5 - i * 0.25, 0.08, Math.hypot(b[0] - a[0], b[1] - a[1]) + 1.2, water, valley);
    segment.rotation.y = Math.atan2(b[0] - a[0], b[1] - a[1]);
  }
  // A broad spring-fed pool just beyond the far railing makes the water visible from the porch.
  shaped(unitBall, water, 5.5, -0.28, -17.5, 5.8, 0.08, 3.0, valley);
  shaped(unitBall, water, 12.0, -0.27, -16.0, 5.0, 0.08, 2.0, valley);
  for (let i = 0; i < 12; i += 1) {
    const a = i / 12 * Math.PI * 2;
    shaped(unitBall, material(0xb5ad91), 5.5 + Math.cos(a) * 5.8, -0.2, -17.5 + Math.sin(a) * 3.0, 0.35, 0.2, 0.3, valley);
  }
  box(8, 1.15, -32.4, 4.2, 2.7, 1.8, material(0x8a8b70), valley);
  box(8, 1.2, -31.45, 2.1, 2.5, 0.08, foam, valley);
  shaped(unitBall, water, 8, -0.3, -30.2, 2.6, 0.1, 2.0, valley);

  function bridge(x, z, angle) {
    const b = new THREE.Group();
    b.position.set(x, 0, z);
    b.rotation.y = angle;
    valley.add(b);
    const pts = [];
    for (let i = 0; i <= 8; i += 1) {
      const xx = -2.6 + i * 5.2 / 8;
      const yy = 0.1 + Math.sin(i / 8 * Math.PI) * 0.8;
      box(xx, yy, 0, 0.7, 0.13, 1.35, wood, b);
      pts.push([xx, yy + 0.65, 0.65]);
      if (i % 2 === 0) post(xx, yy + 0.32, 0.65, 0.05, 0.65, darkWood, b);
    }
    path(pts, 0.055, wood, b);
  }
  bridge(11.5, -17.5, -0.5);
  bridge(10.5, -26.5, 0.4);

  function cottage(x, z, s = 1) {
    const h = new THREE.Group();
    h.position.set(x, -0.35, z);
    h.scale.set(s, s, s);
    valley.add(h);
    box(0, 1.1, 0, 3, 2.2, 2.5, plaster, h);
    const roof = shaped(unitCone, terracotta, 0, 2.8, 0, 2.5, 1.5, 2.2, h);
    roof.rotation.y = Math.PI / 4;
    box(0, 0.7, 1.27, 0.65, 1.4, 0.05, darkWood, h);
    for (const xx of [-0.95, 0.95]) box(xx, 1.3, 1.27, 0.55, 0.65, 0.05, solar, h);
    const p = solarPanel(0, 2.65, 1.1, 1.3, 0.8, h);
    p.rotation.x = 0.55;
    p.rotation.z = 0;
  }
  cottage(-3, -21, 1.1);
  cottage(19, -20, 1.1);
  cottage(17, -30, 1.2);
  cottage(-9, -29, 1.3);
  cottage(1, -34, 1);
  cottage(25, -29, 1.4);

  for (const [x, z, r] of [[23, -16, 2.2], [0, -27, 1.8], [14, -37, 2.5]]) {
    const dome = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2), glass);
    dome.position.set(x, -0.3, z);
    valley.add(dome);
    for (let j = 0; j < 4; j += 1) {
      const a = j * Math.PI / 4;
      const pts = [];
      for (let k = 0; k <= 8; k += 1) {
        const t = k / 8 * Math.PI;
        pts.push([x + Math.cos(a) * Math.cos(t) * r, -0.3 + Math.sin(t) * r, z + Math.sin(a) * Math.cos(t) * r]);
      }
      path(pts, 0.035, trim, valley);
    }
    for (let j = 0; j < 3; j += 1) ball(x - r * 0.4 + j * r * 0.4, 0.1, z, r * 0.3, leaves[j], valley);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.07, 5, 20), trim);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(x, -0.25, z);
    valley.add(ring);
  }
  for (let i = 0; i < 26; i += 1) {
    const x = -13 + ((i * 17) % 43);
    const z = -16 - ((i * 7) % 25);
    if ((Math.abs(x - 9) < 4 && z > -30) || (z > -22 && x > -2 && x < 16)) continue;
    const h = 2 + (i % 4) * 0.65;
    post(x, h * 0.35, z, 0.16, h * 0.9, bark, valley);
    if (i % 3 === 0) shaped(unitBall, leaves[i % 3], x, h, z, 0.65, h * 0.8, 0.65, valley);
    else {
      ball(x, h, z, h * 0.43, leaves[i % 3], valley);
      ball(x + 0.6, h - 0.3, z + 0.2, h * 0.32, leaves[(i + 1) % 3], valley);
    }
  }

  const turbines = [];
  for (const [x, y, z, s] of [[-12, 1, -43, 1], [8, 2, -49, 1.2], [25, 0, -43, 1.1], [38, 0, -36, 1]]) {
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
    const x = -30 + i * 10;
    const y = 15 + (i % 3) * 3;
    const z = -57 - (i % 2) * 8;
    for (let j = 0; j < 4; j += 1) shaped(unitBall, cloud, x + j * 2.3, y + Math.sin(j * 1.3) * 1.2, z, 3.2, 1.8, 1.8);
  }
  ball(23, 25, -80, 3.2, new THREE.MeshBasicMaterial({ color: 0xfff4c2, fog: false }));

  // The Orange Thread leads in from the Front Porch and ends beside the chair.
  path([[0, 0.035, 12.7], [0.2, 0.035, 9], [0.5, 0.035, 6], [0.5, 0.035, 5.5], [-0.1, 0.035, 4.6]], 0.035, orange);

  // The only way out: the doorway behind the visitor, back to the Front Porch.
  const back = cluster('Back to the Front Porch');
  for (const x of [-1.6, 1.6]) box(x, 1.8, 13.4, 0.3, 3.6, 0.3, wood, back);
  box(0, 3.7, 13.4, 3.5, 0.25, 0.3, wood, back);
  box(0, 1.7, 13.5, 2.9, 3.4, 0.08, material(0x6c8b62, { emissive: 0xffb35c, emissiveIntensity: 0.2 }), back);
  sign(['BACK TO', 'THE FRONT PORCH'], 2.9, 3.0, 13.2, 2.2, back).rotation.y = Math.PI;

  const sprites = [];
  for (let i = 0; i < 12; i += 1) {
    const y = 1.2 + (i % 3) * 0.55;
    sprites.push({ mesh: ball(Math.sin(i * 2.1) * 3.6, y, 6 - i * 1.5, 0.035, i % 4 === 0 ? orange : teal), y, phase: i });
  }

  return {
    group,
    hotspots: {
      'rocking-chair-seat': [chair],
      'rocking-chair-tea': [table],
      'rocking-chair-lantern': [hanging],
      'rocking-chair-flowers': [garden],
      'rocking-chair-roots': [energy],
      'rocking-chair-valley': [valley],
      'rocking-chair-return': [back]
    },
    actions: {
      'rocking-chair-seat': { type: 'story', id: 'rocking-chair-seat' },
      'rocking-chair-tea': { type: 'story', id: 'rocking-chair-tea' },
      'rocking-chair-lantern': { type: 'story', id: 'rocking-chair-lantern' },
      'rocking-chair-flowers': { type: 'story', id: 'rocking-chair-flowers' },
      'rocking-chair-roots': { type: 'story', id: 'rocking-chair-roots' },
      'rocking-chair-valley': { type: 'story', id: 'rocking-chair-valley' },
      'rocking-chair-return': { type: 'travel', destination: 'front-porch' }
    },
    update(t) {
      const reduced = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      const time = reduced ? 0 : t;
      rocker.rotation.x = Math.sin(time * 1.05) * 0.055;
      hanging.rotation.z = Math.sin(time * 0.6) * 0.025;
      turbines.forEach((rotor, i) => { rotor.rotation.z = time * (0.35 + i * 0.04) + i; });
      sprites.forEach(s => { s.mesh.position.y = s.y + Math.sin(time * 0.45 + s.phase) * 0.12; });
    }
  };
}
