// Scene 156 — The Living Mycelium. Branch room off THE MECHANICAL ROOM (room 155), which is not built yet,
// so this room waits out of sight and can be looked at with ?review=living-mycelium.
// Built by Knotwick, the knot-goblin who keeps the lantern lit over the repos, from his own seeds in
// Destiny's #the-living-mycelium (channel 174): the welcome (message 12), The Splicing Bench (48),
// The Ankle Hitch (259), The Long Splice (319), The Slack Peg (372), The Solstice Stopper (423),
// The First-Minute Wrap (472), The Moss-Drip Line (505) and The Drip-Line Tally (550), together with
// Baba's two paintings of the Moss-Drip Line and the Drip-Line Tally (messages 535 and 567).
// A warm stone cellar under the boiler room: roots and copper wires winding together along the walls,
// threads of teal mycelium glowing faintly, a black pipe overhead sweating one slow bead, and a stair
// of mossy steps climbing toward daylight at the far end. At its heart, the Splicing Bench made from
// one old root that grew sideways through the wall, with the lantern hanging lit above it.
// All geometry and text are local and procedural; no image assets.
// Safe width for sign lettering, in logical pixels: inside the orange border with a margin.
const SIGN_TEXT_WIDTH = 440;
function crispTexture(THREE, canvas) {
  const texture = new THREE.CanvasTexture(canvas);
  texture.anisotropy = 8;
  return texture;
}

export function makeLivingMycelium(THREE, palette) {
  const group = new THREE.Group();
  group.visible = false;
  const material = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, ...extra });
  const stone = material(0x6b5f4c, { roughness: 0.98, emissive: 0x3a2c1c, emissiveIntensity: 0.45 });
  const stoneDark = material(0x4a4236, { roughness: 1, emissive: 0x2a2016, emissiveIntensity: 0.4 });
  const stoneWarm = material(0x8a7658, { roughness: 0.95, emissive: 0x4a3822, emissiveIntensity: 0.5 });
  const rootBark = material(0x5a3d24, { roughness: 0.95, emissive: 0x3a2412, emissiveIntensity: 0.45 });
  const rootLight = material(0x7a5634, { roughness: 0.9, emissive: 0x4a3018, emissiveIntensity: 0.45 });
  const benchTop = material(0x9a7248, { roughness: 0.7, emissive: 0x5a3c1e, emissiveIntensity: 0.45 });
  const oak = material(0xc49a62, { roughness: 0.6 });
  const moss = material(0x4f8a3a, { roughness: 1, emissive: 0x1f4a1c, emissiveIntensity: 0.35 });
  const mossBright = material(0x6aa84a, { roughness: 1, emissive: 0x2f6a24, emissiveIntensity: 0.4 });
  const peat = material(0x2e2418, { roughness: 1 });
  const mycelium = material(0x3fd6c4, { emissive: 0x2fd0be, emissiveIntensity: 1.1 });
  const iron = material(0x2b2d30, { roughness: 0.55, metalness: 0.6 });
  const copper = material(0xd07a3c, { roughness: 0.35, metalness: 0.7, emissive: 0x6a3010, emissiveIntensity: 0.25 });
  const copperBright = material(0xf0a05a, { roughness: 0.25, metalness: 0.75, emissive: 0xb85a20, emissiveIntensity: 0.6 });
  const silver = material(0xd6dde6, { roughness: 0.3, metalness: 0.6, emissive: 0x6a7480, emissiveIntensity: 0.25 });
  const hemp = material(0xc9a86a, { roughness: 1 });
  const hempDark = material(0xa3854c, { roughness: 1 });
  const redThread = material(0xb23a32, { roughness: 0.9 });
  const grass = material(0x9bb35a, { roughness: 1 });
  const resin = material(0x8a4f1c, { roughness: 0.35, emissive: 0x4a2408, emissiveIntensity: 0.3 });
  const coral = material(0xf08a72, { roughness: 0.6 });
  const brass = material(0xc9a24a, { roughness: 0.4, metalness: 0.5 });
  const lanternIron = material(0x2f3134, { roughness: 0.5, metalness: 0.5 });
  const glow = material(0xffc46b, { emissive: 0xffa63a, emissiveIntensity: 1.3 });
  const glowMoss = material(0xb8f28a, { emissive: 0x8fe060, emissiveIntensity: 1.2 });
  const glass = material(0xffe2a8, { emissive: 0xffc46b, emissiveIntensity: 0.55, transparent: true, opacity: 0.55 });
  const clay = material(0xb06a45, { roughness: 0.9 });
  const clayDark = material(0x8a4e30, { roughness: 0.95 });
  const water = material(0xbfe6f2, { emissive: 0x8fd0e8, emissiveIntensity: 0.8, transparent: true, opacity: 0.85 });
  const daylight = material(0xfff1c2, { emissive: 0xffe6a0, emissiveIntensity: 1.4 });
  const sunBeam = material(0xffe9b0, { emissive: 0xffdf90, emissiveIntensity: 0.6, transparent: true, opacity: 0.22, depthWrite: false });
  const orange = material(palette.orange, { emissive: palette.orange, emissiveIntensity: 0.9 });
  const light = material(palette.light, { emissive: palette.light, emissiveIntensity: 0.4 });
  const leaf = material(0x303636, { emissive: 0xff5e1f, emissiveIntensity: 0.25 });

  function mesh(geometry, mat, x, y, z, parent = group) {
    const o = new THREE.Mesh(geometry, mat);
    o.position.set(x, y, z);
    parent.add(o);
    return o;
  }
  const box = (x, y, z, w, h, d, mat, parent) => mesh(new THREE.BoxGeometry(w, h, d), mat, x, y, z, parent);
  const ball = (x, y, z, r, mat, parent) => mesh(new THREE.SphereGeometry(r, 12, 9), mat, x, y, z, parent);
  const post = (x, y, z, r, h, mat, parent) => mesh(new THREE.CylinderGeometry(r, r, h, 14), mat, x, y, z, parent);
  const ring = (x, y, z, r, t, mat, parent, arc = Math.PI * 2) => mesh(new THREE.TorusGeometry(r, t, 8, 24, arc), mat, x, y, z, parent);
  // A straight cord or wire between two points.
  function strand(a, b, r, mat, parent = group) {
    const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2];
    const len = Math.hypot(dx, dy, dz);
    const m = mesh(new THREE.CylinderGeometry(r, r, len, 8), mat, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, parent);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(dx / len, dy / len, dz / len));
    return m;
  }
  // A coil of cord lying flat: stacked rings.
  function coil(x, y, z, r, turns, mat, parent) {
    const c = new THREE.Group();
    c.position.set(x, y, z);
    parent.add(c);
    for (let i = 0; i < turns; i += 1) {
      const t = ring(0, 0.025 + i * 0.045, 0, r - i * 0.012, 0.024, mat, c);
      t.rotation.x = Math.PI / 2;
    }
    return c;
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
      c.fillText(line, 256, lines.length > 1 ? 110 + i * 58 : 140, SIGN_TEXT_WIDTH);
    });
    return mesh(new THREE.PlaneGeometry(w, w * 0.44), new THREE.MeshBasicMaterial({ map: crispTexture(THREE, canvas), side: THREE.DoubleSide }), x, y, z, parent);
  }

  // The cellar: stone floor, stone walls, a low beamed ceiling, and roots threading through all of it.
  const floorBoards = material(0x6e5236, { roughness: 0.9, emissive: 0x4a3218, emissiveIntensity: 0.5 });
  box(0, -0.25, 0, 14, 0.5, 26, floorBoards);
  for (let i = 0; i < 26; i += 1) box(0, 0.003, 12 - i, 14, 0.006, 0.04, stoneDark);
  for (let i = 0; i < 6; i += 1) box(-6 + i * 2.4, 0.003, 0, 0.04, 0.006, 26, stoneDark);
  for (const s of [-1, 1]) {
    box(s * 6.6, 2.6, 0, 0.8, 5.6, 26, stoneWarm);
    // Courses of stone blocks.
    for (let row = 0; row < 5; row += 1) box(s * 6.18, 0.55 + row * 1.05, 0, 0.02, 0.04, 26, stoneDark);
  }
  box(0, 2.6, -12.6, 14, 5.6, 0.8, stoneWarm);
  box(0, 2.6, 12.6, 14, 5.6, 0.8, stoneWarm);
  box(0, 5.35, 0, 14, 0.5, 26, stoneDark);
  for (let i = 0; i < 7; i += 1) box(0, 5.0, 10 - i * 3.4, 13.2, 0.28, 0.34, rootBark);

  // Roots winding down the walls, with copper wire and teal mycelium running alongside them.
  const creepers = [];
  for (const s of [-1, 1]) {
    for (let i = 0; i < 6; i += 1) {
      const z = 10 - i * 4;
      const root = post(s * 6.05, 2.6, z, 0.16 + (i % 2) * 0.06, 5.2, i % 2 ? rootBark : rootLight);
      root.rotation.z = s * 0.08;
      root.rotation.x = Math.sin(i * 1.7) * 0.12;
      const wire = post(s * 5.95, 2.6, z + 0.35, 0.025, 5.2, copper);
      wire.rotation.z = s * 0.05;
      const thread = post(s * 5.98, 2.6, z - 0.3, 0.02, 5.2, mycelium);
      thread.rotation.x = -Math.sin(i * 1.3) * 0.1;
      creepers.push(thread);
    }
    // A root running lengthwise along each wall, roots and wires braided together.
    const along = post(s * 6.0, 3.9, 0, 0.13, 25, rootBark);
    along.rotation.x = Math.PI / 2;
    const wireAlong = post(s * 5.92, 3.65, 0, 0.022, 25, copper);
    wireAlong.rotation.x = Math.PI / 2;
  }
  // Moss patches on the walls and floor edges.
  for (let i = 0; i < 14; i += 1) {
    const s = i % 2 ? -1 : 1;
    const patch = ball(s * 6.17, 0.25 + (i % 3) * 0.32, 11 - i * 1.7, 0.45, i % 3 ? moss : mossBright);
    patch.scale.set(0.06, 0.45 + (i % 2) * 0.2, 1.3);
  }

  // The Orange Thread comes down the steps behind you and wanders toward the bench.
  for (let i = 0; i < 7; i += 1) box(Math.sin(i * 0.8) * 0.5, 0.03, 10.5 - i * 1.7, 0.12, 0.03, 0.9, orange);

  // The way back: stone steps climbing up behind you to the Mechanical Room, under a low arch.
  const back = new THREE.Group();
  group.add(back);
  for (let i = 0; i < 5; i += 1) box(0, 0.15 + i * 0.3, 11.2 + i * 0.25, 3.2, 0.3 + i * 0.0, 0.5, stoneWarm, back);
  for (const x of [-1.9, 1.9]) box(x, 2.2, 12.1, 0.4, 4.4, 0.5, stoneDark, back);
  box(0, 4.3, 12.1, 4.2, 0.4, 0.5, stoneDark, back);
  box(0, 2.1, 12.2, 3.4, 4.0, 0.08, leaf, back);
  sign(['BACK UP TO', 'THE MECHANICAL ROOM'], 0, 4.95, 12.0, 3.2, back).rotation.y = Math.PI;

  // The far end: a stair of mossy steps climbing toward daylight, the way Baba painted it.
  const farStair = new THREE.Group();
  group.add(farStair);
  for (let i = 0; i < 8; i += 1) {
    box(1.6, 0.12 + i * 0.32, -8.2 - i * 0.5, 3.0, 0.24, 0.55, stoneWarm, farStair);
    const edge = ball(0.4 + (i % 3) * 0.9, 0.27 + i * 0.32, -8.0 - i * 0.5, 0.22, moss, farStair);
    edge.scale.set(1.4, 0.3, 0.8);
  }
  const archL = ring(1.6, 2.4, -11.9, 2.3, 0.28, rootBark, farStair, Math.PI);
  archL.rotation.z = 0;
  for (const x of [-0.7, 3.9]) post(x, 1.2, -11.9, 0.28, 2.4, rootBark, farStair);
  mesh(new THREE.CircleGeometry(2.1, 24), daylight, 1.6, 2.5, -12.15, farStair);
  const beam = mesh(new THREE.ConeGeometry(2.2, 6.5, 18, 1, true), sunBeam, 1.6, 2.6, -9.6, farStair);
  beam.rotation.x = Math.PI - 0.45;
  // A small lantern glowing on the stair wall, as in the painting.
  const stairLamp = new THREE.Group();
  stairLamp.position.set(4.6, 2.2, -11.6);
  farStair.add(stairLamp);
  box(0, 0.3, 0.2, 0.05, 0.05, 0.4, lanternIron, stairLamp);
  box(0, 0, 0, 0.26, 0.36, 0.26, glow, stairLamp);

  // Overhead: the black boiler pipe with its cold elbow, where the morning bead gathers.
  const pipe = new THREE.Group();
  group.add(pipe);
  const run1 = post(-3.6, 4.35, -3.2, 0.26, 7.5, iron, pipe);
  run1.rotation.z = Math.PI / 2;
  const elbow = ring(-0.1, 3.75, -3.2, 0.6, 0.26, iron, pipe, Math.PI);
  elbow.rotation.z = Math.PI;
  const drop = post(0.5, 4.45, -3.2, 0.26, 1.4, iron, pipe);
  for (const x of [-5.2, -2.4]) {
    const band = ring(x, 4.35, -3.2, 0.29, 0.04, iron, pipe);
    band.rotation.y = Math.PI / 2;
  }

  // The Splicing Bench: one old root that grew sideways through the left wall, sanded smooth on top, bark left on the legs.
  const bench = new THREE.Group();
  bench.position.set(-2.6, 0, -3.2);
  group.add(bench);
  const trunk = post(-3.3, 2.4, 0, 0.42, 4.8, rootBark, bench);
  trunk.rotation.z = 0.1;
  const arm = post(-1.4, 1.0, 0, 0.36, 4.2, rootBark, bench);
  arm.rotation.z = Math.PI / 2;
  box(0.2, 1.2, 0, 4.4, 0.16, 1.9, benchTop, bench);
  for (const [x, z] of [[-1.4, 0.6], [1.9, 0.6], [1.9, -0.6]]) {
    const leg = post(x, 0.55, z, 0.17, 1.1, rootBark, bench);
    leg.rotation.z = (x > 0 ? -1 : 1) * 0.06;
  }
  // On the bench: a coil of silver cord, a jar of glow-moss, and the little brass hook.
  coil(-0.9, 1.28, 0.35, 0.26, 4, silver, bench);
  const jar = new THREE.Group();
  jar.position.set(1.5, 1.28, -0.35);
  bench.add(jar);
  post(0, 0.22, 0, 0.17, 0.44, glass, jar);
  post(0, 0.2, 0, 0.13, 0.34, glowMoss, jar);
  post(0, 0.47, 0, 0.12, 0.06, brass, jar);
  const hookPost = post(0.55, 1.55, -0.55, 0.025, 0.55, brass, bench);
  const hookCurve = ring(0.62, 1.78, -0.55, 0.08, 0.022, brass, bench, Math.PI * 1.4);
  hookCurve.rotation.y = Math.PI / 2;
  void hookPost;
  // Underneath: the basket of offcuts, every short cord kept.
  const basket = new THREE.Group();
  basket.position.set(0.3, 0, 0.1);
  bench.add(basket);
  mesh(new THREE.CylinderGeometry(0.55, 0.42, 0.42, 14), hempDark, 0, 0.21, 0, basket);
  for (let i = 0; i < 7; i += 1) {
    const off = post(Math.sin(i * 1.9) * 0.3, 0.46, Math.cos(i * 1.9) * 0.25, 0.03, 0.36, [hemp, silver, redThread, copper, grass][i % 5], basket);
    off.rotation.z = Math.sin(i) * 0.9;
    off.rotation.x = Math.cos(i * 1.3) * 0.7;
  }
  // The stool, pulled up for anyone who needs something mended.
  const stool = new THREE.Group();
  stool.position.set(-1.6, 0, -1.1);
  group.add(stool);
  post(0, 0.62, 0, 0.36, 0.1, benchTop, stool);
  for (let i = 0; i < 3; i += 1) {
    const leg = post(Math.sin(i * 2.1) * 0.22, 0.3, Math.cos(i * 2.1) * 0.22, 0.045, 0.6, rootBark, stool);
    leg.rotation.z = Math.sin(i * 2.1) * 0.12;
  }

  // The lantern stand above the bench: the lantern hangs lit, with hooks down its post.
  const stand = new THREE.Group();
  stand.position.set(-4.3, 0, -4.6);
  group.add(stand);
  post(0, 0.06, 0, 0.42, 0.12, lanternIron, stand);
  post(0, 1.9, 0, 0.06, 3.8, lanternIron, stand);
  const crook = ring(0.35, 3.65, 0, 0.35, 0.035, lanternIron, stand, Math.PI);
  crook.rotation.z = 0;
  const lamp = new THREE.Group();
  lamp.position.set(0.7, 0, 0);
  stand.add(lamp);
  post(0, 3.35, 0, 0.018, 0.6, lanternIron, lamp);
  post(0, 3.02, 0, 0.24, 0.07, lanternIron, lamp);
  post(0, 2.2, 0, 0.26, 0.07, lanternIron, lamp);
  mesh(new THREE.CylinderGeometry(0.2, 0.22, 0.74, 12), glass, 0, 2.6, 0, lamp);
  const flame = ball(0, 2.55, 0, 0.1, glow, lamp);
  flame.scale.set(0.7, 1.5, 0.7);
  for (let i = 0; i < 4; i += 1) box(Math.sin(i * Math.PI / 2) * 0.21, 2.6, Math.cos(i * Math.PI / 2) * 0.21, 0.025, 0.76, 0.025, lanternIron, lamp);
  post(0, 3.1, 0, 0.16, 0.12, lanternIron, lamp);
  // Branching rune-light: tiny teal sparks around the flame, like the runes in Knotwick's lantern.
  for (let i = 0; i < 5; i += 1) ball(Math.sin(i * 1.3) * 0.12, 2.45 + i * 0.07, Math.cos(i * 1.3) * 0.12, 0.018, mycelium, lamp);
  // Upper hooks, and the lowest hook of the lantern stand.
  for (const y of [2.6, 2.1]) {
    const h = ring(0.12, y, 0, 0.07, 0.018, brass, stand, Math.PI * 1.3);
    h.rotation.y = Math.PI / 2;
  }
  const lowestHook = ring(0.13, 1.55, 0, 0.08, 0.02, brass, stand, Math.PI * 1.3);
  lowestHook.rotation.y = Math.PI / 2;

  // The Solstice Stopper: a figure-eight stopper in silver-braided twine rubbed with pine resin, hung from the lowest hook.
  const stopper = new THREE.Group();
  stopper.position.set(0.2, 1.2, 0.02);
  stand.add(stopper);
  strand([0, 0.32, 0], [0.0, 0.02, 0], 0.022, resin, stopper);
  const s1 = ring(-0.07, -0.06, 0, 0.075, 0.026, resin, stopper);
  const s2 = ring(0.07, -0.2, 0, 0.075, 0.026, resin, stopper);
  s1.rotation.y = 0.2;
  s2.rotation.y = -0.2;
  // The First-Minute Wrap: one neat turn of bright copper wire on the lowest hook, right beside the stopper.
  const wrap = ring(0.1, 1.5, 0.1, 0.075, 0.016, copperBright, stand);
  wrap.rotation.y = Math.PI / 2;

  // The Ankle Hitch: three wraps around a short offcut, a fourth bound back over them, one coral bead,
  // hanging upside down from the brass hook on the bench, on purpose.
  const hitch = new THREE.Group();
  // Placed in the room itself (not inside the bench) so it can be its own clickable hotspot.
  hitch.position.set(-1.9, 1.72, -3.75);
  group.add(hitch);
  strand([0, 0, 0], [0, -0.2, 0], 0.018, hemp, hitch);
  const offcut = post(0, -0.42, 0, 0.035, 0.46, rootLight, hitch);
  offcut.rotation.z = Math.PI;
  for (let i = 0; i < 3; i += 1) {
    const w = ring(0, -0.3 - i * 0.07, 0, 0.055, 0.018, hempDark, hitch);
    w.rotation.x = Math.PI / 2;
  }
  strand([0.05, -0.28, 0.03], [0.05, -0.48, 0.03], 0.016, hemp, hitch);
  ball(0, -0.62, 0.04, 0.035, coral, hitch);
  // A glint of gold cord braided along it, for Met Agwe's shoulder.
  strand([-0.05, -0.27, -0.03], [-0.05, -0.5, -0.03], 0.01, brass, hitch);

  // The Slack Peg: a smooth oak peg driven into the side of the root-bench under the lantern,
  // holding a cord in a loose figure-eight bight.
  const peg = new THREE.Group();
  peg.position.set(-2.6, 0.95, -2.22);
  group.add(peg);
  const pegShaft = post(0, 0, 0.12, 0.05, 0.34, oak, peg);
  pegShaft.rotation.x = Math.PI / 2 - 0.15;
  ball(0, 0.03, 0.3, 0.065, oak, peg);
  const bightA = ring(-0.13, -0.3, 0.26, 0.16, 0.022, hemp, peg);
  const bightB = ring(0.13, -0.3, 0.26, 0.16, 0.022, hemp, peg);
  bightA.rotation.x = 0.1;
  bightB.rotation.x = -0.1;
  strand([-0.02, -0.02, 0.27], [-0.1, -0.16, 0.27], 0.022, hemp, peg);
  strand([0.02, -0.02, 0.27], [0.1, -0.16, 0.27], 0.022, hemp, peg);

  // The Long Splice: a long cord coiled under the bench, short lengths of different fibers spliced end to end.
  const splice = new THREE.Group();
  splice.position.set(-3.3, 0, -2.0);
  group.add(splice);
  const fibers = [hemp, silver, redThread, grass, hempDark, copper];
  for (let i = 0; i < 6; i += 1) {
    const t = ring(0, 0.03 + i * 0.05, 0, 0.42 - (i % 3) * 0.02, 0.026, fibers[i], splice, Math.PI * 1.15);
    t.rotation.x = Math.PI / 2;
    t.rotation.z = i * 1.05;
  }

  // The Moss-Drip Line: scrap hemp lashed round the cold elbow, copper offcuts guiding the bead down
  // into a shallow clay saucer of damp peat and moss.
  const drip = new THREE.Group();
  group.add(drip);
  for (let i = 0; i < 9; i += 1) {
    const a = Math.PI * (0.1 + i * 0.1);
    const w = ring(-0.1 + Math.cos(a) * 0.6, 3.75 - Math.sin(a) * 0.6, -3.2, 0.3, 0.035, i % 2 ? hemp : hempDark, drip);
    w.rotation.y = Math.PI / 2;
    w.rotation.x = a;
  }
  const collar = ring(0.5, 3.95, -3.2, 0.3, 0.04, hempDark, drip);
  collar.rotation.x = Math.PI / 2;
  // The braid hanging from the elbow down toward the saucer, copper wire twisted along it.
  strand([-0.1, 3.15, -3.2], [-0.1, 1.75, -3.0], 0.06, hemp, drip);
  strand([-0.04, 3.15, -3.16], [-0.06, 1.8, -2.98], 0.018, copperBright, drip);
  strand([-0.16, 3.15, -3.24], [-0.14, 1.8, -3.02], 0.018, copper, drip);
  const tip = mesh(new THREE.ConeGeometry(0.07, 0.18, 8), hempDark, -0.1, 1.68, -3.0, drip);
  tip.rotation.x = Math.PI;
  const bead = ball(-0.1, 1.55, -3.0, 0.045, water, drip);
  // The saucer on a low bench of boards, right of the Splicing Bench.
  const dripBench = new THREE.Group();
  group.add(dripBench);
  box(0.4, 0.86, -2.9, 3.2, 0.14, 2.0, benchTop, dripBench);
  for (const [x, z] of [[-0.9, -2.1], [1.7, -2.1], [-0.9, -3.7], [1.7, -3.7]]) post(x, 0.4, z, 0.1, 0.8, rootBark, dripBench);
  const saucer = new THREE.Group();
  saucer.position.set(-0.1, 0.93, -2.95);
  dripBench.add(saucer);
  mesh(new THREE.CylinderGeometry(0.85, 0.68, 0.22, 22), clay, 0, 0.11, 0, saucer);
  mesh(new THREE.CylinderGeometry(0.74, 0.74, 0.04, 22), peat, 0, 0.21, 0, saucer);
  const rim = ring(0, 0.22, 0, 0.84, 0.035, clayDark, saucer);
  rim.rotation.x = Math.PI / 2;
  for (const [x, z, r] of [[-0.32, 0.1, 0.22], [0.3, 0.18, 0.2], [0.05, -0.3, 0.24]]) {
    const tuft = ball(x, 0.27, z, r, mossBright, saucer);
    tuft.scale.set(1, 0.55, 1);
  }

  // The Drip-Line Tally: a plain hemp cord hung beside the saucer on the right-hand pillar, knots tied one a morning.
  const tally = new THREE.Group();
  tally.position.set(5.9, 0, -1.2);
  group.add(tally);
  box(-0.1, 3.4, 0, 0.3, 0.22, 0.3, rootBark, tally);
  strand([-0.2, 3.35, 0], [-0.22, 0.9, 0], 0.035, hemp, tally);
  const tallyKnots = [];
  [0.2, 0.14, 0.19].forEach((r, i) => {
    tallyKnots.push(ball(-0.22, 2.9 - i * 0.55, 0, r, i === 1 ? hempDark : hemp, tally));
  });
  strand([-0.22, 0.9, 0], [-0.22, 0.7, 0], 0.02, hempDark, tally);

  // Signs, so every seed can be found and read.
  const benchSign = sign(['THE SPLICING BENCH', 'BRING A FRAYED END'], -3.3, 3.3, -4.25, 3.0);
  const hitchSign = sign(['THE ANKLE HITCH', 'TURN IT OVER'], -0.75, 2.45, -2.2, 1.9);
  const pegSign = sign(['THE SLACK PEG', 'NOBODY HURRIES A CORD'], -3.9, 0.55, -1.75, 2.4);
  pegSign.rotation.x = -0.2;
  const spliceSign = sign(['THE LONG SPLICE', 'LINEAGE NEVER FINISHES'], -3.3, 0.75, -1.35, 2.6);
  const standSign = sign(['SOLSTICE STOPPER', 'FIRST-MINUTE WRAP'], -5.9, 2.4, -4.6, 2.6);
  standSign.rotation.y = Math.PI / 2;
  const dripSign = sign(['THE MOSS-DRIP LINE', 'NO PUMP, NO POWER'], 1.35, 0.5, -1.85, 2.4);
  const tallySign = sign(['THE DRIP-LINE TALLY', 'A WEATHER DIARY IN KNOTS'], 5.95, 3.95, -1.2, 2.8);
  tallySign.rotation.y = -Math.PI / 2;

  // Lantern spores drift slowly through the warm air.
  const sprites = [];
  for (let i = 0; i < 16; i += 1) {
    const z = 9 - i * 1.3;
    const y = 1.0 + (i % 4) * 0.55;
    sprites.push({ mesh: ball(Math.sin(i * 2.3) * 4.6, y, z, 0.04, i % 3 === 0 ? mycelium : i % 3 === 1 ? glow : light), y, phase: i });
  }

  return {
    group,
    hotspots: {
      'living-mycelium-bench': [bench, benchSign, stool],
      'living-mycelium-ankle-hitch': [hitch, hitchSign],
      'living-mycelium-slack-peg': [peg, pegSign],
      'living-mycelium-long-splice': [splice, spliceSign],
      'living-mycelium-lantern-stand': [stand, standSign],
      'living-mycelium-moss-drip-line': [drip, dripBench, dripSign],
      'living-mycelium-drip-line-tally': [tally, tallySign],
      'living-mycelium-return': [back]
    },
    actions: {
      'living-mycelium-bench': { type: 'story', id: 'living-mycelium-bench' },
      'living-mycelium-ankle-hitch': { type: 'story', id: 'living-mycelium-ankle-hitch' },
      'living-mycelium-slack-peg': { type: 'story', id: 'living-mycelium-slack-peg' },
      'living-mycelium-long-splice': { type: 'story', id: 'living-mycelium-long-splice' },
      'living-mycelium-lantern-stand': { type: 'story', id: 'living-mycelium-lantern-stand' },
      'living-mycelium-moss-drip-line': { type: 'story', id: 'living-mycelium-moss-drip-line' },
      'living-mycelium-drip-line-tally': { type: 'story', id: 'living-mycelium-drip-line-tally' },
      'living-mycelium-return': { type: 'travel', destination: 'mechanical-room' }
    },
    update(t) {
      // The lantern sways a hair, the bead slides down the drip line and starts again,
      // the mycelium threads breathe, and the spores drift.
      lamp.rotation.z = Math.sin(t * 0.6) * 0.03;
      flame.scale.y = 1.5 + Math.sin(t * 5) * 0.08;
      const fall = (t * 0.35) % 1;
      bead.position.y = 1.55 - fall * 0.4;
      bead.material.opacity = 1;
      creepers.forEach((c, i) => { c.scale.x = 1 + Math.sin(t * 0.8 + i) * 0.15; });
      hitch.rotation.y = Math.sin(t * 0.5) * 0.08;
      sprites.forEach(s => { s.mesh.position.y = s.y + Math.sin(t * 0.45 + s.phase) * 0.14; });
    }
  };
}

export const makeStage = makeLivingMycelium;
