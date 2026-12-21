import React from 'react';
import { X, Star, Lock, Trophy, Sparkles } from 'lucide-react';
import { LevelConfig, LevelProgress } from '../types/game';
import { LEVELS } from '../data/levels';

interface LevelSelectModalProps {
  isOpen: boolean;
  currentLevelId: number;
  progress: Record<number, LevelProgress>;
  isZenMode: boolean;
  onSelectLevel: (level: LevelConfig) => void;
  onToggleZenMode: () => void;
  onClose: () => void;
}

export const LevelSelectModal: React.FC<LevelSelectModalProps> = ({
  isOpen,
  currentLevelId,
  progress,
  isZenMode,
  onSelectLevel,
  onToggleZenMode,
  onClose
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs animate-fadeIn">
      <div className="w-full max-w-lg bg-white/95 rounded-3xl p-5 sm:p-6 shadow-2xl border border-white/80 max-h-[90vh] flex flex-col relative overflow-hidden animate-scaleUp">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🌸</span>
            <div>
              <h3 className="text-lg sm:text-xl font-heading font-bold text-slate-800">
                Level Selection
              </h3>
              <p className="text-xs text-slate-500">
                Progress through levels as they become more challenging
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Zen Mode Toggle Bar */}
        <div className="flex items-center justify-between p-3 rounded-2xl bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-100 mb-4">
          <div className="flex items-center gap-2">
            <span className="text-xl">🍵</span>
            <div>
              <div className="text-xs font-bold text-emerald-900 font-heading">
                Zen Relax Mode
              </div>
              <div className="text-[11px] text-emerald-700">
                Play freely with no timer rush or move penalties
              </div>
            </div>
          </div>
          <button
            onClick={onToggleZenMode}
            className={`px-3 py-1.5 rounded-xl font-heading text-xs font-semibold transition-all ${
              isZenMode
                ? 'bg-emerald-500 text-white shadow-xs'
                : 'bg-white border border-emerald-200 text-emerald-700 hover:bg-emerald-50'
            }`}
          >
            {isZenMode ? 'Active 🌿' : 'Enable'}
          </button>
        </div>

        {/* Level Cards Grid */}
        <div className="overflow-y-auto space-y-2.5 pr-1 flex-1">
          {LEVELS.map((level, index) => {
            const levelProg = progress[level.id] || { stars: 0, bestScore: 0, bestTime: 0, completed: false };
            const isUnlocked = index === 0 || (progress[level.id - 1]?.completed) || isZenMode;
            const isCurrent = level.id === currentLevelId;

            return (
              <div
                key={level.id}
                onClick={() => {
                  if (isUnlocked) {
                    onSelectLevel(level);
                    onClose();
                  }
                }}
                className={`p-3 rounded-2xl border transition-all flex items-center justify-between gap-3 ${
                  isCurrent
                    ? 'bg-amber-50/70 border-amber-300 ring-2 ring-amber-300/40 shadow-xs'
                    : isUnlocked
                    ? 'bg-white/80 border-slate-100 hover:border-slate-200 hover:bg-slate-50/70 cursor-pointer shadow-2xs'
                    : 'bg-slate-50/80 border-slate-100 opacity-60 cursor-not-allowed'
                }`}
              >
                {/* Left: Badge & Info */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-white shadow-2xs border border-slate-100 flex items-center justify-center text-xl shrink-0">
                    {isUnlocked ? level.badgeEmoji : <Lock className="w-4 h-4 text-slate-400" />}
                  </div>

                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-heading font-bold text-sm text-slate-800">
                        Level {level.id}: {level.name}
                      </span>
                      {level.hasGoldenPair && (
                        <span className="inline-flex items-center gap-0.5 px-1.5 py-0.2 rounded-full bg-amber-100 text-amber-700 text-[10px] font-semibold">
                          <Sparkles className="w-2.5 h-2.5" /> Bonus
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-500 line-clamp-1">
                      {level.description}
                    </p>
                  </div>
                </div>

                {/* Right: Stars & Best Score */}
                <div className="flex flex-col items-end shrink-0">
                  <div className="flex items-center gap-0.5">
                    {[0, 1, 2].map((sIdx) => (
                      <Star
                        key={sIdx}
                        className={`w-3.5 h-3.5 ${
                          sIdx < levelProg.stars
                            ? 'text-amber-400 fill-amber-400'
                            : 'text-slate-200'
                        }`}
                      />
                    ))}
                  </div>

                  {levelProg.bestScore > 0 ? (
                    <span className="text-[10px] font-semibold text-slate-600 flex items-center gap-1 mt-0.5">
                      <Trophy className="w-2.5 h-2.5 text-amber-500" />
                      {levelProg.bestScore} pts
                    </span>
                  ) : (
                    <span className="text-[10px] text-slate-400 mt-0.5">
                      Par: {level.targetMoves} moves
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="mt-4 pt-3 border-t border-slate-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-heading font-semibold text-xs transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
