// Scene 029 — The Terrace, a room pack off the Front Porch's far door (see BUILDERS.md).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createKingdom } from '../src/kingdom.js';
import { SCENES, createSceneManager, validateSceneRegistry } from '../src/scene-manager.js';
import { PACK_DOORS, CONNECTED_PACKS } from '../src/room-packs.js';
import { room } from '../src/rooms/terrace.js';
import { makeStage } from '../src/scenes/terrace.js';
import { createStageRuntime } from '../src/scenes/stage-runtime.js';
import { constrainWalk, groundAt } from '../src/walk-bounds.js';

const read = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const residents = ['terrace-table', 'terrace-plants', 'terrace-roots', 'terrace-lanterns', 'terrace-view', 'terrace-emberwick-gate', 'terrace-front-door'];

class Object3D {
  constructor() {
    this.children = []; this.visible = true;
    this.position = { set: (x, y, z) => Object.assign(this.position, { x, y, z }) };
    this.rotation = {};
    this.scale = { set: (x, y, z) => Object.assign(this.scale, { x, y, z }), setScalar(s) { this.set(s, s, s); } };
  }
  add(o) { this.children.push(o); o.parent = this; }
}
class Mesh extends Object3D {}
class Value { constructor(...args) { this.args = args; } }
const THREE = { Group: Object3D, Mesh, BoxGeometry: Value, SphereGeometry: Value, ConeGeometry: Value, CylinderGeometry: Value,
  TorusGeometry: Value, PlaneGeometry: Value, MeshStandardMaterial: Value, MeshBasicMaterial: Value, CanvasTexture: Value, DoubleSide: 2 };

test('the Terrace is spine room 029, reached through the Front Porch door, and leads home', () => {
  assert.equal(room.number, '029');
  assert.equal(SCENES.terrace.number, '029');
  assert.equal(SCENES.terrace.title, 'The Terrace');
  assert.ok(CONNECTED_PACKS.includes(room));
  const door = PACK_DOORS.find(d => d.to === 'terrace');
  assert.equal(door.in, 'front-porch');
  assert.equal(door.reuse, 'terrace-door', 'opens the Front Porch\'s existing Terrace door');
  assert.ok(SCENES['front-porch'].exits.includes('terrace'));
  assert.deepEqual([...SCENES.terrace.exits], ['front-porch', 'front-door']);
  assert.match(SCENES['front-porch'].arrivalTextFrom.terrace, /Front Porch/);
  const world = createSceneManager();
  for (const s of ['driveway', 'front-yard', 'verandah', 'front-porch']) world.enter(s);
  assert.equal(world.canEnter('terrace'), true);
  world.enter('terrace');
  assert.equal(world.canEnter('front-porch'), true);
  assert.equal(world.canEnter('rocking-chair'), false, 'the Rocking Chair opens from the Front Porch, not the Terrace');
  assert.equal(validateSceneRegistry(), true);
});

test('the Terrace residents speak only when asked and open no doors; the Front Door and Emberwick gate are closed', () => {
  const story = createKingdom();
  for (const id of residents) {
    const entry = story.meet(id);
    assert.ok(entry.choices.length >= 2, id);
    for (const choice of entry.choices) {
      const reply = story.answer(id, choice.id);
      assert.ok(reply.text.length > 0);
      assert.equal(reply.destination, undefined, id + '/' + choice.id + ' must not open a door');
    }
  }
  const fresh = createKingdom();
  assert.match(fresh.meet('terrace-front-door').text, /not open yet/);
  assert.match(fresh.meet('terrace-emberwick-gate').text, /NOT YET/);
  assert.match(story.nextAmbient('terrace'), /./);
  for (const id of residents) assert.ok(!room.buttons.find(b => b.id === id && b.kind === 'travel'));
  assert.ok(room.buttons.some(b => b.kind === 'travel' && b.destination === 'front-porch'));
  assert.equal(SCENES['emberwick-terrace'], undefined, 'the Emberwick Terrace is not built');
});

test('the Terrace stage has hotspots for every button, one way home, a dismissible intro and a text caption', () => {
  globalThis.document = { createElement: () => ({ getContext: () => ({ fillRect() {}, strokeRect() {}, fillText() {}, measureText: () => ({ width: 10 }) }) }) };
  const stage = makeStage(THREE, { orange: 0xff5e1f });
  const stages = Object.fromEntries(Object.keys(SCENES).map(id => [id, id === 'terrace' ? stage : {
    group: { visible: false }, hotspots: { resident: [{}] }, actions: { resident: { type: 'notices' } }, update() {}
  }]));
  const runtime = createStageRuntime(stages, SCENES);
  assert.equal(stage.group.visible, false);
  runtime.show('terrace');
  assert.equal(stage.group.visible, true);
  assert.deepEqual(Object.values(stage.actions).filter(a => a.type === 'travel').map(a => a.destination), ['front-porch']);
  assert.deepEqual(Object.keys(stage.hotspots).sort(), [...SCENES.terrace.controls].sort());
  for (const [name, roots] of Object.entries(stage.hotspots)) {
    assert.ok(roots.every(root => root.parent === stage.group));
    const child = roots[0].children[0] || roots[0];
    assert.deepEqual(runtime.actionFor('terrace', child), stage.actions[name]);
  }
  assert.doesNotThrow(() => runtime.update('terrace', 42));
  assert.ok(SCENES.terrace.introText.length > 40);
  assert.ok(room.textMode.length > 20);
  assert.match(read('index.html'), /id="scene-intro-close"[^>]*aria-label="Close intro">&times;/);
  assert.match(read('README.md'), /029 The Terrace/);
});

test('visitors can walk the Terrace around its table, pots and walls', () => {
  assert.equal(groundAt('terrace', { x: 0, z: 0 }), 0);
  let p = { x: 1.5, z: 9 };
  for (let i = 0; i < 120; i += 1) p = constrainWalk('terrace', p, 0, -0.2);
  assert.ok(p.z < -11.5 && p.z > -12.5, 'the walkway reaches the far door');
  for (const [from, dx, dz] of [
    [{ x: -2.2, z: 2.6 }, 0, -0.3],
    [{ x: -4.0, z: 0 }, 0.3, 0],
    [{ x: 0, z: 12.3 }, 0, 0.3],
    [{ x: 5.3, z: 0 }, 0.3, 0],
    [{ x: -5.5, z: 0 }, -0.3, 0]
  ]) assert.deepEqual(constrainWalk('terrace', from, dx, dz), from);
  assert.deepEqual(constrainWalk('terrace', { x: 1.5, z: 9 }, 0, 0), { x: 1.5, z: 9 });
});

test('the Terrace keeps technocaching and deeper magic out of its words', () => {
  const text = JSON.stringify(room) .toLowerCase() + read('src/scenes/terrace.js').toLowerCase();
  for (const word of ['technocach', 'cache', 'seven kingdoms']) assert.ok(!text.includes(word), word);
});
