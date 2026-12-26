import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {HOUSE_SPINE,spineRoom,nextAlongSpine,previousAlongSpine,branchesOf} from '../src/house-spine.js';

test('the house spine is a backstage list of 77 categories, not a visitor map', () => {
  const source = readFileSync(new URL('../src/house-spine.js', import.meta.url), 'utf8');
  assert.match(source, /NOT a visitor-facing map/);
  assert.equal(HOUSE_SPINE.length, 77);
  assert.equal(HOUSE_SPINE[0].id, 'the-gate');
  assert.equal(HOUSE_SPINE[0].name, 'THE GATE');
  assert.equal(HOUSE_SPINE[1].id, 'the-driveway');
  assert.equal(HOUSE_SPINE[HOUSE_SPINE.length - 1].id, 'the-dumpster');
  assert.equal(HOUSE_SPINE.reduce((sum, room) => sum + room.branches.length, 0), 134);
  assert.deepEqual(HOUSE_SPINE.filter(room => room.built).map(room => room.id), ['the-gate', 'the-driveway', 'the-front-yard', 'the-verandah', 'the-front-porch']);
  assert.equal(HOUSE_SPINE[0].scene, 'threshold');
});

test('the Gate knows the Driveway comes next, and the Steep Hill branches off it', () => {
  assert.equal(previousAlongSpine('the-gate'), null);
  assert.equal(nextAlongSpine('the-gate').id, 'the-driveway');
  assert.equal(nextAlongSpine('the-driveway').id, 'the-front-yard');
  assert.equal(previousAlongSpine('the-driveway').id, 'the-gate');
  assert.equal(nextAlongSpine('the-dumpster'), null);
  assert.deepEqual(branchesOf('the-gate').map(branch => branch.id), ['rules', 'si-start-here']);
  assert.deepEqual(branchesOf('the-driveway').map(branch => branch.id), ['the-steep-hill']);
  assert.deepEqual(branchesOf('the-dumpster').map(branch => branch.id), ['the-recycle-bin', 'the-dumpster-fire']);
  assert.deepEqual(branchesOf('the-home-apothecary'), []);
  assert.equal(spineRoom('no-such-room'), null);
  assert.equal(HOUSE_SPINE[1].built, true);
  assert.equal(HOUSE_SPINE[1].scene, 'driveway');
  assert.equal(HOUSE_SPINE[2].built, true);
  assert.equal(HOUSE_SPINE[2].scene, 'front-yard');
  assert.equal(HOUSE_SPINE[3].built, true);
  assert.equal(HOUSE_SPINE[3].scene, 'verandah');
  assert.equal(HOUSE_SPINE[4].built, true);
  assert.equal(HOUSE_SPINE[4].scene, 'front-porch');
  assert.equal(HOUSE_SPINE[5].built, false);
  assert.deepEqual(branchesOf('the-front-yard').map(branch => branch.built), [true, true]);
  assert.equal(branchesOf('the-driveway')[0].built, true);
  assert.equal(branchesOf('the-driveway')[0].scene, 'steep-hill');
});

test('every built spine room names a registered scene, and the spine walks Gate to Driveway and back', async () => {
  const {SCENES} = await import('../src/scene-manager.js');
  for (const room of HOUSE_SPINE.filter(item => item.built)) assert.ok(SCENES[room.scene], `${room.id} names ${room.scene}`);
  for (const room of HOUSE_SPINE.filter(item => !item.built)) assert.equal(room.scene, null);
  const gate = spineRoom('the-gate').scene;
  const driveway = spineRoom('the-driveway').scene;
  assert.ok(SCENES[gate].exits.includes(driveway));
  assert.ok(SCENES[driveway].exits.includes(gate));
});
