import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
function fakeElement() {
  const classes = new Set();
  return {
    hidden: false, textContent: '', style: {}, handlers: new Map(), classes,
    addEventListener(event, fn) { this.handlers.set(event, fn); },
    classList: {
      add: c => classes.add(c),
      remove: c => classes.delete(c),
      contains: c => classes.has(c)
    },
    getBoundingClientRect() { return { left: 0, right: 0, top: 0, bottom: 0 }; }
  };
}
const html = read('index.html');
const elements = new Map([...html.matchAll(/\sid="([^"]+)"/g)].map(m => [m[1], fakeElement()]));
const subtitle = fakeElement();
globalThis.document = {
  body: { dataset: {} },
  getElementById: id => elements.get(id),
  querySelector: selector => selector === '.subtitle' ? subtitle : null
};
let reducedMotion = true;
globalThis.window = { matchMedia: () => ({ matches: reducedMotion }) };

const navigation = await import('../src/navigation.js');
const { SCENES } = await import('../src/scene-manager.js');
const veil = elements.get('scene-veil');
const seen = [];
navigation.onSceneEnter(id => seen.push(id));
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
async function until(check) {
  const deadline = Date.now() + 3000;
  while (!check()) {
    if (Date.now() > deadline) throw new Error('Timed out waiting for the journey');
    await sleep(5);
  }
}

// Advance only the clock used to recognise double presses; timers stay real.
const realNow = Date.now;
let offset = 0;
Date.now = () => realNow.call(Date) + offset;
const later = () => { offset += navigation.DOUBLE_PRESS_MS + 1; };

function route(from, to) {
  const queue = [[from]];
  const visited = new Set([from]);
  while (queue.length) {
    const path = queue.shift();
    const here = path[path.length - 1];
    if (here === to) return path.slice(1);
    for (const next of SCENES[here].exits) {
      if (!visited.has(next)) { visited.add(next); queue.push([...path, next]); }
    }
  }
  throw new Error('No route from ' + from + ' to ' + to);
}
const go = (to, readMs = 0) => navigation.goToScene(to, { readMs });
async function reset(to) {
  reducedMotion = true;
  for (const step of route(navigation.currentScene(), to)) assert.equal(await go(step), true);
}

test.after(() => { Date.now = realNow; });

test('a double press travels only once, before and just after arrival', async () => {
  reducedMotion = true;
  const first = go('driveway', 1000);
  assert.equal(await go('driveway', 1000), false);
  await until(() => navigation.currentScene() === 'driveway');
  assert.equal(await go('threshold', 1000), false, 'immediate return is a double press');
  assert.equal(await go('front-yard', 1000), false, 'immediate onward travel is a double press');
  assert.equal(await first, true);
  assert.equal(navigation.currentScene(), 'driveway');
  assert.deepEqual(seen, ['driveway']);
  assert.equal(veil.hidden, true);
});

test('the first press travels while the arrival words are still showing', async () => {
  await reset('front-yard');
  const first = go('verandah', 2000);
  await until(() => navigation.currentScene() === 'verandah');
  later();

  // An unavailable passage does not disturb the arrival already on screen.
  const words = elements.get('scene-veil-text').textContent;
  assert.equal(await go('threshold'), false);
  assert.equal(veil.hidden, false);
  assert.equal(elements.get('scene-veil-text').textContent, words);

  elements.get('front-porch-door').handlers.get('click')();
  await until(() => navigation.currentScene() === 'front-porch');
  assert.equal(await first, true);
  // The previous journey must not hide the new journey's arrival.
  await sleep(20);
  assert.equal(veil.hidden, false);
  assert.equal(navigation.currentScene(), 'front-porch');
  later();
  assert.equal(await go('verandah'), true);
});

test('the first press travels while the arrival words are fading, and the old fade cannot hide the new one', async () => {
  await reset('front-yard');
  reducedMotion = false;
  const first = go('verandah', 20);
  await until(() => navigation.currentScene() === 'verandah');
  const duplicate = navigation.goToScene('front-porch');
  assert.equal(await duplicate, false);
  await until(() => !veil.classList.contains('visible'));
  assert.equal(veil.hidden, false, 'the arrival is still fading');
  later();

  elements.get('front-porch-door').handlers.get('click')();
  // A second press in the same moment cannot take the visitor onwards or back.
  elements.get('rocking-chair-door').handlers.get('click')();
  assert.equal(await go('front-yard'), false);
  assert.equal(await first, true);
  await until(() => navigation.currentScene() === 'front-porch');
  await sleep(550);
  assert.equal(navigation.currentScene(), 'front-porch');
  assert.equal(veil.hidden, false);
  assert.equal(veil.classList.contains('visible'), true);
  assert.equal(elements.get('scene-veil-text').textContent,
    SCENES['front-porch'].arrivalTextFrom?.verandah ?? SCENES['front-porch'].arrivalText);

  // Clean up the remaining default-length arrival by starting a short journey.
  later();
  assert.equal(await go('verandah'), true);
  await reset('front-yard');
});

test('every registered passage accepts a first press during the previous arrival', async () => {
  let passages = 0;
  for (const [from, room] of Object.entries(SCENES)) {
    // Find a neighbouring room that leads into this one.
    const previous = Object.keys(SCENES).find(id => SCENES[id].exits.includes(from) && id !== from);
    if (!previous) continue;
    for (const to of room.exits) {
      await reset(previous);
      const arrival = go(from, 2000);
      await until(() => navigation.currentScene() === from);
      later();
      const before = seen.length;
      assert.equal(await go(to), true, from + ' -> ' + to);
      assert.equal(await arrival, true);
      assert.equal(navigation.currentScene(), to);
      assert.deepEqual(seen.slice(before), [to]);
      assert.equal(veil.hidden, true);
      passages += 1;
    }
  }
  assert.ok(passages > 30);
  await reset('threshold');
});

test('text-view room descriptions step aside for intro cards and talk boxes in every room', () => {
  const css = read('story.css');
  const rule = css.match(/body\.text-mode:has\(#scene-intro:not\(\[hidden\]\)\) #stage:after,\s*body\.text-mode:has\(#dialogue:not\(\[hidden\]\)\) #stage:after,\s*body\.text-mode\.talking #stage:after\{([^}]*)\}/);
  assert.ok(rule, 'shared rule covers the intro card and the talk box');
  assert.match(rule[1], /visibility:hidden/);
  assert.match(css, /\n\.scene-intro\{[^}]*background:#[0-9a-f]{6};/i);
  assert.match(css, /\.dialogue\{background:#[0-9a-f]{6}\}/i);
  assert.match(css, /\.scene-intro-close\{[^}]*color:#FF5E1F/);
  assert.match(html, /id="scene-intro-close"[^>]*aria-label="Close intro"/);
});

test('closing the intro card restores the page state, and conversations end with wording that fits every resident', async () => {
  await reset('rocking-chair');
  const intro = elements.get('scene-intro');
  assert.equal(intro.hidden, false);
  elements.get('scene-intro').handlers.get('click')({ stopPropagation() {} });
  assert.equal(intro.hidden, true);

  const ui = read('src/story-ui.js');
  assert.match(ui, /\{ label: 'Step back for now', run: closeStory \}/);
  assert.doesNotMatch(ui + html + read('tests/walk-every-door.test.js'), /Leave them to it/);
});
