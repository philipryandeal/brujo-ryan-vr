// Lighter rooms: the bookkeeping that decides which pieces may be joined.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { movingSet, mergeKey } from '../src/merge-static.js';

test('a piece counts as moving when it, or anything it hangs from, moves', () => {
  const room = { name: 'room' }, rocker = { name: 'rocker', parent: room }, cushion = { name: 'cushion', parent: rocker };
  const table = { name: 'table', parent: room }, cup = { name: 'cup', parent: table };
  const moving = movingSet([room, rocker, cushion, table, cup], new Set([rocker]), o => (o === room ? null : o.parent));
  assert.deepEqual([...moving].map(o => o.name).sort(), ['cushion', 'rocker']);
});

test('only pieces with the same material, shape data and owner share a joined piece', () => {
  const attrs = { position: { itemSize: 3, array: new Float32Array(3) }, normal: { itemSize: 3, array: new Float32Array(3) }, uv: { itemSize: 2, array: new Float32Array(2) } };
  const same = mergeKey('stone', attrs, true, 'room');
  assert.equal(mergeKey('stone', { uv: attrs.uv, normal: attrs.normal, position: attrs.position }, true, 'room'), same);
  assert.notEqual(mergeKey('hedge', attrs, true, 'room'), same);
  assert.notEqual(mergeKey('stone', attrs, false, 'room'), same);
  assert.notEqual(mergeKey('stone', attrs, true, 'goblin'), same, 'a resident keeps its own pieces');
  assert.notEqual(mergeKey('stone', { position: attrs.position, normal: attrs.normal }, true, 'room'), same);
});

test('every room is joined once, and the Gate sprites that move from the render loop stay apart', () => {
  const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
  assert.match(main, /import \{mergeGeometries\} from 'three\/addons\/utils\/BufferGeometryUtils\.js'/);
  assert.match(main, /for\(const stage of Object\.values\(stageSet\)\)\{try\{mergeStaticStage\(THREE,mergeGeometries,stage\)\}/);
  assert.match(main, /s\.userData\.keep=true;sprites\.push/);
  // Joining happens after room packs have hung their doors, before the stage runtime checks the world.
  assert.ok(main.indexOf('mergeStaticStage(THREE') > main.indexOf('for(const door of PACK_DOORS)'));
  assert.ok(main.indexOf('mergeStaticStage(THREE') < main.indexOf('const stages=createStageRuntime('));
  const merge = readFileSync(new URL('../src/merge-static.js', import.meta.url), 'utf8');
  for (const rule of ['roots.has(o)', 'moving.has(o)', 'o.userData?.keep', 'o.material.transparent', 'determinant() <= 0']) {
    assert.ok(merge.includes(rule), `joining still respects ${rule}`);
  }
});
