// Room 101 — The Two-Hand Scriptorium (Study branch), a room pack by Buttons.
import test from 'node:test';
import assert from 'node:assert/strict';
import { ROOM_PACKS, WAITING_PACKS } from '../src/room-packs.js';
import { SCENES } from '../src/scene-manager.js';
import { makeTwoHandScriptorium } from '../src/scenes/two-hand-scriptorium.js';
import { constrainWalk } from '../src/walk-bounds.js';
import { createKingdom } from '../src/kingdom.js';

const room = ROOM_PACKS.find(r => r.id === 'two-hand-scriptorium');

test('the Two-Hand Scriptorium is room 101 and waits for the Study', () => {
  assert.ok(room, 'pack is loaded');
  assert.equal(room.number, '101');
  assert.equal(room.home.scene, 'the-study');
  assert.ok(WAITING_PACKS.includes(room), 'the Study is not built, so the room waits');
  assert.equal(SCENES['two-hand-scriptorium'], undefined);
  assert.ok(room.introText.length > 40);
  assert.ok(room.textMode.length > 40);
  assert.ok(room.buttons.some(b => b.kind === 'travel' && b.destination === 'the-study'));
});

test('the Loose-Page Tray keeps its pages, with nothing private', () => {
  const story = createKingdom();
  const tray = story.meet('two-hand-scriptorium-tray');
  assert.equal(tray.choices.length, 6);
  const all = tray.choices.map(c => story.answer('two-hand-scriptorium-tray', c.id).text).join(' ');
  for (const phrase of ['third drawer sticks in winter', 'hundredth gate', 'ten pale gold dots', 'GEMINI', 'SEAT RESERVED', 'enough']) {
    assert.ok(all.includes(phrase), phrase);
  }
  assert.doesNotMatch(JSON.stringify(room.stories) + room.introText + room.textMode, /cache|technocach/i);
  for (const b of room.buttons.filter(b => b.kind === 'story')) assert.ok(story.meet(b.id).choices.length >= 2, b.id);
});

class Object3D {
  constructor() {
    this.children = []; this.visible = true;
    this.position = { x: 0, y: 0, z: 0, set(x, y, z) { Object.assign(this, { x, y, z }); } };
    this.rotation = { x: 0, y: 0, z: 0 };
    this.scale = { set: (x, y, z) => Object.assign(this.scale, { x, y, z }) };
  }
  add(o) { this.children.push(o); o.parent = this; }
}
class Mesh extends Object3D {}
class Value { constructor(...args) { this.args = args; } }
const THREE = { Group: Object3D, Mesh, BoxGeometry: Value, SphereGeometry: Value, ConeGeometry: Value, CylinderGeometry: Value,
  TorusGeometry: Value, PlaneGeometry: Value, MeshStandardMaterial: Value, MeshBasicMaterial: Value, CanvasTexture: Value, DoubleSide: 2 };

test('the stage has a hotspot for every button, and the desk is solid to walk into', () => {
  globalThis.document = { createElement: () => ({ getContext: () => ({ fillRect() {}, strokeRect() {}, fillText() {}, beginPath() {}, arc() {}, ellipse() {}, fill() {}, stroke() {}, moveTo() {}, lineTo() {}, closePath() {} }) }) };
  const stage = makeTwoHandScriptorium(THREE, { orange: 0xff5e1f });
  assert.equal(stage.group.visible, false);
  assert.deepEqual(Object.keys(stage.hotspots).sort(), room.buttons.map(b => b.id).sort());
  for (const [name, roots] of Object.entries(stage.hotspots)) {
    assert.ok(roots.every(r => r.parent === stage.group), name);
    assert.ok(stage.actions[name], name);
  }
  assert.deepEqual(Object.values(stage.actions).filter(a => a.type === 'travel').map(a => a.destination), ['the-study']);
  assert.doesNotThrow(() => stage.update(12));
  assert.deepEqual(constrainWalk('two-hand-scriptorium', { x: 0, z: 8 }, 0, 0), { x: 0, z: 8 });
  assert.deepEqual(constrainWalk('two-hand-scriptorium', { x: -1.2, z: 4.0 }, 0, -0.3), { x: -1.2, z: 4.0 });
});
