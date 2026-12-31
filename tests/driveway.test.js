import { builtExits, builtControls } from './pack-helpers.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createKingdom} from '../src/kingdom.js';
import {SCENES,createSceneManager,validateSceneRegistry} from '../src/scene-manager.js';
import {makeDriveway} from '../src/scenes/driveway.js';
import {createStageRuntime} from '../src/scenes/stage-runtime.js';
import {spineRoom} from '../src/house-spine.js';

test('the Driveway opens off the Gate and returns the same way', () => {
  const world = createSceneManager();
  assert.equal(world.canEnter('driveway'), true);
  world.enter('driveway');
  assert.deepEqual(builtExits(SCENES.driveway.exits), ['threshold', 'steep-hill', 'front-yard']);
  assert.equal(world.canEnter('whisper-hedges'), false);
  world.enter('threshold');
  // The Gate keeps every passage it had.
  for (const id of ['whisper-hedges', 'questionable-keys', 'lost-property']) assert.ok(SCENES.threshold.exits.includes(id));
  assert.equal(spineRoom('the-driveway').scene, 'driveway');
  assert.equal(validateSceneRegistry(), true);
});

test('Driveway residents speak only when asked and open no doors', () => {
  const story = createKingdom();
  for (const id of ['driveway-mailbox', 'silver-cord', 'resting-stone']) {
    const entry = story.meet(id);
    assert.ok(entry.choices.length >= 2);
    for (const choice of entry.choices) {
      const reply = story.answer(id, choice.id);
      assert.ok(reply.text.length > 0);
      assert.equal(reply.destination, undefined, `${id}/${choice.id} must not open a door`);
    }
    assert.notEqual(story.meet(id).text, entry.text);
  }
  assert.match(story.nextAmbient('driveway'), /lamp|gravel|mailbox|Steep Hill|window/);
});

class Object3D {
  constructor(){this.children=[];this.visible=true;this.position={set:(x,y,z)=>Object.assign(this.position,{x,y,z})};this.rotation={};this.scale={set(){}};}
  add(o){if(o.parent)o.parent.children=o.parent.children.filter(child=>child!==o);this.children.push(o);o.parent=this;}
}
class Mesh extends Object3D {constructor(geometry,material){super();this.geometry=geometry;this.material=material;}}
class Value {constructor(...args){this.args=args;}}
const THREE={Group:Object3D,Mesh,BoxGeometry:Value,SphereGeometry:Value,ConeGeometry:Value,CylinderGeometry:Value,
  TorusGeometry:Value,PlaneGeometry:Value,MeshStandardMaterial:Value,MeshBasicMaterial:Value,CanvasTexture:Value,DoubleSide:2};

test('the Driveway stage registers real hotspots, one way home, keyboard buttons and safe animation', () => {
  globalThis.document={createElement:()=>({getContext:()=>({fillRect(){},strokeRect(){},fillText(){}})})};
  const palette={stone:1,hedge:2,road:3,dark:4,orange:5,light:6,deep:7};
  const stage=makeDriveway(THREE,palette);
  const stages=Object.fromEntries(Object.keys(SCENES).map(id=>[id,id==='driveway'?stage:{
    group:{visible:false},hotspots:{resident:[{}]},actions:{resident:{type:'notices'}},update(){}
  }]));
  const runtime=createStageRuntime(stages,SCENES);
  assert.equal(stage.group.visible,false);runtime.show('driveway');
  assert.equal(stage.group.visible,true);
  const travel=Object.values(stage.actions).filter(a=>a.type==='travel').map(a=>a.destination);
  assert.deepEqual(travel.sort(),['front-yard','steep-hill','threshold']);
  assert.deepEqual(Object.keys(stage.hotspots).sort(),builtControls('driveway', SCENES.driveway.controls).sort());
  for(const [name,roots] of Object.entries(stage.hotspots)){
    assert.ok(roots.every(root=>root.parent===stage.group));
    const child=roots[0].children[0]||roots[0];
    assert.deepEqual(runtime.actionFor('driveway',child),stage.actions[name]);
  }
  assert.doesNotThrow(()=>runtime.update('driveway',42));
  const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
  for(const id of [...builtControls('driveway', SCENES.driveway.controls),'driveway-door'])assert.match(html,new RegExp(`<button id="${id}"`));
  const nav=readFileSync(new URL('../src/navigation.js',import.meta.url),'utf8');
  assert.match(nav,/\['driveway-door','driveway'\],\['driveway-return','threshold'\]/);
  assert.match(nav,/\['steep-hill-stile','steep-hill'\]/);
  assert.match(nav,/\['front-yard-door','front-yard'\]/);
  const main=readFileSync(new URL('../src/main.js',import.meta.url),'utf8');
  assert.match(main,/'driveway-door':\{type:'travel',destination:'driveway'\}/);
  const ui=readFileSync(new URL('../src/story-ui.js',import.meta.url),'utf8');
  for(const id of ['driveway-mailbox','silver-cord','resting-stone'])assert.match(ui,new RegExp(`'${id}'`));
});
