import { builtExits, builtControls } from './pack-helpers.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createKingdom} from '../src/kingdom.js';
import {SCENES,createSceneManager,validateSceneRegistry} from '../src/scene-manager.js';
import {makeRockingChair} from '../src/scenes/rocking-chair.js';
import {createStageRuntime} from '../src/scenes/stage-runtime.js';
import {constrainWalk,groundAt} from '../src/walk-bounds.js';
import {spineRoom,branchesOf} from '../src/house-spine.js';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const residents = ['rocking-chair-seat','rocking-chair-tea','rocking-chair-lantern','rocking-chair-flowers','rocking-chair-roots','rocking-chair-valley'];

test('the Rocking Chair is room 026 and connects both ways only with the Front Porch', () => {
  const world=createSceneManager();
  for(const id of ['driveway','front-yard','verandah']){
    assert.equal(world.canEnter('rocking-chair'),false);
    world.enter(id);
  }
  assert.equal(world.canEnter('rocking-chair'),false);
  world.enter('front-porch');
  world.enter('rocking-chair');
  assert.equal(SCENES['rocking-chair'].number,'026');
  assert.deepEqual(builtExits(SCENES['rocking-chair'].exits),['front-porch']);
  assert.deepEqual(Object.entries(SCENES).filter(([,r])=>r.exits.includes('rocking-chair')).map(([id])=>id),['front-porch']);
  world.enter('front-porch');
  assert.deepEqual(branchesOf('the-front-porch').map(b=>[b.id,b.built,b.scene]),[['the-rocking-chair',true,'rocking-chair']]);
  assert.equal(spineRoom('the-terrace').built,true);
  assert.equal(validateSceneRegistry(),true);
  assert.match(SCENES['front-porch'].arrivalTextFrom['rocking-chair'],/Front Porch/);
  assert.match(read('src/main.js'),/id==='front-porch'&&from==='rocking-chair'\)return 1\.6/);
  assert.match(read('README.md'),/026 The Rocking Chair/);
});

test('the Rocking Chair residents answer only when asked and open no doors', () => {
  const story=createKingdom();
  for(const id of residents){
    const entry=story.meet(id);
    assert.ok(entry.choices.length>=2,id);
    for(const choice of entry.choices){
      const reply=story.answer(id,choice.id);
      assert.ok(reply.text.length>0);
      assert.equal(reply.destination,undefined,id+'/'+choice.id);
    }
    assert.notEqual(story.meet(id).text,entry.text);
  }
  assert.match(story.nextAmbient('rocking-chair'),/./);
  assert.match(story.meet('terrace-door').text,/THE TERRACE is open/);
});

class Object3D {
  constructor(){
    this.children=[];this.visible=true;
    this.position={set:(x,y,z)=>Object.assign(this.position,{x,y,z})};
    this.rotation={};
    this.scale={set:(x,y,z)=>Object.assign(this.scale,{x,y,z})};
  }
  add(o){this.children.push(o);o.parent=this;}
}
class Mesh extends Object3D {}
class Value {constructor(...args){this.args=args;}}
const THREE={Group:Object3D,Mesh,BoxGeometry:Value,SphereGeometry:Value,ConeGeometry:Value,CylinderGeometry:Value,
  TorusGeometry:Value,PlaneGeometry:Value,MeshStandardMaterial:Value,MeshBasicMaterial:Value,CanvasTexture:Value,DoubleSide:2};

test('the Rocking Chair has 3D hotspots, keyboard controls, a dismissible intro and a text description', () => {
  globalThis.document={createElement:()=>({getContext:()=>({fillRect(){},strokeRect(){},fillText(){}})})};
  const stage=makeRockingChair(THREE,{orange:5});
  const stages=Object.fromEntries(Object.keys(SCENES).map(id=>[id,id==='rocking-chair'?stage:{
    group:{visible:false},hotspots:{resident:[{}]},actions:{resident:{type:'notices'}},update(){}
  }]));
  const runtime=createStageRuntime(stages,SCENES);
  assert.equal(stage.group.visible,false);
  runtime.show('rocking-chair');
  assert.equal(stage.group.visible,true);
  assert.deepEqual(Object.values(stage.actions).filter(a=>a.type==='travel').map(a=>a.destination),['front-porch']);
  assert.deepEqual(Object.keys(stage.hotspots).sort(),builtControls('rocking-chair', SCENES['rocking-chair'].controls).sort());
  for(const [name,roots] of Object.entries(stage.hotspots)){
    assert.ok(roots.every(root=>root.parent===stage.group));
    assert.deepEqual(runtime.actionFor('rocking-chair',roots[0].children[0]),stage.actions[name]);
  }
  assert.doesNotThrow(()=>runtime.update('rocking-chair',42));
  const html=read('index.html');
  for(const id of [...SCENES['rocking-chair'].controls,'rocking-chair-door']) assert.ok(html.includes('<button id="'+id+'" hidden>'),id);
  assert.match(read('src/navigation.js'),/\['rocking-chair-door','rocking-chair'\],\['rocking-chair-return','front-porch'\]/);
  for(const id of residents) assert.ok(read('src/story-ui.js').includes("'"+id+"'"),id);
  assert.ok(SCENES['rocking-chair'].introText.length>40);
  assert.match(html,/id="scene-intro-close"[^>]*aria-label="Close intro">&times;/);
  assert.match(read('story.css'),/data-scene="rocking-chair"/);
});

test('visitors can walk around the solid furniture of the Rocking Chair', () => {
  assert.equal(groundAt('rocking-chair',{x:0,z:0}),0);
  let p={x:1.5,z:10};
  for(let i=0;i<100;i++)p=constrainWalk('rocking-chair',p,0,-.2);
  assert.ok(p.z< -9.9,'the open walkway reaches the far end');
  for(const [from,dx,dz] of [
    [{x:-1.55,z:4.6},0,-.3],
    [{x:-3.95,z:5.2},0,-.3],
    [{x:3.4,z:5.4},.3,0],
    [{x:4.8,z:8},.3,0],
    [{x:-4.9,z:8},-.3,0],
    [{x:0,z:12.5},0,.3],
    [{x:0,z:-12.8},0,-.3]
  ]) assert.deepEqual(constrainWalk('rocking-chair',from,dx,dz),from);
  assert.deepEqual(constrainWalk('rocking-chair',{x:0,z:10},0,0),{x:0,z:10});
  assert.deepEqual(constrainWalk('front-porch',{x:0,z:1.6},0,0),{x:0,z:1.6});
});
