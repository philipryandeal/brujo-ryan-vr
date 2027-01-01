import * as THREE from 'three';
import {makeLongWay} from './scenes/long-way.js';
import {constrainWalk,groundAt} from './walk-bounds.js';
import {VRButton} from 'three/addons/webxr/VRButton.js';
import {createXRInput,pickFrameRate} from './xr-input.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {mergeStaticStage} from './merge-static.js';
import {openStory, openNotices, registerWorldStart} from './story-ui.js';
import {currentScene, onSceneEnter, goToScene} from './navigation.js';
import {SCENES} from './scene-manager.js';
import {createStageRuntime} from './scenes/stage-runtime.js';
import {makeWhisperHedges} from './scenes/whisper-hedges.js';
import {makeCountingHouse} from './scenes/counting-house.js';
import {makeRiverHouse} from './scenes/river-house.js';
import {makeUnnecessaryDoors} from './scenes/unnecessary-doors.js';
import {makeOracleRoom} from './scenes/oracle-room.js';
import {makeShoggothMoat} from './scenes/shoggoth-moat.js';
import {makeKamidana} from './scenes/kamidana.js';
import {makeQuestionableKeys} from './scenes/questionable-keys.js';
import {makeWaitingHall} from './scenes/waiting-hall.js';
import {makeHeartTree} from './scenes/heart-tree.js';
import {makeLostProperty} from './scenes/lost-property.js';
import {makeWeatherCloset} from './scenes/weather-closet.js';
import {makeHushingStair} from './scenes/hushing-stair.js';
import {makeSluice} from './scenes/sluice.js';
import {makeTopiaryParlour} from './scenes/topiary-parlour.js';
import {makeDriveway} from './scenes/driveway.js';
import {makeSteepHill} from './scenes/steep-hill.js';
import {makeFrontYard} from './scenes/front-yard.js';
import {makeSundial} from './scenes/sundial.js';
import {makeLayInTheSun} from './scenes/lay-in-the-sun.js';
import {makeVerandah} from './scenes/verandah.js';
import {makeWaitingPorch} from './scenes/waiting-porch.js';
import {makeFrontPorch} from './scenes/front-porch.js';
import {makeRockingChair} from './scenes/rocking-chair.js';
import {ROOM_PACKS, CONNECTED_PACKS, PACK_DOORS} from './room-packs.js';

const stage=document.getElementById('stage');
const scene=new THREE.Scene();scene.background=new THREE.Color(0x476f95);scene.fog=new THREE.FogExp2(0x476f95,.017);
const camera=new THREE.PerspectiveCamera(75,innerWidth/innerHeight,.1,160);camera.position.set(0,1.65,10);camera.lookAt(0,2,-10);
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.75));renderer.xr.enabled=true;
renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;
stage.appendChild(renderer.domElement);renderer.shadowMap.enabled=false;
const V={dark:0x303636,stone:0x303636,road:0x7d6b57,hedge:0x495a58,light:0xb9f3a4,orange:0xff5e1f,deep:0x303636};
const mat=(color,extra={})=>new THREE.MeshStandardMaterial({color,...extra});
const stone=mat(V.stone,{roughness:.95}),road=mat(V.road,{roughness:1}),dark=mat(V.dark),hedge=mat(V.hedge,{emissive:V.hedge,emissiveIntensity:.38}),orange=mat(V.orange,{emissive:V.orange,emissiveIntensity:1.2}),light=mat(V.light,{emissive:0xb9f3a4,emissiveIntensity:.4}),black=mat(V.deep);
scene.add(new THREE.HemisphereLight(V.light,0x303636,2.3));const moon=new THREE.DirectionalLight(0xb9f3a4,2);moon.position.set(-9,19,4);scene.add(moon);
const torch=new THREE.PointLight(V.orange,70,29);torch.position.set(0,5,-9);scene.add(torch);
function box(x,y,z,w,h,d,m){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);scene.add(o);return o}
function orb(x,y,z,r,m){const o=new THREE.Mesh(new THREE.SphereGeometry(r,12,10),m);o.position.set(x,y,z);scene.add(o);return o}
function cone(x,y,z,r,h,m){const o=new THREE.Mesh(new THREE.ConeGeometry(r,h,7),m);o.position.set(x,y,z);scene.add(o);return o}
function tube(x,y,z,r,h,m){const o=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,8),m);o.position.set(x,y,z);scene.add(o);return o}
box(0,-.22,-10,36,.45,55,road);
for(let i=0;i<17;i++){const z=9-i*2.4;box(-7,2,z,1,4.3,2.1,hedge);box(7,2,z,1,4.3,2.1,hedge);if(i%3===0){cone(-7,5,z,1.3,2.7,light);cone(7,5,z,1.3,2.7,light)}}
for(let i=0;i<12;i++){const z=7-i*2.4;box(-2.5,0.02,z,.18,.04,.9,orange);box(2.5,.02,z,.18,.04,.9,orange)}
// The Orange Gate stands open: both leaves swung back against the posts,
// so the way through still reads open at first sight. The Whisper Hedges
// remain a living exit. On the far side, the Driveway door stands ajar.
box(-4,3.5,-14,2,7.4,2,stone);box(4,3.5,-14,2,7.4,2,stone);box(0,7.2,-14,10,1.5,2,stone);
box(0,8.1,-14,.9,.25,1.2,orange);for(let s of [-1,1]){for(let y=1;y<6.6;y+=1.25){orb(s*4.9,y,-12.8,.18,orange)}}
const gate=new THREE.Group();scene.add(gate);
for(const s of [-1,1]){
  const hinge=new THREE.Group();hinge.position.set(s*2.95,0,-13.9);hinge.rotation.y=-s*1.85;gate.add(hinge);
  const leaf=new THREE.Mesh(new THREE.BoxGeometry(2.95,5.2,.25),black);leaf.position.set(-s*1.475,2.6,0);hinge.add(leaf);
  for(const bx of [.35,1.3,2.25]){const bar=new THREE.Mesh(new THREE.BoxGeometry(.10,5.1,.13),orange);bar.position.set(-s*bx,2.6,.19);hinge.add(bar)}
  const cross=new THREE.Mesh(new THREE.BoxGeometry(2.9,.16,.2),stone);cross.position.set(-s*1.45,2.3,.34);hinge.add(cross);
}
orb(0,6.3,-13.35,.6,orange);
const arch=box(0,7.3,-12.7,7,.7,.3,dark);
const greeting=new THREE.Group();scene.add(greeting);
// Goblin booth to the left
box(-5.4,.65,-6.5,2.3,1.3,1.7,dark);box(-5.4,1.5,-6.5,2.7,.28,1.9,stone);
const goblin=new THREE.Group();goblin.position.set(-5.35,1.83,-6.35);scene.add(goblin);
// Sign textures drawn at double resolution, smoothed when a sign is seen at an angle.
function crispSignTexture(canvas){const t=new THREE.CanvasTexture(canvas);t.anisotropy=8;return t}
// Draws one line of sign lettering, shrinking it as far as needed to stay inside the orange border
// whatever font the visitor's computer uses for Georgia (some fallback serifs are much wider).
const SIGN_TEXT_WIDTH=440;
function fitSignText(ctx,text,y){let size=50;ctx.font='bold '+size+'px Georgia';while(size>16&&ctx.measureText&&ctx.measureText(text).width>SIGN_TEXT_WIDTH){size-=1;ctx.font='bold '+size+'px Georgia'}ctx.fillText(text,256,y,SIGN_TEXT_WIDTH)}
// A physical noticeboard makes goblin bureaucracy part of the scenery.
const noticeCanvas=document.createElement('canvas');noticeCanvas.width=512;noticeCanvas.height=256;
const nc=noticeCanvas.getContext('2d');nc.fillStyle='#303636';nc.fillRect(0,0,512,256);
nc.strokeStyle='#FF5E1F';nc.lineWidth=18;nc.strokeRect(12,12,488,232);
nc.fillStyle='#ffffff';nc.font='bold 55px Georgia';nc.textAlign='center';
nc.fillText('GOBLIN',256,112);nc.fillText('NOTICES',256,181);
const noticeBoard=new THREE.Mesh(new THREE.PlaneGeometry(2.6,1.3),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(noticeCanvas),side:THREE.DoubleSide}));
noticeBoard.position.set(-3.05,2.7,-6.2);scene.add(noticeBoard);
function part(parent,geo,material,x,y,z){const o=new THREE.Mesh(geo,material);o.position.set(x,y,z);parent.add(o);return o}
part(goblin,new THREE.SphereGeometry(.38,12,8),light,0,.32,0);
part(goblin,new THREE.ConeGeometry(.3,.63,5),dark,0,.84,0);
for(let x of [-.3,.3]){part(goblin,new THREE.ConeGeometry(.17,.48,5),light,x,.38,0);part(goblin,new THREE.SphereGeometry(.075,8,6),black,x/2,.38,.34)}
// Faerie lantern to the right
const faerie=new THREE.Group();faerie.position.set(5,2.5,-6);scene.add(faerie);
part(faerie,new THREE.SphereGeometry(.29,14,9),orange,0,0,0);
for(let s of [-1,1]){const wing=part(faerie,new THREE.SphereGeometry(.36,10,7),mat(V.light,{transparent:true,opacity:.42,side:THREE.DoubleSide}),s*.42,.12,0);wing.scale.set(.7,1.65,.28)}
for(let i=0;i<7;i++){const t=i/7*Math.PI*2;orb(5+Math.sin(t)*1.2,1.2+(i%3)*.7,-6+Math.cos(t)*.7,.12,orange)}
// Distant orange tree beacon, still visible over the Driveway door
tube(0,1,-23,.36,3.5,stone);cone(0,5.5,-23,2,5,light);orb(0,6,-23,.48,orange);
// Tiny floating sprites
const sprites=[];for(let i=0;i<48;i++){let x=Math.sin(i*31.13)*7,z=-2-(i*13%22),y=1.2+i%5;
const s=orb(x,y,z,.038+(i%3)*.02,i%3===0?orange:light);s.userData.keep=true;sprites.push({mesh:s,y,phase:i*.8})}
// Nettle's lodge sits behind his booth. He remains on duty at the Gate.
const lodgeDoor=new THREE.Group();lodgeDoor.position.set(-5.4,0,-8.35);scene.add(lodgeDoor);
function lodgePart(geo,material,x,y,z){const o=new THREE.Mesh(geo,material);o.position.set(x,y,z);lodgeDoor.add(o);return o}
lodgePart(new THREE.BoxGeometry(.35,4.4,.5),stone,-1.4,2.2,0);
lodgePart(new THREE.BoxGeometry(.35,4.4,.5),stone,1.4,2.2,0);
lodgePart(new THREE.BoxGeometry(3.2,.35,.5),orange,0,4.5,0);
lodgePart(new THREE.BoxGeometry(2.5,4.2,.18),dark,0,2.1,0);
const lodgeCanvas=document.createElement('canvas');lodgeCanvas.width=1024;lodgeCanvas.height=512;
const lc=lodgeCanvas.getContext('2d');lc.scale?.(2,2);lc.fillStyle='#303636';lc.fillRect(0,0,512,256);
lc.strokeStyle='#FF5E1F';lc.lineWidth=12;lc.strokeRect(8,8,496,240);
lc.fillStyle='#FFFFFF';lc.textAlign='center';lc.font='bold 50px Georgia';
fitSignText(lc,'KEEPER',110);fitSignText(lc,'AFTER HOURS',168);
const lodgeSign=new THREE.Mesh(new THREE.PlaneGeometry(3.2,1.4),new THREE.MeshBasicMaterial({map:crispSignTexture(lodgeCanvas),side:THREE.DoubleSide}));
lodgeSign.position.set(0,5.55,.15);lodgeDoor.add(lodgeSign);
// Biscuit's hatch sits behind Mothlight: the Lost Property Office (Scene 014).
const lostHatch=new THREE.Group();lostHatch.position.set(5.4,0,-8.35);scene.add(lostHatch);
function hatchPart(geo,material,x,y,z){const o=new THREE.Mesh(geo,material);o.position.set(x,y,z);lostHatch.add(o);return o}
hatchPart(new THREE.BoxGeometry(.35,3.6,.5),stone,-1.2,1.8,0);
hatchPart(new THREE.BoxGeometry(.35,3.6,.5),stone,1.2,1.8,0);
hatchPart(new THREE.BoxGeometry(2.8,.35,.5),orange,0,3.7,0);
hatchPart(new THREE.BoxGeometry(2.1,3.4,.18),dark,0,1.7,0);
hatchPart(new THREE.BoxGeometry(1.2,.12,.22),orange,0,2.4,.05);
const hatchCanvas=document.createElement('canvas');hatchCanvas.width=1024;hatchCanvas.height=512;
const hc=hatchCanvas.getContext('2d');hc.scale?.(2,2);hc.fillStyle='#303636';hc.fillRect(0,0,512,256);
hc.strokeStyle='#FF5E1F';hc.lineWidth=12;hc.strokeRect(8,8,496,240);
hc.fillStyle='#FFFFFF';hc.textAlign='center';hc.font='bold 50px Georgia';
fitSignText(hc,'LOST PROPERTY',110);fitSignText(hc,'FEES APPLY',168);
const hatchSign=new THREE.Mesh(new THREE.PlaneGeometry(2.8,1.3),new THREE.MeshBasicMaterial({map:crispSignTexture(hatchCanvas),side:THREE.DoubleSide}));
hatchSign.position.set(0,4.6,.15);lostHatch.add(hatchSign);
// Beyond the open Orange Gate, the Driveway door stands ajar: the road is awake.
const drivewayDoor=new THREE.Group();drivewayDoor.position.set(0,0,-18.5);scene.add(drivewayDoor);
function drivewayPart(geo,material,x,y,z){const o=new THREE.Mesh(geo,material);o.position.set(x,y,z);drivewayDoor.add(o);return o}
drivewayPart(new THREE.BoxGeometry(7.2,5.4,.5),stone,0,2.5,0);
drivewayPart(new THREE.BoxGeometry(.4,4.6,.55),stone,-1.5,2.2,.06);
drivewayPart(new THREE.BoxGeometry(.4,4.6,.55),stone,1.5,2.2,.06);
drivewayPart(new THREE.BoxGeometry(3.4,.4,.55),orange,0,4.6,.06);
// Road-light shows through the gap; the door itself has swung back on its hinge.
drivewayPart(new THREE.PlaneGeometry(2.6,4.4),mat(V.light,{emissive:V.light,emissiveIntensity:.55}),0,2.2,.3);
const drivewayLeaf=new THREE.Group();drivewayLeaf.position.set(-1.3,0,.3);drivewayLeaf.rotation.y=1.15;drivewayDoor.add(drivewayLeaf);
{const leaf=new THREE.Mesh(new THREE.BoxGeometry(2.6,4.4,.22),dark);leaf.position.set(1.3,2.2,0);drivewayLeaf.add(leaf)}
const drivewayCanvas=document.createElement('canvas');drivewayCanvas.width=1024;drivewayCanvas.height=512;
const dc=drivewayCanvas.getContext('2d');dc.scale?.(2,2);dc.fillStyle='#303636';dc.fillRect(0,0,512,256);
dc.strokeStyle='#FF5E1F';dc.lineWidth=12;dc.strokeRect(8,8,496,240);
dc.fillStyle='#FFFFFF';dc.textAlign='center';dc.font='bold 50px Georgia';
fitSignText(dc,'THE DRIVEWAY',110);fitSignText(dc,'THE ROAD IS AWAKE',168);
const drivewaySign=new THREE.Mesh(new THREE.PlaneGeometry(3.2,1.4),new THREE.MeshBasicMaterial({map:crispSignTexture(drivewayCanvas),side:THREE.DoubleSide}));
drivewaySign.position.set(0,5.55,.28);drivewayDoor.add(drivewaySign);
// Scene 001 becomes one stage set; scene 002 follows a reusable scene contract.
const thresholdGroup=new THREE.Group();
for(const item of [...scene.children])if(!item.isLight)thresholdGroup.add(item);
scene.add(thresholdGroup);
const whisperHedges=makeWhisperHedges(THREE,V);scene.add(whisperHedges.group);
const countingHouse=makeCountingHouse(THREE,V);scene.add(countingHouse.group);
const riverHouse=makeRiverHouse(THREE,V);scene.add(riverHouse.group);
const unnecessaryDoors=makeUnnecessaryDoors(THREE,V);scene.add(unnecessaryDoors.group);
const oracleRoom=makeOracleRoom(THREE,V);scene.add(oracleRoom.group);
const shoggothMoat=makeShoggothMoat(THREE,V);scene.add(shoggothMoat.group);
const kamidana=makeKamidana(THREE,V);scene.add(kamidana.group);
const longWay=makeLongWay(THREE,V);scene.add(longWay.group);
const questionableKeys=makeQuestionableKeys(THREE,V);scene.add(questionableKeys.group);
const waitingHall=makeWaitingHall(THREE,V);scene.add(waitingHall.group);
const heartTree=makeHeartTree(THREE,V);scene.add(heartTree.group);
const lostProperty=makeLostProperty(THREE,V);scene.add(lostProperty.group);
const weatherCloset=makeWeatherCloset(THREE,V);scene.add(weatherCloset.group);
const hushingStair=makeHushingStair(THREE,V);scene.add(hushingStair.group);
const sluice=makeSluice(THREE,V);scene.add(sluice.group);
const topiaryParlour=makeTopiaryParlour(THREE,V);scene.add(topiaryParlour.group);
const driveway=makeDriveway(THREE,V);scene.add(driveway.group);
const steepHill=makeSteepHill(THREE,V);scene.add(steepHill.group);
const frontYard=makeFrontYard(THREE,V);scene.add(frontYard.group);
const sundial=makeSundial(THREE,V);scene.add(sundial.group);
const layInTheSun=makeLayInTheSun(THREE,V);scene.add(layInTheSun.group);
const verandah=makeVerandah(THREE,V);scene.add(verandah.group);
const waitingPorch=makeWaitingPorch(THREE,V);scene.add(waitingPorch.group);
const frontPorch=makeFrontPorch(THREE,V);scene.add(frontPorch.group);
const rockingChair=makeRockingChair(THREE,V);scene.add(rockingChair.group);
// Scene 001 is legacy geometry adapted to the same contract as contributed scenes.
// Once a new scene is reviewed, the steward registers its stage here and its
// metadata in scene-manager.js; the interaction and navigation engines stay put.
const stageSet={
  threshold: {
    group:thresholdGroup,
    hotspots:{goblin:[goblin],faerie:[faerie],gate:[gate],notices:[noticeBoard],'key-lodge-entry':[lodgeDoor],'lost-property-entry':[lostHatch],'driveway-door':[drivewayDoor]},
    actions:{
      goblin:{type:'story',id:'goblin'},
      faerie:{type:'story',id:'faerie'},
      gate:{type:'story',id:'gate'},
      notices:{type:'notices'},
      'key-lodge-entry':{type:'travel',destination:'questionable-keys'},
      'lost-property-entry':{type:'travel',destination:'lost-property'},
      'driveway-door':{type:'travel',destination:'driveway'}
    },
    update(){}
  },
  'whisper-hedges':whisperHedges,
  'counting-house':countingHouse,
  'river-house':riverHouse,
  'unnecessary-doors':unnecessaryDoors,
  'oracle-room':oracleRoom,
  'shoggoth-moat':shoggothMoat,
  'long-way':longWay,
  kamidana:kamidana,
  'questionable-keys':questionableKeys,
  'waiting-hall':waitingHall,
  'heart-tree':heartTree,
  'lost-property':lostProperty,
  'weather-closet':weatherCloset,
  'hushing-stair':hushingStair,
  sluice,
  'topiary-parlour':topiaryParlour,
  driveway,
  'steep-hill':steepHill,
  'front-yard':frontYard,
  sundial,
  'lay-in-the-sun':layInTheSun,
  verandah,
  'waiting-porch':waitingPorch,
  'front-porch':frontPorch,
  'rocking-chair':rockingChair
};
// Room packs bring their own stages (see BUILDERS.md). Only connected rooms join the walked world.
for(const room of ROOM_PACKS.filter(r=>SCENES[r.id])){
  const stage=room.makeStage(THREE,V);
  scene.add(stage.group);
  stageSet[room.id]=stage;
  // In a backstage review look at a waiting room, a way home that leads to an unbuilt room leads to the Gate instead.
  for(const [name,action] of Object.entries(stage.actions)){
    if(action?.type==='travel'&&!SCENES[action.destination]&&SCENES[room.id].exits.includes('threshold'))stage.actions[name]={...action,destination:'threshold'};
  }
}
// A door a pack opens in an older room: reuse that room's closed door, or stand a plain doorway where the pack says.
for(const door of PACK_DOORS){
  const host=stageSet[door.in];
  if(!host)continue;
  if(door.reuse){
    if(host.hotspots[door.reuse])host.actions[door.reuse]={type:'travel',destination:door.to};
    continue;
  }
  const [x,y,z]=door.at||[3,0,-8];
  const frame=new THREE.Group();frame.position.set(x,y,z);frame.rotation.y=door.turn||0;
  const trim=new THREE.MeshStandardMaterial({color:0x7d6b57,roughness:.9});
  const leaf=new THREE.MeshStandardMaterial({color:0x303636,roughness:.9});
  const glow=new THREE.MeshStandardMaterial({color:0xff5e1f,emissive:0xff5e1f,emissiveIntensity:.8});
  for(const side of [-1,1]){const post=new THREE.Mesh(new THREE.BoxGeometry(.22,3.4,.24),trim);post.position.set(side*1.05,1.7,0);frame.add(post)}
  const lintel=new THREE.Mesh(new THREE.BoxGeometry(2.32,.24,.26),glow);lintel.position.set(0,3.45,0);frame.add(lintel);
  const panel=new THREE.Mesh(new THREE.BoxGeometry(1.9,3.2,.12),leaf);panel.position.set(0,1.6,0);frame.add(panel);
  host.group.add(frame);
  host.hotspots[door.button.id]=[frame];
  host.actions[door.button.id]={type:'travel',destination:door.to};
}
// Lighter rooms for headsets: pieces that never move and share a material become one piece (see merge-static.js).
// The Gate's floating sprites move from the render loop below, so they are marked to stay apart.
for(const stage of Object.values(stageSet)){try{mergeStaticStage(THREE,mergeGeometries,stage)}catch(error){console.warn('Left a room unjoined:',error)}}
// Check the joined world, older rooms and room packs together.
const stages=createStageRuntime(stageSet,SCENES);
// A backstage review look can start in a room other than the Gate.
if(currentScene()!=='threshold')stages.show(currentScene());
const raycaster=new THREE.Raycaster(),mouse=new THREE.Vector2();
// In the headset the visitor stands on a rig that the Labyrinth moves: into each room, by teleport and by snap turns.
// On the flat page the rig stays at the origin, so the desktop camera works exactly as before.
const rig=new THREE.Group();rig.add(camera);scene.add(rig);
const useAction=action=>{
  if(action?.type==='story')openStory(action.id);
  else if(action?.type==='notices')openNotices();
  else if(action?.type==='travel')goToScene(action.destination);
};
const xr=createXRInput({THREE,renderer,scene,camera,rig,stages,currentScene,onAction:useAction,constrainWalk,groundAt,
  dialogue:document.getElementById('dialogue'),dismiss:document.getElementById('dismiss'),
  veil:document.getElementById('scene-veil'),veilText:document.getElementById('scene-veil-text'),
  reducedMotion:()=>Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)});
// Coming over the stile from the Steep Hill, or back through the Front Yard gate, you land at the top of the Driveway.
// Coming back out of the Verandah, you land at the far end of the Front Yard, by its gate.
// Coming back out of the Waiting Porch, you land on the Verandah by its side doorway, near the far end.
function startZ(id,from){
  if(id==='driveway'&&(from==='steep-hill'||from==='front-yard'))return -31.5;
  if(id==='front-yard'&&from==='verandah')return -19;
  if(id==='verandah'&&from==='waiting-porch')return -9;
  if(id==='verandah'&&from==='front-porch')return -14;
  if(id==='front-porch'&&from==='rocking-chair')return 1.6;
  for(const room of ROOM_PACKS){
    if(id===room.home?.scene&&from===room.id&&typeof room.home.returnZ==='number')return room.home.returnZ;
    if(id===room.id&&typeof room.startZ==='number')return room.startZ;
  }
  if(id==='oracle-room')return 6.5;
  if(id==='kamidana')return 4.2;
  return 10;
}
let lastScene=currentScene();
const enterScene=id=>{
  const from=lastScene;lastScene=id;
  stages.show(id);
  scene.background.setHex(SCENES[id].appearance.background);
  // The Rocking Chair looks out over a bright valley; other rooms keep their usual haze.
  const packRoom=ROOM_PACKS.find(room=>room.id===id);
  scene.fog.color.setHex(packRoom?.fog?.color??(id==='rocking-chair'?0xa9d8f2:0x476f95));
  scene.fog.density=packRoom?.fog?.density??(id==='rocking-chair'?.008:.017);
  torch.color.setHex(SCENES[id].appearance.torch);
  const sz=startZ(id,from);xr.arrive(id,{x:0,z:sz});
  // In the headset the camera holds the real head pose, which the arrival is worked out from: leave it alone.
  if(!renderer.xr.isPresenting){camera.position.set(0,1.65+groundAt(id,{x:0,z:sz}),sz);yaw=0;pitch=0;camera.rotation.set(0,0,0);camera.lookAt(0,2+groundAt(id,{x:0,z:sz}),sz>-20?-10:-45);}
  document.getElementById('reset').textContent=SCENES[id].appearance.resetLabel;
};
onSceneEnter(enterScene);
let yaw=0,pitch=0,dragging=false,lastX=0,lastY=0,moved=false;const canvas=renderer.domElement;
// A direct ?review= link starts in its room without a scene transition, so give it the same
// starting position, look, light and reset label as arriving through a door.
if(currentScene()!=='threshold')enterScene(currentScene());
canvas.addEventListener('pointerdown',e=>{dragging=true;moved=false;lastX=e.clientX;lastY=e.clientY;canvas.setPointerCapture(e.pointerId)});
canvas.addEventListener('pointermove',e=>{if(!dragging||renderer.xr.isPresenting)return;const dx=e.clientX-lastX,dy=e.clientY-lastY;lastX=e.clientX;lastY=e.clientY;if(Math.abs(dx)+Math.abs(dy)>2)moved=true;yaw-=dx*.004;pitch=Math.max(-.95,Math.min(.95,pitch-dy*.004));camera.rotation.set(pitch,yaw,0,'YXZ')});
canvas.addEventListener('pointerup',e=>{
  dragging=false;
  if(moved||renderer.xr.isPresenting)return;
  mouse.x=e.clientX/innerWidth*2-1;
  mouse.y=-(e.clientY/innerHeight)*2+1;
  raycaster.setFromCamera(mouse,camera);
  const id=currentScene();
  const hits=raycaster.intersectObjects(stages.roots(id),true);
  if(!hits.length)return;
  useAction(stages.actionFor(id,hits[0].object));
});
document.getElementById('reset').onclick=()=>{yaw=0;pitch=0;camera.position.set(0,1.65,startZ(currentScene()));camera.rotation.set(0,0,0);camera.lookAt(0,2,-10)};
const keys=new Set();
addEventListener('keydown',e=>{
 if(['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName))return;
 const key=e.key.toLowerCase();
 if(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright'].includes(key)){keys.add(key);e.preventDefault()}
});
addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));
addEventListener('blur',()=>keys.clear());
function walk(dt){
 if(!started||renderer.xr.isPresenting||!document.getElementById('dialogue').hidden)return;
 let forward=Number(keys.has('w')||keys.has('arrowup'))-Number(keys.has('s')||keys.has('arrowdown'));
 let side=Number(keys.has('d')||keys.has('arrowright'))-Number(keys.has('a')||keys.has('arrowleft'));
 const length=Math.hypot(forward,side);if(!length)return;
 forward/=length;side/=length;
 const speed=3.7*dt;
 const dx=(-Math.sin(yaw)*forward+Math.cos(yaw)*side)*speed;
 const dz=(-Math.cos(yaw)*forward-Math.sin(yaw)*side)*speed;
 const next=constrainWalk(currentScene(),camera.position,dx,dz);
 camera.position.x=next.x;camera.position.z=next.z;
}
let audio=null,soundEnabled=true,started=false;
function makeAudio(){if(audio)return;const AudioContext=window.AudioContext||window.webkitAudioContext;if(!AudioContext)return;const ctx=new AudioContext(),master=ctx.createGain();master.gain.value=.13;master.connect(ctx.destination);audio={ctx,master};}
function snore(){if(!audio||!soundEnabled)return false;const {ctx,master}=audio;if(ctx.state==='suspended')ctx.resume();const now=ctx.currentTime;const osc=ctx.createOscillator(),gain=ctx.createGain();osc.type='sawtooth';osc.frequency.setValueAtTime(56,now);osc.frequency.exponentialRampToValueAtTime(31,now+1.9);gain.gain.setValueAtTime(.001,now);gain.gain.exponentialRampToValueAtTime(.3,now+.5);gain.gain.exponentialRampToValueAtTime(.001,now+2.6);osc.connect(gain).connect(master);osc.start(now);osc.stop(now+2.7);return true}
const prefersReducedMotion=()=>window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
document.getElementById('sound').onclick=()=>{soundEnabled=!soundEnabled;document.getElementById('sound').textContent=soundEnabled?'Sound: On':'Sound: Off';if(soundEnabled)makeAudio()};
registerWorldStart(()=>{started=true;makeAudio();audio?.ctx.resume()});
// No unsupported-VR warning on desktop. Show entry only on compatible headsets.
if(navigator.xr?.isSessionSupported){
 navigator.xr.isSessionSupported('immersive-vr').then(supported=>{
  if(!supported)return;
  const btn=VRButton.createButton(renderer,{optionalFeatures:['hand-tracking']});btn.style.bottom='85px';btn.style.background='#495A58';btn.style.border='1px solid #FF5E1F';document.body.appendChild(btn);
 }).catch(()=>{});
}
renderer.xr.addEventListener('sessionstart',()=>{const t=document.getElementById('threshold');t.hidden=true;t.style.display='none';document.querySelector('.controls').hidden=true;document.getElementById('hint').hidden=true;started=true;makeAudio();const id=currentScene();xr.arrive(id,{x:0,z:startZ(id)});
 // Ask for a smoother frame rate than the browser's default, where the headset offers one (Quest Browser 16.4 and later).
 const session=renderer.xr.getSession(),rate=pickFrameRate(session?.supportedFrameRates);if(rate&&rate!==session.frameRate&&session.updateTargetFrameRate)session.updateTargetFrameRate(rate).catch(()=>{})});
renderer.xr.addEventListener('sessionend',()=>{document.querySelector('.controls').hidden=false;xr.reset();const id=currentScene(),sz=startZ(id);yaw=0;pitch=0;camera.quaternion.identity();camera.position.set(0,1.65+groundAt(id,{x:0,z:sz}),sz);camera.rotation.set(0,0,0);camera.lookAt(0,2+groundAt(id,{x:0,z:sz}),sz>-20?-10:-45)});
const clock=new THREE.Clock();let elapsed=0,lastSnore=0,shaking=0;
renderer.setAnimationLoop(()=>{const dt=Math.min(clock.getDelta(),.1);elapsed+=dt;walk(dt);
faerie.position.y=2.5+Math.sin(elapsed*1.7)*.22;goblin.rotation.y=Math.sin(elapsed*.65)*.12;
for(const s of sprites)s.mesh.position.y=s.y+Math.sin(elapsed*1.2+s.phase)*.18;
const here=currentScene();
// The snore is outdoor air only; its tremor belongs to the Gate
// alone, and a visitor who asked for reduced motion is never shaken.
if(started&&SCENES[here].setting==='outdoor'&&elapsed-lastSnore>17){lastSnore=elapsed;if(snore()&&here==='threshold'&&!prefersReducedMotion())shaking=2.7}
// Eye height follows the ground, so the Driveway's slow climb is felt underfoot.
const eye=1.65+groundAt(here,camera.position);
// In the headset the real head sets the eye height, and the rig follows the ground instead (see xr-input.js).
if(shaking>0){shaking-=dt;if(!renderer.xr.isPresenting){camera.position.y=eye+Math.sin(elapsed*28)*.035*Math.max(0,shaking)/2.7}}else if(!renderer.xr.isPresenting)camera.position.y=eye;
xr.update(here,dt);
torch.intensity=60+Math.sin(elapsed*2)*9;
stages.update(currentScene(),elapsed);
renderer.render(scene,camera)});
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
