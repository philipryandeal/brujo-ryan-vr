import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

// Jonathan Bear's walk notes: the tab title names the room, the room name at the top
// stays visible on phones, and talk boxes are solid and never covered by the room intro.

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
    classList: { add() {}, remove() {}, toggle() {} },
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
  title: "Brujo Ryan's Labyrinth | The Gate",
  body: { dataset: {}, classList: { add() {}, remove() {}, toggle() {} } },
  getElementById: id => elements.get(id),
  querySelector: selector => selector === '.subtitle' ? subtitle : null
};
globalThis.window = { matchMedia: () => ({ matches: true }) };
globalThis.addEventListener = () => {};

const navigation = await import('../src/navigation.js');
const { SCENES } = await import('../src/scene-manager.js');
const go = async (...rooms) => { for (const room of rooms) assert.equal(await navigation.goToScene(room, { readMs: 0 }), true, room); };

test('the browser tab names the room on first load, in the style of the page title', () => {
  assert.match(read('index.html'), /<title>Brujo Ryan's Labyrinth \| The Gate<\/title>/);
  assert.equal(navigation.currentScene(), 'threshold');
  assert.equal(document.title, "Brujo Ryan's Labyrinth | The Gate");
});

test('the browser tab follows the visitor into every room and back', async () => {
  const route = [
    ['driveway', 'The Driveway'], ['steep-hill', 'The Steep Hill'], ['driveway', 'The Driveway'],
    ['front-yard', 'The Front Yard'], ['sundial', 'The Sundial'], ['front-yard', 'The Front Yard'],
    ['lay-in-the-sun', 'A Place to Lay in the Sun'], ['front-yard', 'The Front Yard'],
    ['verandah', 'The Verandah'], ['waiting-porch', 'The Waiting Porch'], ['verandah', 'The Verandah'],
    ['front-yard', 'The Front Yard'], ['driveway', 'The Driveway'], ['threshold', 'The Gate'],
    ['whisper-hedges', 'The Whisper Hedges'], ['counting-house', 'The Counting House']
  ];
  for (const [room, title] of route) {
    await go(room);
    assert.equal(navigation.currentScene(), room);
    assert.equal(document.title, `Brujo Ryan's Labyrinth | ${title}`, room);
    assert.equal(subtitle.textContent, `${title.toUpperCase()} · ${SCENES[room].number}`, room);
  }
  // Every registered scene has a title the tab can show.
  for (const [id, room] of Object.entries(SCENES)) assert.ok(room.title && room.title.trim(), id);
});

test('the room name at the top stays visible on phones', () => {
  const css = read('style.css');
  const phone = css.slice(css.indexOf('@media(max-width:600px)'));
  assert.ok(phone.startsWith('@media(max-width:600px)'), 'phone media query exists');
  assert.doesNotMatch(css, /\.subtitle\{[^}]*display:none/);
  assert.doesNotMatch(phone, /\.subtitle\{[^}]*display:none/);
  assert.match(phone, /\.subtitle\{display:block/);
  // Long room names can wrap inside the top bar instead of running off the screen.
  assert.match(css, /\.subtitle\{[^}]*max-width:100%/);
});

test('talk boxes are solid and stacked above the standing intro card', () => {
  const story = read('story.css');
  const style = read('style.css');
  const solid = story.match(/\.dialogue\{background:(#[0-9a-f]{6})\}/i);
  assert.ok(solid, 'dialogue has a solid background colour');
  // The older translucent backgrounds must not win: story.css loads after style.css.
  const html = read('index.html');
  assert.ok(html.indexOf('story.css') > html.indexOf('style.css'));
  assert.match(style, /\.dialogue\{[^}]*background:#495A58ed/);
  const zDialogue = Number(story.match(/\.dialogue\{[^}]*z-index:(\d+)/)[1]);
  const zIntro = Number(story.match(/\n\.scene-intro\{[^}]*z-index:(\d+)/)[1]);
  const zVeil = Number(story.match(/\.scene-veil\{[^}]*z-index:(\d+)/)[1]);
  assert.ok(zDialogue > zIntro, `dialogue z-index ${zDialogue} above intro ${zIntro}`);
  assert.ok(zDialogue < zVeil, 'scene transitions still cover the talk box');
});

test('the standing intro card steps aside while a talk box is open', () => {
  assert.match(read('story.css'), /body\.talking #scene-intro\{visibility:hidden\}/);
  const ui = read('src/story-ui.js');
  assert.match(ui, /document\.body\.classList\.toggle\('talking', !dialogue\.hidden\)/);
  assert.match(ui, /new MutationObserver\(markTalking\)\.observe\(dialogue, \{ attributes: true, attributeFilter: \['hidden'\] \}\)/);
});

test('the earlier display fixes stay in place', () => {
  const story = read('story.css');
  assert.match(read('index.html'), /<p id="hint" class="hint" hidden><\/p>/);
  assert.match(read('index.html'), /id="scene-intro-close" class="scene-intro-close"/);
  assert.match(story, /\.scene-intro-close\{[^}]*color:#FF5E1F/);
  assert.match(read('src/navigation.js'), /export function placeIntroBelowHint\(\)/);
});
