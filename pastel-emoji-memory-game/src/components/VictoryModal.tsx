import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Star, Trophy, ArrowRight, RotateCcw, Flame, Timer, Target } from 'lucide-react';
import { LevelConfig, ThemeConfig } from '../types/game';
import { soundManager } from '../utils/audio';

interface VictoryModalProps {
  isOpen: boolean;
  level: LevelConfig;
  moves: number;
  timeSeconds: number;
  score: number;
  maxCombo: number;
  stars: number;
  hasNextLevel: boolean;
  theme: ThemeConfig;
  onNextLevel: () => void;
  onReplay: () => void;
  onSelectLevel: () => void;
}

export const VictoryModal: React.FC<VictoryModalProps> = ({
  isOpen,
  level,
  moves,
  timeSeconds,
  score,
  maxCombo,
  stars,
  hasNextLevel,
  theme,
  onNextLevel,
  onReplay,
  onSelectLevel
}) => {
  useEffect(() => {
    if (isOpen) {
      soundManager.playVictory();

      // Launch pastel confetti
      const count = 120;
      const defaults = {
        origin: { y: 0.6 },
        colors: ['#fbcfe8', '#fed7aa', '#bbf7d0', '#bfdbfe', '#fef08a', '#e9d5ff']
      };

      confetti({
        ...defaults,
        particleCount: Math.floor(count * 0.6),
        spread: 70,
        scalar: 1.1
      });

      confetti({
        ...defaults,
        particleCount: Math.floor(count * 0.4),
        spread: 110,
        scalar: 0.9
      });

      // Sequential star chimes
      for (let i = 0; i < stars; i++) {
        setTimeout(() => {
          soundManager.playStar(i);
        }, 500 + i * 350);
      }
    }
  }, [isOpen, stars]);

  if (!isOpen) return null;

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remaining = secs % 60;
    return `${mins}m ${remaining}s`;
  };

  // Accuracy calculation: 8 pairs = 16 minimal clicks. 8 matches / (moves)
  const accuracy = Math.min(100, Math.round((8 / Math.max(8, moves)) * 100));

  const celebrationTitles = [
    'Good Effort! 🌸',
    'Sweet Success! 🍵',
    'Magnificent! 🍓',
    'Purrfect Memory! ✨'
  ];
  const title = celebrationTitles[stars] || 'Level Completed! 🌸';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs animate-fadeIn">
      <div className="w-full max-w-md bg-white/95 rounded-3xl p-6 sm:p-8 shadow-2xl border border-white/80 text-center relative overflow-hidden transform transition-all animate-scaleUp">
        {/* Soft pastel ambient background glow */}
        <div className="absolute -top-20 -left-20 w-44 h-44 rounded-full bg-pink-200/50 blur-2xl pointer-events-none" />
        <div className="absolute -bottom-20 -right-20 w-44 h-44 rounded-full bg-amber-200/50 blur-2xl pointer-events-none" />

        {/* Level badge */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100/90 text-slate-600 text-xs font-semibold mb-3">
          <span>{level.badgeEmoji}</span>
          <span>Level {level.id}: {level.name}</span>
        </div>

        {/* Celebratory Title */}
        <h2 className="text-2xl sm:text-3xl font-heading font-bold text-slate-800 mb-1">
          {title}
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mb-5">
          You cleared all matching pairs!
        </p>

        {/* Star Rating display */}
        <div className="flex items-center justify-center gap-3 mb-6">
          {[0, 1, 2].map((idx) => {
            const isEarned = idx < stars;
            return (
              <div
                key={idx}
                className={`relative transition-all duration-500 ${
                  isEarned ? 'text-amber-400 scale-110 drop-shadow-md' : 'text-slate-200 scale-95'
                }`}
                style={{ animationDelay: `${500 + idx * 350}ms` }}
              >
                <Star
                  className={`w-10 h-10 sm:w-12 sm:h-12 ${
                    isEarned ? 'fill-amber-400 stroke-amber-500 stroke-[1.5]' : 'stroke-slate-300 stroke-1'
                  }`}
                />
              </div>
            );
          })}
        </div>

        {/* Score & Stats Grid */}
        <div className="grid grid-cols-2 gap-2.5 mb-6 text-left">
          {/* Total Score */}
          <div className="p-3 rounded-2xl bg-amber-50/70 border border-amber-100">
            <div className="flex items-center gap-1.5 text-xs text-amber-700 font-medium">
              <Trophy className="w-3.5 h-3.5 text-amber-500" />
              <span>Final Score</span>
            </div>
            <div className="text-xl sm:text-2xl font-heading font-bold text-amber-900 mt-1">
              {score}
            </div>
          </div>

          {/* Time Spent */}
          <div className="p-3 rounded-2xl bg-sky-50/70 border border-sky-100">
            <div className="flex items-center gap-1.5 text-xs text-sky-700 font-medium">
              <Timer className="w-3.5 h-3.5 text-sky-500" />
              <span>Time Taken</span>
            </div>
            <div className="text-xl sm:text-2xl font-heading font-bold text-sky-900 mt-1">
              {formatTime(timeSeconds)}
            </div>
          </div>

          {/* Moves Taken */}
          <div className="p-3 rounded-2xl bg-emerald-50/70 border border-emerald-100">
            <div className="flex items-center gap-1.5 text-xs text-emerald-700 font-medium">
              <Target className="w-3.5 h-3.5 text-emerald-500" />
              <span>Total Moves</span>
            </div>
            <div className="text-xl sm:text-2xl font-heading font-bold text-emerald-900 mt-1">
              {moves} <span className="text-xs font-normal text-emerald-600">({accuracy}% acc)</span>
            </div>
          </div>

          {/* Max Combo */}
          <div className="p-3 rounded-2xl bg-rose-50/70 border border-rose-100">
            <div className="flex items-center gap-1.5 text-xs text-rose-700 font-medium">
              <Flame className="w-3.5 h-3.5 text-rose-500" />
              <span>Max Combo</span>
            </div>
            <div className="text-xl sm:text-2xl font-heading font-bold text-rose-900 mt-1">
              x{maxCombo} Streak
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-2.5 justify-center">
          {hasNextLevel ? (
            <button
              onClick={onNextLevel}
              className={`w-full sm:flex-1 py-3 px-4 rounded-2xl font-heading font-semibold text-sm flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all active:scale-95 ${theme.primaryButton}`}
            >
              <span>Next Level</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={onSelectLevel}
              className={`w-full sm:flex-1 py-3 px-4 rounded-2xl font-heading font-semibold text-sm flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all active:scale-95 ${theme.primaryButton}`}
            >
              <span>Master Crown Earned! 👑</span>
            </button>
          )}

          <button
            onClick={onReplay}
            className="py-3 px-4 rounded-2xl bg-slate-100 hover:bg-slate-200/80 text-slate-700 font-heading font-semibold text-sm flex items-center justify-center gap-1.5 transition-all active:scale-95 border border-slate-200/80"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Play Again</span>
          </button>

          <button
            onClick={onSelectLevel}
            className="py-3 px-4 rounded-2xl bg-white hover:bg-slate-50 text-slate-600 font-heading font-semibold text-sm flex items-center justify-center transition-all border border-slate-200"
          >
            <span>Levels</span>
          </button>
        </div>
      </div>
    </div>
  );
};
