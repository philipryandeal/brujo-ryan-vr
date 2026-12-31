// Backstage scene manifest. This is NOT a visitor-facing map.
// A steward registers reviewed scenes here after their stage modules are ready.
// Newer rooms arrive as room packs in src/rooms/ (see BUILDERS.md) and are added below.
import { loadRoomPacks, CONNECTED_PACKS, WAITING_PACKS, PACK_DOORS, REVIEW, prepareReview, rememberLegacy, installPackButtons, installPackStyles } from './room-packs.js';

const BUILT_SCENES = {
  threshold: Object.freeze({
    number: '001',
    title: 'The Gate',
    exits: Object.freeze(['whisper-hedges', 'questionable-keys', 'lost-property', 'driveway']),
    controls: Object.freeze(['goblin', 'faerie', 'gate', 'notices', 'paper-house', 'driveway-door']),
    arrivalText: 'The thread winds home. Nettle is already blaming someone.',
    setting: 'outdoor',
    appearance: Object.freeze({ background: 0x476f95, torch: 0xff5e1f, resetLabel: 'Look to Gate' })
  }),
  'whisper-hedges': Object.freeze({
    number: '002',
    title: 'The Whisper Hedges',
    exits: Object.freeze(['threshold', 'counting-house', 'topiary-parlour']),
    controls: Object.freeze(['hedge', 'return-gate', 'counting-gate', 'parlour-gap']),
    arrivalText: 'The Orange Thread unspools. Somewhere, a hedge files a complaint.',
    setting: 'outdoor',
    appearance: Object.freeze({ background: 0x476f95, torch: 0xb9f3a4, resetLabel: 'Look Ahead' })
  }),
  'counting-house': Object.freeze({
    number: '003',
    title: 'The Counting House',
    exits: Object.freeze(['whisper-hedges', 'long-way', 'waiting-hall']),
    controls: Object.freeze(['ledger', 'nib', 'stamp', 'seven', 'long-way-entry', 'department-door', 'counting-return']),
    arrivalText: 'The Orange Thread is tallied, not tied. Something large and iron is deciding what you owe.',
    setting: 'outdoor',
    appearance: Object.freeze({ background: 0x476f95, torch: 0xff5e1f, resetLabel: 'Look to the Ledger' })
  }),
  'unnecessary-doors': Object.freeze({
    number: '005', title: 'The Department of Unnecessary Doors',
    exits: Object.freeze(['waiting-hall', 'hushing-stair', 'weather-closet']),
    controls: Object.freeze(['picklesworth','union-door','office-bell','office-return','keep-out-door','weather-entry']),
    arrivalText: 'The orange thread catches on a brass doorknob. A clerk stamps an application nobody submitted.',
    setting: 'indoor',
    appearance: Object.freeze({background:0x476f95,torch:0xff5e1f,resetLabel:'Look to the Desk'})
  }),
  'oracle-room': Object.freeze({
    number:'006', title:'The Observatory of Second Tuesdays',
    exits:Object.freeze(['long-way']),
    controls:Object.freeze(['kore','barometer','answer-jar','bell-chime','oracle-return']),
    arrivalText:'A hundred small bells agree to stop talking at once; the air smells of ozone, old almanacs, and a Tuesday that has not happened yet.',
    setting: 'outdoor',
    appearance:Object.freeze({background:0x476f95,torch:0xb9f3a4,resetLabel:'Look to the Astrolabe'})
  }),
  'shoggoth-moat': Object.freeze({
    number:'007',title:'The Shoggoth Moat',exits:Object.freeze(['sluice']),
    controls:Object.freeze(['bridge-tender','snoring-buoy','tax-box','moat-return']),
    arrivalText:'The low stone arch gives way to open night; moonlight silvers the water, the bridge sways with a slow six-second breath, and someone very small whispers at you to mind your shoes.',
    setting: 'outdoor',
    appearance:Object.freeze({background:0x476f95,torch:0xb9f3a4,resetLabel:'Look Along the Bridge'})
  }),
  'kamidana': Object.freeze({
    number: '008',
    title: 'The Kamidana',
    exits: Object.freeze(['hushing-stair']),
    controls: Object.freeze(['attendant', 'basin', 'shrine-return']),
    arrivalText: 'The orange thread thins to a single ember. The air here does not ask your name.',
    setting: 'indoor',
    appearance: Object.freeze({ background: 0x476f95, torch: 0xff5e1f, resetLabel: 'Look to the Basin' })
  }),
  'long-way': Object.freeze({
    number: '009', title: 'The Long Way Between',
    exits: Object.freeze(['counting-house', 'river-house', 'oracle-room']),
    controls: Object.freeze(['distance-keeper', 'borrowed-mile', 'bear-door', 'oracle-door', 'long-way-return']),
    arrivalText: 'The Orange Thread splits around a very old wall: river-cool air to one side, a patient ringing to the other. Someone has finally left room between the doors.',
    setting: 'outdoor',
    appearance: Object.freeze({background:0x476f95,torch:0xb9f3a4,resetLabel:'Look Along the Thread'})
  }),
  'questionable-keys': Object.freeze({
    number: '010',
    title: 'The Lodge of Questionable Keys',
    exits: Object.freeze(['threshold']),
    controls: Object.freeze(['duty-coat', 'key-board', 'permit-stamp', 'key-lodge-return']),
    arrivalText: 'The Orange Thread slips under a door marked KEEPER. The air smells of brass polish and unearned authority.',
    setting: 'indoor',
    appearance: Object.freeze({ background: 0x476f95, torch: 0xff5e1f, resetLabel: 'Look to the Keys' })
  }),
  'waiting-hall': Object.freeze({
    number: '011',
    title: 'The Hall of Taking a Number',
    exits: Object.freeze(['counting-house', 'unnecessary-doors']),
    controls: Object.freeze(['number-caller', 'ticket-machine', 'waiting-bench', 'hall-department-door', 'hall-return']),
    arrivalText: 'The Orange Thread is handed a paper ticket and asked to wait. Somewhere ahead, a brass trumpet calls a number nobody holds.',
    setting: 'indoor',
    appearance: Object.freeze({ background: 0x476f95, torch: 0xff5e1f, resetLabel: 'Look Down the Queue' })
  }),
  'river-house': Object.freeze({
    number: '004',
    title: 'The River House',
    exits: Object.freeze(['long-way','sluice','heart-tree']),
    controls: Object.freeze(['quillon', 'river-kettle', 'pell', 'reading-chair', 'sentence-bucket', 'water-gate', 'root-bridge', 'river-return']),
    arrivalText: 'The Orange Thread dips below the waterline, and somewhere ahead, a kettle clears its throat.',
    setting: 'outdoor',
    appearance: Object.freeze({ background: 0x476f95, torch: 0xb9f3a4, resetLabel: 'Look Downriver' })
  }),
  'weather-closet': Object.freeze({
    number: '013',
    title: 'The Weather Closet',
    exits: Object.freeze(['unnecessary-doors']),
    controls: Object.freeze(['mizzle', 'tuesday-jar', 'umbrella-stand', 'weather-return']),
    arrivalText: 'The Orange Thread slips under a utility door; somewhere beyond it, rain is being alphabetized badly.',
    setting: 'indoor',
    appearance: Object.freeze({ background: 0x303636, torch: 0xb9f3a4, resetLabel: 'Look to the Shelves' })
  }),
  'heart-tree': Object.freeze({
    number: '012',
    title: 'Beneath the Heart Tree',
    exits: Object.freeze(['river-house']),
    controls: Object.freeze(['ralph', 'simmering-pot', 'ancestor-altar', 'honest-lantern', 'long-shelf', 'morning-dew', 'heart-tree-return']),
    arrivalText: 'The Orange Thread crosses the Bridge of Roots, forgets where it was going, and arrives anyway. Something is simmering. Something very large is purring.',
    setting: 'indoor',
    appearance: Object.freeze({ background: 0x303636, torch: 0xff5e1f, resetLabel: 'Look to the Hearth' })
  }),
  'lost-property': Object.freeze({
    number: '014',
    title: 'The Lost Property Office',
    exits: Object.freeze(['threshold']),
    controls: Object.freeze(['biscuit', 'moldy', 'lawyer-rock', 'unclaimed-shelves', 'fee-schedule', 'lost-property-return']),
    arrivalText: 'The Orange Thread is weighed, tagged and entered into inventory. A small bell rings. Somebody is already writing you a receipt for something you never lost.',
    setting: 'indoor',
    appearance: Object.freeze({ background: 0x303636, torch: 0xff5e1f, resetLabel: 'Look to the Counter' })
  }),
  'hushing-stair': Object.freeze({
    number: '015',
    title: 'The Hushing Stair',
    exits: Object.freeze(['unnecessary-doors', 'kamidana']),
    controls: Object.freeze(['sotto', 'noise-basket', 'shoe-bench', 'stair-up', 'stair-return']),
    arrivalText: 'Behind the KEEP OUT door, the Orange Thread lowers its voice. A stair climbs toward one small ember, and the Department\'s clatter is gently taken from you at the bottom step.',
    setting: 'indoor',
    appearance: Object.freeze({ background: 0x303636, torch: 0xb9f3a4, resetLabel: 'Look Up the Stair' })
  }),
  sluice: Object.freeze({
    number: '016',
    title: 'The Sluice of Second Thoughts',
    exits: Object.freeze(['river-house', 'shoggoth-moat']),
    controls: Object.freeze(['dabble', 'drying-line', 'rowboat', 'sluice-onward', 'sluice-return']),
    arrivalText: 'The Orange Thread ducks under the water-gate and begins to drip. Somewhere ahead a wheel turns a quarter-inch, a very large snore is being let through, and a paperback is having second thoughts.',
    setting: 'indoor',
    appearance: Object.freeze({ background: 0x303636, torch: 0xb9f3a4, resetLabel: 'Look Down the Culvert' })
  }),
  'topiary-parlour': Object.freeze({
    number: '017',
    title: 'The Topiary Parlour',
    exits: Object.freeze(['whisper-hedges']),
    controls: Object.freeze(['snip', 'half-swan', 'appointment-book', 'parlour-return']),
    arrivalText: 'The Orange Thread squeezes through a gap in the hedge and comes out the other side with a slightly better haircut. Somewhere ahead, a pair of shears is thinking.',
    setting: 'outdoor',
    appearance: Object.freeze({ background: 0x476f95, torch: 0xb9f3a4, resetLabel: 'Look Around the Parlour' })
  }),
  // Spine scene 2 of the house (see house-spine.js): THE DRIVEWAY, the first ordeal.
  driveway: Object.freeze({
    number: '018',
    title: 'The Driveway',
    exits: Object.freeze(['threshold', 'steep-hill', 'front-yard']),
    controls: Object.freeze(['driveway-mailbox', 'silver-cord', 'resting-stone', 'steep-hill-stile', 'front-yard-door', 'driveway-return']),
    arrivalText: 'The Orange Thread runs on ahead as gravel. The road begins to climb, slowly, and asks only for your legs and a little of your will.',
    // Coming over the stile from the Steep Hill, you land at the top, not the foot.
    arrivalTextFrom: Object.freeze({
      'steep-hill': 'The stile creaks, the gravel takes your weight, and the Driveway is level beneath you again. The Orange Thread is waiting at the top, pretending it was never worried.',
      'front-yard': 'The stone gate swings shut behind you, politely, and the gravel is under your feet again. The road goes down as gently as it went up.'
    }),
    setting: 'outdoor',
    appearance: Object.freeze({ background: 0x476f95, torch: 0xb9f3a4, resetLabel: 'Look Up the Road' })
  }),
  // Branch scene off the Driveway (see house-spine.js): THE STEEP HILL, an ordeal.
  'steep-hill': Object.freeze({
    number: '019',
    title: 'The Steep Hill',
    exits: Object.freeze(['driveway']),
    controls: Object.freeze(['hill-cairn', 'hill-goat', 'hill-bell', 'steep-hill-return']),
    arrivalText: 'The Orange Thread leaves the gravel and takes to the grass. The path stands up on its toes. It will let you stop whenever you like, and it will not tell anyone.',
    setting: 'outdoor',
    appearance: Object.freeze({ background: 0x476f95, torch: 0xb9f3a4, resetLabel: 'Look Up the Hill' })
  }),
  // Spine scene 3 of the house (see house-spine.js): THE FRONT YARD, a soft place after the climb.
  'front-yard': Object.freeze({
    number: '020',
    title: 'The Front Yard',
    exits: Object.freeze(['driveway', 'sundial', 'lay-in-the-sun', 'verandah']),
    controls: Object.freeze(['yard-birdbath', 'yard-mower', 'yard-hose', 'verandah-door', 'sundial-gate', 'lay-in-the-sun-gate', 'front-yard-return']),
    arrivalText: 'The Orange Thread leaves the gravel and takes to the flagstones. The ground goes flat, the grass goes on, and the house waits at the far end of it, in no hurry whatever.',
    // Coming back through the hedge gate from the Sundial, you are on the lawn again.
    arrivalTextFrom: Object.freeze({
      sundial: 'The little hedge gate clicks shut behind you, softly, and the Front Yard is green and flat again. The Orange Thread is on the flagstones, lying down for a moment.',
      'lay-in-the-sun': 'The little hedge gate in the left hedge swings shut behind you, unhurried, and the Front Yard is green and flat again. You are warm all the way through.',
      verandah: 'The iron gate under the porch gable swings shut behind you, softly, and the Front Yard is green and flat again. The lawn has been waiting, and does not mind that it was.'
    }),
    setting: 'outdoor',
    appearance: Object.freeze({ background: 0x476f95, torch: 0xb9f3a4, resetLabel: 'Look Up the Lawn' })
  }),
  // Branch scene off the Front Yard (see house-spine.js): THE SUNDIAL, time and loafing before the knock.
  sundial: Object.freeze({
    number: '021',
    title: 'The Sundial',
    exits: Object.freeze(['front-yard']),
    controls: Object.freeze(['sundial-dial', 'sundial-bench', 'sundial-tortoise', 'sundial-return']),
    arrivalText: 'The Orange Thread slips through a gap in the hedge and curls up on the gravel to rest. A stone sundial keeps the time here, slowly, and nobody is checking.',
    // A standing intro paragraph, kept on screen after the transition card, as the spine scenes hold one.
    introText: 'Through the little hedge gate, the Front Yard falls quiet behind you. A stone sundial stands in the middle of a small, enclosed garden, its brass gnomon laying a slow shadow across the hours, and nobody here is checking the time. A mossy bench waits to one side for anyone who would rather loaf, and Quill the tortoise is busy doing nothing in a patch of sun. Stay as long as you like; the knock can wait.',
    setting: 'outdoor',
    appearance: Object.freeze({ background: 0x476f95, torch: 0xb9f3a4, resetLabel: 'Look to the Sundial' })
  }),
  // Branch scene off the Front Yard (see house-spine.js): A PLACE TO LAY IN THE SUN, a warm hollow to lie down in.
  'lay-in-the-sun': Object.freeze({
    number: '022',
    title: 'A Place to Lay in the Sun',
    exits: Object.freeze(['front-yard']),
    controls: Object.freeze(['lay-blanket', 'lay-stone', 'lay-hammock', 'lay-cat', 'lay-lemonade', 'lay-in-the-sun-return']),
    arrivalText: 'The Orange Thread slips through a gap in the left hedge and lies down in the grass. The sun is warm here, a blanket is spread out, and a ginger cat is asleep nearby in the sun.',
    // A standing intro paragraph, kept on screen after the transition card, as the spine scenes hold one.
    introText: 'Through the little hedge gate in the left hedge, the Front Yard falls quiet behind you. This is a sun-warmed hollow, open to the sky, where a worn blanket is spread out on the soft grass right where the sun lands warmest. A low warm stone waits to one side, a hammock sways almost not at all, and Marmalade the cat is asleep in the sun. At the edge, a jug of lemonade sits on a low stone table in the shade. Lie down a while; there is no hurry to get up.',
    setting: 'outdoor',
    appearance: Object.freeze({ background: 0x5a86a8, torch: 0xffd98a, resetLabel: 'Look to the Blanket' })
  }),
  // Spine scene 4 of the house (see house-spine.js): THE VERANDAH, a pause, a place to wait before the knock.
  verandah: Object.freeze({
    number: '023',
    title: 'The Verandah',
    exits: Object.freeze(['front-yard', 'waiting-porch', 'front-porch']),
    controls: Object.freeze(['verandah-swing', 'verandah-lantern', 'verandah-mat', 'front-porch-door', 'waiting-porch-door', 'verandah-return']),
    arrivalText: 'The Orange Thread slips under the iron gate and steps up onto the porch boards. The roof is low and kind overhead, a swing sways almost not at all, and a lantern is lit low. There is time to wait here.',
    // Coming back through the side doorway from the Waiting Porch, you are on the Verandah again, near its far end.
    arrivalTextFrom: Object.freeze({
      'waiting-porch': 'The side doorway closes softly behind you, and the Verandah is long and quiet again. The porch swing is still swaying, almost not at all, and the pause has come along with you.',
      'front-porch': 'The house door swings shut behind you, softly, and the Verandah is long and quiet again. The porch swing is still swaying, almost not at all, and the Front Porch is just the other side of the door.'
    }),
    setting: 'outdoor',
    appearance: Object.freeze({ background: 0x476f95, torch: 0xffc46b, resetLabel: 'Look Along the Porch' })
  }),
  // Branch scene off the Verandah (see house-spine.js): THE WAITING PORCH, the bench that holds the pause. No one is late.
  'waiting-porch': Object.freeze({
    number: '024',
    title: 'The Waiting Porch',
    exits: Object.freeze(['verandah']),
    controls: Object.freeze(['porch-bench', 'porch-coat-stand', 'porch-fern', 'porch-lantern', 'porch-pigeon', 'porch-side-door', 'waiting-porch-return']),
    arrivalText: 'The Orange Thread slips through the side doorway and curls up beside a long wooden bench. The house wall is close here, almost at the door, and a pigeon on the railing is in no hurry at all.',
    // A standing intro paragraph, kept on screen after the transition card, as the other branch scenes hold one.
    introText: 'Through the side doorway on the right of the Verandah, near the house door, is a small covered porch against the house wall. A long wooden bench with a faded cushion waits along the wall, a coat stand holds one coat that somebody means to come back for, a fern grows slowly in its pot, and a small lantern is lit low. Patience, a pigeon, sits on the railing and waits as a hobby. Sit until you are ready to knock; no one is late.',
    setting: 'outdoor',
    appearance: Object.freeze({ background: 0x3f5f80, torch: 0xffc46b, resetLabel: 'Look to the Bench' })
  }),
  // Spine scene 5 of the house (see house-spine.js): THE FRONT PORCH, just past the Verandah's house door.
  'front-porch': Object.freeze({
    number: '025',
    title: 'The Front Porch',
    exits: Object.freeze(['verandah', 'rocking-chair']),
    controls: Object.freeze(['front-porch-light', 'front-porch-scraper', 'front-porch-boots', 'front-porch-board', 'terrace-door', 'rocking-chair-door', 'front-porch-return']),
    arrivalText: 'The Orange Thread slips through the house door and lays itself along the boards. The porch is shorter here, and closer to the house. A porch light is lit, a pair of boots waits neatly, and the far door leads out to the Terrace.',
    arrivalTextFrom: Object.freeze({
      'rocking-chair': 'The Orange Thread leads you back through the side doorway onto the Front Porch. Behind you, the rocking chair is still rocking gently in the sun. The far door leads out to the Terrace.'
    }),
    setting: 'outdoor',
    appearance: Object.freeze({ background: 0x3d5c78, torch: 0xffc46b, resetLabel: 'Look Along the Front Porch' })
  }),
  // Branch scene off the Front Porch (see house-spine.js): THE ROCKING CHAIR.
  'rocking-chair': Object.freeze({
    number: '026',
    title: 'The Rocking Chair',
    exits: Object.freeze(['front-porch']),
    controls: Object.freeze(["rocking-chair-seat","rocking-chair-tea","rocking-chair-lantern","rocking-chair-flowers","rocking-chair-roots","rocking-chair-valley","rocking-chair-return"]),
    arrivalText: 'The Orange Thread slips through the side doorway and stops beside a wooden rocking chair. A patchwork quilt lies over its back, and beyond the flowers the whole valley is full of sunshine.',
    introText: 'Through the side doorway on the right of the Front Porch is a sunny little porch above a green valley. A wooden rocking chair with a patchwork quilt moves gently beside a table with tea and a lantern. Roots and glowing wires wind together among the ivy, and marigolds and lavender grow along the railing. Sit and enjoy the view; go on when you are ready.',
    setting: 'outdoor',
    appearance: Object.freeze({ background: 0x8fcdf0, torch: 0xffe2a8, resetLabel: 'Look to the Rocking Chair' })
  })
};

await loadRoomPacks(BUILT_SCENES);
rememberLegacy(Object.keys(BUILT_SCENES));
prepareReview();

// Add each connected room pack, then open the doors that lead to it.
const registry = { ...BUILT_SCENES };
for (const room of CONNECTED_PACKS) {
  registry[room.id] = {
    number: room.number,
    title: room.title,
    exits: [...new Set([room.home.scene, ...(room.exits || [])])],
    controls: room.buttons.map(b => b.id),
    arrivalText: room.arrivalText,
    ...(room.arrivalTextFrom ? { arrivalTextFrom: room.arrivalTextFrom } : {}),
    ...(room.introText ? { introText: room.introText } : {}),
    setting: room.setting,
    appearance: room.appearance
  };
}
for (const door of PACK_DOORS) {
  const host = registry[door.in];
  if (!host) continue;
  registry[door.in] = {
    ...host,
    exits: host.exits.includes(door.to) ? host.exits : [...host.exits, door.to],
    controls: door.reuse || host.controls.includes(door.button.id) ? host.controls : [...host.controls, door.button.id],
    ...(door.returnText ? { arrivalTextFrom: { ...(host.arrivalTextFrom || {}), [door.to]: door.returnText } } : {})
  };
  // The new room's way home may land in a room other than the one it hangs from.
}
// The reviewed room, if it is still waiting for its way home, stands on its own for this look.
if (REVIEW.standalone) {
  const room = WAITING_PACKS.find(r => r.id === REVIEW.id);
  registry[room.id] = {
    number: room.number,
    title: room.title,
    exits: [...new Set(room.buttons.filter(b => b.kind === 'travel').map(b => b.destination))],
    controls: room.buttons.map(b => b.id),
    arrivalText: room.arrivalText,
    ...(room.introText ? { introText: room.introText } : {}),
    setting: room.setting,
    appearance: room.appearance
  };
  if (!registry[room.id].exits.includes('threshold')) registry[room.id].exits.push('threshold');
}
for (const room of CONNECTED_PACKS) {
  if (room.home.arrivalText && registry[room.home.scene] && !registry[room.home.scene].arrivalTextFrom?.[room.id]) {
    const home = registry[room.home.scene];
    registry[room.home.scene] = { ...home, arrivalTextFrom: { ...(home.arrivalTextFrom || {}), [room.id]: room.home.arrivalText } };
  }
}
function deepFreeze(value) {
  if (value && typeof value === 'object' && !Object.isFrozen(value)) {
    Object.freeze(value);
    for (const inner of Object.values(value)) deepFreeze(inner);
  }
  return value;
}
export const SCENES = deepFreeze(registry);
export const START_SCENE = REVIEW.id && SCENES[REVIEW.id] ? REVIEW.id : 'threshold';
installPackButtons();
installPackStyles();


// Every registered scene must lead back to the threshold by real passages.
export function validateSceneRegistry(registry = SCENES, start = 'threshold') {
  if (!registry[start]) throw new Error(`Unknown opening scene: ${start}`);
  const numbers = new Set();
  for (const [id, room] of Object.entries(registry)) {
    if (!/^[a-z][a-z0-9-]*$/.test(id)) throw new Error(`Invalid scene ID: ${id}`);
    if (!/^\d{3}$/.test(room.number) || numbers.has(room.number)) throw new Error(`Invalid or duplicate scene number: ${id}`);
    numbers.add(room.number);
    if (!room.title || !Array.isArray(room.exits) || !Array.isArray(room.controls)) throw new Error(`Incomplete scene: ${id}`);
    if (!room.appearance || !room.arrivalText) throw new Error(`Missing presentation metadata: ${id}`);
    if (!['outdoor', 'indoor'].includes(room.setting)) throw new Error(`Missing or invalid setting: ${id}`);
    if (new Set(room.controls).size !== room.controls.length || new Set(room.exits).size !== room.exits.length) {
      throw new Error(`Duplicate buttons or passages in ${id}`);
    }
    for (const next of room.exits) if (!registry[next]) throw new Error(`Unbuilt destination ${next} from ${id}`);
  }
  for (const id of Object.keys(registry)) {
    const visited = new Set();
    const reachesHome = from => {
      if (from === start) return true;
      if (visited.has(from)) return false;
      visited.add(from);
      return registry[from].exits.some(reachesHome);
    };
    if (!reachesHome(id)) throw new Error(`No return passage from ${id} to ${start}`);
  }
  return true;
}

export function createSceneManager(start = 'threshold', registry = SCENES) {
  // Every room must still lead back to the Gate, even when a backstage review look starts elsewhere.
  validateSceneRegistry(registry, 'threshold');
  if (!registry[start]) throw new Error(`Unknown opening scene: ${start}`);
  let current = start;
  return {
    current: () => current,
    canEnter: next => registry[current].exits.includes(next),
    enter(next) {
      if (!registry[current].exits.includes(next)) {
        throw new Error(`No passage from ${current} to ${next}`);
      }
      current = next;
      return registry[current];
    }
  };
}
