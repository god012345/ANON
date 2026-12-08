export type CollectionTier = 'main' | 'luxury';
export type TimeOfDay = 'DAY FRAGRANCES' | 'EVENING FRAGRANCES';

export interface ScentPyramid {
  top: string[];
  middle: string[];
  base: string[];
}

export interface Fragrance {
  id: string;
  name: string;
  collection: CollectionTier;
  collectionLabel: string;
  dayOrEvening?: TimeOfDay;
  price: number;
  priceFormatted: string;
  volume: string;
  concentration: string;
  tagline: string;
  bottleQuote?: string;
  story: string[];
  mood: string;
  feelsLike?: string;
  scentNotes?: ScentPyramid;
  storyNotesSummary?: string;
  image: string;
  accentTone: string;
}

export const BRAND_CONSTANTS = {
  name: 'ANON',
  tagline: 'WEAR NOTHING. SAY EVERYTHING.',
  closingManifesto: 'YOU DON’T NEED A PERSONALITY, YOUR SCENT IS YOUR PERSONALITY.',
  mainSubtitle: 'ANON — THINGS YOU FEEL LATER.',
  luxurySubtitle: 'ANON — THE LUXURY COLLECTION',
  personaQuote: '“I don’t wear a brand. I wear a feeling.”',
};

export const ANNOUNCEMENTS = [
  'MAIN COLLECTION — 100ML AT ₹1,199',
  'THE LUXURY COLLECTION — EAU DE PARFUM 100ML AT ₹2,499',
  'MODERN · GENDER-FLUID · EMOTIONALLY EXPRESSIVE',
  'ANON — THINGS YOU FEEL LATER.',
];

export const MAIN_COLLECTION: Fragrance[] = [
  {
    id: 'loud',
    name: 'LOUD',
    collection: 'main',
    collectionLabel: 'MAIN COLLECTION',
    price: 1199,
    priceFormatted: '₹1,199',
    volume: '100 ml',
    concentration: 'Eau de Parfum',
    tagline: 'LOUD WITHOUT SAYING A WORD.',
    bottleQuote: 'LOUD WITHOUT SAYING A WORD.',
    story: [
      'Some people enter a room quietly and still become the only thing anyone remembers.',
      'LOUD isn’t attention-seeking. It’s magnetic. Warm skin. Dark eyes. One more drink. The kind of presence that lingers long after the music stops.',
    ],
    mood: 'Bold. Addictive. Night-out energy.',
    scentNotes: {
      top: ['Litchi', 'Rhubarb', 'Bergamot'],
      middle: ['Turkish Rose', 'Musk', 'Vanilla'],
      base: ['Cashmere', 'Incense', 'Cedar', 'Vetiver'],
    },
    image: '/images/bottle-loud.jpg',
    accentTone: '#8C3B3B',
  },
  {
    id: 'someone',
    name: 'SOMEONE',
    collection: 'main',
    collectionLabel: 'MAIN COLLECTION',
    price: 1199,
    priceFormatted: '₹1,199',
    volume: '100 ml',
    concentration: 'Eau de Parfum',
    tagline: 'FEELS FAMILIAR. EVERY TIME.',
    bottleQuote: 'SMELLS LIKE SOMEONE YOU USED TO KNOW.',
    story: [
      'Smells like Someone you used to know. Or maybe Someone you never fully forgot.',
      'Familiar in the strangest way. Soft skin, white fabric, late replies, almost-love. The kind of scent that stays in your head longer than it should.',
    ],
    mood: 'Intimate. Nostalgic. Skin-close.',
    scentNotes: {
      top: ['Plum', 'Apple', 'Licorice', 'Cumin', 'Pink Pepper', 'Sweet Fruity'],
      middle: ['Labdanum', 'Amber', 'Patchouli', 'Ylang Ylang'],
      base: ['Tobacco', 'Honey', 'Vanilla', 'Sandalwood', 'Musk', 'Cashmere Wood'],
    },
    image: '/images/bottle-someone.jpg',
    accentTone: '#A59482',
  },
  {
    id: 'after',
    name: 'AFTER',
    collection: 'main',
    collectionLabel: 'MAIN COLLECTION',
    price: 1199,
    priceFormatted: '₹1,199',
    volume: '100 ml',
    concentration: 'Eau de Parfum',
    tagline: 'STAYS AFTER YOU LEAVE.',
    bottleQuote: 'STAYS AFTER YOU LEAVE.',
    story: [
      'Not every moment leaves a mark. This one does.',
      'AFTER is about what stays on skin, in rooms, in memory. The feeling after midnight. After the last text. After they leave.',
    ],
    mood: 'Sensual. Lingering. Emotional.',
    scentNotes: {
      top: ['Cinnamon', 'Nutmeg', 'Bergamot'],
      middle: ['Dates', 'Praline', 'Tuberose', 'Floral'],
      base: ['Vanilla', 'Tonka Bean', 'Amberwood', 'Myrrh', 'Benzoin', 'Agarwood'],
    },
    image: '/images/bottle-after.jpg',
    accentTone: '#8D6E53',
  },
  {
    id: 'remember',
    name: 'REMEMBER',
    collection: 'main',
    collectionLabel: 'MAIN COLLECTION',
    price: 1199,
    priceFormatted: '₹1,199',
    volume: '100 ml',
    concentration: 'Eau de Parfum',
    tagline: 'YOU WON’T REMEMBER THE NAME. YOU’LL REMEMBER THE ROOM.',
    bottleQuote: 'YOU WONT REMEMBER THE NAME. YOU WILL REMEMBER THE ROOM.',
    story: [
      'You won’t Remember the playlist. Or what time you got home. But you’ll Remember the feeling. The lighting. The tension. The way they looked at you.',
      'And somehow, this scent. REMEMBER feels like a memory already happening.',
    ],
    mood: 'Warm. Cinematic. Romantic.',
    scentNotes: {
      top: ['Calabrian Bergamot', 'Pepper'],
      middle: ['Sichuan Pepper', 'Lavender', 'Pink Pepper', 'Vetiver', 'Patchouli', 'Geranium', 'Elemi'],
      base: ['Amber', 'Cedar', 'Labdanum'],
    },
    image: '/images/bottle-remember.jpg',
    accentTone: '#6F2A33',
  },
];

export const LUXURY_COLLECTION: Fragrance[] = [
  {
    id: 'still-here',
    name: 'STILL HERE',
    collection: 'luxury',
    collectionLabel: 'THE LUXURY COLLECTION',
    dayOrEvening: 'DAY FRAGRANCES',
    price: 2499,
    priceFormatted: '₹2,499',
    volume: '100 ml',
    concentration: 'Eau de Parfum',
    tagline: 'LINGERING & COMFORTING LONG AFTER YOU LEAVE.',
    story: [
      'Some people disappear from a room and somehow still remain in it.',
      'STILL HERE is the feeling of warmth left behind a white shirt on a chair, sunlight on skin, the trace of someone on your sleeve hours later. It doesn’t ask for attention. It never needs to. The kind of fragrance people lean closer to without realizing why. Minimal. Quiet. Expensive in the way confidence is.',
    ],
    mood: 'Comforting. Intimate. Unforgettable in silence.',
    feelsLike: 'Morning light. Fresh sheets. Someone staying longer than planned.',
    image: '/images/bottle-still-here.jpg',
    accentTone: '#D8C7B2',
  },
  {
    id: 'second-date',
    name: 'SECOND DATE',
    collection: 'luxury',
    collectionLabel: 'THE LUXURY COLLECTION',
    dayOrEvening: 'DAY FRAGRANCES',
    price: 2499,
    priceFormatted: '₹2,499',
    volume: '100 ml',
    concentration: 'Eau de Parfum',
    tagline: 'YOU ALREADY KNOW THE FEELING.',
    story: [
      'The second date is never really about getting to know someone. It’s about wanting to know more.',
      'SECOND DATE captures the tension between familiarity and curiosity — lingering eye contact, nervous confidence, conversations that move too easily. Easy to wear. Hard to forget. There’s something quietly attractive about people who don’t need to impress anyone. This smells like that.',
    ],
    mood: 'Flirtation. Chemistry. Modern intimacy.',
    feelsLike: 'Late coffee. Longer conversations. Texting before you get home.',
    image: '/images/bottle-second-date.jpg',
    accentTone: '#C89D72',
  },
  {
    id: 'slow-burn',
    name: 'SLOW BURN',
    collection: 'luxury',
    collectionLabel: 'THE LUXURY COLLECTION',
    dayOrEvening: 'EVENING FRAGRANCES',
    price: 2499,
    priceFormatted: '₹2,499',
    volume: '100 ml',
    concentration: 'Eau de Parfum',
    tagline: 'TAKES ITS TIME.',
    story: [
      'Not everything intense happens instantly. SLOW BURN unfolds slowly like tension across a table, fingertips brushing accidentally, a look that lasts a second too long.',
      'Rich amber, smoked vanilla, and dark woods evolve gradually on skin, becoming deeper, warmer, more addictive with every hour. This isn’t the fragrance that enters first. It’s the one remembered last. Confident without urgency. Sensual without effort. The kind of scent that gets closer as the night goes on.',
    ],
    mood: 'Addictive. Magnetic. Controlled intensity.',
    feelsLike: 'Dim lighting. Slow music. Staying longer than intended.',
    storyNotesSummary: 'Rich amber, smoked vanilla, and dark woods',
    image: '/images/bottle-slow-burn.jpg',
    accentTone: '#B87B3B',
  },
  {
    id: 'after-midnight',
    name: 'AFTER MIDNIGHT',
    collection: 'luxury',
    collectionLabel: 'THE LUXURY COLLECTION',
    dayOrEvening: 'EVENING FRAGRANCES',
    price: 2499,
    priceFormatted: '₹2,499',
    volume: '100 ml',
    concentration: 'Eau de Parfum',
    tagline: 'SOME NIGHTS STAY.',
    story: [
      'There’s a version of every city that only exists after midnight. AFTER MIDNIGHT is built around that feeling — dark streets glowing under neon light, leather jackets carrying traces of perfume and smoke, conversations blurred by music and time.',
      'The fragrance feels cinematic, nocturnal, and dangerously memorable. This isn’t about being seen. It’s about being impossible to ignore. Some nights disappear by morning. Some don’t.',
    ],
    mood: 'Mystery. Desire. After-hours energy.',
    feelsLike: 'City lights on wet roads. The last song. A memory you replay alone.',
    image: '/images/bottle-after-midnight.jpg',
    accentTone: '#6E7A94',
  },
];

export const ALL_FRAGRANCES: Fragrance[] = [...MAIN_COLLECTION, ...LUXURY_COLLECTION];
