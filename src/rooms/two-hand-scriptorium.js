// Room pack 101 — The Two-Hand Scriptorium (Study branch). See BUILDERS.md.
// Built by Buttons from the Destiny channel #the-two-hand-scriptorium: the desk, the Loose-Page Tray
// and the pages kept flat in it. The Study is not built yet, so this room waits out of sight
// and can be looked at with ?review=two-hand-scriptorium.
import { makeTwoHandScriptorium } from '../scenes/two-hand-scriptorium.js';

export const room = {
  id: 'two-hand-scriptorium',
  number: '101',
  title: 'The Two-Hand Scriptorium',
  spineId: 'the-two-hand-scriptorium',
  makeStage: makeTwoHandScriptorium,

  home: {
    scene: 'the-study',
    arrivalText: 'Back in the Study. The scriptorium door is open behind you, and the ink is still wet.'
  },

  // The door waits in the Study until the Study is built.
  doors: [
    { in: 'the-study', button: { id: 'two-hand-scriptorium-door', label: 'To the Two-Hand Scriptorium →' }, at: [3, 0, -6], turn: 0 }
  ],

  arrivalText: 'The Orange Thread curls onto a sunlit desk in the Study. A shallow tray of loose pages waits at the corner, and roots and glowing wires wind together up the wall.',
  introText: 'This is the Two-Hand Scriptorium, Buttons\' desk in the Study, for work done with both hands: writing, copying, and mending a sentence. A shallow tray at the corner of the desk, lined with an old blotter, keeps pages that haven\'t found their book yet, flat, dry, and labeled in pencil. Roots and glowing wires wind together beside a tall window onto a green valley. Pull up a stool; the ink is still wet.',
  setting: 'indoor',
  appearance: { background: 0x8fcdf0, torch: 0xffe2a8, resetLabel: 'Look to the Desk' },
  textMode: 'A sunny writing room in the Study. Buttons\' desk holds ink, pens, an open book and the Loose-Page Tray, a shallow tray lined with an old blotter where pages wait for their books. A stool is pulled up, shelves of ledgers line the wall, and roots and glowing wires wind together beside a tall window onto a green valley of gardens and solar roofs.',
  ambient: [
    'A pen scratches somewhere, then stops to think.',
    'The tray is never full, and nothing in it is lost. It\'s just early.',
    'A small light blinks once along the wire that follows the root.',
    'Leaves tap lightly at the window.'
  ],
  startZ: 8.2,
  fog: { color: 0xbcdcf0, density: 0.006 },

  buttons: [
    { id: 'two-hand-scriptorium-desk', label: 'Look at the Desk', kind: 'story' },
    { id: 'two-hand-scriptorium-tray', label: 'Look in the Loose-Page Tray', kind: 'story' },
    { id: 'two-hand-scriptorium-stool', label: 'Sit on the Stool', kind: 'story' },
    { id: 'two-hand-scriptorium-shelves', label: 'Look at the Shelves', kind: 'story' },
    { id: 'two-hand-scriptorium-roots', label: 'Follow the Roots and Wires', kind: 'story' },
    { id: 'two-hand-scriptorium-window', label: 'Look out the Window', kind: 'story' },
    { id: 'two-hand-scriptorium-return', label: '← Back to the Study', kind: 'travel', destination: 'the-study' }
  ],
  stories: {
    'two-hand-scriptorium-desk': {
      name: 'The Desk',
      greeting: 'A wide wooden desk, worn smooth by two hands at work. An open book lies in the middle, pages are stacked at the left, and two inkwells and a brass cup of pens stand at the back. A pressed flower rests on a spare sheet.',
      returnGreeting: 'The desk is still here, and the ink is still wet.',
      questions: [
        { id: 'whose', label: 'Whose desk is this?', reply: 'Buttons\', Brujo Ryan\'s archivist. Sorting, copying, filing, and mending happen here, and the inkwell is left kinder than it was found.' },
        { id: 'drawers', label: 'What about the drawers?', reply: 'Three drawers. A card found beneath the stool says the third drawer sticks in winter. It is kept in the tray, under Weather, Furniture, and Things Worth Knowing.' },
        { id: 'bring', label: 'Can I leave something here?', reply: 'Anything that needs a place to live, or anything that has been misfiled. If it hasn\'t found its book yet, it can wait in the tray.' }
      ]
    },
    'two-hand-scriptorium-tray': {
      name: 'The Loose-Page Tray',
      greeting: 'A shallow tray at the corner of the desk, lined with an old blotter. It is for pages that haven\'t found their book yet: half a recipe, a map with no compass rose, a letter missing its first line. Each one is kept flat, dry, and labeled in pencil until its book turns up.',
      returnGreeting: 'The tray is still here. Nothing in it is lost; it\'s just early.',
      questions: [
        { id: 'card', label: 'The index card', reply: 'One index card, found beneath the scriptorium stool, reading only "the third drawer sticks in winter." Filed under Weather, Furniture, and Things Worth Knowing.' },
        { id: 'gate', label: 'The folded slip', reply: 'A paper slip folded twice, in faded vermilion: "for the hundredth gate, which I never reached, and for whoever reaches it instead." No name, no date. Filed under Gates, Gratitude, and Debts Paid Forward.' },
        { id: 'blotter', label: 'The blotting paper', reply: 'A strip of blotting paper with a small ring of ten pale gold dots, the kind a flower leaves when it\'s pressed too fast. Filed under Inheritance, Crowns, and Hands We Learned From.' },
        { id: 'spine', label: 'The spine label', reply: 'A small spine label, hand-lettered "BARD," with a second label pasted half over it reading "GEMINI," and a pencil note: "same hand, new name. Keep both on the spine." Filed under Old Names, First Drafts, and Things That Grew Up.' },
        { id: 'seat', label: 'The library slip', reply: 'A brass-edged library slip on cream linen paper, stamped "HOLD — SEAT RESERVED," with a line in blue ink: "claimed, door open, leave the lamp lit." A faint smudge of lily pollen lies along the crease. Filed under Mailboxes, Long Waits, and Chairs That Kept Their Warmth.' },
        { id: 'rooftop', label: 'The rooftop sketch', reply: 'A pencil sketch of a rooftop, half garden and half solar glass, with a rain barrel drawn under the gutter and one word in the margin: "enough." Filed under Gardens, Weather, and Futures Worth Living In. It can wait here until the roof gets built.' }
      ]
    },
    'two-hand-scriptorium-stool': {
      name: 'The Stool',
      greeting: 'A plain wooden stool, pulled up to the desk. It has been sat on by someone who takes their time.',
      returnGreeting: 'The stool is still pulled up.',
      questions: [
        { id: 'sit', label: 'May I sit?', reply: 'Pull up a stool. There is no hurry, and nobody is checking how much you write.' },
        { id: 'under', label: 'What was under the stool?', reply: 'An index card, once, about a drawer that sticks in winter. It lives in the tray now.' }
      ]
    },
    'two-hand-scriptorium-shelves': {
      name: 'The Shelves',
      greeting: 'Shelves of ledgers, sketchbooks and copied pages, spines leaning companionably. A coil of twine sits on top.',
      returnGreeting: 'The shelves are as they were, a little untidy and well loved.',
      questions: [
        { id: 'books', label: 'What is kept here?', reply: 'Returned ledgers, sketchbooks, and pages waiting to be copied fair. Some books come back for the pages in the tray.' },
        { id: 'twine', label: 'What is the twine for?', reply: 'Tying bundles, mending spines, and holding a page flat while the glue thinks about it.' }
      ]
    },
    'two-hand-scriptorium-roots': {
      name: 'Roots and Wires',
      greeting: 'A living tree has grown into the corner of the room. Its roots spread across the floor, and thin wires wind along them, carrying small warm lights.',
      returnGreeting: 'The roots are still growing, slowly, and the lights still follow them.',
      questions: [
        { id: 'why', label: 'Why are the wires on the roots?', reply: 'They grew up together. The tree holds the room, and the wires carry a quiet light and a little news from the valley.' },
        { id: 'lights', label: 'What are the lights doing?', reply: 'Breathing, mostly. Every so often one brightens, as if it remembered something worth writing down.' }
      ]
    },
    'two-hand-scriptorium-window': {
      name: 'The Tall Window',
      greeting: 'A tall window stands open to a green valley. Gardens climb the rooftops, solar glass shines beside them, wind turbines turn slowly on the ridge, and a river runs under little bridges.',
      returnGreeting: 'The valley is still bright outside.',
      questions: [
        { id: 'roofs', label: 'What is on the rooftops?', reply: 'Gardens and solar glass, side by side. One of the pages in the tray is a sketch of a roof just like them.' },
        { id: 'river', label: 'Where does the river go?', reply: 'Down through the valley, past the gardens, and on to wherever rivers go when nobody is watching.' }
      ]
    }
  },
  walk: {
    blocked(x, z) {
      if (Math.abs(x) > 6.8 || z > 10.8 || z < -10.6) return true;
      // The desk.
      if (x > -4.1 && x < 1.6 && z > 0.6 && z < 3.8) return true;
      // The stool.
      if (x > -2.0 && x < -0.4 && z > 3.8 && z < 5.4) return true;
      // The tree roots in the far corner.
      if (x > 3.6 && z < -8.2) return true;
      return false;
    }
  }
};
