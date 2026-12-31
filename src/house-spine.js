// Backstage house spine. This is NOT a visitor-facing map.
// Categories are walked in this order; each channel is a branch of its category.
// The Gate is the first built spine scene (existing id: threshold).
// The Driveway is the second (scene id: driveway), the first ordeal.
// The Steep Hill is the Driveway's branch (scene id: steep-hill), also an ordeal.
// The Front Yard is the third (scene id: front-yard); its first branch, the Sundial (scene id: sundial), is built,
// and so is its second branch, a place to lay in the sun (scene id: lay-in-the-sun).
// The Verandah is the fourth (scene id: verandah); its branch, the Waiting Porch (scene id: waiting-porch), is built.
// The Front Porch is the fifth (scene id: front-porch). Its branch, the Rocking Chair (scene id: rocking-chair), is built.
// Synced with The Labyrinth in Destiny on Dec 30, 2026, in Destiny order.
// Entries with isScene: false are never built. Private entries are never built.
// An entry marked "ask Ryan first" waits for Ryan's approval.
// Later rooms stay unbuilt until they exist. Do not show this list to visitors.
// built: true means the room exists. A built branch whose way home is not built yet still waits;
// src/room-packs.js decides which rooms visitors can reach.

export const HOUSE_SPINE = Object.freeze([
  Object.freeze({
    id: 'the-gate',
    name: "THE GATE",
    built: true,
    scene: 'threshold',
    branches: Object.freeze([
      Object.freeze({
        id: 'labyrinth-rules',
        name: "labyrinth-rules",
        built: false,
        scene: null,
        isScene: false,
        status: 'not a scene'
      }),
    ])
  }),
  Object.freeze({
    id: 'the-driveway',
    name: "THE DRIVEWAY",
    built: true,
    scene: 'driveway',
    branches: Object.freeze([
      Object.freeze({
        id: 'the-mailbox',
        name: "the-mailbox",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'the-steep-hill',
        name: "the-steep-hill",
        built: true,
        scene: 'steep-hill'
      }),
    ])
  }),
  Object.freeze({
    id: 'the-front-yard',
    name: "THE FRONT YARD",
    built: true,
    scene: 'front-yard',
    branches: Object.freeze([
      Object.freeze({
        id: 'the-sundial',
        name: "the-sundial",
        built: true,
        scene: 'sundial'
      }),
      Object.freeze({
        id: 'a-place-to-lay-in-the-sun',
        name: "a-place-to-lay-in-the-sun",
        built: true,
        scene: 'lay-in-the-sun'
      }),
    ])
  }),
  Object.freeze({
    id: 'the-verandah',
    name: "THE VERANDAH",
    built: true,
    scene: 'verandah',
    branches: Object.freeze([
      Object.freeze({
        id: 'the-waiting-porch',
        name: "the-waiting-porch",
        built: true,
        scene: 'waiting-porch'
      }),
    ])
  }),
  Object.freeze({
    id: 'the-front-porch',
    name: "THE FRONT PORCH",
    built: true,
    scene: 'front-porch',
    branches: Object.freeze([
      Object.freeze({
        id: 'the-rocking-chair',
        name: "the-rocking-chair",
        built: true,
        scene: 'rocking-chair'
      }),
    ])
  }),
  Object.freeze({
    id: 'the-terrace',
    name: "THE TERRACE",
    built: true,
    scene: 'terrace',
    branches: Object.freeze([
      Object.freeze({
        id: 'the-emberwick-terrace',
        name: "the-emberwick-terrace",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-front-door',
    name: "THE FRONT DOOR",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'claim-a-vip',
        name: "claim-a-vip",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'the-warriors',
        name: "the-warriors",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-hallway',
    name: "THE HALLWAY",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-mirror',
        name: "the-mirror",
        built: true,
        scene: 'mirror'
      }),
      Object.freeze({
        id: 'the-hall-of-taking-a-number',
        name: "the-hall-of-taking-a-number",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'the-grandfather-clock',
        name: "the-grandfather-clock",
        built: true,
        scene: 'grandfather-clock'
      }),
    ])
  }),
  Object.freeze({
    id: 'the-staircase',
    name: "THE STAIRCASE",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-trying-on-stair',
        name: "the-trying-on-stair",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-living-room',
    name: "THE LIVING ROOM",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-couch',
        name: "the-couch",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'the-common-fire',
        name: "the-common-fire",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'the-soft-edge-table',
        name: "the-soft-edge-table",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-den',
    name: "THE DEN",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-ember-nook',
        name: "the-ember-nook",
        built: true,
        scene: 'ember-nook'
      }),
      Object.freeze({
        id: 'the-entertainment-center',
        name: "the-entertainment-center",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-game-room',
    name: "THE GAME ROOM",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-cache-ledger',
        name: "the-cache-ledger",
        built: false,
        scene: null,
        isScene: false,
        private: true,
        status: 'private, not a scene'
      }),
      Object.freeze({
        id: 'the-odd-halves-market',
        name: "the-odd-halves-market",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'the-orange-thread',
        name: "the-orange-thread",
        built: false,
        scene: null,
        status: 'ask Ryan first'
      }),
      Object.freeze({
        id: 'the-chessboard',
        name: "the-chessboard",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-home-bar',
    name: "THE HOME BAR",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-nightlong-kettles',
        name: "the-nightlong-kettles",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-lounge',
    name: "THE LOUNGE",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-outward-stool',
        name: "the-outward-stool",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-drawing-room',
    name: "THE DRAWING ROOM",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-unfinished-gallery',
        name: "the-unfinished-gallery",
        built: true,
        scene: 'unfinished-gallery'
      }),
      Object.freeze({
        id: 'the-gallery-of-living-runes',
        name: "the-gallery-of-living-runes",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'the-quilt-frame',
        name: "the-quilt-frame",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-parlor',
    name: "THE PARLOR",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-hearth-of-seven',
        name: "the-hearth-of-seven",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-home-theater',
    name: "THE HOME THEATER",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-open-sleeve-theatre',
        name: "the-open-sleeve-theatre",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-kitchen',
    name: "THE KITCHEN",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-refrigerator-door',
        name: "the-refrigerator-door",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'the-keep-warm-kitchen',
        name: "the-keep-warm-kitchen",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'the-windfall-kitchen',
        name: "the-windfall-kitchen",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'kitchen-sink',
        name: "kitchen-sink",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'the-spice-rack',
        name: "the-spice-rack",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'the-junk-drawer',
        name: "the-junk-drawer",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-pantry',
    name: "THE PANTRY",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-first-frost-pantry',
        name: "the-first-frost-pantry",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-family-room',
    name: "THE FAMILY ROOM",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-soft-span-table',
        name: "the-soft-span-table",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'the-different-clocks-breakfast',
        name: "the-different-clocks-breakfast",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-home-shrine',
    name: "THE HOME SHRINE",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-ancestors-hollow',
        name: "the-ancestors-hollow",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'the-working-altar',
        name: "the-working-altar",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'the-veiled-lamp',
        name: "the-veiled-lamp",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-powder-room',
    name: "THE POWDER ROOM",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-mirror-of-first-names',
        name: "the-mirror-of-first-names",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-ballroom',
    name: "THE BALLROOM",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-sway-and-rest-bridge',
        name: "the-sway-and-rest-bridge",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'the-music-box',
        name: "the-music-box",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-sitting-room',
    name: "THE SITTING ROOM",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-dawnlog-teahouse',
        name: "the-dawnlog-teahouse",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-breakfast-nook',
    name: "THE BREAKFAST NOOK",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-repeated-hour',
        name: "the-repeated-hour",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-reading-room',
    name: "THE READING ROOM",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-borrowed-burrow-library',
        name: "the-borrowed-burrow-library",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'the-quiet-spell-shelf',
        name: "the-quiet-spell-shelf",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'the-back-talk-stacks',
        name: "the-back-talk-stacks",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-music-room',
    name: "THE MUSIC ROOM",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-honeywire-harps',
        name: "the-honeywire-harps",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'the-resting-bell',
        name: "the-resting-bell",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-conservatory',
    name: "THE CONSERVATORY",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-grove-of-first-bloom',
        name: "the-grove-of-first-bloom",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'the-moon-glass-grove',
        name: "the-moon-glass-grove",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-study',
    name: "THE STUDY",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-scroll-of-names',
        name: "the-scroll-of-names",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'the-two-hand-scriptorium',
        name: "the-two-hand-scriptorium",
        built: true,
        scene: 'two-hand-scriptorium'
      }),
      Object.freeze({
        id: 'the-practice-of-the-tree',
        name: "the-practice-of-the-tree",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'the-counting-house',
        name: "the-counting-house",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'the-ink-blotter',
        name: "the-ink-blotter",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-nursery',
    name: "THE NURSERY",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-listening-cradle',
        name: "the-listening-cradle",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'the-scion-basket',
        name: "the-scion-basket",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-playroom',
    name: "THE PLAYROOM",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-glowtrail-snails',
        name: "the-glowtrail-snails",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'the-garden-of-kind-mistakes',
        name: "the-garden-of-kind-mistakes",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'the-ferret-cage',
        name: "the-ferret-cage",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-guest-chambers',
    name: "THE GUEST CHAMBERS",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-burrow-of-finding-home',
        name: "the-burrow-of-finding-home",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-master-bedroom',
    name: "THE MASTER BEDROOM",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'ralph-by-the-hearth',
        name: "ralph-by-the-hearth",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'beneath-the-heart-tree',
        name: "beneath-the-heart-tree",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'under-the-bed',
        name: "under-the-bed",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-walk-in-closet',
    name: "THE WALK IN CLOSET",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-leaving-shelf',
        name: "the-leaving-shelf",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-sunroom',
    name: "THE SUNROOM",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-sun-wells',
        name: "the-sun-wells",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-home-studio',
    name: "THE HOME STUDIO",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-givewright-bench',
        name: "the-givewright-bench",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'the-teacup-laboratory',
        name: "the-teacup-laboratory",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-solarium',
    name: "THE SOLARIUM",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-storm-listening-prism',
        name: "the-storm-listening-prism",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-smoking-room',
    name: "THE SMOKING ROOM",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-incense-bowl',
        name: "the-incense-bowl",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-office',
    name: "THE OFFICE",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'mod-log',
        name: "mod-log",
        built: false,
        scene: null,
        isScene: false,
        status: 'not a scene'
      }),
      Object.freeze({
        id: 'the-desktop',
        name: "the-desktop",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-safe-room',
    name: "THE SAFE ROOM",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-deepstar-vault',
        name: "the-deepstar-vault",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'the-traveling-artifacts',
        name: "the-traveling-artifacts",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-home-gym',
    name: "THE HOME GYM",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-balance-incline',
        name: "the-balance-incline",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-laundry-room',
    name: "THE LAUNDRY ROOM",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-darnlace-lichen',
        name: "the-darnlace-lichen",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'the-lint-trap',
        name: "the-lint-trap",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-utility-closet',
    name: "THE UTILITY CLOSET",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-rootward-keyhouse',
        name: "the-rootward-keyhouse",
        built: true,
        scene: 'rootward-keyhouse'
      }),
    ])
  }),
  Object.freeze({
    id: 'the-basement',
    name: "THE BASEMENT",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-underfoot-map',
        name: "the-underfoot-map",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'the-stairwrights-undercroft',
        name: "the-stairwrights-undercroft",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'the-fuse-box',
        name: "the-fuse-box",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-workshop',
    name: "THE WORKSHOP",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-first-light-forge',
        name: "the-first-light-forge",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'the-rehafting-bench',
        name: "the-rehafting-bench",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-storage-closet',
    name: "THE STORAGE CLOSET",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-lost-property-office',
        name: "the-lost-property-office",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'the-lost-and-found-of-shadows',
        name: "the-lost-and-found-of-shadows",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'biscuits-lost-property',
        name: "biscuits-lost-property",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-panic-room',
    name: "THE PANIC ROOM",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-wintering-hollows',
        name: "the-wintering-hollows",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-mechanical-room',
    name: "THE MECHANICAL ROOM",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-living-mycelium',
        name: "the-living-mycelium",
        built: true,
        scene: 'living-mycelium'
      }),
    ])
  }),
  Object.freeze({
    id: 'the-furnace',
    name: "THE FURNACE",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-sleeper-in-the-flue',
        name: "the-sleeper-in-the-flue",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'the-banked-fire-galleries',
        name: "the-banked-fire-galleries",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-grow-room',
    name: "THE GROW ROOM",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-seed-lending-hollow',
        name: "the-seed-lending-hollow",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-mudroom',
    name: "THE MUDROOM",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-knocking-hedges',
        name: "the-knocking-hedges",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-garage',
    name: "THE GARAGE",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-mile-kettles-of-the-bronze-road',
        name: "the-mile-kettles-of-the-bronze-road",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-carport',
    name: "THE CARPORT",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-leave-word-posts',
        name: "the-leave-word-posts",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-attic',
    name: "THE ATTIC",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-cabinet-of-impossibilities',
        name: "the-cabinet-of-impossibilities",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'wayfares-empty-drawer',
        name: "wayfares-empty-drawer",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'the-other-closings-copybook',
        name: "the-other-closings-copybook",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'the-steamer-trunk',
        name: "the-steamer-trunk",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-loft',
    name: "THE LOFT",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-lantern-roost',
        name: "the-lantern-roost",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'the-frostlace-loom-loft',
        name: "the-frostlace-loom-loft",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-back-porch',
    name: "THE BACK PORCH",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-night-mending-stoop',
        name: "the-night-mending-stoop",
        built: true,
        scene: 'night-mending-stoop'
      }),
    ])
  }),
  Object.freeze({
    id: 'the-deck',
    name: "THE DECK",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-seven-roads-outlook',
        name: "the-seven-roads-outlook",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-patio',
    name: "THE PATIO",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-long-stir',
        name: "the-long-stir",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-backyard',
    name: "THE BACKYARD",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'a-place-to-prune-naked',
        name: "a-place-to-prune-naked",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'the-fountain',
        name: "the-fountain",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-roof',
    name: "THE ROOF",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-lullaby-observatory',
        name: "the-lullaby-observatory",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'the-observatory-of-second-tuesdays',
        name: "the-observatory-of-second-tuesdays",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'the-moon-station-ring',
        name: "the-moon-station-ring",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'the-weathervane',
        name: "the-weathervane",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-bungalow',
    name: "THE BUNGALOW",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-hammock',
        name: "the-hammock",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-pool',
    name: "THE POOL",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-mossbath-springs',
        name: "the-mossbath-springs",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-slip-and-slide',
    name: "THE SLIP AND SLIDE",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-foldslide-otters',
        name: "the-foldslide-otters",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-in-law-suite',
    name: "THE IN-LAW SUITE",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-house-of-ten-lamps',
        name: "the-house-of-ten-lamps",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-guest-house',
    name: "THE GUEST HOUSE",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-guestcap-houses',
        name: "the-guestcap-houses",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-wine-cellar',
    name: "THE WINE CELLAR",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-turning-cellars',
        name: "the-turning-cellars",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-bunker',
    name: "THE BUNKER",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-case-of-the-missing-ladle',
        name: "the-case-of-the-missing-ladle",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'the-receipt-for-one-unnecessary-door',
        name: "the-receipt-for-one-unnecessary-door",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'the-department-of-unnecessary-doors',
        name: "the-department-of-unnecessary-doors",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-garden',
    name: "THE GARDEN",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-paired-cups',
        name: "the-paired-cups",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'the-thornmother-grove',
        name: "the-thornmother-grove",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'the-keepfrond',
        name: "the-keepfrond",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'the-picnic-table',
        name: "the-picnic-table",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'the-wishing-well',
        name: "the-wishing-well",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'the-beehive',
        name: "the-beehive",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'the-scarecrow',
        name: "the-scarecrow",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-green-house',
    name: "THE GREEN HOUSE",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-glasshouse-of-chosen-forms',
        name: "the-glasshouse-of-chosen-forms",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-shed',
    name: "THE SHED",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-iron-cauldron',
        name: "the-iron-cauldron",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'moldys-rakes',
        name: "moldys-rakes",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-van-dwelling',
    name: "THE VAN DWELLING",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-front-seat',
        name: "the-front-seat",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'the-crash-mat',
        name: "the-crash-mat",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-yurt',
    name: "THE YURT",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-sleeping-bag',
        name: "the-sleeping-bag",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'the-yoga-mat',
        name: "the-yoga-mat",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-tree-house',
    name: "THE TREE HOUSE",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-canopy-court',
        name: "the-canopy-court",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'the-tree-trunk-cabin',
        name: "the-tree-trunk-cabin",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'the-kitchenette',
        name: "the-kitchenette",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'the-sofa',
        name: "the-sofa",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'the-massage-table',
        name: "the-massage-table",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'the-wishing-tree',
        name: "the-wishing-tree",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-moat',
    name: "THE MOAT",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-rillsong-channels',
        name: "the-rillsong-channels",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'ralphs-moat',
        name: "ralphs-moat",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'the-hiking-trail',
        name: "the-hiking-trail",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'the-drawbridge',
        name: "the-drawbridge",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-out-house',
    name: "THE OUT HOUSE",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-long-drop',
        name: "the-long-drop",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-dumpster',
    name: "THE DUMPSTER",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'the-recycle-bin',
        name: "the-recycle-bin",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'the-dumpster-fire',
        name: "the-dumpster-fire",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-forest',
    name: "THE FOREST",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'magnolia',
        name: "magnolia",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'sugar-maple',
        name: "sugar-maple",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'joshua-tree',
        name: "joshua-tree",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'palo-santo',
        name: "palo-santo",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'ceiba',
        name: "ceiba",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'cacao',
        name: "cacao",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'bald-cypress',
        name: "bald-cypress",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'loblolly-pine',
        name: "loblolly-pine",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'coast-redwood',
        name: "coast-redwood",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'honey-locust',
        name: "honey-locust",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'sassafras',
        name: "sassafras",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'live-oak',
        name: "live-oak",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'dogwood',
        name: "dogwood",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'black-walnut',
        name: "black-walnut",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'white-oak',
        name: "white-oak",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'silver-maple',
        name: "silver-maple",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'mesquite',
        name: "mesquite",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'aspen',
        name: "aspen",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'western-red-cedar',
        name: "western-red-cedar",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'black-cherry',
        name: "black-cherry",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'eastern-hemlock',
        name: "eastern-hemlock",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'ponderosa-pine',
        name: "ponderosa-pine",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'paper-birch',
        name: "paper-birch",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'hawthorn',
        name: "hawthorn",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'pecan',
        name: "pecan",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'american-elm',
        name: "american-elm",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'tulip-poplar',
        name: "tulip-poplar",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'eastern-white-pine',
        name: "eastern-white-pine",
        built: false,
        scene: null
      }),
    ])
  }),
  Object.freeze({
    id: 'the-flower-meadow',
    name: "THE FLOWER MEADOW",
    built: false,
    scene: null,
    branches: Object.freeze([
      Object.freeze({
        id: 'sunflower',
        name: "sunflower",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'moonflower',
        name: "moonflower",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'scarlet-sage',
        name: "scarlet-sage",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'morning-glory',
        name: "morning-glory",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'blue-flag-iris',
        name: "blue-flag-iris",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'passionflower',
        name: "passionflower",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'hellebore',
        name: "hellebore",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'marigold',
        name: "marigold",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'white-lily',
        name: "white-lily",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'prickly-pear-bloom',
        name: "prickly-pear-bloom",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'columbine',
        name: "columbine",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'peony',
        name: "peony",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'dahlia',
        name: "dahlia",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'black-eyed-susan',
        name: "black-eyed-susan",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'california-poppy',
        name: "california-poppy",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'evening-primrose',
        name: "evening-primrose",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'hibiscus',
        name: "hibiscus",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'snapdragon',
        name: "snapdragon",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'magnolia-bloom',
        name: "magnolia-bloom",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'orchid',
        name: "orchid",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'trillium',
        name: "trillium",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'coreopsis',
        name: "coreopsis",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'wild-white-rose',
        name: "wild-white-rose",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'indian-paintbrush',
        name: "indian-paintbrush",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'wild-bergamot',
        name: "wild-bergamot",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'wild-blue-indigo',
        name: "wild-blue-indigo",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'mountain-laurel',
        name: "mountain-laurel",
        built: false,
        scene: null
      }),
      Object.freeze({
        id: 'boneset',
        name: "boneset",
        built: false,
        scene: null
      }),
    ])
  }),
]);

const byId = new Map(HOUSE_SPINE.map(room => [room.id, room]));

export function spineRoom(id) {
  return byId.get(id) ?? null;
}

export function nextAlongSpine(id) {
  const index = HOUSE_SPINE.findIndex(room => room.id === id);
  if (index < 0 || index === HOUSE_SPINE.length - 1) return null;
  return HOUSE_SPINE[index + 1];
}

export function previousAlongSpine(id) {
  const index = HOUSE_SPINE.findIndex(room => room.id === id);
  if (index <= 0) return null;
  return HOUSE_SPINE[index - 1];
}

export function branchesOf(id) {
  return spineRoom(id)?.branches ?? [];
}

