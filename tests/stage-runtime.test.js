import test from 'node:test';
import assert from 'node:assert/strict';
import { SCENES } from '../src/scene-manager.js';
import { PACK_SCENE_IDS } from '../src/room-packs.js';
import { createStageRuntime } from '../src/scenes/stage-runtime.js';

function makeStages() {
  const goblin = { parent: null };
  const portal = { parent: null };
  const ledger = { parent: null };
  const otter = { parent: null };
  const clerk = { parent: null };
  const kore = { parent: null };
  const bridgeTender = { parent: null };
  const attendant = { parent: null };
  return {
    threshold: {
      group: { visible: true },
      hotspots: { goblin: [goblin] },
      actions: { goblin: { type: 'story', id: 'goblin' } },
      update() {}
    },
    'whisper-hedges': {
      group: { visible: false },
      hotspots: { portal: [portal] },
      actions: { portal: { type: 'travel', destination: 'threshold' } },
      update() {}
    },
    'counting-house': {
      group: { visible: false },
      hotspots: { ledger: [ledger] },
      actions: { ledger: { type: 'story', id: 'ledger' } },
      update() {}
    },
    'river-house': {
      group: { visible: false },
      hotspots: { otter: [otter] },
      actions: { otter: { type: 'story', id: 'quillon' } },
      update() {}
    },
    'unnecessary-doors': {
      group: { visible: false },
      hotspots: { clerk: [clerk] },
      actions: { clerk: { type: 'story', id: 'picklesworth' } },
      update() {}
    },
    'oracle-room': {
      group: { visible: false },
      hotspots: { kore: [kore] },
      actions: { kore: { type: 'story', id: 'kore' } },
      update() {}
    },
    'shoggoth-moat': {
      group: { visible: false },
      hotspots: { bridgeTender: [bridgeTender] },
      actions: { bridgeTender: { type: 'travel', destination: 'sluice' } },
      update() {}
    },
    'long-way': {
      group:{visible:false},hotspots:{portal:[{parent:null}]},
      actions:{portal:{type:'travel',destination:'counting-house'}},update(){}
    },
    kamidana: {
      group: { visible: false },
      hotspots: { attendant: [attendant] },
      actions: { attendant: { type: 'story', id: 'kamidana-attendant' } },
      update() {}
    },
    'questionable-keys': {
      group: { visible: false },
      hotspots: { coat: [{ parent: null }] },
      actions: { coat: { type: 'travel', destination: 'threshold' } },
      update() {}
    },
    'waiting-hall': {
      group: { visible: false },
      hotspots: { onward: [{ parent: null }] },
      actions: { onward: { type: 'travel', destination: 'unnecessary-doors' } },
      update() {}
    }
,
    'heart-tree': {
      group: { visible: false },
      hotspots: { ralph: [{ parent: null }] },
      actions: { ralph: { type: 'story', id: 'ralph' } },
      update() {}
    },
    'lost-property': {
      group: { visible: false },
      hotspots: { biscuit: [{ parent: null }] },
      actions: { biscuit: { type: 'story', id: 'biscuit' } },
      update() {}
    },
    'weather-closet': {
      group: { visible: false },
      hotspots: { mizzle: [{ parent: null }] },
      actions: { mizzle: { type: 'story', id: 'mizzle' } },
      update() {}
    },
    sluice: {
      group: { visible: false },
      hotspots: { dabble: [{ parent: null }] },
      actions: { dabble: { type: 'story', id: 'dabble' } },
      update() {}
    },
    'topiary-parlour': {
      group: { visible: false },
      hotspots: { snip: [{ parent: null }] },
      actions: { snip: { type: 'story', id: 'snip' } },
      update() {}
    },
    'hushing-stair': {
      group: { visible: false },
      hotspots: { sotto: [{ parent: null }] },
      actions: { sotto: { type: 'story', id: 'sotto' } },
      update() {}
    },
    driveway: {
      group: { visible: false },
      hotspots: { stone: [{ parent: null }] },
      actions: { stone: { type: 'story', id: 'resting-stone' } },
      update() {}
    },
    'steep-hill': {
      group: { visible: false },
      hotspots: { bell: [{ parent: null }] },
      actions: { bell: { type: 'story', id: 'hill-bell' } },
      update() {}
    },
    'front-yard': {
      group: { visible: false },
      hotspots: { birdbath: [{ parent: null }] },
      actions: { birdbath: { type: 'story', id: 'yard-birdbath' } },
      update() {}
    },
    sundial: {
      group: { visible: false },
      hotspots: { dial: [{ parent: null }] },
      actions: { dial: { type: 'story', id: 'sundial-dial' } },
      update() {}
    },
    'lay-in-the-sun': {
      group: { visible: false },
      hotspots: { blanket: [{ parent: null }] },
      actions: { blanket: { type: 'story', id: 'lay-blanket' } },
      update() {}
    },
    verandah: {
      group: { visible: false },
      hotspots: { swing: [{ parent: null }] },
      actions: { swing: { type: 'story', id: 'verandah-swing' } },
      update() {}
    },
    'waiting-porch': {
      group: { visible: false },
      hotspots: { bench: [{ parent: null }] },
      actions: { bench: { type: 'story', id: 'waiting-bench' } },
      update() {}
    },
    'front-porch': {
      group: { visible: false },
      hotspots: { light: [{ parent: null }] },
      actions: { light: { type: 'story', id: 'front-porch-light' } },
      update() {}
    },
    'rocking-chair': {
      group: { visible: false },
      hotspots: { chair: [{ parent: null }] },
      actions: { chair: { type: 'story', id: 'rocking-chair-seat' } },
      update() {}
    }
  };
}

// Room packs bring their own stages at runtime; give each one a stand-in here.
function withPackStages(stages) {
  for (const id of PACK_SCENE_IDS) if (SCENES[id] && !stages[id]) stages[id] = { group: { visible: false }, hotspots: { resident: [{ parent: null }] }, actions: { resident: { type: 'notices' } }, update() {} };
  return stages;
}

test('the test stages cover every registered scene', () => {
  assert.deepEqual(Object.keys(makeStages()).sort(), Object.keys(SCENES).filter(id => !PACK_SCENE_IDS.has(id)).sort());
});

test('a stage brings only its own geometry forward and resolves nested clicks', () => {
  const stages = makeStages();
  const runtime = createStageRuntime(withPackStages(stages), SCENES);
  const goblinChild = { parent: stages.threshold.hotspots.goblin[0] };
  assert.deepEqual(runtime.actionFor('threshold', goblinChild), { type: 'story', id: 'goblin' });
  assert.equal(runtime.actionFor('threshold', { parent: null }), null);
  runtime.show('whisper-hedges');
  assert.equal(stages.threshold.group.visible, false);
  assert.equal(stages['whisper-hedges'].group.visible, true);
  assert.deepEqual(runtime.roots('whisper-hedges'), stages['whisper-hedges'].hotspots.portal);
});

test('an unregistered scene or imaginary doorway is rejected before the world starts', () => {
  const missingScene = makeStages();
  delete missingScene['whisper-hedges'];
  assert.throws(() => createStageRuntime(withPackStages(missingScene), SCENES), /exactly one stage/);

  const fantasyExit = makeStages();
  fantasyExit['whisper-hedges'].actions.portal.destination = 'not-a-real-place';
  assert.throws(() => createStageRuntime(withPackStages(fantasyExit), SCENES), /Unregistered passage/);

  const missingAction = makeStages();
  missingAction.threshold.actions = {};
  assert.throws(() => createStageRuntime(withPackStages(missingAction), SCENES), /unmatched stage hotspots/);
});
