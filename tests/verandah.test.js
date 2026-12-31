import { builtExits, builtControls } from './pack-helpers.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createKingdom} from '../src/kingdom.js';
import {SCENES,createSceneManager,validateSceneRegistry} from '../src/scene-manager.js';
import {makeVerandah} from '../src/scenes/verandah.js';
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

test('the Verandah is the Front Yard\'s next spine scene and its only way back is to the Front Yard', () => {
  const world = createSceneManager();
  world.enter('driveway');
  assert.equal(world.canEnter('verandah'), false, 'not reachable from the Driveway');
  world.enter('front-yard');
  assert.equal(world.canEnter('verandah'), true);
  world.enter('verandah');
  assert.equal(SCENES.verandah.number, '023');
  assert.deepEqual(builtExits(SCENES.verandah.exits), ['front-yard', 'waiting-porch', 'front-porch']);
  assert.equal(world.canEnter('waiting-porch'), true, 'its branch, the Waiting Porch, opens off the Verandah');
  assert.equal(world.canEnter('driveway'), false);
  assert.equal(world.canEnter('sundial'), false);
  assert.equal(world.canEnter('lay-in-the-sun'), false);
  world.enter('front-yard');
  assert.equal(nextAlongSpine('the-front-yard').id, 'the-verandah');
  assert.equal(nextAlongSpine('the-verandah').id, 'the-front-porch');
  assert.equal(spineRoom('the-verandah').built, true);
  assert.equal(spineRoom('the-verandah').scene, 'verandah');
  // Its branch, the Waiting Porch, is built, and so is the next spine room, the Front Porch.
  assert.deepEqual(branchesOf('the-verandah').map(branch => [branch.id, branch.built, branch.scene]), [['the-waiting-porch', true, 'waiting-porch']]);
  assert.equal(spineRoom('the-front-porch').built, true);
  assert.equal(spineRoom('the-front-porch').scene, 'front-porch');
  assert.equal(SCENES['front-porch'].number, '025');
  assert.equal(validateSceneRegistry(), true);
});

test('arriving back in the Front Yard from the Verandah has its own readable transition and lands at the far end', () => {
  const text = SCENES['front-yard'].arrivalTextFrom.verandah;
  assert.ok(text.length > 40);
  assert.notEqual(text, SCENES['front-yard'].arrivalText);
  assert.notEqual(text, SCENES['front-yard'].arrivalTextFrom.sundial);
  assert.notEqual(text, SCENES['front-yard'].arrivalTextFrom['lay-in-the-sun']);
  assert.ok(SCENES.verandah.arrivalText.length > 40);
  assert.equal(SCENES.verandah.introText, undefined, 'a spine scene, so no standing intro card, like the other spine scenes');
  const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
  assert.match(main, /id==='front-yard'&&from==='verandah'\)return -19/);
});

test('Verandah residents speak only when asked and open no doors', () => {
  const story = createKingdom();
  for (const id of ['verandah-swing', 'verandah-lantern', 'verandah-mat']) {
    const entry = story.meet(id);
    assert.ok(entry.choices.length >= 2);
    for (const choice of entry.choices) {
      const reply = story.answer(id, choice.id);
      assert.ok(reply.text.length > 0);
      assert.equal(reply.destination, undefined, `${id}/${choice.id} must not open a door`);
    }
    assert.notEqual(story.meet(id).text, entry.text);
  }
  assert.match(story.nextAmbient('verandah'), /./);
});

test('the Verandah stage registers real hotspots, one way home, keyboard buttons and safe animation', () => {
  globalThis.document={createElement:()=>({getContext:()=>({fillRect(){},strokeRect(){},fillText(){}})})};
  const palette={stone:1,hedge:2,road:3,dark:4,orange:5,light:6,deep:7};
  const stage=makeVerandah(THREE,palette);
  const stages=Object.fromEntries(Object.keys(SCENES).map(id=>[id,id==='verandah'?stage:{
    group:{visible:false},hotspots:{resident:[{}]},actions:{resident:{type:'notices'}},update(){}
  }]));
  const runtime=createStageRuntime(stages,SCENES);
  assert.equal(stage.group.visible,false);runtime.show('verandah');
  assert.equal(stage.group.visible,true);
  const travel=Object.values(stage.actions).filter(a=>a.type==='travel').map(a=>a.destination);
  assert.deepEqual(travel,['front-porch','waiting-porch','front-yard']);
  assert.equal(stage.actions['waiting-porch-door'].destination, 'waiting-porch');
  assert.deepEqual(Object.keys(stage.hotspots).sort(),builtControls('verandah', SCENES.verandah.controls).sort());
  for(const [name,roots] of Object.entries(stage.hotspots)){
    assert.ok(roots.every(root=>root.parent===stage.group));
    const child=roots[0].children[0]||roots[0];
    assert.deepEqual(runtime.actionFor('verandah',child),stage.actions[name]);
  }
  assert.doesNotThrow(()=>runtime.update('verandah',42));
  const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
  for(const id of [...SCENES.verandah.controls,'verandah-door'])assert.match(html,new RegExp(`<button id="${id}"`));
  assert.match(html,/<button id="verandah-door" hidden>Through the gate, to the Verandah →<\/button>/);
  const nav=readFileSync(new URL('../src/navigation.js',import.meta.url),'utf8');
  assert.match(nav,/\['verandah-door','verandah'\],\['verandah-return','front-yard'\]/);
  const ui=readFileSync(new URL('../src/story-ui.js',import.meta.url),'utf8');
  for(const id of ['verandah-swing','verandah-lantern','verandah-mat'])assert.match(ui,new RegExp(`'${id}'`));
  assert.doesNotMatch(ui, /'front-porch-door'/);
  const verandahSrc=readFileSync(new URL('../src/scenes/verandah.js',import.meta.url),'utf8');
  assert.match(verandahSrc,/'front-porch-door': \{ type: 'travel', destination: 'front-porch' \}/);
  assert.match(verandahSrc,/\['THE FRONT PORCH', 'COME IN'\]/);
  assert.doesNotMatch(verandahSrc,/NOT YET/);
  const yardSrc=readFileSync(new URL('../src/scenes/front-yard.js',import.meta.url),'utf8');
  assert.match(yardSrc,/\['THE VERANDAH', 'WALK ON IN'\]/);
  assert.doesNotMatch(yardSrc,/NOT YET/);
});
