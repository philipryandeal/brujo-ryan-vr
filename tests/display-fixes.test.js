import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');

test('Gate sign lettering is fitted to the sign width, like the other front scenes', () => {
  const main = read('src/main.js');
  assert.match(main, /function fitSignText\(/);
  for (const call of ["fitSignText(lc,'KEEPER',110)", "fitSignText(lc,'AFTER HOURS',168)", "fitSignText(hc,'LOST PROPERTY',110)", "fitSignText(hc,'FEES APPLY',168)", "fitSignText(dc,'THE DRIVEWAY',110)", "fitSignText(dc,'THE ROAD IS AWAKE',168)"]) {
    assert.ok(main.includes(call), call);
  }
  // No Gate sign line is drawn without width fitting any more.
  assert.doesNotMatch(main, /(lc|hc|dc)\.fillText\(/);
});

test('front-scene sign lettering keeps shrinking past 30px and passes a maximum width', () => {
  for (const scene of ['driveway', 'front-yard', 'sundial', 'lay-in-the-sun', 'verandah', 'waiting-porch', 'front-porch', 'rocking-chair']) {
    const src = read(`src/scenes/${scene}.js`);
    assert.match(src, /const SIGN_TEXT_WIDTH = 440;/, scene);
    assert.match(src, /while \(size > 16 && c\.measureText && c\.measureText\(line\)\.width > SIGN_TEXT_WIDTH\)/, scene);
    assert.match(src, /c\.fillText\(line, 256, 110 \+ i \* 58, SIGN_TEXT_WIDTH\)/, scene);
    assert.doesNotMatch(src, /size > 30/, scene);
  }
});

test('the ambient hint keeps its positioning class, and the intro card is placed below it', () => {
  assert.match(read('index.html'), /<p id="hint" class="hint" hidden><\/p>/);
  const nav = read('src/navigation.js');
  assert.match(nav, /export function placeIntroBelowHint\(\)/);
  assert.match(nav, /intro\.style\.top = `\$\{Math\.ceil\(h\.bottom \+ 8\)\}px`/);
  const ui = read('src/story-ui.js');
  assert.equal((ui.match(/placeIntroBelowHint\(\);/g) || []).length, 3);
});
