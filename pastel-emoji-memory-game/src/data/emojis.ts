import { EmojiItem } from '../types/game';

// Primary 8 emojis requested by user: 🍵, 🌸, 🦋, 🍓, 🌙, 🎨, 🧸, 🍀
export const PRIMARY_EMOJIS: EmojiItem[] = [
  {
    id: 'matcha',
    emoji: '🍵',
    name: 'Matcha',
    category: 'food',
    cardBgColor: 'from-emerald-50 to-green-100',
    borderColor: 'border-emerald-200',
    textColor: 'text-emerald-800'
  },
  {
    id: 'sakura',
    emoji: '🌸',
    name: 'Sakura',
    category: 'nature',
    cardBgColor: 'from-rose-50 to-pink-100',
    borderColor: 'border-pink-200',
    textColor: 'text-pink-800'
  },
  {
    id: 'butterfly',
    emoji: '🦋',
    name: 'Butterfly',
    category: 'nature',
    cardBgColor: 'from-sky-50 to-blue-100',
    borderColor: 'border-sky-200',
    textColor: 'text-sky-800'
  },
  {
    id: 'strawberry',
    emoji: '🍓',
    name: 'Strawberry',
    category: 'food',
    cardBgColor: 'from-red-50 to-rose-100',
    borderColor: 'border-rose-200',
    textColor: 'text-rose-800'
  },
  {
    id: 'moon',
    emoji: '🌙',
    name: 'Moonlight',
    category: 'nature',
    cardBgColor: 'from-indigo-50 to-violet-100',
    borderColor: 'border-indigo-200',
    textColor: 'text-indigo-800'
  },
  {
    id: 'palette',
    emoji: '🎨',
    name: 'Art Palette',
    category: 'cozy',
    cardBgColor: 'from-amber-50 to-orange-100',
    borderColor: 'border-amber-200',
    textColor: 'text-amber-800'
  },
  {
    id: 'teddy',
    emoji: '🧸',
    name: 'Teddy Bear',
    category: 'cozy',
    cardBgColor: 'from-orange-50 to-amber-100',
    borderColor: 'border-orange-200',
    textColor: 'text-amber-900'
  },
  {
    id: 'clover',
    emoji: '🍀',
    name: 'Lucky Clover',
    category: 'nature',
    cardBgColor: 'from-lime-50 to-emerald-100',
    borderColor: 'border-lime-200',
    textColor: 'text-emerald-800'
  }
];

// Additional cute food and nature emojis for progression & level variety
export const BONUS_EMOJIS: EmojiItem[] = [
  {
    id: 'cupcake',
    emoji: '🧁',
    name: 'Cupcake',
    category: 'food',
    cardBgColor: 'from-pink-50 to-purple-100',
    borderColor: 'border-purple-200',
    textColor: 'text-purple-800'
  },
  {
    id: 'dango',
    emoji: '🍡',
    name: 'Sweet Dango',
    category: 'food',
    cardBgColor: 'from-green-50 to-pink-100',
    borderColor: 'border-pink-200',
    textColor: 'text-pink-800'
  },
  {
    id: 'mushroom',
    emoji: '🍄',
    name: 'Mushroom',
    category: 'nature',
    cardBgColor: 'from-amber-50 to-red-100',
    borderColor: 'border-red-200',
    textColor: 'text-red-800'
  },
  {
    id: 'sunflower',
    emoji: '🌻',
    name: 'Sunflower',
    category: 'nature',
    cardBgColor: 'from-yellow-50 to-amber-100',
    borderColor: 'border-yellow-200',
    textColor: 'text-amber-800'
  },
  {
    id: 'honey',
    emoji: '🍯',
    name: 'Honey Pot',
    category: 'food',
    cardBgColor: 'from-amber-50 to-yellow-100',
    borderColor: 'border-amber-200',
    textColor: 'text-amber-900'
  },
  {
    id: 'sparkles',
    emoji: '✨',
    name: 'Sparkles',
    category: 'nature',
    cardBgColor: 'from-yellow-50 to-purple-100',
    borderColor: 'border-yellow-200',
    textColor: 'text-amber-800'
  },
  {
    id: 'bubbles',
    emoji: '🫧',
    name: 'Bubbles',
    category: 'nature',
    cardBgColor: 'from-cyan-50 to-blue-100',
    borderColor: 'border-cyan-200',
    textColor: 'text-cyan-800'
  },
  {
    id: 'croissant',
    emoji: '🥐',
    name: 'Croissant',
    category: 'food',
    cardBgColor: 'from-amber-50 to-orange-100',
    borderColor: 'border-amber-200',
    textColor: 'text-amber-800'
  }
];

export const ALL_EMOJIS_MAP: Record<string, EmojiItem> = [
  ...PRIMARY_EMOJIS,
  ...BONUS_EMOJIS
].reduce((acc, item) => ({ ...acc, [item.id]: item }), {});
