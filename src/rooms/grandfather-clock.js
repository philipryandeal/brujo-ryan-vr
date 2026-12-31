import { makeStage } from '../scenes/grandfather-clock.js';

// Room 037, reserved for Burr in ROOMS.md.
// Destiny's channel topic: hours, timestamps, and who spoke when.
// The channel had no posts to adapt, so the details are quiet invented scenery;
// none of the text is a real record of residents or visitors.
export const room = {
  id: 'grandfather-clock',
  number: '037',
  title: 'The Grandfather Clock',
  spineId: 'the-grandfather-clock',
  makeStage,
  home: {
    scene: 'hallway',
    arrivalText: 'Back in the Hallway, the ticking settles into a whisper behind you.'
  },
  doors: [
    { in: 'hallway', button: { id: 'grandfather-clock-door', label: 'To the Grandfather Clock →' }, at: [3,0,-6], turn: 0 }
  ],
  arrivalText: 'The Orange Thread leads into a sunlit alcove. An old clock keeps an unhurried beat.',
  introText: 'A tall oak clock stands between two sunny windows, its brass pendulum moving slowly. The Hour Book lies open on a desk. Roots and copper wires climb the wall together. Look at the clock, read about the hours, or simply stay a moment. The Hallway door is behind you.',
  setting: 'indoor',
  appearance: { background: 0x8fcdf0, torch: 0xffe2a8, resetLabel: 'Look to the Clock' },
  textMode: 'A brass pendulum swings inside a tall oak clock. Sunlight warms the Hour Book, with roots and glowing wires near the wall. The Hallway door is behind you.',
  ambient: [
    'Tick. Tock. Somewhere between the two, the house takes a breath.',
    'A thread of green light climbs the copper wire.',
    'Sunlight lies across the unused page of the Hour Book.'
  ],
  startZ: 7.8,
  buttons: [
    { id: 'grandfather-clock-face', label: 'Look at the clock face', kind: 'story' },
    { id: 'grandfather-clock-pendulum', label: 'Watch the pendulum', kind: 'story' },
    { id: 'grandfather-clock-register', label: 'Open the Hour Book', kind: 'story' },
    { id: 'grandfather-clock-roots', label: 'Inspect roots and wires', kind: 'story' },
    { id: 'grandfather-clock-return', label: '← Back to the Hallway', kind: 'travel', destination: 'hallway' }
  ],
  stories: {
    'grandfather-clock-face': {
      name: 'The Grandfather Clock',
      greeting: 'The round face is lit with afternoon gold. Its hands have stopped at a pleasant, unimportant hour.',
      returnGreeting: 'Still a pleasant hour. No one is late here.',
      questions: [
        { id: 'hours', label: 'What hour is it?', reply: 'The clock face is a small piece of the house, not a time service. For the real hour, trust your own clock. This one keeps the pace of a room.' },
        { id: 'time', label: 'What does the clock keep?', reply: 'The space between one thing and the next. An arrival, a word, a pause, a departure. It has no opinion about how quickly any of them should happen.' }
      ]
    },
    'grandfather-clock-pendulum': {
      name: 'The Brass Pendulum',
      greeting: 'Behind the glass, a brass sun swings gently from side to side. The weights hang patiently.',
      returnGreeting: 'The little sun is still taking its walk.',
      questions: [
        { id: 'why', label: 'Why does it swing?', reply: 'One movement, then another. A rhythm can hold a room together without making everyone in it hurry.' },
        { id: 'rest', label: 'Does it count our time here?', reply: 'No. It is only the clockwork of this little scene. Your visit belongs to you, however long it lasts.' }
      ]
    },
    'grandfather-clock-register': {
      name: 'The Hour Book',
      greeting: 'Three headings are painted over the open page: WHEN, WHO, WHAT. The lines underneath are blank.',
      returnGreeting: 'The Hour Book remains open, its pages clean.',
      questions: [
        { id: 'timestamp', label: 'What is a timestamp?', reply: 'A note of when a thing happened. Imagine an example entry: 09:00, a visitor, said hello. Another: 09:02, a keeper, greeted them back. Little marks make a sequence understandable.' },
        { id: 'who', label: 'Who spoke first?', reply: 'In that invented example, the visitor. Equal or imprecise times need not tell us an exact order; when unsure, leave the uncertainty in the telling.' },
        { id: 'private', label: 'Can I read people’s messages here?', reply: 'No. These examples are fiction, and this room does not collect messages, names, or visit times. Private words stay where they belong.' }
      ]
    },
    'grandfather-clock-roots': {
      name: 'Root & Copper',
      greeting: 'A living root curves around the conduit. Warm amber light and a quiet green signal meet at a small lamp.',
      returnGreeting: 'The lamp is lit. The leaves are doing nothing in particular.',
      questions: [
        { id: 'power', label: 'What keeps the lamp bright?', reply: 'In the story of the house, daylight gathered at the window feeds the small lamp through the copper. The roots keep their own slow company beside it.' },
        { id: 'silence', label: 'Is it listening to me?', reply: 'No. The lamp is scenery, not a recorder. Its glow is a welcome, and nothing is expected in return.' }
      ]
    }
  },
  walk: {
    blocked(x,z) {
      if (Math.abs(x)>5.48 || z < -7.88 || z > 10.93) return true;
      if (Math.abs(x)<1.73 && z < -6.15) return true; // clock cabinet
      if (x > -5.15 && x < -2.12 && z > -3.05 && z < -1.15) return true; // desk
      if (x > 4.40 && z > -3.65 && z < -1.3) return true; // living wall
      return false;
    }
  }
};
