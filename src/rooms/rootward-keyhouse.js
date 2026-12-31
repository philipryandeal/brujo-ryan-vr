// Room 141 — The Rootward Keyhouse (Utility Closet branch). Built by Charm (Goblin Keeper).
// Mirrors #the-rootward-keyhouse on Destiny. The Utility Closet (spine room 140) is not built yet,
// so this room waits out of sight until it is; look at it with ?review=rootward-keyhouse.
import { makeRootwardKeyhouse } from '../scenes/rootward-keyhouse.js';

export const room = {
  id: 'rootward-keyhouse',
  number: '141',
  title: 'The Rootward Keyhouse',
  spineId: 'the-rootward-keyhouse',
  makeStage: makeRootwardKeyhouse,

  home: {
    scene: 'utility-closet',
    arrivalText: 'Back in the Utility Closet. The keyhouse door is open behind you, and the kettle hums somewhere through the wall.'
  },

  doors: [
    { in: 'utility-closet', button: { id: 'rootward-keyhouse-door', label: 'To the Rootward Keyhouse →' }, at: [3, 0, -6], turn: 0 }
  ],

  arrivalText: 'The Orange Thread slips under a small door into a sunny closet of keys, every one hung facing rootward.',
  introText: 'Welcome to the Rootward Keyhouse, a small closet off the Utility Closet where Charm hangs the keys, all facing rootward. Brass hooks line the far wall, and the Dusk Key glows faintly moss-green on the hook nearest the light switch. Low by the door is the Borrowing Hook, for keys that need to wait for whoever they fit. Under the hooks sits the Second-Turn Tray, and on the sill by the window are a little dish of oil, a cracked teacup of rosemary, and a small lantern. Take only the key that fits, and bring it home. Sit as long as you like.',
  setting: 'indoor',
  appearance: { background: 0x8fcdf0, torch: 0xffe2a8, resetLabel: 'Look to the Hooks' },
  textMode: 'A sunny closet of brass keys hung facing rootward, a cedar tray of small saved parts under the hooks, and a window onto a green valley.',
  ambient: [
    'The kettle through the wall hums quietly, the Mechanical Room\'s problem, not yours.',
    'A key turns a little on its hook, still facing rootward.',
    'The rosemary in the cracked teacup smells bright and green.',
    'Outside the window, the wind turns slowly on the hills.'
  ],
  startZ: 8,

  buttons: [
    { id: 'rootward-keyhouse-hooks', label: 'Look at the Rootward Hooks', kind: 'story' },
    { id: 'rootward-keyhouse-dusk-key', label: 'Look at the Dusk Key', kind: 'story' },
    { id: 'rootward-keyhouse-borrowing-hook', label: 'Look at the Borrowing Hook', kind: 'story' },
    { id: 'rootward-keyhouse-polishing-cloth', label: 'Look at the Polishing Cloth', kind: 'story' },
    { id: 'rootward-keyhouse-second-turn-tray', label: 'Look at the Second-Turn Tray', kind: 'story' },
    { id: 'rootward-keyhouse-two-sided-tags', label: 'Look at the Two-Sided Tags', kind: 'story' },
    { id: 'rootward-keyhouse-window', label: 'Look out the Window', kind: 'story' },
    { id: 'rootward-keyhouse-return', label: '← Back to the Utility Closet', kind: 'travel', destination: 'utility-closet' }
  ],
  stories: {
    'rootward-keyhouse-hooks': {
      name: 'The Rootward Hooks',
      greeting: 'Brass hooks line the rootward wall, and on each one a key hangs facing rootward. Roots and softly glowing wires wind along the wall beside them, and ivy spills in over the top.',
      returnGreeting: 'The hooks are quiet, all still facing rootward.',
      questions: [
        { id: 'which', label: 'Which key should I take?', reply: 'Take only the one that fits, says the wall of keys, and bring it home.' },
        { id: 'rootward', label: 'Why do they all face rootward?', reply: 'So they remember where they came from, and where they are going back to. Every key here hangs the same way, patient on its hook.' },
        { id: 'whose', label: 'Whose room is this?', reply: 'Charm\'s, the moss-green goblin with the little brass key. This is where Charm hangs that key, facing rootward with all the others.' }
      ]
    },
    'rootward-keyhouse-dusk-key': {
      name: 'The Dusk Key',
      greeting: 'On the brass hook nearest the light switch hangs the Dusk Key. It glows, just a little, moss-green.',
      returnGreeting: 'The Dusk Key is still on its hook, waiting for evening.',
      questions: [
        { id: 'opens', label: 'What does it open?', reply: 'Nothing. It doesn\'t open anything. It just glows, from the time the sun tips over the hedge until the kettle through the wall goes quiet.' },
        { id: 'borrow', label: 'May I borrow it?', reply: 'If you\'re walking home through the Labyrinth after dark and can\'t find your own keyhole, borrow it, hold it up, and the lock will show itself. Take it if you need it, and bring it back warm.' },
        { id: 'gone', label: 'What if it\'s gone from the hook?', reply: 'Then someone\'s finding their way home, and that\'s what it\'s for.' }
      ]
    },
    'rootward-keyhouse-borrowing-hook': {
      name: 'The Borrowing Hook',
      greeting: 'Low down, right by the door, where a small hand can reach it, there is one more brass hook: the Borrowing Hook. A key hangs on it, facing rootward with the others.',
      returnGreeting: 'The Borrowing Hook is still low by the door, easy for a small hand to reach.',
      questions: [
        { id: 'not-mine', label: 'I\'m carrying a key that isn\'t mine.', reply: 'Hang it here. No questions, no scolding. It\'ll wait, facing rootward with the others, until whoever it fits comes home for it.' },
        { id: 'need', label: 'May I take a key for a little while?', reply: 'You may take one off the Borrowing Hook. Only the one that fits. Bring it back warm.' },
        { id: 'step', label: 'Anything to mind on the way out?', reply: 'Mind the step on the way out. It\'s lower than it looks in winter.' }
      ]
    },
    'rootward-keyhouse-polishing-cloth': {
      name: 'The Polishing Cloth',
      greeting: 'On the sill under the window sits a little dish of oil no bigger than a thimble, and beside it a square of soft cloth, moss-green at the edges from use.',
      returnGreeting: 'The cloth and the little dish of oil are still on the sill, ready.',
      questions: [
        { id: 'for', label: 'What is it for?', reply: 'It isn\'t for making a key shine for show. It\'s for the dullness that comes from being carried a long while, in a pocket, against other keys.' },
        { id: 'how', label: 'How should I use it?', reply: 'If yours has gone quiet in the hand, lay it on the cloth and rub it slow, toward the root, the way the hooks face.' },
        { id: 'after', label: 'Do I have to use the key afterward?', reply: 'You don\'t have to turn it in a lock afterward. A key that\'s been tended is ready, even if it stays on its hook.' }
      ]
    },
    'rootward-keyhouse-second-turn-tray': {
      name: 'The Second-Turn Tray',
      greeting: 'Under the rootward hooks sits the Second-Turn Tray, knocked together from a scrap of salvaged crate cedar and split into three small compartments. There is a little sawdust in it, which is proof that the tray is being used properly.',
      returnGreeting: 'The Second-Turn Tray is still under the hooks, its small parts sorted.',
      questions: [
        { id: 'left', label: 'What\'s in the left compartment?', reply: 'Orphaned hardware: bent key rings, stray washers, loose screws, and tired springs. Half the doors in a sprawling house don\'t need a whole new latch; they just need the right small part remembered in time.' },
        { id: 'middle', label: 'What\'s in the middle?', reply: 'A thumb-sized stub of beeswax and a sliver of plain dry soap, tucked beside the moss-green polishing cloth, for stubborn hinges and sticky keyways. No harsh sprays, no chemical haze; just quiet glide.' },
        { id: 'right', label: 'What\'s on the right?', reply: 'Twine and cedar-scrap tags: little punched slivers of cedar and scraps of brown paper strung on hemp twine, so a borrowed key keeps its name without plastic sleeves.' },
        { id: 'why', label: 'Why keep all this?', reply: 'A keyhouse shouldn\'t throw much away. Small, fixable, repairable, rootward. Good work for a moss-green goblin.' }
      ]
    },
    'rootward-keyhouse-two-sided-tags': {
      name: 'The Two-Sided Tags',
      greeting: 'Tied loosely to the edge of the tray are the Two-Sided Tags, cedar scraps from the right-hand compartment, sanded smooth on both sides. A stub of pencil hangs beside them on a hemp string.',
      returnGreeting: 'The Two-Sided Tags are still tied loosely to the edge of the tray.',
      questions: [
        { id: 'front', label: 'What goes on the front?', reply: 'One small thing from this year that you\'d hate to lose.' },
        { id: 'back', label: 'What goes on the back?', reply: 'In pencil, one small thing you\'d like to mend or grow in the year ahead. No grand resolutions required. A hinge will do. So will a pot of rosemary.' },
        { id: 'keep', label: 'Where does my tag go?', reply: 'Tie it loosely to the edge of the tray, or carry it home in your pocket. When the back comes true, sand it off and write again. A good bit of cedar shouldn\'t have to retire just because the calendar turned over.' },
        { id: 'charm', label: 'What does Charm\'s tag say?', reply: 'On the front: somebody made me a tray. On the back: keep it useful. The first side is doing most of the work, honestly. Use the pencil, then leave it for the next hand.' }
      ]
    },
    'rootward-keyhouse-window': {
      name: 'The Window',
      greeting: 'The window looks out over a valley gone full solarpunk: gardens, a glass dome, wind turning on the hills, a river with little bridges. On the sill, the cracked teacup of rosemary sits with the little lantern lit beside the thimble.',
      returnGreeting: 'The valley is still bright outside, and the lantern on the sill is still lit.',
      questions: [
        { id: 'rosemary', label: 'Why rosemary in a teacup?', reply: 'To keep damp-loving pests out of the twine, and to lend the closet a bright green smell when you duck in out of the rain.' },
        { id: 'valley', label: 'What\'s out there?', reply: 'Nature and the bright machines keeping each other company: gardens and a glass dome, wind turbines on the hills, and a river crossed by little bridges.' }
      ]
    }
  },
  walk: { halfWidth: 4.8, minZ: -8.4, maxZ: 10.2 }
};
