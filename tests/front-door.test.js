// Room 031 — The Front Door, spine room opened from The Terrace.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { PACK_DOORS, CONNECTED_PACKS, packButtons } from '../src/room-packs.js';
import { SCENES, createSceneManager, validateSceneRegistry } from '../src/scene-manager.js';
import { room } from '../src/rooms/front-door.js';
import { makeStage } from '../src/scenes/front-door.js';
import { makeStage as makeTerrace } from '../src/scenes/terrace.js';
import { constrainWalk } from '../src/walk-bounds.js';
import { createKingdom } from '../src/kingdom.js';

const read = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const closed = ['front-door-house', 'front-door-vip', 'front-door-warriors'];

test('the Front Door is spine room 031 and opens the Terrace existing far door', () => {
  assert.equal(room.number, '031');
  assert.equal(room.spineId, 'the-front-door');
  assert.equal(SCENES['front-door'].number, '031');
  assert.ok(CONNECTED_PACKS.includes(room));
  assert.equal(room.home.scene, 'terrace');
  const doors = PACK_DOORS.filter(d => d.to === 'front-door');
  assert.equal(doors.length, 1);
  assert.equal(doors[0].in, 'terrace');
  assert.equal(doors[0].reuse, 'terrace-front-door');
  assert.equal(doors[0].button.id, 'terrace-front-door');
  assert.ok(SCENES.terrace.exits.includes('front-door'));
  assert.deepEqual([...SCENES['front-door'].exits], ['terrace']);
  assert.match(SCENES.terrace.arrivalTextFrom['front-door'], /Terrace/);
  const world = createSceneManager();
  for (const s of ['driveway', 'front-yard', 'verandah', 'front-porch', 'terrace']) world.enter(s);
  assert.equal(world.canEnter('front-door'), true);
  world.enter('front-door');
  assert.equal(world.canEnter('terrace'), true);
  assert.equal(world.canEnter('hallway'), false);
  assert.equal(validateSceneRegistry(), true);
});

test('every story answers when asked, and unbuilt rooms stay closed', () => {
  const story = createKingdom();
  const visible = packButtons().filter(b => b.room === 'front-door').map(b => b.id);
  for (const b of room.buttons) {
    assert.ok(visible.includes(b.id), b.id);
    if (b.kind !== 'story') continue;
    const entry = story.meet(b.id);
    assert.ok(entry.choices.length >= 2, b.id);
    for (const choice of entry.choices) {
      const reply = story.answer(b.id, choice.id);
      assert.ok(reply.text.length > 0);
      assert.equal(reply.destination, undefined, b.id + '/' + choice.id);
    }
  }
  const fresh = createKingdom();
  for (const id of closed) assert.match(fresh.meet(id).text, /not open yet|NOT YET/);
  assert.match(story.nextAmbient('front-door'), /./);
  assert.ok(SCENES['front-door'].introText.length > 40);
  assert.ok(room.textMode.length > 20);
  assert.match(read('index.html'), /id="scene-intro-close"[^>]*aria-label="Close intro">&times;/);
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


test('the stage has a hotspot for every button, and its only way out leads to the Terrace', () => {
  globalThis.document = { createElement: () => ({ getContext: () => ({ fillRect() {}, strokeRect() {}, fillText() {}, measureText: () => ({ width: 10 }) }) }) };
  const stage = makeStage(THREE, { orange: 0xff5e1f });
  assert.equal(stage.group.visible, false);
  assert.deepEqual(Object.keys(stage.hotspots).sort(), room.buttons.map(b => b.id).sort());
  assert.deepEqual(Object.keys(stage.actions).sort(), Object.keys(stage.hotspots).sort());
  assert.deepEqual(Object.values(stage.actions).filter(a => a.type === 'travel').map(a => a.destination), ['terrace']);
  for (const [name, roots] of Object.entries(stage.hotspots)) {
    assert.ok(roots.every(root => root.parent === stage.group), name);
    const b = room.buttons.find(x => x.id === name);
    assert.equal(stage.actions[name].type, b.kind, name);
    if (b.kind === 'story') assert.equal(stage.actions[name].id, name);
  }
  const fresh = createKingdom();
  for (const id of closed) assert.match(fresh.meet(id).text, /not open yet|NOT YET/);
  assert.doesNotThrow(() => stage.update(42));
  const terrace = makeTerrace(THREE, { orange: 0xff5e1f });
  assert.ok(terrace.hotspots[room.doors[0].reuse]);
});

test('visitors can walk to the Front Door and around the furniture', () => {
  assert.equal(room.walk.blocked(0, room.startZ), false);
  let p = { x: 0, z: room.startZ };
  for (let i = 0; i < 150; i++) p = constrainWalk('front-door', p, 0, -0.2);
  assert.ok(p.z < -10 && p.z >= -10.3, 'the middle path reaches the Front Door, reached z=' + p.z);
  for (const [from, dx, dz] of [
    [{ x: -3.6, z: 3.2 }, -0.3, 0],
    [{ x: 3.2, z: -6.3 }, 0, -0.4],
    [{ x: 5.3, z: -3 }, 0.3, 0],
    [{ x: 0, z: 10.1 }, 0, 0.3]
  ]) assert.deepEqual(constrainWalk('front-door', from, dx, dz), from);
  // Returning visitors land on the Terrace near its far door.
  assert.equal(constrainWalk('terrace', { x: 0, z: room.home.returnZ }, 0, -0.1).z, room.home.returnZ - 0.1);
});

test('the Front Door keeps private games and deeper magic out of its words', () => {
  const text = (JSON.stringify(room) + read('src/scenes/front-door.js')).toLowerCase();
  for (const word of ['technocach', 'cache', 'seven kingdoms']) assert.ok(!text.includes(word), word);
});
