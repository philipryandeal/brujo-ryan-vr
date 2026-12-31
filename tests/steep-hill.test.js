import { builtExits, builtControls } from './pack-helpers.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createKingdom} from '../src/kingdom.js';
import {SCENES,createSceneManager,validateSceneRegistry} from '../src/scene-manager.js';
import {makeSteepHill} from '../src/scenes/steep-hill.js';
import {createStageRuntime} from '../src/scenes/stage-runtime.js';
import {spineRoom,branchesOf} from '../src/house-spine.js';

test('the Steep Hill branches off the Driveway and the way back lands at the Driveway', () => {
  const world = createSceneManager();
  assert.equal(world.canEnter('steep-hill'), false, 'not reachable straight from the Gate');
  world.enter('driveway');
  assert.equal(world.canEnter('steep-hill'), true);
  world.enter('steep-hill');
  assert.deepEqual(builtExits(SCENES['steep-hill'].exits), ['driveway']);
  assert.equal(world.canEnter('threshold'), false);
  world.enter('driveway');
  assert.ok(SCENES.driveway.exits.includes('threshold'));
  // The Driveway's top door leads on to the Front Yard (scene 020).
  assert.ok(SCENES.driveway.exits.includes('front-yard'));
  assert.equal(branchesOf('the-driveway').find(branch => branch.id === 'the-steep-hill').scene, 'steep-hill');
  assert.equal(spineRoom('the-front-yard').built, true);
  assert.equal(validateSceneRegistry(), true);
});

test('arriving back on the Driveway from the hill has its own readable transition', () => {
  const text = SCENES.driveway.arrivalTextFrom['steep-hill'];
  assert.ok(text.length > 40);
  assert.notEqual(text, SCENES.driveway.arrivalText);
  const nav = readFileSync(new URL('../src/navigation.js', import.meta.url), 'utf8');
  assert.match(nav, /arrivalTextFrom\?\.\[currentScene\(\)\]/);
  const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
  assert.match(main, /id==='driveway'&&\(from==='steep-hill'\|\|from==='front-yard'\)\)return -31\.5/);
});

test('Steep Hill residents speak only when asked and open no doors', () => {
  const story = createKingdom();
  for (const id of ['hill-cairn', 'hill-goat', 'hill-bell']) {
    const entry = story.meet(id);
    assert.ok(entry.choices.length >= 2);
    for (const choice of entry.choices) {
      const reply = story.answer(id, choice.id);
      assert.ok(reply.text.length > 0);
      assert.equal(reply.destination, undefined, `${id}/${choice.id}`);
    }
    assert.notEqual(story.meet(id).text, entry.text);
  }
  assert.match(story.nextAmbient('steep-hill'), /./);
});

class Object3D {
  constructor(){this.children=[];this.visible=true;this.position={set:(x,y,z)=>Object.assign(this.position,{x,y,z})};this.rotation={};this.scale={set(){}};}
  add(o){if(o.parent)o.parent.children=o.parent.children.filter(child=>child!==o);this.children.push(o);o.parent=this;}
}
class Mesh extends Object3D {constructor(geometry,material){super();this.geometry=geometry;this.material=material;}}
class Value {constructor(...args){this.args=args;}}
const THREE={Group:Object3D,Mesh,BoxGeometry:Value,SphereGeometry:Value,ConeGeometry:Value,CylinderGeometry:Value,
  TorusGeometry:Value,PlaneGeometry:Value,MeshStandardMaterial:Value,MeshBasicMaterial:Value,CanvasTexture:Value,DoubleSide:2};

test('the Steep Hill stage registers real hotspots, one way home, keyboard buttons and safe animation', () => {
  globalThis.document={createElement:()=>({getContext:()=>({fillRect(){},strokeRect(){},fillText(){}})})};
  const palette={stone:1,hedge:2,road:3,dark:4,orange:5,light:6,deep:7};
  const stage=makeSteepHill(THREE,palette);
  const stages=Object.fromEntries(Object.keys(SCENES).map(id=>[id,id==='steep-hill'?stage:{
    group:{visible:false},hotspots:{resident:[{}]},actions:{resident:{type:'notices'}},update(){}
  }]));
  const runtime=createStageRuntime(stages,SCENES);
  assert.equal(stage.group.visible,false);runtime.show('steep-hill');
  assert.equal(stage.group.visible,true);
  const travel=Object.values(stage.actions).filter(a=>a.type==='travel').map(a=>a.destination);
  assert.deepEqual(travel,['driveway']);
  assert.deepEqual(Object.keys(stage.hotspots).sort(),builtControls('steep-hill', SCENES['steep-hill'].controls).sort());
  for(const [name,roots] of Object.entries(stage.hotspots)){
    assert.ok(roots.every(root=>root.parent===stage.group));
    const child=roots[0].children[0]||roots[0];
    assert.deepEqual(runtime.actionFor('steep-hill',child),stage.actions[name]);
  }
  assert.doesNotThrow(()=>runtime.update('steep-hill',42));
  const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
  for(const id of [...SCENES['steep-hill'].controls,'steep-hill-stile'])assert.match(html,new RegExp(`<button id="${id}"`));
  const nav=readFileSync(new URL('../src/navigation.js',import.meta.url),'utf8');
  assert.match(nav,/\['steep-hill-stile','steep-hill'\],\['steep-hill-return','driveway'\]/);
  const ui=readFileSync(new URL('../src/story-ui.js',import.meta.url),'utf8');
  for(const id of ['hill-cairn','hill-goat','hill-bell'])assert.match(ui,new RegExp(`'${id}'`));
  const driveSrc=readFileSync(new URL('../src/scenes/driveway.js',import.meta.url),'utf8');
  assert.match(driveSrc,/'steep-hill-stile': \{ type: 'travel', destination: 'steep-hill' \}/);
});
