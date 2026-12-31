// Scene 028 — The Mailbox, a room pack off the Driveway (see BUILDERS.md).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createKingdom } from '../src/kingdom.js';
import { SCENES, createSceneManager, validateSceneRegistry } from '../src/scene-manager.js';
import { PACK_DOORS, CONNECTED_PACKS, packButtons } from '../src/room-packs.js';
import { room } from '../src/rooms/mailbox.js';
import { makeStage } from '../src/scenes/mailbox.js';
import { createStageRuntime } from '../src/scenes/stage-runtime.js';
import { constrainWalk, groundAt } from '../src/walk-bounds.js';

const read = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const residents = room.buttons.filter(b => b.kind === 'story').map(b => b.id);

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

test('the Mailbox is room 028, through a little door on the Driveway, and leads home', () => {
  assert.equal(room.number, '028');
  assert.equal(SCENES.mailbox.number, '028');
  assert.equal(SCENES.mailbox.title, 'The Mailbox');
  assert.ok(CONNECTED_PACKS.includes(room));
  const door = PACK_DOORS.find(d => d.to === 'mailbox');
  assert.equal(door.in, 'driveway');
  assert.equal(door.reuse, undefined, 'a new little door, not one of the Driveway\'s own');
  assert.ok(SCENES.driveway.exits.includes('mailbox'));
  assert.ok(SCENES.driveway.controls.includes('mailbox-door'));
  assert.ok(packButtons().some(b => b.id === 'mailbox-door' && b.room === 'driveway' && b.destination === 'mailbox'));
  assert.deepEqual([...SCENES.mailbox.exits], ['driveway']);
  assert.match(SCENES.driveway.arrivalTextFrom.mailbox, /foot of the Driveway/);
  const world = createSceneManager();
  world.enter('driveway');
  assert.equal(world.canEnter('mailbox'), true);
  world.enter('mailbox');
  assert.equal(world.canEnter('driveway'), true);
  assert.equal(world.canEnter('steep-hill'), false, 'the Steep Hill opens from the Driveway, not the Mailbox');
  assert.equal(validateSceneRegistry(), true);
});

test('the Mailbox residents speak only when asked and open no doors', () => {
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
  assert.match(story.answer('mailbox-bee-house', 'mail').text, /not nosy/);
  assert.match(story.nextAmbient('mailbox'), /./);
  assert.ok(room.buttons.some(b => b.kind === 'travel' && b.destination === 'driveway'));
  assert.equal(room.buttons.filter(b => b.kind === 'travel').length, 1, 'one way home and no other doors');
});

test('the Mailbox stage has hotspots for every button, one way home, a dismissible intro and a text caption', () => {
  globalThis.document = { createElement: () => ({ getContext: () => ({ fillRect() {}, strokeRect() {}, fillText() {}, measureText: () => ({ width: 10 }) }) }) };
  const stage = makeStage(THREE, { orange: 0xff5e1f });
  const stages = Object.fromEntries(Object.keys(SCENES).map(id => [id, id === 'mailbox' ? stage : {
    group: { visible: false }, hotspots: { resident: [{}] }, actions: { resident: { type: 'notices' } }, update() {}
  }]));
  const runtime = createStageRuntime(stages, SCENES);
  assert.equal(stage.group.visible, false);
  runtime.show('mailbox');
  assert.equal(stage.group.visible, true);
  assert.deepEqual(Object.values(stage.actions).filter(a => a.type === 'travel').map(a => a.destination), ['driveway']);
  assert.deepEqual(Object.keys(stage.hotspots).sort(), [...SCENES.mailbox.controls].sort());
  for (const [name, roots] of Object.entries(stage.hotspots)) {
    assert.ok(roots.every(root => root.parent === stage.group));
    const child = roots[0].children[0] || roots[0];
    assert.deepEqual(runtime.actionFor('mailbox', child), stage.actions[name]);
  }
  assert.doesNotThrow(() => runtime.update('mailbox', 42));
  assert.ok(SCENES.mailbox.introText.length > 40);
  assert.ok(room.textMode.length > 20);
  assert.match(read('index.html'), /id="scene-intro-close"[^>]*aria-label="Close intro">&times;/);
});

test('visitors can walk the garden to the wall without walking through the tree, bee house or lanterns', () => {
  assert.equal(groundAt('mailbox', { x: 0, z: 0 }), 0);
  let p = { x: 0, z: room.startZ };
  for (let i = 0; i < 120; i += 1) p = constrainWalk('mailbox', p, 0, -0.2);
  assert.ok(p.z < -6.3 && p.z >= -6.6, 'the path reaches the wall at the edge of the garden');
  for (const [from, dx, dz] of [
    [{ x: -2.9, z: -1.8 }, 0, -0.3],
    [{ x: -3.7, z: -0.8 }, -0.3, 0],
    [{ x: -1.2, z: -4.7 }, 0, -0.3],
    [{ x: 0, z: 12.5 }, 0, 0.3],
    [{ x: 4.8, z: 0 }, 0.3, 0],
    [{ x: -5.3, z: 4 }, -0.3, 0]
  ]) assert.deepEqual(constrainWalk('mailbox', from, dx, dz), from);
});

test('the Mailbox keeps technocaching and deeper magic out of its words', () => {
  const text = JSON.stringify(room).toLowerCase() + read('src/scenes/mailbox.js').toLowerCase();
  for (const word of ['technocach', 'cache', 'seven kingdoms']) assert.ok(!text.includes(word), word);
});
