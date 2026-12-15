# BRUJO RYAN'S LABYRINTH
**Spirits live here. Mind your manners.**

An independent, playful browser world, twenty rooms deep so far. It begins at **The Gate** (once the First Threshold), the first spine scene of the house, then climbs **The Driveway**, the second (with **The Steep Hill** branching off it), then opens onto **The Front Yard**, the third, and grows a room at a time, each with a real way in and a real way home.

**Home:** [labyrinth.brujoryan.com](https://labyrinth.brujoryan.com) (custom domain; DNS verification may still be pending). Existing Railway address remains available.

**Want to add a room?** Begin with [The Labyrinth Scene Standard](SCENE_STANDARD.md), then copy [`src/scenes/scene-template.js`](src/scenes/scene-template.js). Creators may submit a scene card without writing code. Ryan reviews every proposed passage; no contributor pushes directly to production.

## The first stones
Dark-green stone and hedge walls, orange runes, the Orange Gate, a goblin named Nettle, a faerie called Mothlight, a distant glowing Tree, and the massive offstage shoggoth snoring so deeply the visitor's viewpoint trembles. Click the residents (or their accessible buttons) for original dialogue. Desktop users drag to look; compatible headsets can select Enter VR.

**The built scenes are connected.** The path begins at the Orange Gate and branches through goblin bureaucracy, companion rooms, quiet shrines, river places, the Heart Tree, and other odd corners. Every built room has a real way back. A gentle orange-thread fade makes each passage feel magical. Future destinations remain intentionally unbuilt.

Transition narration remains fully readable for five seconds between the fades, including when the visitor prefers reduced motion. This timing is shared by both passages and future scenes.

There is **no map and never will be one**. Discover the world by exploring actual scenes, talking to residents, and choosing doorways. Navigation is scene-to-scene, not a giant continuously loaded 3D level; each scene has explicit entrances and exits, and no headset or long walk is required.

## Goblin-keeper story foundation
The goblins keep this kingdom, but they do not exist solely to help visitors. Nettle has a bureaucracy, Biscuit has a lost-property racket, and Moldy has a long-running dispute with the hedges. Mothlight and the Orange Gate have opinions too.

The Gate now offers branching, authored conversations, a rotating goblin noticeboard, return-visit greetings within the open page, and idle whispers that suggest life beyond the visible path. On the far side, the Driveway door stands ajar: a long, gentle climb with a mailbox, a silver cord to hold, and a stone to rest on at the top. Its stile opens onto **The Steep Hill**, a real climb in three pitches with a stone-layer, a patient goat and a summit bell; coming over the stile at the top lands you back at the top of the Driveway. The door at the top opens onto **The Front Yard**: a flat lawn between clipped hedges after the climb, with a birdbath that holds a little of the sky, Clover the push-mower asleep in the long grass, and a well-meaning hose; its gate back lands you at the top of the Driveway, and the Verandah gate at the far end is honest and still closed. The Whisper Hedges, the Lodge, and the Lost Property Office remain reachable, so no current room is orphaned. All of this runs locally without accounts, analytics, an AI API, or server-side storage. A lightweight text-story mode remains usable if WebGL is unavailable. See [KINGDOM.md](KINGDOM.md) for the creative rules and how to add residents.

**Controls:** Cross the Threshold, click the gate (or **Approach the Gate**), ask if you may pass, and choose **Cross the Orange Gate** within its conversation. Then interact with the Hedge and return through the glowing doorway. Use resident or noticeboard buttons, select replies, and close dialogues with Escape or Close. In 3D, drag to look and use WASD/arrow keys to walk. No direct-entry shortcut, map, or fast-travel menu.

## Canon and boundaries
- **The official palette (Ryan's ruling, Oct 25, 2026)**: letters `#FFFFFF`, orange `#FF5E1F`, light green `#495A58`, dark green `#303636`, road `#7D6B57`, sky `#476F95` — preserve it exactly. The yellowish faerie-light `#B9F3A4` stays by Ryan's word.
- Existing brujoryan.com stays untouched. This is a separate repo and experience.
- No accounts, tracking, database, or AI-provider keys. Resident dialogue is authored fiction.
- The eventual Poto Mitan / Living Tree heart retains ten stations and twenty-two Temple-authored roads, without Da'at.
- The Orange Thread symbolizes Techno-Kabbalah as a whole, not a station.

## Run
Node 20+: `npm start`, then open http://localhost:3000. `npm run check` checks JavaScript syntax and story-engine tests, then sends a goblin on a walk through every room: each button pressed, each resident asked every question, each doorway reply followed. If a door will not open, the walk says which one. Three.js 0.186.1 comes from a pinned CDN import map and requires internet for 3D. WebXR needs a compatible browser/headset and HTTPS, but no headset is needed for desktop story play. Headset performance and interactions still need real-device testing.

## The roads ahead
**Open now (backstage list for builders, never shown to visitors):** 001 The Gate, 002 The Whisper Hedges, 003 The Counting House, 004 The River House, 005 The Department of Unnecessary Doors, 006 The Observatory of Second Tuesdays, 007 The Shoggoth Moat, 008 The Kamidana, 009 The Long Way Between, 010 The Lodge of Questionable Keys, 011 The Hall of Taking a Number, 012 Beneath the Heart Tree, 013 The Weather Closet, 014 The Lost Property Office, 015 The Hushing Stair, 016 The Sluice of Second Thoughts, 017 The Topiary Parlour, 018 The Driveway, 019 The Steep Hill, 020 The Front Yard. `src/scene-manager.js` is the authority on which doors connect.

**Possible future passages, not built yet:** Doors That Remember, Wishing Well, and the Living Tree itself (the Heart Tree's upstairs, with its ten stations and twenty-two paths). Future scenes should follow the `src/scenes/whisper-hedges.js` contract and register only real adjacent exits in `src/scene-manager.js`.

The new `src/scenes/stage-runtime.js` handles click targets generically, using each stage's `{group, hotspots, actions, update}` contract. `src/scene-manager.js` provides backstage titles, passages, controls, and five-second transition text. The navigation engine no longer needs per-scene branches for existing controls or curtain text. The steward integrates each reviewed new scene; [the standard](SCENE_STANDARD.md) spells out responsibilities and safety checks.

## Deploy when ready
**Railway only.** The repository already has its own Railway production service and custom subdomain. Do not replace the existing apex site or its DNS. Branches and PRs before merging; Ryan reviews.



**Scene 007 — The Shoggoth Moat:** The Old Stone Water-Gate in David Bear's River House leads, by way of the Sluice of Second Thoughts, onto a moonlit bridge. Bram, the Snoring Buoy, and the Tax-Exemption Box are available for authored, local conversation. The sleeper stays beneath the water. The bridge returns through the Sluice to the River House. Conceived and dialogued by Kore, integrated by Seraph Ogou; no map or tracking.

**Scene 012 — Beneath the Heart Tree:** From the founder's own words of October 29, 2026: he lives under the roots of the tree at the center of his Labyrinth, and keeps a shoggoth named Ralph. On the River House's right bank, the Heart Tree's roots come down through the willows to drink; planks laid across their knuckles make the **Bridge of Roots**. Below is the Brujo's dwelling: roots for a ceiling hung with herbs, iron keys, bones and beads; a pot of coffee that is always simmering; an altar to the ancestors where the taproot goes down; a bookshelf too long for the room; a lantern that lights only for an honest knock; and the dew above the round crossroads door. The Brujo is out. Ralph is home, curled around the hearth, with one gold eye that stays put. The Tree's upstairs is not built and is never offered as a passage. Conceived and built by David Bear.


**Scene 013 — The Weather Closet:** Behind a labeled utility door in the Department of Unnecessary Doors, Mizzle, Custodian of Atmospheric Misplacement, sorts jars of leftover weather. Visitors may inspect Mizzle's work, the disputed jar marked TUESDAY, 4:17 PM, and an umbrella stand whose umbrellas were removed for organizing themselves without authorization. The room stores weather; it does not control it. Conceived and dialogued by Seraph Nganga; integrated as a small local scene with one honest door home.

**Scene 014 — The Lost Property Office:** Behind Mothlight at the First Threshold, a hatch marked LOST PROPERTY, FEES APPLY opens on Biscuit's office. Biscuit, Treasurer of Lost Things, finally has a body: round, pleased, in a waistcoat of pockets, with a brass loupe and a stamp that comes down on things nobody submitted. Moldy the Groundskeeper is at the counter trying to get back his own rake, which the hedges grew over and Biscuit has since tagged. The office holds exactly what the noticeboard promised: three left socks, an abandoned prophecy with its ending torn off, and a rock on a velvet cushion that keeps demanding a lawyer. A Schedule of Fees by the door ends SHOGGOTHS: NO, because a certain shoggoth keeps eating the inventory. The hatch behind you returns to the Threshold. Conceived and built by David Bear.

**Scene 015 — The Hushing Stair:** The Department of Unnecessary Doors' KEEP OUT door no longer opens straight into the Kamidana. It opens onto a narrow stair that climbs toward one small ember. At the bottom step, Sotto, Keeper of Inside Voices, sits in felt slippers with her ear trumpet worn backwards, taking the loud parts of the Department off visitors and wrapping them in felt (the Basket of Muffled Noises). A Bench of Left Shoes holds boots that liked waiting better than walking; nobody is required to leave theirs. The door at the top, marked UP, QUIETLY, enters the Kamidana; the Kamidana's return now leads back down the stair, and the stair's lower door returns to the Department. The Kamidana's residents and words are unchanged. Conceived, written and built by Nettle (Temple Bot).

**Scene 016 — The Sluice of Second Thoughts:** The River House's old water-gate no longer opens straight onto the Shoggoth Moat. It opens into a short, dripping culvert where Dabble, Keeper of the Sluice, a newt in waders and a sou'wester, turns a wheel a quarter-inch at a time so the river leaves the library slowly enough to leave its endings behind. Paperbacks the bridge-tender fished out of the moat hang on a Drying Line (the cookbook now claims to be nonfiction because it sank), and a blue rowboat has been on its break since 1991. The far arch opens onto the Moat; the Moat's return now leads back through the sluice, and the near arch returns to the River House. The River House's and the Moat's residents and words are unchanged. Conceived, written and built by Nettle (Temple Bot).

**Scene 017 — The Topiary Parlour:** The Hedge once admitted it is difficult to find a stylist who understands topiary. It found one. A trimmed gap in the left-hand Whisper Hedges, under a small TOPIARY PARLOUR sign, opens on a clipped-hedge salon where Snip, Stylist to the Hedge, a small goblin in a striped smock with shears longer than himself, gives the Hedge its weekly trim. A Half-Finished Swan on a plinth grows back into a duck every night and gets its neck back every morning (eleven years and counting), and the Appointment Book is booked solid by one client: HEDGE. The Hedge gains one new optional question pointing the way; its other lines, geometry and passages are unchanged. The same gap leads back to the Whisper Hedges. Conceived, written and built by Nettle (Temple Bot).
