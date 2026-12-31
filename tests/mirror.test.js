// The Mirror (035), Hallway branch: a room pack by Torii.
import test from 'node:test';
import assert from 'node:assert/strict';
import { room } from '../src/rooms/mirror.js';
import { ROOM_PACKS, WAITING_PACKS, CONNECTED_PACKS } from '../src/room-packs.js';
import { SCENES } from '../src/scene-manager.js';
import { createStageRuntime } from '../src/scenes/stage-runtime.js';
import { constrainWalk } from '../src/walk-bounds.js';

test('The Mirror is room pack 035 and waits for the Hallway', () => {
  assert.equal(room.id, 'mirror');
  assert.equal(room.number, '035');
  assert.equal(room.spineId, 'the-mirror');
  assert.ok(ROOM_PACKS.includes(room));
  if (!SCENES.hallway) {
    assert.ok(WAITING_PACKS.includes(room), 'waits until the Hallway is built');
    assert.equal(SCENES.mirror, undefined, 'not in the walked world yet');
  } else {
    assert.ok(CONNECTED_PACKS.includes(room));
  }
});

test('every clickable thing has a button, and the only way home is the Hallway', () => {
  const ids = room.buttons.map(b => b.id);
  for (const id of ids) assert.ok(id.startsWith('mirror-'), id);
  for (const b of room.buttons) if (b.kind === 'story') assert.ok(room.stories[b.story || b.id], b.id);
  const travel = room.buttons.filter(b => b.kind === 'travel');
  assert.deepEqual(travel.map(b => b.destination), ['hallway']);
  assert.ok(room.introText.length > 40);
  assert.ok(room.textMode.length > 20);
  const text = JSON.stringify(room).toLowerCase();
  for (const word of ['technocach', 'journey cache', 'geocach']) assert.ok(!text.includes(word), word);
});

test('the stage has matching hotspots and one way back', () => {
  globalThis.document = { createElement: () => ({ getContext: () => ({ fillRect() {}, strokeRect() {}, fillText() {}, beginPath() {}, fill() {}, moveTo() {}, lineTo() {}, closePath() {}, ellipse() {} }) }) };
  const palette = { stone: 1, hedge: 2, road: 3, dark: 4, orange: 5, light: 6, deep: 7 };
  const stage = room.makeStage(THREE_STUB, palette);
  assert.equal(stage.group.visible, false);
  assert.deepEqual(Object.keys(stage.hotspots).sort(), room.buttons.map(b => b.id).sort());
  assert.deepEqual(Object.keys(stage.actions).sort(), Object.keys(stage.hotspots).sort());
  assert.deepEqual(Object.values(stage.actions).filter(a => a.type === 'travel').map(a => a.destination), ['hallway']);
  for (const roots of Object.values(stage.hotspots)) assert.ok(roots.every(r => r.parent === stage.group));
  assert.doesNotThrow(() => stage.update(12));
  const runtime = createStageRuntime({ mirror: stage }, { mirror: { exits: ['hallway'] } });
  runtime.show('mirror');
  assert.equal(stage.group.visible, true);
});

test('visitors stay inside the hallway and out of the bench and pots', () => {
  let p = { x: 0, z: 8 };
  for (let i = 0; i < 200; i += 1) p = constrainWalk('mirror', p, 0, -0.2);
  assert.ok(p.z > -9.7 && p.z < -8, 'walks up to the mirror but not through it');
  assert.deepEqual(constrainWalk('mirror', { x: 3.5, z: 2 }, 0.3, 0), { x: 3.5, z: 2 }, 'right wall');
  assert.deepEqual(constrainWalk('mirror', { x: -3.0, z: -1 }, -0.2, 0), { x: -3.0, z: -1 }, 'the bench');
  assert.deepEqual(constrainWalk('mirror', { x: 0, z: 8 }, 0, 0), { x: 0, z: 8 });
});

class Object3D {
  constructor() { this.children = []; this.visible = true; this.position = { set: (x, y, z) => Object.assign(this.position, { x, y, z }) }; this.rotation = { set() {} }; this.scale = { set: (x, y, z) => Object.assign(this.scale, { x, y, z }), setScalar(v) { this.x = this.y = this.z = v; } }; }
  add(o) { if (o.parent) o.parent.children = o.parent.children.filter(c => c !== o); this.children.push(o); o.parent = this; }
}
class Mesh extends Object3D { constructor(geometry, material) { super(); this.geometry = geometry; this.material = material; } }
class Value { constructor(...args) { this.args = args; } }
const THREE_STUB = { Group: Object3D, Mesh, BoxGeometry: Value, SphereGeometry: Value, ConeGeometry: Value, CylinderGeometry: Value, PlaneGeometry: Value, MeshStandardMaterial: Value, MeshBasicMaterial: Value, CanvasTexture: Value, DoubleSide: 2 };
