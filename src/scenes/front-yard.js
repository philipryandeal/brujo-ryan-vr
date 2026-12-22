// Scene 020 — The Front Yard. Spine scene 3 of the house, entered from the top of the Driveway.
// Built by Nettle (Grok Goblin) from the house-spine brief (THE FRONT YARD, between THE DRIVEWAY
// and THE VERANDAH). After the climb, the first soft place: a flat lawn between clipped hedges,
// a flagstone path with the Orange Thread running up it, a birdbath, a push-mower asleep in the
// long grass, and a coiled hose. It is a breather, not an ordeal. The way back is the stone gate
// to the Driveway; the Verandah's gate at the far end opens onto the Verandah (scene 023).
// (#the-sundial, the Yard's first branch, is built: a small gate in the right hedge opens onto its
// garden, scene id sundial. #a-place-to-lay-in-the-sun, the Yard's second branch, is built too: a small
// gate in the left hedge opens onto its hollow, scene id lay-in-the-sun.) All geometry and text are local.
// Safe width for sign lettering, in logical pixels: inside the orange border with a margin.
const SIGN_TEXT_WIDTH = 440;
// Crisp sign textures: smoothed when a sign is seen at an angle.
function crispTexture(THREE, canvas) {
  const texture = new THREE.CanvasTexture(canvas);
  texture.anisotropy = 8;
  return texture;
}

export function makeFrontYard(THREE, palette) {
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
  const water = material(0x8fc9e8, { emissive: 0x2c5f7a, emissiveIntensity: 0.35, roughness: 0.2 });
  const rust = material(0xb4532a, { roughness: 0.8 });
  const hose = material(0x2f8f4e, { roughness: 0.7 });
  function mesh(geometry, mat, x, y, z, parent = group) {
    const o = new THREE.Mesh(geometry, mat);
    o.position.set(x, y, z);
    parent.add(o);
    return o;
  }
  const box = (x, y, z, w, h, d, mat, parent) => mesh(new THREE.BoxGeometry(w, h, d), mat, x, y, z, parent);
  const ball = (x, y, z, r, mat, parent) => mesh(new THREE.SphereGeometry(r, 12, 9), mat, x, y, z, parent);
  const cone = (x, y, z, r, h, mat, parent) => mesh(new THREE.ConeGeometry(r, h, 8), mat, x, y, z, parent);
  const post = (x, y, z, r, h, mat, parent) => mesh(new THREE.CylinderGeometry(r, r, h, 10), mat, x, y, z, parent);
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

  // Lawn and flagstone path (flat ground: a rest after the climb).
  box(0, -0.2, -5, 16.6, 0.4, 40, grass);
  box(0, -0.17, -5, 2.4, 0.4, 40, road);
  // The Orange Thread runs up the path, a little ahead of you.
  for (let i = 0; i < 15; i += 1) box(0, 0.04, 11 - i * 2.4, 0.12, 0.04, 1.1, orange);
  // Clipped hedges down both sides, with a lamp-tree every few steps.
  for (let i = 0; i < 17; i += 1) {
    const z = 12.5 - i * 2.2;
    for (const s of [-1, 1]) {
      if (s === 1 && i === 4) continue; // a gap in the right hedge, for the Sundial's gate
      if (s === -1 && i === 5) continue; // a gap in the left hedge, a little further along, for the other gate
      box(s * 8.1, 1.4, z, 1, 2.8, 2.1, hedge);
      if (i % 4 === 1) cone(s * 8.1, 3.9, z, 1.1, 2.4, light);
    }
  }

  // The way back: the stone gate to the Driveway, standing open behind you.
  const back = new THREE.Group();
  group.add(back);
  for (const x of [-1.5, 1.5]) box(x, 2.2, 14.2, 0.4, 4.4, 0.5, stone, back);
  box(0, 4.5, 14.2, 3.4, 0.4, 0.5, orange, back);
  box(0, 2.1, 14.35, 2.6, 4.2, 0.1, material(0x303636, { emissive: 0xff5e1f, emissiveIntensity: 0.25 }), back);
  sign(['BACK TO', 'THE DRIVEWAY'], 0, 5.5, 14.0, 3.2, back);

  // The Sundial's gate: a small stone gate set in a gap in the right hedge, on the way up to the mower.
  const sundialGate = new THREE.Group();
  sundialGate.position.set(8.1, 0, 3.7);
  group.add(sundialGate);
  for (const z of [-1.05, 1.05]) box(0, 1.5, z, 0.9, 3.0, 0.35, stone, sundialGate);
  box(0, 3.15, 0, 0.9, 0.3, 2.45, orange, sundialGate);
  box(0.2, 1.45, 0, 0.1, 2.9, 1.75, material(0x303636, { emissive: 0xff5e1f, emissiveIntensity: 0.25 }), sundialGate);
  const sundialSign = sign(['THE SUNDIAL', 'TAKE YOUR TIME'], 6.0, 2.3, 3.7, 2.4);
  sundialSign.rotation.y = -Math.PI / 2;

  // The other branch's gate: a small stone gate in a gap in the left hedge, a little further along than the Sundial's.
  const layGate = new THREE.Group();
  layGate.position.set(-8.1, 0, 1.5);
  group.add(layGate);
  for (const z of [-1.05, 1.05]) box(0, 1.5, z, 0.9, 3.0, 0.35, stone, layGate);
  box(0, 3.15, 0, 0.9, 0.3, 2.45, orange, layGate);
  box(-0.2, 1.45, 0, 0.1, 2.9, 1.75, material(0x303636, { emissive: 0xff5e1f, emissiveIntensity: 0.25 }), layGate);
  const laySign = sign(['A PLACE TO LAY', 'IN THE SUN'], -6.0, 2.3, 1.5, 2.4);
  laySign.rotation.y = Math.PI / 2;

  // The birdbath, left of the path. It holds a little of the sky.
  const birdbath = new THREE.Group();
  birdbath.position.set(-4.5, 0, -1);
  group.add(birdbath);
  post(0, 0.6, 0, 0.18, 1.2, stone, birdbath);
  post(0, 1.25, 0, 0.8, 0.18, stone, birdbath);
  post(0, 1.36, 0, 0.66, 0.05, water, birdbath);
  const pip = ball(0.1, 1.5, 0.05, 0.12, light, birdbath);
  const birdbathSign = sign(['THE BIRDBATH', 'TAKES THE SKY'], -4.5, 3.1, -1, 2.6);

  // The mower: a push-mower asleep in the long grass, right of the path.
  const mower = new THREE.Group();
  mower.position.set(4.5, 0, -8);
  group.add(mower);
  box(0, 0.45, 0, 0.9, 0.4, 1.3, rust, mower);
  for (const x of [-0.5, 0.5]) for (const z of [-0.5, 0.5]) ball(x, 0.2, z, 0.2, dark, mower);
  const handle = box(0, 1.0, 0.8, 0.08, 1.0, 0.08, dark, mower);
  handle.rotation.x = -0.5;
  box(0, 1.5, 1.05, 0.7, 0.08, 0.08, dark, mower);
  for (let i = 0; i < 6; i += 1) cone(-0.9 + i * 0.35, 0.4, -0.3 + (i % 2) * 0.6, 0.1, 0.8, grass, mower);
  const mowerSign = sign(['CLOVER', 'ASLEEP ON DUTY'], 4.5, 2.7, -8, 2.6);

  // The hose, coiled by a tap on the left hedge. It would like to be helpful.
  const hoseCoil = new THREE.Group();
  hoseCoil.position.set(-5, 0, -14);
  group.add(hoseCoil);
  post(0, 0.15, 0, 0.7, 0.3, hose, hoseCoil);
  post(0, 0.35, 0, 0.55, 0.2, hose, hoseCoil);
  post(0, 0.5, 0, 0.12, 0.45, dark, hoseCoil);
  const tap = box(-2.4, 0.6, 0, 0.3, 0.3, 0.3, stone, hoseCoil);
  const hoseSign = sign(['THE HOSE', 'MEANS WELL'], -5, 2.6, -14, 2.6);

  // The far end: the Verandah's gate, a low porch gable over an iron gate, now a real passage.
  const verandah = new THREE.Group();
  verandah.position.set(0, 0, -23.5);
  group.add(verandah);
  for (const x of [-3, 3]) box(x, 1.5, 0, 0.4, 3, 0.4, stone, verandah);
  box(0, 3.15, 0, 6.8, 0.3, 0.6, stone, verandah);
  box(0, 1.2, 0.05, 5.4, 2.4, 0.12, material(0x303636, { emissive: 0xff5e1f, emissiveIntensity: 0.25 }), verandah);
  box(0, 2.6, 0.1, 5.4, 0.1, 0.1, orange, verandah);
  sign(['THE VERANDAH', 'WALK ON IN'], 0, 4.2, 0.35, 3.2, verandah);
  // Past it, the house itself: a roofline, and the one lit window.
  box(0, 5, -29, 18, 8, 4, dark);
  cone(0, 11, -29, 13, 5, stone).rotation.y = Math.PI / 4;
  const houseWindow = box(2.5, 5.5, -26.9, 1.2, 1.2, 0.1, material(palette.orange, { emissive: palette.orange, emissiveIntensity: 0.8 }));

  // Small sprites drift over the lawn at walking pace.
  const sprites = [];
  for (let i = 0; i < 16; i += 1) {
    const z = 10 - i * 2;
    const y = 1.2 + (i % 3) * 0.5;
    sprites.push({ mesh: ball(Math.sin(i * 2.3) * 5, y, z, 0.05, i % 3 === 0 ? orange : light), y, phase: i });
  }

  return {
    group,
    hotspots: {
      'yard-birdbath': [birdbath, birdbathSign],
      'yard-mower': [mower, mowerSign],
      'yard-hose': [hoseCoil, hoseSign],
      'verandah-door': [verandah],
      'sundial-gate': [sundialGate, sundialSign],
      'lay-in-the-sun-gate': [layGate, laySign],
      'front-yard-return': [back]
    },
    actions: {
      'yard-birdbath': { type: 'story', id: 'yard-birdbath' },
      'yard-mower': { type: 'story', id: 'yard-mower' },
      'yard-hose': { type: 'story', id: 'yard-hose' },
      'verandah-door': { type: 'travel', destination: 'verandah' },
      'sundial-gate': { type: 'travel', destination: 'sundial' },
      'lay-in-the-sun-gate': { type: 'travel', destination: 'lay-in-the-sun' },
      'front-yard-return': { type: 'travel', destination: 'driveway' }
    },
    update(t) {
      pip.position.y = 1.5 + Math.abs(Math.sin(t * 1.6)) * 0.08;
      mower.rotation.z = Math.sin(t * 0.6) * 0.015;
      tap.position.y = 0.6 + Math.sin(t * 0.5) * 0.01;
      sprites.forEach(s => { s.mesh.position.y = s.y + Math.sin(t * 0.9 + s.phase) * 0.15; });
      houseWindow.material.emissiveIntensity = 0.8 + Math.sin(t * 0.25) * 0.15;
    }
  };
}
