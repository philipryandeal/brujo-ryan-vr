import test from 'node:test';
import assert from 'node:assert/strict';
import {constrainWalk,groundAt} from '../src/walk-bounds.js';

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
  assert.ok(p.z >= -18.2, 'the Driveway door is crossed by asking, not by walking into it');

  // The Driveway door and its wall are solid.
  assert.deepEqual(constrainWalk('threshold', {x: 0, z: -18.15}, 0, -.37), {x: 0, z: -18.15});
  assert.deepEqual(constrainWalk('threshold', {x: 3.1, z: -16.5}, .37, 0), {x: 3.1, z: -16.5});
});

test('other rooms keep the shared court, and the Long Way keeps its wall', () => {
  assert.deepEqual(constrainWalk('river-house', {x: 0, z: -4}, .2, 0), {x: .2, z: -4});
  assert.deepEqual(constrainWalk('whisper-hedges', {x: 5.8, z: 11.4}, .37, .37), {x: 5.9, z: 11.5});
  assert.deepEqual(constrainWalk('long-way', {x: 0, z: -1.6}, 0, -.37), {x: 0, z: -1.6});
});

test('the Driveway has its own bounds: a long road, a wider landing, solid doors and stone', () => {
  // Walk the whole road from the Gate's door to the landing.
  let p = {x: 0, z: 10};
  for (let i = 0; i < 300; i += 1) p = constrainWalk('driveway', p, 0, -.2);
  assert.ok(p.z < -37 && p.z >= -37.6, 'the road leads all the way up to the Front Yard door, which stops the visitor');
  // The Gate's door behind the start is solid; it is crossed by asking.
  assert.deepEqual(constrainWalk('driveway', {x: 0, z: 13.5}, 0, .37), {x: 0, z: 13.5});
  // The hedges and the silver cord hold the road's edges; the Steep Hill stile is closed.
  assert.deepEqual(constrainWalk('driveway', {x: 2.6, z: 0}, .37, 0), {x: 2.6, z: 0});
  assert.deepEqual(constrainWalk('driveway', {x: -2.6, z: -12}, -.37, 0), {x: -2.6, z: -12});
  // The landing is wider, and the Resting Stone cannot be walked through.
  assert.deepEqual(constrainWalk('driveway', {x: 4, z: -31}, .2, 0), {x: 4.2, z: -31});
  assert.deepEqual(constrainWalk('driveway', {x: 4, z: -31.8}, 0, -.37), {x: 4, z: -31.8});
});

test('the Driveway climbs gently underfoot; every other room stays level', () => {
  assert.equal(groundAt('driveway', {x: 0, z: 12}), 0);
  assert.equal(groundAt('driveway', {x: 0, z: 10}), 0);
  assert.equal(groundAt('driveway', {x: 0, z: -10}), 1);
  assert.equal(groundAt('driveway', {x: 0, z: -30}), 2);
  assert.equal(groundAt('driveway', {x: 0, z: -36}), 2);
  for (let z = 10; z > -30; z -= 1) assert.ok(groundAt('driveway', {x: 0, z: z - 1}) - groundAt('driveway', {x: 0, z}) <= .0501, 'never steeper than one in twenty');
  for (const scene of ['threshold', 'whisper-hedges', 'long-way']) assert.equal(groundAt(scene, {x: 0, z: -20}), 0);
});

test('the Steep Hill has its own bounds: a narrow climb, wider shelves, solid cairn, goat, bell and stile', () => {
  // Walk the whole hill from the foot to the summit stile.
  let p = {x: 0, z: 10};
  for (let i = 0; i < 300; i += 1) p = constrainWalk('steep-hill', p, 0, -.2);
  assert.ok(p.z < -40 && p.z >= -40.6, 'the path leads all the way up to the summit stile, which stops the visitor');
  // The foot is closed behind you; the slopes hold the path, wider on the shelves.
  assert.deepEqual(constrainWalk('steep-hill', {x: 0, z: 11.5}, 0, .37), {x: 0, z: 11.5});
  assert.deepEqual(constrainWalk('steep-hill', {x: 2.6, z: 0}, .37, 0), {x: 2.6, z: 0});
  assert.deepEqual(constrainWalk('steep-hill', {x: 4, z: -9}, .2, 0).x, 4);
  // The cairn, the goat and the bell cannot be walked through.
  assert.deepEqual(constrainWalk('steep-hill', {x: 2.1, z: -8.5}, .37, 0), {x: 2.1, z: -8.5});
  assert.deepEqual(constrainWalk('steep-hill', {x: -2.1, z: -25.5}, -.37, 0), {x: -2.1, z: -25.5});
  assert.deepEqual(constrainWalk('steep-hill', {x: -2.5, z: -37}, -.37, 0), {x: -2.5, z: -37});
});

test('the Steep Hill is a real climb in three pitches with level shelves between', () => {
  const h = z => groundAt('steep-hill', {x: 0, z});
  assert.equal(h(12), 0);
  assert.equal(h(10), 0);
  assert.equal(h(-6), 3.2);
  assert.equal(h(-9), 3.2);
  assert.equal(h(-11), 3.2);
  assert.equal(h(-25), 6);
  assert.ok(Math.abs(h(-40) - 7.2) < 1e-9);
  let steepest = 0;
  for (let z = 10; z > -40; z -= .5) {
    const slope = (h(z - .5) - h(z)) / .5;
    assert.ok(slope >= 0 && slope <= .25, 'a climb, never a wall');
    steepest = Math.max(steepest, slope);
  }
  assert.ok(steepest > .15, 'much steeper than the Driveway, which is one in twenty');
});

test('the Front Yard is a flat lawn with solid birdbath, mower, hose and gates', () => {
  assert.equal(groundAt('front-yard', {x: 0, z: -10}), 0);
  // Walk the whole path from the Driveway gate to the Verandah gate.
  let p = {x: 0, z: 10};
  for (let i = 0; i < 300; i += 1) p = constrainWalk('front-yard', p, 0, -.2);
  assert.ok(p.z < -21 && p.z >= -21.6, 'the path leads up to the Verandah gate, which stops the visitor');
  // The Driveway gate behind the start is solid; it is crossed by asking.
  assert.deepEqual(constrainWalk('front-yard', {x: 0, z: 13.5}, 0, .37), {x: 0, z: 13.5});
  // The hedges hold the sides.
  assert.deepEqual(constrainWalk('front-yard', {x: 7.4, z: 0}, .37, 0), {x: 7.4, z: 0});
  // The birdbath, the mower and the hose cannot be walked through.
  assert.deepEqual(constrainWalk('front-yard', {x: -3.2, z: -1}, -.37, 0), {x: -3.2, z: -1});
  assert.deepEqual(constrainWalk('front-yard', {x: 3.4, z: -8}, .37, 0), {x: 3.4, z: -8});
  assert.deepEqual(constrainWalk('front-yard', {x: -3.8, z: -14}, -.37, 0), {x: -3.8, z: -14});
});

test('the Sundial is a small flat garden with a solid dial, bench, tortoise and hedges', () => {
  assert.equal(groundAt('sundial', {x: 0, z: -5}), 0);
  // Walk up the path toward the sundial; the pedestal stops the visitor.
  let p = {x: 0, z: 10};
  for (let i = 0; i < 300; i += 1) p = constrainWalk('sundial', p, 0, -.2);
  assert.ok(p.z < -3 && p.z >= -3.5, 'the path leads up to the sundial, which stops the visitor');
  // The hedge gate behind the start is solid; it is crossed by asking.
  assert.deepEqual(constrainWalk('sundial', {x: 0, z: 12.5}, 0, .37), {x: 0, z: 12.5});
  // The hedges hold the sides and the far end.
  assert.deepEqual(constrainWalk('sundial', {x: 5.9, z: 0}, .37, 0), {x: 5.9, z: 0});
  assert.deepEqual(constrainWalk('sundial', {x: -5.9, z: 0}, -.37, 0), {x: -5.9, z: 0});
  assert.deepEqual(constrainWalk('sundial', {x: 3, z: -12.5}, 0, -.37), {x: 3, z: -12.5});
  // The loafing bench and Quill cannot be walked through.
  assert.deepEqual(constrainWalk('sundial', {x: -2.8, z: -4.5}, -.37, 0), {x: -2.8, z: -4.5});
  assert.deepEqual(constrainWalk('sundial', {x: 3, z: -6.5}, .37, 0), {x: 3, z: -6.5});
});

test('A Place to Lay in the Sun is a flat hollow with a solid stone, hammock, cat, jug and hedges', () => {
  assert.equal(groundAt('lay-in-the-sun', {x: 0, z: -5}), 0);
  // Walk up toward the blanket; the blanket lies flat, so the visitor can walk onto it.
  let p = {x: 0, z: 10};
  for (let i = 0; i < 300; i += 1) p = constrainWalk('lay-in-the-sun', p, 0, -.2);
  assert.ok(p.z < -12, 'the blanket does not stop the visitor');
  // The hedge gate behind the start is solid; it is crossed by asking.
  assert.deepEqual(constrainWalk('lay-in-the-sun', {x: 0, z: 12.5}, 0, .37), {x: 0, z: 12.5});
  // The hedges hold the sides and the far end.
  assert.deepEqual(constrainWalk('lay-in-the-sun', {x: 5.9, z: 0}, .37, 0), {x: 5.9, z: 0});
  assert.deepEqual(constrainWalk('lay-in-the-sun', {x: -5.9, z: 0}, -.37, 0), {x: -5.9, z: 0});
  assert.deepEqual(constrainWalk('lay-in-the-sun', {x: 3, z: -12.5}, 0, -.37), {x: 3, z: -12.5});
  // The warm stone, the hammock, Marmalade and the lemonade jug cannot be walked through.
  assert.deepEqual(constrainWalk('lay-in-the-sun', {x: -2.5, z: -5.2}, -.37, 0), {x: -2.5, z: -5.2});
  assert.deepEqual(constrainWalk('lay-in-the-sun', {x: 2.9, z: -2.6}, .37, 0), {x: 2.9, z: -2.6});
  assert.deepEqual(constrainWalk('lay-in-the-sun', {x: 2.5, z: -7}, .37, 0), {x: 2.5, z: -7});
  assert.deepEqual(constrainWalk('lay-in-the-sun', {x: -3.2, z: -9.8}, -.37, 0), {x: -3.2, z: -9.8});
});

test('the Verandah is a flat porch deck with a solid swing, gates and house wall', () => {
  assert.equal(groundAt('verandah', {x: 0, z: -5}), 0);
  // Walk the whole deck from the Front Yard gate to the house door.
  let p = {x: 0, z: 10};
  for (let i = 0; i < 300; i += 1) p = constrainWalk('verandah', p, 0, -.2);
  assert.ok(p.z < -16 && p.z >= -16.4, 'the deck leads up to the house door, which stops the visitor');
  // The mat lies flat, so the visitor can stand on it.
  assert.ok(p.z < -13.4);
  // The Front Yard gate behind the start is solid; it is crossed by asking.
  assert.deepEqual(constrainWalk('verandah', {x: 0, z: 13.1}, 0, .37), {x: 0, z: 13.1});
  // The railings hold the sides.
  assert.deepEqual(constrainWalk('verandah', {x: 5.7, z: 0}, .37, 0), {x: 5.7, z: 0});
  assert.deepEqual(constrainWalk('verandah', {x: -5.7, z: 0}, -.37, 0), {x: -5.7, z: 0});
  // The porch swing cannot be walked through.
  assert.deepEqual(constrainWalk('verandah', {x: -3.2, z: -3}, -.37, 0), {x: -3.2, z: -3});
});

test('the Waiting Porch is a small covered side porch with a solid bench, coat stand, fern, lantern post, pigeon and walls', () => {
  assert.equal(groundAt('waiting-porch', {x: 0, z: -5}), 0);
  // Walk up toward the bench; the middle of the porch is open.
  let p = {x: 0, z: 10};
  for (let i = 0; i < 300; i += 1) p = constrainWalk('waiting-porch', p, 0, -.2);
  assert.ok(p.z < -12, 'the middle of the porch does not stop the visitor');
  // The doorway back to the Verandah behind the start is solid; it is crossed by asking.
  assert.deepEqual(constrainWalk('waiting-porch', {x: 0, z: 12.5}, 0, .37), {x: 0, z: 12.5});
  // The house wall, the railing and the far railing hold the sides and the far end.
  assert.deepEqual(constrainWalk('waiting-porch', {x: 4.8, z: 3}, .37, 0), {x: 4.8, z: 3});
  assert.deepEqual(constrainWalk('waiting-porch', {x: -4.9, z: 6}, -.37, 0), {x: -4.9, z: 6});
  assert.deepEqual(constrainWalk('waiting-porch', {x: 3, z: -12.8}, 0, -.37), {x: 3, z: -12.8});
  // The bench, the coat stand, the fern, the lantern post and Patience cannot be walked through.
  assert.deepEqual(constrainWalk('waiting-porch', {x: -3.2, z: -4}, -.37, 0), {x: -3.2, z: -4});
  assert.deepEqual(constrainWalk('waiting-porch', {x: -3.4, z: -8.4}, -.37, 0), {x: -3.4, z: -8.4});
  assert.deepEqual(constrainWalk('waiting-porch', {x: -3.3, z: 0.2}, -.37, 0), {x: -3.3, z: 0.2});
  assert.deepEqual(constrainWalk('waiting-porch', {x: 4.2, z: -1.5}, .37, 0), {x: 4.2, z: -1.5});
});

test('the Front Porch is a shorter covered porch with a solid scraper, boots, light and walls', () => {
  assert.equal(groundAt('front-porch', {x: 0, z: -4}), 0);
  let p = {x: 0, z: 9};
  for (let i = 0; i < 300; i += 1) p = constrainWalk('front-porch', p, 0, -.2);
  assert.ok(p.z < -10.5, 'the middle of the porch does not stop the visitor');
  assert.deepEqual(constrainWalk('front-porch', {x: 0, z: 10.7}, 0, .37), {x: 0, z: 10.7});
  assert.deepEqual(constrainWalk('front-porch', {x: 4.3, z: 2}, .37, 0), {x: 4.3, z: 2});
  assert.deepEqual(constrainWalk('front-porch', {x: -4.5, z: 4}, -.37, 0), {x: -4.5, z: 4});
  assert.deepEqual(constrainWalk('front-porch', {x: 2, z: -11.3}, 0, -.37), {x: 2, z: -11.3});
  assert.deepEqual(constrainWalk('front-porch', {x: -3.0, z: 2.2}, -.37, 0), {x: -3.0, z: 2.2});
  assert.deepEqual(constrainWalk('front-porch', {x: -2.9, z: -1.6}, -.37, 0), {x: -2.9, z: -1.6});
});
