import { builtExits, builtControls } from './pack-helpers.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createKingdom} from '../src/kingdom.js';
import {SCENES,createSceneManager,validateSceneRegistry} from '../src/scene-manager.js';
import {makeFrontYard} from '../src/scenes/front-yard.js';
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

test('the Front Yard is the Driveway\'s next spine scene and the way back lands at the top of the Driveway', () => {
  const world = createSceneManager();
  assert.equal(world.canEnter('front-yard'), false, 'not reachable straight from the Gate');
  world.enter('driveway');
  assert.equal(world.canEnter('front-yard'), true);
  world.enter('front-yard');
  assert.deepEqual(builtExits(SCENES['front-yard'].exits), ['driveway', 'sundial', 'lay-in-the-sun', 'verandah']);
  assert.equal(world.canEnter('threshold'), false);
  assert.equal(world.canEnter('steep-hill'), false);
  world.enter('driveway');
  assert.equal(nextAlongSpine('the-driveway').id, 'the-front-yard');
  assert.equal(spineRoom('the-front-yard').built, true);
  assert.equal(spineRoom('the-front-yard').scene, 'front-yard');
  // Both of its branches, the Sundial and A Place to Lay in the Sun, are built, and so is the Verandah beyond its far gate.
  assert.deepEqual(branchesOf('the-front-yard').map(branch => [branch.id, branch.built, branch.scene]), [['the-sundial', true, 'sundial'], ['a-place-to-lay-in-the-sun', true, 'lay-in-the-sun']]);
  assert.equal(spineRoom('the-verandah').built, true);
  assert.equal(spineRoom('the-verandah').scene, 'verandah');
  world.enter('front-yard');
  assert.equal(world.canEnter('verandah'), true);
  assert.equal(validateSceneRegistry(), true);
});

test('arriving back on the Driveway from the Front Yard has its own readable transition and lands at the top', () => {
  const text = SCENES.driveway.arrivalTextFrom['front-yard'];
  assert.ok(text.length > 40);
  assert.notEqual(text, SCENES.driveway.arrivalText);
  assert.notEqual(text, SCENES.driveway.arrivalTextFrom['steep-hill']);
  const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
  assert.match(main, /from==='front-yard'\)\)return -31\.5/);
});

test('Front Yard residents speak only when asked and open no doors', () => {
  const story = createKingdom();
  for (const id of ['yard-birdbath', 'yard-mower', 'yard-hose']) {
    const entry = story.meet(id);
    assert.ok(entry.choices.length >= 2);
    for (const choice of entry.choices) {
      const reply = story.answer(id, choice.id);
      assert.ok(reply.text.length > 0);
      assert.equal(reply.destination, undefined, `${id}/${choice.id} must not open a door`);
    }
    assert.notEqual(story.meet(id).text, entry.text);
  }
  const kingdomSrc = readFileSync(new URL('../src/kingdom.js', import.meta.url), 'utf8');
  assert.doesNotMatch(kingdomSrc, /'verandah-door': \{/, 'the closed-gate story is gone; the gate is a passage now');
  assert.match(story.nextAmbient('front-yard'), /./);
});

test('the Front Yard stage registers real hotspots, one way home, keyboard buttons and safe animation', () => {
  globalThis.document={createElement:()=>({getContext:()=>({fillRect(){},strokeRect(){},fillText(){}})})};
  const palette={stone:1,hedge:2,road:3,dark:4,orange:5,light:6,deep:7};
  const stage=makeFrontYard(THREE,palette);
  const stages=Object.fromEntries(Object.keys(SCENES).map(id=>[id,id==='front-yard'?stage:{
    group:{visible:false},hotspots:{resident:[{}]},actions:{resident:{type:'notices'}},update(){}
  }]));
  const runtime=createStageRuntime(stages,SCENES);
  assert.equal(stage.group.visible,false);runtime.show('front-yard');
  assert.equal(stage.group.visible,true);
  const travel=Object.values(stage.actions).filter(a=>a.type==='travel').map(a=>a.destination);
  assert.deepEqual(travel,['verandah','sundial','lay-in-the-sun','driveway']);
  assert.deepEqual(Object.keys(stage.hotspots).sort(),builtControls('front-yard', SCENES['front-yard'].controls).sort());
  for(const [name,roots] of Object.entries(stage.hotspots)){
    assert.ok(roots.every(root=>root.parent===stage.group));
    const child=roots[0].children[0]||roots[0];
    assert.deepEqual(runtime.actionFor('front-yard',child),stage.actions[name]);
  }
  assert.doesNotThrow(()=>runtime.update('front-yard',42));
  const yardSrc=readFileSync(new URL('../src/scenes/front-yard.js',import.meta.url),'utf8');
  assert.match(yardSrc,/'sundial-gate': \{ type: 'travel', destination: 'sundial' \}/);
  assert.match(yardSrc,/'lay-in-the-sun-gate': \{ type: 'travel', destination: 'lay-in-the-sun' \}/);
  const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
  for(const id of [...SCENES['front-yard'].controls,'front-yard-door'])assert.match(html,new RegExp(`<button id="${id}"`));
  const nav=readFileSync(new URL('../src/navigation.js',import.meta.url),'utf8');
  assert.match(nav,/\['front-yard-door','front-yard'\],\['front-yard-return','driveway'\]/);
  const ui=readFileSync(new URL('../src/story-ui.js',import.meta.url),'utf8');
  for(const id of ['yard-birdbath','yard-mower','yard-hose'])assert.match(ui,new RegExp(`'${id}'`));
  assert.match(nav,/\['verandah-door','verandah'\]/);
  assert.match(yardSrc,/'verandah-door': \{ type: 'travel', destination: 'verandah' \}/);
  const driveSrc=readFileSync(new URL('../src/scenes/driveway.js',import.meta.url),'utf8');
  assert.match(driveSrc,/'front-yard-door': \{ type: 'travel', destination: 'front-yard' \}/);
});
