import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {HOUSE_SPINE,spineRoom,nextAlongSpine,previousAlongSpine,branchesOf} from '../src/house-spine.js';

test('the house spine is a backstage list of 78 categories, not a visitor map', () => {
  const source = readFileSync(new URL('../src/house-spine.js', import.meta.url), 'utf8');
  assert.match(source, /NOT a visitor-facing map/);
  assert.equal(HOUSE_SPINE.length, 78);
  assert.equal(HOUSE_SPINE[0].id, 'the-gate');
  assert.equal(HOUSE_SPINE[0].name, 'THE GATE');
  assert.equal(HOUSE_SPINE[1].id, 'the-driveway');
  assert.equal(HOUSE_SPINE[HOUSE_SPINE.length - 1].id, 'the-flower-meadow');
  assert.equal(HOUSE_SPINE.reduce((sum, room) => sum + room.branches.length, 0), 205);
  assert.deepEqual(HOUSE_SPINE.filter(room => room.built).map(room => room.id), ['the-gate', 'the-driveway', 'the-front-yard', 'the-verandah', 'the-front-porch', 'the-terrace']);
  assert.equal(HOUSE_SPINE[0].scene, 'threshold');
});

test('the Gate knows the Driveway comes next, and the Steep Hill branches off it', () => {
  assert.equal(previousAlongSpine('the-gate'), null);
  assert.equal(nextAlongSpine('the-gate').id, 'the-driveway');
  assert.equal(nextAlongSpine('the-driveway').id, 'the-front-yard');
  assert.equal(previousAlongSpine('the-driveway').id, 'the-gate');
  assert.equal(nextAlongSpine('the-dumpster').id, 'the-forest');
  assert.equal(nextAlongSpine('the-forest').id, 'the-flower-meadow');
  assert.equal(nextAlongSpine('the-flower-meadow'), null);
  assert.deepEqual(branchesOf('the-gate').map(branch => branch.id), ['labyrinth-rules']);
  assert.deepEqual(branchesOf('the-driveway').map(branch => branch.id), ['the-mailbox', 'the-steep-hill']);
  assert.deepEqual(branchesOf('the-dumpster').map(branch => branch.id), ['the-recycle-bin', 'the-dumpster-fire']);
  assert.equal(spineRoom('the-home-apothecary'), null);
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
  assert.equal(HOUSE_SPINE[5].built, true);
  assert.equal(HOUSE_SPINE[5].scene, 'terrace');
  assert.deepEqual(branchesOf('the-front-yard').map(branch => branch.built), [true, true]);
  assert.equal(branchesOf('the-driveway')[1].built, true);
  assert.equal(branchesOf('the-driveway')[1].scene, 'steep-hill');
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

test('the spine and ROOMS.md list the same places in the same order, with unique reserved numbers', () => {
  const rows = readFileSync(new URL('../ROOMS.md', import.meta.url), 'utf8').split('\n')
    .filter(line => /^\| \d+ \|/.test(line))
    .map(line => line.split('|').slice(1, -1).map(cell => cell.trim()));
  const entries = HOUSE_SPINE.flatMap(room => [
    {entry: room, kind: 'spine', parent: ''},
    ...room.branches.map(entry => ({entry, kind: 'branch', parent: room.name}))
  ]);
  assert.deepEqual(rows.map(row => row.slice(1, 4)), entries.map(({entry, kind, parent}) => [entry.name, kind, parent]));
  assert.equal(rows.length, 283);
  assert.equal(new Set(rows.map(row => row[0])).size, rows.length, 'room numbers are unique');
  assert.equal(new Set(entries.map(({entry}) => entry.id)).size, entries.length, 'spine ids are unique');
  rows.forEach((row, i) => {
    assert.match(row[0], /^\d{3}$/);
    assert.ok(Number(row[0]) === 1 || Number(row[0]) >= 18, row[1] + ' does not reuse an older side scene number');
    assert.equal(row[4] === 'built', entries[i].entry.built, row[1] + ' built state');
    if (entries[i].entry.status) assert.equal(row[4], entries[i].entry.status, row[1] + ' status');
  });
  const assigned = [
    ['029', 'THE TERRACE', 'Nettle'], ['057', 'the-unfinished-gallery', 'Wayfare'],
    ['035', 'the-mirror', 'Torii'], ['141', 'the-rootward-keyhouse', 'Charm'],
    ['101', 'the-two-hand-scriptorium', 'Buttons'], ['156', 'the-living-mycelium', 'Knotwick'],
    ['045', 'the-ember-nook', 'Kindle'], ['177', 'the-night-mending-stoop', 'Thimble'],
    ['028', 'the-mailbox', 'Jonathan'], ['041', 'the-couch', 'Latch'],
    ['037', 'the-grandfather-clock', 'Burr']
  ];
  for (const [number, name, builder] of assigned) {
    const row = rows.find(item => item[1] === name);
    assert.ok(row, name);
    assert.deepEqual([row[0], row[1], row[5]], [number, name, builder]);
  }
  assert.equal(branchesOf('the-forest').length, 28);
  assert.equal(branchesOf('the-flower-meadow').length, 28);
  assert.ok(branchesOf('the-flower-meadow').some(branch => branch.id === 'mountain-laurel'));
});

test('non-scene and private channels are never built, and the Orange Thread waits for Ryan', async () => {
  const branches = HOUSE_SPINE.flatMap(room => room.branches);
  const excluded = branches.filter(branch => branch.isScene === false);
  assert.deepEqual(excluded.map(branch => branch.id), ['labyrinth-rules', 'the-cache-ledger', 'mod-log']);
  for (const branch of excluded) {
    assert.equal(branch.built, false);
    assert.equal(branch.scene, null);
  }
  const ledger = branches.find(branch => branch.id === 'the-cache-ledger');
  assert.equal(ledger.private, true);
  assert.equal(ledger.status, 'private, not a scene');
  assert.equal(branches.find(branch => branch.id === 'the-orange-thread').status, 'ask Ryan first');

  const {ROOM_PACKS} = await import('../src/room-packs.js');
  const blockedIds = excluded.flatMap(branch => [branch.id, branch.id.replace(/^the-/, '')]);
  const blockedNumbers = ['027', '048', '130'];
  for (const pack of ROOM_PACKS) {
    assert.ok(!blockedIds.includes(pack.spineId) && !blockedIds.includes(pack.id) && !blockedNumbers.includes(pack.number),
      pack.id + ' is not a scene and must not be built');
  }
});
