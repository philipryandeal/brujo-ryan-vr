// Room 156 — The Living Mycelium (Knotwick). A waiting room pack: hidden until the Mechanical Room is built.
import test from 'node:test';
import assert from 'node:assert/strict';
import { ROOM_PACKS, WAITING_PACKS, CONNECTED_PACKS } from '../src/room-packs.js';
import { SCENES, validateSceneRegistry } from '../src/scene-manager.js';
import { createKingdom } from '../src/kingdom.js';
import { room } from '../src/rooms/living-mycelium.js';

class Object3D {
  constructor(){this.children=[];this.visible=true;this.position={x:0,y:0,z:0,set(x,y,z){Object.assign(this,{x,y,z});}};this.rotation={x:0,y:0,z:0};this.scale={x:1,y:1,z:1,set(x,y,z){Object.assign(this,{x,y,z});}};this.quaternion={setFromUnitVectors(){}};}
  add(o){if(o.parent)o.parent.children=o.parent.children.filter(child=>child!==o);this.children.push(o);o.parent=this;}
}
class Mesh extends Object3D {constructor(geometry,material){super();this.geometry=geometry;this.material=material;}}
class Value {constructor(...args){this.args=args;}}
const THREE={Group:Object3D,Mesh,Vector3:Value,BoxGeometry:Value,SphereGeometry:Value,ConeGeometry:Value,CylinderGeometry:Value,
  TorusGeometry:Value,CircleGeometry:Value,PlaneGeometry:Value,MeshStandardMaterial:class{constructor(o){Object.assign(this,o);}},MeshBasicMaterial:Value,CanvasTexture:Value,DoubleSide:2};

test('the Living Mycelium is room 156 and waits for the Mechanical Room', () => {
  assert.equal(room.number, '156');
  assert.equal(room.home.scene, 'mechanical-room');
  assert.ok(ROOM_PACKS.includes(room));
  assert.ok(WAITING_PACKS.includes(room), 'hidden until the Mechanical Room is built');
  assert.ok(!CONNECTED_PACKS.includes(room));
  assert.equal(SCENES['living-mycelium'], undefined, 'not in the walked world yet');
  assert.equal(validateSceneRegistry(), true);
});

test('every seed has a button and a story, and the only way home leads to the Mechanical Room', () => {
  const storyIds = room.buttons.filter(b => b.kind === 'story').map(b => b.id);
  for (const seed of ['bench', 'ankle-hitch', 'slack-peg', 'long-splice', 'lantern-stand', 'moss-drip-line', 'drip-line-tally']) {
    assert.ok(storyIds.includes('living-mycelium-' + seed), seed);
  }
  for (const b of room.buttons) assert.ok(b.id.startsWith('living-mycelium-'));
  assert.deepEqual(room.buttons.filter(b => b.kind === 'travel').map(b => b.destination), ['mechanical-room']);
  assert.ok(room.introText && room.textMode);
  const kingdom = createKingdom();
  for (const id of storyIds) {
    const entry = kingdom.meet(id);
    assert.ok(entry.text.length > 20);
    for (const choice of entry.choices) assert.equal(kingdom.answer(id, choice.id).destination, undefined);
  }
  assert.match(kingdom.meet('living-mycelium-ankle-hitch').text + room.stories['living-mycelium-ankle-hitch'].questions[1].reply, /turn it over/i);
});

test('the stage builds, registers its hotspots as children of the stage, and animates safely', () => {
  globalThis.document = { createElement: () => ({ getContext: () => ({ fillRect() {}, strokeRect() {}, fillText() {}, measureText: () => ({ width: 100 }) }) }) };
  const stage = room.makeStage(THREE, { stone: 1, hedge: 2, road: 3, dark: 4, orange: 5, light: 6, deep: 7 });
  assert.equal(stage.group.visible, false);
  assert.deepEqual(Object.keys(stage.hotspots).sort(), Object.keys(stage.actions).sort());
  for (const b of room.buttons) assert.ok(stage.hotspots[b.id], b.id + ' is clickable in the scene');
  for (const roots of Object.values(stage.hotspots)) for (const r of roots) assert.equal(r.parent, stage.group);
  for (const t of [0, 1.7, 42]) assert.doesNotThrow(() => stage.update(t));
  assert.deepEqual(Object.values(stage.actions).filter(a => a.type === 'travel').map(a => a.destination), ['mechanical-room']);
});

test('walk bounds keep visitors inside the cellar and out of the bench', () => {
  const blocked = room.walk.blocked;
  assert.equal(blocked(0, 6), false);
  assert.equal(blocked(0, 8), false);
  assert.equal(blocked(7, 0), true);
  assert.equal(blocked(-2.6, -3.2), true);
  assert.equal(blocked(0, -9), true);
});
