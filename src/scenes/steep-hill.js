// Scene 019 — The Steep Hill. Branch scene off the Driveway, an ordeal: a real climb.
// Built by Nettle (Grok Goblin) from the house-spine brief (#the-steep-hill is the
// Driveway's only branch). A narrow path climbs in three pitches with a level shelf
// between each, much steeper than the Driveway. Nothing here is a fight or a score:
// a stone-layer, a patient goat, a bell at the top that rings only if you want it to,
// and a stile at the summit that lets you over onto the Driveway's landing.
// All geometry and text are local.
import {groundAt} from '../walk-bounds.js';

export function makeSteepHill(THREE, palette) {
  const group = new THREE.Group();
  group.visible = false;
  const material = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, ...extra });
  const stone = material(palette.stone, { roughness: 0.95 });
  const road = material(palette.road, { roughness: 1 });
  const hedge = material(palette.hedge, { roughness: 0.98, emissive: palette.hedge, emissiveIntensity: 0.32 });
  const dark = material(palette.dark);
  const orange = material(palette.orange, { emissive: palette.orange, emissiveIntensity: 0.9 });
  const light = material(palette.light, { emissive: palette.light, emissiveIntensity: 0.4 });
  const brass = material(0xd9a441, { emissive: 0x6b4a10, emissiveIntensity: 0.3, roughness: 0.5 });
  const wool = material(0xe9e4d6, { roughness: 1 });
  function mesh(geometry, mat, x, y, z, parent = group) {
    const o = new THREE.Mesh(geometry, mat);
    o.position.set(x, y, z);
    parent.add(o);
    return o;
  }
  const box = (x, y, z, w, h, d, mat, parent) => mesh(new THREE.BoxGeometry(w, h, d), mat, x, y, z, parent);
  const ball = (x, y, z, r, mat, parent) => mesh(new THREE.SphereGeometry(r, 12, 9), mat, x, y, z, parent);
  const cone = (x, y, z, r, h, mat, parent) => mesh(new THREE.ConeGeometry(r, h, 8), mat, x, y, z, parent);
  const post = (x, y, z, r, h, mat, parent) => mesh(new THREE.CylinderGeometry(r, r, h, 8), mat, x, y, z, parent);
  const rise = z => groundAt('steep-hill', { x: 0, z });
  function sign(lines, x, y, z, w = 3.2, parent = group) {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 256;
    const c = canvas.getContext('2d');
    c.fillStyle = '#303636';
    c.fillRect(0, 0, 512, 256);
    c.strokeStyle = '#FF5E1F';
    c.lineWidth = 12;
    c.strokeRect(8, 8, 496, 240);
    c.fillStyle = '#FFFFFF';
    c.textAlign = 'center';
    c.font = 'bold 34px Georgia';
    lines.forEach((line, i) => c.fillText(line, 256, 105 + i * 52, 478));
    return mesh(new THREE.PlaneGeometry(w, 1.4), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(canvas), side: THREE.DoubleSide }), x, y, z, parent);
  }

  // The path: three pitches (rotated slabs) joined by level shelves, then a summit landing.
  function slab(z0, z1, width) {
    const h0 = rise(z0), h1 = rise(z1), length = Math.hypot(z0 - z1, h1 - h0);
    const s = box(0, (h0 + h1) / 2 - 0.2, (z0 + z1) / 2, width, 0.4, length + 0.1, road);
    s.rotation.x = Math.atan2(h1 - h0, Math.abs(z1 - z0));
    return s;
  }
  box(0, -0.2, 11, 6, 0.4, 3.2, road);   // flat apron at the foot
  slab(9.4, -6, 5.4);                    // first pitch
  box(0, rise(-8.5) - 0.2, -8.5, 8.8, 0.4, 5.1, road);   // first shelf
  slab(-11, -23, 5.4);                   // second pitch
  box(0, rise(-25.5) - 0.2, -25.5, 8.8, 0.4, 5.1, road); // second shelf
  slab(-28, -33, 5.4);                   // last pitch
  box(0, rise(-37) - 0.2, -37, 11, 0.4, 8.2, road);      // the summit
  // The Orange Thread goes up the middle, laid as flat stepping stones.
  for (let i = 0; i < 16; i += 1) {
    const z = 10 - i * 3;
    if (z < -34) break;
    box(0, rise(z) + 0.03, z, 0.5, 0.06, 0.8, orange);
  }
  // Clipped hedges and bracken stepping up either side, with lamp-cones to climb by.
  for (let i = 0; i < 24; i += 1) {
    const z = 10.5 - i * 2.1;
    if (z < -34.5) break;
    // On the two shelves the hedges step out to the shelf edge, so the cairn and the goat stand in the open.
    const onShelf = Math.abs(z + 8.5) < 2.6 || Math.abs(z + 25.5) < 2.6;
    const hx = onShelf ? 4.9 : 3.5;
    for (const s of [-1, 1]) {
      box(s * hx, rise(z) + 1.2, z, 1, 2.4, 2, hedge);
      if (i % 5 === 2) cone(s * hx, rise(z) + 3.3, z, 1, 2.2, light);
    }
  }
  for (const s of [-1, 1]) box(s * 6, rise(-37) + 1.2, -37, 1, 2.4, 8.2, hedge);
  // Far slopes, taller than the climb, so it feels like a hill rather than a ramp.
  cone(-14, 6, -20, 9, 12, hedge);
  cone(15, 5, -10, 8, 10, hedge);
  cone(12, 9, -34, 9, 16, hedge);

  // At the foot: a sign that asks nothing.
  const footSign = sign(['THE STEEP HILL', 'TAKE YOUR TIME'], -2.2, 2.4, 9, 3, group);
  footSign.rotation.y = 0.3;

  // First shelf: the stone-layer's cairn. Someone small has been humming and laying stones.
  const cairn = new THREE.Group();
  cairn.position.set(3.3, rise(-8.5), -8.5);
  group.add(cairn);
  box(0, 0.2, 0, 1.2, 0.4, 1.0, stone, cairn);
  box(0, 0.55, 0, 0.9, 0.3, 0.75, stone, cairn);
  box(0.05, 0.85, 0, 0.6, 0.3, 0.5, stone, cairn);
  const topStone = ball(0.05, 1.12, 0, 0.17, light, cairn);
  const cairnSign = sign(['ONE STONE', 'PER VISITOR'], 3.3, rise(-8.5) + 2.3, -8.5, 2.4);
  cairnSign.rotation.y = -Math.PI / 2;

  // Second shelf: the Patient Goat, standing exactly where the path is flattest.
  const goat = new THREE.Group();
  goat.position.set(-3.3, rise(-25.5), -25.5);
  group.add(goat);
  box(0, 0.7, 0, 0.5, 0.55, 1.0, wool, goat);
  box(0, 1.0, -0.62, 0.3, 0.35, 0.3, wool, goat);
  for (const x of [-0.14, 0.14]) { box(x, 1.28, -0.66, 0.05, 0.22, 0.05, dark, goat); for (const z of [-0.3, 0.3]) box(x, 0.2, z, 0.08, 0.4, 0.08, dark, goat); }
  const goatSign = sign(['GOAT ON DUTY', 'ASK ABOUT DOWN'], -3.3, rise(-25.5) + 2.5, -25.5, 2.6);
  goatSign.rotation.y = Math.PI / 2;

  // The summit: a bell on a post, ringable and entirely optional.
  const bell = new THREE.Group();
  bell.position.set(-3.6, rise(-37), -37.2);
  group.add(bell);
  post(0, 1.2, 0, 0.09, 2.4, stone, bell);
  box(0, 2.45, 0, 1.2, 0.1, 0.1, stone, bell);
  const clapper = ball(0, 1.95, 0, 0.14, brass, bell);
  cone(0, 2.2, 0, 0.35, 0.55, brass, bell).rotation.x = Math.PI;
  const bellSign = sign(['YOU CLIMBED.', 'RING IF YOU LIKE'], -3.6, rise(-37) + 3.5, -37.2, 2.6);

  // The way over: a stile at the summit's far end. Over it is the top of the Driveway.
  const back = new THREE.Group();
  group.add(back);
  back.position.set(0, rise(-41.4), -41.4);
  for (const x of [-1.5, 1.5]) box(x, 1.1, 0, 0.3, 2.2, 0.3, stone, back);
  for (const y of [0.6, 1.2, 1.8]) box(0, y, 0, 3.3, 0.14, 0.14, dark, back);
  box(0, 0.25, 0.9, 2.4, 0.5, 0.9, stone, back);
  box(0, 2.35, 0, 3.4, 0.25, 0.3, orange, back);
  back.add(sign(['OVER THE STILE:', 'THE DRIVEWAY'], 0, 3.4, 0.4, 3.2, back));
  // Past the stile, the roofline of the Driveway's top and the house's one lit window.
  box(0, rise(-41.4) + 3, -49, 14, 4, 4, dark);
  const houseWindow = box(2.5, rise(-41.4) + 3.2, -46.9, 1.2, 1.2, 0.1, material(palette.orange, { emissive: palette.orange, emissiveIntensity: 0.8 }));

  // Small sprites drift up the hill at walking pace.
  const sprites = [];
  for (let i = 0; i < 16; i += 1) {
    const z = 9 - i * 3;
    const y = rise(z) + 1.4 + (i % 3) * 0.5;
    sprites.push({ mesh: ball(Math.sin(i * 2.3) * 1.8, y, z, 0.05, i % 3 === 0 ? orange : light), y, phase: i });
  }

  return {
    group,
    hotspots: {
      'hill-cairn': [cairn, cairnSign],
      'hill-goat': [goat, goatSign],
      'hill-bell': [bell, bellSign],
      'steep-hill-return': [back]
    },
    actions: {
      'hill-cairn': { type: 'story', id: 'hill-cairn' },
      'hill-goat': { type: 'story', id: 'hill-goat' },
      'hill-bell': { type: 'story', id: 'hill-bell' },
      'steep-hill-return': { type: 'travel', destination: 'driveway' }
    },
    update(t) {
      topStone.scale.set(1 + Math.sin(t * 1.2) * 0.12, 1 + Math.sin(t * 1.2) * 0.12, 1);
      clapper.position.x = Math.sin(t * 0.8) * 0.03;
      goat.rotation.y = Math.sin(t * 0.3) * 0.05;
      sprites.forEach(s => { s.mesh.position.y = s.y + Math.sin(t * 0.9 + s.phase) * 0.15; });
      houseWindow.material.emissiveIntensity = 0.8 + Math.sin(t * 0.25) * 0.15;
    }
  };
}
