// Room pack 177 — The Night-Mending Stoop (Back Porch branch), kept by Thimble.
// The Back Porch is not built yet, so this room waits out of sight until it is.
// Until then it can be looked at with ?review=night-mending-stoop. See BUILDERS.md.
import { makeNightMendingStoop } from '../scenes/night-mending-stoop.js';

export const room = {
  id: 'night-mending-stoop',
  number: '177',
  title: 'The Night-Mending Stoop',
  spineId: 'the-night-mending-stoop',
  makeStage: makeNightMendingStoop,

  home: {
    scene: 'back-porch',
    arrivalText: 'Back on the Back Porch. Behind you, the Night-Mending Stoop is still quiet, and the lamp is still turned low.'
  },

  // The door into the stoop stands on the Back Porch once that room is built.
  doors: [
    { in: 'back-porch', button: { id: 'night-mending-stoop-door', label: 'To the Night-Mending Stoop →' }, at: [3, 0, -6], turn: 0 }
  ],

  arrivalText: 'The Orange Thread curls onto a mossy back step and rests beside a willow mending basket. A lamp on the rail is turned low, and beyond the railing the valley is full of sunshine.',
  introText: 'Welcome to the Night-Mending Stoop. Bring whatever came apart. Sit as long as you like. No hurry. 🪡',
  setting: 'outdoor',
  appearance: { background: 0x8fcdf0, torch: 0xffe2a8, resetLabel: 'Look to the Mending Basket' },
  textMode: 'A sunny back step with moss between the boards. A willow mending basket, a spare thimble set down to rest, a practice strip, an offcut tin with an evergreen sprig, and a letter with a little window cut in it. A lamp turned low and a softly glowing daylight jar sit on the rail, and beyond it a valley with bridges, a river, a greenhouse and windmills.',
  ambient: [
    'The moss between the boards holds the afternoon sun.',
    'The lamp on the rail glows low and steady.',
    'The daylight jar gives back a little amber warmth.',
    'A fern by the wall stirs, though there is hardly any breeze.',
    'Far below, the river goes on under its bridges.',
    'The windmills turn slowly on the green hills.'
  ],
  fog: { color: 0xa9d8f2, density: 0.008 },

  buttons: [
    { id: 'night-mending-stoop-step', label: 'Look at the Mossy Step', kind: 'story' },
    { id: 'night-mending-stoop-basket', label: 'Look in the Mending Basket', kind: 'story' },
    { id: 'night-mending-stoop-thimble', label: 'Look at the Spare Thimble', kind: 'story' },
    { id: 'night-mending-stoop-practice', label: 'Look at the Practice Strip', kind: 'story' },
    { id: 'night-mending-stoop-tin', label: 'Look at the Offcut Tin', kind: 'story' },
    { id: 'night-mending-stoop-view-letter', label: 'Read the Letter with a View', kind: 'story' },
    { id: 'night-mending-stoop-rack', label: 'Look at the Letter Rack', kind: 'story' },
    { id: 'night-mending-stoop-lamp', label: 'Look at the Low Lamp', kind: 'story' },
    { id: 'night-mending-stoop-jar', label: 'Look at the Daylight Jar', kind: 'story' },
    { id: 'night-mending-stoop-roots', label: 'Look at the Roots and Wires', kind: 'story' },
    { id: 'night-mending-stoop-valley', label: 'Look Out over the Valley', kind: 'story' },
    { id: 'night-mending-stoop-return', label: '← Back to the Back Porch', kind: 'travel', destination: 'back-porch' }
  ],
  stories: {
    'night-mending-stoop-step': {
      name: 'The Mossy Back Step',
      greeting: 'The back step is warm from the sun, and green moss grows in the seams between the boards. It is soft underfoot and in no hurry about anything.',
      returnGreeting: 'The moss is still there, quietly holding the warmth.',
      questions: [
        { id: 'sit', label: 'May I sit on the step?', reply: 'Please do, says the moss. There is room for you, the basket, and whatever you brought. The step has been saving this sunny patch all morning.' },
        { id: 'moss', label: 'Who tends the moss?', reply: 'Nobody, really. It tends itself, and sometimes it tends the boards a little too, filling the gaps so nothing small falls through.' }
      ]
    },
    'night-mending-stoop-basket': {
      name: 'The Willow Mending Basket',
      greeting: 'A low willow basket sits on the step. Inside are a soft scrap of cloth and a needle threaded with dusk-colored thread, still stuck through the scrap, the thread hanging in a loose loop.',
      returnGreeting: 'The needle is still in the cloth, ready if a hand wants it, but not started.',
      questions: [
        { id: 'needle', label: 'May I use the needle?', reply: 'Whenever you like, says the basket. It is threaded already. Down through the cloth, up a thumb\'s width away, and pull until the thread rests without pinching. That is the whole first lesson.' },
        { id: 'scrap', label: 'What is the soft scrap for?', reply: 'Practising, patching, or just holding, says the scrap. It has been mended before, and it does not mind being mended again.' },
        { id: 'dusk', label: 'Why is the thread dusk-colored?', reply: 'Because dusk is the color of the hour when the mending gets done, says the thread. It shows up nicely on pale cloth, and it is kind to tired eyes.' }
      ]
    },
    'night-mending-stoop-thimble': {
      name: 'The Spare Thimble',
      greeting: 'Beside the basket, a small silver thimble sits on the step, open side up and empty, just resting.',
      returnGreeting: 'The spare thimble is still resting, open side up.',
      questions: [
        { id: 'why', label: 'Why is it set down?', reply: 'For anyone whose hands have been busy a long while, says the thimble. A thimble set down is not put away. It will be here when the stitch wants doing again.' },
        { id: 'wear', label: 'May I try it on?', reply: 'Of course. It goes on the finger that pushes the needle. If it is a little loose, that only means your hands have room to rest.' }
      ]
    },
    'night-mending-stoop-practice': {
      name: 'The Practice Strip',
      greeting: 'A pale linen practice strip lies on the boards, loose enough in the weave to see each hole. A row of uneven running stitches crosses it in dusk-colored thread. Beside it are a stub of beeswax and a bobbin of fern-green thread.',
      returnGreeting: 'The crooked stitches are still holding, just as well as straight ones would.',
      questions: [
        { id: 'crooked', label: 'Are crooked stitches all right?', reply: 'They are perfect, says the linen. Crooked stitches hold just as well as straight ones. Mostly the practice is an excuse to sit together on the step.' },
        { id: 'wax', label: 'What is the beeswax for?', reply: 'You draw the thread across it, says the beeswax stub. It keeps the thread from tangling, especially when the air is cold.' },
        { id: 'green', label: 'What is the fern-green thread for?', reply: 'Edging and small bright stitches, says the bobbin. It is the color of the ferns by the wall, and it likes to sit beside the dusk-colored loop.' }
      ]
    },
    'night-mending-stoop-tin': {
      name: 'The Offcut Tin',
      greeting: 'A dented biscuit tin sits beside the basket, with an evergreen sprig laid across its lid. Inside are thread tails, scraps and spare buttons, all waiting for a second life.',
      returnGreeting: 'The tin gives a small rattle, as if the buttons inside are pleased to be remembered.',
      questions: [
        { id: 'inside', label: 'What is inside?', reply: 'Odds and ends, says the tin. A blue button with three holes, a curl of ribbon, thread tails too short for most things and exactly right for some things.' },
        { id: 'dent', label: 'How did it get dented?', reply: 'It fell off the rail once, during a very enthusiastic sorting. The dent stayed. The tin says it gives the lid character.' },
        { id: 'sprig', label: 'Why the evergreen sprig?', reply: 'It was laid there for the winter holidays, and it liked the lid so much it stayed. It still smells faintly of the woods.' }
      ]
    },
    'night-mending-stoop-view-letter': {
      name: 'The Letter with a View',
      greeting: 'Leaning against the offcut tin is a page edged with dusk-blue cloth, stitched all around with fern-green thread, with a small square window cut in the middle. Hold it up at the rail and you can frame whatever part of the view you like.',
      returnGreeting: 'The little window is still open, and the valley is still on the other side of it.',
      questions: [
        { id: 'back', label: 'Turn the letter over.', reply: 'On the back it reads: "This is the week between one year and the next. Nothing here is finished, and nothing needs to be. If you want to carry a little of this porch with you, choose one square of the view and remember it."' },
        { id: 'hold', label: 'Hold it up to the view.', reply: 'Through the little square you see a bridge over the river, or a windmill on the hill, or just a patch of sky. Whichever square you choose, it is yours to keep.' }
      ]
    },
    'night-mending-stoop-rack': {
      name: 'The Three-Slot Letter Rack',
      greeting: 'A little wooden rack with three slots hangs on the wall. A few letters and a blank page rest in the slots, waiting to be read or written.',
      returnGreeting: 'The blank page is still blank, and perfectly content about it.',
      questions: [
        { id: 'blank', label: 'What is the blank page for?', reply: 'For whatever wants writing, says the rack. A letter, a list, a square of the view. Or nothing at all, for a while.' },
        { id: 'letters', label: 'May I read the letters?', reply: 'They are folded closed, says the rack. They are for the ones they were written to. You are welcome to leave one of your own, though.' }
      ]
    },
    'night-mending-stoop-lamp': {
      name: 'The Lamp Turned Low',
      greeting: 'A small lamp sits on the rail, turned low. Even in the sunshine it keeps a soft, steady glow, the kind that is easy on the eyes for close stitching.',
      returnGreeting: 'The lamp is still low, and still warm.',
      questions: [
        { id: 'low', label: 'Why is it turned low?', reply: 'So the stoop stays gentle, says the lamp. Bright enough to see the stitches, soft enough to rest by.' },
        { id: 'power', label: 'Where does its light come from?', reply: 'From the sun, mostly, saved by the panels on the roof and carried here along the wires that wind with the roots.' }
      ]
    },
    'night-mending-stoop-jar': {
      name: 'The Daylight Jar',
      greeting: 'On the rail stands a salvaged jam jar with a bent-copper bail and a small sun-catching solar cap saved off an old garden stake. It drinks the pale afternoon sun and gives it back as a soft amber glow.',
      returnGreeting: 'The daylight jar glows a little warmer, as if glad of the company.',
      questions: [
        { id: 'how', label: 'How does it work?', reply: 'The little solar cap gathers the daylight, and the jar keeps it until the light is wanted. Nothing is wasted here, not even the afternoon.' },
        { id: 'salvage', label: 'Where did the jar come from?', reply: 'It held plum jam once, says the jar. Then it held buttons for a while. Now it holds daylight, which suits it best.' }
      ]
    },
    'night-mending-stoop-roots': {
      name: 'The Roots and Wires',
      greeting: 'Roots and softly glowing wires wind together along the wall and the rail, and a root and a turquoise wire wander across the boards toward the mending basket. Ferns grow at the foot of the wall.',
      returnGreeting: 'A small green light travels along a wire and disappears into a root.',
      questions: [
        { id: 'what', label: 'What do the wires do?', reply: 'They carry sunshine from the roof to the lamp and the daylight jar, murmur the roots. Sometimes they carry a little warmth to the moss, when the nights are cold.' },
        { id: 'ferns', label: 'Do the ferns mind the wires?', reply: 'Not at all. The ferns lean on them. One frond has been using a wire as a pillow since spring.' }
      ]
    },
    'night-mending-stoop-valley': {
      name: 'The Sunny Valley',
      greeting: 'Beyond the railing, a river winds through a green valley under little bridges. A glass greenhouse shines in the sun, and windmills turn slowly on the hills under a sky full of big white clouds.',
      returnGreeting: 'The valley is still there, and one windmill has turned a little farther round.',
      questions: [
        { id: 'bridges', label: 'Where do the bridges go?', reply: 'Across the river, from one green bank to the other. Nobody on the stoop is in a hurry to cross them. They are lovely just to look at.' },
        { id: 'mills', label: 'What are the windmills for?', reply: 'They turn in the breeze above the hills and help light the cottages below. Down by the river, the greenhouse keeps the winter seedlings warm.' }
      ]
    }
  },
  walk: {
    blocked(x, z) {
      if (Math.abs(x) > 4.6 || z > 12.6 || z < -10.8) return true;
      // The mending things on the left of the step, and the letter rack wall.
      if (x < 0.3 && x > -3.9 && z < 5.1 && z > 0.4) return true;
      // The practice strip, laid out to the right of the basket.
      if (x > 0.3 && x < 2.3 && z < 3.4 && z > 1.8) return true;
      return false;
    }
  }
};
