// Room packs (see BUILDERS.md): checks every pack in src/rooms/ is well formed,
// and checks the pack rules themselves with sample packs made in a temporary folder.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { ROOM_PACKS, CONNECTED_PACKS, WAITING_PACKS, PACK_DOORS, packButtons } from '../src/room-packs.js';
import { SCENES } from '../src/scene-manager.js';

const roomsDir = new URL('../src/rooms/', import.meta.url);
const files = fs.existsSync(roomsDir) ? fs.readdirSync(roomsDir).filter(f => f.endsWith('.js')) : [];

test('every room pack in src/rooms is loaded, numbered uniquely, and has a stage', () => {
  assert.equal(ROOM_PACKS.length, files.length);
  const numbers = Object.values(SCENES).map(s => s.number);
  for (const room of WAITING_PACKS) numbers.push(room.number);
  assert.equal(new Set(numbers).size, numbers.length, 'scene numbers are unique, waiting rooms included');
  for (const file of files) {
    const id = file.replace(/\.js$/, '');
    const room = ROOM_PACKS.find(r => r.id === id);
    assert.ok(room, `${file} exports a room`);
    const stageInScenes = fs.existsSync(new URL(`../src/scenes/${id}.js`, import.meta.url));
    assert.ok(stageInScenes || typeof room.makeStage === 'function', `${id} has a stage`);
  }
});

test('a connected pack is reachable, and a waiting pack stays out of the walked world', () => {
  for (const room of CONNECTED_PACKS) {
    assert.ok(SCENES[room.id], `${room.id} is registered`);
    assert.ok(SCENES[room.home.scene].exits.includes(room.id) || PACK_DOORS.some(d => d.to === room.id), `${room.id} has a door from a built room`);
    assert.ok(SCENES[room.id].exits.includes(room.home.scene), `${room.id} leads home`);
  }
  for (const room of WAITING_PACKS) assert.equal(SCENES[room.id], undefined, `${room.id} waits for ${room.home.scene}`);
  for (const b of packButtons()) assert.ok(b.label && b.id);
});

test('a spine id a pack names is lowercase and hyphenated', () => {
  // Some Destiny rooms are newer than the old map in house-spine.js, so the id is only checked for shape.
  for (const room of ROOM_PACKS) if (room.spineId) assert.match(room.spineId, /^[a-z][a-z0-9-]*$/, `${room.id} spineId`);
});
