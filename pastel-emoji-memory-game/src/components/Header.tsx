import React from 'react';
import { Volume2, VolumeX, RotateCcw, Sparkles, Palette, HelpCircle, Trophy, Flame } from 'lucide-react';
import { LevelConfig, ThemeConfig } from '../types/game';

interface HeaderProps {
  currentLevel: LevelConfig;
  moves: number;
  timer: number;
  score: number;
  combo: number;
  maxCombo: number;
  isMuted: boolean;
  hintCooldown: number;
  theme: ThemeConfig;
  onRestart: () => void;
  onHint: () => void;
  onToggleMute: () => void;
  onOpenThemes: () => void;
  onOpenLevels: () => void;
  onOpenControls: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentLevel,
  moves,
  timer,
  score,
  combo,
  isMuted,
  hintCooldown,
  theme,
  onRestart,
  onHint,
  onToggleMute,
  onOpenThemes,
  onOpenLevels,
  onOpenControls
}) => {
  // Format seconds as MM:SS
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <header className="w-full max-w-xl mx-auto mb-3 md:mb-5">
      {/* Top Bar: Title & Navigation Modals */}
      <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-2xl bg-white/70 backdrop-blur-md border border-white/80 shadow-xs mb-2.5">
        <div className="flex items-center gap-2">
          <button
            onClick={onOpenLevels}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-white/90 border hover:bg-slate-50 transition-all text-xs font-semibold ${theme.textColor} shadow-2xs group`}
            title="Select Level"
          >
            <span className="text-base leading-none">{currentLevel.badgeEmoji}</span>
            <span className="hidden sm:inline font-heading font-medium">Level {currentLevel.id}:</span>
            <span className="font-heading font-medium truncate max-w-[100px] sm:max-w-[130px]">{currentLevel.name}</span>
            <Trophy className="w-3 h-3 text-amber-500 opacity-70 group-hover:opacity-100 ml-0.5" />
          </button>
        </div>

        {/* Action icons */}
        <div className="flex items-center gap-1 sm:gap-1.5">
          {/* Hint Button */}
          <button
            onClick={onHint}
            disabled={hintCooldown > 0}
            className={`relative p-1.5 sm:px-2.5 sm:py-1 rounded-xl border flex items-center gap-1 text-xs font-semibold transition-all shadow-2xs ${
              hintCooldown > 0
                ? 'bg-slate-100/70 border-slate-200 text-slate-400 cursor-not-allowed'
                : 'bg-amber-50 border-amber-200 text-amber-800 hover:bg-amber-100 active:scale-95'
            }`}
            title="Get a hint (or press 'H')"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span className="hidden sm:inline">Hint</span>
            {hintCooldown > 0 && (
              <span className="text-[10px] bg-amber-200/80 px-1 rounded-full">{hintCooldown}s</span>
            )}
          </button>

          {/* Theme Selector */}
          <button
            onClick={onOpenThemes}
            className="p-1.5 sm:p-2 rounded-xl bg-white/90 border border-slate-100 hover:bg-slate-50 text-slate-600 transition-all shadow-2xs active:scale-95"
            title="Change Pastel Theme"
          >
            <Palette className="w-3.5 h-3.5" />
          </button>

          {/* Sound Toggle */}
          <button
            onClick={onToggleMute}
            className="p-1.5 sm:p-2 rounded-xl bg-white/90 border border-slate-100 hover:bg-slate-50 text-slate-600 transition-all shadow-2xs active:scale-95"
            title={isMuted ? 'Unmute Sound' : 'Mute Sound'}
          >
            {isMuted ? (
              <VolumeX className="w-3.5 h-3.5 text-rose-400" />
            ) : (
              <Volume2 className="w-3.5 h-3.5 text-slate-600" />
            )}
          </button>

          {/* Keyboard / Touch Guide */}
          <button
            onClick={onOpenControls}
            className="p-1.5 sm:p-2 rounded-xl bg-white/90 border border-slate-100 hover:bg-slate-50 text-slate-600 transition-all shadow-2xs active:scale-95"
            title="Controls & Help"
          >
            <HelpCircle className="w-3.5 h-3.5" />
          </button>

          {/* Restart button */}
          <button
            onClick={onRestart}
            className="p-1.5 sm:px-2.5 sm:py-1 rounded-xl bg-white/90 border border-slate-100 hover:bg-slate-50 text-slate-700 font-semibold text-xs flex items-center gap-1 transition-all shadow-2xs active:scale-95"
            title="Restart Level (or press 'R')"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Restart</span>
          </button>
        </div>
      </div>

      {/* Stats Counter Bar */}
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
        {/* Moves Counter */}
        <div className="flex flex-col items-center justify-center py-2 px-1 rounded-2xl bg-white/80 backdrop-blur-md border border-white/80 shadow-xs">
          <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-slate-400">Moves</span>
          <div className="flex items-baseline gap-1 mt-0.5">
            <span className="text-lg sm:text-xl font-heading font-bold text-slate-800">{moves}</span>
            <span className="text-[10px] text-slate-400 font-medium">/ {currentLevel.targetMoves} par</span>
          </div>
        </div>

        {/* Timer Counter */}
        <div className="flex flex-col items-center justify-center py-2 px-1 rounded-2xl bg-white/80 backdrop-blur-md border border-white/80 shadow-xs">
          <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-slate-400">Timer</span>
          <div className="flex items-baseline gap-1 mt-0.5">
            <span className="text-lg sm:text-xl font-heading font-bold font-mono text-slate-800">{formatTime(timer)}</span>
          </div>
        </div>

        {/* Score Counter */}
        <div className="flex flex-col items-center justify-center py-2 px-1 rounded-2xl bg-white/80 backdrop-blur-md border border-white/80 shadow-xs">
          <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-slate-400">Score</span>
          <div className="flex items-baseline gap-1 mt-0.5">
            <span className="text-lg sm:text-xl font-heading font-bold text-slate-800">{score}</span>
          </div>
        </div>

        {/* Combo Multiplier Pill (hidden on very small screens or integrated) */}
        <div className="hidden sm:flex flex-col items-center justify-center py-2 px-1 rounded-2xl bg-white/80 backdrop-blur-md border border-white/80 shadow-xs">
          <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-slate-400">Combo</span>
          <div className="flex items-center gap-1 mt-0.5">
            {combo > 1 ? (
              <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 text-xs font-bold animate-pulse">
                <Flame className="w-3 h-3 text-rose-500 fill-rose-500" />
                x{combo}
              </span>
            ) : (
              <span className="text-sm font-heading font-medium text-slate-400">x1</span>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Combo indicator toast when combo > 1 */}
      {combo > 1 && (
        <div className="sm:hidden mt-1.5 flex justify-center">
          <div className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full bg-rose-100 border border-rose-200 text-rose-700 text-xs font-bold shadow-2xs animate-bounce">
            <Flame className="w-3 h-3 text-rose-500 fill-rose-500" />
            <span>Combo Streak x{combo}! (+{combo * 50} pts)</span>
          </div>
        </div>
      )}
    </header>
  );
};
