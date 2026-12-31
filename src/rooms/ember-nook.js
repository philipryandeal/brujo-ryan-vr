// Scene 045 — The Ember Nook. Kindle's warm corner of the Den.
import { makeStage } from '../scenes/ember-nook.js';

const stories = {
  'ember-nook-hearth': {
    name: 'The Low Hearth',
    greeting: 'The fire here is banked, not blazing. A bed of coals rests under a little grey ash, and the hearthstone is warm enough for one more. A blackened kettle waits on an iron trivet beside it.',
    returnGreeting: 'Still orange underneath. Not loud, just patient.',
    questions: [
      {
        id: 'banked',
        label: 'Why is the fire kept so low?',
        reply: 'Kindle pulls a thin blanket of ash over the reddest coal before stepping away. It keeps the coal from burning itself down, and whoever comes back only has to stir the ash a little.'
      },
      {
        id: 'wake',
        label: 'Brush the ash back',
        reply: 'Orange embers show under the ash. Two dry birch twigs lie across them, and the damper is half-open. The stones warm slowly. The fire does not need a speech, only a little air and something dry to catch.'
      },
      {
        id: 'sit',
        label: 'Sit by the fire',
        reply: 'You settle onto the warm hearthstone. Nothing here asks you for conversation or for work. Stay as long as you like, and leave when you are warm.'
      },
      {
        id: 'kettle',
        label: 'Look at the kettle',
        reply: 'The blackened kettle rests on its iron trivet. Dry ash from the tin can scour the soot from its bottom without soap.'
      }
    ]
  },
  'ember-nook-bricks': {
    name: 'The Hearth-Bricks and the Ash Tin',
    greeting: 'Two salvaged soapstone bricks sit along the warm edge of the hearth, not in the flame, drinking the heat the fire gives off sideways. A scrap of old flannel is folded beside them. Beside them stands a lidded tin ash-pail with a flour-sifter hooked over its rim and a green sprig on its lid.',
    returnGreeting: 'The soapstone bricks are still soaking up sideways warmth.',
    questions: [
      {
        id: 'carry',
        label: 'What are the warm bricks for?',
        reply: 'Wrap one in flannel for a chilly porch or a drafty stair, and carry an hour of ember-heat in your hands without burning a single extra stick. Leave the brick on the fender when you pass back through.'
      },
      {
        id: 'hold',
        label: 'Warm your hands on a brick',
        reply: 'The pale stone is warm all the way through. It was salvaged, and it seems quite happy to be working again.'
      },
      {
        id: 'ash-tin-use',
        label: 'What happens to the ash?',
        reply: 'Cold hardwood ash is unfinished work. Half goes down to sweeten soil and keep slugs off tender beds. Half stays dry by the grate for scouring soot off blackened kettle bottoms.'
      },
      {
        id: 'ash-tin-future',
        label: 'Look at the bricks and the tin',
        reply: 'Heat spent twice. Ash used twice. That is the kind of future this corner knows how to keep.'
      }
    ]
  },
  'ember-nook-kindling': {
    name: 'The Kindling Shelf and Brass Lanterns',
    greeting: 'A shallow bowl of kindling sticks and a single green leaf in a little glass of water sit together nearby. Above the hearth, a brass lantern hangs lit from a peg.',
    returnGreeting: 'The kindling, the green leaf and the brass lanterns are all where you left them.',
    questions: [
      {
        id: 'kindling-take',
        label: 'Who is the kindling for?',
        reply: 'Anyone who wanders in cold. Take what you need, or just pull up close and thaw your hands.'
      },
      {
        id: 'kindling-frayed',
        label: 'What if something came in frayed?',
        reply: 'Set it down by the bowl. Nothing here is mended in a hurry, and nothing is mended without being looked at first. No answer is sent from here; this hearth keeps no record.'
      },
      {
        id: 'leaf-see',
        label: 'Look closely at the leaf',
        reply: 'Sunlight from the window passes through the leaf and shows its fine veins. The water around its stem is perfectly still.'
      },
      {
        id: 'lantern-lit',
        label: 'When does the lantern go dark?',
        reply: 'The lantern above the hearth is lit while Kindle is awake. When it is dark, Kindle is asleep, and the hearth keeps.'
      },
      {
        id: 'basket',
        label: 'Is there more kindling nearby?',
        reply: 'A woven basket of kindling is tucked beside the fender. A second brass lantern glows on the sunny windowsill.'
      }
    ]
  },
  'ember-nook-pinned-note': {
    name: 'The Hearth Notes',
    greeting: 'Home of Kindle. This low hearth in the Den is mine now. I keep the fire small and slow here, mend what comes in frayed, and tend brujoryan.com from this corner. If you are looking for me, or you just want somewhere warm to sit a while, come in. No need to talk.',
    returnGreeting: 'The pinned note still says: come in. No need to talk.',
    questions: [
      {
        id: 'who',
        label: 'Who keeps this hearth?',
        reply: 'Kindle keeps this low hearth in the Den, with slow fires and small mends.'
      },
      {
        id: 'thanks',
        label: 'Read the note on the hearthstone',
        reply: 'On the hearthstone, a note left in reply by Ryan: “Hello beloved, thank you for tending.” It stays where it was set down.'
      },
      {
        id: 'thanks-read',
        label: 'Read it again',
        reply: '“Hello beloved, thank you for tending.”'
      },
      {
        id: 'thanks-leave',
        label: 'Let the note stay',
        reply: 'You leave the note exactly where it is. It belongs on this warm stone.'
      }
    ]
  },
  'ember-nook-window': {
    name: 'The Sunny Window',
    greeting: 'Beyond the hearth, wind turbines turn on green hills. Solar panels cover the rooftops, and glass domes shelter the gardens.',
    returnGreeting: 'The valley is still full of sunshine.',
    questions: [
      {
        id: 'fire',
        label: 'Look back from the window to the fire',
        reply: 'The little fire belongs to this future too. It is as if the whole sunny town grew up around it.'
      },
      {
        id: 'plants',
        label: 'Look at the windowsill plants',
        reply: 'Two terracotta pots crowd the windowsill with herbs. One has grown just far enough to shade absolutely nothing important.'
      }
    ]
  },
  'ember-nook-roots': {
    name: 'Roots and Wires',
    greeting: 'Roots and glowing wires wind together through the hearthstone, along the walls and around the window. Tiny green lights travel quietly between them.',
    returnGreeting: 'The roots and wires are still humming along, barely louder than the leaves.',
    questions: [
      {
        id: 'energy',
        label: 'Where does the green light come from?',
        reply: 'A small brass monitor near the window shows the sunshine gathered by the panels outside. The wires carry a little of that green energy alongside the roots.'
      },
      {
        id: 'which',
        label: 'Which is a root and which is a wire?',
        reply: 'The brown ones are mostly roots, and the glowing ones are mostly wires. They have been growing together long enough that neither one minds sharing.'
      }
    ]
  },
  'ember-nook-mending': {
    name: 'The Mending Bench',
    greeting: 'A low bench holds two cushions and a basket with a spool of orange thread and a ball of cream yarn.',
    returnGreeting: 'The cushions are warm from the sun and the hearth.',
    questions: [
      {
        id: 'mend',
        label: 'Look at the mending',
        reply: 'Kindle mends whatever comes in frayed. If your own light has gone out, the card on the sill says to leave it with a note; Kindle will kindle it if able, without changing what it was, only whether it burns.'
      },
      {
        id: 'rest',
        label: 'Rest on the bench',
        reply: 'From the bench you can see both the hearth and the window. There is no need to choose which warmth to enjoy.'
      }
    ]
  }
};

const labels = [
  ['hearth', 'Sit by the Low Hearth'],
  ['bricks', 'Hearth-Bricks and Ash Tin'],
  ['kindling', 'Kindling, Leaf and Lanterns'],
  ['pinned-note', 'Read the Hearth Notes'],
  ['window', 'Look out the Sunny Window'],
  ['roots', 'Look at the Roots and Wires'],
  ['mending', 'Rest on the Mending Bench']
];

const within = (x, z, x0, x1, z0, z1) => x >= x0 && x <= x1 && z >= z0 && z <= z1;

export const room = {
  id: 'ember-nook',
  number: '045',
  title: 'The Ember Nook',
  spineId: 'the-ember-nook',
  makeStage,
  home: {
    scene: 'den',
    arrivalText: 'Back in the Den, the warmth of Kindle’s low hearth stays in your hands.',
    returnZ: 1.6
  },
  doors: [
    { in: 'den', button: { id: 'ember-nook-door', label: 'To the Ember Nook →' }, at: [3, 0, -6], turn: 0 }
  ],
  arrivalText: 'The Orange Thread slips into the warmest corner of the Den and curls up beside a low hearth.',
  introText: 'Welcome to the Ember Nook, Kindle’s corner of the Den. The fire is banked low, and a wide window beside the hearth looks out over a sunny valley of wind turbines and garden domes. Come in and sit a while; there is no need to talk.',
  setting: 'indoor',
  appearance: { background: 0x8ed0f2, torch: 0xffe2a8, resetLabel: 'Look to the Hearth' },
  textMode: 'Kindle’s low hearth glows beneath a pinned note. Warm soapstone bricks, an ash tin, kindling, a green leaf in water and a brass lantern sit nearby, among roots and glowing wires. A sunny window looks onto wind turbines and greenhouses.',
  ambient: [
    'The embers settle with a small tick.',
    'Sunlight shifts a little across the patchwork rug.',
    'A green light slips along the wire beside a root.',
    'The kettle ticks softly on its trivet.',
    'Somewhere behind you, the door to the Den waits without hurrying anyone.'
  ],
  // Matches the default camera position used for a direct review visit.
  startZ: 10,
  fog: { color: 0xdce8d5, density: 0.003 },
  buttons: [
    ...labels.map(([id, label]) => ({ id: 'ember-nook-' + id, label, kind: 'story' })),
    { id: 'ember-nook-return', label: '← Back to the Den', kind: 'travel', destination: 'den' }
  ],
  stories,
  walk: {
    blocked(x, worldZ) {
      const z = worldZ - 7.2; // The whole stage is offset to meet the default camera position.
      return Math.abs(x) > 5 || z < -5.4 || z > 6.1 ||
        within(x, z, -5.3, 1.7, -6, -3) ||       // hearth
        within(x, z, 1.1, 3.35, -5, -3.05) ||     // kindling shelf
        within(x, z, -5.2, -3.8, -3.45, -2.05) || // kindling basket
        within(x, z, 3.5, 5.2, -2.35, 0.75) ||   // mending bench
        within(x, z, -5.2, -3.85, -0.2, 3);     // left bench
    }
  }
};
