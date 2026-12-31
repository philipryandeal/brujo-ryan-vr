// Room 141 — The Rootward Keyhouse: a waiting room pack off the unbuilt Utility Closet.
import test from 'node:test';
import assert from 'node:assert/strict';
import { room } from '../src/rooms/rootward-keyhouse.js';
import { ROOM_PACKS, WAITING_PACKS } from '../src/room-packs.js';
import { SCENES } from '../src/scene-manager.js';
import { createKingdom } from '../src/kingdom.js';
import { makeRootwardKeyhouse } from '../src/scenes/rootward-keyhouse.js';

class Object3D {
  constructor() { this.children = []; this.visible = true; this.position = { set: (x, y, z) => Object.assign(this.position, { x, y, z }) }; this.rotation = {}; this.scale = { set: (x, y, z) => Object.assign(this.scale, { x, y, z }) }; }
  add(o) { if (o.parent) o.parent.children = o.parent.children.filter(c => c !== o); this.children.push(o); o.parent = this; }
}
class Mesh extends Object3D { constructor(geometry, material) { super(); this.geometry = geometry; this.material = material; } }
class Value { constructor(...args) { this.args = args; } }
const THREE = { Group: Object3D, Mesh, BoxGeometry: Value, SphereGeometry: Value, ConeGeometry: Value, CylinderGeometry: Value,
  TorusGeometry: Value, PlaneGeometry: Value, MeshStandardMaterial: class { constructor(o) { Object.assign(this, o); } }, MeshBasicMaterial: Value, CanvasTexture: Value, DoubleSide: 2 };

test('the Rootward Keyhouse is room 141 and waits for the Utility Closet', () => {
  assert.equal(room.number, '141');
  assert.equal(room.spineId, 'the-rootward-keyhouse');
  assert.equal(room.home.scene, 'utility-closet');
  assert.ok(ROOM_PACKS.includes(room));
  if (!SCENES['utility-closet']) {
    assert.ok(WAITING_PACKS.includes(room), 'waits out of sight until the Utility Closet is built');
    assert.equal(SCENES['rootward-keyhouse'], undefined);
  }
  assert.ok(room.introText.length > 40);
  assert.ok(room.textMode.length > 20);
});

test('every item from the keyhouse has a button and a story, and the way home leads to the Utility Closet', () => {
  const storyIds = room.buttons.filter(b => b.kind === 'story').map(b => b.id);
  for (const id of ['hooks', 'dusk-key', 'borrowing-hook', 'polishing-cloth', 'second-turn-tray', 'two-sided-tags']) {
    assert.ok(storyIds.includes('rootward-keyhouse-' + id), id);
  }
  for (const b of room.buttons) assert.ok(b.id.startsWith('rootward-keyhouse-'));
  assert.ok(room.buttons.some(b => b.kind === 'travel' && b.destination === 'utility-closet'));
  const kingdom = createKingdom();
  for (const id of storyIds) {
    const entry = kingdom.meet(id);
    assert.ok(entry.text.length > 0);
    for (const choice of entry.choices) assert.equal(kingdom.answer(id, choice.id).destination, undefined);
  }
  assert.match(kingdom.meet('rootward-keyhouse-dusk-key').text, /Dusk Key/);
});

test('the stage gives every button a clickable hotspot and keeps its animation safe', () => {
  globalThis.document = { createElement: () => ({ getContext: () => ({ fillRect() {}, strokeRect() {}, fillText() {} }) }) };
  const stage = makeRootwardKeyhouse(THREE, { stone: 1, hedge: 2, road: 3, dark: 4, orange: 5, light: 6, deep: 7 });
  assert.equal(stage.group.visible, false);
  assert.deepEqual(Object.keys(stage.hotspots).sort(), room.buttons.map(b => b.id).sort());
  for (const roots of Object.values(stage.hotspots)) assert.ok(roots.every(r => r.parent === stage.group));
  assert.deepEqual(stage.actions['rootward-keyhouse-return'], { type: 'travel', destination: 'utility-closet' });
  assert.doesNotThrow(() => stage.update(12));
});
