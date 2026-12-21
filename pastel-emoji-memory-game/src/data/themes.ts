import { ThemeConfig, ThemeId } from '../types/game';

export const THEMES: Record<ThemeId, ThemeConfig> = {
  sakura: {
    id: 'sakura',
    name: 'Sakura Petal',
    icon: '🌸',
    bgGradient: 'from-rose-50/80 via-pink-50/50 to-orange-50/60',
    headerBg: 'bg-white/80 border-pink-100',
    cardBackGradient: 'bg-gradient-to-br from-pink-200 via-rose-200 to-pink-300 border-pink-200/80 text-pink-400',
    accentColor: '#f43f5e',
    badgeBg: 'bg-pink-100 text-pink-700 border-pink-200',
    textColor: 'text-rose-950',
    primaryButton: 'bg-gradient-to-r from-pink-400 to-rose-400 hover:from-pink-500 hover:to-rose-500 text-white shadow-pink-200'
  },
  matcha: {
    id: 'matcha',
    name: 'Matcha Latte',
    icon: '🍵',
    bgGradient: 'from-emerald-50/80 via-teal-50/50 to-lime-50/60',
    headerBg: 'bg-white/80 border-emerald-100',
    cardBackGradient: 'bg-gradient-to-br from-emerald-200 via-teal-200 to-green-300 border-emerald-200/80 text-emerald-500',
    accentColor: '#10b981',
    badgeBg: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    textColor: 'text-emerald-950',
    primaryButton: 'bg-gradient-to-r from-emerald-400 to-teal-500 hover:from-emerald-500 hover:to-teal-600 text-white shadow-emerald-200'
  },
  lavender: {
    id: 'lavender',
    name: 'Lavender Mist',
    icon: '🌙',
    bgGradient: 'from-purple-50/80 via-violet-50/50 to-indigo-50/60',
    headerBg: 'bg-white/80 border-purple-100',
    cardBackGradient: 'bg-gradient-to-br from-purple-200 via-violet-200 to-indigo-200 border-purple-200/80 text-purple-400',
    accentColor: '#8b5cf6',
    badgeBg: 'bg-purple-100 text-purple-800 border-purple-200',
    textColor: 'text-purple-950',
    primaryButton: 'bg-gradient-to-r from-purple-400 to-violet-500 hover:from-purple-500 hover:to-violet-600 text-white shadow-purple-200'
  },
  peach: {
    id: 'peach',
    name: 'Peach Sorbet',
    icon: '🍓',
    bgGradient: 'from-orange-50/80 via-amber-50/50 to-rose-50/60',
    headerBg: 'bg-white/80 border-orange-100',
    cardBackGradient: 'bg-gradient-to-br from-orange-200 via-amber-200 to-rose-200 border-orange-200/80 text-orange-400',
    accentColor: '#f97316',
    badgeBg: 'bg-orange-100 text-orange-800 border-orange-200',
    textColor: 'text-orange-950',
    primaryButton: 'bg-gradient-to-r from-orange-400 to-rose-400 hover:from-orange-500 hover:to-rose-500 text-white shadow-orange-200'
  },
  sky: {
    id: 'sky',
    name: 'Cloudy Sky',
    icon: '🦋',
    bgGradient: 'from-sky-50/80 via-blue-50/50 to-cyan-50/60',
    headerBg: 'bg-white/80 border-sky-100',
    cardBackGradient: 'bg-gradient-to-br from-sky-200 via-cyan-200 to-blue-200 border-sky-200/80 text-sky-400',
    accentColor: '#0ea5e9',
    badgeBg: 'bg-sky-100 text-sky-800 border-sky-200',
    textColor: 'text-sky-950',
    primaryButton: 'bg-gradient-to-r from-sky-400 to-blue-400 hover:from-sky-500 hover:to-blue-500 text-white shadow-sky-200'
  }
};
