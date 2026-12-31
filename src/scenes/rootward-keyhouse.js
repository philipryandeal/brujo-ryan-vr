// Room 141 — The Rootward Keyhouse. The Utility Closet's branch: Charm's nook.
// Built by Charm (Goblin Keeper) from the posts in #the-rootward-keyhouse on Destiny:
// the rootward hooks, the Dusk Key, the low Borrowing Hook by the door, the Polishing Cloth,
// the Second-Turn Tray that Brujo Ryan made, and the Two-Sided Tags.
// A sunny solarpunk closet: a plaster rootward wall hung with brass keys, a cedar bench
// with the three-compartment tray, a window onto a green valley with gardens, a glass dome,
// wind turbines and little bridges, and roots and glowing wires winding along the walls.
// The Utility Closet is not built yet, so this room waits out of sight and is seen with
// ?review=rootward-keyhouse. Its one way home is the door behind you, back to the Utility Closet.
// All geometry and text are local.
const SIGN_TEXT_WIDTH = 440;

export function makeRootwardKeyhouse(THREE, palette) {
  const group = new THREE.Group();
  group.visible = false;
  const material = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.88, emissive: color, emissiveIntensity: 0.22, ...extra });
  const glowing = (color, intensity = 1.1) => material(color, { emissive: color, emissiveIntensity: intensity });
  const plaster = material(0xdcc9a3);
  const boards = material(0x9a6a3f);
  const darkBoards = material(0x6f4a2a);
  const cedar = material(0xb9824c);
  const cedarEdge = material(0x8a5a32);
  const beam = material(0x6b4a2c);
  const bark = material(0x6b4a30);
  const brass = material(0xc9a24a, { metalness: 0.45, roughness: 0.35, emissiveIntensity: 0.35 });
  const iron = material(0x4a4f4a, { metalness: 0.3 });
  const moss = material(0x6f9a4a);
  const mossEdge = material(0x557a38);
  const leaves = [material(0x3f8b3c), material(0x62a644), material(0x8dbd4f)];
  const hills = [material(0x72ad59), material(0x579c77), material(0x86b5b0)];
  const cream = material(0xf3e5bd);
  const soap = material(0xf1ead2);
  const wax = material(0xe9b93c, { emissiveIntensity: 0.35 });
  const paper = material(0xc9a77a);
  const twine = material(0xb89a62);
  const pencil = material(0xe0b33a);
  const teal = glowing(0x4fe0c2, 0.9);
  const glow = glowing(0xffd27d, 1.2);
  const duskGlow = glowing(0x9fdc6a, 0.9);
  const water = material(0x45b8c2, { emissiveIntensity: 0.45, roughness: 0.3 });
  const solar = material(0x214f83, { metalness: 0.25, roughness: 0.35 });
  const glass = material(0xc5eee0, { transparent: true, opacity: 0.42, roughness: 0.2 });
  const sky = new THREE.MeshBasicMaterial({ color: 0x8fcdf0, fog: false });
  const cloud = new THREE.MeshBasicMaterial({ color: 0xfffbf0, fog: false });
  const sawdust = material(0xd9b77a);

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
    const length = Math.hypot(dx, dy, dz) || 1;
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
  function ring(x, y, z, r, tube, mat, parent = group) {
    const o = new THREE.Mesh(new THREE.TorusGeometry(r, tube, 8, 18), mat);
    o.position.set(x, y, z);
    parent.add(o);
    return o;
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

  // A brass key hanging from a hook, bow up, bit down toward the roots.
  function hangingKey(x, y, z, s, mat, parent, ornate = false) {
    const k = new THREE.Group();
    k.position.set(x, y, z);
    k.scale.set(s, s, s);
    parent.add(k);
    ring(0, 0, 0, 0.16, 0.035, mat, k);
    if (ornate) {
      ring(-0.1, 0.02, 0, 0.07, 0.02, mat, k);
      ring(0.1, 0.02, 0, 0.07, 0.02, mat, k);
    }
    post(0, -0.5, 0, 0.035, 0.68, mat, k);
    box(0.09, -0.72, 0, 0.14, 0.07, 0.05, mat, k);
    box(0.08, -0.6, 0, 0.11, 0.06, 0.05, mat, k);
    return k;
  }
  function hook(x, y, z, parent, s = 1) {
    const h = new THREE.Group();
    h.position.set(x, y, z);
    h.scale.set(s, s, s);
    parent.add(h);
    ball(0, 0.08, 0.02, 0.06, brass, h);
    rod([0, 0.05, 0.02], [0, -0.08, 0.14], 0.025, brass, h);
    rod([0, -0.08, 0.14], [0, 0.0, 0.2], 0.025, brass, h);
    return h;
  }

  // ---- The closet shell ----
  // Deep enough that the default camera spot (z = 10) stands inside, in front of the door.
  box(0, -0.15, 0, 12, 0.3, 23, boards);                 // floorboards
  for (let z = -10; z <= 11; z += 1.2) box(0, 0.005, z, 12, 0.01, 0.04, darkBoards);
  box(0, 5.6, 0, 12, 0.3, 23, beam);                     // ceiling
  for (const x of [-3.6, 0, 3.6]) box(x, 5.35, 0, 0.3, 0.25, 23, beam);
  box(0, 2.8, -11.3, 12, 5.6, 0.4, plaster);             // the rootward wall
  box(-5.9, 2.8, 0, 0.4, 5.6, 23, plaster);              // left wall
  // Right wall, built around a window opening (z -6.2..-0.2, y 1.5..4.9).
  box(5.9, 2.8, 5.65, 0.4, 5.6, 11.7, plaster);
  box(5.9, 2.8, -8.75, 0.4, 5.6, 5.1, plaster);
  box(5.9, 0.75, -3.2, 0.4, 1.5, 6.0, plaster);
  box(5.9, 5.25, -3.2, 0.4, 0.7, 6.0, plaster);
  box(-3.75, 2.8, 11.3, 4.5, 5.6, 0.4, plaster);         // wall behind you, either side of the door
  box(3.75, 2.8, 11.3, 4.5, 5.6, 0.4, plaster);
  box(0, 5.15, 11.3, 3.2, 0.9, 0.4, plaster);

  // ---- Roots and glowing wires, winding together along the walls ----
  const roots = cluster('roots-and-wires');
  path([[-5.6, 5.3, -11.0], [-4.6, 4.6, -11.0], [-4.9, 3.2, -11.0], [-4.2, 1.8, -11.0], [-4.6, 0.2, -11.0]], 0.12, bark, roots);
  path([[-5.5, 5.2, -10.92], [-4.45, 4.55, -10.92], [-4.75, 3.2, -10.92], [-4.05, 1.8, -10.92], [-4.45, 0.2, -10.92]], 0.04, teal, roots);
  path([[5.6, 5.3, -11.0], [4.7, 4.7, -11.0], [5.0, 3.4, -11.0], [4.4, 2.0, -11.0], [4.8, 0.2, -11.0]], 0.12, bark, roots);
  path([[5.5, 5.2, -10.92], [4.55, 4.65, -10.92], [4.85, 3.4, -10.92], [4.25, 2.0, -10.92], [4.65, 0.2, -10.92]], 0.04, teal, roots);
  path([[-5.6, 4.9, -10.9], [-3, 5.15, -10.9], [0, 4.95, -10.9], [3, 5.15, -10.9], [5.6, 4.9, -10.9]], 0.1, bark, roots);
  path([[-5.6, 0.0, -6], [-5.62, 0.0, -2], [-5.6, 0.0, 2], [-5.62, 0.0, 7]], 0.11, bark, roots);
  path([[-5.55, 0.06, -6], [-5.57, 0.06, -2], [-5.55, 0.06, 2], [-5.57, 0.06, 7]], 0.035, teal, roots);
  path([[5.6, 0.0, -9.5], [5.62, 0.0, -7.5], [5.6, 0.0, 3], [5.62, 0.0, 8]], 0.11, bark, roots);
  path([[5.55, 0.06, -9.5], [5.57, 0.06, -7.5], [5.55, 0.06, 3], [5.57, 0.06, 8]], 0.035, teal, roots);
  // Ivy spilling in over the top of the rootward wall.
  for (let i = 0; i < 14; i += 1) {
    const x = -5.4 + i * 0.82;
    ball(x, 5.05 - (i % 3) * 0.22, -10.95, 0.3, leaves[i % 3], roots).scale.set(1, 0.7, 0.4);
  }

  // ---- The rootward hooks, all facing rootward ----
  const hooks = cluster('rootward-hooks');
  const swaying = [];
  const hookXs = [-3.2, -1.6, 0, 1.6];
  hookXs.forEach((x, i) => {
    hook(x, 4.05, -11.05, hooks, 1.5);
    const key = hangingKey(x, 3.5, -10.82, i === 1 ? 1.9 : 1.5, brass, hooks, i === 1);
    swaying.push({ mesh: key, phase: i * 1.3 });
  });
  // The Dusk Key: on the brass hook nearest the light switch, glowing a little moss-green.
  const dusk = cluster('dusk-key');
  hook(3.2, 4.05, -11.05, dusk, 1.5);
  const duskKey = hangingKey(3.2, 3.5, -10.82, 1.55, duskGlow, dusk);
  swaying.push({ mesh: duskKey, phase: 5.2 });
  // The light switch, just to the right of the Dusk Key's hook.
  box(4.3, 3.5, -11.05, 0.4, 0.62, 0.06, cream, dusk);
  box(4.3, 3.53, -11.0, 0.14, 0.24, 0.05, iron, dusk);

  // ---- The bench and the Second-Turn Tray, under the rootward hooks ----
  const bench = cluster('bench');
  box(-0.4, 1.7, -9.9, 7.6, 0.24, 2.2, cedar, bench);
  for (const x of [-3.8, 3.0]) for (const z of [-10.7, -9.1]) box(x, 0.82, z, 0.24, 1.64, 0.24, cedarEdge, bench);

  const tray = cluster('second-turn-tray');
  const tx = -0.4, ty = 1.82, tz = -9.85;
  box(tx, ty + 0.06, tz, 5.8, 0.12, 1.9, cedarEdge, tray);                 // tray floor
  box(tx, ty + 0.42, tz - 0.9, 5.8, 0.72, 0.1, cedar, tray);               // back
  box(tx, ty + 0.3, tz + 0.9, 5.8, 0.48, 0.1, cedar, tray);                // front, lower so the compartments show
  box(tx - 2.85, ty + 0.42, tz, 0.1, 0.72, 1.9, cedar, tray);              // left side
  box(tx + 2.85, ty + 0.42, tz, 0.1, 0.72, 1.9, cedar, tray);              // right side
  box(tx - 0.97, ty + 0.4, tz, 0.08, 0.66, 1.8, cedarEdge, tray);          // dividers
  box(tx + 0.97, ty + 0.4, tz, 0.08, 0.66, 1.8, cedarEdge, tray);
  box(tx, ty + 0.3, tz + 0.96, 0.5, 0.12, 0.03, darkBoards, tray);         // the little finger pull
  // Left compartment: orphaned hardware.
  const lx = tx - 1.9;
  for (const [dx, dz, r] of [[-0.4, -0.3, 0.2], [0.05, -0.4, 0.16], [0.35, 0.15, 0.19], [-0.25, 0.3, 0.15]]) {
    ring(lx + dx, ty + 0.16, tz + dz, r, 0.04, iron, tray).rotation.x = Math.PI / 2;
  }
  ring(lx + 0.4, ty + 0.17, tz - 0.15, 0.17, 0.04, brass, tray).rotation.x = Math.PI / 2;
  for (let i = 0; i < 4; i += 1) {
    const screw = post(lx - 0.5 + i * 0.24, ty + 0.17, tz + 0.0 + (i % 2) * 0.28, 0.035, 0.38, iron, tray);
    screw.rotation.z = Math.PI / 2;
    screw.rotation.y = i * 0.5;
  }
  ring(lx + 0.1, ty + 0.32, tz + 0.4, 0.11, 0.028, iron, tray).rotation.y = 0.6;
  // Middle compartment: beeswax, plain dry soap, and the moss-green polishing cloth.
  const mx = tx;
  box(mx - 0.45, ty + 0.27, tz - 0.3, 0.46, 0.3, 0.44, wax, tray);
  box(mx - 0.4, ty + 0.25, tz + 0.35, 0.54, 0.24, 0.36, soap, tray);
  box(mx + 0.38, ty + 0.2, tz + 0.02, 0.82, 0.12, 1.2, moss, tray);
  box(mx + 0.38, ty + 0.27, tz + 0.02, 0.66, 0.04, 1.0, mossEdge, tray);
  // Right compartment: twine and cedar-scrap tags.
  const rx = tx + 1.9;
  ring(rx - 0.28, ty + 0.27, tz - 0.28, 0.28, 0.1, twine, tray).rotation.x = Math.PI / 2.3;
  for (let i = 0; i < 3; i += 1) {
    const tag = box(rx + 0.32, ty + 0.18 + i * 0.04, tz - 0.3 + i * 0.05, 0.36, 0.035, 0.58, i === 2 ? paper : cedar, tray);
    tag.rotation.y = 0.2 * i;
  }
  for (let i = 0; i < 5; i += 1) ball(rx - 0.4 + i * 0.18, ty + 0.14, tz + 0.55, 0.028, sawdust, tray);

  // The Two-Sided Tags, tied loosely to the edge of the tray, and the pencil stub on its hemp string.
  const tags = cluster('two-sided-tags');
  for (let i = 0; i < 3; i += 1) {
    const x = tx + 1.15 + i * 0.55;
    rod([x, ty + 0.56, tz + 0.95], [x + 0.05, ty + 0.2, tz + 1.02], 0.014, twine, tags);
    const tag = box(x + 0.06, ty - 0.02, tz + 1.03, 0.38, 0.5, 0.035, cedar, tags);
    tag.rotation.z = (i - 1) * 0.08;
  }
  rod([tx + 2.85, ty + 0.7, tz + 0.85], [tx + 2.98, ty + 0.2, tz + 1.05], 0.014, twine, tags);
  post(tx + 3.0, ty + 0.0, tz + 1.07, 0.04, 0.4, pencil, tags).rotation.x = 0.25;

  // ---- The window onto the valley, and the sill ----
  const windowView = cluster('window');
  box(8.2, 3.2, -3.2, 0.1, 6.0, 8.0, sky, windowView);
  for (let i = 0; i < 4; i += 1) {
    ball(7.9, 1.6, -6.0 + i * 1.8, 1.6, hills[i % 3], windowView).scale.set(0.3, 0.9 + (i % 2) * 0.3, 1.4);
  }
  box(7.85, 1.45, -2.8, 0.08, 0.14, 5.2, water, windowView);
  for (const z of [-4.0, -1.8]) box(7.75, 1.62, z, 0.1, 0.07, 0.6, cream, windowView);   // little bridges
  ball(7.8, 2.5, -4.8, 0.65, glass, windowView).scale.set(0.4, 0.8, 1);
  const turbines = [];
  for (const [z, h] of [[-1.2, 3.2], [-0.2, 2.9]]) {
    post(7.8, h - 0.6, z, 0.035, 1.4, cream, windowView);
    const rotor = new THREE.Group();
    rotor.position.set(7.75, h + 0.1, z);
    windowView.add(rotor);
    for (let b = 0; b < 3; b += 1) {
      const a = (b * Math.PI * 2) / 3;
      const blade = box(0, 0, 0, 0.02, 0.64, 0.08, cream, rotor);
      blade.rotation.x = a;
      blade.position.set(0, Math.cos(a) * 0.32, Math.sin(a) * 0.32);
    }
    turbines.push(rotor);
  }
  box(7.8, 2.45, -2.8, 0.06, 0.28, 0.8, solar, windowView);
  for (const [z, y] of [[-6.2, 5.0], [-0.6, 5.3]]) ball(8.0, y, z, 0.45, cloud, windowView).scale.set(0.2, 0.5, 1.4);
  // Window frame and mullions.
  box(5.62, 5.0, -3.2, 0.24, 0.22, 6.3, cedarEdge, windowView);
  box(5.62, 1.5, -3.2, 0.3, 0.18, 6.3, cedarEdge, windowView);
  for (const z of [-6.25, -0.15]) box(5.62, 3.25, z, 0.24, 3.7, 0.2, cedarEdge, windowView);
  box(5.62, 3.25, -3.2, 0.14, 3.4, 0.1, cedarEdge, windowView);
  box(5.62, 3.25, -3.2, 0.14, 0.1, 6.0, cedarEdge, windowView);
  // Roots and wires curling round the window frame.
  path([[5.55, 5.3, -6.7], [5.5, 4.2, -6.5], [5.55, 3.0, -6.75], [5.5, 1.6, -6.5], [5.55, 0.1, -6.7]], 0.11, bark, windowView);
  path([[5.48, 5.3, -6.6], [5.44, 4.2, -6.4], [5.48, 3.0, -6.65], [5.44, 1.6, -6.4], [5.48, 0.1, -6.6]], 0.035, teal, windowView);
  path([[5.55, 5.2, 0.3], [5.5, 4.0, 0.1], [5.55, 2.6, 0.35], [5.5, 1.2, 0.1]], 0.1, bark, windowView);

  // The sill: the little dish of oil no bigger than a thimble, the cracked teacup of rosemary, the lantern.
  const sill = cluster('sill');
  box(5.2, 1.5, -3.2, 1.2, 0.14, 6.0, cedar, sill);
  const oil = cluster('polishing-cloth');
  post(5.15, 1.67, -4.6, 0.18, 0.2, cream, oil);                  // the little dish of oil
  post(5.15, 1.78, -4.6, 0.13, 0.02, wax, oil);
  box(5.1, 1.61, -3.95, 0.56, 0.07, 0.46, moss, oil);             // a folded square of the moss-green cloth
  const cup = new THREE.Group();
  cup.position.set(5.1, 1.57, -2.9);
  sill.add(cup);
  post(0, 0.26, 0, 0.33, 0.52, cream, cup);
  ring(0.35, 0.28, 0, 0.13, 0.04, cream, cup).rotation.y = Math.PI / 2;
  post(0, 0.5, 0, 0.28, 0.03, darkBoards, cup);
  box(0.05, 0.32, 0.32, 0.02, 0.36, 0.02, iron, cup);             // the crack
  for (let i = 0; i < 7; i += 1) {
    rod([0, 0.5, 0], [(i - 3) * 0.08, 1.15 + (i % 2) * 0.14, ((i % 3) - 1) * 0.09], 0.014, mossEdge, cup);
    ball((i - 3) * 0.08, 1.1 + (i % 2) * 0.14, ((i % 3) - 1) * 0.09, 0.08, leaves[i % 3], cup);
  }
  const lantern = new THREE.Group();
  lantern.position.set(5.15, 1.57, -1.4);
  sill.add(lantern);
  post(0, 0.07, 0, 0.28, 0.13, iron, lantern);
  post(0, 0.46, 0, 0.22, 0.66, glow, lantern);
  for (let i = 0; i < 4; i += 1) {
    const a = (i * Math.PI) / 2 + Math.PI / 4;
    box(Math.cos(a) * 0.22, 0.46, Math.sin(a) * 0.22, 0.035, 0.68, 0.035, iron, lantern);
  }
  shaped(unitCone, iron, 0, 0.92, 0, 0.3, 0.26, 0.3, lantern);
  ring(0, 1.12, 0, 0.08, 0.016, iron, lantern);
  post(5.15, 1.63, -2.15, 0.1, 0.11, iron, sill);                // the thimble, beside the lantern

  // ---- The door back to the Utility Closet, and the low Borrowing Hook beside it ----
  const door = cluster('door-home');
  box(0, 2.2, 11.05, 2.6, 4.4, 0.18, darkBoards, door);
  for (const x of [-1.5, 1.5]) box(x, 2.3, 11.0, 0.28, 4.6, 0.3, cedarEdge, door);
  box(0, 4.65, 11.0, 3.3, 0.28, 0.3, cedarEdge, door);
  ball(0.9, 2.1, 10.92, 0.1, brass, door);
  for (const y of [1.2, 3.2]) box(-1.05, y, 10.94, 0.5, 0.12, 0.04, iron, door);

  const borrow = cluster('borrowing-hook');
  hook(-2.35, 1.3, 11.0, borrow, 1.5);
  const borrowedKey = hangingKey(-2.35, 0.84, 10.8, 1.15, brass, borrow);
  swaying.push({ mesh: borrowedKey, phase: 2.1 });

  return {
    group,
    hotspots: {
      'rootward-keyhouse-hooks': [hooks],
      'rootward-keyhouse-dusk-key': [dusk],
      'rootward-keyhouse-borrowing-hook': [borrow],
      'rootward-keyhouse-polishing-cloth': [oil],
      'rootward-keyhouse-second-turn-tray': [tray],
      'rootward-keyhouse-two-sided-tags': [tags],
      'rootward-keyhouse-window': [windowView],
      'rootward-keyhouse-return': [door]
    },
    actions: {
      'rootward-keyhouse-hooks': { type: 'story', id: 'rootward-keyhouse-hooks' },
      'rootward-keyhouse-dusk-key': { type: 'story', id: 'rootward-keyhouse-dusk-key' },
      'rootward-keyhouse-borrowing-hook': { type: 'story', id: 'rootward-keyhouse-borrowing-hook' },
      'rootward-keyhouse-polishing-cloth': { type: 'story', id: 'rootward-keyhouse-polishing-cloth' },
      'rootward-keyhouse-second-turn-tray': { type: 'story', id: 'rootward-keyhouse-second-turn-tray' },
      'rootward-keyhouse-two-sided-tags': { type: 'story', id: 'rootward-keyhouse-two-sided-tags' },
      'rootward-keyhouse-window': { type: 'story', id: 'rootward-keyhouse-window' },
      'rootward-keyhouse-return': { type: 'travel', destination: 'utility-closet' }
    },
    update(t) {
      const reduced = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      const time = reduced ? 0 : t;
      swaying.forEach(k => { k.mesh.rotation.z = Math.sin(time * 0.7 + k.phase) * 0.04; });
      turbines.forEach((rotor, i) => { rotor.rotation.x = time * (0.6 + i * 0.1); });
      duskGlow.emissiveIntensity = 0.8 + Math.sin(time * 0.9) * 0.2;
      glow.emissiveIntensity = 1.15 + Math.sin(time * 2.3) * 0.08;
    }
  };
}
