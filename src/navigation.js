import { createSceneManager, SCENES } from './scene-manager.js';

const world = createSceneManager();
const veil = document.getElementById('scene-veil');
const veilText = document.getElementById('scene-veil-text');
const listeners = new Set();
let changing = false;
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
  // A standing intro paragraph stays on screen for scenes that have one (the Front Yard's branches).
  const intro = document.getElementById('scene-intro');
  if (intro) {
    intro.textContent = room.introText || '';
    intro.hidden = !room.introText;
  }
}

export async function goToScene(destination, {readMs = TRANSITION_READ_MS} = {}) {
  if (changing || !world.canEnter(destination)) return false;
  changing = true;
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
  // Reading time is independent of animation preferences: the words matter.
  await pause(readMs);
  veil.classList.remove('visible');
  await pause(reducedMotion ? 0 : 500);
  veil.hidden = true;
  changing = false;
  return true;
}

document.getElementById('return-gate').addEventListener('click', () => goToScene('threshold'));
const countingGateButton = document.getElementById('counting-gate');
if (countingGateButton) countingGateButton.addEventListener('click', () => goToScene('counting-house'));
const countingReturnButton = document.getElementById('counting-return');
if (countingReturnButton) countingReturnButton.addEventListener('click', () => goToScene('whisper-hedges'));
const riverReturnButton = document.getElementById('river-return');
if (riverReturnButton) riverReturnButton.addEventListener('click', () => goToScene('long-way'));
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

for (const [id,destination] of [['long-way-entry','long-way'],['long-way-return','counting-house'],['key-lodge-return','threshold'],['hall-department-door','unnecessary-doors'],['hall-return','counting-house'],['weather-entry','weather-closet'],['weather-return','unnecessary-doors'],['heart-tree-return','river-house'],['lost-property-return','threshold'],['stair-up','kamidana'],['stair-return','unnecessary-doors'],['sluice-onward','shoggoth-moat'],['sluice-return','river-house'],['parlour-gap','topiary-parlour'],['parlour-return','whisper-hedges'],['driveway-door','driveway'],['driveway-return','threshold'],['steep-hill-stile','steep-hill'],['steep-hill-return','driveway'],['front-yard-door','front-yard'],['front-yard-return','driveway'],['sundial-gate','sundial'],['sundial-return','front-yard'],['lay-in-the-sun-gate','lay-in-the-sun'],['lay-in-the-sun-return','front-yard']]) {
  const button=document.getElementById(id);
  if(button)button.addEventListener('click',()=>goToScene(destination));
}
