// Scene 022 — A Place to Lay in the Sun. Branch scene off the Front Yard: a warm hollow to lie down in.
// Built by Nettle (Grok Goblin) from the house-spine brief (#a-place-to-lay-in-the-sun is the Front Yard's
// second branch, in channel order). A sun-warmed hollow behind the Yard's left hedge, open to the sky:
// a worn blanket spread on soft grass, a low flat warm stone, a hammock slung between two posts,
// a jug of lemonade on a low stone table under a small awning in the shade at the edge, and Marmalade, a cat asleep in the sun. Nothing here is
// an ordeal or an errand. The one way in and the one way back is the hedge gate to the Front Yard.
// (The Sundial, the Yard's other branch, is a sibling; siblings need not connect, so no door to it is here.)
// All geometry and text are local.
// Safe width for sign lettering, in logical pixels: inside the orange border with a margin.
const SIGN_TEXT_WIDTH = 440;
// Crisp sign textures: smoothed when a sign is seen at an angle.
function crispTexture(THREE, canvas) {
  const texture = new THREE.CanvasTexture(canvas);
  texture.anisotropy = 8;
  return texture;
}

export function makeLayInTheSun(THREE, palette) {
  const group = new THREE.Group();
  group.visible = false;
  const material = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, ...extra });
  const stone = material(palette.stone, { roughness: 0.95 });
  const hedge = material(palette.hedge, { roughness: 0.98, emissive: palette.hedge, emissiveIntensity: 0.32 });
  const orange = material(palette.orange, { emissive: palette.orange, emissiveIntensity: 0.9 });
  const light = material(palette.light, { emissive: palette.light, emissiveIntensity: 0.4 });
  const grass = material(0x4a8a3c, { roughness: 1 });
  const warmStone = material(0xc9b48a, { roughness: 0.9, emissive: 0x5a4520, emissiveIntensity: 0.18 });
  const blanket = material(0xc8563a, { roughness: 1 });
  const blanketStripe = material(0xf0d9a0, { roughness: 1 });
  const quilt = material(0x5b7fb5, { roughness: 1 });
  const hammockCloth = material(0xe8c66a, { roughness: 0.9 });
  const wood = material(0x6e4a2c, { roughness: 0.9 });
  const rope = material(0xd8c9a4, { roughness: 1 });
  const glass = material(0xf3e7b8, { roughness: 0.3, emissive: 0x8a7420, emissiveIntensity: 0.2 });
  const lemonade = material(0xf2d24a, { roughness: 0.3, emissive: 0x7a6410, emissiveIntensity: 0.25 });
  const ginger = material(0xe08a2e, { roughness: 0.9 });
  const gingerStripe = material(0xb8641c, { roughness: 0.9 });
  const sunPatch = material(0xf1dc8a, { roughness: 1, emissive: 0x8a7428, emissiveIntensity: 0.3 });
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

  // A sun-warmed hollow, flat and open to the sky: hedges on three sides, the hedge gate behind you.
  box(0, -0.2, -1.5, 13.4, 0.4, 28, grass);
  // The Orange Thread comes in through the gate, wanders off the path and lies down in the grass.
  for (let i = 0; i < 5; i += 1) box(0, 0.04, 11 - i * 2.2, 0.12, 0.04, 1.0, orange);
  for (let i = 0; i < 4; i += 1) box(-0.5 - i * 0.55, 0.04, 1.6 - i * 0.9, 0.3, 0.04, 0.12, orange);
  // Clipped hedges down both sides and across the far end, with a few lamp-cones.
  for (let i = 0; i < 12; i += 1) {
    const z = 11.5 - i * 2.2;
    for (const s of [-1, 1]) {
      box(s * 6.6, 1.4, z, 1, 2.8, 2.1, hedge);
      if (i % 4 === 0) cone(s * 6.6, 3.9, z, 1.0, 2.2, light);
    }
  }
  for (let i = 0; i < 6; i += 1) box(-5.5 + i * 2.2, 1.4, -14, 2.1, 2.8, 1, hedge);

  // The way back: the small hedge gate to the Front Yard, standing open behind you.
  const back = new THREE.Group();
  group.add(back);
  for (const x of [-1.3, 1.3]) box(x, 1.7, 13.4, 0.35, 3.4, 0.45, stone, back);
  box(0, 3.55, 13.4, 3.0, 0.3, 0.45, orange, back);
  box(0, 1.6, 13.5, 2.2, 3.2, 0.08, material(0x303636, { emissive: 0xff5e1f, emissiveIntensity: 0.25 }), back);
  sign(['BACK TO', 'THE FRONT YARD'], 0, 4.6, 13.2, 3.2, back);

  // The place itself: a worn blanket spread out in a warm patch of sun, soft grass all round.
  const blanketSpot = new THREE.Group();
  blanketSpot.position.set(0, 0, -5);
  group.add(blanketSpot);
  post(0, 0.008, 0, 3.0, 0.016, sunPatch, blanketSpot);
  box(0, 0.03, 0, 2.8, 0.04, 2.2, blanket, blanketSpot);
  for (const z of [-0.7, 0.7]) box(0, 0.052, z, 2.8, 0.006, 0.18, blanketStripe, blanketSpot);
  // A folded quilt at one corner, in case the afternoon turns cool.
  box(1.0, 0.14, -0.75, 0.7, 0.18, 0.55, quilt, blanketSpot);
  box(1.0, 0.24, -0.75, 0.66, 0.04, 0.5, blanketStripe, blanketSpot);
  const blanketSign = sign(['A PLACE TO LAY IN THE SUN', 'LIE DOWN A WHILE'], 0, 3.0, -8.6, 4.2);

  // A low flat warm stone, left of the blanket, good for sitting or for stretching out on.
  const warm = new THREE.Group();
  warm.position.set(-4.2, 0, -5.2);
  group.add(warm);
  const slab = mesh(new THREE.CylinderGeometry(1.15, 1.25, 0.36, 9), warmStone, 0, 0.18, 0, warm);
  slab.scale.set(1, 1, 0.8);
  const warmSign = sign(['THE WARM STONE', 'SIT OR STRETCH'], -4.2, 2.4, -5.2, 2.8);
  warmSign.rotation.y = Math.PI / 2;

  // A hammock slung between two posts, right of the blanket, swaying almost not at all.
  const hammock = new THREE.Group();
  hammock.position.set(4.0, 0, -2.6);
  group.add(hammock);
  for (const z of [-1.7, 1.7]) post(0, 1.2, z, 0.12, 2.4, wood, hammock);
  const swing = new THREE.Group();
  hammock.add(swing);
  const bed = box(0, 0.85, 0, 0.9, 0.08, 2.3, hammockCloth, swing);
  bed.rotation.x = 0;
  for (const z of [-1.35, 1.35]) {
    const line = box(0, 1.45, z * 1.12, 0.04, 0.04, 0.7, rope, swing);
    line.rotation.x = z > 0 ? -0.7 : 0.7;
  }
  for (const x of [-0.46, 0.46]) box(x, 0.95, 0, 0.05, 0.2, 2.3, hammockCloth, swing);
  const hammockSign = sign(['THE HAMMOCK', 'SWAY GENTLY'], 4.0, 3.2, -2.6, 2.6);
  hammockSign.rotation.y = -Math.PI / 2;

  // Marmalade, a ginger cat curled up asleep on the warm stone's edge of the sun. Purring, probably.
  const cat = new THREE.Group();
  cat.position.set(3.6, 0, -7.0);
  group.add(cat);
  post(0, 0.01, 0, 1.0, 0.02, sunPatch, cat);
  const body = ball(0, 0.24, 0, 0.36, ginger, cat);
  body.scale.set(1.15, 0.7, 1.0);
  for (const x of [-0.18, 0.05]) box(x, 0.44, 0, 0.06, 0.04, 0.5, gingerStripe, cat);
  const head = ball(0.3, 0.26, 0.2, 0.2, ginger, cat);
  for (const x of [0.22, 0.4]) cone(x, 0.46, 0.2, 0.07, 0.14, ginger, cat);
  const tail = mesh(new THREE.TorusGeometry(0.36, 0.05, 6, 14, Math.PI * 1.3), gingerStripe, 0, 0.1, 0, cat);
  tail.rotation.x = -Math.PI / 2;
  const catSign = sign(['MARMALADE', 'ASLEEP IN THE SUN'], 3.6, 2.2, -7.0, 2.8);
  catSign.rotation.y = -Math.PI / 2;

  // A jug of lemonade on a low stone table in the shade at the edge of the hollow, left side,
  // with a cup beside it. A little canvas awning on two poles, set against the left hedge,
  // throws the shade; the dark patch under it is that shade, so the jug is plainly out of the sun
  // and apart from the warm stone.
  const jug = new THREE.Group();
  jug.position.set(-4.3, 0, -9.8);
  group.add(jug);
  const shadePatch = material(0x27492a, { roughness: 1 });
  const awningCloth = material(0xe9dcc0, { roughness: 0.95 });
  const awningStripe = material(0xd98a5b, { roughness: 0.95 });
  const pole = material(0x6e4a2c, { roughness: 0.9 });
  box(0.1, 0.012, 0.1, 2.9, 0.024, 2.3, shadePatch, jug);
  // The low stone table: a stone top on a stout stone foot.
  box(0, 0.2, 0, 0.34, 0.4, 0.34, stone, jug);
  box(0, 0.44, 0, 1.35, 0.09, 0.9, stone, jug);
  // The jug and its cup, standing on the table top.
  post(0, 0.49 + 0.3, 0, 0.3, 0.6, glass, jug);
  post(0, 0.49 + 0.63, 0, 0.17, 0.08, glass, jug);
  post(0, 0.49 + 0.57, 0, 0.15, 0.02, lemonade, jug);
  post(0.48, 0.49 + 0.11, 0.18, 0.12, 0.22, glass, jug);
  // The awning: two wooden poles by the hedge holding a striped canvas roof over the table.
  for (const z of [-0.95, 0.95]) post(-1.25, 1.7, z, 0.06, 3.4, pole, jug);
  const roof = box(-0.45, 3.42, 0, 1.9, 0.06, 2.3, awningCloth, jug);
  roof.rotation.z = -0.12;
  for (const z of [-0.7, 0, 0.7]) {
    const stripe = box(-0.45, 3.455, z, 1.9, 0.062, 0.22, awningStripe, jug);
    stripe.rotation.z = -0.12;
  }
  box(-0.45, 3.3, 1.16, 1.9, 0.2, 0.04, awningStripe, jug);
  const jugSign = sign(['LEMONADE', 'HELP YOURSELF'], -4.3, 2.4, -9.8, 2.6);
  jugSign.rotation.y = Math.PI / 2;

  // Small sprites drift over the hollow, slow and drowsy, like dust in sunlight.
  const sprites = [];
  for (let i = 0; i < 14; i += 1) {
    const z = 9 - i * 1.7;
    const y = 1.4 + (i % 3) * 0.6;
    sprites.push({ mesh: ball(Math.sin(i * 1.9) * 4.2, y, z, 0.045, i % 4 === 0 ? orange : light), y, phase: i });
  }

  return {
    group,
    hotspots: {
      'lay-blanket': [blanketSpot, blanketSign],
      'lay-stone': [warm, warmSign],
      'lay-hammock': [hammock, hammockSign],
      'lay-cat': [cat, catSign],
      'lay-lemonade': [jug, jugSign],
      'lay-in-the-sun-return': [back]
    },
    actions: {
      'lay-blanket': { type: 'story', id: 'lay-blanket' },
      'lay-stone': { type: 'story', id: 'lay-stone' },
      'lay-hammock': { type: 'story', id: 'lay-hammock' },
      'lay-cat': { type: 'story', id: 'lay-cat' },
      'lay-lemonade': { type: 'story', id: 'lay-lemonade' },
      'lay-in-the-sun-return': { type: 'travel', destination: 'front-yard' }
    },
    update(t) {
      // The hammock sways a little, the cat breathes, and the sprites drift like warm dust.
      swing.rotation.z = Math.sin(t * 0.45) * 0.05;
      body.scale.y = 0.7 + Math.sin(t * 1.1) * 0.03;
      tail.rotation.z = Math.sin(t * 0.3) * 0.08;
      sprites.forEach(s => { s.mesh.position.y = s.y + Math.sin(t * 0.35 + s.phase) * 0.14; });
    }
  };
}
