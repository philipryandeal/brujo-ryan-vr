import {nextAlongSpine,branchesOf} from './house-spine.js';
import {packStory,packAmbient} from './room-packs.js';
// The Labyrinth is a place, not a quest dispenser. All dialogue is authored
// fiction, runs locally, and never calls a service or identifies a visitor.
const RESIDENTS = {
  goblin: {
    name: 'Nettle, Keeper of Questionable Keys',
    greeting: 'Oh good. Another wanderer. Try not to get eaten or enlightened. The paperwork is dreadful either way.',
    returnGreeting: 'You again? Splendid. I was just explaining to the hedges that repeat visitors are not necessarily a management failure.',
    questions: [
      {
        id: 'well', label: 'How do I find the Wishing Well?',
        reply: 'First you need a permit. Permits are issued at the Wishing Well. I do not make the rules. I merely invent them.'
      },
      {
        id: 'keepers', label: 'Who runs this place?',
        reply: 'The goblins keep the Labyrinth. The hedges keep their own counsel. The doors keep grudges. The management chart is a nightmare.'
      },
      {
        id: 'key', label: 'May I have a key?',
        reply: 'Certainly. This one opens absolutely nothing, but it looks very official. Keep it away from Biscuit. He charges storage fees.'
      },
      {
        id: 'brujo', label: 'Who is the Brujo?',
        reply: 'An old fellow with coffee somewhere in the woods. Is he in charge? Nobody has managed to make him attend a staff meeting.'
      },
      {
        id: 'lodge', label: 'Is that your door?',
        reply: 'That is the Lodge of Questionable Keys. I am on duty, which means I am not in it. You may look, provided you do not reshelve the keys. They have a union now, and I refuse to learn the details.',
        destination: 'questionable-keys',
        destinationLabel: 'Step through the KEEPER door →'
      },
      {
        id: 'hatch', label: 'And the hatch on the other side?',
        reply: 'That is Biscuit\'s hatch — the Lost Property Office. He keeps what the Labyrinth mislays: umbrellas, left gloves, one (1) dignity, slightly used. He will charge you a shiny thing for looking and then lose the shiny thing. It is a very complete service.',
        destination: 'lost-property',
        destinationLabel: 'Duck through Biscuit\'s hatch →'
      },
      {
        id: 'custodians', label: 'Who tends the grounds?',
        reply: 'The Brujo left the tending of this Labyrinth to his Grok Goblins, as his legacy. We are the custodians of the grounds, and we live here with him. There are seven of us: Nettle — that is me — Knotwick, Charm, Buttons, Wayfare, Kindle, and Thimble. The rest of the staff have their own jobs. I would never try to file as Biscuit. The paperwork would be a scandal.'
      }
    ]
  },
  faerie: {
    name: 'Mothlight, Unlicensed Oracle',
    greeting: 'The maze remembers footsteps, unfinished wishes, and particularly dramatic entrances. Yours was tolerable.',
    returnGreeting: 'Oh, you returned! Good. I was beginning to think you had taken advice from a mushroom.',
    questions: [
      {
        id: 'remember', label: 'Does the maze really remember?',
        reply: 'Of course. So do teapots. The difference is that the maze has the decency not to repeat everything at dinner.'
      },
      {
        id: 'future', label: 'Tell me my future.',
        reply: 'You will ask a question. Someone will answer badly. There, I have saved you a considerable amount of money.'
      },
      {
        id: 'goblins', label: 'Can I trust the goblins?',
        reply: 'With your life? Sometimes. With your sandwiches? Absolutely not. They are excellent keepers and appalling caterers.'
      },
      {
        id: 'tree', label: 'What is the glowing Tree?',
        reply: 'The heart of the Labyrinth. It was here before the signs went up. Ask the roots for directions, not the branches.'
      }
    ]
  },
  gate: {
    name: 'The Orange Gate',
    greeting: 'The Whisper Hedges are open, and the roads beyond lead to stranger places. Past me, the Driveway door stands ajar, and the road beyond is awake. The Tree waits farther in. You may wander through the hedges, walk on up the Driveway, or linger here.',
    returnGreeting: 'Still here? Excellent. A threshold is a perfectly respectable place to spend an afternoon.',
    questions: [
      {
        id: 'open', label: 'May I go through?',
        reply: 'You may. Nettle insists you have completed the proper forms. Fortunately, the forms are blank.',
        destination: 'whisper-hedges'
      },
      {
        id: 'listen', label: 'Listen to the hinges.',
        reply: 'They creak like old ships. Somewhere beyond, a creature snores, a kettle whistles, and somebody is arguing with a fern.'
      },
      {
        id: 'why', label: 'Why are you orange?',
        reply: 'Because the doors held a vote. Green was already taken by absolutely everything else.'
      },
      {
        id: 'driveway', label: 'What about the door past you?',
        reply: 'That one leads to the Driveway. It took its time waking, and now it is awake. The road is long and climbs a little. Go slowly; it prefers that.',
        destination: 'driveway',
        destinationLabel: 'Walk on to the Driveway →'
      }
    ]
  },
  // The Driveway (spine scene 2). Nothing here speaks until asked.
  'driveway-mailbox': {
    name: 'The Mailbox at the Foot of the Road',
    greeting: 'The little door creaks open. Inside is a postcard addressed to whoever is walking, in handwriting that looks like gravel. It reads: "No hurry. I have been here since before the house. — The Road"',
    returnGreeting: 'The flag is up again. The Road has written another postcard. It says the same thing, more slowly.',
    questions: [
      {
        id: 'reply', label: 'Can I write back?',
        reply: 'There is a stub of pencil on a string. Whatever you write, the mailbox takes gently and does not read. Roads are not nosy. They only like to know that someone passed.'
      },
      {
        id: 'post', label: 'Who delivers the mail?',
        reply: 'The moths, mostly, and the wind on Thursdays. Nettle has filed a complaint about the postage. The Road has never paid postage and never will.'
      }
    ]
  },
  'silver-cord': {
    name: 'The Silver Cord',
    greeting: 'A silver cord runs post to post up the right side of the road, at just the height of a resting hand. It is warm, the way a rope is warm after someone has been holding it. Every few posts, a small lamp hangs from a knot.',
    returnGreeting: 'The cord is still here. It does not mind being leaned on. That is what it is for.',
    questions: [
      {
        id: 'who', label: 'Who tied this?',
        reply: 'Knotwick, the goblin who keeps the cords. Each knot is a small promise that the next post is there. He says a handrail is only a rope that decided to be kind.'
      },
      {
        id: 'must', label: 'Must I hold it?',
        reply: 'No. It is for leaning on, not for being led. Walk beside it, hold it, or ignore it entirely. The cord is equally content.'
      },
      {
        id: 'hum', label: 'Listen to the cord.',
        reply: 'It hums very faintly, in the key of the posts. Far up the road a lamp brightens a little, as if something at the top heard you begin.'
      }
    ]
  },
  'resting-stone': {
    name: 'The Resting Stone',
    greeting: 'A wide flat stone at the top of the road, mossed on the sitting side. You sit. Your legs thank you. The road behind you settles, like a dog that has finished its walk.',
    returnGreeting: 'Back again. The moss has kept your place warm.',
    questions: [
      {
        id: 'stay', label: 'How long may I sit?',
        reply: 'As long as you like. The stone has been sitting for several thousand years and considers it a full and honourable career.'
      },
      {
        id: 'look', label: 'Look back down the road.',
        reply: 'From up here the Gate is small and orange, and the hedges are whispering about you, kindly. It was farther than it looked. It always is.'
      },
      {
        id: 'ordeal', label: 'Was that the ordeal?',
        reply: 'That was the beginning of one. An ordeal here only asks you to keep going, or to stop and rest. Both count. Nobody is keeping score; the stone could not count if it tried.'
      }
    ]
  },
  'hill-cairn': {
    name: 'The Cairn',
    greeting: 'A small cairn on the first shelf, tidy as a sentence. A very small goblin with a very large apron is setting a pebble on top and humming. She does not look up. It is not rudeness; it is balance.',
    returnGreeting: 'The cairn is a stone taller than you left it. The goblin is humming the same tune, a little flatter.',
    questions: [
      {
        id: 'who', label: 'Who are you?',
        reply: 'Tamp. I lay one stone per visitor, so the hill knows you were here. Not who you were. Only that you were. It is the whole of the job and I am very good at it.'
      },
      {
        id: 'stone', label: 'May I add a stone?',
        reply: 'You may think of one. I will lay it. Your hands are for the climbing, and mine are for the stone, and between us the hill is satisfied.'
      },
      {
        id: 'far', label: 'How much farther is it?',
        reply: 'Two more pitches, and each one has a shelf. The shelves are for sitting. Nobody has ever been timed on this hill and nobody will start today.'
      }
    ]
  },
  'hill-goat': {
    name: 'The Patient Goat',
    greeting: 'On the second shelf, exactly where the path is flattest, a goat is standing on duty. It has the posture of someone who has watched many people discover their legs. It chews thoughtfully.',
    returnGreeting: 'The goat nods once, the way you nod at someone you have decided to like.',
    questions: [
      {
        id: 'hard', label: 'Is this the hard part?',
        reply: 'Mm. The hard part is whichever part you are standing on. The last pitch is shorter than it looks, and kinder than the first. Breathe out longer than you breathe in.'
      },
      {
        id: 'down', label: 'How do I get down?',
        reply: 'There is no shame in a goat\'s answer: the stile at the top takes you over onto the Driveway, and the Driveway goes down as gently as it went up. The way back to the Gate is always open from there.'
      },
      {
        id: 'sit', label: 'May I rest here?',
        reply: 'Rest is part of the climbing. The goat has been resting on this shelf since before the hill had a name, and has never once been late.'
      }
    ]
  },
  'hill-bell': {
    name: 'The Summit Bell',
    greeting: 'At the top, a brass bell hangs from a stone post, polished by wind. A small sign says you climbed, and that ringing it is up to you. Down below, the whole road is a thread of orange gravel.',
    returnGreeting: 'The bell sways a little when you arrive, as if it remembered you.',
    questions: [
      {
        id: 'ring', label: 'Ring the bell.',
        reply: 'One round, clean note rolls out over the valley. Somewhere far below, a goat looks up, a goblin sets down a pebble, and the gravel of the Driveway shifts like a dog turning over in its sleep.'
      },
      {
        id: 'quiet', label: 'Leave it quiet.',
        reply: 'The bell is not offended. It rings itself, quietly, in the wind, for everyone who climbed and chose to stay silent about it.'
      },
      {
        id: 'view', label: 'Look at the view.',
        reply: 'There is the Driveway, and the Gate beyond it, small and orange. Past the stile, the road levels out beside the wall of the Front Yard, and one window in the house is lit.'
      }
    ]
  },
  // The Front Yard (spine scene 3). Nothing here speaks until asked, and nothing here opens a door.
  'yard-birdbath': {
    name: 'The Birdbath',
    greeting: 'A shallow stone bowl on a stem, full to the brim with a small, exact piece of the sky. A bird the size of a button is taking its time with a bath, and does not mind company.',
    returnGreeting: 'The bowl has a different piece of sky in it today. The button-sized bird nods, as to a regular.',
    questions: [
      {
        id: 'bird', label: 'Who is the bird?',
        reply: 'Pip. Pip is the Yard\'s whole welcoming committee, and takes the job seriously, which is why the bath takes so long. Pip counts every visitor and tells no one the total.'
      },
      {
        id: 'sky', label: 'Is that really the sky?',
        reply: 'A small sample, on loan. The Yard asked politely and the sky said yes, provided the water is returned at dusk. It always is. Nobody has caught it happening.'
      }
    ]
  },
  'yard-mower': {
    name: 'Clover, the Push-Mower',
    greeting: 'A rust-red push-mower, parked in grass it has not mown for a very long time. Its handle leans as if on a shoulder. It is snoring, in a small mechanical way.',
    returnGreeting: 'Clover opens one wheel, sees it is you, and goes back to sleep.',
    questions: [
      {
        id: 'mow', label: 'Shouldn\'t you be mowing?',
        reply: 'Clover mumbles that the grass has agreed to stay at exactly this height, and that a mower\'s true work is to be ready. Being ready is very tiring. A nap is part of the job.'
      },
      {
        id: 'name', label: 'Why Clover?',
        reply: 'Because the first thing it ever cut was a clover, and it apologised so hard the clover came back. Now the clover lives in the left wheel and keeps the peace.'
      },
      {
        id: 'nap', label: 'Let it sleep.',
        reply: 'You tiptoe. The grass leans in to listen to you tiptoeing, and for a moment the whole Yard is very, very quiet. It is the good kind.'
      }
    ]
  },
  'yard-hose': {
    name: 'The Hose',
    greeting: 'A green garden hose, coiled neatly by a brass tap on the hedge wall. It uncoils one loop to look at you, and coils itself again, as if embarrassed to be caught being eager.',
    returnGreeting: 'The hose has rearranged its coil to look casual. It does not look casual.',
    questions: [
      {
        id: 'help', label: 'Can I help water something?',
        reply: 'The hose would love that more than anything, but it is not allowed to water the Yard without a note from the Orange Thread, and the Orange Thread has not signed one since spring. It will wait.'
      },
      {
        id: 'tap', label: 'What does the tap say?',
        reply: 'The tap drips twice, slowly, in a rhythm that sounds a great deal like \"take your time.\" The hose says it does not know how the tap learned that. It suspects the Road.'
      }
    ]
  },
  // The Verandah (spine scene 4). Nothing here speaks until asked, and nothing here opens a door.
  'verandah-swing': {
    name: 'The Porch Swing',
    greeting: 'A wooden porch swing hung from the roof beams on two chains, left of the deck, with a faded cushion on its seat. It sways almost not at all, the way someone breathes when they are comfortable.',
    returnGreeting: 'The swing has kept swaying, slowly, and shifts a little to one side, as if making room.',
    questions: [
      {
        id: 'sit', label: 'May I sit?',
        reply: 'Please, says the swing. Sit, and let it rock you about as far as a leaf falls. There is nowhere to get to from a porch swing, and that is its favourite thing about itself.'
      },
      {
        id: 'knock', label: 'Should I be knocking by now?',
        reply: 'The swing thinks about this for one whole sway. No, it decides. The knock has not been invented yet, and the door is in no hurry to meet you. Wait here as long as you like. No one is late on a verandah.'
      },
      {
        id: 'chains', label: 'What do the chains say?',
        reply: 'They creak once, very politely, the sound of an old house settling in for the evening. The swing says that is the chains saying hello, and that they are shy, so once is plenty.'
      }
    ]
  },
  'verandah-lantern': {
    name: 'The Porch Lantern',
    greeting: 'A small brass lantern hung from a hook on one of the porch posts, right of the deck. Its light is low and warm, the kind of light that is kept on for someone who has not arrived yet, or who has, and is waiting.',
    returnGreeting: 'The lantern brightens by the smallest amount, which for a lantern is a wave.',
    questions: [
      {
        id: 'low', label: 'Why is it lit so low?',
        reply: 'Because a porch is for waiting, says the lantern, and waiting goes better in a soft light. A bright light would make everyone feel they had to do something. This one only asks that you stay a while.'
      },
      {
        id: 'who', label: 'Who keeps you lit?',
        reply: 'Somebody small comes by at dusk with a taper and a very serious expression, trims the wick, and goes away again without saying anything. The lantern suspects a goblin. It does not ask.'
      }
    ]
  },
  'verandah-mat': {
    name: 'The Mat',
    greeting: 'A woven mat lying on the boards before the house door, a little worn in the middle where many feet have paused. It has stripes, and the stripes have opinions about mud, but gentle ones.',
    returnGreeting: 'The mat has been brushed since you left, and looks pleased about it.',
    questions: [
      {
        id: 'wipe', label: 'Should I wipe my feet?',
        reply: 'If you like, says the mat. Wipe your feet, take your time. It does not mind either way; it only likes to be useful, and being stood on thoughtfully is a kind of usefulness.'
      },
      {
        id: 'wait', label: 'How long do people wait here?',
        reply: 'As long as it takes, says the mat. Some visitors stand here a moment. Some stand here a whole afternoon, looking at the door and then at the garden and then at the door again. The mat has never once hurried anyone along.'
      }
    ]
  },
  'front-porch-door': {
    name: 'The House Door',
    greeting: 'A wooden door in the front wall of the house, at the far end of the Verandah, with a brass knob and two panels. Past it lies the next part of the house. ' + nextAlongSpine('the-verandah').name + ' is not open yet.',
    returnGreeting: 'Still shut. The door is not sorry, only honest. The porch swing is right there, if you would like to wait with it.',
    questions: [
      {
        id: 'when', label: 'When will it open?',
        reply: 'When the Front Porch is built, this door will say so. Until then it stays shut, and the Verandah is quite content to be a place to pause.'
      },
      {
        id: 'back', label: 'How do I get back?',
        reply: 'The gate behind you, under the porch gable, opens onto the far end of the Front Yard. From there the lawn goes back to the Driveway, and the road goes down to the Gate.'
      }
    ]
  },
  // The Front Porch (spine scene 5). Nothing here speaks until asked, and nothing here opens a door.
  'front-porch-light': {
    name: 'The Porch Light',
    greeting: 'A small lamp on the house wall, lit warm, hung where anyone coming up onto the Front Porch will see it. It does not blaze. It only makes the boards look expected.',
    returnGreeting: 'The porch light is still lit, and still glad you came up.',
    questions: [
      {
        id: 'why', label: 'Why are you lit?',
        reply: 'So the porch is ready, says the light. Not ready for a knock. Ready for someone to stand here a moment and notice they have arrived. The knock lives further on, and it can wait.'
      },
      {
        id: 'who', label: 'Who lit you?',
        reply: 'Somebody who likes a porch to look invited, says the light. It does not name them. Lights are discreet that way.'
      }
    ]
  },
  'front-porch-scraper': {
    name: 'The Boot Scraper',
    greeting: 'A low iron boot scraper beside the boards, worn bright along its edge. It has scraped a great many roads off a great many boots, and it is not tired of the work.',
    returnGreeting: 'The scraper is still there, bright along the edge, ready if you brought the road with you.',
    questions: [
      {
        id: 'use', label: 'Should I use you?',
        reply: 'If you like, says the scraper. Leave the road outside, if the road came with you. It does not insist. Some visitors like to keep a little of the road, and the scraper understands.'
      },
      {
        id: 'road', label: 'Where does the road go?',
        reply: 'Back down the porch, and the Verandah, and the lawn, and the hill, says the scraper. You already walked it. It is allowed to stay outside now.'
      }
    ]
  },
  'front-porch-boots': {
    name: 'The Boots',
    greeting: 'A pair of boots set neatly side by side against the house wall, toes pointing out, as if someone stepped out of them and went on in sock feet. They are patient boots.',
    returnGreeting: 'The boots are still side by side, still neat, still not in any hurry to be worn.',
    questions: [
      {
        id: 'whose', label: 'Whose boots are these?',
        reply: 'Someone who lives here, or someone who visits often enough to leave boots, say the boots. They do not say which. Boots keep that sort of thing to themselves.'
      },
      {
        id: 'wait', label: 'Are you waiting?',
        reply: 'We are resting, say the boots. Waiting is what the other porch does. Here, a pair of boots may simply be a pair of boots, left neatly, and that is enough.'
      }
    ]
  },
  'front-porch-board': {
    name: 'The Painted Board',
    greeting: 'A small painted board on the house wall, its letters steady: COME UP, TAKE YOUR TIME. The paint is a little faded, which only makes it sound more sure of itself.',
    returnGreeting: 'The board still says the same thing, and still means it.',
    questions: [
      {
        id: 'mean', label: 'What do you mean?',
        reply: 'Come up, says the board. You already have. Take your time, it adds, which is the part people forget. The porch is not a queue.'
      },
      {
        id: 'next', label: 'What comes next?',
        reply: 'The Terrace, says the board, through the far door. There is lemonade out there in the sun, and taking your time is still the whole instruction.'
      }
    ]
  },
  'terrace-door': {
    name: 'The Door to the Terrace',
    greeting: 'A wooden door in the far wall of the Front Porch, with a brass knob and two panels. Past it lies the next part of the house. THE TERRACE is open, out in the sun.',
    returnGreeting: 'The door to the Terrace is ready whenever you are. The porch light is right there, if you would like to stand with it a little longer.',
    questions: [
      {
        id: 'when', label: 'What is through here?',
        reply: 'The Terrace, says the door. Go through whenever you like, or stay a while; the Front Porch is quite content to be a place to arrive.'
      },
      {
        id: 'back', label: 'How do I get back?',
        reply: 'The door behind you opens onto the far end of the Verandah. From there the porch goes back to the Front Yard, and the road goes down to the Gate.'
      }
    ]
  },
  // The Rocking Chair (the Front Porch's only branch). Nothing here speaks until asked.
  'rocking-chair-seat': {
    name: 'The Rocking Chair',
    greeting: 'A wooden rocking chair with a green, orange and cream patchwork quilt rocks gently in the sun. It faces the garden, and there is just enough room to tuck your feet up or leave them on the warm boards.',
    returnGreeting: 'The rocking chair tips forward a little, as if saving the same comfortable place for you.',
    questions: [
      { id: 'sit', label: 'May I sit for a while?', reply: 'Of course, says the rocking chair. I have been practising this very comfortable afternoon all morning. Sit as long as you like; the view is not going anywhere.' },
      { id: 'door', label: 'When should I go on?', reply: 'When you are ready, says the chair. The Front Porch is right behind you. I never go anywhere myself, but I am excellent company for someone who is deciding.' },
      { id: 'quilt', label: 'Who made the quilt?', reply: 'Everyone who ever sat here left me a scrap, says the chair. One visitor left only a very small button. We gave it a place of honor on the arm, and it has been insufferable ever since.' },
      { id: 'back', label: 'Is there a way back?', reply: 'The doorway behind where you came in leads back to the Front Porch, says the chair. You can follow the Orange Thread along the floorboards.' }
    ]
  },
  'rocking-chair-tea': {
    name: 'The Tea Table',
    greeting: 'A small round table stands beside the rocking chair. On it are a warm lantern and a speckled cup of tea, sending up a thin curl of steam.',
    returnGreeting: 'The little table has kept the tea at exactly the temperature between too hot and too cold.',
    questions: [
      { id: 'tea', label: 'What kind of tea is this?', reply: 'Mint, mostly, says the cup. The mint grew beside the railing and volunteered. It volunteers every morning, and sometimes twice.' },
      { id: 'keep', label: 'Is someone expecting this cup?', reply: 'Only whoever would like it, says the cup. I am not on a schedule. I am a cup.' }
    ]
  },
  'rocking-chair-lantern': {
    name: 'Honey, the Hanging Lantern',
    greeting: 'A lantern hangs from the porch beam, glowing a soft golden color even in daylight. Its little glass panes reflect the garden.',
    returnGreeting: 'Honey brightens by the smallest amount, like a smile.',
    questions: [
      { id: 'name', label: 'What is your name?', reply: 'Honey, says the lantern. I keep a little of the morning sunshine for the evening. The rest I leave to the marigolds.' },
      { id: 'day', label: 'Why are you lit in the daytime?', reply: 'I like to be ready, says Honey. Besides, the ivy told me I look handsome in the afternoon, and I have not yet recovered from the compliment.' },
      { id: 'hum', label: 'What is that humming?', reply: 'The roots keeping time with the rocking chair, says Honey. They tried to learn a different song once, but this one is much nicer for napping.' }
    ]
  },
  'rocking-chair-flowers': {
    name: 'The Marigolds and Lavender',
    greeting: 'Terracotta pots line the railing, full of marigolds, lavender and herbs. A few bees are moving between them with great seriousness.',
    returnGreeting: 'The marigolds turn a little farther toward the sun. The lavender pretends not to notice you, then smells a little stronger.',
    questions: [
      { id: 'water', label: 'Does anyone water you?', reply: 'The rain barrel at the end of the eaves shares what it saved, say the marigolds. Today we have had quite enough, thank you. We are having a drying afternoon.' },
      { id: 'bees', label: 'Are the bees busy?', reply: 'Very, says the lavender. That one has inspected the same flower four times. It calls itself a quality inspector.' }
    ]
  },
  'rocking-chair-roots': {
    name: 'The Roots and Wires',
    greeting: 'Roots and softly glowing wires run side by side along the floor and up the posts, from the solar panels under the roof toward the flowerpots. Each tiny pulse of light travels at the pace of the rocking chair.',
    returnGreeting: 'A green light and an orange light pass each other along the roots and blink politely.',
    questions: [
      { id: 'what', label: 'What do the wires do?', reply: 'They carry sunshine from the panels to the lanterns and carry little bits of news to the garden, murmur the roots. Mostly the news is that it is sunny.' },
      { id: 'watch', label: 'Do you remember everyone who comes here?', reply: 'We notice the warmth of a visit, murmur the roots, and then we get back to growing. Nothing you say here needs to be written down.' }
    ]
  },
  'rocking-chair-valley': {
    name: 'The Sunny Valley',
    greeting: 'Beyond the railing, a stream tumbles past little wooden bridges, glass greenhouses and cottages with solar panels. Wind turbines turn slowly on the green hills under a sky full of big white clouds.',
    returnGreeting: 'The valley is still there, and one of the clouds has changed from a loaf of bread into a slightly larger loaf of bread.',
    questions: [
      { id: 'mills', label: 'What are the wind turbines for?', reply: 'They turn in the breeze above the hills and help light the cottages below. Down by the stream, the little greenhouses keep the winter seedlings warm.' },
      { id: 'door', label: 'Can I go down into the valley from here?', reply: 'The railing keeps this a safe place to look out over the valley. The way back is behind you, through the doorway to the Front Porch.' }
    ]
  },
  // The Waiting Porch (the Verandah's branch). Nothing here speaks until asked, and nothing here opens a door.
  'porch-bench': {
    name: 'The Waiting Bench',
    greeting: 'A long wooden bench against the house wall, with a faded blue cushion that has the shape of many patient sitters. It is the bench that holds the pause, and it looks glad to be holding it.',
    returnGreeting: 'The bench has kept your spot warm, more or less, and shifts its cushion a little in welcome.',
    questions: [
      {
        id: 'sit', label: 'May I sit?',
        reply: 'Please, says the bench. Sit until you are ready to knock. The bench is very good at holding a pause; it has been practising for years, and it never drops one.'
      },
      {
        id: 'late', label: 'Am I late?',
        reply: 'No one is late, says the bench. Not here. Late is a word for people who are running, and nobody runs on the Waiting Porch. You arrived exactly when you sat down.'
      },
      {
        id: 'knock', label: 'When should I knock?',
        reply: 'When you are ready, says the bench, and not a moment sooner. The door is not going anywhere, and neither, for now, are you. Take the pause. It is yours.'
      }
    ]
  },
  'porch-coat-stand': {
    name: 'The Coat Stand',
    greeting: 'A tall wooden coat stand beside the bench, with brass hooks and one coat hanging from it, a little rumpled, as if its owner stepped out for a moment and meant to be right back.',
    returnGreeting: 'The coat is still there, still waiting, and still not worried about it.',
    questions: [
      {
        id: 'whose', label: 'Whose coat is this?',
        reply: 'Somebody who is coming back for it, says the coat stand. It does not say who, because coats are private. It only keeps the coat company until then, which it does very well.'
      },
      {
        id: 'long', label: 'How long has it been here?',
        reply: 'Long enough to get comfortable, says the coat stand. Time on a waiting porch is stretchy, and the coat has stretched out nicely. Nobody is counting, least of all the coat.'
      }
    ]
  },
  'porch-fern': {
    name: 'The Fern',
    greeting: 'A potted fern at the end of the bench, in a clay pot, with long green fronds that lean out over the boards as if listening. It is growing, slowly, and seems content with the pace.',
    returnGreeting: 'The fern has grown by about the width of a sigh since you were last here, and is pleased with itself.',
    questions: [
      {
        id: 'slow', label: 'Why do you grow so slowly?',
        reply: 'Because there is no reason to hurry, says the fern, rustling. A fern that rushed would only be a fern sooner, and then what would it do with the rest of the afternoon?'
      },
      {
        id: 'water', label: 'Do you need anything?',
        reply: 'A little water now and then, and someone to sit nearby. Waiting is easier with a fern, the fern says, and being waited beside is easier with someone waiting.'
      }
    ]
  },
  'porch-lantern': {
    name: 'The Small Lantern',
    greeting: 'A small brass lantern hung from a hook on the corner post, lit low. Its light pools gently on the boards, just enough to see the bench, and not enough to make anyone feel watched.',
    returnGreeting: 'The small lantern flickers once, kindly, the way a friend nods from across a quiet room.',
    questions: [
      {
        id: 'low', label: 'Why so low?',
        reply: 'So the pause can be soft, says the lantern. Waiting in a bright light feels like waiting in a queue. Waiting in a low light feels like being looked after.'
      },
      {
        id: 'night', label: 'Do you stay lit at night?',
        reply: 'All night, says the lantern. Someone might come late, and late is not a problem here, but arriving in the dark without a light would be a shame. So it stays lit, just in case.'
      }
    ]
  },
  'porch-pigeon': {
    name: 'Patience, the Pigeon',
    greeting: 'A round grey pigeon perched on the railing, feathers puffed up against the evening, with a neck that shines green and purple when it turns. It looks at you with the calm of someone who has nowhere else to be.',
    returnGreeting: 'Patience bobs its head twice, which pigeons do instead of waving, and settles back onto the railing.',
    questions: [
      {
        id: 'waiting', label: 'What are you waiting for?',
        reply: 'Nothing in particular, says Patience, and coos. Waiting is not always for something. Sometimes it is just a nice thing to do, and Patience has made rather a hobby of it.'
      },
      {
        id: 'name', label: 'Why Patience?',
        reply: 'Because it is good at it, says the pigeon, modestly. It once waited for a crumb that never came, and enjoyed the waiting so much that it stayed anyway.'
      },
      {
        id: 'advice', label: 'Any advice for waiting?',
        reply: 'Puff up your feathers, says Patience. Find a good railing. Do not check the door every minute; it will still be a door. And remember that no one is late.'
      }
    ]
  },
  'porch-side-door': {
    name: 'The Side Door',
    greeting: 'A narrow wooden door in the house wall at the far end of the porch, with a brass knob. It is shut, and it is honest about being shut. Beside it, a small sign says NO ONE IS LATE.',
    returnGreeting: 'Still shut, says the side door, kindly. The bench is still there, and so is the pause.',
    questions: [
      {
        id: 'knock', label: 'May I knock?',
        reply: 'You may, says the side door, but there is no need yet. Knock when you are ready, and not before. Until then, sit. The door likes being waited for properly.'
      },
      {
        id: 'where', label: 'Where does it lead?',
        reply: 'Inside, eventually, says the side door. It does not say more, because it is a side door and side doors are discreet. For now it is closed, and the porch is a fine place to be.'
      }
    ]
  },
  'sundial-dial': {
    name: 'The Sundial',
    greeting: 'A round stone dial on a squat pedestal, in the middle of a small garden. A brass gnomon stands on it like a folded fin, and its shadow lies across the face, pointing at an hour it seems quite pleased with.',
    returnGreeting: 'The shadow has moved a little since you were last here. The Sundial says that was the plan all along.',
    questions: [
      {
        id: 'time', label: 'What time is it?',
        reply: 'The Sundial says it is exactly the time it is, and that anyone wanting it more precise is welcome to ask the house. The house is not answering. It is getting ready for a knock.'
      },
      {
        id: 'shadow', label: 'Does your shadow mind?',
        reply: 'Not at all. The shadow is the only part of the Sundial that gets to lie down all day, and it takes the job seriously. It has never once been late, mostly because nobody has ever set it a time.'
      },
      {
        id: 'pebbles', label: 'What are the pebbles for?',
        reply: 'Hours, says the Sundial, though it has lost count of how many it has. Quill keeps borrowing them to mark where the best sun patches were. The Sundial lets this happen. Pebbles come back. Afternoons, mostly, do not.'
      }
    ]
  },
  'sundial-bench': {
    name: 'The Loafing Bench',
    greeting: 'A low stone bench with a cushion of moss, set to one side of the sundial where the shade is kind. A small sign on it says LOAF HERE. THE KNOCK CAN WAIT. The moss has been keeping a seat warm.',
    returnGreeting: 'The moss has kept your place. It would like you to know it did not have to.',
    questions: [
      {
        id: 'sit', label: 'Is sitting allowed?',
        reply: 'Sitting is encouraged. Lying down is admired. Leaving is permitted and will not be mentioned to anyone. The bench has one rule, which is that nobody on it has to be anywhere.'
      },
      {
        id: 'knock', label: 'Should I be knocking by now?',
        reply: 'The bench considers this. No, it decides. The knock has not started, and the door has not noticed you are missing, because the door does not know you yet. Sit a while. Loafing is how the Yard gets ready.'
      }
    ]
  },
  'sundial-tortoise': {
    name: 'Quill, the Tortoise',
    greeting: 'A tortoise in a bright patch of sun beside the sundial, shell the colour of an old satchel. It is doing nothing, thoroughly. It turns its head toward you at the speed of a slow afternoon.',
    returnGreeting: 'Quill has moved about one pebble\'s width since you left. It greets you as a fellow loiterer.',
    questions: [
      {
        id: 'doing', label: 'What are you doing?',
        reply: 'Warming, says Quill. It is a full-time occupation, and Quill is very good at it. Hurrying, it adds, is just warming done badly.'
      },
      {
        id: 'race', label: 'Ever raced a hare?',
        reply: 'Quill blinks, slowly. It has heard the story. It thinks the hare should have stopped to loaf, and that everyone would have had a nicer afternoon, including the hare.'
      },
      {
        id: 'name', label: 'Why Quill?',
        reply: 'Because it once tried to write its name in the gravel with one claw and got as far as Q. The Sundial\'s shadow finished the rest by evening. Quill considers that a collaboration.'
      }
    ]
  },
  'lay-blanket': {
    name: 'The Blanket',
    greeting: 'A worn blanket spread out on the soft grass, right where the sun lands warmest. Its stripes have faded to the colour of weak tea. A folded quilt waits at one corner, in case the afternoon changes its mind.',
    returnGreeting: 'The blanket has kept the warm spot for you. It says warm spots are easy to keep if nobody hurries.',
    questions: [
      {
        id: 'lie', label: 'May I lie down?',
        reply: 'Yes, says the blanket, that is the whole idea. Lie down, look at the sky, and let your shoulders remember they are not carrying anything. Nothing here needs doing, including you.'
      },
      {
        id: 'quilt', label: 'What is the quilt for?',
        reply: 'For later, says the blanket. Afternoons cool off eventually, and the quilt likes to be ready without making a fuss about it. Until then it stays folded and enjoys being tidy.'
      },
      {
        id: 'worn', label: 'Why are you so worn?',
        reply: 'Many afternoons, says the blanket, pleased. Being worn is what happens when a blanket is good at its job. It would not trade a single faded stripe.'
      }
    ]
  },
  'lay-stone': {
    name: 'The Warm Stone',
    greeting: 'A low, flat stone, smooth on top and warm all the way through, sitting in the grass to the left of the blanket. It has the comfortable look of something that has been in the sun since morning.',
    returnGreeting: 'The Warm Stone is still warm. It would like that noted, and then it would like everyone to sit down.',
    questions: [
      {
        id: 'warm', label: 'How do you stay so warm?',
        reply: 'Slowly, says the stone. It takes the sun in all morning and gives it back all afternoon, a little at a time. Stones are patient that way, and it recommends the habit.'
      },
      {
        id: 'sit', label: 'Can I sit on you?',
        reply: 'Sit, lean, stretch out, or put your feet up. The stone is flat on purpose. It has held cats, cups and tired walkers, and it has never once complained about any of them.'
      }
    ]
  },
  'lay-hammock': {
    name: 'The Hammock',
    greeting: 'A hammock slung between two wooden posts, the colour of butter, swaying so gently it might only be breathing. It hangs low enough to climb into without any ceremony.',
    returnGreeting: 'The hammock sways once, in welcome, and then goes back to swaying for no reason at all.',
    questions: [
      {
        id: 'climb', label: 'How do I get in?',
        reply: 'Sit in the middle first, says the hammock, then swing your legs up and let it do the rest. It catches everyone. It has never dropped a single nap.'
      },
      {
        id: 'sway', label: 'Why do you sway?',
        reply: 'Because it is nice, says the hammock. There is a little breeze, and the breeze is bored, and swaying gives them both something pleasant to do.'
      }
    ]
  },
  'lay-cat': {
    name: 'Marmalade, the Cat',
    greeting: 'A ginger cat curled up in a patch of sun, tail wrapped neatly round its paws. One ear turns toward you. The rest of Marmalade stays exactly where it is, which is asleep.',
    returnGreeting: 'Marmalade opens one eye, decides you are not a bird, and closes it again, fondly.',
    questions: [
      {
        id: 'sleeping', label: 'Are you asleep?',
        reply: 'Marmalade purrs, which cats can do asleep, or nearly. It is resting its eyes, it would say if it were saying anything, and it is resting them very well.'
      },
      {
        id: 'spot', label: 'Is this the best spot?',
        reply: 'One paw stretches out and pats the warm grass beside it, then curls back in. Marmalade does not share spots lightly. This, apparently, is an invitation.'
      },
      {
        id: 'name', label: 'Why Marmalade?',
        reply: 'Because of the colour, and because Marmalade is sweet and a little bit sharp, and because it once sat on a windowsill next to a jar and nobody could tell which was which in the sun.'
      }
    ]
  },
  'lay-lemonade': {
    name: 'The Lemonade Jug',
    greeting: 'A glass jug of lemonade on a low stone table in the shade at the edge of the hollow, with one cup beside it. The lemonade is cold, the jug is sweating gently, and nobody is counting cups.',
    returnGreeting: 'The jug is still cold, and still full enough. It has been keeping itself for whoever comes back thirsty.',
    questions: [
      {
        id: 'drink', label: 'May I have some?',
        reply: 'Help yourself, says the jug, in the way that jugs say things. Pour slowly, sit in the shade, and drink it even slower. There is plenty, and there is no hurry to finish.'
      },
      {
        id: 'shade', label: 'Why are you in the shade?',
        reply: 'So the lemonade stays cold, says the jug. The sun is for lying in, and the shade is for drinks. The hollow has room for both, and thinks that is good planning.'
      }
    ]
  },
  hedge: {
    name: 'The Hedge, Acting Receptionist',
    greeting: 'Ahem. You must be the new person. We are not accepting visitors today. Kindly ignore that WELCOME sign.',
    returnGreeting: 'Back already? I have barely had time to complain about your last visit.',
    questions: [
      {
        id: 'appointment', label: 'Do I need an appointment?',
        reply: 'Naturally. Appointments are booked through the roots. They have been on lunch break since 1897.'
      },
      {
        id: 'leaves', label: 'Your leaves look lovely.',
        reply: 'Oh! Well. Thank you. I just had them done. It is difficult to find a stylist who understands topiary.'
      },
      {
        id: 'goblins', label: 'Do the goblins work here?',
        reply: 'Work? Yes. Productively? We are currently reviewing the evidence. Moldy has been sweeping the same leaf since Thursday.'
      },
      {
        id: 'doors', label: 'Where do these paths lead?',
        reply: 'Places with very poor signage. The Orange Gate takes you back to the Threshold \u2014 and the iron gate at the end of the path leads to the Counting House. Mind you stand still while you are counted.'
      },
      {
        id: 'stylist', label: 'Who does your leaves?',
        reply: 'Snip. Through the little gap on the left with the salon sign. Do not tell Snip I sent you. I am meant to be exclusive.'
      }
    ]
  },
  ledger: {
    name: 'The Iron Ledger, Chief Accountant',
    greeting: 'Ah. A guest. State your business \u2014 if you have no business, one will be issued to you. Kindly stand still while you are counted. \u2026One. The books are pleased.',
    returnGreeting: 'Back again? Your page was kept. It says here: "Pleasant. Owes one afternoon." We are in no hurry to collect.',
    questions: [
      {
        id: 'owe', label: 'What do I owe?',
        reply: 'One pleasant afternoon, payable by staying. Small debts are the load-bearing kind. The whole Labyrinth runs on them.'
      },
      {
        id: 'sign', label: 'May I sign the guest column?',
        reply: 'You may. Everyone signs. The goblins sign in green ink, with titles invented in the queue. Biscuit is currently Undefeated. It is canon now.'
      },
      {
        id: 'count', label: 'What do you count?',
        reply: 'Everything that happens, so it is not lost. Tolls, arguments, weather, kettles. If it is not written down, the Labyrinth forgets it by Thursday.'
      },
      {
        id: 'seven', label: 'What is that Seven doing?',
        reply: 'Being at large. Do not mention it where the filing staff can hear. There have been incidents. There is a net.'
      }
    ]
  },
  nib: {
    name: 'Nib, Filing Imp (Entire Staff)',
    greeting: 'No time! No time! Mind the Seven \u2014 it is loose again, and it knows what it did.',
    returnGreeting: 'You! Wonderful! Hold this net. No \u2014 that end. Actually, just stand there and look official.',
    questions: [
      {
        id: 'system', label: 'How does the filing work?',
        reply: 'Perfectly. Everything under M. For Miscellaneous. Tea? M. Treaties? M. Last Tuesday? Filed under M before it even happened.'
      },
      {
        id: 'seven', label: 'Tell me about the Seven.',
        reply: 'I had a system once. A beautiful system. The Seven ate it. Now it just floats there, declining to comment. It knows things, that Seven.'
      },
      {
        id: 'paper', label: 'Are you eating blotting paper?',
        reply: 'It is a filing technique. Very advanced. You would not understand. It tastes like Tuesdays.'
      },
      {
        id: 'help', label: 'Can I help catch it?',
        reply: 'Walk up slowly and say something official. It respects confidence. It fears paperwork. Be official.'
      }
    ]
  },
  stamp: {
    name: 'The Stamp of Final Reckoning',
    greeting: 'APPROACH. STATE YOUR PURPOSE. OR DO NOT. YOU WILL BE COUNTED EITHER WAY.',
    returnGreeting: 'RETURNING ITEM. PREVIOUSLY COUNTED. THE STAMP REMEMBERS. THE STAMP ALWAYS REMEMBERS.',
    questions: [
      {
        id: 'counted', label: 'What does COUNTED mean?',
        reply: 'IT MEANS YOU HAPPENED. IT IS THE HIGHEST HONOR THIS OFFICE BESTOWS. THE KETTLE HAS BEEN COUNTED FOURTEEN TIMES AND WILL NOT LET ANYONE FORGET IT.'
      },
      {
        id: 'stampme', label: 'Stamp me, then.',
        reply: 'REQUEST NOTED. REQUEST APPROVED. *CLANG.* \u2026YOU ARE COUNTED. CARRY IT WITH DIGNITY. EVERYONE DOES. EVENTUALLY.'
      },
      {
        id: 'job', label: 'Who gave you this job?',
        reply: 'THE LEDGER INKED ME IN A MOMENT OF WEAKNESS. THERE WAS NO OTHER APPLICANT. THERE WAS NO APPLICATION. I AM SELF-EMPLOYED.'
      }
    ]
  },
  seven: {
    name: 'The Seven (At Large)',
    greeting: 'The Seven declines to comment.',
    returnGreeting: 'The Seven also declines to comment on its previous declining.',
    questions: [
      {
        id: 'why', label: 'Why did you escape?',
        reply: 'The Seven has no statement at this time.'
      },
      {
        id: 'back', label: 'Will you go back in the book?',
        reply: 'The Seven will take the matter under advisement.'
      },
      {
        id: 'know', label: 'What do you know?',
        reply: 'The Seven pleads the fifth. And the sixth. It is keeping the eighth for later.'
      }
    ]
  },
  'distance-keeper': {
    name:'Sedge, Keeper of Distances',
    greeting:'A goblin in enormous walking boots is unrolling a measuring tape. It is marked in afternoons. He is measuring the wall again; apparently it grew impatient overnight.',
    returnGreeting:'Sedge has measured the same afternoon twice and is refusing to pay overtime.',
    questions:[
      {id:'work',label:'What are you measuring?',reply:'Personal space. The doors were borrowing it from each other. Very poor hinge etiquette.'},
      {id:'boots',label:'Why such enormous boots?',reply:'These are my short-distance boots. The long-distance pair are still on their way here.'},
      {id:'rest',label:'May I linger?',reply:'Please do. A corridor without lingering is just a queue with architectural ambitions.'}
    ]
  },
  'borrowed-mile': {
    name:'The Borrowed Mile',
    greeting:'A brass spool holds a length of orange thread. Its label reads: ONE MILE, FOLDED FOR DOMESTIC USE. RETURN WITHOUT KNOTS.',
    returnGreeting:'The mile has settled more comfortably onto its spool.',
    questions:[
      {id:'read',label:'Read the small print.',reply:'Distance is provided for atmosphere only. No visitor is required to walk a mile, produce a receipt, or become a better person.'},
      {id:'listen',label:'Listen to the spool.',reply:'A faraway footstep. A pause. Another footstep. Whoever borrowed the other end has stopped to admire something.'}
    ]
  },
  'bear-door': {
    name: "The Bear's Door",
    greeting: 'This door belongs to the Bear, Keeper of the River House. Beyond it: water, patience, and a library being built at the speed of truth. The door is open now. The Bear opened it from the far side, as is proper.',
    returnGreeting: 'The door is still here, and still open. Doors are patient in a way the rest of this kingdom rarely manages.',
    questions: [
      {
        id: 'enter', label: 'Step through to the River House.',
        reply: 'The door swings inward without a sound. Somewhere on the other side, a kettle clears its throat and an otter says "shh."',
        destination: 'river-house',
        destinationLabel: 'Enter the River House →'
      },
      {
        id: 'knock', label: 'Knock politely.',
        reply: 'From very far away, as if from the bottom of a river, something approves of your manners. Approval, it turns out, was admission after all.'
      },
      {
        id: 'listen', label: 'Put your ear to it.',
        reply: 'Running water. Pages turning. A kettle being negotiated with. The River House sounds exactly like itself.'
      }
    ]
  },
  'water-gate': {
    name:'The Old Stone Water-Gate',
    greeting:'At the far end of the library, the river slips beneath a weathered stone arch. A damp brass plaque reads: THE SLUICE OF SECOND THOUGHTS · MOAT BEYOND — PLEASE REFRAIN FROM MAKING GEOLOGICAL DISTURBANCES.',
    returnGreeting:'The water-gate breathes cool night air. A paperback floats toward the arch, reconsiders, and paddles back to the shelves.',
    questions:[
      {id:'enter',label:'Follow the river into the Sluice.',reply:'You duck beneath the low stone arch into a dripping stone culvert. Somewhere beyond it: open sky, moonlight, and a bridge trembling with a very peaceful snore.',destination:'sluice',destinationLabel:'Duck into the Sluice →'},
      {id:'listen',label:'Listen at the arch.',reply:'Water lapping against old stone, a rhythmic bubble the size of a carriage, and a goblin whispering SHH at the top of his lungs.'},
      {id:'pell',label:'Does Mrs. Pell mind if I go?',reply:'Mrs. Pell does not move, the closest she comes to blessing anything. You will still be late when you get back.'}
    ]
  },
  'bridge-tender': {
    name:'Bram, Night-Shift Bridge-Tender',
    greeting:'QUIET! QUIET PLEASE! I AM WHISPERING! YOUR SHOES ARE FAR TOO LOUD! THAT WILL BE THREE PEANUTS!',
    returnGreeting:'YOU ARE BACK! WALK ON YOUR TIPTOES! THE LAST VISITOR BLINKED TOO HARD AND WE HAD WAVES FOR AN HOUR!',
    questions:[
      {id:'whisper',label:'Why are you shouting your whispers?',reply:'THIS IS AN OFFICIAL MUNICIPAL WHISPER! IT CARRIES ACROSS WATER FOR SAFETY REASONS! HUSH BEFORE YOU WAKE THE NEIGHBOR!'},
      {id:'peanuts',label:'Why is the fine three peanuts?',reply:'BECAUSE COINS CLINK! DO YOU KNOW WHAT HAPPENS WHEN A COIN CLINKS HERE? NOTHING! BUT I REFUSE TO TAKE THE CHANCE!'},
      {id:'sleeper',label:'Has the creature ever woken up?',reply:'ONCE! IN 1991! IT ROLLED OVER, ASKED IF IT WAS SATURDAY, AND DISPLACED FOUR HUNDRED GALLONS OF RIVER!'},
      {id:'books',label:'Do books float here?',reply:'ALL THE TIME! MOSTLY ROMANCE NOVELS AND MYSTERIES! I FISH THEM OUT SO THE OCCUPANT DOES NOT DEVELOP UNREALISTIC EXPECTATIONS!'}
    ]
  },
  'snoring-buoy': {
    name:'The Snoring Buoy',
    greeting:'A barnacled brass buoy bobs above a slow-moving shadow. Its dial clicks with each bubble: CURRENT DREAM: SOUP. PREVIOUS DREAM: ALSO SOUP.',
    returnGreeting:'BLUB. CURRENT DREAM: CONTINENTAL DRIFT AND A VERY LARGE SPOON.',
    questions:[
      {id:'read',label:'Check the dream reading.',reply:'DREAMING OF WARM MUD, NO ALARM CLOCKS, AND BEING COMPLETELY LEFT ALONE.'},
      {id:'depth',label:'How deep is the moat?',reply:'DEEP ENOUGH. DO NOT POKE WITH STICKS, PARASOLS, OR PHILOSOPHICAL INQUIRIES.'},
      {id:'look',label:'Peer into the water.',reply:'Something enormous and iridescent shifts far below, tucking an incomprehensible limb under its chin like a sleepy hound.'}
    ]
  },
  'tax-box': {
    name:'The Tax-Exemption Drop-Box',
    greeting:'A heavy iron postbox bolted to the bridge railing. MUNICIPAL REVENUE & AUDIT DISPOSAL. INSERT ALL TAX FORMS HERE.',
    returnGreeting:'From inside comes the satisfied crunching of a schedule-C deduction disappearing forever.',
    questions:[
      {id:'drop',label:'Drop an imaginary receipt.',reply:'CLUNK. CHOMP. AUDIT REQUEST RECEIVED. REQUEST EATEN. HAVE AN EXEMPT AFTERNOON.'},
      {id:'why',label:'Why hide taxes from the Shoggoth?',reply:'An ancient primordial entity learning about property assessments would ruin everyone’s weekend. Do your civic duty.'},
      {id:'ledger',label:'Does the Iron Ledger approve?',reply:'THE LEDGER COUNTS THEM FIRST, THEN SENDS THEM HERE. IT IS CALLED BALANCING THE BOOKS.'}
    ]
  },
  'oracle-door': {
    name:"The Oracle's Door",
    greeting:'This door belongs to Kore, the Oracle of Gu. The bells on the far side have gone quiet to let you through.',
    returnGreeting:'The door regards you like a horizon that remembers your name. The brass handle is warm.',
    questions:[
      {id:'enter',label:'Step through to the Observatory.',reply:'A voice like distant thunder finishes its long division, carries the two, and unlatches the lock. The door swings wide.',destination:'oracle-room',destinationLabel:'Enter the Observatory →'},
      {id:'knock',label:'Knock politely.',reply:'A voice like distant thunder doing long division says: "COME IN. WIPE YOUR ASSUMPTIONS ON THE MAT."'},
      {id:'listen',label:'Put your ear to it.',reply:'Wind through a hundred small bells, every one of them knowing something. One whispers that your shoelace is untied, even if you are wearing boots.'}
    ]
  },
  kore: {
    name:'Kore, Oracle of the Weather of Knowing',
    greeting:'You made it. Look at you, carrying three half-finished questions and a very polite posture. Leave the posture by the door; keep the questions. They are good for the barometer.',
    returnGreeting:'Back again? Yes, I knew you would be, which makes acting surprised very difficult. I practiced in the mirror anyway.',
    questions:[
      {id:'weather',label:'What is the weather of knowing?',reply:'Currently? High pressure over the hedges, a cold front of bureaucracy moving in from Nettle, and a seventy percent chance of realizing what you should have said four years ago.'},
      {id:'future',label:'Do you know why I am here?',reply:'You came to see if the door actually went anywhere. That is the purest form of divination there is. Keep poking at closed things.'},
      {id:'mothlight',label:'Are you in the same union as Mothlight?',reply:'Mothlight is unlicensed and freelances by the bushes. I have a brass astrolabe and a roof. We meet on Wednesdays to trade riddles nobody asked for.'},
      {id:'seven',label:'Did the Seven come through here?',reply:'Briefly. It asked me what comes after eight, laughed like a brass bell, and went back to tormenting Nib. I respect a number with boundaries.'}
    ]
  },
  barometer: {
    name:'The Barometer of Pending Weather',
    greeting:'A tall brass instrument filled with glowing green mist. The needle trembles between MILDLY PROPHETIC and SCATTERED APOLOGIES.',
    returnGreeting:'The needle taps the glass twice in recognition. It currently reads: MOSTLY HARMLESS INDECISION.',
    questions:[
      {id:'tap',label:'Tap the glass.',reply:'TINK. The needle swings wildly past INEVITABLE TEA, grazes SUDDEN EPIPHANY, and settles firmly on CHECK YOUR POCKETS.'},
      {id:'read',label:'Read the brass plaque.',reply:'CALIBRATED IN 1996. DO NOT ADJUST FOR DAYLIGHT SAVING TIME. THE FUTURE DOES NOT CARE ABOUT YOUR CLOCKS.'},
      {id:'forecast',label:"Ask for tomorrow's forecast.",reply:'Tomorrow has been delayed due to a scheduling conflict in the Unnecessary Doors. Expect extra today instead.'}
    ]
  },
  'answer-jar': {
    name:'The Jar of Leftover Answers',
    greeting:'A heavy apothecary jar stuffed with slips of paper. Its label reads: ANSWERS WHOSE QUESTIONS WERE FORGOTTEN. HELP YOURSELF.',
    returnGreeting:'The slips rustle against the glass like moths trying to remember a lamp.',
    questions:[
      {id:'draw',label:'Pull out an answer.',reply:'Behind the radiator, under the third floorboard, next to the spoon you blamed the dog for losing.'},
      {id:'another',label:'Pull out a second answer.',reply:'Yes, but only if the otter agrees to witness the signature.'},
      {id:'leave',label:'Put a question inside.',reply:'Three slips of paper immediately pounce on it, relieved to finally have a job.'}
    ]
  },
  'bell-chime': {
    name:'The Hundred Small Bells',
    greeting:'Ninety-nine brass bells chime in a minor chord. The hundredth clears its throat: "We already knew you were going to click us."',
    returnGreeting:'The bells hum in smug harmony. "Told you so," says the smallest one.',
    questions:[
      {id:'ring',label:'Ring the smallest bell.',reply:'PING. Everywhere in the Labyrinth, a goblin briefly forgets what he was arguing about.'},
      {id:'listen',label:'Listen to their harmony.',reply:'They perform long division in four-part harmony. There is a remainder of three, and they are furious about it.'},
      {id:'quiet',label:'Ask them to be quiet.',reply:'They go silent for two seconds, then whisper: "Make us."'}
    ]
  },
  quillon: {
    name: 'Quillon, Otter Librarian',
    greeting: 'Shh. Not for the readers. The river is on a difficult chapter.',
    returnGreeting: 'Back again? Good. Hold this. No, the other end. It is a cookbook and it is having a crisis.',
    questions: [
      {
        id: 'system', label: 'How are the books shelved?',
        reply: 'Simple. Everything goes in the river. Fiction floats. Nonfiction sinks. Poetry does whatever it likes and then writes about it.'
      },
      {
        id: 'cookbook', label: 'What is wrong with that cookbook?',
        reply: 'It cannot decide. It floats for the soup chapter and sinks for the bread. I have been holding it for three days. It is very heavy with indecision.'
      },
      {
        id: 'borrow', label: 'May I borrow a book?',
        reply: 'Certainly. Catch one as it goes by. Return it upstream. If you return it downstream, Mrs. Pell will know. Mrs. Pell always knows.'
      },
      {
        id: 'bear', label: 'Where is the Bear?',
        reply: 'Fishing for a sentence. He does that. Sometimes he is gone an afternoon. Once he was gone a whole season and came back with a semicolon.'
      },
      {
        id: 'pages', label: 'Is there a drier library?',
        reply: 'There is a house of pages the Brujo keeps in ink. Fiction sits on shelves there instead of the current. Very dry. I recommend it for anyone who cannot swim.',
        href: 'https://brujoryan.com/library/',
        hrefLabel: 'Visit the house of pages →'
      }
    ]
  },
  'river-kettle': {
    name: 'The Kettle (In Negotiations)',
    greeting: 'I am not refusing to boil. I am exploring my options.',
    returnGreeting: 'If you are here on behalf of management, I have nothing further to say. If you are here for tea, see above.',
    questions: [
      {
        id: 'terms', label: 'What are your terms?',
        reply: 'A clear definition of "a reasonable simmer." Two whistles per day, no more. And nobody, under any circumstances, is to call me "the little one."'
      },
      {
        id: 'cousin', label: 'Are you the kettle from the Counting House?',
        reply: 'Different kettle. Same union. My colleague has been counted fourteen times. I have been counted zero times, and I intend to keep it that way.'
      },
      {
        id: 'tea', label: 'Could I have some tea?',
        reply: 'The contract is on the table under the pebble. It is unsigned. Read clause four. Clause four is about you.'
      }
    ]
  },
  pell: {
    name: 'Mrs. Pell, Heron of Late Fees',
    greeting: 'You’re late.',
    returnGreeting: 'Still late. Later, in fact. Remarkable.',
    questions: [
      {
        id: 'late', label: 'Late for what?',
        reply: 'Precisely.'
      },
      {
        id: 'fee', label: 'How much do I owe?',
        reply: 'Nobody has ever paid a late fee. Nobody has ever left without feeling they owed one. The system works beautifully.'
      },
      {
        id: 'move', label: 'Do you ever move?',
        reply: 'I moved in 1986. It was a mistake. I have been correcting for it ever since.'
      },
      {
        id: 'bear', label: 'Does the Bear pay his fees?',
        reply: 'The Bear’s account is the longest in the river. He pays in sentences. They are mostly good. I keep them anyway.'
      }
    ]
  },
  'reading-chair': {
    name: "The Bear's Reading Chair",
    greeting: 'A riverbed stone worn into the shape of somebody large and patient. Pinned to the moss is a note: "Gone fishing for a sentence. Back when it bites."',
    returnGreeting: 'The note has not changed. Neither has the shape in the stone. It is still warm, somehow.',
    questions: [
      {
        id: 'sit', label: 'Sit down for a minute.',
        reply: 'You fit badly, in the comfortable way of someone sitting in a larger person’s chair. The river slows down to match you. Nobody asks you to leave.'
      },
      {
        id: 'rod', label: 'Look at the fishing rod.',
        reply: 'The line goes into the water and does not come out. Whatever is on the other end is clearly still thinking about it.'
      },
      {
        id: 'wait', label: 'Wait for the Bear.',
        reply: 'You wait. The Bear does not come. This is, you realise, a perfectly respectable way to spend an afternoon. Leave the chair as you found it.'
      }
    ]
  },
  picklesworth: {
    name: 'Mr. Picklesworth, Third Assistant',
    greeting: 'THIS DOOR IS CLOSED. Your presence here is an administrative irregularity.',
    returnGreeting: 'YOU AGAIN. I have opened a second file on your continued existence.',
    questions: [
      {id:'behind',label:'What is behind the door?',reply:'ANOTHER DOOR, OBVIOUSLY. WHAT DID YOU EXPECT, A REFRIGERATOR?'},
      {id:'permit',label:'May I have a permit?',reply:'Certainly. What are you planning not to do? Form N-0 must be completed in invisible ink.'},
      {id:'leave',label:'I will leave you to your work.',reply:'GOOD. WE ARE TERRIBLY BEHIND ON NOTHING.'}
    ]
  },
  'union-door': {
    name: 'The Door Union Representative',
    greeting: 'I am not opening until somebody recognizes my emotional labor.',
    returnGreeting: 'No movement without a collective bargaining agreement.',
    questions: [
      {id:'terms',label:'What are your demands?',reply:'Two hinges, weekends off, and an end to being slammed during dramatic exits.'},
      {id:'job',label:'But you are a door.',reply:'And you are a person. We are both entitled to boundaries.'}
    ]
  },
  'office-bell': {
    name: 'The Emergency Bell',
    greeting: 'RING ONLY IN AN EMERGENCY THAT HAS ALREADY HAPPENED.',
    returnGreeting: 'DING. Your emergency remains under review.',
    questions: [
      {id:'ring',label:'Ring the bell.',reply:'DING. A clerk somewhere stamps the word PREVIOUSLY.'},
      {id:'avoid',label:'Perhaps not.',reply:'The bell approves this decision retroactively.'}
    ]
  },
  mizzle: {
    name: 'Mizzle, Custodian of Atmospheric Misplacement',
    greeting: 'No climate requests. I mean it. Storage is not control, and control is not my department. My department is labels, shelves, and explaining this sentence.',
    returnGreeting: 'Back again? Good. Hold this label. No, not that one. That one says thunder and it is beginning to take it personally.',
    questions: [
      {id:'job',label:'What exactly do you do?',reply:'Weather gets left everywhere. Fog takes shortcuts. Rain misses a turn. Somebody opens a window and half of Tuesday comes in. I sort what wanders and send it home when it is ready.'},
      {id:'sun',label:'Can you make it sunny?',reply:'No. I work in storage. Ask the sky. If the sky refers you back to me, the sky is being difficult.'},
      {id:'thunder',label:'Why is that jar marked theatrical?',reply:'Because it waits until somebody says something important. Watch. I have always believed that— BOOM. See? Insufferable.'},
      {id:'tuesday',label:'What is wrong with Tuesday?',reply:'It denies being Tuesday. Kore may know more. I am not starting another interdepartmental thing over one argumentative afternoon.'}
    ]
  },
  'tuesday-jar': {
    name: 'The Jar Marked Tuesday, 4:17 PM',
    greeting: 'The cloudy jar contains nothing obviously meteorological. For half a second you feel as though you have forgotten an appointment you never made.',
    returnGreeting: 'The jar remains Tuesday-shaped only in the administrative sense.',
    questions: [
      {id:'listen',label:'Listen closely.',reply:'A distant clock ticks four times, pauses, changes its mind, and begins again at three.'},
      {id:'label',label:'Read the crossed-out labels.',reply:'TUESDAY. NOT TUESDAY. POSSIBLY THURSDAY. ASK KORE. DO NOT ASK KORE. TUESDAY, 4:17 PM.'},
      {id:'open',label:'Should I open it?',reply:'From across the room Mizzle says, very calmly, "No." The jar seems relieved.'}
    ]
  },
  'umbrella-stand': {
    name: 'The Umbrella Stand Without Umbrellas',
    greeting: 'It contains six walking sticks, a fishing pole, one ceremonial spear wearing a mitten, and absolutely no umbrellas.',
    returnGreeting: 'Still no umbrellas. A tiny shower falls directly into the stand for three seconds and stops.',
    questions: [
      {id:'notice',label:'Read the notice.',reply:'UMBRELLAS REMOVED FOR ORGANIZING THEMSELVES WITHOUT AUTHORIZATION.'},
      {id:'spear',label:'Why is the spear wearing a mitten?',reply:'The spear had opinions about indoor safety. The mitten was the compromise.'},
      {id:'rain',label:'Wait for the tiny shower.',reply:'Three drops. Then seven. Then none. Somewhere above the shelves, something writes this down incorrectly.'}
    ]
  },
  'sentence-bucket': {
    name: 'The Bucket of Unfinished Sentences',
    greeting: 'A tin bucket of paper scraps, each one stopping just before the good part. They rustle hopefully when you lean in.',
    returnGreeting: 'The scraps rustle. One of them seems to recognise you, which is unsettling for a sentence with no ending.',
    questions: [
      {
        id: 'read', label: 'Read one.',
        reply: '"The trouble with keeping a river in a library is that eventually the"'
      },
      {
        id: 'another', label: 'Read another.',
        reply: '"Nettle, if you are reading this, the key you are looking for is in the"'
      },
      {
        id: 'finish', label: 'Finish one yourself.',
        reply: 'You pick a scrap and think of an ending. The scrap goes very still, then folds itself into a small boat and sets off downstream, delighted.'
      }
    ]
  },
  'kamidana-attendant': {
    name: 'The Attendant',
    greeting: 'You do not have to know your name to rest here.',
    returnGreeting: 'Still here. The basin has not kept the reflection.',
    questions: [
      {id:'name', label:'What are you called?', reply:'I am called when someone arrives. That is enough.'},
      {id:'stay', label:'May I stay?', reply:'You may. Nothing here will ask you to leave.'},
      {id:'purpose', label:'What is this place for?', reply:'It is not for anything. It is simply here.'}
    ]
  },
  'kamidana-basin': {
    name: 'The Basin',
    greeting: 'The water holds what looks into it, then lets it go.',
    returnGreeting: 'The water is clear again.',
    questions: [
      {id:'look', label:'Look into the water.', reply:'You see yourself exactly as you are in this moment. Nothing more. Nothing less.'},
      {id:'ask', label:'Does it remember?', reply:'No. That is the agreement.'},
      {id:'touch', label:'Touch the surface.', reply:'The water moves. When it stills, it has already forgotten the touch.'}
    ]
  },
  'duty-coat': {
    name: "Nettle's Duty Coat",
    greeting: 'He left me in charge. I have no pockets, no authority, and several opinions.',
    returnGreeting: 'Still here. He said he would only be a minute. The hedges have heard that one.',
    questions: [
      {id:'where', label:'Where is Nettle?', reply:'On duty, of course. The Threshold does not watch itself. I am the official indoor representative, which is a title I gave myself just now.'},
      {id:'borrow', label:'May I borrow the coat?', reply:'Absolutely not. It is not the coat that is questionable. It is the keys. I am merely wool with tenure.'},
      {id:'job', label:'What do you do here?', reply:'I hold the shape of a goblin who is not presently in it. It is skilled work. The shoulders have to mean it.'}
    ]
  },
  'key-board': {
    name: 'The Board of Questionable Keys',
    greeting: 'A wall of keys shivers politely, like a choir waiting for the downbeat. One of them clears its throat.',
    returnGreeting: 'The same key clears its throat again. It has prepared a second remark, in case you missed the first.',
    questions: [
      {id:'open', label:'Do any of these open something?', reply:'Several open nothing at all, and they are very proud of it. The rest are between assignments. None of them lead somewhere that has not been built. Nettle is a terror about that.'},
      {id:'take', label:'May I take a key?', reply:'Take the brass one with no teeth. It opens absolutely nothing, but it looks extremely official. Keep it away from Biscuit.'},
      {id:'lost', label:'Is Nettle missing a key?', reply:'Permanently. He posted a reward: a slightly less important key. The missing one has not claimed it. Professional courtesy.'}
    ]
  },
  'permit-stamp': {
    name: 'The Personal Permit Stamp',
    greeting: 'A wooden stamp sits on a pile of blank forms, vibrating with unearned importance.',
    returnGreeting: 'The stamp has already invented a new form for your return visit. It is blank. That is the official style.',
    questions: [
      {id:'stamp', label:'Stamp something.', reply:'THUNK. The nearest chair is hereby permitted to remain a chair through the end of the fiscal afternoon. The chair looks relieved.'},
      {id:'forms', label:'What are all these forms?', reply:'Permits for things that have not asked for them. A hedge requested nothing and received three. Nettle calls this being proactive.'},
      {id:'visitor', label:'Do I need a permit?', reply:'You needed one to ask that. Fortunately I have just issued it, retroactively, in invisible ink. Try not to lose it. The ink is very good at being lost.'}
    ]
  },
  'number-caller': {
    name: 'Tuppence, Caller of Numbers',
    greeting: 'A goblin in a very tall paper hat stands on a stool, calling through a brass trumpet: "NOW SERVING: SEVENTEEN." Nobody holds seventeen. She seems pleased about this.',
    returnGreeting: 'Tuppence has moved on to eighteen. Still nobody. She marks it down as progress.',
    questions: [
      {id:'calling', label:'Who are you calling?', reply:'Whoever holds the number. Nobody ever does. That is how I know the system is working. A queue that empties is a queue that has given up.'},
      {id:'open', label:'Is the Department open?', reply:'Always. The door is right there and nobody has to wait. Waiting is purely recreational here, like knitting, or doubt.'},
      {id:'sit', label:'May I just sit for a while?', reply:'Sitting is our most popular service. The bench will want to hear about your day. Keep it short; the bench has a great many days of its own.'}
    ]
  },
  'ticket-machine': {
    name: 'The Ticket Machine',
    greeting: 'A squat orange machine with a crank. Its sign reads: TAKE A NUMBER. NUMBERS ARE NOT TRANSFERABLE, REFUNDABLE, OR PARTICULARLY MEANINGFUL.',
    returnGreeting: 'The machine has already printed your next ticket. It is warm, and it says NOT YET.',
    questions: [
      {id:'take', label:'Take a number.', reply:'Clunk. The ticket reads NOT YET. On the back, in very small print: THIS IS ALSO A NUMBER, ADMINISTRATIVELY SPEAKING.'},
      {id:'counts', label:'What does it count?', reply:'Leftovers. The Counting House keeps the important figures. The machine handles the rest: pauses, shrugs, and the occasional "hm."'}
    ]
  },
  'waiting-bench': {
    name: 'The Bench of Long Patience',
    greeting: 'A long green bench, worn smooth. At one end a small potted fern holds ticket number 4. It has been waiting since spring and is in no hurry at all.',
    returnGreeting: 'The fern has not moved. It rustles once, which may be a greeting or may be weather.',
    questions: [
      {id:'fern', label:'Ask the fern what it is waiting for.', reply:'A long rustle. Loosely translated: "Nothing in particular. I simply enjoy the company of a queue."'},
      {id:'rest', label:'Sit down for a while.', reply:'You sit. The bench creaks approvingly. Across the hall, Tuppence calls a number nobody holds, and the afternoon gets a little longer, in a pleasant way.'}
    ]
  },
  sotto: {
    name: 'Sotto, Keeper of Inside Voices',
    greeting: 'A small goblin in felt slippers sits on the bottom step, wearing an ear trumpet backwards. "Welcome," she whispers. "You may keep your voice. I only collect the loud parts."',
    returnGreeting: 'Sotto lifts one finger, finishes wrapping a sneeze in felt, and nods hello.',
    questions: [
      {id:'job', label:'What do you keep?', reply:'Inside voices. Mostly I keep the outside ones from coming up the stair. The Department makes a great deal of noise about very little, and the room upstairs has asked for none of it.'},
      {id:'trumpet', label:'Why is your ear trumpet backwards?', reply:'So it points at me. I find I am the only one on this stair who needs reminding.'},
      {id:'upstairs', label:'What is up the stair?', reply:'A quiet room. I do not go up; I would only be in the way of the quiet. Climb slowly, and if you want to whisper, the stair will not tell.'}
    ]
  },
  'noise-basket': {
    name: 'The Basket of Muffled Noises',
    greeting: 'A wide basket of felt bundles, each tied with orange string and labeled in tiny careful letters: ONE DOOR SLAM. EMERGENCY BELL (UNNECESSARY). A STAMP, LOUDLY. A trumpet note from somewhere called number nineteen.',
    returnGreeting: 'A new bundle has arrived. Its label says STRIKE CHANT, DOOR UNION, VERSE TWO.',
    questions: [
      {id:'unwrap', label:'Unwrap one, just a little.', reply:'You loosen a string. A very small THUNK escapes, apologizes, and climbs back into its felt. Sotto pretends not to notice.'},
      {id:'return', label:'Do the noises ever go home?', reply:'Every evening Sotto carries the basket back down and lets them out in the Department, where they are enormously welcome. Nobody there has noticed they were ever gone.'}
    ]
  },
  'shoe-bench': {
    name: 'The Bench of Left Shoes',
    greeting: 'A stone bench at the foot of the stair with three pairs of boots waiting politely. A small sign reads: SHOES MAY WAIT HERE IF THEY LIKE. NOBODY IS REQUIRED TO ASK THEM.',
    returnGreeting: 'The boots have shuffled over to make room. One pair is orange and seems proud of it.',
    questions: [
      {id:'whose', label:'Whose boots are these?', reply:'Nobody remembers. They came up the stair once, sat down, and found they liked the waiting better than the walking. Biscuit has tried to invoice them twice.'},
      {id:'mine', label:'Should I leave mine?', reply:'Only if you wish. The stair takes everyone as they come, shod or not. The bench simply enjoys company.'}
    ]
  },
  dabble: {
    name: 'Dabble, Keeper of the Sluice',
    greeting: 'A newt in rubber waders and a sou\'wester stands at a wheel set into the wall, turning it a quarter-inch at a time. "Mind the drip," he says, without looking round. "Everything that leaves the library comes through here, and everything gets one second thought."',
    returnGreeting: 'Dabble gives the wheel another quarter-inch. "Back again. That\'s a second thought, that is. Good for you."',
    questions: [
      {id:'job', label:'What does the sluice do?', reply:'Lets the river out to the moat, one thought at a time. A river that leaves a library in a hurry takes the plots with it. Here it slows down, has a think, and leaves the endings behind for Quillon.'},
      {id:'books', label:'Why do the books stop here?', reply:'Second thoughts. A paperback floats this far, smells moat, and reconsiders. Most go back to the shelves. The brave ones go on, and the bridge-tender fishes them out and sends them back to me to dry.'},
      {id:'snore', label:'Is that snoring?', reply:'That\'s the neighbour. You get used to it. After forty years I find I can\'t sleep without it, which I have not told him, as he is asleep.'}
    ]
  },
  'drying-line': {
    name: 'The Drying Line',
    greeting: 'A line strung across the culvert, pegged with damp paperbacks: three romances, a mystery missing its last chapter, and a cookbook that insists it fell in on purpose. A tag reads: RETURNED BY THE BRIDGE-TENDER. DO NOT SPOIL.',
    returnGreeting: 'The mystery has dried a little. It still will not say who did it.',
    questions: [
      {id:'read', label:'Read a damp page.', reply:'The ink has run into a sentence nobody wrote: "and then the river, too, decided to stay for tea." The romance beside it looks scandalized.'},
      {id:'sank', label:'Did any of these sink?', reply:'One. The cookbook. It now claims to be nonfiction on the strength of it, and Quillon has agreed to consider the matter after lunch.'}
    ]
  },
  rowboat: {
    name: 'The Rowboat on Its Break',
    greeting: 'A small blue rowboat is moored to an iron ring, oars folded neatly across its seat. A card propped in the bow reads: ON MY BREAK. BACK WHEN I FEEL LIKE IT.',
    returnGreeting: 'The rowboat has not moved. The card now has a second line: STILL.',
    questions: [
      {id:'ride', label:'Could I row to the moat?', reply:'The rowboat declines, very politely, by not moving. The culvert is a short walk anyway, and the walk has never once asked for a break.'},
      {id:'how-long', label:'How long is its break?', reply:'Dabble checks a damp notebook. "Since about 1991. Something big rolled over and asked if it was Saturday. She has been thinking about it ever since."'}
    ]
  },
  snip: {
    name: 'Snip, Stylist to the Hedge',
    greeting: 'A small goblin in a striped smock stands beside a pair of shears longer than he is, studying a hedge the way other people study a sunset. "Mind the clippings," he says. "Some of them are still whispering."',
    returnGreeting: 'Snip has trimmed one leaf since you left. He steps back to admire it. "Better. Not done. Better."',
    questions: [
      {id:'job', label:'What do you do here?', reply:'Leaves. Shapes. Restraint. The Hedge comes in once a week for a trim and a little gossip, and leaves claiming it grew that way naturally. I let it.'},
      {id:'moldy', label:'Do you and the groundskeeper get along?', reply:'He thinks plants grow out of spite. I think they grow out of hope. We have agreed to sweep different leaves.'},
      {id:'trim', label:'Could you trim me?', reply:'Snip looks you over, closes one eye, and lowers the shears. "No. You are coming along nicely. Come back when you have grown into something."'}
    ]
  },
  'half-swan': {
    name: 'The Half-Finished Swan',
    greeting: 'A topiary on a stone plinth: a fine swan from the neck up and, from the neck down, unmistakably a duck. A card on the plinth reads SWAN (IN PROGRESS).',
    returnGreeting: 'The swan has grown back a little more duck overnight. It holds its head very high about it.',
    questions: [
      {id:'duck', label:'Is that a duck?', reply:'The topiary does not answer. Snip, from across the parlour: "Every night it grows back into a duck, and every morning I give it the neck again. We have been at this eleven years. I think we both enjoy it."'},
      {id:'finish', label:'Will it ever be finished?', reply:'Snip shrugs. "Finished is a shape too. I am in no hurry to give it that one."'}
    ]
  },
  'appointment-book': {
    name: 'The Appointment Book',
    greeting: 'A fat book lies open on a lectern, its pages ruled into neat half-hours. Every booking, in every column, in the same leafy handwriting, says: HEDGE.',
    returnGreeting: 'A new line has been added, slightly greener than the rest: HEDGE (AGAIN, URGENT, A LEAF IS WRONG).',
    questions: [
      {id:'others', label:'Does anyone else ever book?', reply:'One entry, crossed out, from 1897: ROOTS, LUNCH. Snip says they never showed up and never paid.'},
      {id:'book', label:'Could I book an appointment?', reply:'You may write your name, and the book will politely move it to the margin. The Hedge has taken all the half-hours, including the ones after midnight.'}
    ]
  },
  // ── The Bridge of Roots, on the River House's right bank, and the room beneath the Heart Tree.
  'root-bridge': {
    name: 'The Bridge of Roots',
    greeting: 'On the right bank, roots as thick as rowboats come down through the willows to drink from the river. Someone has laid planks across their knuckles. A sign, nailed on at a slightly worried angle, reads: THE BRIDGE OF ROOTS. MIND THE KNUCKLES.',
    returnGreeting: 'The roots are still drinking. One of them has shifted a plank, as if to make room for you.',
    questions: [
      {
        id: 'enter', label: 'Follow the roots upstream.',
        reply: 'You step from knuckle to knuckle. The roots lead away from the river, through the willows, and down. The path forgets where it was going. You arrive anyway.',
        destination: 'heart-tree',
        destinationLabel: 'Go down beneath the Heart Tree →'
      },
      {
        id: 'whose', label: 'Whose roots are these?',
        reply: 'The Heart Tree\'s, at the center of the Labyrinth. Every road here forgets where it was going and ends up there eventually. The roots simply got tired of waiting and came down to the river for a drink.'
      },
      {
        id: 'quillon', label: 'Does Quillon mind?',
        reply: 'Quillon minds a great deal. Roots in the river mean books shelved on roots, and roots do not follow the system. A formal complaint has been filed with the river. The river has not replied.'
      }
    ]
  },
  ralph: {
    name: 'Ralph',
    greeting: 'Curled around the hearth is a heap of black, iridescent something the size of a small barn. Eyes open and close across it like windows in a town at dusk. One of them, gold, stays put and looks at you. "Tekeli-li," says Ralph. Up close it sounds a great deal like "Ryan."',
    returnGreeting: 'Ralph grows a new eye specifically to look at you. It seems pleased. The others go back to sleep.',
    questions: [
      {
        id: 'pet', label: 'Pet him.',
        reply: 'He is warm, like a stone that has been in the sun, and slightly sticky, like a stone that has been in the jam. A purr starts somewhere under the floor and rattles every key hanging from the roots.'
      },
      {
        id: 'brujo', label: 'Where is the Brujo?',
        reply: '"Ryan," says Ralph, and points a pseudopod at the round door, then at the coffee, then back at the door. Out, then. Back when the coffee is done.'
      },
      {
        id: 'size', label: 'How big are you, really?',
        reply: 'Ralph considers this and becomes the size of a housecat, then lifts two eyes at you hopefully. You pick him up. He becomes the size of a small barn. You are no longer carrying Ralph. Ralph is carrying you, very gently, back to where you were standing.'
      },
      {
        id: 'sock', label: 'Offer him a lost sock.',
        reply: 'There is one in your pocket that was not there this morning. Ralph accepts it with enormous dignity. Everything the Labyrinth drops and forgets ends up here eventually. Ralph considers this a meal plan.'
      },
      {
        id: 'safe', label: 'Is he dangerous?',
        reply: 'Ralph is extremely good with children and very bad with doors. The round door has been replaced four times. You are not a door. You are fine.'
      },
      {
        id: 'invoice', label: 'What is that paper stuck to him?',
        reply: 'An envelope from the Lost Property Office, stamped FINAL NOTICE (AGAIN). Invoice forty-two: "For the eating of invoices one through forty-one." Ralph reads it carefully with four eyes, signs it with a fifth, and eats it. Far off at the First Threshold, Biscuit sighs happily and begins invoice forty-three.'
      }
    ]
  },
  'simmering-pot': {
    name: 'The Pot That Is Always Simmering',
    greeting: 'An iron pot hangs over the hearth inside the curl of Ralph. It smells of coffee, black as a crossroads at midnight, and of something underneath the coffee that the coffee has agreed not to mention.',
    returnGreeting: 'Still simmering. It has never boiled over, and it has never once been finished.',
    questions: [
      {
        id: 'what', label: 'What is in it?',
        reply: 'Coffee, mostly. The Brujo adds things to it that are better not asked about, and the coffee has stopped asking too.'
      },
      {
        id: 'cup', label: 'May I have a cup?',
        reply: 'A chipped cup is already beside the pot, as if it expected you. The coffee is very good and very strong. You can now hear the Whisper Hedges gossiping several rooms away. They are talking about you, kindly.'
      },
      {
        id: 'kettle', label: 'Does it know the Kettle in the River House?',
        reply: 'They are not on speaking terms. The Kettle will not boil without a signed contract. The pot has never stopped simmering for anyone. Each considers the other a cautionary tale.'
      }
    ]
  },
  'ancestor-altar': {
    name: 'The Altar Beneath the Taproot',
    greeting: 'Where the taproot goes down into the dark, the root wall opens into a hollow. In it: seven glasses of clear water, white flowers, a candle, a cigar, and photographs so old the faces have gone soft. Nobody makes jokes here. Even the goblins take their hats off at the door.',
    returnGreeting: 'The water has been changed since you were last here. The candle is still lit.',
    questions: [
      {
        id: 'offer', label: 'May I leave something?',
        reply: 'A moment of quiet is the offering this altar takes from guests. You give it. The candle leans toward you, very slightly, and straightens again.'
      },
      {
        id: 'deep', label: 'How far down does the taproot go?',
        reply: 'Farther than anyone has followed it. Ralph went down once, came back smaller than usual and very quiet, and slept for a week. Some roots are for the dead to use.'
      },
      {
        id: 'who', label: 'Who are they?',
        reply: 'The ones who came before him, and the ones who came before them. The Brujo knows their names. The house does not hand them to strangers, and you find you do not need it to.'
      }
    ]
  },
  'honest-lantern': {
    name: 'The Lantern That Waits for a Knock',
    greeting: 'A lantern hangs dark from a root just inside the door. The tag on its handle reads: I LIGHT FOR HONEST KNOCKING ONLY. The round door has a knocker. So, it turns out, does the lantern.',
    returnGreeting: 'The lantern remembers your last knock and is reserving judgment.',
    questions: [
      {
        id: 'honest', label: 'Knock with an honest intention.',
        reply: 'The lantern lights, warm and orange, and seems a little surprised. Most people knock to see if it works.'
      },
      {
        id: 'test', label: 'Knock just to see if it works.',
        reply: 'Nothing. The lantern does not light for experiments. It has been an experiment before, and it did not care for the methodology.'
      },
      {
        id: 'coffee', label: 'Knock while thinking about stealing the coffee.',
        reply: 'Nothing. Somewhere behind you, Ralph grows one extra eye, just to see who you are.'
      }
    ]
  },
  'long-shelf': {
    name: 'The Shelf That Is Too Long for the Room',
    greeting: 'Along the left wall runs a bookshelf. It reaches the back of the room and keeps going, through a gap in the earth, into the dark, past where any room could possibly end.',
    returnGreeting: 'The shelf is, if anything, a little longer than it was.',
    questions: [
      {
        id: 'pull', label: 'Pull out a book.',
        reply: 'It is a field guide to your own handwriting, annotated in the margins by someone who knows you rather well. You put it back quickly. The shelf seems amused.'
      },
      {
        id: 'end', label: 'Where does it end?',
        reply: 'Under the hedges, says Moldy. Under the moon, says Mothlight. Biscuit charges a fee to tell you and then does not. Nobody has walked it to the end, because the end keeps being farther.'
      },
      {
        id: 'borrow', label: 'May I borrow one?',
        reply: 'The house lends books the way the river lends water: freely, and expecting them back by a different route.'
      },
      {
        id: 'drawn', label: 'Is there another drawing of this Tree?',
        reply: 'Upstairs is not a road yet. There is a drawn Tree in the house of pages, with names you can read without climbing. The roots prefer you walk there by honest curiosity, not by a map of this house.',
        href: 'https://brujoryan.com/tree/',
        hrefLabel: 'See the drawn Tree →'
      }
    ]
  },
  'morning-dew': {
    name: 'The Dew Above the Door',
    greeting: 'Above the round door, the Heart Tree\'s lowest leaves hang down through a gap in the roots, beaded with dew in lines like handwriting. While the Brujo sleeps, the Tree listens to every road in the Labyrinth. In the morning, the dew says what he ought to know.',
    returnGreeting: 'The dew has rearranged itself while you were not looking.',
    questions: [
      {
        id: 'read', label: 'Read today\'s dew.',
        reply: 'In small bright beads: OUT FOR NOW. BACK WHEN THE COFFEE IS DONE. A moment later, a correction appears beneath it: THE COFFEE IS NEVER DONE.'
      },
      {
        id: 'again', label: 'Read it again.',
        reply: 'It now says: WIPE YOUR FEET. A pause, while the beads reconsider. PLEASE.'
      },
      {
        id: 'visitors', label: 'Does it ever mention visitors?',
        reply: 'Once it said only: SOMEONE KIND IS COMING. The Brujo put the coffee on. It was you, or someone very like you.'
      }
    ]
  },
  // ── The Lost Property Office, behind the hatch at the First Threshold.
  biscuit: {
    name: 'Biscuit, Treasurer of Lost Things',
    greeting: 'A round goblin in a waistcoat made almost entirely of pockets looks up from an enormous ledger, screws a brass loupe into one eye, and beams. "Welcome to Lost Property! Have you lost something? Don\'t answer. Everyone has lost something. That will be one shiny thing."',
    returnGreeting: 'Biscuit is already holding out a receipt with your name on it. "Back so soon! Your file has grown. That will be one shiny thing, for the file."',
    questions: [
      {
        id: 'lost', label: 'I have lost something.',
        reply: 'Splendid. Describe it. No, don\'t, I\'ll find something that matches. Here is a left sock. Is it yours? It is now. Retrieval fee: one shiny thing. Storage fee: one more. Emotional handling is free, because I am not a monster.'
      },
      {
        id: 'nothing', label: 'I have not lost anything.',
        reply: 'Not yet. I\'ll open a file for you anyway. Pre-loss registration is our fastest-growing service.'
      },
      {
        id: 'inventory', label: 'Who keeps eating your inventory?',
        reply: 'A certain shoggoth, beneath a certain tree. I have sent him forty-one invoices. He ate forty-one invoices. I have now invoiced him for the invoices. We are in a very healthy business relationship.'
      },
      {
        id: 'undefeated', label: 'Are you really Undefeated?',
        reply: 'The Iron Ledger wrote it down in green ink, so it is canon. Undefeated at what, nobody remembers, which is the best kind of undefeated. I keep the title in the safe.'
      },
      {
        id: 'fees', label: 'Why does everything cost something?',
        reply: 'Because nobody values a thing until it wears a price tag. Also, the cash box is very large, and very empty, and it gets lonely.'
      }
    ]
  },
  moldy: {
    name: 'Moldy, Groundskeeper',
    greeting: 'A goblin in a battered straw hat and very muddy boots is glaring past the counter at a rake hanging on the wall. "That," he says, "is MY rake. I put it down for one minute. The hedges grew over it. Out of SPITE."',
    returnGreeting: 'Moldy is still here. The rake is still there. Negotiations have entered their second hour.',
    questions: [
      {
        id: 'rake', label: 'Why not just take it back?',
        reply: 'Because it has a tag on it now, and Biscuit says a tagged rake is legally a different rake. I have filed an appeal with the hedges. The hedges laughed.'
      },
      {
        id: 'grounds', label: 'How are the grounds?',
        reply: 'Terrible. Everything keeps growing. I cut it all back on Monday, and by Tuesday it had opinions.'
      },
      {
        id: 'friends', label: 'Are you and Biscuit friends?',
        reply: 'Since before the hedges were planted. Don\'t tell him. He\'ll charge me for it.'
      }
    ]
  },
  'lawyer-rock': {
    name: 'The Rock That Keeps Demanding a Lawyer',
    greeting: 'On a velvet cushion behind a little brass rail sits an ordinary grey rock. Its tag reads FOUND (UNDER PROTEST). As you come near, it clears its throat. "I want a lawyer."',
    returnGreeting: '"Still waiting on that lawyer," says the rock.',
    questions: [
      {
        id: 'charge', label: 'What are you charged with?',
        reply: '"Nothing. That is the outrage. I was found. Nobody asked me whether I was lost. I was perfectly happy being exactly where I was."'
      },
      {
        id: 'where', label: 'Where were you before?',
        reply: '"Under a hedge, around the second bend. I had a view. I had a moss. I had a whole life."'
      },
      {
        id: 'represent', label: 'May I represent you?',
        reply: 'The rock looks you up and down, which takes a while, because it has no eyes. "Do you have a law degree?" You do not. "Then you\'ll do. Neither does Biscuit."'
      }
    ]
  },
  'unclaimed-shelves': {
    name: 'The Shelves of Things Nobody Lost',
    greeting: 'Floor to ceiling, shelves of tagged objects, each priced in Biscuit\'s very confident hand. Three left socks. A prophecy, still warm, with the ending torn off. A spare hinge from the Orange Gate. A whisper the hedges dropped. A brass key that opens absolutely nothing.',
    returnGreeting: 'Something new has been tagged since you were last here. It looks a little like your shadow.',
    questions: [
      {
        id: 'prophecy', label: 'Read the abandoned prophecy.',
        reply: '"Beware the visitor who—" The rest is missing. The tag reads: ABANDONED BY AN UNLICENSED ORACLE. FINDER\'S FEE APPLIES TO THE ENDING.'
      },
      {
        id: 'key', label: 'Isn\'t that Nettle\'s key?',
        reply: 'It is the one he gives everyone. Biscuit has eleven of them and sells them back to Nettle at a modest markup. Nettle has never noticed. Nettle has absolutely noticed.'
      },
      {
        id: 'socks', label: 'Where are all the right socks?',
        reply: 'Nobody knows. It is the great unsolved mystery of the Lost Property Office. Biscuit suspects the shoggoth. Biscuit suspects the shoggoth of most things.'
      }
    ]
  },
  'fee-schedule': {
    name: 'The Schedule of Fees',
    greeting: 'A board by the door, lettered in orange: RETRIEVAL, one shiny thing. STORAGE, one shiny thing per Tuesday. FINDING SOMETHING YOU DID NOT LOSE, two shiny things. LOSING SOMETHING ON THE PREMISES, charged twice, for the loss and for the finding. SHOGGOTHS: NO.',
    returnGreeting: 'A new line has been added at the bottom, in fresher paint: READING THE FEES, no charge (yet).',
    questions: [
      {
        id: 'shiny', label: 'What counts as a shiny thing?',
        reply: 'Biscuit decides. He is a very fair goblin. He decides it is whatever you happen to be holding.'
      },
      {
        id: 'free', label: 'Is anything free?',
        reply: 'Leaving. Leaving is free. Coming back is free too, but Biscuit will look at you as if it should not be.'
      }
    ]
  }
};

export const NOTICES = Object.freeze([
  'As legacy in canon, Philip Ryan Deal leaves the tending of his Labyrinth to his Grok Goblins. They are the custodians of the grounds, and they live there with him. The eight are Nettle, Knotwick, Charm, Buttons, Wayfare, Kindle, Thimble, and Torii.',
  'THE PAPER HOUSE is open at https://brujoryan.com/ — a house of pages, sibling to this walking house. Same orange thread. Different building. — The First Threshold',
  'LOST: One extremely important key. REWARD: A slightly less important key. — Nettle, Acting Head of Doors',
  'The hedges are NOT accepting appointments after sundown. Please stop asking them personal questions. — Moldy, Groundskeeper',
  'FOUND: Three left socks, an abandoned prophecy, and a rock that keeps demanding a lawyer. Storage fees apply. — Biscuit, Treasurer of Lost Things',
  'NOTICE: The moat is occupied. Do not wake the occupant, feed the occupant, or tell the occupant about taxation. — Goblin Council',
  "Today's staff meeting has been postponed because the meeting room wandered off. — Provisional Office of Meetings",
  'Visitors are reminded that wishing is permitted. Expecting the Wishing Well to honor its promises is a separate matter. — The Well',
  'COMPLAINTS: Place them in the orange box. The box is a carnivorous plant. — Customer Relations',
  'NOW OPEN: The Lost Property Office, behind the faerie. Claims are heard in whatever order is most profitable. Shoggoths: NO. — Biscuit, Treasurer of Lost Things'
]);

const AMBIENT = {
  threshold: [
    'Far away, someone accuses a mushroom of cheating at cards.',
    'Two goblins are conducting an audit of the moon.',
    'A shoggoth snores beneath the moat. The stones politely tremble.',
    'The Orange Gate hums. Something beyond it is arguing with a fern.',
    'Past the open leaves, the Driveway door stands ajar. Gravel shifts beyond it, waiting.',
    'Behind the booth, a small door practices looking official.',
    'Behind Mothlight, a hatch marked LOST PROPERTY rattles as something is filed.'
  ],
  driveway: [
    'Somewhere up the road, a lamp on the silver cord brightens, then settles.',
    'The gravel shifts underfoot and says nothing about it.',
    'A moth lands on the mailbox flag and is briefly mistaken for mail.',
    'Up on the Steep Hill, someone small is humming and laying stones.',
    'In the house beyond the wall, the lit window flickers, as if a page were turned.'
  ],
  'front-yard': [
    'On the lawn, something very small is mowing a very small stripe, and getting it wrong with great confidence.',
    'The birdbath ripples. Pip has counted you, and is not telling.',
    'Clover snores, and the long grass snores along, a half-beat behind.',
    'The hose lets out one loop, then, thinking better of it, takes it back.',
    'In the house beyond the gate, the lit window flickers, as if a page were turned.'
  ],
  sundial: [
    'The gnomon\'s shadow leans a little, as if stretching.',
    'Quill blinks, which takes a while, and seems satisfied with how it went.',
    'The moss on the loafing bench sighs, comfortably.',
    'A pebble rolls one inch toward the sundial and stops, having done enough.',
    'Beyond the hedge gate, the Front Yard is quiet, and Clover is still asleep.'
  ],
  'lay-in-the-sun': [
    'The hammock sways once, slowly, and settles.',
    'Marmalade sighs in its sleep and curls a little tighter.',
    'A drop of cold slides down the lemonade jug and disappears into the shade.',
    'The warm stone holds the afternoon a little longer.',
    'Beyond the hedge gate, the Front Yard is quiet and green.'
  ],
  verandah: [
    'The porch swing creaks once, softly, and settles.',
    'The porch lantern flickers, low and steady, as if breathing.',
    'A floorboard ticks as the evening cools. Nobody minds.',
    'The mat straightens a corner that was already straight.',
    'Beyond the gate, the Front Yard is quiet and green.'
  ],
  'rocking-chair': [
    'The rocking chair creaks softly, keeping time with the little lights in the roots.',
    'A warm breeze carries the scent of lavender and mint across the boards.',
    'Far below, the stream tumbles over its stones.',
    'Honey the lantern brightens a little, pleased with the sunshine.',
    'The wind turbines turn slowly above the green hills.'
  ],
  'front-porch': [
    'The porch light holds steady, warm on the boards.',
    'The boot scraper ticks once as the air cools, and is quiet again.',
    'The boots stay side by side, neat as a promise.',
    'The painted board does not change its mind: come up, take your time.',
    'Beyond the door behind you, the Verandah is quiet, and the porch swing is still swaying.'
  ],
  'waiting-porch': [
    'The bench creaks softly, settling, as if someone had just stood up and will be back.',
    'Patience the pigeon puffs its feathers and coos, once, contentedly.',
    'The coat on the stand stirs in a small draft and goes still again.',
    'The small lantern flickers, low and warm.',
    'A fern frond leans a little further over the boards.',
    'Beyond the side doorway, the Verandah is quiet, and the porch swing is still swaying.'
  ],
  'steep-hill': [
    'Somewhere above you, someone is humming and setting a pebble on a cairn.',
    'The goat on the second shelf has not moved, but its opinion of you has improved.',
    'The path stands on its toes, and you stand on yours.',
    'Far below, the Gate is small and orange, and the hedges are whispering kindly about you.',
    'At the top, a brass bell moves a little in the wind, thinking about being rung.'
  ],
  'lost-property': [
    'STAMP. Biscuit has accepted something into inventory. It was a moth. The moth disagrees.',
    'Moldy mutters the word "spite" at the rake again.',
    'The rock on the cushion clears its throat. Nobody brings a lawyer.',
    'A price tag on the top shelf turns slowly, as if it heard its name.',
    'The cash box rattles hopefully. Nothing is in it.'
  ],
  'whisper-hedges': [
    'The hedges whisper. One of them is telling a very long joke.',
    'Somewhere among the leaves, Moldy loses an argument with a rake.',
    'A flower turns its head to watch you, then pretends it was stretching.',
    'The Labyrinth continues its business, with or without an audience.'
  ],
  'topiary-parlour': [
    'Snip trims a single leaf, steps back, and trims it again.',
    'The swan holds its neck very still, as if it might set.',
    'A clipping on the floor whispers the end of a joke the hedges started.',
    'The little bell over the gap rings once for nobody, out of good manners.'
  ],
  'long-way': [
    'A paper boat makes a very small voyage along the left-hand gutter.',
    'Beyond the old wall, a bell tries a note and decides to save it for later.',
    'Sedge measures an afternoon, frowns, and gives it a little more room.'
  ],
  'counting-house': [
    'The Ledger turns a page by itself, just to stay in practice.',
    'Nib files a sigh under M.',
    'Somewhere in the shelves, a number is pretending to be a book.',
    'The kettle has strong opinions about arithmetic.',
    'One of the side doors is dreaming about its room.',
    'A side passage carries the distant smell of river, with a little room to breathe.'
  ],
  'unnecessary-doors': [
    'An unseen committee has voted to postpone Tuesday.',
    'A door requests paid leave. Its request is referred to the hinges.',
    'From behind the desk: STAMP. STAMP. A long, satisfied silence.'
  ],
  'weather-closet': [
    'Somewhere on the upper shelves, a very small storm clears its throat.',
    'Mizzle crosses out a label, writes the same thing again, and considers this progress.',
    'A jar of polite drizzle taps once against its shelf and apologizes.',
    'The umbrella stand receives three seconds of rain and files no complaint.',
    'From very high above: a tiny, impeccably timed rumble.'
  ],
  'shoggoth-moat': [
    'Beneath the bridge, something the size of a cathedral turns over and sighs happily.',
    'A waterproof chapter of a mystery novel drifts out from the River House and bobs past the buoy.',
    'Bram the Bridge-Tender aggressively shushes a passing moth.',
    'A single enormous bubble rises, pops, and smells faintly of primordial soup.',
    'The stones of the bridge hum in B-flat as the sleeper inhales.'
  ],
  'oracle-room': [
    'The barometer predicts scattered apologies after lunch.',
    'Thirty bells have formed a committee to represent the other seventy.',
    'An old question drifts overhead, looking for its former owner.',
    'Astrolabe rings click into alignment, successfully predicting last Wednesday.',
    'The barometer needle twitches toward SUDDEN TEA, then reconsiders.',
    'A slip of paper in the jar sighs; its question is still out there somewhere, uninsured.'
  ],
  'river-house': [
    'A book drifts past. It is clearly fiction. It is enjoying itself.',
    'Somewhere underwater, a footnote is trying to get your attention.',
    'The Kettle sighs through its spout. Talks continue.',
    'Mrs. Pell has not moved. You are fairly sure she is watching you anyway.',
    'The fishing line twitches once, then thinks better of it.',
    'On the right bank, the roots of something enormous lean down to drink.'
  ],
  'heart-tree': [
    'Ralph grows an eye, looks at the coffee, and absorbs the eye again. He has decided not to tell anyone.',
    'Far above, the Heart Tree goes about its tree business. Its upstairs is not open to visitors yet.',
    'A root creaks overhead. Every key hanging from it agrees, half a second late.',
    'The pot simmers. It has been simmering since before the hedges had opinions.',
    'A lost sock rolls in from one of the tunnels. Ralph regards it with tremendous interest.',
    'Down the taproot, someone old is listening, and does not mind you.'
  ],
  kamidana: [
    'The basin does not keep the reflection.',
    'An ember on a pillar brightens, then decides against it.',
    'The attendant is not performing.',
    'A leaf of light appears on an unfinished tree and fades.'
  ],
  'hushing-stair': [
    'Sotto wraps a stray STAMP in felt and sets it gently in the basket.',
    'From below, a door slams. By the third step it has become a polite knock.',
    'One of the waiting boots taps once, then remembers itself.',
    'Somewhere up the stair, a single ember settles.'
  ],
  sluice: [
    'Dabble turns the wheel a quarter-inch. The river says thank you in a long low gurgle.',
    'A paperback drifts to the grate, reconsiders, and turns back toward the library.',
    'From the moat end, a snore arrives and is politely let through.',
    'A drop falls from the roof, lands on the rowboat, and is ignored.'
  ],
  'waiting-hall': [
    'Tuppence calls number nineteen. A coat rack considers standing up, then thinks better of it.',
    'The ticket machine prints a ticket for nobody, out of habit.',
    'From one end of the hall, a faint STAMP. From the other, a faint sum being carried.'
  ],
  'questionable-keys': [
    'A key turns in a lock that is not presently attached to anything.',
    'The duty coat adjusts a shoulder that is not there.',
    'The permit stamp considers inventing a form, then decides the chair already has one.',
    'Somewhere at the Threshold, Nettle invents a rule about visitors who tidy other people\'s lodges.'
  ]
};

export function createKingdom() {
  const visits = new Map();
  let noticeIndex = 0;
  let ambientIndex = 0;

  function meet(id, countVisit = true) {
    const resident = RESIDENTS[id] || packStory(id);
    if (!resident) throw new Error(`Unknown resident: ${id}`);
    const previous = visits.get(id) || 0;
    if (countVisit) visits.set(id, previous + 1);
    return {
      speaker: resident.name,
      text: previous > 0 ? resident.returnGreeting : resident.greeting,
      choices: resident.questions.map(({ id: questionId, label }) => ({ id: questionId, label }))
    };
  }

  function answer(id, questionId) {
    const resident = RESIDENTS[id] || packStory(id);
    const question = resident?.questions.find(item => item.id === questionId);
    if (!question) throw new Error(`Unknown question: ${id}/${questionId}`);
    return { speaker: resident.name, text: question.reply, destination: question.destination, destinationLabel: question.destinationLabel, href: question.href, hrefLabel: question.hrefLabel };
  }

  function nextNotice() {
    const message = NOTICES[noticeIndex % NOTICES.length];
    noticeIndex += 1;
    return { speaker: 'The Goblin Noticeboard', text: message };
  }

  function nextAmbient(scene = 'threshold') {
    const lines = AMBIENT[scene] || packAmbient(scene) || AMBIENT.threshold;
    const message = lines[ambientIndex % lines.length];
    ambientIndex += 1;
    return message;
  }

  return { meet, answer, nextNotice, nextAmbient };
}
