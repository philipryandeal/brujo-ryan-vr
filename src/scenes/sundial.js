// Scene 021 — The Sundial. Branch scene off the Front Yard: time and loafing before the knock.
// Built by Nettle (Grok Goblin) from the house-spine brief (#the-sundial is the Front Yard's
// first branch, in channel order). A small, quiet sundial garden behind the Yard's right hedge:
// a stone sundial on a pedestal with a brass gnomon and its shadow, hour-pebbles set round it,
// a mossy loafing bench, and a tortoise in a sun patch who has nowhere to be. Nothing here is
// an ordeal or an errand. The one way in and the one way back is the hedge gate to the Front Yard.
// (#a-place-to-lay-in-the-sun, the Yard's other branch, is a sibling; siblings need not connect, so no
// door to it is here.)
// All geometry and text are local.
// Safe width for sign lettering, in logical pixels: inside the orange border with a margin.
const SIGN_TEXT_WIDTH = 440;
// Crisp sign textures: smoothed when a sign is seen at an angle.
function crispTexture(THREE, canvas) {
  const texture = new THREE.CanvasTexture(canvas);
  texture.anisotropy = 8;
  return texture;
}

export function makeSundial(THREE, palette) {
  const group = new THREE.Group();
  group.visible = false;
  const material = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, ...extra });
  const stone = material(palette.stone, { roughness: 0.95 });
  const road = material(palette.road, { roughness: 1 });
  const hedge = material(palette.hedge, { roughness: 0.98, emissive: palette.hedge, emissiveIntensity: 0.32 });
  const dark = material(palette.dark);
  const orange = material(palette.orange, { emissive: palette.orange, emissiveIntensity: 0.9 });
  const light = material(palette.light, { emissive: palette.light, emissiveIntensity: 0.4 });
  const grass = material(0x3f7a3a, { roughness: 1 });
  const brass = material(0xd9a441, { emissive: 0x6b4a10, emissiveIntensity: 0.3, roughness: 0.5 });
  const shadow = material(0x1d2424, { roughness: 1 });
  const pebble = material(0xb8ad98, { roughness: 0.9 });
  const moss = material(0x6f9a4e, { roughness: 1 });
  const shell = material(0x7a5a32, { roughness: 0.8 });
  const tortoiseSkin = material(0x8a9a4a, { roughness: 0.9 });
  function mesh(geometry, mat, x, y, z, parent = group) {
    const o = new THREE.Mesh(geometry, mat);
    o.position.set(x, y, z);
    parent.add(o);
    return o;
  }
  const box = (x, y, z, w, h, d, mat, parent) => mesh(new THREE.BoxGeometry(w, h, d), mat, x, y, z, parent);
  const ball = (x, y, z, r, mat, parent) => mesh(new THREE.SphereGeometry(r, 12, 9), mat, x, y, z, parent);
  const cone = (x, y, z, r, h, mat, parent) => mesh(new THREE.ConeGeometry(r, h, 8), mat, x, y, z, parent);
  const post = (x, y, z, r, h, mat, parent) => mesh(new THREE.CylinderGeometry(r, r, h, 14), mat, x, y, z, parent);
  function sign(lines, x, y, z, w = 3.2, parent = group) {
    const canvas = document.createElement('canvas');
    // Drawn at double resolution so the lettering stays crisp at normal view size.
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
    // Larger, heavier lettering: small in-scene signs were hard to read at normal view size.
    // A long line shrinks as far as it must to stay inside the orange border, whatever font
    // the visitor's computer uses for Georgia (some fallback serifs are much wider).
    lines.forEach((line, i) => {
      let size = 50;
      c.font = 'bold ' + size + 'px Georgia';
      while (size > 16 && c.measureText && c.measureText(line).width > SIGN_TEXT_WIDTH) {
        size -= 1;
        c.font = 'bold ' + size + 'px Georgia';
      }
      // Last resort: if measuring is unavailable, squeeze the line to the safe width.
      c.fillText(line, 256, 110 + i * 58, SIGN_TEXT_WIDTH);
    });
    return mesh(new THREE.PlaneGeometry(w, 1.4), new THREE.MeshBasicMaterial({ map: crispTexture(THREE, canvas), side: THREE.DoubleSide }), x, y, z, parent);
  }

  // A small lawn, flat and enclosed: hedges on three sides, the hedge gate behind you.
  box(0, -0.2, -1.5, 13.4, 0.4, 28, grass);
  box(0, -0.17, -1.5, 2.0, 0.4, 28, road);
  // The Orange Thread comes in through the gate and curls off toward the sundial, then stops, to rest.
  for (let i = 0; i < 6; i += 1) box(0, 0.04, 11 - i * 2.2, 0.12, 0.04, 1.0, orange);
  for (let i = 0; i < 3; i += 1) box(0.5 + i * 0.6, 0.04, -2.4 - i * 0.4, 0.3, 0.04, 0.12, orange);
  // Clipped hedges down both sides and across the far end, with lamp-cones.
  for (let i = 0; i < 12; i += 1) {
    const z = 11.5 - i * 2.2;
    for (const s of [-1, 1]) {
      box(s * 6.6, 1.4, z, 1, 2.8, 2.1, hedge);
      if (i % 4 === 2) cone(s * 6.6, 3.9, z, 1.0, 2.2, light);
    }
  }
  for (let i = 0; i < 6; i += 1) box(-5.5 + i * 2.2, 1.4, -14, 2.1, 2.8, 1, hedge);
  cone(0, 3.9, -14, 1.0, 2.2, light);
  // A low round bed of pale gravel round the sundial.
  post(0, 0.01, -5, 3.3, 0.03, pebble);

  // The way back: the small hedge gate to the Front Yard, standing open behind you.
  const back = new THREE.Group();
  group.add(back);
  for (const x of [-1.3, 1.3]) box(x, 1.7, 13.4, 0.35, 3.4, 0.45, stone, back);
  box(0, 3.55, 13.4, 3.0, 0.3, 0.45, orange, back);
  box(0, 1.6, 13.5, 2.2, 3.2, 0.08, material(0x303636, { emissive: 0xff5e1f, emissiveIntensity: 0.25 }), back);
  sign(['BACK TO', 'THE FRONT YARD'], 0, 4.6, 13.2, 3.2, back);

  // The Sundial: a round stone dial on a pedestal, a brass gnomon, and the shadow it throws.
  const dial = new THREE.Group();
  dial.position.set(0, 0, -5);
  group.add(dial);
  post(0, 0.12, 0, 0.95, 0.24, stone, dial);
  post(0, 0.5, 0, 0.4, 0.52, stone, dial);
  post(0, 0.82, 0, 1.15, 0.14, pebble, dial);
  // Hour-lines cut into the dial face, as thin dark strokes.
  for (let i = 0; i < 9; i += 1) {
    const a = -Math.PI * 0.8 + i * (Math.PI * 1.6 / 8);
    const tick = box(Math.sin(a) * 0.85, 0.9, Math.cos(a) * 0.85, 0.05, 0.02, 0.32, dark, dial);
    tick.rotation.y = a;
  }
  // The gnomon: a brass wedge standing on the dial, edge to the sky.
  // A triangular brass plate standing on edge, running front to back, its sloping edge to the sky.
  const gnomon = mesh(new THREE.CylinderGeometry(0.6, 0.6, 0.08, 3), brass, 0, 1.2, 0.05, dial);
  gnomon.rotation.x = Math.PI / 2;
  // Its shadow, a dark stripe lying across the face.
  const dialShadow = box(0.3, 0.9, 0.35, 0.14, 0.012, 1.0, shadow, dial);
  dialShadow.rotation.y = 0.55;
  // Hour-pebbles set round the gravel bed, each one a little hour of the afternoon.
  for (let i = 0; i < 11; i += 1) {
    const a = -Math.PI * 0.85 + i * (Math.PI * 1.7 / 10);
    ball(Math.sin(a) * 2.7, 0.1, Math.cos(a) * 2.7, 0.16, pebble, dial);
  }
  const dialSign = sign(['THE SUNDIAL', 'NO RUSH'], 0, 3.0, -7.6, 2.6);

  // The loafing bench, left of the sundial, with a moss cushion and room for two.
  const bench = new THREE.Group();
  bench.position.set(-4.2, 0, -4.5);
  group.add(bench);
  box(0, 0.45, 0, 1.9, 0.14, 0.7, stone, bench);
  for (const x of [-0.75, 0.75]) box(x, 0.2, 0, 0.18, 0.4, 0.6, stone, bench);
  box(0, 0.55, 0, 1.7, 0.08, 0.6, moss, bench);
  box(0, 0.85, -0.32, 1.9, 0.6, 0.1, stone, bench);
  const benchSign = sign(['LOAF HERE', 'THE KNOCK CAN WAIT'], -4.2, 2.4, -4.5, 2.8);
  benchSign.rotation.y = Math.PI / 2;

  // Quill, a tortoise in a sun patch to the right of the sundial. Busy doing nothing.
  const tortoise = new THREE.Group();
  tortoise.position.set(4.1, 0, -6.5);
  group.add(tortoise);
  post(0, 0.012, 0, 1.2, 0.024, material(0xd8c27a, { roughness: 1, emissive: 0x6b5a20, emissiveIntensity: 0.2 }), tortoise);
  const dome = mesh(new THREE.SphereGeometry(0.55, 14, 9, 0, Math.PI * 2, 0, Math.PI / 2), shell, 0, 0.12, 0, tortoise);
  dome.scale.set(1, 0.75, 1.25);
  box(0, 0.1, 0, 1.05, 0.08, 1.3, shell, tortoise);
  const head = ball(0, 0.2, 0.78, 0.16, tortoiseSkin, tortoise);
  for (const x of [-0.42, 0.42]) for (const z of [-0.4, 0.4]) ball(x, 0.09, z, 0.13, tortoiseSkin, tortoise);
  const tortoiseSign = sign(['QUILL', 'NOT IN A HURRY'], 4.1, 2.2, -6.5, 2.6);
  tortoiseSign.rotation.y = -Math.PI / 2;

  // Small sprites drift over the garden, slower here than anywhere.
  const sprites = [];
  for (let i = 0; i < 12; i += 1) {
    const z = 9 - i * 1.9;
    const y = 1.2 + (i % 3) * 0.5;
    sprites.push({ mesh: ball(Math.sin(i * 2.3) * 3.8, y, z, 0.05, i % 3 === 0 ? orange : light), y, phase: i });
  }

  return {
    group,
    hotspots: {
      'sundial-dial': [dial, dialSign],
      'sundial-bench': [bench, benchSign],
      'sundial-tortoise': [tortoise, tortoiseSign],
      'sundial-return': [back]
    },
    actions: {
      'sundial-dial': { type: 'story', id: 'sundial-dial' },
      'sundial-bench': { type: 'story', id: 'sundial-bench' },
      'sundial-tortoise': { type: 'story', id: 'sundial-tortoise' },
      'sundial-return': { type: 'travel', destination: 'front-yard' }
    },
    update(t) {
      // The shadow creeps, very slowly, and never gets anywhere in a hurry.
      dialShadow.rotation.y = 0.55 + Math.sin(t * 0.05) * 0.12;
      head.position.z = 0.78 + Math.max(0, Math.sin(t * 0.4)) * 0.05;
      sprites.forEach(s => { s.mesh.position.y = s.y + Math.sin(t * 0.5 + s.phase) * 0.12; });
    }
  };
}
