import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');

function fakeElement(id) {
  return {
    id,
    hidden: false,
    textContent: '',
    style: {},
    handlers: new Map(),
    addEventListener(event, fn) {
      if (!this.handlers.has(event)) this.handlers.set(event, []);
      this.handlers.get(event).push(fn);
    },
    fire(event, payload = {}) {
      const e = { type: event, stopped: false, defaultPrevented: false, stopPropagation() { this.stopped = true; }, preventDefault() { this.defaultPrevented = true; }, ...payload };
      for (const fn of this.handlers.get(event) || []) fn(e);
      return e;
    },
    classList: { add() {}, remove() {} },
    getBoundingClientRect() { return { left: 0, right: 0, top: 0, bottom: 0 }; }
  };
}

const ids = ['scene-veil', 'scene-veil-text', 'scene-intro', 'scene-intro-text', 'scene-intro-close', 'dialogue', 'hint',
  'goblin', 'faerie', 'gate', 'notices', 'hedge', 'return-gate'];
const elements = new Map(ids.map(id => [id, fakeElement(id)]));
elements.get('scene-veil').hidden = true;
elements.get('dialogue').hidden = true;
elements.get('hint').hidden = true;
const subtitle = fakeElement('subtitle');
globalThis.document = {
  body: { dataset: {} },
  getElementById: id => elements.get(id),
  querySelector: selector => selector === '.subtitle' ? subtitle : null
};
globalThis.window = { matchMedia: () => ({ matches: true }) };
const windowHandlers = new Map();
globalThis.addEventListener = (event, fn) => {
  if (!windowHandlers.has(event)) windowHandlers.set(event, []);
  windowHandlers.get(event).push(fn);
};
const pressEscape = () => {
  const e = { key: 'Escape', defaultPrevented: false, preventDefault() { this.defaultPrevented = true; } };
  for (const fn of windowHandlers.get('keydown') || []) fn(e);
  return e;
};

const navigation = await import('../src/navigation.js');
const intro = elements.get('scene-intro');
const introText = elements.get('scene-intro-text');
const closeButton = elements.get('scene-intro-close');
const go = async (...rooms) => { for (const room of rooms) assert.equal(await navigation.goToScene(room, { readMs: 0 }), true, room); };
const toWaitingPorch = () => go('whisper-hedges', 'threshold', 'driveway', 'front-yard', 'verandah', 'waiting-porch');

test('the standing intro card has a close button and can take taps', () => {
  const html = read('index.html');
  assert.match(html, /<div id="scene-intro" class="scene-intro" hidden/);
  assert.match(html, /<p id="scene-intro-text" class="scene-intro-text"><\/p>/);
  assert.match(html, /<button type="button" id="scene-intro-close" class="scene-intro-close" aria-label="Close intro">/);
  const css = read('story.css');
  const rule = css.match(/\n\.scene-intro\{[^}]*\}/)[0];
  assert.match(rule, /pointer-events:auto/);
  assert.doesNotMatch(rule, /pointer-events:none/);
  assert.match(css, /\.scene-intro-close\{position:absolute;top:\d+px;right:\d+px;width:40px;height:40px/);
  assert.match(css, /\.scene-intro-close:hover,\.scene-intro-close:focus-visible\{/);
});

test('each branch room shows its standing intro card on arrival', async () => {
  await toWaitingPorch();
  assert.equal(navigation.currentScene(), 'waiting-porch');
  assert.equal(intro.hidden, false);
  assert.match(introText.textContent, /no one is late/i);
});

test('tapping the card, or its close button, dismisses it without reaching the page behind', async () => {
  assert.equal(intro.hidden, false);
  const tap = intro.fire('click');
  assert.equal(tap.stopped, true);
  assert.equal(intro.hidden, true);
  assert.equal(navigation.dismissIntro(), false, 'already closed');

  // The close button sits inside the card, so its click bubbles to the card's handler.
  await go('verandah', 'waiting-porch');
  assert.equal(intro.hidden, false, 'coming back shows the card again');
  assert.ok(closeButton, 'close button exists');
  const press = intro.fire('click', { target: closeButton });
  assert.equal(press.stopped, true);
  assert.equal(intro.hidden, true);

  for (const type of ['pointerdown', 'pointerup', 'touchstart', 'touchend']) {
    assert.equal(intro.fire(type).stopped, true, type);
  }
});

test('Escape dismisses the card, unless a conversation or transition is using it', async () => {
  await go('verandah', 'waiting-porch');
  assert.equal(intro.hidden, false);
  elements.get('dialogue').hidden = false;
  pressEscape();
  assert.equal(intro.hidden, false, 'an open conversation keeps Escape');
  elements.get('dialogue').hidden = true;
  elements.get('scene-veil').hidden = false;
  pressEscape();
  assert.equal(intro.hidden, false, 'a scene transition keeps Escape');
  elements.get('scene-veil').hidden = true;
  pressEscape();
  assert.equal(intro.hidden, true);
});

test('leaving and entering a branch room shows its card again, and spine rooms show none', async () => {
  await go('verandah');
  assert.equal(intro.hidden, true, 'the Verandah is a spine scene with no standing card');
  await go('waiting-porch');
  assert.equal(intro.hidden, false);
  intro.fire('click');
  assert.equal(intro.hidden, true);

  await go('verandah', 'front-yard', 'sundial');
  assert.equal(intro.hidden, false);
  assert.match(introText.textContent, /sundial/i);
  intro.fire('click');
  assert.equal(intro.hidden, true);
  await go('front-yard');
  assert.equal(intro.hidden, true);
  await go('sundial');
  assert.equal(intro.hidden, false, 're-entering the Sundial shows the card again');

  await go('front-yard', 'lay-in-the-sun');
  assert.equal(intro.hidden, false);
  assert.match(introText.textContent, /blanket/i);
  pressEscape();
  assert.equal(intro.hidden, true);
  await go('front-yard', 'lay-in-the-sun');
  assert.equal(intro.hidden, false, 're-entering A Place to Lay in the Sun shows the card again');
});
