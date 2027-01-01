// Headset pointing, talking and teleporting: the plain math behind it.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  rotateY, headInWorld, rigForArrival, rigForTurn, teleportTarget, layoutPanel, hitPanel,
  SNAP_TURN, TELEPORT_RANGE, PANEL_PX, PANEL_MAX_PX, nextFade, layoutArrival, FADE_SECONDS, pickFrameRate
} from '../src/xr-input.js';
import { constrainWalk } from '../src/walk-bounds.js';

const near = (a, b, eps = 1e-9) => assert.ok(Math.abs(a - b) < eps, `${a} is not ${b}`);

test('arriving in a room stands the head on the starting spot, facing into the room', () => {
  for (const localYaw of [0, 0.7, -2.1, Math.PI]) {
    const localHead = { x: 0.4, z: -0.9 };
    const rig = rigForArrival({ x: 0, z: 10 }, localHead, localYaw);
    const head = headInWorld(rig, localHead);
    near(head.x, 0); near(head.z, 10);
    near(rig.yaw + localYaw, 0); // the visitor now looks toward -z, into the room
  }
});

test('a snap turn spins the world around the head without moving it', () => {
  const localHead = { x: -0.3, z: 0.6 };
  const rig = { x: 2, z: -4, yaw: 0.5 };
  const before = headInWorld(rig, localHead);
  const turned = rigForTurn(rig, localHead, SNAP_TURN);
  const after = headInWorld(turned, localHead);
  near(after.x, before.x); near(after.z, before.z);
  near(turned.yaw, 0.5 + Math.PI / 6);
  near(Math.hypot(rotateY({ x: 1, z: 0 }, 1.2).x, rotateY({ x: 1, z: 0 }, 1.2).z), 1);
});

test('a teleport follows the walk bounds: no jumping through the Gate posts or out of a room', () => {
  // Straight up the Gate path lands where you point.
  const land = teleportTarget('threshold', { x: 0, z: 8 }, { x: 0, z: 3 }, constrainWalk);
  near(land.x, 0, 1e-6); near(land.z, 3, 1e-6);
  // Pointing beyond the stone post beside the Orange Gate stops you short of it.
  const post = teleportTarget('threshold', { x: 4, z: -11 }, { x: 4, z: -15 }, constrainWalk);
  assert.ok(post.z >= -12.7 - 1e-9, `landed inside the post at z=${post.z}`);
  // One jump reaches no further than the teleport range.
  const far = teleportTarget('threshold', { x: 0, z: 10 }, { x: 0, z: -40 }, constrainWalk);
  assert.ok(10 - far.z <= TELEPORT_RANGE + 1e-6);
  // Pointing at your own feet is not a teleport.
  assert.equal(teleportTarget('threshold', { x: 0, z: 8 }, { x: 0.1, z: 8.1 }, constrainWalk), null);
  // Rooms with no special solids still keep you inside their court.
  const court = teleportTarget('counting-house', { x: 0, z: 0 }, { x: 30, z: 0 }, constrainWalk);
  assert.ok(court.x <= 5.9 + 1e-9);
});

test('the conversation panel fits every reply, and each reply can be pointed at', () => {
  const measure = text => text.length * 19; // a rough stand-in for a 38px sans-serif
  const state = {
    speaker: 'Nettle',
    speech: 'Papers, please. Not yours, mine. I lost them in 1974 and I would like them back before the Gate notices. '.repeat(3),
    choices: ['May I pass?', 'Who keeps the Gate?', 'Ask another question', 'Step back for now']
  };
  const layout = layoutPanel(state, measure);
  assert.ok(layout.height <= PANEL_MAX_PX);
  assert.ok(layout.size >= 24, 'text never shrinks below the smallest readable size');
  assert.equal(layout.buttons.filter(b => b.kind === 'choice').length, 4);
  for (const b of layout.buttons) {
    assert.ok(b.h >= 76, 'every reply is a big enough target for a ray');
    const u = (b.x + b.w / 2) / layout.width;
    const v = 1 - (b.y + b.h / 2) / layout.height;
    const hit = hitPanel(layout, u, v);
    assert.equal(hit.kind, b.kind); assert.equal(hit.index, b.index);
    assert.ok(b.x >= 0 && b.x + b.w <= PANEL_PX);
  }
  assert.equal(hitPanel(layout, 0.01, 0.99), null); // the panel's border is not a button
  // A very long story still fits: the text gets smaller, then stops shrinking.
  const long = layoutPanel({ ...state, speech: state.speech.repeat(4) }, measure);
  assert.ok(long.size < layout.size);
});

test('the headset asks for hand tracking, moves a rig, and keeps the desktop camera as it was', () => {
  const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
  assert.match(main, /VRButton\.createButton\(renderer,\{optionalFeatures:\['hand-tracking'\]\}\)/);
  assert.match(main, /const rig=new THREE\.Group\(\);rig\.add\(camera\);scene\.add\(rig\)/);
  assert.match(main, /xr\.update\(here,dt\)/);
  assert.match(main, /xr\.reset\(\)/);
  // A room change in the headset must not overwrite the tracked head pose the arrival is worked out from.
  assert.match(main, /xr\.arrive\(id,\{x:0,z:sz\}\);\s*\/\/[^\n]*\n\s*if\(!renderer\.xr\.isPresenting\)\{camera\.position\.set/);
});

test('the headset fade follows the veil at its own half-second pace, or at once for reduced motion', () => {
  let level = 0;
  for (let t = 0; t < FADE_SECONDS; t += 0.1) level = nextFade(level, true, 0.1);
  near(level, 1, 1e-9);
  near(nextFade(0.5, false, 0.1), 0.3, 1e-9);
  assert.equal(nextFade(0, true, 0.016, true), 1);
  assert.equal(nextFade(1, false, 0.016, true), 0);
  const words = layoutArrival('The road rises gently under you. Somewhere ahead, a mailbox is pretending not to wait.', t => t.length * 18);
  assert.ok(words.lines.length >= 2 && words.height <= 512);
  const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
  assert.match(main, /veil:document\.getElementById\('scene-veil'\)/);
  assert.match(main, /xr\.update\(here,dt\)/);
});

test('the headset asks for 90 frames a second where it can, and never more', () => {
  assert.equal(pickFrameRate(new Float32Array([72, 80, 90, 120])), 90);
  assert.equal(pickFrameRate([60, 72]), 72);
  assert.equal(pickFrameRate([120]), null);
  assert.equal(pickFrameRate(undefined), null);
  const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
  assert.match(main, /session\.updateTargetFrameRate\(rate\)\.catch\(\(\)=>\{\}\)/);
});
