// Room 057 — The Unfinished Gallery, a waiting room pack on the Drawing Room branch.
import test from 'node:test';
import assert from 'node:assert/strict';
import { ROOM_PACKS, WAITING_PACKS, CONNECTED_PACKS } from '../src/room-packs.js';
import { SCENES } from '../src/scene-manager.js';
import { makeUnfinishedGallery } from '../src/scenes/unfinished-gallery.js';
import { createStageRuntime } from '../src/scenes/stage-runtime.js';
import { constrainWalk } from '../src/walk-bounds.js';
import { createKingdom } from '../src/kingdom.js';

const room = ROOM_PACKS.find(r => r.id === 'unfinished-gallery');
const stories = ['unfinished-gallery-last-piece', 'unfinished-gallery-hung', 'unfinished-gallery-bare-wall',
  'unfinished-gallery-bench', 'unfinished-gallery-roots', 'unfinished-gallery-empty-frame'];

test('the Unfinished Gallery is room 057 and waits for the Drawing Room', () => {
  assert.ok(room, 'the pack is loaded');
  assert.equal(room.number, '057');
  assert.equal(room.spineId, 'the-unfinished-gallery');
  assert.equal(room.home.scene, 'drawing-room');
  assert.ok(room.buttons.some(b => b.kind === 'travel' && b.destination === 'drawing-room'));
  if (!SCENES['drawing-room']) {
    assert.ok(WAITING_PACKS.includes(room), 'waits while the Drawing Room is unbuilt');
    assert.equal(SCENES['unfinished-gallery'], undefined, 'not in the walked world yet');
  } else {
    assert.ok(CONNECTED_PACKS.includes(room));
  }
  assert.ok(room.introText.length > 40);
  assert.ok(room.textMode.length > 20);
});

test('every clickable thing in the gallery has a story or the way home', () => {
  const story = createKingdom();
  for (const id of stories) {
    const button = room.buttons.find(b => b.id === id);
    assert.ok(button && button.kind === 'story', id);
    const entry = story.meet(id);
    assert.ok(entry.choices.length >= 2, id);
    for (const choice of entry.choices) {
      const reply = story.answer(id, choice.id);
      assert.ok(reply.text.length > 0);
      assert.equal(reply.destination, undefined, id + '/' + choice.id);
    }
  }
  assert.match(story.nextAmbient('unfinished-gallery'), /./);
});

class Object3D {
  constructor() {
    this.children = []; this.visible = true;
    this.position = { x: 0, y: 0, z: 0, set(x, y, z) { Object.assign(this, { x, y, z }); } };
    this.rotation = {};
    this.scale = { x: 1, y: 1, z: 1, set(x, y, z) { Object.assign(this, { x, y, z }); } };
  }
  add(o) { this.children.push(o); o.parent = this; }
}
class Mesh extends Object3D {}
class Value { constructor(...args) { this.args = args; } }
const THREE = { Group: Object3D, Mesh, BoxGeometry: Value, SphereGeometry: Value, ConeGeometry: Value, CylinderGeometry: Value,
  TorusGeometry: Value, PlaneGeometry: Value, MeshStandardMaterial: Value, MeshBasicMaterial: Value, CanvasTexture: Value, DoubleSide: 2 };

test('the gallery stage has a hotspot for every button, and its only way out leads home', () => {
  globalThis.document = { createElement: () => ({ getContext: () => ({ fillRect() {}, strokeRect() {}, fillText() {} }) }) };
  const stage = makeUnfinishedGallery(THREE, { orange: 5 });
  assert.equal(stage.group.visible, false);
  assert.deepEqual(Object.keys(stage.hotspots).sort(), room.buttons.map(b => b.id).sort());
  assert.deepEqual(Object.keys(stage.actions).sort(), Object.keys(stage.hotspots).sort());
  assert.deepEqual(Object.values(stage.actions).filter(a => a.type === 'travel').map(a => a.destination), ['drawing-room']);
  for (const [name, roots] of Object.entries(stage.hotspots)) {
    assert.ok(roots.every(root => root.parent === stage.group), name);
    const b = room.buttons.find(x => x.id === name);
    assert.equal(stage.actions[name].type, b.kind, name);
  }
  assert.doesNotThrow(() => stage.update(42));
});

test('visitors can walk the gallery but not through its furniture', () => {
  if (!room.walk) return;
  // Straight down the right-hand aisle, past the bench, to the far end by the windows.
  let p = { x: 2.8, z: 10 };
  for (let i = 0; i < 160; i++) p = constrainWalk('unfinished-gallery', p, 0, -0.15);
  assert.ok(p.z < -11.5, 'the right aisle reaches the far end, reached z=' + p.z);
  // Straight down the middle, the easel and its drop cloth stop the walk.
  p = { x: 0, z: 10 };
  for (let i = 0; i < 160; i++) p = constrainWalk('unfinished-gallery', p, 0, -0.15);
  assert.ok(p.z < -8.5 && p.z > -9.0, 'the easel stops the walk, reached z=' + p.z);
  for (const [from, dx, dz] of [
    [{ x: -1.6, z: -0.75 }, 0, -0.3],
    [{ x: 5.2, z: 0 }, 0.3, 0],
    [{ x: -5.2, z: 0 }, -0.3, 0],
    [{ x: 0, z: 12.5 }, 0, 0.3]
  ]) assert.deepEqual(constrainWalk('unfinished-gallery', from, dx, dz), from);
});
