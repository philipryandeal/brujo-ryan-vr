// Lighter rooms for headsets. Each separate piece of a room is one draw call, and a
// standalone headset has a small budget for them. Most of a room never moves, so pieces
// that share a material and never move are joined into one piece when the room is built.
// Nothing changes in how a room looks or behaves:
//   - anything the room's own update() moves, turns, scales, hides or re-colours by swapping
//     its material stays a separate piece (found by running update() at several times first);
//   - pieces inside a clickable resident or door are joined only with pieces of that same
//     resident or door, and stay inside it, so pointing and clicking work as before;
//   - see-through pieces, mirrored pieces and pieces marked userData.keep stay as they are.
// Builders do nothing new. A piece that is moved from outside update() should carry
// userData.keep = true (the Gate's floating sprites do).

const SAMPLE_TIMES = [0.25, 0.9, 1.7, 3.3, 5.9, 10.1, 17.3, 29.9, 61.7];

// Pure bookkeeping, testable without Three.js: which objects count as moving, given the
// objects that changed and each object's parent.
export function movingSet(objects, changed, parentOf) {
  const moving = new Set();
  for (const object of objects) {
    for (let cursor = object; cursor; cursor = parentOf(cursor)) {
      if (changed.has(cursor)) { moving.add(object); break; }
    }
  }
  return moving;
}

// A key that says which pieces may share one merged piece.
export function mergeKey(materialId, attributes, indexed, ownerId) {
  const shape = Object.entries(attributes)
    .map(([name, a]) => `${name}:${a.itemSize}:${a.normalized ? 1 : 0}:${a.array?.constructor?.name}`)
    .sort().join(',');
  return `${ownerId}|${materialId}|${indexed ? 'i' : 'n'}|${shape}`;
}

export function mergeStaticStage(THREE, mergeGeometries, stage, { samples = SAMPLE_TIMES } = {}) {
  const group = stage.group;
  const parent = group.parent;
  // Run the samples away from the scene, so a room that sets the sky on its first update
  // does not set it for every room.
  if (parent) parent.remove(group);
  const realMatchMedia = globalThis.matchMedia;
  // Look at the room's motion as a visitor without reduced motion would see it, so a piece
  // that only holds still for reduced motion is never frozen for everyone else.
  globalThis.matchMedia = query => ({ matches: false, media: query, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} });
  const before = { meshes: 0, after: 0 };
  try {
    const objects = [];
    group.traverse(o => objects.push(o));
    const snap = () => new Map(objects.map(o => [o, {
      m: o.matrix.clone(), visible: o.visible, material: o.material, geometry: o.geometry,
      version: o.geometry?.attributes?.position?.version
    }]));
    try { stage.update(samples[0]); } catch { /* a room that cannot update stays as it was */ return { before: 0, after: 0 }; }
    group.updateMatrixWorld(true);
    const first = snap();
    const changed = new Set();
    for (const t of samples.slice(1)) {
      stage.update(t);
      group.updateMatrixWorld(true);
      for (const o of objects) {
        const a = first.get(o);
        if (!a.m.equals(o.matrix) || a.visible !== o.visible || a.material !== o.material || a.geometry !== o.geometry ||
            a.version !== o.geometry?.attributes?.position?.version) changed.add(o);
      }
    }
    // Objects added by update() itself are not known here, so they are left alone.
    const moving = movingSet(objects, changed, o => (o === group ? null : o.parent));
    const roots = new Set(Object.values(stage.hotspots).flat());
    const ownerOf = o => { for (let c = o; c && c !== group; c = c.parent) if (roots.has(c)) return c; return group; };
    // The room's own group is shown and hidden as visitors come and go; only pieces hidden inside it stay apart.
    const visibleUp = o => { for (let c = o; c && c !== group; c = c.parent) if (!c.visible) return false; return true; };

    const buckets = new Map();
    for (const o of objects) {
      if (!o.isMesh) continue;
      before.meshes++;
      if (o.isInstancedMesh || o.isSkinnedMesh || o.isPoints || o.isLine || o.isSprite) continue;
      // A clickable root itself always stays whole; pieces inside it may join.
      if (roots.has(o) || moving.has(o) || o.userData?.keep || Array.isArray(o.material) || !o.material || o.material.transparent) continue;
      if (o.renderOrder || o.onBeforeRender !== THREE.Object3D.prototype.onBeforeRender || !visibleUp(o)) continue;
      const g = o.geometry;
      if (!g?.isBufferGeometry || Object.keys(g.morphAttributes || {}).length) continue;
      const owner = ownerOf(o);
      // A piece is kept in its owner's own space, so the joined piece can sit inside the owner.
      const toOwner = new THREE.Matrix4().copy(owner.matrixWorld).invert().multiply(o.matrixWorld);
      if (toOwner.determinant() <= 0) continue;
      const key = mergeKey(o.material.uuid, g.attributes, Boolean(g.index), owner.uuid);
      if (!buckets.has(key)) buckets.set(key, { owner, material: o.material, items: [] });
      buckets.get(key).items.push({ mesh: o, toOwner });
    }
    let joined = 0;
    for (const { owner, material, items } of buckets.values()) {
      if (items.length < 2) continue;
      const geometries = items.map(({ mesh, toOwner }) => {
        const g = mesh.geometry.clone();
        for (const name of Object.keys(g.morphAttributes || {})) delete g.morphAttributes[name];
        g.groups = [];
        return g.applyMatrix4(toOwner);
      });
      const merged = mergeGeometries(geometries, false);
      if (!merged) continue;
      for (const g of geometries) g.dispose();
      const piece = new THREE.Mesh(merged, material);
      piece.name = 'joined-static';
      piece.userData.joined = items.length;
      for (const { mesh } of items) mesh.parent?.remove(mesh);
      owner.add(piece);
      joined += items.length - 1;
    }
    before.after = before.meshes - joined;
    // Put the room back at its first look, as the render loop would.
    stage.update(0);
  } finally {
    globalThis.matchMedia = realMatchMedia;
    if (parent) parent.add(group);
  }
  return { before: before.meshes, after: before.after };
}
