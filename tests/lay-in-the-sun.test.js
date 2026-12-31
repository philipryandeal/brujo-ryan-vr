import { builtExits, builtControls } from './pack-helpers.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createKingdom} from '../src/kingdom.js';
import {SCENES,createSceneManager,validateSceneRegistry} from '../src/scene-manager.js';
import {makeLayInTheSun} from '../src/scenes/lay-in-the-sun.js';
import {createStageRuntime} from '../src/scenes/stage-runtime.js';
import {spineRoom,branchesOf} from '../src/house-spine.js';

class Object3D {
  constructor(){this.children=[];this.visible=true;this.position={set:(x,y,z)=>Object.assign(this.position,{x,y,z})};this.rotation={};this.scale={set(){}};}
  add(o){if(o.parent)o.parent.children=o.parent.children.filter(child=>child!==o);this.children.push(o);o.parent=this;}
}
class Mesh extends Object3D {constructor(geometry,material){super();this.geometry=geometry;this.material=material;}}
class Value {constructor(...args){this.args=args;}}
const THREE={Group:Object3D,Mesh,BoxGeometry:Value,SphereGeometry:Value,ConeGeometry:Value,CylinderGeometry:Value,
  TorusGeometry:Value,PlaneGeometry:Value,MeshStandardMaterial:Value,MeshBasicMaterial:Value,CanvasTexture:Value,DoubleSide:2};

test('A Place to Lay in the Sun branches off the Front Yard and its only way back is to the Front Yard', () => {
  const world = createSceneManager();
  assert.equal(world.canEnter('lay-in-the-sun'), false, 'not reachable straight from the Gate');
  world.enter('driveway');
  assert.equal(world.canEnter('lay-in-the-sun'), false, 'not reachable from the Driveway');
  world.enter('front-yard');
  assert.equal(world.canEnter('lay-in-the-sun'), true);
  world.enter('lay-in-the-sun');
  assert.equal(SCENES['lay-in-the-sun'].number, '022');
  assert.deepEqual(builtExits(SCENES['lay-in-the-sun'].exits), ['front-yard']);
  assert.equal(world.canEnter('driveway'), false);
  assert.equal(world.canEnter('steep-hill'), false);
  assert.equal(world.canEnter('sundial'), false, 'siblings need not connect: no door to the Sundial');
  assert.equal(world.canEnter('verandah'), false, 'the Verandah is reached from the Front Yard, not from here');
  assert.ok(!SCENES.sundial.exits.includes('lay-in-the-sun'), 'no door from the Sundial either');
  world.enter('front-yard');
  assert.deepEqual(branchesOf('the-front-yard').map(branch => branch.id), ['the-sundial', 'a-place-to-lay-in-the-sun']);
  assert.equal(branchesOf('the-front-yard')[0].scene, 'sundial');
  assert.equal(branchesOf('the-front-yard')[1].built, true);
  assert.equal(branchesOf('the-front-yard')[1].scene, 'lay-in-the-sun');
  // The Verandah is built; the Front Yard leads to it, and its own branch, the Waiting Porch, leads back to it.
  assert.equal(spineRoom('the-verandah').built, true);
  assert.deepEqual(Object.entries(SCENES).filter(([, room]) => room.exits.includes('verandah')).map(([id]) => id).sort(), ['front-porch', 'front-yard', 'waiting-porch']);
  assert.equal(validateSceneRegistry(), true);
});

test('arriving back in the Front Yard from A Place to Lay in the Sun has its own readable transition', () => {
  const text = SCENES['front-yard'].arrivalTextFrom['lay-in-the-sun'];
  assert.ok(text.length > 40);
  assert.notEqual(text, SCENES['front-yard'].arrivalText);
  assert.notEqual(text, SCENES['front-yard'].arrivalTextFrom.sundial);
  assert.ok(SCENES['lay-in-the-sun'].arrivalText.length > 40);
  const nav = readFileSync(new URL('../src/navigation.js', import.meta.url), 'utf8');
  assert.match(nav, /arrivalTextFrom\?\.\[currentScene\(\)\]/);
});

test('residents of A Place to Lay in the Sun speak only when asked and open no doors', () => {
  const story = createKingdom();
  for (const id of ['lay-blanket', 'lay-stone', 'lay-hammock', 'lay-cat', 'lay-lemonade']) {
    const entry = story.meet(id);
    assert.ok(entry.choices.length >= 2);
    for (const choice of entry.choices) {
      const reply = story.answer(id, choice.id);
      assert.ok(reply.text.length > 0);
      assert.equal(reply.destination, undefined, `${id}/${choice.id} must not open a door`);
    }
    assert.notEqual(story.meet(id).text, entry.text);
  }
  assert.match(story.nextAmbient('lay-in-the-sun'), /./);
});

test('the stage registers real hotspots, one way home, keyboard buttons and safe animation', () => {
  globalThis.document={createElement:()=>({getContext:()=>({fillRect(){},strokeRect(){},fillText(){}})})};
  const palette={stone:1,hedge:2,road:3,dark:4,orange:5,light:6,deep:7};
  const stage=makeLayInTheSun(THREE,palette);
  const stages=Object.fromEntries(Object.keys(SCENES).map(id=>[id,id==='lay-in-the-sun'?stage:{
    group:{visible:false},hotspots:{resident:[{}]},actions:{resident:{type:'notices'}},update(){}
  }]));
  const runtime=createStageRuntime(stages,SCENES);
  assert.equal(stage.group.visible,false);runtime.show('lay-in-the-sun');
  assert.equal(stage.group.visible,true);
  const travel=Object.values(stage.actions).filter(a=>a.type==='travel').map(a=>a.destination);
  assert.deepEqual(travel,['front-yard']);
  assert.deepEqual(Object.keys(stage.hotspots).sort(),builtControls('lay-in-the-sun', SCENES['lay-in-the-sun'].controls).sort());
  for(const [name,roots] of Object.entries(stage.hotspots)){
    assert.ok(roots.every(root=>root.parent===stage.group));
    const child=roots[0].children[0]||roots[0];
    assert.deepEqual(runtime.actionFor('lay-in-the-sun',child),stage.actions[name]);
  }
  assert.doesNotThrow(()=>runtime.update('lay-in-the-sun',42));
  const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
  for(const id of [...SCENES['lay-in-the-sun'].controls,'lay-in-the-sun-gate'])assert.match(html,new RegExp(`<button id="${id}"`));
  const nav=readFileSync(new URL('../src/navigation.js',import.meta.url),'utf8');
  assert.match(nav,/\['lay-in-the-sun-gate','lay-in-the-sun'\],\['lay-in-the-sun-return','front-yard'\]/);
  const ui=readFileSync(new URL('../src/story-ui.js',import.meta.url),'utf8');
  for(const id of ['lay-blanket','lay-stone','lay-hammock','lay-cat','lay-lemonade'])assert.match(ui,new RegExp(`'${id}'`));
  const yardSrc=readFileSync(new URL('../src/scenes/front-yard.js',import.meta.url),'utf8');
  assert.match(yardSrc,/'lay-in-the-sun-gate': \{ type: 'travel', destination: 'lay-in-the-sun' \}/);
});
