export type ThemeId = 'sakura' | 'matcha' | 'lavender' | 'peach' | 'sky';

export interface ThemeConfig {
  id: ThemeId;
  name: string;
  icon: string;
  bgGradient: string;
  headerBg: string;
  cardBackGradient: string;
  accentColor: string;
  badgeBg: string;
  textColor: string;
  primaryButton: string;
}

export interface EmojiItem {
  id: string;
  emoji: string;
  name: string;
  category: 'nature' | 'food' | 'cozy';
  cardBgColor: string; // Pastel background when revealed
  borderColor: string;
  textColor: string;
}

export interface Card {
  id: string;              // unique instance id
  pairId: string;          // shared between the 2 matching cards
  emoji: string;
  name: string;
  cardBgColor: string;
  borderColor: string;
  textColor: string;
  isFlipped: boolean;
  isMatched: boolean;
  isPeeked: boolean;
  isHinted: boolean;
  isShaking: boolean;
  isPop: boolean;
  isGolden?: boolean;
  gridIndex: number;       // 0 to 15 for 4x4
  row: number;             // 0 to 3
  col: number;             // 0 to 3
}

export interface LevelConfig {
  id: number;
  name: string;
  subtitle: string;
  badgeEmoji: string;
  description: string;
  previewTime: number;       // milliseconds preview at start (0 = no preview)
  flipBackDelay: number;     // delay before flipping mismatch back (e.g. 900ms down to 650ms)
  targetMoves: number;       // Par moves for 3 stars
  targetTime: number;        // Par seconds for 3 stars
  hasGoldenPair?: boolean;   // Mystery bonus pair
  hasDistractionGlance?: boolean;
  emojis: EmojiItem[];       // The 8 pairs used in this level
}

export interface LevelProgress {
  stars: number;             // 0 to 3
  bestScore: number;
  bestTime: number;
  bestMoves: number;
  completed: boolean;
}

export interface GameStats {
  moves: number;
  matches: number;
  timer: number;
  score: number;
  combo: number;
  maxCombo: number;
  hintsUsed: number;
}
