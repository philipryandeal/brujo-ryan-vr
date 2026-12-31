import { builtExits, builtControls } from './pack-helpers.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createKingdom} from '../src/kingdom.js';
import {SCENES,createSceneManager,validateSceneRegistry} from '../src/scene-manager.js';
import {makeFrontPorch} from '../src/scenes/front-porch.js';
import {createStageRuntime} from '../src/scenes/stage-runtime.js';
import {spineRoom,branchesOf,nextAlongSpine} from '../src/house-spine.js';

class Object3D {
  constructor(){this.children=[];this.visible=true;this.position={set:(x,y,z)=>Object.assign(this.position,{x,y,z})};this.rotation={};this.scale={set(){}};}
  add(o){if(o.parent)o.parent.children=o.parent.children.filter(child=>child!==o);this.children.push(o);o.parent=this;}
}
class Mesh extends Object3D {constructor(geometry,material){super();this.geometry=geometry;this.material=material;}}
class Value {constructor(...args){this.args=args;}}
const THREE={Group:Object3D,Mesh,BoxGeometry:Value,SphereGeometry:Value,ConeGeometry:Value,CylinderGeometry:Value,
  TorusGeometry:Value,PlaneGeometry:Value,MeshStandardMaterial:Value,MeshBasicMaterial:Value,CanvasTexture:Value,DoubleSide:2};

test('the Front Porch is the Verandah\'s next spine scene and its only way back is to the Verandah', () => {
  const world = createSceneManager();
  world.enter('driveway');
  world.enter('front-yard');
  assert.equal(world.canEnter('front-porch'), false, 'not reachable from the Front Yard');
  world.enter('verandah');
  assert.equal(world.canEnter('front-porch'), true);
  world.enter('front-porch');
  assert.equal(SCENES['front-porch'].number, '025');
  assert.deepEqual(builtExits(SCENES['front-porch'].exits), ['verandah', 'rocking-chair']);
  assert.equal(world.canEnter('waiting-porch'), false, 'the Waiting Porch is a branch of the Verandah, not of the Front Porch');
  assert.equal(world.canEnter('front-yard'), false);
  assert.equal(nextAlongSpine('the-verandah').id, 'the-front-porch');
  assert.equal(nextAlongSpine('the-front-porch').id, 'the-terrace');
  assert.equal(spineRoom('the-front-porch').built, true);
  assert.equal(spineRoom('the-front-porch').scene, 'front-porch');
  assert.deepEqual(branchesOf('the-front-porch').map(branch => [branch.id, branch.built, branch.scene]), [['the-rocking-chair', true, 'rocking-chair']]);
  assert.equal(spineRoom('the-terrace').built, true, 'the next spine room is built');
  // The Terrace is a room pack now (src/rooms/terrace.js); its own test checks the opened door.
  assert.ok(SCENES.terrace === undefined || SCENES.terrace.number === '029');
  assert.equal(validateSceneRegistry(), true);
});

test('arriving back on the Verandah from the Front Porch has its own readable transition and lands by the house door', () => {
  const text = SCENES.verandah.arrivalTextFrom['front-porch'];
  assert.ok(text.length > 40);
  assert.notEqual(text, SCENES.verandah.arrivalText);
  assert.notEqual(text, SCENES.verandah.arrivalTextFrom['waiting-porch']);
  assert.ok(SCENES['front-porch'].arrivalText.length > 40);
  assert.equal(SCENES['front-porch'].introText, undefined, 'a spine scene, so no standing intro card, like the other spine scenes');
  const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
  assert.match(main, /id==='verandah'&&from==='front-porch'\)return -14/);
});

test('residents of the Front Porch speak only when asked and open no doors; the stories about the Terrace door are never a passage', () => {
  const story = createKingdom();
  for (const id of ['front-porch-light', 'front-porch-scraper', 'front-porch-boots', 'front-porch-board', 'terrace-door']) {
    const entry = story.meet(id);
    assert.ok(entry.choices.length >= 2);
    for (const choice of entry.choices) {
      const reply = story.answer(id, choice.id);
      assert.ok(reply.text.length > 0);
      assert.equal(reply.destination, undefined, id + '/' + choice.id + ' must not open a door');
    }
    assert.notEqual(story.meet(id).text, entry.text);
  }
  const door = createKingdom().meet('terrace-door');
  assert.match(door.text, /THE TERRACE/);
  assert.match(door.text, /THE TERRACE is open/);
  assert.match(story.nextAmbient('front-porch'), /./);
});

test('the Front Porch stage registers real hotspots, one way home, keyboard buttons and safe animation', () => {
  globalThis.document={createElement:()=>({getContext:()=>({fillRect(){},strokeRect(){},fillText(){}})})};
  const palette={stone:1,hedge:2,road:3,dark:4,orange:5,light:6,deep:7};
  const stage=makeFrontPorch(THREE,palette);
  const stages=Object.fromEntries(Object.keys(SCENES).map(id=>[id,id==='front-porch'?stage:{
    group:{visible:false},hotspots:{resident:[{}]},actions:{resident:{type:'notices'}},update(){}
  }]));
  const runtime=createStageRuntime(stages,SCENES);
  assert.equal(stage.group.visible,false);runtime.show('front-porch');
  assert.equal(stage.group.visible,true);
  const travel=Object.values(stage.actions).filter(a=>a.type==='travel').map(a=>a.destination);
  assert.deepEqual(travel,['rocking-chair','verandah']);
  assert.deepEqual(Object.keys(stage.hotspots).sort(),builtControls('front-porch', SCENES['front-porch'].controls).sort());
  for(const [name,roots] of Object.entries(stage.hotspots)){
    assert.ok(roots.every(root=>root.parent===stage.group));
    const child=roots[0].children[0]||roots[0];
    assert.deepEqual(runtime.actionFor('front-porch',child),stage.actions[name]);
  }
  assert.doesNotThrow(()=>runtime.update('front-porch',42));
  const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
  for(const id of [...SCENES['front-porch'].controls,'front-porch-door'])assert.match(html,new RegExp('<button id="' + id + '"'));
  assert.match(html,/<button id="front-porch-door" hidden>Through the house door, to the Front Porch →<\/button>/);
  const nav=readFileSync(new URL('../src/navigation.js',import.meta.url),'utf8');
  assert.match(nav,/\['front-porch-door','front-porch'\],\['front-porch-return','verandah'\]/);
  const ui=readFileSync(new URL('../src/story-ui.js',import.meta.url),'utf8');
  for(const id of ['front-porch-light','front-porch-scraper','front-porch-boots','front-porch-board','terrace-door'])assert.match(ui,new RegExp("'" + id + "'"));
  const src=readFileSync(new URL('../src/scenes/front-porch.js',import.meta.url),'utf8');
  assert.match(src, /'rocking-chair-door': \{ type: 'travel', destination: 'rocking-chair' \}/);
  assert.match(src,/\['THE TERRACE', 'COME ON OUT'\]/);
  assert.doesNotMatch(src,/NOT YET/);
});
