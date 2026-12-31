// Scene 045 — The Ember Nook. The Den branch: Kindle's low hearth.
// Built by Kindle from Destiny's #the-ember-nook, Ryan's illustration "The Hearth-Bricks and the Ash Tin",
// and "Inside the Ember Nook" on brujoryan.com. All geometry is local and procedural.
const SIGN_TEXT_WIDTH = 440;

export function makeStage(THREE, palette) {
  const group = new THREE.Group();
  group.name = 'ember-nook';
  group.visible = false;

  let seed = 45;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  const material = (color, extra = {}) => new THREE.MeshStandardMaterial({
    color, roughness: 0.88, emissive: color, emissiveIntensity: 0.22, ...extra
  });
  const glowing = (color, intensity = 1) => material(color, { emissive: color, emissiveIntensity: intensity });
  const wood = material(0xa87445);
  const ceiling = material(0xc49a68, { emissiveIntensity: 0.3 });
  const darkWood = material(0x79502f);
  const bark = material(0x6f4e34);
  const plaster = material(0xe9d7b0);
  const stones = [0xa69b83, 0xb5a88d, 0x958b76, 0xc0b194, 0x9e927c].map(c => material(c));
  const mortar = material(0x746b59);
  const floorStone = [0xa28c6c, 0xb39c79, 0x938267, 0xab9270].map(c => material(c));
  const soot = material(palette.dark, { emissiveIntensity: 0.08 });
  const green = material(palette.hedge);
  const darkGreen = material(palette.dark);
  const orange = glowing(palette.orange, 0.75);
  const flame = glowing(0xffb347, 1.1);
  const leafMats = [0x3f8b3c, 0x62a644, 0x8dbd4f, 0x4d9850].map(c => material(c));
  const teal = glowing(palette.light, 0.9);
  const wireGlow = glowing(0x4fe0c2, 0.95);
  const brass = material(0xc9a24a, { metalness: 0.35, roughness: 0.4 });
  const iron = material(0x303636, { metalness: 0.2, roughness: 0.55 });
  const tin = material(0xb7b8ae, { metalness: 0.3, roughness: 0.45 });
  const cream = material(0xfff6df);
  const ash = material(0xaaa49a);
  const coal = material(0x403a32, { emissiveIntensity: 0.1 });
  const soap = material(0xc9c7b7);
  const terracotta = material(0xc87545);
  const birch = material(0xeee4c8);
  const lawn = material(0x78ad45);
  const glass = material(0xc5eee0, { transparent: true, opacity: 0.38, roughness: 0.15, depthWrite: false });

  const unitBox = new THREE.BoxGeometry(1, 1, 1);
  const unitBall = new THREE.SphereGeometry(1, 10, 8);
  const unitCylinder = new THREE.CylinderGeometry(1, 1, 1, 12);
  const unitCone = new THREE.ConeGeometry(1, 1, 8);
  const unitDome = new THREE.SphereGeometry(1, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2);

  function shaped(geometry, mat, x, y, z, sx, sy, sz, parent = group) {
    const o = new THREE.Mesh(geometry, mat);
    o.position.set(x, y, z);
    o.scale.set(sx, sy, sz);
    parent.add(o);
    return o;
  }
  const box = (x, y, z, w, h, d, mat, parent = group) => shaped(unitBox, mat, x, y, z, w, h, d, parent);
  const ball = (x, y, z, sx, sy, sz, mat, parent = group) => shaped(unitBall, mat, x, y, z, sx, sy, sz, parent);
  const post = (x, y, z, r, h, mat, parent = group) => shaped(unitCylinder, mat, x, y, z, r, h, r, parent);
  const pick = list => list[Math.floor(rand() * list.length)];

  function rod(a, b, r, mat, parent = group) {
    const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2];
    const length = Math.hypot(dx, dy, dz);
    const o = post((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, r, length + r * 0.35, mat, parent);
    o.rotation.x = Math.atan2(dz, dy);
    o.rotation.z = -Math.asin(dx / length);
    return o;
  }

  // Smooth a polyline so roots and wires bend naturally.
  function smooth(points, steps = 4) {
    const out = [];
    for (let i = 0; i < points.length - 1; i += 1) {
      const p0 = points[Math.max(0, i - 1)], p1 = points[i];
      const p2 = points[i + 1], p3 = points[Math.min(points.length - 1, i + 2)];
      for (let s = 0; s < steps; s += 1) {
        const t = s / steps, t2 = t * t, t3 = t2 * t;
        out.push([0, 1, 2].map(k => 0.5 * (
          2 * p1[k] + (-p0[k] + p2[k]) * t +
          (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 +
          (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3
        )));
      }
    }
    out.push(points[points.length - 1]);
    return out;
  }
  function line(points, r, mat, parent = group, steps = 3) {
    const pts = smooth(points, steps);
    for (let i = 1; i < pts.length; i += 1) rod(pts[i - 1], pts[i], r, mat, parent);
    return pts;
  }
  function cluster(name, x = 0, y = 0, z = 0) {
    const g = new THREE.Group();
    g.name = name;
    g.position.set(x, y, z);
    group.add(g);
    return g;
  }
  function note(lines, x, y, z, w, h, parent = group, dark = false) {
    if (typeof document === 'undefined') return box(x, y, z, w, h, 0.02, cream, parent);
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 512;
    const c = canvas.getContext('2d');
    c.scale?.(2, 2);
    c.fillStyle = dark ? '#303636' : '#FFF6DF';
    c.fillRect(0, 0, 512, 256);
    c.strokeStyle = '#FF5E1F';
    c.lineWidth = 8;
    c.strokeRect(8, 8, 496, 240);
    c.fillStyle = dark ? '#FFFFFF' : '#303636';
    c.textAlign = 'center';
    const spacing = Math.min(52, 200 / lines.length);
    lines.forEach((text, i) => {
      let size = Math.min(44, Math.floor(spacing * 0.85));
      c.font = (dark ? 'bold ' : '') + size + 'px Georgia';
      while (size > 16 && c.measureText && c.measureText(text).width > SIGN_TEXT_WIDTH) {
        size -= 1;
        c.font = (dark ? 'bold ' : '') + size + 'px Georgia';
      }
      c.fillText(text, 256, 128 + (i - (lines.length - 1) / 2) * spacing + size * 0.32, SIGN_TEXT_WIDTH);
    });
    const texture = new THREE.CanvasTexture(canvas);
    if (THREE.SRGBColorSpace) texture.colorSpace = THREE.SRGBColorSpace;
    const o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: texture, side: THREE.DoubleSide }));
    o.position.set(x, y, z);
    parent.add(o);
    return o;
  }

  // Warm afternoon sun, and the smaller warmth of the hearth.
  if (THREE.HemisphereLight && THREE.PointLight && THREE.DirectionalLight) {
    const sun = new THREE.HemisphereLight(0xfff3d6, 0x8b7150, 1.25);
    const daylight = new THREE.DirectionalLight(0xffefc7, 1.5);
    daylight.position.set(5, 8, -2);
    const fireLight = new THREE.PointLight(palette.orange, 9, 8, 1.5);
    fireLight.position.set(-1.5, 1.2, -3.6);
    group.add(sun, daylight, fireLight);
  }

  // The room: flagstones, plaster walls, timber beams and a low wooden ceiling.
  box(0, -0.2, 0.3, 11.4, 0.4, 13.4, mortar);
  for (let row = 0; row < 13; row += 1) {
    for (let col = 0; col < 11; col += 1) {
      box(-5 + col, 0.005, -5.5 + row, 0.97, 0.02, 0.97, pick(floorStone));
    }
  }
  const back = -6;
  // Back wall with an opening for the window, x 0.85..4.85, y 1.15..4.35.
  box((-5.6 + 0.85) / 2, 2.5, back - 0.15, 6.45, 5, 0.3, plaster);
  box((4.85 + 5.6) / 2, 2.5, back - 0.15, 0.75, 5, 0.3, plaster);
  box(2.85, 0.575, back - 0.15, 4, 1.15, 0.3, plaster);
  box(2.85, 4.675, back - 0.15, 4, 0.65, 0.3, plaster);
  for (const side of [-1, 1]) {
    box(side * 5.6, 2.5, 0.3, 0.3, 5, 13.4, plaster);
    box(side * 5.43, 0.5, 0.3, 0.1, 1, 13, green);
    for (const z of [-5.8, -1.8, 2.3, 6.5]) box(side * 5.38, 2.5, z, 0.18, 5, 0.24, darkWood);
    for (let i = 0; i < 12; i += 1) box(side * 5.37, 0.5, -5.5 + i * 1.08, 0.04, 0.94, 0.035, darkGreen);
  }
  box(0, 2.5, 6.8, 11.4, 5, 0.3, plaster);
  box(0, 5.05, 0.3, 11.4, 0.15, 13.4, ceiling);
  for (const z of [-5.7, -3, -0.2, 2.6, 5.4, 6.6]) box(0, 4.85, z, 11, 0.28, 0.3, darkWood);

  // Stone fireplace on the left of the back wall.
  const hx = -1.65;
  const hearth = cluster('ember-nook-hearth');
  box(-1.85, 0.17, -4.65, 6.5, 0.34, 2.7, mortar);
  for (let i = 0; i < 5; i += 1) {
    box(-4.45 + i * 1.3, 0.32, -4.65, 1.27, 0.1, 2.66, stones[i % stones.length]);
  }
  const H = 0.37;
  const innerStone = material(0x806044, { emissive: 0x9a431c, emissiveIntensity: 0.38 });

  box(hx, 1.55, -5.88, 3.9, 2.4, 0.2, mortar, hearth);
  box(hx, 1.65, -5.74, 2.5, 2.56, 0.08, soot, hearth);
  for (let row = 0; row < 5; row += 1) {
    for (let col = 0; col < 5; col += 1) {
      box(hx - 1 + col * 0.5, H + 0.22 + row * 0.4, -5.68, 0.47, 0.37, 0.06, innerStone, hearth);
    }
  }
  // Side piers and the arched crown.
  for (const side of [-1, 1]) {
    for (let row = 0; row < 4; row += 1) {
      const shift = (row % 2) * 0.04;
      box(hx + side * (1.58 + shift), H + 0.2 + row * 0.4, -5.22, 0.72, 0.37, 1.12, pick(stones), hearth);
    }
  }
  for (let i = 0; i < 9; i += 1) {
    const a = Math.PI * (i + 0.5) / 9;
    const stone = box(hx + Math.cos(a) * 1.48, 1.95 + Math.sin(a) * 0.83, -5.2, 0.57, 0.57, 1.15, pick(stones), hearth);
    stone.rotation.z = a - Math.PI / 2;
  }
  // Stone backing closes the gaps between the arch and the mantel.
  for (let i = 0; i < 40; i += 1) {
    const x = -1.9 + i * 0.0975;
    const t = Math.abs(x) / 1.4;
    const bottom = t < 1 ? 1.95 + 0.78 * Math.sqrt(1 - t * t) : 1.95;
    if (bottom < 3.2) box(hx + x, (bottom + 3.2) / 2, -5.5, 0.1, 3.2 - bottom, 0.65, mortar, hearth);
  }
  // Fill the corners above the arch beneath the mantel.
  for (const side of [-1, 1]) {
    box(hx + side * 1.58, 2.88, -5.32, 0.7, 0.5, 0.96, pick(stones), hearth);
    box(hx + side * 0.98, 3.05, -5.32, 0.52, 0.28, 0.96, pick(stones), hearth);
    const backFill = box(hx + side * 0.9, 2.72, -5.55, 0.65, 0.8, 0.25, soot, hearth);
    backFill.rotation.z = side * -0.65;
  }
  box(hx, 3.15, -5.45, 3.9, 0.25, 0.85, mortar, hearth);
  box(hx, 3.32, -5.12, 4.35, 0.25, 1.45, wood, hearth);
  box(hx, 4.15, -5.65, 3.25, 1.42, 0.65, mortar, hearth);
  for (let row = 0; row < 3; row += 1) {
    for (let col = 0; col < 5; col += 1) {
      box(hx - 1.3 + col * 0.65, 3.68 + row * 0.46, -5.3, 0.62, 0.43, 0.1, pick(stones), hearth);
    }
  }

  // The banked coal, with grey ash brushed back to show the orange underneath.
  ball(hx, H + 0.04, -5.05, 1.17, 0.1, 0.58, ash, hearth);
  for (let i = 0; i < 20; i += 1) {
    const x = hx + (rand() - 0.5) * 1.85;
    const z = -5.05 + (rand() - 0.5) * 0.78;
    const c = ball(x, H + 0.12, z, 0.13 + rand() * 0.09, 0.09 + rand() * 0.06, 0.12 + rand() * 0.06, i % 3 === 0 ? coal : orange, hearth);
    c.rotation.y = rand() * 3;
  }
  ball(hx + 0.32, H + 0.2, -5.3, 0.3, 0.2, 0.23, orange, hearth);
  ball(hx + 0.34, H + 0.32, -5.32, 0.26, 0.1, 0.2, ash, hearth);
  ball(hx - 0.55, H + 0.16, -4.85, 0.35, 0.08, 0.24, ash, hearth);
  const flames = new THREE.Group();
  flames.position.set(hx - 0.15, H + 0.14, -5.02);
  hearth.add(flames);
  for (const [x, z, h] of [[-0.4, 0.05, 0.38], [-0.12, -0.1, 0.58], [0.18, 0.04, 0.43], [0.43, -0.12, 0.3], [0, 0.16, 0.32]]) {
    shaped(unitCone, orange, x, h / 2, z, 0.15, h, 0.13, flames);
    shaped(unitCone, flame, x, h * 0.32, z + 0.07, 0.085, h * 0.64, 0.08, flames);
  }
  function birchTwig(a, b, r, parent) {
    rod(a, b, r, birch, parent);
    for (const t of [0.25, 0.62, 0.82]) {
      const p = [0, 1, 2].map(k => a[k] + (b[k] - a[k]) * t);
      const q = [0, 1, 2].map(k => a[k] + (b[k] - a[k]) * (t + 0.06));
      rod(p, q, r * 1.08, bark, parent);
    }
  }
  birchTwig([hx - 0.85, H + 0.22, -4.78], [hx + 0.65, H + 0.29, -5.28], 0.045, hearth);
  birchTwig([hx - 0.7, H + 0.3, -5.3], [hx + 0.8, H + 0.21, -4.8], 0.04, hearth);

  // Iron grate and the damper, left half-open.
  for (let i = 0; i < 9; i += 1) {
    const x = hx - 1 + i * 0.25;
    const top = H + 0.65 + 0.18 * (1 - Math.pow((x - hx), 2));
    rod([x, H + 0.03, -4.48], [x, top, -4.48], 0.025, iron, hearth);
  }
  line([[hx - 1.05, H + 0.62, -4.48], [hx - 0.5, H + 0.8, -4.48], [hx, H + 0.84, -4.48], [hx + 0.5, H + 0.8, -4.48], [hx + 1.05, H + 0.62, -4.48]], 0.035, iron, hearth);
  const damper = box(hx, 2.48, -5.18, 0.9, 0.045, 0.55, iron, hearth);
  damper.rotation.x = Math.PI / 4;
  rod([hx + 1.02, H + 0.08, -4.38], [hx + 1.1, H + 1.15, -4.4], 0.04, iron, hearth);
  ball(hx + 1.1, H + 1.17, -4.4, 0.07, 0.07, 0.07, iron, hearth);

  // Kettle waiting on its trivet.
  const kettle = cluster('ember-nook-kettle', -4.35, H, -4.45);
  post(0, 0.1, 0, 0.43, 0.055, iron, kettle);
  for (let i = 0; i < 3; i += 1) {
    const a = i * Math.PI * 2 / 3;
    post(Math.cos(a) * 0.32, 0.05, Math.sin(a) * 0.32, 0.035, 0.1, iron, kettle);
  }
  ball(0, 0.45, 0, 0.38, 0.32, 0.36, iron, kettle);
  post(0, 0.75, 0, 0.2, 0.07, iron, kettle);
  ball(0, 0.82, 0, 0.07, 0.06, 0.07, brass, kettle);
  line([[0.28, 0.36, 0], [0.48, 0.43, 0], [0.58, 0.64, 0], [0.65, 0.7, 0]], 0.075, iron, kettle);
  line([[-0.32, 0.55, 0], [-0.35, 1.0, 0], [0, 1.22, 0], [0.35, 1.0, 0], [0.32, 0.55, 0]], 0.035, iron, kettle, 4);

  // Two salvaged soapstone bricks and the folded flannel.
  const bricks = cluster('ember-nook-bricks');
  box(-2.35, H + 0.12, -3.83, 0.62, 0.24, 0.4, soap, bricks).rotation.y = -0.08;
  box(-1.68, H + 0.12, -3.8, 0.62, 0.24, 0.4, soap, bricks).rotation.y = 0.05;
  const cloth = material(palette.hedge);
  const rust = material(0xb96b43);
  box(-0.75, H + 0.045, -3.8, 0.95, 0.09, 0.88, cloth, bricks);
  box(-0.72, H + 0.12, -3.84, 0.88, 0.08, 0.78, rust, bricks);
  box(-0.75, H + 0.015, -3.28, 0.95, 0.3, 0.035, cloth, bricks);
  for (let i = 0; i < 5; i += 1) {
    box(-1.12 + i * 0.19, H + 0.165, -3.84, 0.025, 0.012, 0.78, cream, bricks);
    rod([-1.15 + i * 0.2, -0.1 + H, -3.26], [-1.15 + i * 0.2, -0.22 + H, -3.25], 0.018, cream, bricks);
  }
  for (let i = 0; i < 4; i += 1) box(-0.72, H + 0.17, -4.13 + i * 0.19, 0.88, 0.012, 0.025, green, bricks);

  // Lidded tin ash-pail, with a flour sifter and the green sprig on its lid.
  const ashTin = cluster('ember-nook-ash-tin', 0.36, H, -4.02);
  post(0, 0.36, 0, 0.32, 0.7, tin, ashTin);
  for (const y of [0.04, 0.25, 0.48, 0.7]) post(0, y, 0, 0.335, 0.035, brass, ashTin);
  post(0, 0.75, 0, 0.36, 0.07, tin, ashTin);
  ball(0, 0.77, -0.05, 0.06, 0.04, 0.06, iron, ashTin);
  post(0.57, 0.48, 0.02, 0.21, 0.52, tin, ashTin);
  post(0.57, 0.75, 0.02, 0.225, 0.035, brass, ashTin);
  post(0.57, 0.765, 0.02, 0.18, 0.012, ash, ashTin);
  line([[0.75, 0.68, 0], [1.02, 0.64, 0], [1.0, 0.28, 0], [0.76, 0.28, 0]], 0.03, tin, ashTin);
  line([[0.28, 0.6, 0], [0.36, 0.7, 0], [0.4, 0.61, 0]], 0.035, iron, ashTin);
  line([[0, 0.79, 0.1], [0.06, 0.83, -0.02], [0.02, 0.9, -0.17]], 0.012, leafMats[0], ashTin);
  for (let i = 0; i < 4; i += 1) {
    const l = ball((i % 2 ? 0.09 : -0.05), 0.84 + i * 0.012, 0.08 - i * 0.07, 0.1, 0.018, 0.045, leafMats[i], ashTin);
    l.rotation.y = i % 2 ? -0.5 : 0.5;
  }

  // A little wooden shelf at the far right of the hearth holds what the sill shares.
  const bowl = cluster('ember-nook-kindling', 1.65, 0, -3.75);
  box(0.55, 0.62, -0.1, 1.65, 0.1, 0.9, wood, bowl);
  for (const x of [-0.15, 1.25]) for (const z of [-0.45, 0.25]) box(x, 0.3, z, 0.1, 0.6, 0.1, darkWood, bowl);
  const bowlGeo = new THREE.CylinderGeometry(1, 0.65, 1, 16);
  shaped(bowlGeo, darkWood, 0.05, 0.76, -0.08, 0.34, 0.19, 0.3, bowl);
  post(0.05, 0.86, -0.08, 0.3, 0.025, bark, bowl);
  for (let i = 0; i < 6; i += 1) {
    birchTwig([-0.18 + i * 0.055, 0.86, -0.28 + (i % 2) * 0.08], [0.2 + i * 0.035, 0.98 + (i % 3) * 0.04, 0.16 - (i % 2) * 0.1], 0.025, bowl);
  }
  const leaf = cluster('ember-nook-leaf', 2.63, 0.67, -3.82);
  const water = material(0x83c9c5, { transparent: true, opacity: 0.52, roughness: 0.15, depthWrite: false });
  post(0, 0.17, 0, 0.13, 0.32, water, leaf);
  post(0, 0.2, 0, 0.15, 0.4, glass, leaf);
  post(0, 0.015, 0, 0.15, 0.03, glass, leaf);
  line([[0, 0.05, 0], [0.01, 0.35, 0], [0.06, 0.57, 0]], 0.015, leafMats[0], leaf);
  const leafBlade = ball(0.14, 0.66, 0.02, 0.13, 0.24, 0.035, leafMats[1], leaf);
  leafBlade.rotation.z = -0.55;

  // Woven basket of spare kindling beside the fender.
  const basket = cluster('ember-nook-basket', -4.48, 0, -2.75);
  shaped(bowlGeo, wood, 0, 0.27, 0, 0.4, 0.54, 0.4, basket);
  for (let i = 0; i < 5; i += 1) post(0, 0.08 + i * 0.1, 0, 0.29 + i * 0.027, 0.035, darkWood, basket);
  for (let i = 0; i < 7; i += 1) {
    const a = i * 2.4;
    birchTwig([Math.cos(a) * 0.15, 0.25, Math.sin(a) * 0.15], [Math.cos(a) * 0.3, 0.85 + (i % 3) * 0.1, Math.sin(a) * 0.3], 0.035, basket);
  }

  // The pinned note over the hearth, and Ryan's note left on the hearthstone.
  const pinned = cluster('ember-nook-pinned-note', hx, 4.12, -5.21);
  pinned.rotation.z = -0.025;
  note(['Home of Kindle', 'I keep the fire small and slow here.', 'Come in. No need to talk.'], 0, 0, 0, 2.05, 1.02, pinned);
  ball(0, 0.43, 0.04, 0.05, 0.05, 0.05, orange, pinned);

  const thanks = cluster('ember-nook-thanks', -3.3, H, -3.52);
  box(0, 0.09, -0.04, 0.7, 0.03, 0.36, cream, thanks);
  const thanksCard = note(['Hello beloved,', 'thank you for tending.'], 0, 0.22, 0, 0.88, 0.44, thanks);
  thanksCard.rotation.x = -0.38;
  ball(0.3, 0.035, 0.12, 0.09, 0.035, 0.07, stones[1], thanks);

  // Brass lantern hanging from a peg above the hearth's right side.
  const lanternGroup = cluster('ember-nook-lantern', 0.05, 3.85, -5.1);
  box(0, 0.65, -0.65, 0.15, 0.32, 0.08, darkWood, lanternGroup);
  rod([0, 0.65, -0.65], [0, 0.65, 0], 0.045, darkWood, lanternGroup);
  line([[-0.13, 0.4, 0], [-0.12, 0.62, 0], [0, 0.67, 0], [0.12, 0.62, 0], [0.13, 0.4, 0]], 0.025, brass, lanternGroup);

  function brassLantern(parent, x, y, z, scale = 1) {
    const l = new THREE.Group();
    l.position.set(x, y, z);
    l.scale.set(scale, scale, scale);
    parent.add(l);
    post(0, -0.32, 0, 0.23, 0.08, brass, l);
    ball(0, 0, 0, 0.17, 0.28, 0.17, flame, l);
    post(0, 0.28, 0, 0.21, 0.07, brass, l);
    shaped(unitCone, brass, 0, 0.37, 0, 0.23, 0.16, 0.23, l);
    for (let i = 0; i < 4; i += 1) {
      const a = i * Math.PI / 2 + Math.PI / 4;
      line([[Math.cos(a) * 0.17, -0.28, Math.sin(a) * 0.17], [Math.cos(a) * 0.23, 0, Math.sin(a) * 0.23], [Math.cos(a) * 0.17, 0.26, Math.sin(a) * 0.17]], 0.022, brass, l, 2);
    }
    return l;
  }
  brassLantern(lanternGroup, 0, 0, 0);

  // The sunny window: wind turbines, greenhouse domes and solar roofs.
  const windowGroup = cluster('ember-nook-window');
  box(2.85, 1.12, -5.85, 4.35, 0.14, 0.85, wood, windowGroup);
  for (const x of [0.85, 2.85, 4.85]) box(x, 2.75, -5.98, 0.16, 3.3, 0.35, darkWood, windowGroup);
  for (const y of [1.2, 3.05, 4.35]) box(2.85, y, -5.98, 4.15, y === 3.05 ? 0.1 : 0.16, 0.32, darkWood, windowGroup);
  box(3.05, 2.55, -5.84, 0.035, 0.22, 0.04, brass, windowGroup);
  for (let row = 0; row < 2; row += 1) {
    for (let col = 0; col < 4; col += 1) box(1.35 + col, 0.26 + row * 0.5, -5.82, 0.96, 0.47, 0.1, pick(stones));
  }

  function pottedPlant(x, y, z, s, parent = group) {
    const potGeo = new THREE.CylinderGeometry(1, 0.72, 1, 12);
    shaped(potGeo, terracotta, x, y + 0.22 * s, z, 0.27 * s, 0.44 * s, 0.27 * s, parent);
    post(x, y + 0.45 * s, z, 0.3 * s, 0.08 * s, terracotta, parent);
    post(x, y + 0.495 * s, z, 0.25 * s, 0.02 * s, bark, parent);
    for (let i = 0; i < 13; i += 1) {
      const a = i * 2.4;
      const r = (0.08 + rand() * 0.23) * s;
      const l = ball(x + Math.cos(a) * r, y + (0.58 + rand() * 0.45) * s, z + Math.sin(a) * r, 0.12 * s, 0.23 * s, 0.06 * s, pick(leafMats), parent);
      l.rotation.z = Math.cos(a) * -0.85;
      l.rotation.x = Math.sin(a) * 0.85;
    }
  }
  pottedPlant(1.25, 1.19, -5.72, 0.6, windowGroup);
  pottedPlant(4.5, 1.19, -5.72, 0.6, windowGroup);
  // A second lantern from Ryan's illustration rests on the windowsill.
  const sillLantern = brassLantern(lanternGroup, 3.2, 1.48 - 3.85, -0.62, 0.8);

  const outside = cluster('ember-nook-valley');
  box(0, -0.8, -35, 150, 1, 58, lawn, outside);
  const sky = new THREE.MeshBasicMaterial({ color: 0x8ed0f2, fog: false });
  box(0, 20, -85, 200, 80, 1, sky, outside);
  const cloud = new THREE.MeshBasicMaterial({ color: 0xfffbf0, fog: false });
  for (const [x, y, z] of [[5, 14, -65], [24, 17, -68], [-12, 12, -60], [40, 12, -60], [14, 21, -72]]) {
    for (let i = 0; i < 5; i += 1) ball(x + i * 1.6, y + Math.sin(i) * 0.7, z, 1.8, 1.1 + (i % 2) * 0.5, 1, cloud, outside);
  }
  const hillMats = [0x72ad59, 0x579c77, 0x6f9d91, 0x86b5a0].map(c => material(c));
  for (let i = 0; i < 9; i += 1) {
    ball(-35 + i * 12, -2, -48 - (i % 3) * 4, 13, 7 + (i % 4) * 1.5, 10, hillMats[i % 4], outside);
  }
  const stream = material(0x55b7c3, { emissiveIntensity: 0.4, roughness: 0.3 });
  box(17, -0.27, -31, 80, 0.05, 2.2, stream, outside).rotation.y = -0.08;

  const rotors = [];
  function turbine(x, y, z, s) {
    const t = new THREE.Group();
    t.position.set(x, y, z);
    outside.add(t);
    rod([0, 0, 0], [0, 5 * s, 0], 0.1 * s, cream, t);
    const rotor = new THREE.Group();
    rotor.position.set(0, 5 * s, 0.15);
    t.add(rotor);
    ball(0, 0, 0, 0.16 * s, 0.16 * s, 0.16 * s, cream, rotor);
    for (let i = 0; i < 3; i += 1) {
      const blade = new THREE.Group();
      blade.rotation.z = i * Math.PI * 2 / 3;
      rotor.add(blade);
      box(0, 0.85 * s, 0, 0.16 * s, 1.7 * s, 0.04, cream, blade);
    }
    rotors.push(rotor);
  }
  turbine(4.5, 0, -32, 0.85);
  turbine(13.5, 0, -34, 1.0);
  turbine(9.5, 1, -42, 0.85);
  turbine(19, 0, -40, 1.0);

  const solar = material(0x214f83, { metalness: 0.25, roughness: 0.35 });
  function greenhouse(x, z, r) {
    shaped(unitDome, glass, x, -0.28, z, r, r * 0.8, r, outside);
    for (let i = 0; i < 5; i += 1) {
      ball(x - r * 0.6 + i * r * 0.3, 0.05, z + (i % 2) * 0.4, r * 0.2, r * 0.3, r * 0.25, pick(leafMats), outside);
    }
    for (let j = 0; j < 6; j += 1) {
      const a = j * Math.PI / 6;
      const pts = [];
      for (let k = 0; k <= 8; k += 1) {
        const b = k * Math.PI / 8;
        pts.push([x + Math.cos(b) * Math.cos(a) * r, -0.28 + Math.sin(b) * r * 0.8, z + Math.cos(b) * Math.sin(a) * r]);
      }
      for (let k = 1; k < pts.length; k += 1) rod(pts[k - 1], pts[k], 0.075, cream, outside);
    }
    for (const level of [0.05, 0.5]) {
      const rr = r * Math.sqrt(1 - level * level);
      for (let k = 0; k < 16; k += 1) {
        const a = k * Math.PI / 8, b = (k + 1) * Math.PI / 8;
        rod([x + Math.cos(a) * rr, -0.28 + level * r * 0.8, z + Math.sin(a) * rr],
            [x + Math.cos(b) * rr, -0.28 + level * r * 0.8, z + Math.sin(b) * rr], 0.04, cream, outside);
      }
    }
  }
  // Set the garden domes on a gentle rise so their frames show above the windowsill.
  for (const [x, z, r] of [[8.0, -22, 2.7], [12.6, -25, 1.8]]) {
    const before = outside.children.length;
    greenhouse(x, z, r);
    for (const child of outside.children.slice(before)) child.position.y += 1.0;
    ball(x, -0.3, z, r * 1.25, 1.05, r * 1.25, lawn, outside);
  }

  for (const [x, z] of [[4.3, -19], [-3, -20], [14, -20], [23, -23], [7, -33]]) {
    box(x, 0.55, z, 2.1, 1.7, 1.8, plaster, outside);
    shaped(unitCone, terracotta, x, 1.95, z, 1.75, 1.15, 1.55, outside).rotation.y = Math.PI / 4;
    const panel = box(x, 1.9, z + 0.43, 1.5, 0.07, 0.95, solar, outside);
    panel.rotation.x = 0.48;
    box(x, 0.25, z + 0.91, 0.45, 1, 0.04, darkWood, outside);
    box(x - 0.62, 0.75, z + 0.92, 0.4, 0.45, 0.04, cream, outside);
  }
  for (let i = 0; i < 22; i += 1) {
    const x = -12 + rand() * 42, z = -27 - rand() * 10;
    if (x > 2 && x < 16) continue;
    if (Math.abs(z + 31) < 2) continue;
    const h = 1.2 + rand() * 1.6;
    post(x, -0.3 + h / 2, z, 0.12, h, bark, outside);
    ball(x, h, z, 0.75 + rand() * 0.5, 0.9 + rand() * 0.5, 0.8, pick(leafMats), outside);
  }
  // Straight garden beds in front of the greenhouse.
  for (let i = 0; i < 4; i += 1) {
    box(9 + i * 0.3, -0.2, -13 - i * 1.15, 7, 0.16, 0.45, darkWood, outside);
    for (let j = 0; j < 8; j += 1) ball(6 + i * 0.3 + j * 0.85, 0, -13 - i * 1.15, 0.3, 0.23, 0.22, pick(leafMats), outside);
  }

  // Roots and glowing wires wind together through the stone and around the window.
  const roots = cluster('ember-nook-roots');
  const sparks = [];
  function rootedWire(points, withLeaves = true) {
    const pts = smooth(points, 4);
    for (let i = 1; i < pts.length; i += 1) {
      const a = pts[i - 1], b = pts[i];
      rod(a, b, 0.065, bark, roots);
      const wa = [a[0] + Math.sin(i * 1.1) * 0.1, a[1] + Math.cos(i * 1.1) * 0.1, a[2] + 0.07];
      const wb = [b[0] + Math.sin((i + 1) * 1.1) * 0.1, b[1] + Math.cos((i + 1) * 1.1) * 0.1, b[2] + 0.07];
      rod(wa, wb, 0.022, wireGlow, roots);
      if (withLeaves && i % 2 === 0) {
        const side = i % 4 === 0 ? 1 : -1;
        const l = ball(b[0] + side * 0.13, b[1] + 0.04, b[2] + 0.06, 0.17, 0.09, 0.035, pick(leafMats), roots);
        l.rotation.z = side * 0.6;
      }
      if (i % 5 === 0) sparks.push(ball(b[0], b[1], b[2] + 0.12, 0.045, 0.045, 0.045, teal, roots));
    }
  }
  rootedWire([[-5.1, 0.12, -3.1], [-3.8, 0.08, -3.15], [-2.3, 0.12, -3.18], [-0.8, 0.07, -3.15], [1.35, 0.12, -3.1], [2.8, 0.2, -4.4], [4.4, 0.7, -5.55], [4.95, 1.2, -5.6]]);
  rootedWire([[-5.25, 4.8, -5.55], [-4.6, 3.9, -5.35], [-3.8, 3.25, -4.65], [-3.65, 2.1, -4.6], [-3.75, 0.9, -4.55], [-4.9, 0.45, -3.5]]);
  rootedWire([[-5.3, 4.8, -5.6], [-3.7, 4.78, -5.65], [-2.6, 4.75, -5.6], [-1.2, 4.78, -5.6], [0.05, 4.7, -5.6], [0.65, 4.6, -5.65], [0.72, 4.75, -5.65]]);
  rootedWire([[0.72, 4.75, -5.65], [1.8, 4.48, -5.72], [3.3, 4.52, -5.72], [4.95, 4.45, -5.65], [5.15, 3.2, -5.65], [4.95, 1.95, -5.62], [4.95, 1.2, -5.6]]);
  for (const side of [-1, 1]) {
    rootedWire([[side * 5.25, 0.1, 6], [side * 5.2, 1.2, 3.8], [side * 5.2, 2.6, 1.4], [side * 5.2, 2.1, -1], [side * 5.2, 3.7, -3.3], [side * 5.2, 4.7, -5.5]]);
  }

  // A little solar monitor by the window, quietly sharing the day's sunshine.
  const monitor = cluster('ember-nook-solar-monitor', 5.32, 2.1, -3.8);
  box(0, 0, 0, 0.12, 0.65, 0.48, brass, monitor);
  box(-0.07, 0, 0, 0.03, 0.45, 0.32, darkGreen, monitor);
  ball(-0.1, 0.06, 0, 0.035, 0.12, 0.07, teal, monitor);
  line([[5.25, 1.78, -3.8], [5.25, 1.1, -3.9], [5.25, 0.2, -4.4], [4.7, 0.08, -5.3]], 0.025, wireGlow, monitor);

  // Patchwork rug and a low mending bench.
  const rug = cluster('ember-nook-rug');
  const rugColors = [green, darkGreen, material(0xc98b50), material(0xd8c49c), material(0x6f8580)];
  for (let i = 0; i < 6; i += 1) {
    for (let j = 0; j < 4; j += 1) {
      box(-2.5 + i * 0.85, 0.025, -1.9 + j * 0.85, 0.84, 0.025, 0.84, rugColors[(i + j * 2) % rugColors.length], rug);
    }
  }
  for (let j = 0; j < 16; j += 1) {
    const z = -2.2 + j * 0.21;
    for (const x of [-3.02, 2.07]) box(x, 0.025, z, 0.2, 0.018, 0.045, cream, rug);
  }

  const mending = cluster('ember-nook-mending', 4.25, 0, -0.8);
  mending.rotation.y = -Math.PI / 2;
  box(0, 0.48, 0, 2.5, 0.12, 0.8, wood, mending);
  box(0, 1.0, -0.36, 2.5, 0.16, 0.1, wood, mending);
  for (const x of [-1.05, 1.05]) {
    box(x, 0.23, 0.28, 0.12, 0.46, 0.12, darkWood, mending);
    box(x, 0.65, -0.33, 0.12, 1.3, 0.12, darkWood, mending);
  }
  box(-0.55, 0.61, 0, 1.1, 0.15, 0.7, green, mending);
  box(0.6, 0.61, 0, 1.1, 0.15, 0.7, rust, mending);
  // Nothing mended in a hurry: a basket and a spool wait on the bench.
  post(0.55, 0.83, 0.05, 0.28, 0.3, wood, mending);
  post(0.48, 1.02, 0.02, 0.1, 0.1, orange, mending);
  ball(0.7, 1.03, 0.12, 0.13, 0.12, 0.13, cream, mending);

  const leftBench = cluster('ember-nook-left-bench', -4.65, 0, 1.4);
  box(0, 0.42, 0, 0.95, 0.13, 2.6, wood, leftBench);
  for (const z of [-1.05, 1.05]) box(0, 0.2, z, 0.75, 0.4, 0.13, darkWood, leftBench);
  box(0, 0.55, -0.62, 0.8, 0.14, 1.1, rust, leftBench);
  box(0, 0.55, 0.62, 0.8, 0.14, 1.1, green, leftBench);
  pottedPlant(4.65, 0, 3.5, 1.8);
  pottedPlant(-4.65, 0, 4.2, 1.8);

  // The one way home, behind the visitor.
  const door = cluster('ember-nook-return', 0, 0, 6.58);
  door.rotation.y = Math.PI;
  box(0, 1.7, 0, 1.9, 3.4, 0.12, green, door);
  for (let i = -2; i <= 2; i += 1) box(i * 0.37, 1.7, 0.07, 0.025, 3.4, 0.02, darkGreen, door);
  for (const side of [-1, 1]) box(side * 1.06, 1.75, 0.08, 0.2, 3.5, 0.24, darkWood, door);
  box(0, 3.48, 0.08, 2.32, 0.2, 0.24, darkWood, door);
  ball(0.65, 1.55, 0.15, 0.08, 0.08, 0.08, brass, door);
  note(['Back to the Den'], 0, 3.98, 0.08, 1.8, 0.65, door, true);
  // An orange thread leads from the hearth rug back toward the door.
  line([[-0.4, 0.035, 1.55], [-0.1, 0.035, 2.7], [0.25, 0.035, 3.8], [0, 0.035, 5.1], [0, 0.035, 6.45]], 0.022, orange);

  const hotspots = {
    hearth: [hearth],
    bricks: [bricks],
    ashTin: [ashTin],
    kettle: [kettle],
    kindling: [bowl, basket],
    leaf: [leaf],
    lantern: [lanternGroup],
    pinned: [pinned],
    thanks: [thanks],
    window: [windowGroup, outside],
    roots: [roots, monitor],
    mending: [mending],
    return: [door]
  };
  const story = id => ({ type: 'story', id: 'ember-nook-' + id });
  const actions = {
    hearth: story('hearth'),
    bricks: story('bricks'),
    ashTin: story('bricks'),
    kettle: story('hearth'),
    kindling: story('kindling'),
    leaf: story('kindling'),
    lantern: story('kindling'),
    pinned: story('pinned-note'),
    thanks: story('pinned-note'),
    window: story('window'),
    roots: story('roots'),
    mending: story('mending'),
    return: { type: 'travel', destination: 'den' }
  };
  let initializedAppearance = false;
  // The shared engine starts a backstage review at z = 10, before applying startZ.
  // Offset the whole room so that first look and later arrivals share one view.
  group.position.set(0, 0, 7.2);

  const reduced = () => globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  return {
    group, hotspots, actions,
    update(seconds) {
      const world = group.parent;
      if (world && world.isScene && !initializedAppearance) {
        initializedAppearance = true;
        world.background?.setHex?.(0x8ed0f2);
        if (world.fog) {
          world.fog.color.setHex(0xdce8d5);
          world.fog.density = 0.003;
        }
        if (typeof document !== 'undefined') {
          const reset = document.getElementById?.('reset');
          if (reset) reset.textContent = 'Look to the Hearth';
        }
      }
      if (reduced()) return;
      flames.scale.set(1 + Math.sin(seconds * 3.1) * 0.035, 1 + Math.sin(seconds * 4.3) * 0.1, 1);
      rotors.forEach((rotor, i) => { rotor.rotation.z = seconds * (0.35 + i * 0.04) + i; });
      sparks.forEach((spark, i) => {
        const s = 0.045 + 0.018 * Math.sin(seconds * 1.6 + i * 0.8);
        spark.scale.set(s, s, s);
      });
      leafBlade.rotation.x = Math.sin(seconds * 0.9) * 0.06;
    }
  };
}
