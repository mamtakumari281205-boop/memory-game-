import { LevelConfig } from '../types/game';
import { PRIMARY_EMOJIS, ALL_EMOJIS_MAP } from './emojis';

export const LEVELS: LevelConfig[] = [
  {
    id: 1,
    name: 'Morning Matcha',
    subtitle: 'Gentle Warmup',
    badgeEmoji: '🍵',
    description: 'A cozy introduction with generous preview time. Match all 8 pairs!',
    previewTime: 2000,
    flipBackDelay: 950,
    targetMoves: 26,
    targetTime: 85,
    emojis: PRIMARY_EMOJIS
  },
  {
    id: 2,
    name: 'Sakura Petals',
    subtitle: 'Spring Breeze',
    badgeEmoji: '🌸',
    description: 'Short preview time with a touch of sweet dango treats.',
    previewTime: 1200,
    flipBackDelay: 850,
    targetMoves: 24,
    targetTime: 75,
    emojis: [
      ALL_EMOJIS_MAP.sakura,
      ALL_EMOJIS_MAP.matcha,
      ALL_EMOJIS_MAP.butterfly,
      ALL_EMOJIS_MAP.strawberry,
      ALL_EMOJIS_MAP.dango,
      ALL_EMOJIS_MAP.cupcake,
      ALL_EMOJIS_MAP.teddy,
      ALL_EMOJIS_MAP.clover
    ]
  },
  {
    id: 3,
    name: 'Berry Sweet',
    subtitle: 'Swift Glimpse',
    badgeEmoji: '🍓',
    description: 'Brief glance at the beginning. Keep your focus sharp!',
    previewTime: 800,
    flipBackDelay: 800,
    targetMoves: 22,
    targetTime: 65,
    emojis: [
      ALL_EMOJIS_MAP.strawberry,
      ALL_EMOJIS_MAP.palette,
      ALL_EMOJIS_MAP.moon,
      ALL_EMOJIS_MAP.honey,
      ALL_EMOJIS_MAP.mushroom,
      ALL_EMOJIS_MAP.sparkles,
      ALL_EMOJIS_MAP.sakura,
      ALL_EMOJIS_MAP.matcha
    ]
  },
  {
    id: 4,
    name: 'Forest Butterfly',
    subtitle: 'No Preview',
    badgeEmoji: '🦋',
    description: 'Cards start hidden! Rely purely on your memory instincts.',
    previewTime: 0,
    flipBackDelay: 750,
    targetMoves: 20,
    targetTime: 55,
    emojis: [
      ALL_EMOJIS_MAP.butterfly,
      ALL_EMOJIS_MAP.clover,
      ALL_EMOJIS_MAP.sunflower,
      ALL_EMOJIS_MAP.mushroom,
      ALL_EMOJIS_MAP.bubbles,
      ALL_EMOJIS_MAP.croissant,
      ALL_EMOJIS_MAP.moon,
      ALL_EMOJIS_MAP.teddy
    ]
  },
  {
    id: 5,
    name: 'Teddy’s Mystery',
    subtitle: 'Golden Bonus Pair',
    badgeEmoji: '🧸',
    description: 'Match the Golden Teddy 🧸 to gain +250 bonus points and reveal 2 cards!',
    previewTime: 600,
    flipBackDelay: 720,
    targetMoves: 20,
    targetTime: 50,
    hasGoldenPair: true,
    emojis: [
      ALL_EMOJIS_MAP.teddy,
      ALL_EMOJIS_MAP.cupcake,
      ALL_EMOJIS_MAP.honey,
      ALL_EMOJIS_MAP.strawberry,
      ALL_EMOJIS_MAP.sparkles,
      ALL_EMOJIS_MAP.palette,
      ALL_EMOJIS_MAP.butterfly,
      ALL_EMOJIS_MAP.matcha
    ]
  },
  {
    id: 6,
    name: 'Moonlit Whispers',
    subtitle: 'Snappy Reflexes',
    badgeEmoji: '🌙',
    description: 'Cards flip back quickly. Stay nimble and aim for consecutive combos!',
    previewTime: 0,
    flipBackDelay: 680,
    targetMoves: 18,
    targetTime: 45,
    emojis: [
      ALL_EMOJIS_MAP.moon,
      ALL_EMOJIS_MAP.sparkles,
      ALL_EMOJIS_MAP.bubbles,
      ALL_EMOJIS_MAP.sakura,
      ALL_EMOJIS_MAP.dango,
      ALL_EMOJIS_MAP.palette,
      ALL_EMOJIS_MAP.clover,
      ALL_EMOJIS_MAP.croissant
    ]
  },
  {
    id: 7,
    name: 'Artist Palette',
    subtitle: 'Combo Maestro',
    badgeEmoji: '🎨',
    description: 'Strict move allowance. Every combo yields double combo points!',
    previewTime: 500,
    flipBackDelay: 650,
    targetMoves: 18,
    targetTime: 42,
    emojis: [
      ALL_EMOJIS_MAP.palette,
      ALL_EMOJIS_MAP.strawberry,
      ALL_EMOJIS_MAP.matcha,
      ALL_EMOJIS_MAP.butterfly,
      ALL_EMOJIS_MAP.sunflower,
      ALL_EMOJIS_MAP.teddy,
      ALL_EMOJIS_MAP.honey,
      ALL_EMOJIS_MAP.clover
    ]
  },
  {
    id: 8,
    name: 'Lucky Master',
    subtitle: 'The Grand Finale',
    badgeEmoji: '🍀',
    description: 'The ultimate 4x4 test! Pure memory, rapid speed, and maximum stars.',
    previewTime: 0,
    flipBackDelay: 620,
    targetMoves: 16,
    targetTime: 38,
    emojis: PRIMARY_EMOJIS
  }
];
