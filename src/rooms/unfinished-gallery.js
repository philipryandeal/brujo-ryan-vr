// Room pack 057 — The Unfinished Gallery (Drawing Room branch). See BUILDERS.md.
// Built by Wayfare from the Destiny channel #the-unfinished-gallery (The Labyrinth, THE DRAWING ROOM).
// The channel has no posts yet; its topic is the whole source:
//   "A gallery left a little unfinished on purpose, in Wayfare's spirit. The last piece is always still becoming."
// The hung pieces, the bare wall, the bench, the empty frame, the roots and wires, and the lantern
// are Wayfare's interpretation of that topic, not canon.
// The Drawing Room is not built yet, so this room waits out of sight until it is.
// Until then it can be seen at ?review=unfinished-gallery.
import { makeUnfinishedGallery } from '../scenes/unfinished-gallery.js';

export const room = {
  id: 'unfinished-gallery',
  number: '057',
  title: 'The Unfinished Gallery',
  spineId: 'the-unfinished-gallery',
  makeStage: makeUnfinishedGallery,

  home: {
    scene: 'drawing-room',
    arrivalText: 'Back in the Drawing Room. The gallery door is open behind you.'
  },

  // The door into the gallery, standing in the Drawing Room once that room is built.
  doors: [
    { in: 'drawing-room', button: { id: 'unfinished-gallery-door', label: 'To the Unfinished Gallery →' }, at: [3.5, 0, -6], turn: 0 }
  ],

  arrivalText: 'The Orange Thread slips under a brass-framed door and stops, as if it has all the time in the world.',
  introText: 'Through the doorway from the Drawing Room is a sunny gallery, left a little unfinished on purpose. Daylight falls through a long skylight and tall windows onto warm floorboards, and roots and glowing wires wind together along the walls. Finished pieces hang in brass frames, one stretch of wall is still bare plaster with pencil outlines, and at the far end an easel holds the last piece, which is always still becoming. Stay as long as you like.',
  setting: 'indoor',
  appearance: { background: 0x9fd6f5, torch: 0xffe2a8, resetLabel: 'Look to the Last Piece' },
  textMode: 'A sunny gallery, left a little unfinished on purpose. Pieces hang in brass frames, one wall is still bare, and the last piece on its easel is always still becoming.',
  ambient: [
    'Somewhere a brush is rinsed in a jar, and the water turns the color of sky.',
    'A root along the skirting creaks, growing, slowly.',
    'The wet stroke on the last piece catches the light and keeps it.',
    'Dust drifts down through the skylight and settles on the drop cloth.'
  ],
  startZ: 10,

  buttons: [
    { id: 'unfinished-gallery-last-piece', label: 'Look at the Last Piece', kind: 'story' },
    { id: 'unfinished-gallery-hung', label: 'Look at the Hung Pieces', kind: 'story' },
    { id: 'unfinished-gallery-bare-wall', label: 'Look at the Bare Wall', kind: 'story' },
    { id: 'unfinished-gallery-bench', label: 'Sit on the Bench', kind: 'story' },
    { id: 'unfinished-gallery-roots', label: 'Look at the Roots and Wires', kind: 'story' },
    { id: 'unfinished-gallery-empty-frame', label: 'Look at the Empty Frame', kind: 'story' },
    { id: 'unfinished-gallery-return', label: '← Back to the Drawing Room', kind: 'travel', destination: 'drawing-room' }
  ],
  stories: {
    'unfinished-gallery-last-piece': {
      name: 'The Last Piece',
      greeting: 'On the easel at the far end, the last piece is partly painted: a sky, a low hill, a small sun. The lower corner is still bare canvas with pencil lines, and the brush rests on the ledge, wet. It is always still becoming.',
      returnGreeting: 'Still on the easel, still becoming. The brush has not been put away.',
      questions: [
        { id: 'when', label: 'When will it be finished?', reply: 'When it is ready, and not before. And when it is finished, there will be a new last piece. That is how a gallery like this keeps going.' },
        { id: 'who', label: 'Who is painting it?', reply: 'Whoever last stood here with a brush, and whoever stands here next. Nobody signs the last piece.' },
        { id: 'touch', label: 'May I add a stroke?', reply: 'If you like. Or you may simply look. Looking is a kind of brushstroke too, and the piece does not mind either way.' }
      ]
    },
    'unfinished-gallery-hung': {
      name: 'The Hung Pieces',
      greeting: 'Finished pieces hang in brass frames along the walls: skies, hills, small suns. Each one was the last piece once.',
      returnGreeting: 'The hung pieces are where you left them, finished and glad of it.',
      questions: [
        { id: 'many', label: 'How many are there?', reply: 'Enough to fill the walls that are ready for them. Nobody counts. A gallery is not a ledger.' },
        { id: 'move', label: 'Do they ever change places?', reply: 'Now and then a piece is moved to make room. The frames are brass, so they remember where they have been, and do not mind.' }
      ]
    },
    'unfinished-gallery-bare-wall': {
      name: 'The Bare Wall',
      greeting: 'One stretch of wall is still bare plaster, with pencil outlines of pieces not yet painted. A stepladder and a bucket of plaster wait beside it. It was left this way on purpose.',
      returnGreeting: 'The bare wall is still bare, and still on purpose.',
      questions: [
        { id: 'why', label: 'Why leave it unfinished?', reply: 'Because a room that is finished has stopped listening. A little bare wall leaves room for whatever wants to come next.' },
        { id: 'outlines', label: 'What are the pencil outlines?', reply: 'Ideas for pieces, drawn lightly so they can be changed. Some will be painted. Some will be rubbed out and drawn again.' }
      ]
    },
    'unfinished-gallery-bench': {
      name: 'The Bench',
      greeting: 'A wooden bench with a rust-red cushion sits in the middle of the gallery, facing the last piece. It is a good place to sit and watch something become.',
      returnGreeting: 'The bench is still here, and still in no hurry.',
      questions: [
        { id: 'sit', label: 'May I sit?', reply: 'Please do. Sit as long as you like. Nothing here needs you to get up.' },
        { id: 'watch', label: 'What is there to watch?', reply: 'Not much, and that is the point. The light moves across the floor, and the last piece stays exactly as unfinished as it was, which is its own kind of progress.' }
      ]
    },
    'unfinished-gallery-roots': {
      name: 'The Roots and Wires',
      greeting: 'Along the left wall and the skirting, living roots and glowing wires wind together, copper and turquoise, with ivy leaves tucked between them. The house is quietly alive.',
      returnGreeting: 'The roots and wires are still winding together, still glowing softly.',
      questions: [
        { id: 'what', label: 'What are the wires for?', reply: 'Carrying small lights and small messages through the house. The roots carry water and patience. They have learned to share the wall.' },
        { id: 'grow', label: 'Are they still growing?', reply: 'Always. Like the last piece, they are not finished, and they are not trying to be.' }
      ]
    },
    'unfinished-gallery-empty-frame': {
      name: 'The Empty Frame',
      greeting: 'An empty brass frame leans against the far wall beside the easel, waiting for whatever comes after the last piece.',
      returnGreeting: 'The empty frame is still empty, and still waiting kindly.',
      questions: [
        { id: 'for', label: 'What is it waiting for?', reply: 'The piece after the last piece. When the last piece is finished, it will hang, and something new will take its place on the easel.' },
        { id: 'empty', label: 'Is an empty frame sad?', reply: 'Not at all. An empty frame is a promise with good manners. It does not rush anyone.' }
      ]
    }
  },

  // Walk the gallery floor, but not through the bench, the easel and its stool, the ladder, or the plants.
  walk: {
    blocked(x, z) {
      if (Math.abs(x) > 5.3 || z > 12.6 || z < -12.4) return true;
      const near = (cx, cz, rx, rz) => Math.abs(x - cx) < rx && Math.abs(z - cz) < rz;
      if (near(-1.6, -1.5, 1.4, 0.6)) return true;   // the bench
      if (near(0.2, -10.2, 2.4, 1.4)) return true;   // the easel, stool and drop cloth
      if (near(-4.7, -10.2, 0.8, 0.7)) return true;  // the stepladder
      if (near(3.9, -12.2, 0.9, 0.5)) return true;   // the empty frame
      for (const [px, pz] of [[-5.2, 11.8], [5.2, 11.8], [5.2, -12.4]]) if (near(px, pz, 0.6, 0.6)) return true;
      if (near(2.4, 12.4, 0.45, 0.45)) return true;  // the door lantern
      return false;
    }
  }
};
