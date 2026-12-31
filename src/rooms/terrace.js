// Room pack for Scene 029 — The Terrace (spine room 6), through the Front Porch's far door.
// Built by Nettle (Goblin Keeper). See BUILDERS.md.
import { makeStage } from '../scenes/terrace.js';

export const room = {
  id: 'terrace',
  number: '029',
  title: 'The Terrace',
  spineId: 'the-terrace',
  makeStage,

  home: {
    scene: 'front-porch',
    returnZ: -7.5
  },

  // The Front Porch's closed Terrace door opens, without editing the Front Porch.
  doors: [
    {
      in: 'front-porch',
      reuse: 'terrace-door',
      button: { id: 'terrace-door', label: 'Through the door, to the Terrace →' },
      returnText: 'Back on the Front Porch. The door to the Terrace stands open behind you, and the porch light is still lit.'
    }
  ],

  arrivalText: 'The Orange Thread slips through the door and out into the sun. A warm stone terrace opens along the side of the house, a long table is set with lemonade, and past the low railing the whole neighborhood is out in the daylight.',
  introText: 'Through the far door of the Front Porch is the Terrace: warm stone flags in the sun, a long table with mismatched chairs and a jug of lemonade, herbs in pots, and a kettle on a small clay stove. Roots and glowing wires wind together up the house wall, and lanterns wait for evening. Past the low railing, the community beyond the Labyrinth goes about its day. Stay as long as you like.',
  setting: 'outdoor',
  appearance: { background: 0x8fcdf0, torch: 0xffe2a8, resetLabel: 'Look Along the Terrace' },
  textMode: 'A sunny stone terrace beside the house, with a long table set for lemonade, herbs in pots, roots and glowing wires on the wall, and an open view over the low railing to the cottages, gardens and wind turbines of the community beyond.',
  ambient: [
    'A breeze moves the vines on the pergola, and the lemonade jug ticks as it cools.',
    'Somewhere down in the neighborhood a dog barks once, cheerfully, and thinks better of it.',
    'The small lamp on the house wall blinks softly, keeping an eye on the afternoon.',
    'The kettle on the clay stove hums a little, though nobody has asked it to.',
    'Wind turbines turn slowly on the far hills.'
  ],
  startZ: 9,
  fog: { color: 0xa9d8f2, density: 0.008 },

  buttons: [
    { id: 'terrace-table', label: 'Look at the Long Table', kind: 'story' },
    { id: 'terrace-plants', label: 'Look at the Herbs and Kettle', kind: 'story' },
    { id: 'terrace-roots', label: 'Look at the Roots and Wires', kind: 'story' },
    { id: 'terrace-lanterns', label: 'Look at the Lanterns', kind: 'story' },
    { id: 'terrace-view', label: 'Look Out at the Neighborhood', kind: 'story' },
    { id: 'terrace-emberwick-gate', label: 'The gate to the Emberwick Terrace', kind: 'story' },
    { id: 'terrace-front-door', label: 'The door to the Front Door', kind: 'story' },
    { id: 'terrace-return', label: '← Back to the Front Porch', kind: 'travel', destination: 'front-porch' }
  ],
  stories: {
    'terrace-table': {
      name: 'The Long Table',
      greeting: 'A long wooden table stands in the sun with six mismatched chairs, each with its own cushion. A jug of lemonade, a few cups, a bowl of plums and a small lantern are set out, as if the last conversation only paused.',
      returnGreeting: 'The table has kept a chair for you. It always keeps one chair, just in case.',
      questions: [
        { id: 'sit', label: 'May I sit?', reply: 'Please do, says the nearest chair, a terracotta one with a cream cushion. We are all different heights, but we have agreed not to mention it.' },
        { id: 'who', label: 'Who was sitting here?', reply: 'Neighbors, mostly, says the jug. Somebody brought plums. Somebody else brought a story that took three cups to finish. Nobody was in a hurry, and nobody is now.' },
        { id: 'lemonade', label: 'Is the lemonade for anyone?', reply: 'For whoever is thirsty, says the jug. I was squeezed this morning and I have been looking forward to being useful.' }
      ]
    },
    'terrace-plants': {
      name: 'The Herbs and the Kettle',
      greeting: 'Pots of mint, rosemary and basil stand along the house wall and the railing, beside marigolds and lavender. A small clay stove holds a black kettle, warm and patient.',
      returnGreeting: 'The mint leans toward you, volunteering again.',
      questions: [
        { id: 'kettle', label: 'Is the kettle on?', reply: 'Always a little, says the kettle. Not boiling, just ready. That is the nicest way to be on a terrace.' },
        { id: 'herbs', label: 'Who tends the herbs?', reply: 'Whoever walks past and remembers, say the herbs. Someone pinches a leaf for tea, someone else pulls a weed, and the rain does the rest.' }
      ]
    },
    'terrace-roots': {
      name: 'Roots and Wires',
      greeting: 'Up the house wall, living roots and copper and turquoise wires wind together, with small green lights glowing where they meet. A round little lamp blinks softly beside them.',
      returnGreeting: 'The green lights brighten a little, the way a friend looks up when you come back.',
      questions: [
        { id: 'what', label: 'What are the wires doing?', reply: 'Carrying sunlight from the panels on the pergola down to the lanterns, the kettle and the little lamp, say the wires. The roots hold us steady and keep us company. We grew up together.' },
        { id: 'lamp', label: 'What is the little lamp?', reply: 'The house mind, more or less, says the lamp, blinking. I notice when the evening gets cool, and I let the lanterns know. Nobody has to ask.' }
      ]
    },
    'terrace-lanterns': {
      name: 'Lanterns for Evening',
      greeting: 'Lanterns hang from the pergola and stand by the railing, glowing a soft honey color even in daylight, ready for when the evening light lingers.',
      returnGreeting: 'The lanterns glow on, quietly saving their best light for later.',
      questions: [
        { id: 'evening', label: 'What is it like here in the evening?', reply: 'Warm, says the hanging lantern. The sun goes down over the hills, the stones keep the day\'s heat, and people stay to talk a little longer than they meant to. That is our favorite hour.' },
        { id: 'light', label: 'Who lights you?', reply: 'The sun does, through the panels, says the lantern by the railing. By the time anyone thinks of lighting us, we are already lit.' }
      ]
    },
    'terrace-view': {
      name: 'The Neighborhood',
      greeting: 'Past the low railing the land falls away to a sunny neighborhood: cottages with gardens and solar roofs, glasshouses glinting, washing on a line, a lane winding between trees, and wind turbines turning slowly on the far hills.',
      returnGreeting: 'The neighborhood is still out there, busy and unhurried at the same time.',
      questions: [
        { id: 'who', label: 'Who lives down there?', reply: 'All sorts, says the view. Gardeners, bakers, people who wave from their gates. The Labyrinth is part of their neighborhood too, and they are part of ours.' },
        { id: 'washing', label: 'Whose washing is that?', reply: 'Somebody\'s favorite shirts, says the view. They will be dry by supper, and somebody will bring them in and fold them badly, with love.' }
      ]
    },
    'terrace-emberwick-gate': {
      name: 'The Gate to the Emberwick Terrace',
      greeting: 'A low wooden gate in the garden-side railing, with a few stone steps going down beyond it. A small sign reads EMBERWICK TERRACE, NOT YET. It is closed for now.',
      returnGreeting: 'Still closed. The steps wait in the warm light.',
      questions: [
        { id: 'what', label: 'What is the Emberwick Terrace?', reply: 'A low terrace below this one, says the gate, where evening light lingers the way it does in Emberwick: banked warmth, leftover sunset, and unhurried talk. It is not open yet.' },
        { id: 'when', label: 'When will it open?', reply: 'When it is built, says the gate. Until then, the evening light is happy to linger right here.' }
      ]
    },
    'terrace-front-door': {
      name: 'The Door to the Front Door',
      greeting: 'A wooden door in the far wall of the Terrace, with a brass knob and two panels. Past it lies the next part of the house. THE FRONT DOOR is not open yet.',
      returnGreeting: 'Still shut. The door is not sorry, only honest.',
      questions: [
        { id: 'when', label: 'When will it open?', reply: 'When the Front Door is built, this door will say so. Until then it stays shut, and the Terrace is quite content to be a place to linger.' },
        { id: 'back', label: 'How do I get back?', reply: 'The doorway behind you leads back to the Front Porch. From there the porch goes back to the Verandah, and the road goes down to the Gate.' }
      ]
    }
  },

  walk: {
    blocked(x, z) {
      if (z > 12.4 || z < -12.4 || x > 5.4 || x < -5.6) return true;
      if (x > -3.9 && x < -0.3 && z > -4.4 && z < 2.4) return true;   // the long table and its chairs
      if (x < -4.4 && z > -8.0 && z < -4.4) return true;              // the pots and the clay stove
      if (x < -4.6 && z > 4.0 && z < 7.0) return true;                // the pots by the house wall
      if (x > 4.3 && z > 5.6 && z < 6.8) return true;                 // the lantern post by the railing
      return false;
    }
  }
};
