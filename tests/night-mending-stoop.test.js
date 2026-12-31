import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { ROOM_PACKS, WAITING_PACKS } from '../src/room-packs.js';
import { SCENES } from '../src/scene-manager.js';
import { makeNightMendingStoop } from '../src/scenes/night-mending-stoop.js';
import { createStageRuntime } from '../src/scenes/stage-runtime.js';
import { constrainWalk, groundAt } from '../src/walk-bounds.js';
import { createKingdom } from '../src/kingdom.js';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const room = ROOM_PACKS.find(r => r.id === 'night-mending-stoop');
const residents = room.buttons.filter(b => b.kind === 'story').map(b => b.id);

test('the Night-Mending Stoop is room 177 and waits for the Back Porch', () => {
  assert.ok(room);
  assert.equal(room.number, '177');
  assert.equal(room.title, 'The Night-Mending Stoop');
  assert.equal(room.home.scene, 'back-porch');
  assert.ok(room.buttons.some(b => b.kind === 'travel' && b.destination === 'back-porch'));
  if (!SCENES['back-porch']) {
    assert.ok(WAITING_PACKS.includes(room), 'waits out of sight until the Back Porch is built');
    assert.equal(SCENES['night-mending-stoop'], undefined);
  }
  assert.ok(room.introText.length > 20);
  assert.ok(room.textMode.length > 20);
  assert.match(read('index.html'), /id="scene-intro-close"[^>]*aria-label="Close intro">&times;/);
});

test('every stoop resident answers only when asked and opens no doors', () => {
  const story = createKingdom();
  for (const id of residents) {
    const entry = story.meet(id);
    assert.ok(entry.choices.length >= 2, id);
    for (const choice of entry.choices) {
      const reply = story.answer(id, choice.id);
      assert.ok(reply.text.length > 0);
      assert.equal(reply.destination, undefined, id + '/' + choice.id);
    }
  }
  const back = story.answer('night-mending-stoop-view-letter', 'back');
  assert.match(back.text, /week between one year and the next/);
  assert.match(story.nextAmbient('night-mending-stoop'), /./);
});

class Object3D {
  constructor() {
    this.children = []; this.visible = true;
    this.position = { set: (x, y, z) => Object.assign(this.position, { x, y, z }) };
    this.rotation = {};
    this.scale = { set: (x, y, z) => Object.assign(this.scale, { x, y, z }) };
  }
  add(o) { this.children.push(o); o.parent = this; }
}
class Mesh extends Object3D {}
class Value { constructor(...args) { this.args = args; } }
const THREE = { Group: Object3D, Mesh, BoxGeometry: Value, SphereGeometry: Value, ConeGeometry: Value, CylinderGeometry: Value,
  TorusGeometry: Value, PlaneGeometry: Value, MeshStandardMaterial: class { constructor(o) { Object.assign(this, o); } }, MeshBasicMaterial: Value, CanvasTexture: Value, DoubleSide: 2 };

test('the stoop has 3D hotspots for every button and one way home', () => {
  globalThis.document = { createElement: () => ({ getContext: () => ({ fillRect() {}, strokeRect() {}, fillText() {} }) }) };
  const stage = makeNightMendingStoop(THREE, { orange: 5 });
  assert.equal(stage.group.visible, false);
  assert.deepEqual(Object.keys(stage.hotspots).sort(), room.buttons.map(b => b.id).sort());
  assert.deepEqual(Object.keys(stage.actions).sort(), Object.keys(stage.hotspots).sort());
  assert.deepEqual(Object.values(stage.actions).filter(a => a.type === 'travel').map(a => a.destination), ['back-porch']);
  for (const roots of Object.values(stage.hotspots)) assert.ok(roots.every(root => root.parent === stage.group));
  assert.doesNotThrow(() => stage.update(42));
});

test('visitors can walk the stoop without walking through the mending things', () => {
  assert.equal(groundAt('night-mending-stoop', { x: 0, z: 0 }), 0);
  assert.deepEqual(constrainWalk('night-mending-stoop', { x: 0, z: 8 }, 0, -0.2), { x: 0, z: 7.8 });
  assert.deepEqual(constrainWalk('night-mending-stoop', { x: -2.5, z: 2.4 }, 0, -0.3), { x: -2.5, z: 2.4 });
  assert.deepEqual(constrainWalk('night-mending-stoop', { x: 0, z: -10.7 }, 0, -0.3), { x: 0, z: -10.7 });
  assert.deepEqual(constrainWalk('night-mending-stoop', { x: 4.5, z: 0 }, 0.3, 0), { x: 4.5, z: 0 });
});
