import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { room } from '../src/rooms/ember-nook.js';
import { ROOM_PACKS } from '../src/room-packs.js';
import { SCENES } from '../src/scene-manager.js';
import { createKingdom } from '../src/kingdom.js';
import { createStageRuntime } from '../src/scenes/stage-runtime.js';
import { constrainWalk } from '../src/walk-bounds.js';

class Object3D {
  constructor() {
    this.children = [];
    this.visible = true;
    this.name = '';
    this.position = { set: (x, y, z) => Object.assign(this.position, { x, y, z }) };
    this.rotation = {};
    this.scale = { set: (x, y, z) => Object.assign(this.scale, { x, y, z }) };
  }
  add(...objects) {
    for (const o of objects) {
      this.children.push(o);
      o.parent = this;
    }
  }
}
class Value { constructor(...args) { this.args = args; } }
const THREE = {
  Group: Object3D, Mesh: Object3D, BoxGeometry: Value, SphereGeometry: Value,
  ConeGeometry: Value, CylinderGeometry: Value, PlaneGeometry: Value,
  MeshStandardMaterial: Value, MeshBasicMaterial: Value, CanvasTexture: Value, DoubleSide: 2
};
const palette = { dark: 0x303636, hedge: 0x495a58, light: 0xb9f3a4, orange: 0xff5e1f };

test('The Ember Nook is room 045 and shares doors only with the Den', () => {
  assert.ok(ROOM_PACKS.includes(room));
  assert.equal(room.number, '045');
  assert.equal(room.spineId, 'the-ember-nook');
  assert.equal(room.home.scene, 'den');
  assert.deepEqual(room.doors.map(d => d.in), ['den']);
  assert.deepEqual(room.buttons.filter(b => b.kind === 'travel').map(b => b.destination), ['den']);
  if (!SCENES.den) assert.equal(SCENES['ember-nook'], undefined, 'hidden until the Den is built');
  else assert.ok(SCENES['ember-nook'].exits.includes('den'));
});

test('The Ember Nook opens for review and is reachable only through that review while the Den is unbuilt', () => {
  const script = `
    globalThis.location = { search: '?review=ember-nook' };
    const { SCENES, START_SCENE, createSceneManager } = await import('./src/scene-manager.js');
    const world = createSceneManager(START_SCENE);
    console.log(JSON.stringify({ start: START_SCENE, number: SCENES[START_SCENE].number, canLeave: world.canEnter(SCENES.den ? 'den' : 'threshold') }));
  `;
  const result = spawnSync(process.execPath, ['--input-type=module', '-e', script], {
    cwd: new URL('..', import.meta.url), encoding: 'utf8'
  });
  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual(JSON.parse(result.stdout), { start: 'ember-nook', number: '045', canLeave: true });
});

test('The Ember Nook has accessible stories, an intro and a text view', () => {
  assert.ok(room.introText.length > 0);
  assert.ok(room.textMode.length > 0);
  const kingdom = createKingdom();
  for (const button of room.buttons) {
    assert.ok(button.id.startsWith('ember-nook-'));
    if (button.kind !== 'story') continue;
    const first = kingdom.meet(button.id);
    assert.ok(first.choices.length >= 2, button.id);
    for (const choice of first.choices) {
      const reply = kingdom.answer(button.id, choice.id);
      assert.ok(reply.text.length > 0);
      assert.equal(reply.destination, undefined);
    }
    assert.notEqual(kingdom.meet(button.id).text, first.text);
  }
});

test('The Ember Nook stage maps every clickable object to a button and keeps the hearth out of reach', () => {
  globalThis.document = { createElement: () => ({ getContext: () => ({ fillRect() {}, strokeRect() {}, fillText() {} }) }) };
  try {
    const stage = room.makeStage(THREE, palette);
    assert.equal(stage.group.visible, false);
    const registry = { 'ember-nook': { exits: ['den'] }, den: { exits: ['ember-nook'] } };
    const den = { group: { visible: false }, hotspots: { door: [{}] }, actions: { door: { type: 'travel', destination: 'ember-nook' } }, update() {} };
    const runtime = createStageRuntime({ 'ember-nook': stage, den }, registry);
    runtime.show('ember-nook');
    assert.equal(stage.group.visible, true);

    for (const [name, action] of Object.entries(stage.actions)) {
      if (action.type === 'story') assert.ok(room.buttons.some(b => b.kind === 'story' && b.id === action.id), name);
      else {
        assert.equal(action.destination, 'den', name);
        assert.ok(room.buttons.some(b => b.kind === 'travel' && b.destination === 'den'));
      }
    }
    let meshes = 0;
    const visit = o => {
      meshes += 1;
      for (const v of [o.position, o.scale]) {
        for (const k of ['x', 'y', 'z']) if (k in v) assert.ok(Number.isFinite(v[k]), 'finite geometry');
      }
      o.children.forEach(visit);
    };
    visit(stage.group);
    assert.ok(meshes < 5000, 'scene remains light: ' + meshes);
    stage.update(1);

    const start = { x: 0, z: room.startZ };
    assert.equal(room.walk.blocked(start.x, start.z), false);
    const intoHearth = constrainWalk('ember-nook', start, 0, -20);
    assert.equal(intoHearth.z, start.z);
    const walkable = constrainWalk('ember-nook', start, 0, -1);
    assert.equal(walkable.z, start.z - 1);
  } finally {
    delete globalThis.document;
  }
});
