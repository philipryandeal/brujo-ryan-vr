// Room 177 — The Night-Mending Stoop. A branch of the Back Porch, kept by Thimble.
// Built by Thimble from the seeds in #the-night-mending-stoop on Destiny and Ryan's painting
// of a sunny porch looking out over a valley with bridges over a river, a greenhouse and
// windmills on the hills.
// A sunny solarpunk stoop: mossy boards, a willow mending basket, the spare thimble set down
// to rest, a three-slot letter rack, a lamp turned low, the daylight jar, the offcut tin with
// its evergreen sprig, the letter with a view, and roots and wires winding together.
// The single way in and out is the doorway to the Back Porch behind you.
// All geometry and text are local.
const SIGN_TEXT_WIDTH = 440;

export function makeNightMendingStoop(THREE, palette) {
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
  const lowGlow = glowing(0xffc46b, 0.55);
  const amber = glowing(0xf2a93b, 0.85);
  const iron = material(0x39413b, { metalness: 0.25 });
  const brass = material(0xc9a24a, { metalness: 0.35 });
  const silver = material(0xc9ced3, { metalness: 0.6, roughness: 0.35 });
  const copper = material(0xb87333, { metalness: 0.5, roughness: 0.4 });
  const tinMetal = material(0x9aa3a0, { metalness: 0.45, roughness: 0.5 });
  const tinLid = material(0xb5483a, { metalness: 0.2 });
  const water = material(0x45b8c2, { emissiveIntensity: 0.45, roughness: 0.3 });
  const foam = material(0xe6f7ed);
  const solar = material(0x214f83, { metalness: 0.25, roughness: 0.35 });
  const moss = [material(0x5d8f3a), material(0x6fa347), material(0x4c7a33)];
  const willow = material(0xc8a86a);
  const willowDark = material(0xa3854c);
  const dusk = material(0x5b4a8a);
  const duskBlue = material(0x3f4f86);
  const fern = material(0x4f9a4a);
  const linen = material(0xefe6cf, { roughness: 0.95 });
  const scrap = material(0xd9c7a3, { roughness: 0.95 });
  const paper = material(0xf7f1e1, { roughness: 0.9 });
  const wax = material(0xe3c46a, { roughness: 0.6 });
  const evergreen = material(0x2f6b3a);
  const jarGlass = material(0xd8f1e6, { transparent: true, opacity: 0.42, roughness: 0.15 });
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
  function lantern(x, y, z, parent, s = 1, light = glow) {
    const l = new THREE.Group();
    l.position.set(x, y, z);
    l.scale.set(s, s, s);
    parent.add(l);
    box(0, 0, 0, 0.3, 0.43, 0.3, light, l);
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
  // A small running stitch: short dashes of thread laid along a line.
  function stitches(a, b, count, mat, parent, wobble = 0) {
    for (let i = 0; i < count; i += 1) {
      const t0 = (i + 0.15) / count, t1 = (i + 0.7) / count;
      const p = t => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
      const s = p(t0), e = p(t1);
      const off = wobble * Math.sin(i * 2.3) ;
      rod([s[0], s[1] + off, s[2]], [e[0], e[1] - off, e[2]], 0.012, mat, parent);
    }
  }

  // Warm floorboards, mossy in the seams, and a roof that shelters the stoop and opens to the sunny sky.
  box(15, -0.65, -20, 150, 0.5, 160, lawn);
  box(0, -0.15, -0.5, 11, 0.3, 27, wood);
  const stoop = cluster('The mossy back step');
  for (let i = 0; i < 22; i += 1) {
    const x = -5.25 + i * 0.5;
    box(x, 0.003, -0.5, 0.03, 0.006, 27, moss[i % 3], stoop);
  }
  // Little cushions of moss where the boards meet the wall and the rail.
  for (let i = 0; i < 18; i += 1) {
    const z = 12 - i * 1.4;
    const m = ball(-5.0 + (i % 2) * 0.25, 0.02, z, 0.22 + (i % 3) * 0.05, moss[i % 3], stoop);
    m.scale.y = 0.06;
    const n = ball(4.9 - (i % 3) * 0.2, 0.02, z + 0.5, 0.2 + (i % 2) * 0.06, moss[(i + 1) % 3], stoop);
    n.scale.y = 0.06;
  }
  // A low step down toward the valley side, mossy along its edge.
  box(0, -0.22, -12.0, 10.4, 0.16, 1.2, wood, stoop);
  box(0, -0.13, -11.45, 10.4, 0.03, 0.08, moss[1], stoop);
  for (let i = 0; i < 14; i += 1) {
    const m = ball(-4.8 + i * 0.74, -0.12, -12.0 + (i % 2) * 0.25, 0.18, moss[i % 3], stoop);
    m.scale.y = 0.05;
  }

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

  // Railings: the valley side and the far end. There is no door beyond them.
  box(5.2, 1.08, -0.8, 0.16, 0.13, 25, wood);
  box(5.2, 0.2, -0.8, 0.1, 0.1, 25, wood);
  for (let i = 0; i < 26; i += 1) box(5.2, 0.63, 11.5 - i, 0.07, 0.9, 0.07, wood);
  box(0, 1.08, -13.2, 10.5, 0.13, 0.16, wood);
  box(0, 0.2, -13.2, 10.5, 0.1, 0.1, wood);
  for (let i = 0; i < 15; i += 1) box(-5.2 + i * 10.4 / 14, 0.63, -13.2, 0.07, 0.9, 0.07, wood);

  // Ferns and ivy, living roots and copper and turquoise wires grow together along the house wall.
  for (let i = 0; i < 5; i += 1) {
    const z0 = 10 - i * 5.4;
    const roots = [], wires = [], signal = [];
    for (let j = 0; j <= 10; j += 1) {
      const y = j * 0.42;
      const z = z0 + Math.sin(j * 0.65 + i) * 0.65;
      roots.push([-5.25, y, z]);
      wires.push([-5.13, y, z + 0.15]);
      signal.push([-5.12, y, z - 0.14]);
      if (j > 0) {
        const leaf = ball(-5.08, y, z + (j % 2 ? 0.3 : -0.3), 0.23, leaves[(i + j) % 3]);
        leaf.scale.set(0.07, 0.25, 0.17);
      }
    }
    path(roots, 0.12, bark);
    path(wires, 0.025, orange);
    path(signal, 0.022, teal);
  }
  // Ferns in mossy pots at the foot of the wall.
  for (const [z, s] of [[8.6, 1], [3.2, 0.85], [-6.4, 1.05]]) {
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.42 * s, 0.3 * s, 0.55 * s, 12), terracotta);
    pot.position.set(-4.55, 0.27 * s, z);
    group.add(pot);
    const m = ball(-4.55, 0.55 * s, z, 0.38 * s, moss[1]);
    m.scale.y = 0.08;
    for (let f = 0; f < 6; f += 1) {
      const a = f * Math.PI / 3 + z;
      const tip = [-4.55 + Math.cos(a) * 0.75 * s, 0.75 * s, z + Math.sin(a) * 0.75 * s];
      rod([-4.55, 0.55 * s, z], tip, 0.018, fern);
      for (let k = 1; k <= 3; k += 1) {
        const t = k / 4;
        const frond = ball(-4.55 + Math.cos(a) * 0.75 * s * t, 0.55 * s + 0.2 * s * t, z + Math.sin(a) * 0.75 * s * t, 0.1 * s, leaves[f % 3]);
        frond.scale.set(0.22, 0.05, 0.1);
      }
    }
  }
  const energy = cluster('Roots and wires');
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
  // A root and a wire wander across the boards toward the mending basket.
  path([[-5.0, 0.05, 2.4], [-4.2, 0.05, 2.0], [-3.6, 0.05, 1.2], [-3.3, 0.05, 0.4]], 0.06, bark, energy);
  path([[-5.0, 0.05, 2.6], [-4.1, 0.05, 2.2], [-3.45, 0.05, 1.35], [-3.15, 0.05, 0.5]], 0.022, teal, energy);

  // The willow mending basket, holding a needle threaded with dusk-colored thread and a soft scrap of cloth.
  const basket = cluster('The willow mending basket');
  basket.position.set(-1.6, 0, 2.0);
  basket.scale.set(1.7, 1.7, 1.7);
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.78, 0.6, 0.62, 16, 1, true), willow);
  body.material = willow;
  body.position.set(0, 0.31, 0);
  basket.add(body);
  post(0, 0.03, 0, 0.6, 0.06, willowDark, basket);
  for (let i = 0; i < 5; i += 1) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.62 + i * 0.035, 0.028, 5, 20), i % 2 ? willowDark : willow);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(0, 0.08 + i * 0.13, 0);
    basket.add(ring);
  }
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.79, 0.05, 6, 20), willowDark);
  rim.rotation.x = Math.PI / 2;
  rim.position.set(0, 0.62, 0);
  basket.add(rim);
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.035, 6, 16, Math.PI), willowDark);
  handle.position.set(0, 0.62, 0);
  basket.add(handle);
  // The soft scrap, folded, peeking over the rim.
  box(0.1, 0.6, 0.05, 0.7, 0.16, 0.55, scrap, basket).rotation.y = 0.3;
  box(-0.15, 0.7, -0.1, 0.5, 0.1, 0.4, linen, basket).rotation.y = -0.2;
  // The needle, stuck through the scrap, threaded with dusk-colored thread.
  rod([0.05, 0.72, 0.1], [0.42, 0.98, -0.12], 0.012, silver, basket);
  const duskLoop = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.014, 5, 18), dusk);
  duskLoop.position.set(0.55, 0.8, -0.2);
  duskLoop.rotation.x = 1.2;
  basket.add(duskLoop);
  path([[0.42, 0.98, -0.12], [0.5, 0.9, -0.18], [0.55, 0.82, -0.2]], 0.01, dusk, basket);

  // The spare thimble, set down on the step open side up, just resting.
  const thimble = cluster('The spare thimble');
  thimble.position.set(-0.2, 0, 3.3);
  thimble.scale.set(2.0, 2.0, 2.0);
  const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.16, 0.24, 14, 1, true), silver);
  cup.position.set(0, 0.12, 0);
  thimble.add(cup);
  post(0, 0.015, 0, 0.15, 0.03, silver, thimble);
  const lip = new THREE.Mesh(new THREE.TorusGeometry(0.135, 0.018, 5, 16), silver);
  lip.rotation.x = Math.PI / 2;
  lip.position.set(0, 0.24, 0);
  thimble.add(lip);
  for (let i = 0; i < 8; i += 1) {
    const a = i * Math.PI / 4;
    ball(Math.cos(a) * 0.145, 0.1 + (i % 2) * 0.06, Math.sin(a) * 0.145, 0.014, brass, thimble);
  }
  const mossBed = ball(0, 0.005, 0, 0.3, moss[0], thimble);
  mossBed.scale.y = 0.03;

  // The pale linen practice strip with uneven running stitches, the beeswax stub, and the fern-green bobbin.
  const practice = cluster('The practice strip');
  practice.position.set(1.1, 0, 2.6);
  practice.scale.set(1.6, 1.6, 1.6);
  practice.rotation.y = 0.25;
  box(0, 0.012, 0, 1.7, 0.02, 0.42, linen, practice);
  for (let i = 0; i < 9; i += 1) box(-0.8 + i * 0.2, 0.024, 0.2, 0.012, 0.004, 0.02, scrap, practice);
  const uneven = [[-0.72, 0.03, -0.02], [-0.5, 0.03, 0.03], [-0.36, 0.03, -0.04], [-0.12, 0.03, 0.02], [0.02, 0.03, 0.05], [0.3, 0.03, -0.03], [0.46, 0.03, 0.01], [0.7, 0.03, -0.05]];
  for (let i = 0; i < uneven.length; i += 2) rod(uneven[i], uneven[i + 1], 0.013, dusk, practice);
  // The stub of beeswax.
  const beeswax = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.1, 0.07, 10), wax);
  beeswax.position.set(-0.55, 0.035, 0.42);
  practice.add(beeswax);
  // The bobbin of fern-green thread, beside the dusk loop.
  post(0.62, 0.09, 0.38, 0.09, 0.18, fern, practice);
  post(0.62, 0.19, 0.38, 0.13, 0.025, wood, practice);
  post(0.62, -0.0 + 0.012, 0.38, 0.13, 0.025, wood, practice);
  path([[0.62, 0.1, 0.47], [0.3, 0.03, 0.3], [0.05, 0.03, 0.08]], 0.009, fern, practice);

  // The dented biscuit offcut tin beside the basket, an evergreen sprig across the lid,
  // and the letter with a view leaning against it.
  const tin = cluster('The offcut tin');
  tin.position.set(-3.7, 0, 4.3);
  tin.scale.set(1.7, 1.7, 1.7);
  const tinBody = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.42, 8), tinMetal);
  tinBody.position.set(0, 0.21, 0);
  tinBody.rotation.y = 0.3;
  tin.add(tinBody);
  const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.53, 0.53, 0.07, 8), tinLid);
  lid.position.set(0.01, 0.45, 0);
  lid.rotation.y = 0.3;
  tin.add(lid);
  // A dent: a small pressed-in patch on one side.
  const dent = ball(0.46, 0.22, 0.12, 0.1, tinMetal, tin);
  dent.scale.set(0.04, 0.08, 0.1);
  box(0, 0.24, 0.5, 0.42, 0.16, 0.01, cream, tin);
  // Evergreen sprig laid across the lid.
  rod([-0.45, 0.5, 0.2], [0.45, 0.5, -0.18], 0.018, evergreen, tin);
  for (let i = 0; i < 9; i += 1) {
    const t = i / 8;
    const x = -0.45 + t * 0.9, z = 0.2 - t * 0.38;
    for (const s of [-1, 1]) rod([x, 0.5, z], [x + 0.06, 0.5, z + s * 0.16], 0.012, evergreen, tin);
  }
  const cone = shaped(unitCone, material(0x8a5a32), 0.3, 0.52, -0.02, 0.05, 0.12, 0.05, tin);
  cone.rotation.z = -1.2;

  const viewLetter = cluster('The letter with a view');
  viewLetter.position.set(-2.5, 0, 4.5);
  viewLetter.scale.set(1.9, 1.9, 1.9);
  viewLetter.rotation.y = -0.35;
  const card = new THREE.Group();
  card.rotation.x = -0.28;
  card.position.set(0, 0.02, 0);
  viewLetter.add(card);
  // The page, with a small square window cut in the middle (four pieces around the hole).
  const W = 0.9, H = 0.66, hole = 0.24, t = 0.015;
  box(0, (H + hole) / 4 + hole / 2, 0, W, (H - hole) / 2, t, paper, card);
  const side = (W - hole) / 2;
  box(-(hole / 2 + side / 2), H / 2, 0, side, hole, t, paper, card);
  box(hole / 2 + side / 2, H / 2, 0, side, hole, t, paper, card);
  box(0, H - (H - hole) / 4, 0, hole, (H - hole) / 2, t, paper, card);
  box(0, (H - hole) / 4, 0, hole, (H - hole) / 2, t, paper, card);
  // Dusk-blue cloth edging, stitched with fern-green thread.
  for (const [x, y, w, h] of [[0, H + 0.02, W + 0.08, 0.05], [0, -0.02, W + 0.08, 0.05], [-W / 2 - 0.02, H / 2, 0.05, H + 0.08], [W / 2 + 0.02, H / 2, 0.05, H + 0.08]]) {
    box(x, y, 0.004, w, h, t + 0.004, duskBlue, card);
  }
  stitches([-W / 2, H - 0.03, t], [W / 2, H - 0.03, t], 7, fern, card);
  stitches([-W / 2, 0.03, t], [W / 2, 0.03, t], 7, fern, card);
  stitches([-W / 2 + 0.03, 0, t], [-W / 2 + 0.03, H, t], 5, fern, card);
  stitches([W / 2 - 0.03, 0, t], [W / 2 - 0.03, H, t], 5, fern, card);

  // The little three-slot letter rack on the wall, with a blank page in one slot.
  const rack = cluster('The three-slot letter rack');
  box(-5.22, 2.05, 4.4, 0.08, 1.25, 1.7, darkWood, rack);
  for (let i = 0; i < 3; i += 1) {
    const y = 1.62 + i * 0.36;
    box(-5.05, y, 4.4, 0.3, 0.04, 1.6, wood, rack);
    box(-4.92, y + 0.12, 4.4, 0.03, 0.26, 1.6, wood, rack);
  }
  box(-5.08, 1.98, 4.75, 0.02, 0.42, 0.34, paper, rack).rotation.x = 0.08;
  box(-5.08, 2.34, 4.05, 0.02, 0.42, 0.34, linen, rack).rotation.x = -0.06;
  box(-5.08, 2.7, 4.55, 0.02, 0.42, 0.34, scrap, rack).rotation.x = 0.05;

  // A lamp turned low on the rail.
  const lamp = cluster('The lamp turned low');
  lamp.position.set(5.2, 1.15, 4.2);
  lamp.scale.set(1.5, 1.5, 1.5);
  lantern(0, 0.3, 0, lamp, 1.05, lowGlow);
  path([[5.0, 0.05, 2.6], [5.15, 0.6, 2.6], [5.2, 1.1, 2.6]], 0.02, orange, lamp);

  // The daylight jar on the rail: a salvaged jam jar, a bent-copper bail, and a small
  // sun-catching solar cap, holding a soft amber glow.
  const jar = cluster('The daylight jar');
  jar.position.set(5.2, 1.15, 1.8);
  jar.scale.set(1.6, 1.6, 1.6);
  const jarBody = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.5, 14, 1, true), jarGlass);
  jarBody.position.set(0, 0.27, 0);
  jar.add(jarBody);
  post(0, 0.03, 0, 0.24, 0.04, jarGlass, jar);
  const inner = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.36, 12), amber);
  inner.position.set(0, 0.24, 0);
  jar.add(inner);
  post(0, 0.55, 0, 0.25, 0.07, brass, jar);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.22, 0.05, 12), solar);
  cap.position.set(0, 0.61, 0);
  jar.add(cap);
  box(0, 0.64, 0, 0.3, 0.006, 0.012, trim, jar);
  box(0, 0.64, 0, 0.012, 0.006, 0.3, trim, jar);
  const bail = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.014, 5, 16, Math.PI), copper);
  bail.position.set(0, 0.56, 0);
  bail.rotation.z = 0.12;
  jar.add(bail);
  path([[5.0, 0.05, -1.6], [5.15, 0.6, -1.6], [5.2, 1.12, -1.6]], 0.02, teal, jar);

  // The valley: rolling hills, a river with bridges, a greenhouse, cottages and windmills.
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
        const tt = k / 8 * Math.PI;
        pts.push([x + Math.cos(a) * Math.cos(tt) * r, -0.3 + Math.sin(tt) * r, z + Math.sin(a) * Math.cos(tt) * r]);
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
    const tw = new THREE.Group();
    tw.position.set(x, y, z);
    tw.scale.set(s, s, s);
    group.add(tw);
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
    const x = -30 + i * 10;
    const y = 15 + (i % 3) * 3;
    const z = -57 - (i % 2) * 8;
    for (let j = 0; j < 4; j += 1) shaped(unitBall, cloud, x + j * 2.3, y + Math.sin(j * 1.3) * 1.2, z, 3.2, 1.8, 1.8, valley);
  }
  ball(23, 25, -80, 3.2, new THREE.MeshBasicMaterial({ color: 0xfff4c2, fog: false }));

  // The Orange Thread leads in from the Back Porch and curls toward the mending basket.
  path([[0, 0.035, 12.7], [0.2, 0.035, 9], [0.1, 0.035, 6], [-0.4, 0.035, 3.6], [-1.3, 0.035, 2.2]], 0.035, orange);

  // The only way out: the doorway behind the visitor, back to the Back Porch.
  const back = cluster('Back to the Back Porch');
  for (const x of [-1.6, 1.6]) box(x, 1.8, 13.4, 0.3, 3.6, 0.3, wood, back);
  box(0, 3.7, 13.4, 3.5, 0.25, 0.3, wood, back);
  box(0, 1.7, 13.5, 2.9, 3.4, 0.08, material(0x6c8b62, { emissive: 0xffb35c, emissiveIntensity: 0.2 }), back);
  sign(['BACK TO', 'THE BACK PORCH'], 2.9, 3.0, 13.2, 2.2, back).rotation.y = Math.PI;

  const sprites = [];
  for (let i = 0; i < 10; i += 1) {
    const y = 0.6 + (i % 3) * 0.4;
    sprites.push({ mesh: ball(-3.8 + Math.sin(i * 2.1) * 1.6, y, 1.2 - i * 0.35, 0.03, i % 3 === 0 ? amber : i % 3 === 1 ? teal : orange), y, phase: i });
  }

  return {
    group,
    hotspots: {
      'night-mending-stoop-step': [stoop],
      'night-mending-stoop-basket': [basket],
      'night-mending-stoop-thimble': [thimble],
      'night-mending-stoop-practice': [practice],
      'night-mending-stoop-tin': [tin],
      'night-mending-stoop-view-letter': [viewLetter],
      'night-mending-stoop-rack': [rack],
      'night-mending-stoop-lamp': [lamp],
      'night-mending-stoop-jar': [jar],
      'night-mending-stoop-roots': [energy],
      'night-mending-stoop-valley': [valley],
      'night-mending-stoop-return': [back]
    },
    actions: {
      'night-mending-stoop-step': { type: 'story', id: 'night-mending-stoop-step' },
      'night-mending-stoop-basket': { type: 'story', id: 'night-mending-stoop-basket' },
      'night-mending-stoop-thimble': { type: 'story', id: 'night-mending-stoop-thimble' },
      'night-mending-stoop-practice': { type: 'story', id: 'night-mending-stoop-practice' },
      'night-mending-stoop-tin': { type: 'story', id: 'night-mending-stoop-tin' },
      'night-mending-stoop-view-letter': { type: 'story', id: 'night-mending-stoop-view-letter' },
      'night-mending-stoop-rack': { type: 'story', id: 'night-mending-stoop-rack' },
      'night-mending-stoop-lamp': { type: 'story', id: 'night-mending-stoop-lamp' },
      'night-mending-stoop-jar': { type: 'story', id: 'night-mending-stoop-jar' },
      'night-mending-stoop-roots': { type: 'story', id: 'night-mending-stoop-roots' },
      'night-mending-stoop-valley': { type: 'story', id: 'night-mending-stoop-valley' },
      'night-mending-stoop-return': { type: 'travel', destination: 'back-porch' }
    },
    update(t) {
      const reduced = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      const time = reduced ? 0 : t;
      turbines.forEach((rotor, i) => { rotor.rotation.z = time * (0.35 + i * 0.04) + i; });
      sprites.forEach(s => { s.mesh.position.y = s.y + Math.sin(time * 0.4 + s.phase) * 0.1; });
      if (inner.material) inner.material.emissiveIntensity = 0.85 + Math.sin(time * 0.7) * 0.08;
    }
  };
}
