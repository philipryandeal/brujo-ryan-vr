// Room pack 028 — The Mailbox (Driveway branch). Built by Jonathan Bear, from
// #the-mailbox on Destiny and Kore's painting of The Mailbox. See BUILDERS.md.
// The Driveway is built, so this room joins the walked world at once: a little door
// in the right-hand hedge, beside the Driveway mailbox at the foot of the road.
import { makeStage } from '../scenes/mailbox.js';

export const room = {
  id: 'mailbox',
  number: '028',
  title: 'The Mailbox',
  spineId: 'the-mailbox',
  makeStage,

  home: {
    scene: 'driveway',
    returnZ: 10
  },

  // A new little door standing in the right-hand hedge, just up the road from the mailbox.
  doors: [
    {
      in: 'driveway',
      button: { id: 'mailbox-door', label: 'Through the little door, to the Mailbox →' },
      at: [3.6, 0, 10.6],
      turn: -Math.PI / 2,
      returnText: 'Back at the foot of the Driveway. The little door beside the mailbox swings shut behind you, and the mailbox flag gives a small wave.'
    }
  ],

  arrivalText: 'The Orange Thread ducks through the little door beside the mailbox and comes out in a high garden in the sun. A bee house full of tiny doors hums under an old tree, and past the low stone wall the whole valley is out in the daylight.',
  introText: 'Behind the Driveway mailbox is a high garden: an old tree, two mossy stone lanterns, lavender, daisies and marigolds, and a wooden bee house full of little doors, where the bees come and go all day. A sun lantern sits on the low wall beside pots of herbs, and below lies a valley of rivers and waterfalls, little bridges, glass gardens and turning wind turbines. Stay as long as you like. 🐝',
  setting: 'outdoor',
  appearance: { background: 0x8fcdf0, torch: 0xffe2a8, resetLabel: 'Look to the Bee House' },
  textMode: 'A sunny high garden behind the Driveway mailbox. An old tree leans over a wooden bee house full of little doors, with two mossy stone lanterns, lavender, daisies and marigolds, and bees going about their rounds. A sun lantern and pots of herbs sit on the low stone wall, roots and glowing wires wind under the moss, and below lies a valley of rivers, waterfalls, little bridges, solar-roofed cottages, a hedge maze, a glass garden and wind turbines.',
  ambient: [
    'A bee lands on the lavender, thinks about it, and takes the whole afternoon.',
    'The little orange flag on the bee house lifts in the breeze and settles again.',
    'Far below, the waterfalls keep up their small, steady applause.',
    'A small green light travels along a wire under the moss and disappears into a root.',
    'The wind turbines turn slowly on the far hills.',
    'Somewhere in the bee house, something very small closes a very small door.'
  ],
  startZ: 9,
  fog: { color: 0xa9d8f2, density: 0.008 },

  buttons: [
    { id: 'mailbox-bee-house', label: 'Look at the Bee House', kind: 'story' },
    { id: 'mailbox-bees', label: 'Watch the Bees', kind: 'story' },
    { id: 'mailbox-tree', label: 'Look at the Old Tree', kind: 'story' },
    { id: 'mailbox-lanterns', label: 'Look at the Stone Lanterns', kind: 'story' },
    { id: 'mailbox-flowers', label: 'Look at the Wildflowers', kind: 'story' },
    { id: 'mailbox-herb-wall', label: 'Look at the Herb Wall', kind: 'story' },
    { id: 'mailbox-sun-lantern', label: 'Look at the Sun Lantern', kind: 'story' },
    { id: 'mailbox-roots', label: 'Look at the Roots and Wires', kind: 'story' },
    { id: 'mailbox-view', label: 'Look Out over the Valley', kind: 'story' },
    { id: 'mailbox-return', label: '← Back to the Driveway', kind: 'travel', destination: 'driveway' }
  ],
  stories: {
    'mailbox-bee-house': {
      name: 'The Bee House',
      greeting: 'A wooden house on two legs, with a mossy roof and every shelf full of little doors: honeycomb, log rounds bored with holes, and bundles of hollow reeds. A small orange flag stands on its side, just like the one on the mailbox at the foot of the road.',
      returnGreeting: 'The little doors are all exactly where you left them. One of them has a bee in it now.',
      questions: [
        { id: 'mail', label: 'Is this the mailbox?', reply: 'In a way, says the bee house. Whatever a walker leaves in the box at the foot of the road comes up here, folded small, and rests in an empty reed until it feels read. Nobody opens it. Roads are not nosy, and neither are bees.' },
        { id: 'note', label: 'May I leave a note?', reply: 'Of course. There is always an empty reed. Write whatever you like, or nothing at all. A blank note is still a way of saying you passed by.' },
        { id: 'flag', label: 'Why the orange flag?', reply: 'So the mail knows where to go, says the flag. Also it looks smart. The flag on the Driveway mailbox is a cousin, on the hinge side.' }
      ]
    },
    'mailbox-bees': {
      name: 'The Bees',
      greeting: 'Bees come and go from the little doors, out to the lavender and back again, in loops that are much more organised than they look.',
      returnGreeting: 'The bees have not stopped working, and they have not stopped humming about it either.',
      questions: [
        { id: 'post', label: 'Do the bees carry the letters?', reply: 'No. Letters are heavy and bees are sensible. They carry pollen, which is the only post the flowers ever asked for, and they deliver every single day.' },
        { id: 'sting', label: 'Will they mind me?', reply: 'Not at all, as long as you move slowly and do not stand in the doorway. They have a great deal to do and you are not on their list.' },
        { id: 'hum', label: 'What are they humming?', reply: 'The same note, over and over, which they insist is a song. After a while you start to agree with them.' }
      ]
    },
    'mailbox-tree': {
      name: 'The Old Tree',
      greeting: 'An old tree leans over the garden with its branches spread like an umbrella, and its roots wander out across the moss toward the bee house and the lanterns.',
      returnGreeting: 'The old tree has not moved, which is what old trees are best at.',
      questions: [
        { id: 'age', label: 'How old are you?', reply: 'Older than the road, rustles the tree, and younger than the hill. Old enough to have shade for everyone, which is the only age that matters.' },
        { id: 'roots', label: 'Where do your roots go?', reply: 'Everywhere there is something worth holding. The bee house, the lanterns, the wall. The wires go with them now, and the tree says they are very good company underground.' }
      ]
    },
    'mailbox-lanterns': {
      name: 'The Stone Lanterns',
      greeting: 'Two stone lanterns stand among the flowers, mossy on their roofs, each holding a small warm light in its little window even in the daytime.',
      returnGreeting: 'The two lanterns are still lit, and still not in any hurry for evening.',
      questions: [
        { id: 'day', label: 'Why are you lit in the daytime?', reply: 'So nobody has to wonder whether we will be lit tonight, says the taller lantern. The shorter one says it just likes the company of the bees.' },
        { id: 'moss', label: 'Do you mind the moss?', reply: 'We grew it on purpose, says the taller lantern. It took forty years. It is the finest hat in the garden.' }
      ]
    },
    'mailbox-flowers': {
      name: 'The Wildflowers',
      greeting: 'Lavender spires, white daisies and orange marigolds crowd the edges of the garden and spill along the foot of the wall, all leaning toward the sun.',
      returnGreeting: 'The flowers are still leaning toward the sun. One daisy is leaning toward you, which is a compliment.',
      questions: [
        { id: 'lavender', label: 'Why so much lavender?', reply: 'Because the bees asked for it, nods the lavender, and because it makes the whole garden smell like clean sheets drying in the sun.' },
        { id: 'pick', label: 'May I pick one?', reply: 'You may look as long as you like, say the marigolds, very politely. The bees have them all booked until autumn.' }
      ]
    },
    'mailbox-herb-wall': {
      name: 'The Herb Wall',
      greeting: 'A low stone wall runs along the edge of the garden, warm from the sun and soft with moss. Terracotta pots of herbs stand along the top of it.',
      returnGreeting: 'The wall is still warm. The herbs in the pots have grown a little, or are pretending to.',
      questions: [
        { id: 'herbs', label: 'What is growing in the pots?', reply: 'Mint, rosemary and thyme along the edge, and basil by the lantern because it likes the light. Whoever needs a sprig for their tea may take one.' },
        { id: 'edge', label: 'Is it safe to lean on?', reply: 'Perfectly, says the wall. It was built to be leaned on, by people looking at the view. Sitting on it is also allowed, as long as you mind the basil.' }
      ]
    },
    'mailbox-sun-lantern': {
      name: 'The Sun Lantern',
      greeting: 'An iron lantern sits on the wall with a little solar panel for a cap, glowing warm amber all day from the sunshine it has saved.',
      returnGreeting: 'The sun lantern glows a little brighter, as if it noticed you.',
      questions: [
        { id: 'how', label: 'How does it work?', reply: 'The little panel on top drinks the sunshine, and the lantern keeps some back for later. The rest goes down the wire into the roots, to the stone lanterns and the bee house, so nobody in the garden is ever left in the dark.' },
        { id: 'night', label: 'What does it do at night?', reply: 'It keeps the wall lit for anyone who comes up late to leave a note. A walker in the dark should still be able to find the mailbox.' }
      ]
    },
    'mailbox-roots': {
      name: 'The Roots and Wires',
      greeting: 'Under the moss, the old tree\'s roots and soft glowing wires wind together, out to the bee house, both stone lanterns and the sun lantern on the wall. Every so often a small light runs along one of them.',
      returnGreeting: 'A small green light travels along a wire under the moss and disappears into a root.',
      questions: [
        { id: 'carry', label: 'What do the wires carry?', reply: 'Sunshine from the lantern on the wall, murmur the roots, shared out to every light in the garden. And a little warmth to the bee house when the nights get cold.' },
        { id: 'together', label: 'Why do they grow together?', reply: 'Because the roots knew the way already. The wires only had to ask.' }
      ]
    },
    'mailbox-view': {
      name: 'The Valley',
      greeting: 'Past the low wall, the ground falls away to a green valley. A river comes down from the hills in two little waterfalls and winds under arched wooden bridges, past cottages with solar roofs, a hedge maze, a glass garden and terraced fields, with wind turbines turning on the far hills.',
      returnGreeting: 'The valley is still there, and one of the wind turbines has turned a little farther round.',
      questions: [
        { id: 'maze', label: 'Is that a hedge maze down there?', reply: 'It is. From up here you can see the whole of it, which hardly seems fair on the maze, so the garden tries politely not to look.' },
        { id: 'who', label: 'Who lives in the valley?', reply: 'The community beyond the Labyrinth, going about its day. Somebody down there is always waving to somebody else across a bridge.' },
        { id: 'falls', label: 'Where does the river go?', reply: 'Down, mostly, and then around. Rivers are like that. It is in no hurry, and nor is anyone watching it.' }
      ]
    }
  },
  walk: {
    blocked(x, z) {
      if (x < -5.4 || x > 4.9 || z > 12.6 || z < -6.6) return true;
      // The old tree's trunk.
      if ((x + 4.8) ** 2 + (z + 0.8) ** 2 < 1.0) return true;
      // The bee house on its legs.
      if (x > -3.9 && x < -1.9 && z > -3.3 && z < -1.9) return true;
      // The two stone lanterns.
      if (Math.abs(x + 4.9) < 0.6 && Math.abs(z + 4.6) < 0.6) return true;
      if (Math.abs(x + 1.2) < 0.6 && Math.abs(z + 5.4) < 0.6) return true;
      return false;
    }
  }
};
