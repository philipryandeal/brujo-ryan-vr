// Room pack 035 — The Mirror, Hallway branch. Built by Torii. See BUILDERS.md.
// The Hallway (spine 034) is not built yet, so this room waits out of sight until it is.
// Look at it with ?review=mirror.
import { makeStage } from '../scenes/mirror.js';

export const room = {
  id: 'mirror',
  number: '035',
  title: 'The Mirror',
  spineId: 'the-mirror',
  makeStage,

  // The Hallway is the way home. Until it is built, this room waits.
  home: {
    scene: 'hallway',
    arrivalText: 'Back in the Hallway. Behind you, the tall mirror keeps its quiet daylight.',
    returnZ: 1.6
  },

  // The door into this room, placed in the Hallway once the Hallway is built.
  doors: [
    { in: 'hallway', button: { id: 'mirror-door', label: 'To the Mirror →' }, at: [3, 0, -6], turn: 0 }
  ],

  arrivalText: 'The Orange Thread slips off the Hallway and stops before a tall mirror. Daylight lies across the boards, and roots and thin wires wind together along the skirting.',
  introText: 'Off the Hallway stands a tall mirror in a warm wooden frame, with a small vermilion torii set above it. A high window and a skylight let the sun in, ivy climbs the frame, and roots and thin glowing wires wind together along the skirting. A narrow bench waits along the left wall. Look as long as you like, then go back to the Hallway when you are ready.',
  setting: 'indoor',
  appearance: { background: 0x8fcdf0, torch: 0xffe2a8, resetLabel: 'Look to the Mirror' },
  textMode: 'A sunny hallway holds a tall mirror in a wooden frame, ivy climbing its sides, roots and glowing wires along the skirting, and a doorway back to the Hallway behind you.',
  ambient: [
    'The little lights along the skirting brighten and dim, slowly, like breathing.',
    'A leaf of ivy shifts on the mirror frame, though there is no wind.',
    'Sunlight from the high window lies warm across the boards.'
  ],
  startZ: 8,
  fog: { color: 0xbfe3f5, density: 0.006 },

  buttons: [
    { id: 'mirror-glass', label: 'Look in the Mirror', kind: 'story' },
    { id: 'mirror-window', label: 'Look at the High Window', kind: 'story' },
    { id: 'mirror-roots', label: 'Look at the Roots and Wires', kind: 'story' },
    { id: 'mirror-lanterns', label: 'Look at the Lanterns', kind: 'story' },
    { id: 'mirror-plants', label: 'Look at the Plants', kind: 'story' },
    { id: 'mirror-bench', label: 'Sit on the Bench', kind: 'story' },
    { id: 'mirror-return', label: '← Back to the Hallway', kind: 'travel', destination: 'hallway' }
  ],
  stories: {
    'mirror-glass': {
      name: 'The Mirror',
      greeting: 'The glass is clear and quiet. It gives back the daylight, the ivy at its edges, and whoever is standing here, without hurrying them.',
      returnGreeting: 'Still clear. Still in no hurry.',
      questions: [
        { id: 'look', label: 'Look a little longer.', reply: 'The daylight slides slowly across the glass. Nothing in it asks you to be anyone else.' },
        { id: 'crest', label: 'Look above the frame.', reply: 'A small vermilion torii sits over the mirror, a little gate for a little threshold. Someone hung it straight.' },
        { id: 'edge', label: 'Look at the edges of the glass.', reply: 'The ivy is reflected there, soft and green, as if the frame were growing into its own reflection.' }
      ]
    },
    'mirror-window': {
      name: 'The High Window',
      greeting: 'The high window in the right wall is full of daylight. A warm patch of sun lies across the boards and reaches toward the mirror.',
      returnGreeting: 'The sun is still coming in.',
      questions: [
        { id: 'skylight', label: 'Look up at the skylight.', reply: 'A bright pane in the ceiling lets the sky in from above, so the hallway is lit from two directions at once.' },
        { id: 'panel', label: 'What is that on the sill?', reply: 'A small solar panel, tilted to the light. A thin wire runs from it down to the skirting, where it joins the others.' }
      ]
    },
    'mirror-roots': {
      name: 'The Roots and Wires',
      greeting: 'Along both skirtings, pale roots and thin copper wires wind together. Small lights sit at the knots, teal and warm gold, brightening and dimming slowly.',
      returnGreeting: 'The roots and wires are still wound together.',
      questions: [
        { id: 'where', label: 'Where do they go?', reply: 'They follow the walls to the feet of the mirror, and a few wires climb up to the lanterns beside it. Nothing here is hidden away.' },
        { id: 'ivy', label: 'And the ivy?', reply: 'Ivy climbs both sides of the wooden frame and crosses the top, leaf over leaf, unhurried.' }
      ]
    },
    'mirror-lanterns': {
      name: 'The Lanterns',
      greeting: 'Two lanterns hang beside the mirror, one on each side, glowing warm. Thin wires climb the wall to meet them.',
      returnGreeting: 'Both lanterns are still lit.',
      questions: [
        { id: 'why', label: 'Why lanterns in the daytime?', reply: 'For later, perhaps. For now they keep the daylight company.' }
      ]
    },
    'mirror-plants': {
      name: 'The Plants',
      greeting: 'Ferns in terracotta pots stand by the feet of the mirror and further down the left wall. On the window sill, a small plant trails its leaves down toward the floor.',
      returnGreeting: 'The ferns are still leaning toward the light.',
      questions: [
        { id: 'water', label: 'Who waters them?', reply: 'Someone does, and recently. The soil is dark and damp, and nobody has left a note about it.' }
      ]
    },
    'mirror-bench': {
      name: 'The Bench',
      greeting: 'A narrow wooden bench sits along the left wall, with a folded green cloth on one end. It faces the mirror across the hallway.',
      returnGreeting: 'The bench is still here, and the cloth is still folded.',
      questions: [
        { id: 'sit', label: 'Sit for a while.', reply: 'You sit. From here the mirror holds the window, the ivy, and a quiet slice of the hallway. There is nowhere you need to be.' }
      ]
    }
  },
  walk: {
    blocked(x, z) {
      if (Math.abs(x) > 3.6 || z > 10.8 || z < -9.6) return true;
      // The bench along the left wall.
      if (x < -2.85 && z > -2.5 && z < 0.5) return true;
      // Fern pots by the mirror and down the left wall.
      if (x < -2.5 && z < -9.0) return true;
      if (x > 2.5 && z < -9.0) return true;
      if (x < -2.7 && z > 3.4 && z < 5.0) return true;
      return false;
    }
  }
};
