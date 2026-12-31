import { createSceneManager, START_SCENE, SCENES } from './scene-manager.js';
import { PACK_DOORS, packButtons } from './room-packs.js';

const world = createSceneManager(START_SCENE);
const veil = document.getElementById('scene-veil');
const veilText = document.getElementById('scene-veil-text');
const listeners = new Set();
let activeTransition = null;
export const TRANSITION_READ_MS = 4000;
const sceneButtonIds = new Set(Object.values(SCENES).flatMap(room => room.controls));

export const currentScene = () => world.current();
export function onSceneEnter(listener) { listeners.add(listener); }

const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
function syncControls() {
  const id = currentScene();
  const room = SCENES[id];
  for (const controlId of sceneButtonIds) {
    const button = document.getElementById(controlId);
    if (button) button.hidden = !room.controls.includes(controlId);
  }
  document.body.dataset.scene = id;
  document.querySelector('.subtitle').textContent = `${room.title.toUpperCase()} · ${room.number}`;
  // The browser tab names the room the visitor is in, in the same style as the page's own title.
  document.title = `Brujo Ryan's Labyrinth | ${room.title}`;
  // A standing intro paragraph stays on screen for scenes that have one (the Front Yard's branches).
  const intro = document.getElementById('scene-intro');
  if (intro) {
    // The words live in their own paragraph so the close button beside them is never wiped.
    const introText = document.getElementById('scene-intro-text') || intro;
    introText.textContent = room.introText || '';
    // Every arrival shows the card afresh, even if it was closed on an earlier visit.
    intro.hidden = !room.introText;
  }
  placeIntroBelowHint();
}

// On narrow screens the ambient hint can wrap onto several lines and run under the standing
// intro card. Keep the card below the hint whenever the two would otherwise overlap.
export function placeIntroBelowHint() {
  const intro = document.getElementById('scene-intro');
  const hint = document.getElementById('hint');
  if (!intro) return;
  intro.style.top = '';
  if (intro.hidden || !hint || hint.hidden) return;
  const h = hint.getBoundingClientRect();
  const i = intro.getBoundingClientRect();
  const overlapsAcross = h.left < i.right && h.right > i.left;
  if (overlapsAcross && h.bottom + 8 > i.top) {
    intro.style.top = `${Math.ceil(h.bottom + 8)}px`;
  }
}

// Presses this close to the press that started a journey count as one double press.
export const DOUBLE_PRESS_MS = 800;

export async function goToScene(destination, {readMs = TRANSITION_READ_MS} = {}) {
  const startedAt = Date.now();
  if (activeTransition) {
    // Finish entering a room before leaving it, and never travel twice for one double press.
    if (!activeTransition.arrived) return false;
    if (startedAt - activeTransition.startedAt < DOUBLE_PRESS_MS) return false;
  }
  if (!world.canEnter(destination)) return false;

  // Once the visitor has arrived, the remaining arrival words and their fade-out
  // are only a display. A new door press ends that display and starts the next journey.
  if (activeTransition) activeTransition.stop();
  const travel = { arrived: false, startedAt, stop() {} };
  activeTransition = travel;

  const waitForArrival = ms => new Promise(resolve => {
    const timer = setTimeout(() => { travel.stop = () => {}; resolve(true); }, ms);
    travel.stop = () => {
      clearTimeout(timer);
      travel.stop = () => {};
      resolve(false);
    };
  });

  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  veilText.textContent = SCENES[destination].arrivalTextFrom?.[currentScene()] ?? SCENES[destination].arrivalText;
  veil.hidden = false;
  // Give the browser a frame to paint before starting the fade.
  await pause(reducedMotion ? 0 : 25);
  veil.classList.add('visible');
  await pause(reducedMotion ? 0 : 500);
  world.enter(destination);
  syncControls();
  for (const listener of listeners) listener(currentScene());
  travel.arrived = true;
  // Reading time is independent of animation preferences: the words matter.
  if (!await waitForArrival(readMs)) return true;
  veil.classList.remove('visible');
  if (!await waitForArrival(reducedMotion ? 0 : 500)) return true;
  veil.hidden = true;
  activeTransition = null;
  return true;
}

document.getElementById('return-gate').addEventListener('click', () => goToScene('threshold'));
const countingGateButton = document.getElementById('counting-gate');
if (countingGateButton) countingGateButton.addEventListener('click', () => goToScene('counting-house'));
const countingReturnButton = document.getElementById('counting-return');
if (countingReturnButton) countingReturnButton.addEventListener('click', () => goToScene('whisper-hedges'));
const riverReturnButton = document.getElementById('river-return');
if (riverReturnButton) riverReturnButton.addEventListener('click', () => goToScene('long-way'));
// The standing intro card can be closed with its × button, by tapping anywhere on the card,
// or with Escape, so it gets out of the way of the room. It comes back on the next arrival.
export function dismissIntro() {
  const intro = document.getElementById('scene-intro');
  if (!intro || intro.hidden) return false;
  intro.hidden = true;
  intro.style.top = '';
  return true;
}

const introCard = document.getElementById('scene-intro');
if (introCard && typeof introCard.addEventListener === 'function') {
  introCard.addEventListener('click', event => {
    event.stopPropagation();
    dismissIntro();
  });
  // Keep presses on the card from reaching anything listening further up the page.
  for (const type of ['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'touchstart', 'touchend']) {
    introCard.addEventListener(type, event => event.stopPropagation());
  }
}
if (typeof addEventListener === 'function') {
  addEventListener('keydown', event => {
    if (event.key !== 'Escape' || event.defaultPrevented) return;
    const intro = document.getElementById('scene-intro');
    if (!intro || intro.hidden) return;
    // An open conversation or a scene transition keeps Escape for itself.
    const dialogue = document.getElementById('dialogue');
    if (dialogue && !dialogue.hidden) return;
    if (veil && !veil.hidden) return;
    dismissIntro();
  });
}

if (typeof addEventListener === 'function') addEventListener('resize', placeIntroBelowHint);
syncControls();
const entry=document.getElementById('department-door');
if(entry)entry.addEventListener('click',()=>goToScene('waiting-hall'));
const exit=document.getElementById('office-return');
if(exit)exit.addEventListener('click',()=>goToScene('waiting-hall'));

const oracleReturnButton=document.getElementById('oracle-return');
if(oracleReturnButton)oracleReturnButton.addEventListener('click',()=>goToScene('long-way'));

const moatReturnButton=document.getElementById('moat-return');
if(moatReturnButton)moatReturnButton.addEventListener('click',()=>goToScene('sluice'));

const keepOutDoorButton=document.getElementById('keep-out-door');
if(keepOutDoorButton)keepOutDoorButton.addEventListener('click',()=>goToScene('hushing-stair'));

const shrineReturnButton=document.getElementById('shrine-return');
if(shrineReturnButton)shrineReturnButton.addEventListener('click',()=>goToScene('hushing-stair'));

for (const [id,destination] of [['long-way-entry','long-way'],['long-way-return','counting-house'],['key-lodge-return','threshold'],['hall-department-door','unnecessary-doors'],['hall-return','counting-house'],['weather-entry','weather-closet'],['weather-return','unnecessary-doors'],['heart-tree-return','river-house'],['lost-property-return','threshold'],['stair-up','kamidana'],['stair-return','unnecessary-doors'],['sluice-onward','shoggoth-moat'],['sluice-return','river-house'],['parlour-gap','topiary-parlour'],['parlour-return','whisper-hedges'],['driveway-door','driveway'],['driveway-return','threshold'],['steep-hill-stile','steep-hill'],['steep-hill-return','driveway'],['front-yard-door','front-yard'],['front-yard-return','driveway'],['sundial-gate','sundial'],['sundial-return','front-yard'],['lay-in-the-sun-gate','lay-in-the-sun'],['lay-in-the-sun-return','front-yard'],['verandah-door','verandah'],['verandah-return','front-yard'],['waiting-porch-door','waiting-porch'],['waiting-porch-return','verandah'],['front-porch-door','front-porch'],['front-porch-return','verandah'],['rocking-chair-door','rocking-chair'],['rocking-chair-return','front-porch'],
  // Doors and returns that room packs bring with them (see BUILDERS.md).
  ...packButtons().filter(b => b.kind === 'travel').map(b => [b.id, b.destination]),
  ...PACK_DOORS.filter(d => d.reuse).map(d => [d.button.id, d.to])]) {
  const button=document.getElementById(id);
  if(button)button.addEventListener('click',()=>goToScene(destination));
}
