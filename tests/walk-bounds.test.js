import test from 'node:test';
import assert from 'node:assert/strict';
import {constrainWalk} from '../src/walk-bounds.js';

test('the Gate has its own bounds: open through the Orange Gate, solid at doors and edges', () => {
  // The approach court still has a near end and hedge sides.
  assert.deepEqual(constrainWalk('threshold', {x: 0, z: 11.4}, 0, .37), {x: 0, z: 11.4});
  assert.deepEqual(constrainWalk('threshold', {x: 5.8, z: 10}, .37, 0), {x: 5.8, z: 10});
  assert.deepEqual(constrainWalk('threshold', {x: -5.8, z: 10}, -.37, 0), {x: -5.8, z: 10});

  // Nettle's lodge and Biscuit's hatch cannot be walked through.
  assert.deepEqual(constrainWalk('threshold', {x: -5.4, z: -7.8}, 0, -.37), {x: -5.4, z: -7.8});
  assert.deepEqual(constrainWalk('threshold', {x: 5.4, z: -7.8}, 0, -.37), {x: 5.4, z: -7.8});

  // The Orange Gate posts are solid; the open leaves can be walked through.
  assert.deepEqual(constrainWalk('threshold', {x: 4, z: -12.6}, 0, -.37), {x: 4, z: -12.6});
  assert.deepEqual(constrainWalk('threshold', {x: -4, z: -12.6}, 0, -.37), {x: -4, z: -12.6});
  let p = {x: 0, z: -11};
  for (let i = 0; i < 40; i += 1) p = constrainWalk('threshold', p, 0, -.2);
  assert.ok(p.z < -14, 'the open gate should let a visitor onto the far landing');
  assert.ok(p.z >= -18.2, 'the closed Driveway door should stop the visitor');

  // The closed Driveway door and its wall are solid.
  assert.deepEqual(constrainWalk('threshold', {x: 0, z: -18.15}, 0, -.37), {x: 0, z: -18.15});
  assert.deepEqual(constrainWalk('threshold', {x: 3.1, z: -16.5}, .37, 0), {x: 3.1, z: -16.5});
});

test('other rooms keep the shared court, and the Long Way keeps its wall', () => {
  assert.deepEqual(constrainWalk('river-house', {x: 0, z: -4}, .2, 0), {x: .2, z: -4});
  assert.deepEqual(constrainWalk('whisper-hedges', {x: 5.8, z: 11.4}, .37, .37), {x: 5.9, z: 11.5});
  assert.deepEqual(constrainWalk('long-way', {x: 0, z: -1.6}, 0, -.37), {x: 0, z: -1.6});
});
