import React from 'react';
import { Card as CardType } from '../types/game';
import { Sparkles, Check } from 'lucide-react';

interface CardProps {
  card: CardType;
  isFocused: boolean;
  onClick: (card: CardType) => void;
  disabled: boolean;
  themeCardBackClass: string;
}

export const CardComponent: React.FC<CardProps> = ({
  card,
  isFocused,
  onClick,
  disabled,
  themeCardBackClass
}) => {
  const isRevealed = card.isFlipped || card.isMatched || card.isPeeked;

  const handleClick = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    if (disabled || isRevealed) return;
    
    // Soft haptic feedback on supported mobile devices
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      try {
        navigator.vibrate(12);
      } catch {
        // ignore
      }
    }

    onClick(card);
  };

  return (
    <div
      className="perspective-1000 relative w-full aspect-square cursor-pointer select-none group"
      onClick={handleClick}
      role="button"
      tabIndex={0}
      aria-label={`Card at row ${card.row + 1}, column ${card.col + 1}${isRevealed ? `: ${card.name}` : ''}`}
      aria-pressed={isRevealed}
    >
      {/* Keyboard focus halo indicator */}
      {isFocused && (
        <div className="absolute -inset-1.5 rounded-2xl md:rounded-3xl border-2 border-dashed border-amber-400/90 animate-pulse pointer-events-none z-20 shadow-md shadow-amber-200/50" />
      )}

      {/* Card 3D flipper container */}
      <div
        className={`w-full h-full relative preserve-3d transition-transform duration-500 ease-[cubic-bezier(0.34,1.4,0.64,1)] ${
          isRevealed ? 'rotate-y-180' : ''
        } ${card.isShaking ? 'animate-card-shake' : ''} ${card.isPop ? 'animate-card-pop' : ''}`}
      >
        {/* CARD BACK (Hidden Face - Face Down) */}
        <div
          className={`absolute inset-0 w-full h-full rounded-2xl md:rounded-3xl border shadow-sm flex flex-col items-center justify-center p-2 backface-hidden transition-all duration-300 ${themeCardBackClass} ${
            card.isHinted ? 'animate-hint-pulse ring-4 ring-amber-300/80 ring-offset-2' : ''
          } hover:shadow-md hover:scale-[1.03] active:scale-[0.98]`}
        >
          {/* Decorative minimal pastel card back pattern */}
          <div className="w-full h-full rounded-xl md:rounded-2xl border border-white/40 flex flex-col items-center justify-center relative overflow-hidden bg-white/10 backdrop-blur-[1px]">
            {/* Subtle background geometric clover/star motif */}
            <div className="absolute inset-0 opacity-15 flex items-center justify-center pointer-events-none">
              <span className="text-4xl md:text-5xl select-none">✦</span>
            </div>
            
            {/* Center cute badge */}
            <div className="w-8 h-8 md:w-11 md:h-11 rounded-full bg-white/70 shadow-xs flex items-center justify-center border border-white/60 text-base md:text-xl transition-transform duration-300 group-hover:scale-110">
              {card.isGolden ? '✨' : '🌸'}
            </div>

            {/* Corner sparkle accent */}
            <div className="absolute bottom-1.5 right-1.5 md:bottom-2 md:right-2 opacity-50 text-[10px] md:text-xs">
              ✦
            </div>
          </div>
        </div>

        {/* CARD FRONT (Revealed Face - Face Up) */}
        <div
          className={`absolute inset-0 w-full h-full rounded-2xl md:rounded-3xl border shadow-md flex flex-col items-center justify-center p-2 backface-hidden rotate-y-180 transition-all duration-300 bg-gradient-to-b ${card.cardBgColor} ${card.borderColor} ${
            card.isMatched ? 'ring-2 ring-emerald-300/80 shadow-emerald-100/80' : ''
          }`}
        >
          {/* Matched badge icon */}
          {card.isMatched && (
            <div className="absolute top-1.5 right-1.5 md:top-2 md:right-2 w-4 h-4 md:w-5 md:h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-xs">
              <Check className="w-2.5 h-2.5 md:w-3.5 md:h-3.5 stroke-[3]" />
            </div>
          )}

          {/* Golden Pair badge for Level 5 */}
          {card.isGolden && (
            <div className="absolute top-1.5 left-1.5 md:top-2 md:left-2 flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-amber-100 border border-amber-300 text-amber-700 text-[9px] md:text-[10px] font-semibold">
              <Sparkles className="w-2.5 h-2.5" />
              <span className="hidden sm:inline">Bonus</span>
            </div>
          )}

          {/* Large Cute Emoji */}
          <div className="flex items-center justify-center w-full my-auto transition-transform duration-300 group-hover:scale-105">
            <span className="text-3xl sm:text-4xl md:text-5xl drop-shadow-sm select-none animate-float">
              {card.emoji}
            </span>
          </div>

          {/* Emoji Name Label */}
          <span className={`text-[10px] sm:text-xs md:text-sm font-semibold tracking-wide truncate max-w-full px-1 ${card.textColor}`}>
            {card.name}
          </span>
        </div>
      </div>
    </div>
  );
};
