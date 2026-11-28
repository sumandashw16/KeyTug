import fs from 'fs';
import path from 'path';

// ASCII only, so every character is typeable on a normal keyboard.
const SENTENCES = [
  // Original set
  'The quick brown fox jumps over the lazy dog while the world continues to move forward.',
  'Technology changes the way people communicate, but a good conversation still starts with listening.',
  'A steady rhythm beats a frantic sprint when the finish line is a long way off.',
  'Every morning the baker opens the shop before sunrise and the whole street smells like warm bread.',
  'Rivers carve valleys slowly, patiently, and without any hurry at all.',
  'If you want to get faster, first learn to be accurate, then let the speed arrive on its own.',
  'The old lighthouse stood at the edge of the cliff, guiding ships through the fog for a hundred years.',
  'Clouds drifted across the mountain while the hikers shared tea and quiet stories at the summit.',
  'A good rope is made of many small fibers, each one weak alone and strong together.',
  'She packed a notebook, two pencils, and a map that had been folded and unfolded a thousand times.',
  'Keep your eyes on the next word, not the last one, and your fingers will find their way.',
  'The city never really sleeps; it only lowers its voice for a few hours before dawn.',
  'Strong winds bend the tallest trees, but the ones with deep roots always stand back up.',
  'Patience is a skill, and like any skill it grows with practice, repetition, and a little stubbornness.',
  'In the garden, the tomatoes ripened one by one, turning from green to gold to deep red.',
  'The train rattled through the valley, past farms and rivers, toward a town nobody had visited in years.',
  'When the music stopped, the room held its breath for one long, perfect second.',
  'A small mistake corrected quickly costs far less than a big mistake ignored for too long.',
  'The scientist adjusted the lens, held her breath, and watched the tiny world come into focus.',
  'Winter arrived overnight, painting every window with frost and every rooftop with silver light.',
  'They argued about the best route, then took the long way home and enjoyed the scenery anyway.',
  'Good habits are built from boring days, repeated until they stop feeling like effort.',
  'The market was loud with voices, bright with fruit, and thick with the smell of fresh spices.',
  'Somewhere beyond the hills, a storm was gathering its strength and waiting for the right moment.',
  'He tightened his grip, leaned back, and pulled with everything he had left in his arms.',
  'Numbers, letters, commas, and quiet pauses all fit together to make a sentence worth reading.',
  'The library was silent except for the soft turning of pages and the hum of an old radiator.',
  'Courage is not the absence of fear; it is moving forward while your hands are still shaking.',
  'On the far shore, small lights flickered on, one after another, as evening settled over the bay.',
  'Focus on the rhythm of your breathing and the rhythm of your typing will follow.',

  // Added: work, craft, and technology
  'Clean code is easier to read at midnight than clever code written in a rush at noon.',
  'The mechanic listened to the engine for five seconds and knew exactly which bolt was loose.',
  'Every great tool starts out as a rough prototype held together by tape and optimism.',
  'A single missing semicolon can turn a peaceful afternoon into a long and stubborn puzzle.',
  'The carpenter measured the board twice, paused to think, and still checked the mark a third time.',
  'Software rarely breaks when you are watching it; it waits until the moment you walk away.',
  'Good design disappears into the background so the person using it can focus on their work.',
  'The server hummed in the corner of the room, blinking its green lights in a steady, quiet pattern.',
  'You learn more from fixing one broken machine than from reading ten manuals about how it should work.',
  'A clear plan written on a single page beats a hundred slides that nobody remembers tomorrow.',
  'The clockmaker worked with tiny brass gears, steady hands, and a lamp pulled close to the bench.',
  'Sometimes the fastest way to solve a hard problem is to step outside and walk around the block.',
  'Keyboards clattered across the office as the deadline crept closer by the minute.',
  'The engineer sketched three different bridges on a napkin before picking the simplest one.',
  'A sharp knife is safer than a dull one because it goes where you guide it without slipping.',

  // Added: nature, weather, and travel
  'Rain tapped gently against the tin roof while the kettle began to whistle in the kitchen.',
  'The desert looked completely empty until the sun dropped low and the shadows revealed every trail.',
  'Wildflowers pushed through the cracks in the old stone wall as if nobody had told them not to.',
  'At low tide, the harbor floor was covered in smooth pebbles, tangled ropes, and tiny crabs.',
  'A cool breeze rolled down from the pine forest, carrying the scent of damp earth and cedar.',
  'The ferry left the dock right on schedule, leaving a wide ribbon of white foam behind it.',
  'Fog settled into the valley so thickly that even the treetops vanished from sight.',
  'By the time they reached the coast, the sky had cleared into a deep and spotless blue.',
  'Footprints in wet sand only last until the next wave decides to rewrite the beach.',
  'The night sky far from the city holds more stars than anyone expects to see at once.',
  'Autumn leaves gathered in the corners of the courtyard, spinning whenever the wind changed direction.',
  'The dirt road wound past orchards, wooden fences, and a bridge that creaked under every tire.',
  'Lightning flashed behind the ridge, followed four slow seconds later by a low roll of thunder.',
  'Snowflakes landed on the sleeve of his coat and melted before he could count their sides.',
  'The river ran high and muddy after three days of steady rain in the upper hills.',

  // Added: everyday life, food, and places
  'The cafe on the corner had chipped mugs, crooked tables, and the best roasted coffee in town.',
  'She stirred the soup, added a pinch of salt, and decided it needed five more minutes on the stove.',
  'A stack of unread books sat beside the chair, growing taller every time he visited the bookshop.',
  'The station platform emptied within a minute after the evening express pulled away into the dark.',
  'Fresh ginger, crushed garlic, and toasted cumin filled the kitchen with a sharp, welcoming warmth.',
  'The old bookstore smelled of cedar shelves, aged paper, and rain left behind on wet umbrellas.',
  'Neighbors leaned over the balcony railings to trade news while the streetlamps flickered to life.',
  'He kept a jar of spare keys on the shelf, though nobody remembered which doors half of them opened.',
  'The bicycle chain clicked softly as she coasted down the long hill toward the riverfront.',
  'A dog slept peacefully in the only patch of sunlight left on the living room floor.',
  'The street vendor flipped flatbreads onto a hot iron pan with effortless, practiced speed.',
  'Every Sunday afternoon, the park filled with kites, chess boards, and the sound of distant laughter.',
  'The elevator paused on the fourth floor, opened its doors to an empty hallway, and closed again.',
  'She folded the newspaper neatly, placed her glasses on top, and finished the last sip of tea.',
  'The hardware store carried everything from brass hinges to garden hoses in narrow, crowded aisles.',

  // Added: reflection, learning, and focus
  'Progress is rarely a straight line; most days it looks like two steps forward and a sideways hop.',
  'Asking a simple question early saves everyone from building the wrong thing for three weeks.',
  'Memory is a tricky storyteller that keeps the best parts and quietly edits out the dull ones.',
  'The hardest part of any big project is sitting down and writing the very first line.',
  'People remember how clearly you explained an idea long after they forget how many words you used.',
  'Curiosity opens more doors than certainty ever will, especially when the map runs out.',
  'Small details matter most when everything else around them is already working well.',
  'Rest is not the opposite of hard work; it is the part that lets you show up strong tomorrow.',
  'A calm mind spots the shortcut that a hurried mind runs straight past without noticing.',
  'You do not need to see the entire staircase just to take the first steady step upward.',
  'Practice turns awkward movements into muscle memory until your hands know the path by heart.',
  'Listening carefully is one of the rarest and most useful habits a person can build.',
  'Every expert was once a beginner who refused to quit on the day nothing seemed to click.',
  'The best advice is usually simple to understand and surprisingly difficult to follow every day.',
  'When the noise fades away, it becomes much easier to hear what actually deserves your attention.',

  // Added: short stories and vivid scenes
  'The conductor checked his pocket watch, blew the brass whistle, and waved the green flag.',
  'An owl glided silently across the meadow, its wings barely disturbing the still night air.',
  'The museum guard knew every painting by heart and had a favorite bench in the quietest gallery.',
  'A stray cat claimed the warmest spot beside the bakery vent and refused to move for anyone.',
  'The drummer tapped out a quick count, and the whole band dropped into the groove at once.',
  'Postcards from a dozen different cities were pinned in a crooked row above the writing desk.',
  'The sailboat tilted into the wind, its canvas snapping tight as the bow cut through the swell.',
  'At the top of the tower, the bell rang out twelve slow notes that echoed across the rooftops.',
  'The tailor chalked a neat line along the sleeve before picking up the heavy steel shears.',
  'A paper lantern drifted upward into the evening air until it looked just like another star.',
  'The chess player rested his chin on his hand, studying a move that would not pay off for six turns.',
  'Down in the cellar, rows of glass jars caught the dim light from the narrow street-level window.',
  'The postman knew every dog on the route by name and carried biscuits in his left coat pocket.',
  'A wooden sign swung gently from rusty chains, pointing travelers toward a town ten miles away.',
  'The astronomer adjusted the tripod, waited for the clouds to part, and smiled at the clear horizon.',
];

// ---------- sentence generator (millions of unique combinations) ----------
// Keep subjects lowercase-safe (no standalone proper nouns) since makeSentence() lowercases them in variant 3.
const SUBJECTS = [
  'The old fisherman', 'A curious child', 'Our neighbor', 'The quiet librarian', 'A tired traveler',
  'The young chef', 'My grandmother', 'The village doctor', 'A stubborn mule', 'The night watchman',
  'Two clever sparrows', 'The new teacher', 'An honest merchant', 'The lonely lighthouse keeper',
  'A group of hikers', 'The famous painter', 'Our captain', 'A sleepy cat', 'The tall stranger', 'The mayor',
  'The tired postman', 'A clever mechanic', 'The street musician', 'My older brother', 'The station master',
  'A stray dog', 'The clockmaker', 'Two impatient cyclists', 'The local florist', 'A retired sailor',
  'The night baker', 'An eager apprentice', 'The museum guard', 'A traveling photographer', 'The park ranger',
  'My next-door neighbor', 'The quiet tailor', 'A small flock of pigeons', 'The train conductor', 'A patient gardener',
  'The bookstore owner', 'A young astronomer', 'The ferry pilot', 'Two chatty tourists', 'The seasoned carpenter',
  'A nervous violinist', 'The market vendor', 'An experienced mountaineer', 'The bridge keeper', 'A cheerful barista',
];

const ACTIONS = [
  'carried a heavy basket of apples', 'forgot the name of the street', 'repaired the broken clock',
  'followed the winding river', 'wrote a long letter to an old friend', 'climbed the steep stone stairs',
  'baked a loaf of dark bread', 'counted the stars from the roof', 'argued about the price of fish',
  'collected smooth stones from the beach', 'opened the window to let in the breeze',
  'painted the fence a bright shade of blue', 'practiced the same song all afternoon',
  'searched every shelf for a missing book', 'watched the storm roll over the hills',
  'planted seeds along the garden wall', 'sharpened every pencil on the desk', 'told a story nobody believed',
  'crossed the bridge before the rain began', 'waited patiently for the last bus',
  'Brewed a fresh pot of spiced tea'.toLowerCase(), 'folded a paper boat from an old receipt',
  'checked the weather on a cracked phone', 'swept dry leaves off the front steps',
  'fixed a flat tire with a borrowed pump', 'sketched the skyline in a pocket notebook',
  'tuned an old guitar by the doorway', 'traded two jars of honey for fresh lemons',
  'wrapped a warm scarf around the railing', 'read the same chapter three times in a row',
  'stacked wooden crates beside the counter', 'lit a small lantern against the gathering mist',
  'measured the doorway with a frayed tape', 'whistled a tune from forty years ago',
  'sorted a box of rusted keys by size', 'poured cold water into the clay pitcher',
  'fed breadcrumbs to the birds on the ledge', 'mapped out a shortcut on the back of a flyer',
  'polished the brass handle until it shone', 'packed a thermos and two cheese sandwiches',
  'listened carefully to the distant rumble of thunder', 'balanced a tray of teacups with one hand',
  'tied a sturdy knot around the wooden post', 'left a handwritten note under the flowerpot',
  'replaced the burnt-out bulb in the hallway', 'hung wet coats along the iron fence',
  'checked the timetable twice to be certain', 'hummed quietly while folding the laundry',
];

const PLACES = [
  'near the old harbor', 'behind the town hall', 'beside a quiet pond', 'on the edge of the forest',
  'inside the crowded station', 'under a pale winter sky', 'across the empty square',
  'at the top of the hill', 'along the dusty road', 'in the middle of the night',
  'before the market opened', 'while the village slept', 'as the sun went down',
  'after a long day of work', 'during the first snow of the year', 'just as the bells began to ring',
  'under the rusted footbridge', 'outside the corner bakery', 'along the narrow stone alley',
  'beside the flickering streetlamp', 'near the edge of the pier', 'inside the quiet greenhouse',
  'underneath the tall banyan tree', 'across the wooden boardwalk', 'at the end of the platform',
  'behind the red brick warehouse', 'above the noisy intersection', 'near the dry riverbed',
  'before the morning rush began', 'just after the rain cleared', 'while the kettle was still boiling',
  'as the evening fog rolled in', 'during a sudden summer downpour', 'right before the gates locked',
  'under a canopy of tangled vines', 'along the winding coastal path', 'inside the sunlit courtyard',
  'near the broken stone fountain', 'at the foot of the steep ridge', 'beside the parked delivery van',
];

const ENDINGS = [
  'and nobody asked why', 'and the whole town noticed', 'without saying a single word',
  'with more care than usual', 'just like every other day', 'though the weather said otherwise',
  'and then went home smiling', 'while the lamps flickered on', 'and the work was finally done',
  'as if time had all the patience in the world', 'and felt strangely proud',
  'before anyone else could offer to help', 'with a quiet sigh of relief',
  'as the distant train whistle echoed', 'even though it was already getting late',
  'without looking back even once', 'and left everyone slightly puzzled',
  'while the wind rattled the shutters', 'just in time to catch the breeze',
  'and decided that was enough for one day', 'as if it were the simplest thing on earth',
  'while a stray cat watched from the wall', 'and promised to return the next morning',
  'without dropping a single thing', 'as the sky turned from orange to deep blue',
  'and laughed softly at the whole situation', 'before the last light faded completely',
];

const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

function makeSentence(): string {
  const r = Math.random();
  const core = `${pick(SUBJECTS)} ${pick(ACTIONS)} ${pick(PLACES)}`;
  if (r < 0.4) return `${core}.`;
  if (r < 0.8) return `${core}, ${pick(ENDINGS)}.`;
  return `${pick(PLACES).replace(/^./, (c) => c.toUpperCase())}, ${pick(SUBJECTS).toLowerCase()} ${pick(ACTIONS)}, ${pick(ENDINGS)}.`;
}

// ---------- optional corpus file: server/src/game/corpus.txt (one sentence per line) ----------
let corpus: string[] | null = null;
function loadCorpus(): string[] {
  if (corpus) return corpus;
  corpus = [];
  try {
    // works from both src/ (dev) and dist/ (production): both resolve to server/src/game/corpus.txt
    const file = path.resolve(__dirname, '../../src/game/corpus.txt');
    if (fs.existsSync(file)) {
      corpus = fs
        .readFileSync(file, 'utf8')
        .split(/\r?\n/)
        .map((l) => l.replace(/\s+/g, ' ').trim())
        .filter((l) => l.length >= 30 && l.length <= 160 && /^[\x20-\x7e]+$/.test(l));
    }
  } catch {
    corpus = [];
  }
  return corpus;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** One shared text per round; both players always get this exact string. No sentence repeats within a round. */
export function generateText(minLength = 14000): string {
  const base = [...SENTENCES, ...loadCorpus()];
  const used = new Set<string>();
  const out: string[] = [];
  let length = 0;

  const add = (s: string) => {
    if (used.has(s)) return false;
    used.add(s);
    out.push(s);
    length += s.length + 1;
    return true;
  };

  // Mix real sentences and generated ones, using each only once.
  const deck = shuffle(base);
  let i = 0;
  while (length < minLength) {
    const useBase = i < deck.length && Math.random() < 0.35;
    if (useBase) add(deck[i++]);
    else {
      let tries = 0;
      while (!add(makeSentence()) && tries++ < 20);
    }
  }
  return out.join(' ');
}