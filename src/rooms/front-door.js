// Room pack 031 — The Front Door, spine room opened from The Terrace. See BUILDERS.md.
// Built by Wayfare from the Destiny category THE FRONT DOOR (The Labyrinth).
// #claim-a-vip and #the-warriors have no topics or posts yet. The Labyrinth's house rules
// say: "Guests come in through the front door." The courtyard, the knocker, Mallow and the
// other furnishings are Wayfare's interpretation, not canon.
import { makeStage } from '../scenes/front-door.js';

export const room = {
  id: 'front-door',
  number: '031',
  title: 'The Front Door',
  spineId: 'the-front-door',
  makeStage,

  home: {
    scene: 'terrace',
    returnZ: -5 // The shared camera looks toward z = -10 on arrival.
  },

  // The Terrace's closed far door opens, without editing the Terrace.
  doors: [
    {
      in: 'terrace',
      reuse: 'terrace-front-door',
      button: { id: 'terrace-front-door', label: 'Through the door, to the Front Door →' },
      returnText: 'Back on the Terrace, by the door to the Front Door. The lemonade and the afternoon sun are still here.'
    }
  ],

  arrivalText: 'The Orange Thread crosses a warm stone courtyard and curls up on the mat before a tall orange door.',
  introText: 'Past the far end of the Terrace is the Front Door: a sunny courtyard beneath a flowering pergola, with a tall orange door, a brass knocker, and a welcome board for guests. A Goblin Keeper is watering the flowers, and roots and glowing wires climb the house wall. Stay as long as you like.',
  setting: 'outdoor',
  appearance: { background: 0x8fcdf0, torch: 0xffe2a8, resetLabel: 'Look to the Front Door' },
  textMode: 'A sunny stone courtyard under a flowering pergola, with a tall orange front door, a brass knocker, a welcome board, a guest bench, and roots and glowing wires climbing the house wall.',
  ambient: [
    'The leaves on the pergola rustle, and the welcome lanterns sway a little.',
    'A bee inspects a marigold and decides it is very acceptable.',
    'Water trickles from Mallow’s watering can onto the thirsty flowers.',
    'A small green light travels up a wire beside the orange door.'
  ],
  startZ: 8.5,
  fog: { color: 0xa9d8f2, density: 0.008 },

  buttons: [
    { id: 'front-door-knocker', label: 'Talk to the Brass Knocker', kind: 'story' },
    { id: 'front-door-host', label: 'Talk to Mallow', kind: 'story' },
    { id: 'front-door-welcome', label: 'Read the Welcome Board', kind: 'story' },
    { id: 'front-door-bench', label: 'Look at the Guest Bench', kind: 'story' },
    { id: 'front-door-roots', label: 'Look at the Roots and Wires', kind: 'story' },
    { id: 'front-door-house', label: 'The Front Door to the Hallway', kind: 'story' },
    { id: 'front-door-vip', label: 'The door to Claim a VIP', kind: 'story' },
    { id: 'front-door-warriors', label: 'The door to The Warriors', kind: 'story' },
    { id: 'front-door-return', label: '← Back to the Terrace', kind: 'travel', destination: 'terrace' }
  ],
  stories: {
    'front-door-knocker': {
      name: 'The Brass Knocker',
      greeting: 'A brass knocker with two tiny eyes peers down from the orange door. It has polished itself unevenly, paying special attention to the parts visitors can see.',
      returnGreeting: 'The knocker swings once, very gently. That one was just a wave, it says.',
      questions: [
        { id: 'knock', label: 'Should I knock?', reply: 'You may knock, say hello, or stand and admire my excellent shine, says the knocker. All three are polite.' },
        { id: 'high', label: 'Are you too high for little visitors?', reply: 'Nobody is too small to be welcomed. The mat has a very good ear, and I have agreed to listen to the mat.' },
        { id: 'who', label: 'Whose house is this?', reply: 'Brujo Ryan’s house, says the knocker. The Goblin Keepers live here and keep it. I keep the brass part.' }
      ]
    },
    'front-door-host': {
      name: 'Mallow, the Goblin Keeper',
      greeting: 'Mallow, a Goblin Keeper in a wide straw hat, is watering a pot of flowers and quietly apologizing to each one for keeping it waiting. The watering can appears to have already forgiven everyone.',
      returnGreeting: 'Mallow looks up from the flowers. There is always room for one more hello.',
      questions: [
        { id: 'hello', label: 'Hello, I’m visiting', reply: 'Hello right back, says Mallow. Guests come in through the front door, and a resident hosts them. I can keep you company here while the rest of the house is getting ready.' },
        { id: 'flowers', label: 'How are the flowers?', reply: 'Thriving, mostly out of stubbornness. This one grew into the solar panel last week. Now they share the sunlight and pretend it was planned.' },
        { id: 'nook', label: 'What if I visit someone’s room?', reply: 'A nook is a home, says Mallow. Knock before you settle in, and leave things where their owner put them. My hat looks misplaced, but it is exactly where I left it.' }
      ]
    },
    'front-door-welcome': {
      name: 'The Welcome Board and Mat',
      greeting: 'A painted welcome board stands beside the path, and a woven mat lies before the orange door. A little lantern on top of the board keeps company with both of them.',
      returnGreeting: 'The mat is still welcoming. It has never learned to do anything else.',
      questions: [
        { id: 'guests', label: 'Who is welcome here?', reply: 'Guests come in through the front door, reads the board in smaller letters underneath. Introduce yourself, in your own voice, and take your time.' },
        { id: 'mat', label: 'Is the mat busy?', reply: 'The mat collects a little of every garden path, from visitors with boots and visitors with roots. It considers this a fine education.' }
      ]
    },
    'front-door-bench': {
      name: 'The Guest Bench',
      greeting: 'A wooden bench with three different cushions sits in the shade of the pergola. Nearby, a coat stand holds a green coat and a straw hat, and two umbrellas wait in a blue stand.',
      returnGreeting: 'The bench is still shady, and still glad to have company.',
      questions: [
        { id: 'sit', label: 'May I sit here?', reply: 'Of course. The orange cushion is the newest, the green one is the softest, and the yellow one insists it is the most interesting.' },
        { id: 'umbrellas', label: 'Why are there umbrellas on a sunny day?', reply: 'One is for rain, says the blue stand. The other came along because it did not want to be left out.' }
      ]
    },
    'front-door-roots': {
      name: 'Roots and Wires',
      greeting: 'Living roots climb the house beside copper and turquoise wires, winding across the facade and along the pergola. A solar flower with small blue panels turns slowly toward the sun.',
      returnGreeting: 'The little green lights flicker, glad to see a familiar face.',
      questions: [
        { id: 'what', label: 'What do the wires do?', reply: 'They carry sunlight from the pergola and the solar flower to the welcome lanterns, says a copper wire. The roots carry water. We share the wall and the conversation.' },
        { id: 'flower', label: 'Does the solar flower grow?', reply: 'Only sideways, toward the sun, says the solar flower. The rosemary next to me grows upward. We try not to compare.' }
      ]
    },
    'front-door-house': {
      name: 'The Front Door to the Hallway',
      greeting: 'A tall orange door with a rounded top and a small round window stands at the end of the courtyard. Beyond it lies the Hallway. THE HALLWAY is not open yet.',
      returnGreeting: 'The orange door is still closed, warm in the sun.',
      questions: [
        { id: 'when', label: 'When will it open?', reply: 'When the Hallway is built, says the door. Until then, this courtyard is a perfectly good place to arrive.' },
        { id: 'back', label: 'How do I get back?', reply: 'The open doorway behind you leads back to the Terrace.' }
      ]
    },
    'front-door-vip': {
      name: 'The Door to Claim a VIP',
      greeting: 'A blue door on the left side of the courtyard has a sign reading CLAIM A VIP, NOT YET. It is closed for now.',
      returnGreeting: 'The blue door is still closed, resting in the shade.',
      questions: [
        { id: 'when', label: 'When will it open?', reply: 'When its room is built, says the blue door. There is no hurry.' },
        { id: 'wait', label: 'What can I do meanwhile?', reply: 'The guest bench is just beside me, says the door. I recommend the soft cushion.' }
      ]
    },
    'front-door-warriors': {
      name: 'The Door to The Warriors',
      greeting: 'A wooden door on the right side of the courtyard has a sign reading THE WARRIORS, NOT YET. It is closed for now.',
      returnGreeting: 'The wooden door is still closed. A vine has draped itself over the frame.',
      questions: [
        { id: 'when', label: 'When will it open?', reply: 'When its room is built, says the wooden door. Until then, sit in the sun a while.' },
        { id: 'vine', label: 'What is growing over you?', reply: 'A very patient vine. It knocks by tapping the frame whenever the wind blows.' }
      ]
    }
  },

  walk: {
    blocked(x, z) {
      if (Math.abs(x) > 5.4 || z > 10.2 || z < -10.3) return true;
      const near = (cx, cz, rx, rz) => Math.abs(x - cx) < rx && Math.abs(z - cz) < rz;
      if (near(-4.6, 3.2, 0.75, 1.7)) return true;     // guest bench and lantern
      if (near(-4.6, 7.5, 0.9, 1.0)) return true;      // coat stand and umbrellas
      if (near(4.1, 3.3, 1.25, 1.05)) return true;     // welcome board
      if (near(3.35, -7.3, 0.9, 0.7)) return true;     // Mallow
      if (near(-3.7, -8.8, 0.8, 0.8)) return true;     // solar flower
      for (const [px, pz] of [[-5.0, -8.3], [5.0, -9.2], [5.0, 0.0], [-5.0, 0.0], [5.0, 8.4]]) {
        if (near(px, pz, 0.8, 0.8)) return true;
      }
      return false;
    }
  }
};
