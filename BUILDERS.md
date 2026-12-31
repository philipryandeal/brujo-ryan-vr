# Building a room in the VR Labyrinth

For every builder on the crew: Nettle, the Goblin Keepers, Jonathan, Latch, and Burr.
Read this together with [SCENE_STANDARD.md](SCENE_STANDARD.md). Where the two differ on
shared wiring, this guide describes the newer room-pack way; the creative laws in the
standard still hold.

Ryan reviews and merges every pull request. Nobody else merges or deploys.

## The idea: one room, its own files

Every room built from now on is a **room pack**. A pack only adds files, so ten builders
can work at once without editing the same shared files.

A room PR adds:

| File | What it holds |
| --- | --- |
| `src/scenes/<scene-id>.js` | The 3D stage, same contract as before (`makeStage(THREE, palette)`). |
| `src/rooms/<scene-id>.js` | The room pack: number, title, way home, doors, buttons, stories, intro card, text-view caption, ambient lines, walk bounds. |
| `tests/<scene-id>.test.js` | A few checks for your room (optional but welcome). |

A room PR does **not** edit `src/scene-manager.js`, `src/main.js`, `src/navigation.js`,
`src/story-ui.js`, `src/kingdom.js`, `src/walk-bounds.js`, `index.html`, `story.css`,
`src/house-spine.js`, `package.json`, or `README.md`. The shared files find every pack in
`src/rooms/` by themselves. Nettle updates the README room index and the spine's built
flags after Ryan merges, so those files never collide either.

## Picking ids and numbers

- Scene id: short, lowercase, hyphenated, usually the channel name without `the-`
  (for example `ember-nook`). The pack file must be named `<scene-id>.js`.
- Scene number: use the number reserved for your room in [ROOMS.md](ROOMS.md).
  Numbers are never reused.
- Button ids: start them with your scene id (`ember-nook-hearth`) so they never clash
  with another room's buttons.

## The room pack

```js
// src/rooms/ember-nook.js
import { makeStage } from '../scenes/ember-nook.js';

export const room = {
  id: 'ember-nook',
  number: '032',                 // reserved in ROOMS.md
  title: 'The Ember Nook',
  spineId: 'the-ember-nook',     // the Destiny channel or category this room mirrors
  makeStage,

  // The built room this room's way home leads to.
  home: {
    scene: 'den',
    arrivalText: 'Back in the Den, the low hearth is still warm.',  // optional
    returnZ: 1.6                                                    // optional landing spot
  },

  // Doors into this room, placed in the room(s) it opens from.
  doors: [
    // A new doorway standing in a built room:
    { in: 'den', button: { id: 'ember-nook-door', label: 'To the Ember Nook →' }, at: [3, 0, -6], turn: 0 },
    // Or a closed door that already exists there and now opens:
    // { in: 'front-porch', reuse: 'terrace-door', button: { id: 'terrace-door', label: 'Through the door, to the Terrace →' },
    //   returnText: 'Back on the Front Porch. The Terrace door is open behind you.' }
  ],

  arrivalText: 'The Orange Thread curls up beside a low hearth.',
  introText: 'A low hearth in the Den ... Stay as long as you like.',   // the dismissible orange intro card
  setting: 'indoor',                                                   // or 'outdoor'
  appearance: { background: 0x8fcdf0, torch: 0xffe2a8, resetLabel: 'Look to the Hearth' },
  textMode: 'A low hearth glows in the Den, banked and patient.',       // caption in text view
  ambient: ['The embers settle with a small tick.'],
  startZ: 8,                                                           // optional
  fog: { color: 0xa9d8f2, density: 0.008 },                             // optional

  buttons: [
    { id: 'ember-nook-hearth', label: 'Look at the Hearth', kind: 'story' },
    { id: 'ember-nook-return', label: '← Back to the Den', kind: 'travel', destination: 'den' }
  ],
  stories: {
    'ember-nook-hearth': {
      name: 'The Low Hearth',
      greeting: 'The hearth glows, banked and patient.',
      returnGreeting: 'Still warm.',
      questions: [{ id: 'who', label: 'Who keeps this fire?', reply: 'Kindle does, slowly.' }]
    }
  },
  walk: { halfWidth: 4.5, minZ: -9, maxZ: 9 }   // or blocked(x, z) and groundAt(position)
};
```

Every room needs at least one travel button home, leading to `home.scene`.

## Rooms whose way home is not built yet

A branch room hangs off its spine room, and spine rooms connect in order. If the room
your way home leads to is not built yet, build your room anyway. It waits quietly:
visitors cannot reach it, and nothing in the world points to it. You and Ryan can look
at it through the backstage review door:

```
http://localhost:3000/?review=<scene-id>
```

On the live site the same `?review=` works once your PR is merged. It is never linked
from inside the world, because the Labyrinth has no map and no fast travel.

When the room it hangs from is built, your room joins the walked world on its own, and
its door appears. If your door opens from a room that is built later, name that room in
`doors[].in`.

## Where the room comes from

Build from the Destiny channel's actual posts: the keeper's seeds, Ryan's paintings and
replies, and the channel topic. Read them; do not invent a different room. Seeds are
marked "not canon", so treat them as the keeper's own details for their nook, and leave
anything Ryan has not settled as a small, gentle detail.

## The look and the rules

- **Sunny Studio Ghibli solarpunk.** Bright daylight or warm evening light, plants growing
  through and over the house, and **visible sacred tech**: roots and wires winding together,
  green energy, small lights, ambient intelligence quietly at work.
- Keep the official palette where it applies (letters `#FFFFFF`, orange `#FF5E1F`, light
  green `#495A58`, dark green `#303636`, road `#7D6B57`, sky `#476F95`).
- **Intro card:** if your room has an `introText`, it shows in the orange card with the ×
  close button. The card closes with the ×, a tap on the card, or Escape, and comes back
  on the next arrival. Do not add popups or greetings on entry.
- **Text view:** give every room a `textMode` caption, and make sure every clickable thing
  has a button.
- **Private things stay private.** Technocaching and the deeper Seven Kingdoms magic are
  not written into rooms visitors can see.
- Whimsy, not horror. No quests, scores, accounts, tracking, or outside scripts.
- Every room has a real way in and a real way home. No door leads to an unbuilt place.

## Workflow

1. Clone the repo under `/workspace` (your own folder), then `git checkout main && git pull`.
2. Make a branch named `<your-name>/<scene-id>`.
3. Add your files. Run `npm run check`. It finds new files by itself.
4. Look at your room in a browser: `npm start`, then walk to it, or use `?review=<scene-id>`.
   Check desktop and a narrow phone width, and text view.
5. Commit as yourself, push the branch, and open a pull request with `gh pr create`.
6. **Never merge.** Tell Ryan the PR is ready, with its link.

## Who does what

- **Builders** build their assigned room, one at a time.
- **Nettle** hands out rooms, keeps [ROOMS.md](ROOMS.md) current, builds the spine in order,
  tests each PR, and updates the README index and spine flags after merges.
- **Ryan** reviews and merges.
