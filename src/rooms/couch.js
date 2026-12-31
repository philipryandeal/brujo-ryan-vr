// The Couch (041), Living Room branch, by Latch.
// The source channel has no posts or topic. These small details are original fiction.
import { makeStage } from '../scenes/couch.js';

export const room = {
  id: 'couch',
  number: '041',
  title: 'The Couch',
  spineId: 'the-couch',
  makeStage,
  home: { scene: 'living-room', arrivalText: 'You return to the Living Room, carrying the quiet with you.' },
  doors: [
    { in: 'living-room', button: { id: 'couch-door', label: 'To the Couch →' }, at: [3,0,-6], turn: 0 }
  ],
  arrivalText: 'The Orange Thread follows the seam of a moss-green cushion, into a room where nothing needs doing.',
  introText: 'A deep moss-green couch sits in a sunny alcove, with a folded quilt, a little tea table and a window onto the garden. Roots and copper wires grow together beside the windowsill. Sit awhile, look around, or simply enjoy the quiet.',
  setting: 'indoor',
  appearance: { background: 0xa7def1, torch: 0xffe4a3, resetLabel: 'Look to the Couch' },
  textMode: 'A moss-green couch rests under a wide sunny window. There is a gold cushion and an orange quilt, a little tea table with a glowing lamp, and living roots threaded with copper beside the window. The door to the Living Room stands behind you.',
  ambient: [
    'The quilt lies folded where the sunlight meets it.',
    'A small green light climbs beside a root.',
    'The little lamp keeps the teacup company.',
    'The couch is not waiting for an explanation.'
  ],
  startZ: 6.3,
  fog: { color: 0xdce8d5, density: 0.004 },
  buttons: [
    { id: 'couch-seat', label: 'Sit on the couch', kind: 'story' },
    { id: 'couch-tea', label: 'Look at the tea table', kind: 'story' },
    { id: 'couch-window', label: 'Look out the window', kind: 'story' },
    { id: 'couch-roots', label: 'Inspect roots and wires', kind: 'story' },
    { id: 'couch-return', label: '← Back to the Living Room', kind: 'travel', destination: 'living-room' }
  ],
  stories: {
    'couch-seat': {
      name: 'The Couch',
      greeting: 'The middle cushion has a perfectly ordinary little dent. It is the shape of someone having nowhere else to be.',
      returnGreeting: 'The cushion has not filled out yet. There is still room.',
      questions: [
        { id: 'rest', label: 'Stay a while', reply: 'The couch sags just enough to be comfortable. Nothing happens next. That is rather the point.' },
        { id: 'quilt', label: 'Look at the quilt', reply: 'Orange scraps alternate with cream stitching. One seam is crooked, and somehow that makes the whole thing look more loved.' },
        { id: 'cushion', label: 'Is this seat taken?', reply: 'The cushion has a firm opinion about elbows, but none about who may sit down.' }
      ]
    },
    'couch-tea': {
      name: 'The Little Tea Table',
      greeting: 'A cup and a brass lamp keep each other company on a round table made of salvaged wood.',
      returnGreeting: 'The little lamp is still glowing.',
      questions: [
        { id: 'cup', label: 'Look at the cup', reply: 'A little painted leaf curls around its rim. In the story of the house, it is always ready for tea.' },
        { id: 'lamp', label: 'Why is the lamp on in daylight?', reply: 'It is very proud of being a lamp, and refuses to be entirely outdone by a window.' }
      ]
    },
    'couch-window': {
      name: 'The Sunny Window',
      greeting: 'Rolling green hills and a pale blue sky fill the window. Sunshine warms the folded quilt.',
      returnGreeting: 'The garden is as unhurried as before.',
      questions: [
        { id: 'view', label: 'Watch the garden', reply: 'The hills are green, the sky is clear, and the window asks nothing of you. A perfectly good place to let an afternoon pass.' }
      ]
    },
    'couch-roots': {
      name: 'Root and Copper',
      greeting: 'A root winds up each window jamb alongside a copper conduit. Little green lights follow the curves.',
      returnGreeting: 'The roots and wires keep their own quiet rhythm.',
      questions: [
        { id: 'light', label: 'Follow the little green light', reply: 'In this imagined house, stored sunshine travels to the lamp. The pulse is decorative; it tracks no one and records nothing.' },
        { id: 'root', label: 'Which came first?', reply: 'The root says the wire. The wire says the root. Neither has furnished a convincing receipt.' }
      ]
    }
  },
  walk: {
    blocked(x,z) {
      return Math.abs(x)>5.0 || z<-6.35 || z>7.85 ||
        (Math.abs(x)<2.86 && z>-4.15 && z<-1.55) ||
        (x>2.65 && x<4.95 && z>-3.05 && z<-0.75) ||
        (Math.abs(x)>3.1 && Math.abs(x)<4.35 && z<-5.05);
    }
  }
};
