import { builtExits, builtControls } from './pack-helpers.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createKingdom} from '../src/kingdom.js';
import {SCENES,createSceneManager,validateSceneRegistry} from '../src/scene-manager.js';
import {makeWaitingPorch} from '../src/scenes/waiting-porch.js';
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


test('the Waiting Porch branches off the Verandah and its only way back is to the Verandah', () => {
  const world = createSceneManager();
  assert.equal(world.canEnter('waiting-porch'), false, 'not reachable straight from the Gate');
  world.enter('driveway');
  world.enter('front-yard');
  assert.equal(world.canEnter('waiting-porch'), false, 'not reachable from the Front Yard');
  world.enter('verandah');
  assert.equal(world.canEnter('waiting-porch'), true);
  world.enter('waiting-porch');
  assert.equal(SCENES['waiting-porch'].number, '024');
  assert.deepEqual(builtExits(SCENES['waiting-porch'].exits), ['verandah']);
  assert.equal(world.canEnter('front-yard'), false, 'the Front Yard is reached from the Verandah, not from here');
  assert.equal(world.canEnter('front-porch'), false, 'the Front Porch opens off the Verandah, not from this branch');
  assert.deepEqual(Object.entries(SCENES).filter(([, room]) => room.exits.includes('waiting-porch')).map(([id]) => id), ['verandah']);
  world.enter('verandah');
  assert.deepEqual(branchesOf('the-verandah').map(branch => [branch.id, branch.built, branch.scene]), [['the-waiting-porch', true, 'waiting-porch']]);
  assert.equal(spineRoom('the-front-porch').built, true, 'the next spine room is built');
  assert.equal(validateSceneRegistry(), true);
});

test('arriving back on the Verandah from the Waiting Porch has its own readable transition and lands by the side doorway', () => {
  const text = SCENES.verandah.arrivalTextFrom['waiting-porch'];
  assert.ok(text.length > 40);
  assert.notEqual(text, SCENES.verandah.arrivalText);
  assert.ok(SCENES['waiting-porch'].arrivalText.length > 40);
  assert.match(SCENES['waiting-porch'].introText, /no one is late/i);
  const nav = readFileSync(new URL('../src/navigation.js', import.meta.url), 'utf8');
  assert.match(nav, /arrivalTextFrom\?\.\[currentScene\(\)\]/);
  const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
  assert.match(main, /id==='verandah'&&from==='waiting-porch'\)return -9/);
});

test('residents of the Waiting Porch speak only when asked and open no doors', () => {
  const story = createKingdom();
  for (const id of ['porch-bench', 'porch-coat-stand', 'porch-fern', 'porch-lantern', 'porch-pigeon', 'porch-side-door']) {
    const entry = story.meet(id);
    assert.ok(entry.choices.length >= 2);
    for (const choice of entry.choices) {
      const reply = story.answer(id, choice.id);
      assert.ok(reply.text.length > 0);
      assert.equal(reply.destination, undefined, `${id}/${choice.id} must not open a door`);
    }
    assert.notEqual(story.meet(id).text, entry.text);
  }
  assert.match(createKingdom().meet('porch-bench').text, /holds the pause/);
  assert.match(story.nextAmbient('waiting-porch'), /./);
});

test('the stage registers real hotspots, one way home, keyboard buttons and safe animation', () => {
  globalThis.document={createElement:()=>({getContext:()=>({fillRect(){},strokeRect(){},fillText(){}})})};
  const palette={stone:1,hedge:2,road:3,dark:4,orange:5,light:6,deep:7};
  const stage=makeWaitingPorch(THREE,palette);
  const stages=Object.fromEntries(Object.keys(SCENES).map(id=>[id,id==='waiting-porch'?stage:{
    group:{visible:false},hotspots:{resident:[{}]},actions:{resident:{type:'notices'}},update(){}
  }]));
  const runtime=createStageRuntime(stages,SCENES);
  assert.equal(stage.group.visible,false);runtime.show('waiting-porch');
  assert.equal(stage.group.visible,true);
  const travel=Object.values(stage.actions).filter(a=>a.type==='travel').map(a=>a.destination);
  assert.deepEqual(travel,['verandah']);
  assert.deepEqual(Object.keys(stage.hotspots).sort(),builtControls('waiting-porch', SCENES['waiting-porch'].controls).sort());
  for(const [name,roots] of Object.entries(stage.hotspots)){
    assert.ok(roots.every(root=>root.parent===stage.group));
    const child=roots[0].children[0]||roots[0];
    assert.deepEqual(runtime.actionFor('waiting-porch',child),stage.actions[name]);
  }
  assert.doesNotThrow(()=>runtime.update('waiting-porch',42));
  const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
  for(const id of [...SCENES['waiting-porch'].controls,'waiting-porch-door'])assert.match(html,new RegExp(`<button id="${id}"`));
  const nav=readFileSync(new URL('../src/navigation.js',import.meta.url),'utf8');
  assert.match(nav,/\['waiting-porch-door','waiting-porch'\],\['waiting-porch-return','verandah'\]/);
  const ui=readFileSync(new URL('../src/story-ui.js',import.meta.url),'utf8');
  for(const id of ['porch-bench','porch-coat-stand','porch-fern','porch-lantern','porch-pigeon','porch-side-door'])assert.match(ui,new RegExp(`'${id}'`));
  const verandahSrc=readFileSync(new URL('../src/scenes/verandah.js',import.meta.url),'utf8');
  assert.match(verandahSrc,/'waiting-porch-door': \{ type: 'travel', destination: 'waiting-porch' \}/);
});
