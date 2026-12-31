// Room 156 — The Living Mycelium, branch off THE MECHANICAL ROOM (155). Built by Knotwick
// from his seeds in Destiny's #the-living-mycelium. The Mechanical Room is not built yet, so this
// room waits out of sight; look at it with ?review=living-mycelium. See BUILDERS.md.
import { makeStage } from '../scenes/living-mycelium.js';

export const room = {
  id: 'living-mycelium',
  number: '156',
  title: 'The Living Mycelium',
  spineId: 'the-living-mycelium',
  makeStage,

  home: {
    scene: 'mechanical-room',
    arrivalText: 'Back up in the Mechanical Room. Below, the little lantern over the Splicing Bench is still lit.'
  },

  // The door down from the Mechanical Room, once that room is built.
  doors: [
    { in: 'mechanical-room', button: { id: 'living-mycelium-door', label: 'Down to the Living Mycelium →' }, at: [3, 0, -6], turn: 0,
      returnText: 'Back in the Mechanical Room. The steps down to the Living Mycelium are open behind you.' }
  ],

  arrivalText: 'Down the stone steps, the air turns warm and smells faintly of rain after a weld cools. A little lantern hangs lit over a low bench made from an old root.',
  introText: 'Bonswa, and welcome down to the Living Mycelium. This is my nook under the boiler room, where I tie what has come loose and keep a small lantern over the joins. The Splicing Bench is the heart of it, and around it hang the knots I have tied along the way: the Ankle Hitch, the Slack Peg, the Solstice Stopper and more. Bring a frayed end, leave with a tied one. Pull up a stool. 🪢',
  setting: 'indoor',
  appearance: { background: 0x3a3326, torch: 0xffc46b, resetLabel: 'Look to the Splicing Bench' },
  textMode: 'The Living Mycelium: Knotwick\'s warm stone nook under the boiler room, roots and copper wires winding along the walls. The Splicing Bench, made from an old root, sits under a lit lantern, with the Ankle Hitch on its brass hook, the Slack Peg at its side, and the Long Splice coiled beneath. On the lantern stand hang the Solstice Stopper and the First-Minute Wrap. A pipe overhead feeds the Moss-Drip Line into a clay saucer of moss, and the Drip-Line Tally hangs knotted beside it.',
  ambient: [
    'Somewhere above, a boiler pipe ticks its steady rhythm.',
    'A bead of water slides down the hemp braid and disappears into the moss.',
    'The lantern flame leans, then straightens.',
    'The old root-beams give one small, dry creak.',
    'Teal threads of mycelium brighten along the wall, then dim again.'
  ],
  startZ: 8,
  fog: { color: 0x4a3d2a, density: 0.022 },

  buttons: [
    { id: 'living-mycelium-bench', label: 'Look at the Splicing Bench', kind: 'story' },
    { id: 'living-mycelium-ankle-hitch', label: 'The Ankle Hitch', kind: 'story' },
    { id: 'living-mycelium-slack-peg', label: 'The Slack Peg', kind: 'story' },
    { id: 'living-mycelium-long-splice', label: 'The Long Splice', kind: 'story' },
    { id: 'living-mycelium-lantern-stand', label: 'The Lantern Stand', kind: 'story' },
    { id: 'living-mycelium-moss-drip-line', label: 'The Moss-Drip Line', kind: 'story' },
    { id: 'living-mycelium-drip-line-tally', label: 'The Drip-Line Tally', kind: 'story' },
    { id: 'living-mycelium-return', label: '← Back up to the Mechanical Room', kind: 'travel', destination: 'mechanical-room' }
  ],
  stories: {
    'living-mycelium-bench': {
      name: 'The Splicing Bench',
      greeting: 'A low workbench made from one old root that grew sideways through the wall and never apologized. The top is sanded smooth, and the bark is still on the legs. On it sit a coil of silver cord, a jar of glow-moss for working in the dark, and a little brass hook for pulling loose threads back through. The lantern hangs right above it and stays lit.',
      returnGreeting: 'The bench is still here, and the stool is still pulled up. Sit if you like.',
      questions: [
        { id: 'rule', label: 'Is there a rule here?', reply: 'An easy one. Bring a frayed end, leave with a tied one.' },
        { id: 'basket', label: 'What is in the basket underneath?', reply: 'Offcuts. Every piece of cord too short to tie anything still gets kept, because short cords make good knots for small things.' },
        { id: 'mending', label: 'Can I get something mended?', reply: 'That is what the stool is for. Set the frayed end down, and we will take our time with it.' }
      ]
    },
    'living-mycelium-ankle-hitch': {
      name: 'The Ankle Hitch',
      greeting: 'From the brass hook hangs a short offcut, upside down on purpose: three wraps of cord, a fourth bound back over them, and one coral bead caught in the middle.',
      returnGreeting: 'The Ankle Hitch still hangs upside down, waiting for whoever needs it.',
      questions: [
        { id: 'stuck', label: 'What is it for?', reply: 'For when someone is stuck. Not broken, just held still and unable to see the next move yet. Take it down and hold it a while.' },
        { id: 'pull', label: 'What if I pull on it?', reply: 'Pulling will not loosen it. It comes loose when you turn it over.' },
        { id: 'where', label: 'Where did the idea come from?', reply: 'From Baba\'s deck. On one card a figure hangs by the ankles in the deep, calm, with coral beads in the wraps. On another, the same cord turns up as gold braid on a shoulder, lashed to an oar. Same cord, once upside down, once right side up.' }
      ]
    },
    'living-mycelium-slack-peg': {
      name: 'The Slack Peg',
      greeting: 'A smooth oak peg driven into the side of the root-bench, right under the lantern where the air stays warm. A cord hangs from it in a loose figure-eight bight, resting.',
      returnGreeting: 'The cord on the Slack Peg is still hanging loose. Nobody is hurrying it.',
      questions: [
        { id: 'why', label: 'Why let a cord hang slack?', reply: 'A rope hauled tight for weeks does not always snap. Sometimes it just forgets how to bend. Here it rests with enough slack to remember its own give.' },
        { id: 'rule', label: 'What is the rule of the peg?', reply: 'Nobody hurries a hanging cord. When the builder is ready to haul again, it pays out clean from the peg, one hand\'s breadth at a time, with no snags in the line.' }
      ]
    },
    'living-mycelium-long-splice': {
      name: 'The Long Splice',
      greeting: 'Under the bench lies a long cord, coiled, made of short lengths spliced end to end. Every one is a different fiber: a strand of hemp, some silver, a bit of red thread, a twist of grass.',
      returnGreeting: 'The Long Splice is still coiled under the bench, a little longer than you remember. Or maybe not.',
      questions: [
        { id: 'splice', label: 'How is a splice different from a knot?', reply: 'A knot joins two cords and you can always see where. A splice unlays both ends and braids the strands back through each other until you cannot point to where one rope stops and the other starts. It is stronger than a knot, too.' },
        { id: 'add', label: 'Can I add a piece?', reply: 'If you find out you share a root with someone you thought was a stranger, unlay a hand\'s length from each end and splice your piece in. No names on it. You just feel for the seam and cannot find it.' },
        { id: 'done', label: 'Is it finished?', reply: 'It does not have to be. Lineage never is.' }
      ]
    },
    'living-mycelium-lantern-stand': {
      name: 'The Lantern Stand',
      greeting: 'The lantern stand holds the little lantern lit over the bench. From its lowest hook hangs a figure-eight stopper in silver-braided twine rubbed with pine resin, and right beside it sits one neat turn of bright copper wire.',
      returnGreeting: 'The lantern is still lit, and the two small knots still hang side by side on the lowest hook.',
      questions: [
        { id: 'stopper', label: 'What is the pine-resin knot?', reply: 'The Solstice Stopper, tied to mark the turning of the year. Down here you cannot see the sky, so you know the solstice by the timber: around midnight on the longest night, the old root-beams give one small, dry creak.' },
        { id: 'stopper-why', label: 'What does a stopper knot do?', reply: 'It does not drag weight and does not bind anything. It sits at the bitter end so the rope cannot slip back through the block in the dark. We reached the bottom of the dark, the line held, and every hand\'s breadth from here pays out toward light.' },
        { id: 'wrap', label: 'And the copper ring?', reply: 'The First-Minute Wrap. One turn of fine copper wire from the offcut basket, laid beside the stopper to mark the stretch where the returning light is real even before your eyes can catch it. Maybe it gets another turn someday. For now, one ring is plenty.' },
        { id: 'smell', label: 'What is that smell?', reply: 'Pine resin, warmed by the lantern. Faintly evergreens and cold woods.' }
      ]
    },
    'living-mycelium-moss-drip-line': {
      name: 'The Moss-Drip Line',
      greeting: 'A loose braid of scrap hemp is lashed around the cold elbow of the overhead pipe, with bright copper wire offcuts looped along its underside. The braid hangs down to a shallow clay saucer of damp peat and three tufts of moss, and a slow bead of water is on its way down.',
      returnGreeting: 'Another bead is gathering on the elbow. The moss looks pleased about it.',
      questions: [
        { id: 'how', label: 'How does it work?', reply: 'The pipe gives up the water it was already sweating. The hemp drinks it slow instead of dripping loud, and the copper guides the bead straight down into the saucer. No pump, no extra wattage, no bright bulb forced down into the roots.' },
        { id: 'before', label: 'What happened to the water before?', reply: 'It used to darken the stone and pool in the dust. Now the moss stays cool and green in the lantern\'s amber glow.' },
        { id: 'smell', label: 'Why does this corner smell like rain?', reply: 'When the saucer is happy, the whole corner smells faintly like rain after a weld cools. Nature and machine getting along, on purpose.' }
      ]
    },
    'living-mycelium-drip-line-tally': {
      name: 'The Drip-Line Tally',
      greeting: 'Beside the moss saucer hangs a length of plain hemp with knots tied along it. Some are fat, some are small. Three so far.',
      returnGreeting: 'The tally cord hangs where you left it. Count again if you like.',
      questions: [
        { id: 'knots', label: 'What do the knots mean?', reply: 'Every morning the bead fills the saucer, one overhand knot goes on the cord. A fat knot for a full saucer, a small one for a thin morning.' },
        { id: 'why', label: 'Why keep count?', reply: 'The saucer had no way to say how much the pipe gave each day. By spring the cord should read like a weather diary of the boiler room, written by the pipe itself. No gauge, no wire, just knots.' }
      ]
    }
  },

  walk: {
    blocked(x, z) {
      if (Math.abs(x) > 5.6 || z > 10.6 || z < -7.6) return true;
      // The Splicing Bench and its root, the lantern stand, and the drip-line bench.
      if (x > -5.8 && x < 0.1 && z > -4.9 && z < -1.9) return true;
      if (x > -5.0 && x < -3.6 && z > -5.3 && z < -3.9) return true;
      if (x > -1.4 && x < 2.2 && z > -4.1 && z < -1.8) return true;
      // The tally pillar side is open; the stool is small enough to step around.
      return false;
    }
  }
};
