// Room packs: one self-contained file per new room, in src/rooms/<scene-id>.js.
// A room PR adds its own files and never edits the shared wiring. The shared files
// read every pack from here. See BUILDERS.md.
//
// This file is backstage. Nothing here is shown to visitors as a list.

export const ROOM_PACKS = [];
export const CONNECTED_PACKS = [];
export const WAITING_PACKS = [];
export const PACK_SCENE_IDS = new Set();
export const PACK_DOORS = [];
// Backstage review door: ?review=<scene-id> lets a builder or Ryan look at one room
// pack directly, even before the room it hangs from is built. Never linked in the world.
export const REVIEW = { id: null, standalone: false };
const stories = new Map();
const storyForButton = new Map();
const ambient = new Map();

const ID = /^[a-z][a-z0-9-]*$/;

// Node (the checks) reads the folder directly. The browser asks the server for
// /src/rooms/manifest.js, which lists whatever packs are in the folder.
async function discover() {
  const isNode = typeof process !== 'undefined' && !!process.versions?.node  && typeof process.getBuiltinModule === 'function';
  if (isNode) {
    const fs = await import('node:fs');
    const path = await import('node:path');
    const { fileURLToPath, pathToFileURL } = await import('node:url');
    const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), 'rooms');
    if (!fs.existsSync(dir)) return [];
    const files = fs.readdirSync(dir).filter(f => f.endsWith('.js') && f !== 'manifest.js').sort();
    const packs = [];
    for (const file of files) {
      const mod = await import(pathToFileURL(path.join(dir, file)).href);
      packs.push({ file, room: mod.room });
    }
    return packs;
  }
  const manifest = await import('./rooms/manifest.js');
  return manifest.ROOM_PACKS.map(room => ({ file: room?.id + '.js', room }));
}

function fail(file, message) {
  throw new Error(`Room pack ${file}: ${message}`);
}

function checkPack(file, room, takenIds, takenNumbers) {
  if (!room || typeof room !== 'object') fail(file, 'must export a "room" object');
  if (!ID.test(room.id || '')) fail(file, 'needs a short lowercase, hyphenated id');
  if (file !== room.id + '.js') fail(file, `file name must be ${room.id}.js`);
  if (takenIds.has(room.id)) fail(file, `scene id ${room.id} is already used`);
  if (!/^\d{3}$/.test(room.number || '') || takenNumbers.has(room.number)) fail(file, `number ${room.number} is missing or already used`);
  if (!room.title || !room.arrivalText) fail(file, 'needs a title and an arrivalText');
  if (!['outdoor', 'indoor'].includes(room.setting)) fail(file, 'setting must be outdoor or indoor');
  if (!room.appearance?.background || !room.appearance?.torch || !room.appearance?.resetLabel) fail(file, 'needs appearance.background, .torch and .resetLabel');
  if (typeof room.makeStage !== 'function') fail(file, 'needs makeStage(THREE, palette)');
  if (!room.home || !ID.test(room.home.scene || '')) fail(file, 'needs home.scene, the built room its way home leads to');
  if (!Array.isArray(room.buttons) || !room.buttons.length) fail(file, 'needs buttons');
  const ids = new Set();
  for (const b of room.buttons) {
    if (!ID.test(b.id || '') || !b.label) fail(file, 'every button needs an id and a label');
    if (ids.has(b.id)) fail(file, `duplicate button ${b.id}`);
    ids.add(b.id);
    if (!['story', 'travel'].includes(b.kind)) fail(file, `button ${b.id} kind must be story or travel`);
    if (b.kind === 'travel' && !b.destination) fail(file, `travel button ${b.id} needs a destination`);
    if (b.kind === 'story' && !room.stories?.[b.story || b.id]) fail(file, `story button ${b.id} has no story`);
  }
  if (!room.buttons.some(b => b.kind === 'travel' && b.destination === room.home.scene)) {
    fail(file, `needs a travel button back to ${room.home.scene}`);
  }
  for (const door of room.doors || []) {
    if (!door.in || !door.button?.id || !door.button?.label) fail(file, 'every door needs "in", and a button with id and label');
  }
}

export async function loadRoomPacks(baseScenes) {
  const found = await discover();
  const takenIds = new Set(Object.keys(baseScenes));
  const takenNumbers = new Set(Object.values(baseScenes).map(s => s.number));
  const packs = [];
  for (const { file, room } of found) {
    checkPack(file, room, takenIds, takenNumbers);
    takenIds.add(room.id);
    takenNumbers.add(room.number);
    packs.push(room);
    PACK_SCENE_IDS.add(room.id);
    for (const [key, story] of Object.entries(room.stories || {})) stories.set(key, story);
    for (const b of room.buttons) if (b.kind === 'story' && b.story) storyForButton.set(b.id, b.story);
    if (room.ambient?.length) ambient.set(room.id, room.ambient);
  }
  ROOM_PACKS.push(...packs);

  // A room joins the walked world once the room its way home leads to is built.
  // Until then it waits, and can be looked at only through the backstage review door.
  const built = new Set(Object.keys(baseScenes));
  let grew = true;
  while (grew) {
    grew = false;
    for (const room of packs) {
      if (built.has(room.id) || !built.has(room.home.scene)) continue;
      built.add(room.id);
      grew = true;
    }
  }
  for (const room of packs) (built.has(room.id) ? CONNECTED_PACKS : WAITING_PACKS).push(room);

  // Doors: a connected room's door appears in the room it opens from, once that room is built.
  for (const room of CONNECTED_PACKS) {
    for (const door of room.doors || []) {
      if (!built.has(door.in)) continue;
      PACK_DOORS.push({ ...door, to: room.id });
    }
  }
  return packs;
}

export const packById = id => ROOM_PACKS.find(room => room.id === id) || null;
export const packStory = id => stories.get(id) || null;
export const packStoryForButton = id => storyForButton.get(id) || null;
export const packAmbient = id => ambient.get(id) || null;
export const isPackStory = id => stories.has(id);

// Buttons a pack adds to the page: its own, and any door it places in another room.
export function packButtons() {
  const list = [];
  for (const room of ROOM_PACKS) for (const b of room.buttons) list.push({ ...b, room: room.id });
  for (const door of PACK_DOORS) {
    if (door.reuse) continue;
    list.push({ id: door.button.id, label: door.button.label, kind: 'travel', destination: door.to, room: door.in, door: true });
  }
  return list;
}

// Called by scene-manager once it knows which packs are connected.
export function prepareReview() {
  const search = globalThis.location?.search;
  if (!search) return;
  const id = new URLSearchParams(search).get('review');
  const room = id && packById(id);
  if (!room) return;
  REVIEW.id = id;
  REVIEW.standalone = WAITING_PACKS.includes(room);
  if (!REVIEW.standalone) return;
  // A waiting room is shown on its own: its way home leads back to the Gate for this look only.
  for (const b of room.buttons) if (b.kind === 'travel') b.reviewDestination = b.destination;
  for (const b of room.buttons) if (b.kind === 'travel' && !CONNECTED_PACKS.some(r => r.id === b.destination) && !LEGACY.has(b.destination)) b.destination = 'threshold';
}
const LEGACY = new Set();
export function rememberLegacy(ids) { for (const id of ids) LEGACY.add(id); }

export function installPackButtons(doc = globalThis.document) {
  if (!doc?.querySelector || !doc.createElement) return;
  const nav = doc.querySelector('.controls');
  if (!nav) return;
  const anchor = doc.getElementById('sound');
  for (const b of packButtons()) {
    if (doc.getElementById(b.id)) continue;
    const button = doc.createElement('button');
    button.id = b.id;
    button.type = 'button';
    button.hidden = true;
    button.textContent = b.label;
    if (anchor && typeof nav.insertBefore === 'function') nav.insertBefore(button, anchor);
    else nav.appendChild(button);
  }
  // A door that reuses a closed door already in its room (the Front Porch's Terrace door)
  // keeps its place and gets new words once the room beyond it is built.
  for (const door of PACK_DOORS) {
    if (!door.reuse) continue;
    const button = doc.getElementById(door.button.id);
    if (button) button.textContent = door.button.label;
  }
}

// Text-view captions for pack rooms, added as a stylesheet so story.css stays untouched.
export function installPackStyles(doc = globalThis.document) {
  if (!doc?.createElement || !doc.head?.appendChild) return;
  // Captions go in as text, never as markup, and are escaped for a CSS string.
  const cssString = text => String(text).replace(/[\\'\n\r]/g, ch => ch === '\\' ? '\\\\' : ch === "'" ? "\\'" : ' ');
  const rules = ROOM_PACKS.filter(r => r.textMode).map(r =>
    `body.text-mode[data-scene="${r.id}"] #stage:after{content:'${cssString(r.textMode)}';top:18%;font-size:18px}`);
  if (!rules.length) return;
  const style = doc.createElement('style');
  style.textContent = rules.join('\n');
  doc.head.appendChild(style);
}

// Story button ids from room packs, for the story wiring in story-ui.js.
export const packStoryButtonIds = () => packButtons().filter(b => b.kind !== "travel").map(b => b.id);
