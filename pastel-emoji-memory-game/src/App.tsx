import { useState, useEffect, useCallback, useRef } from 'react';
import { Card as CardType, LevelConfig, LevelProgress, ThemeId, ThemeConfig } from './types/game';
import { LEVELS } from './data/levels';
import { THEMES } from './data/themes';
import { CardComponent } from './components/Card';
import { Header } from './components/Header';
import { VictoryModal } from './components/VictoryModal';
import { LevelSelectModal } from './components/LevelSelectModal';
import { ControlsGuideModal } from './components/ControlsGuideModal';
import { ThemeSelectorModal } from './components/ThemeSelectorModal';
import { soundManager } from './utils/audio';

export function App() {
  // Theme state
  const [themeId, setThemeId] = useState<ThemeId>(() => {
    const saved = localStorage.getItem('pastel_match_theme');
    return (saved && THEMES[saved as ThemeId]) ? (saved as ThemeId) : 'sakura';
  });
  const theme: ThemeConfig = THEMES[themeId] || THEMES.sakura;

  // Level state
  const [currentLevelIndex, setCurrentLevelIndex] = useState<number>(0);
  const currentLevel: LevelConfig = LEVELS[currentLevelIndex] || LEVELS[0];

  // Level Progress state stored in localStorage
  const [progress, setProgress] = useState<Record<number, LevelProgress>>(() => {
    try {
      const saved = localStorage.getItem('pastel_match_progress');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Zen Relax Mode state
  const [isZenMode, setIsZenMode] = useState<boolean>(false);

  // Cards & gameplay state
  const [cards, setCards] = useState<CardType[]>([]);
  const [firstCard, setFirstCard] = useState<CardType | null>(null);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);

  // Counters & stats
  const [moves, setMoves] = useState<number>(0);
  const [matches, setMatches] = useState<number>(0);
  const [timer, setTimer] = useState<number>(0);
  const [score, setScore] = useState<number>(0);
  const [combo, setCombo] = useState<number>(0);
  const [maxCombo, setMaxCombo] = useState<number>(0);
  const [isGameActive, setIsGameActive] = useState<boolean>(false);
  const [isLevelComplete, setIsLevelComplete] = useState<boolean>(false);

  // Hint cooldown
  const [hintCooldown, setHintCooldown] = useState<number>(0);

  // Keyboard navigation cursor (0 to 15, corresponding to row 0-3, col 0-3)
  const [focusedIndex, setFocusedIndex] = useState<number>(0);

  // Audio mute state
  const [isMuted, setIsMuted] = useState<boolean>(() => soundManager.getMuted());

  // Modal states
  const [isVictoryOpen, setIsVictoryOpen] = useState<boolean>(false);
  const [isLevelSelectOpen, setIsLevelSelectOpen] = useState<boolean>(false);
  const [isControlsOpen, setIsControlsOpen] = useState<boolean>(false);
  const [isThemesOpen, setIsThemesOpen] = useState<boolean>(false);

  // Victory stars
  const [earnedStars, setEarnedStars] = useState<number>(3);

  // Floating score toast for visual delight
  const [floatingScore, setFloatingScore] = useState<{ text: string; id: number } | null>(null);

  // References for timeouts
  const timerRef = useRef<number | null>(null);
  const hintTimeoutRef = useRef<number | null>(null);

  // Initialize or reset a level
  const initLevel = useCallback((level: LevelConfig) => {
    // Clear any pending timeouts
    if (timerRef.current) clearInterval(timerRef.current);
    if (hintTimeoutRef.current) clearTimeout(hintTimeoutRef.current);

    // Create 8 pairs = 16 cards for 4x4 grid
    const levelEmojis = level.emojis.slice(0, 8);
    const cardPairs: CardType[] = [];

    // Check if level has mystery golden pair (e.g. teddy on level 5)
    const goldenPairIndex = level.hasGoldenPair ? 0 : -1;

    levelEmojis.forEach((emojiItem, pairIdx) => {
      const isGolden = pairIdx === goldenPairIndex;

      // Card A
      cardPairs.push({
        id: `${emojiItem.id}-A-${Math.random()}`,
        pairId: emojiItem.id,
        emoji: emojiItem.emoji,
        name: emojiItem.name,
        cardBgColor: emojiItem.cardBgColor,
        borderColor: emojiItem.borderColor,
        textColor: emojiItem.textColor,
        isFlipped: false,
        isMatched: false,
        isPeeked: false,
        isHinted: false,
        isShaking: false,
        isPop: false,
        isGolden,
        gridIndex: 0,
        row: 0,
        col: 0
      });

      // Card B
      cardPairs.push({
        id: `${emojiItem.id}-B-${Math.random()}`,
        pairId: emojiItem.id,
        emoji: emojiItem.emoji,
        name: emojiItem.name,
        cardBgColor: emojiItem.cardBgColor,
        borderColor: emojiItem.borderColor,
        textColor: emojiItem.textColor,
        isFlipped: false,
        isMatched: false,
        isPeeked: false,
        isHinted: false,
        isShaking: false,
        isPop: false,
        isGolden,
        gridIndex: 0,
        row: 0,
        col: 0
      });
    });

    // Fisher-Yates Shuffle
    for (let i = cardPairs.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [cardPairs[i], cardPairs[j]] = [cardPairs[j], cardPairs[i]];
    }

    // Assign 4x4 coordinates and indices
    const mappedCards = cardPairs.map((card, idx) => ({
      ...card,
      gridIndex: idx,
      row: Math.floor(idx / 4),
      col: idx % 4
    }));

    setCards(mappedCards);
    setFirstCard(null);
    setIsProcessing(false);
    setMoves(0);
    setMatches(0);
    setTimer(0);
    setScore(0);
    setCombo(0);
    setMaxCombo(0);
    setIsLevelComplete(false);
    setIsVictoryOpen(false);
    setFocusedIndex(0);

    // Initial Peek Preview if level config has previewTime > 0
    if (level.previewTime > 0 && !isZenMode) {
      setIsProcessing(true);
      // Reveal all cards briefly
      setCards((prev) => prev.map((c) => ({ ...c, isPeeked: true })));

      setTimeout(() => {
        setCards((prev) => prev.map((c) => ({ ...c, isPeeked: false })));
        setIsProcessing(false);
        setIsGameActive(true);
      }, level.previewTime);
    } else {
      setIsGameActive(true);
    }
  }, [isZenMode]);

  // Initial mount
  useEffect(() => {
    initLevel(currentLevel);
  }, [currentLevelIndex, initLevel]);

  // Timer interval
  useEffect(() => {
    if (isGameActive && !isLevelComplete && !isVictoryOpen && !isLevelSelectOpen && !isControlsOpen && !isThemesOpen) {
      timerRef.current = window.setInterval(() => {
        setTimer((t) => t + 1);
      }, 1000);
    } else if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isGameActive, isLevelComplete, isVictoryOpen, isLevelSelectOpen, isControlsOpen, isThemesOpen]);

  // Hint cooldown countdown
  useEffect(() => {
    let interval: number;
    if (hintCooldown > 0) {
      interval = window.setInterval(() => {
        setHintCooldown((cd) => Math.max(0, cd - 1));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [hintCooldown]);

  // Trigger floating score indicator
  const triggerScoreToast = (text: string) => {
    setFloatingScore({ text, id: Date.now() });
    setTimeout(() => {
      setFloatingScore(null);
    }, 1000);
  };

  // Card click handler
  const handleCardClick = (clickedCard: CardType) => {
    if (isProcessing) return;
    if (clickedCard.isFlipped || clickedCard.isMatched || clickedCard.isPeeked) return;

    soundManager.playFlip();

    // If first card in the pair
    if (!firstCard) {
      const updatedCards = cards.map((c) =>
        c.id === clickedCard.id ? { ...c, isFlipped: true, isHinted: false } : { ...c, isHinted: false }
      );
      setCards(updatedCards);
      setFirstCard(clickedCard);
      return;
    }

    // If second card clicked is the same as first (safety check)
    if (firstCard.id === clickedCard.id) return;

    // Second card flipped
    const updatedCards = cards.map((c) =>
      c.id === clickedCard.id ? { ...c, isFlipped: true, isHinted: false } : c
    );
    setCards(updatedCards);
    setMoves((m) => m + 1);

    // Check Match
    if (firstCard.pairId === clickedCard.pairId) {
      // MATCH!
      const newCombo = combo + 1;
      setCombo(newCombo);
      setMaxCombo((prev) => Math.max(prev, newCombo));

      // Play joyful match chime scaled by combo
      soundManager.playMatch(newCombo);

      // Score formula:
      // Base match: 100 pts
      // Combo multiplier: +50 * combo
      // Double combo bonus for level 7
      const comboMultiplier = currentLevel.id === 7 ? 100 : 50;
      const pointsEarned = 100 + (newCombo - 1) * comboMultiplier + (clickedCard.isGolden ? 250 : 0);
      setScore((s) => s + pointsEarned);

      triggerScoreToast(
        newCombo > 1
          ? `+${pointsEarned} pts! 🔥 Combo x${newCombo}`
          : clickedCard.isGolden
          ? `+${pointsEarned} pts! ✨ Golden Teddy Bonus!`
          : `+${pointsEarned} pts 🌸`
      );

      // Mark matched cards with pop celebration
      setTimeout(() => {
        setCards((prev) =>
          prev.map((c) =>
            c.pairId === clickedCard.pairId
              ? { ...c, isMatched: true, isFlipped: true, isPop: true }
              : c
          )
        );

        // Special golden pair mechanic: briefly reveal 2 other unrevealed cards!
        if (clickedCard.isGolden) {
          const unrevealed = cards.filter(
            (c) => !c.isMatched && c.pairId !== clickedCard.pairId
          );
          if (unrevealed.length >= 2) {
            const peek1 = unrevealed[0].id;
            const peek2 = unrevealed[1].id;
            soundManager.playHint();
            setCards((prev) =>
              prev.map((c) => (c.id === peek1 || c.id === peek2 ? { ...c, isPeeked: true } : c))
            );
            setTimeout(() => {
              setCards((prev) =>
                prev.map((c) => (c.id === peek1 || c.id === peek2 ? { ...c, isPeeked: false } : c))
              );
            }, 1200);
          }
        }

        setFirstCard(null);

        // Check if level completed (8 pairs total)
        const newMatches = matches + 1;
        setMatches(newMatches);

        if (newMatches >= 8) {
          handleLevelComplete(moves + 1);
        }
      }, 350);
    } else {
      // MISMATCH
      soundManager.playMismatch();
      setCombo(0);
      setIsProcessing(true);

      // Shake cards
      setCards((prev) =>
        prev.map((c) =>
          c.id === firstCard.id || c.id === clickedCard.id
            ? { ...c, isShaking: true }
            : c
        )
      );

      // Flip back after level's delay
      setTimeout(() => {
        setCards((prev) =>
          prev.map((c) =>
            c.id === firstCard.id || c.id === clickedCard.id
              ? { ...c, isFlipped: false, isShaking: false }
              : c
          )
        );
        setFirstCard(null);
        setIsProcessing(false);
      }, currentLevel.flipBackDelay);
    }
  };

  // Level Complete handler
  const handleLevelComplete = (finalMoves: number) => {
    setIsGameActive(false);
    setIsLevelComplete(true);

    // Calculate stars:
    // 3 stars: moves <= targetMoves AND time <= targetTime
    // 2 stars: moves <= targetMoves * 1.35 OR time <= targetTime * 1.35
    // 1 star: cleared level
    let starsEarned = 1;
    if (finalMoves <= currentLevel.targetMoves && timer <= currentLevel.targetTime) {
      starsEarned = 3;
    } else if (finalMoves <= Math.floor(currentLevel.targetMoves * 1.4) || timer <= Math.floor(currentLevel.targetTime * 1.4)) {
      starsEarned = 2;
    }
    setEarnedStars(starsEarned);

    // Extra final score bonuses:
    // Time bonus: remaining seconds up to par * 10
    const timeBonus = Math.max(0, (currentLevel.targetTime - timer) * 12);
    // Move efficiency bonus:
    const moveBonus = Math.max(0, (currentLevel.targetMoves - finalMoves) * 20);
    const finalCalculatedScore = score + timeBonus + moveBonus;
    setScore(finalCalculatedScore);

    // Save progress in state & localStorage
    const currentLevelProgress = progress[currentLevel.id] || { stars: 0, bestScore: 0, bestTime: 9999, bestMoves: 9999, completed: false };
    const updatedLevelProgress: LevelProgress = {
      stars: Math.max(currentLevelProgress.stars, starsEarned),
      bestScore: Math.max(currentLevelProgress.bestScore, finalCalculatedScore),
      bestTime: Math.min(currentLevelProgress.bestTime || 9999, timer),
      bestMoves: Math.min(currentLevelProgress.bestMoves || 9999, finalMoves),
      completed: true
    };

    const newProgress = {
      ...progress,
      [currentLevel.id]: updatedLevelProgress
    };
    setProgress(newProgress);
    localStorage.setItem('pastel_match_progress', JSON.stringify(newProgress));

    // Open Victory Modal after slight delay
    setTimeout(() => {
      setIsVictoryOpen(true);
    }, 600);
  };

  // Hint Button logic (highlights an unrevealed matching pair with golden pulse)
  const handleHint = () => {
    if (hintCooldown > 0 || isProcessing || isLevelComplete) return;

    // Find any unrevealed pair
    const unrevealedPairs = cards.filter((c) => !c.isMatched && !c.isFlipped);
    if (unrevealedPairs.length < 2) return;

    // Group by pairId
    const pairMap: Record<string, CardType[]> = {};
    unrevealedPairs.forEach((c) => {
      if (!pairMap[c.pairId]) pairMap[c.pairId] = [];
      pairMap[c.pairId].push(c);
    });

    const candidatePairs = Object.values(pairMap).filter((p) => p.length === 2);
    if (candidatePairs.length === 0) return;

    const targetPair = candidatePairs[0];
    soundManager.playHint();

    // Pulse cards with hint styling for 2 seconds
    setCards((prev) =>
      prev.map((c) =>
        c.id === targetPair[0].id || c.id === targetPair[1].id
          ? { ...c, isHinted: true }
          : { ...c, isHinted: false }
      )
    );

    // 15-second cooldown
    setHintCooldown(15);

    hintTimeoutRef.current = window.setTimeout(() => {
      setCards((prev) => prev.map((c) => ({ ...c, isHinted: false })));
    }, 2500);
  };

  // Sound toggle
  const handleToggleMute = () => {
    const muted = soundManager.toggleMute();
    setIsMuted(muted);
    if (!muted) {
      soundManager.playClick();
    }
  };

  // Theme change
  const handleSelectTheme = (newThemeId: ThemeId) => {
    setThemeId(newThemeId);
    localStorage.setItem('pastel_match_theme', newThemeId);
    soundManager.playClick();
  };

  // Keyboard navigation handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't intercept if modals are open unless ESC
      if (isVictoryOpen || isLevelSelectOpen || isControlsOpen || isThemesOpen) {
        if (e.key === 'Escape') {
          setIsVictoryOpen(false);
          setIsLevelSelectOpen(false);
          setIsControlsOpen(false);
          setIsThemesOpen(false);
        }
        return;
      }

      const currentRow = Math.floor(focusedIndex / 4);
      const currentCol = focusedIndex % 4;

      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W': {
          e.preventDefault();
          const newRow = (currentRow - 1 + 4) % 4;
          setFocusedIndex(newRow * 4 + currentCol);
          soundManager.playClick();
          break;
        }
        case 'ArrowDown':
        case 's':
        case 'S': {
          e.preventDefault();
          const newRow = (currentRow + 1) % 4;
          setFocusedIndex(newRow * 4 + currentCol);
          soundManager.playClick();
          break;
        }
        case 'ArrowLeft':
        case 'a':
        case 'A': {
          e.preventDefault();
          const newCol = (currentCol - 1 + 4) % 4;
          setFocusedIndex(currentRow * 4 + newCol);
          soundManager.playClick();
          break;
        }
        case 'ArrowRight':
        case 'd':
        case 'D': {
          e.preventDefault();
          const newCol = (currentCol + 1) % 4;
          setFocusedIndex(currentRow * 4 + newCol);
          soundManager.playClick();
          break;
        }
        case 'Enter':
        case ' ': {
          e.preventDefault();
          const targetCard = cards[focusedIndex];
          if (targetCard) {
            handleCardClick(targetCard);
          }
          break;
        }
        case 'r':
        case 'R': {
          e.preventDefault();
          initLevel(currentLevel);
          soundManager.playClick();
          break;
        }
        case 'h':
        case 'H': {
          e.preventDefault();
          handleHint();
          break;
        }
        case 'm':
        case 'M': {
          e.preventDefault();
          handleToggleMute();
          break;
        }
        case 'Escape': {
          e.preventDefault();
          setIsControlsOpen((prev) => !prev);
          break;
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    focusedIndex,
    cards,
    isVictoryOpen,
    isLevelSelectOpen,
    isControlsOpen,
    isThemesOpen,
    currentLevel,
    initLevel
  ]);

  // Next level navigation
  const handleNextLevel = () => {
    if (currentLevelIndex < LEVELS.length - 1) {
      setCurrentLevelIndex((prev) => prev + 1);
    } else {
      setIsLevelSelectOpen(true);
    }
  };

  return (
    <div
      className={`min-h-screen w-full bg-gradient-to-br ${theme.bgGradient} flex flex-col items-center justify-between p-3 sm:p-5 transition-colors duration-500 overflow-x-hidden`}
    >
      {/* Decorative ambient background blur orbs */}
      <div className="fixed top-12 -left-20 w-72 h-72 rounded-full bg-pink-200/30 blur-3xl pointer-events-none" />
      <div className="fixed bottom-12 -right-20 w-80 h-80 rounded-full bg-emerald-100/40 blur-3xl pointer-events-none" />

      {/* Main Game Container */}
      <main className="w-full max-w-lg mx-auto flex flex-col items-center z-10 flex-1 justify-center">
        {/* Header with Stats, Moves, Timer, Restart, Hint & Modals */}
        <Header
          currentLevel={currentLevel}
          moves={moves}
          timer={timer}
          score={score}
          combo={combo}
          maxCombo={maxCombo}
          isMuted={isMuted}
          hintCooldown={hintCooldown}
          theme={theme}
          onRestart={() => {
            soundManager.playClick();
            initLevel(currentLevel);
          }}
          onHint={handleHint}
          onToggleMute={handleToggleMute}
          onOpenThemes={() => setIsThemesOpen(true)}
          onOpenLevels={() => setIsLevelSelectOpen(true)}
          onOpenControls={() => setIsControlsOpen(true)}
        />

        {/* Floating score / combo toast banner */}
        <div className="h-6 flex items-center justify-center mb-1">
          {floatingScore && (
            <span
              key={floatingScore.id}
              className="text-xs sm:text-sm font-heading font-bold text-rose-600 bg-rose-50/90 px-3 py-0.5 rounded-full border border-rose-200 shadow-xs animate-score-float"
            >
              {floatingScore.text}
            </span>
          )}
        </div>

        {/* 4x4 CARD GRID CONTAINER */}
        <div className="w-full max-w-[420px] aspect-square p-2.5 sm:p-3 rounded-3xl bg-white/60 backdrop-blur-md border border-white/80 shadow-lg shadow-slate-200/40">
          <div
            className="grid grid-cols-4 grid-rows-4 gap-2 sm:gap-2.5 w-full h-full"
            role="grid"
            aria-label="4x4 Memory Card Grid"
          >
            {cards.map((card, idx) => (
              <CardComponent
                key={card.id}
                card={card}
                isFocused={focusedIndex === idx}
                onClick={handleCardClick}
                disabled={isProcessing}
                themeCardBackClass={theme.cardBackGradient}
              />
            ))}
          </div>
        </div>

        {/* Bottom Helper Bar / Keyboard Hint */}
        <div className="mt-3 flex items-center justify-center gap-3 text-[11px] text-slate-500/80 font-medium">
          <span className="hidden sm:inline">⌨️ Arrow keys or WASD to navigate</span>
          <span className="hidden sm:inline">•</span>
          <span className="hidden sm:inline">Space to flip</span>
          <span className="hidden sm:inline">•</span>
          <span>Tap cards on touch screen</span>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full max-w-md mx-auto text-center py-2 text-[11px] text-slate-400 z-10 flex items-center justify-center gap-2">
        <span>Pastel Match 🌸 Cute 4x4 Memory Game</span>
        <span>•</span>
        <button
          onClick={() => setIsControlsOpen(true)}
          className="hover:text-slate-600 underline underline-offset-2 transition-colors"
        >
          Controls
        </button>
      </footer>

      {/* MODALS */}
      {/* Victory Celebration Modal */}
      <VictoryModal
        isOpen={isVictoryOpen}
        level={currentLevel}
        moves={moves}
        timeSeconds={timer}
        score={score}
        maxCombo={maxCombo}
        stars={earnedStars}
        hasNextLevel={currentLevelIndex < LEVELS.length - 1}
        theme={theme}
        onNextLevel={handleNextLevel}
        onReplay={() => {
          setIsVictoryOpen(false);
          initLevel(currentLevel);
        }}
        onSelectLevel={() => {
          setIsVictoryOpen(false);
          setIsLevelSelectOpen(true);
        }}
      />

      {/* Level Select Modal */}
      <LevelSelectModal
        isOpen={isLevelSelectOpen}
        currentLevelId={currentLevel.id}
        progress={progress}
        isZenMode={isZenMode}
        onSelectLevel={(level) => {
          const idx = LEVELS.findIndex((l) => l.id === level.id);
          if (idx !== -1) {
            setCurrentLevelIndex(idx);
          }
        }}
        onToggleZenMode={() => setIsZenMode((z) => !z)}
        onClose={() => setIsLevelSelectOpen(false)}
      />

      {/* Controls & Help Modal */}
      <ControlsGuideModal
        isOpen={isControlsOpen}
        onClose={() => setIsControlsOpen(false)}
      />

      {/* Theme Selector Modal */}
      <ThemeSelectorModal
        isOpen={isThemesOpen}
        currentThemeId={themeId}
        onSelectTheme={handleSelectTheme}
        onClose={() => setIsThemesOpen(false)}
      />
    </div>
  );
}

export default App;
