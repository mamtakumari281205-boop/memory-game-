import React from 'react';
import { X, Keyboard, Smartphone, Sparkles } from 'lucide-react';

interface ControlsGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ControlsGuideModal: React.FC<ControlsGuideModalProps> = ({
  isOpen,
  onClose
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs animate-fadeIn">
      <div className="w-full max-w-md bg-white/95 rounded-3xl p-5 sm:p-6 shadow-2xl border border-white/80 flex flex-col relative overflow-hidden animate-scaleUp">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🎮</span>
            <div>
              <h3 className="text-lg font-heading font-bold text-slate-800">
                Controls & How to Play
              </h3>
              <p className="text-xs text-slate-500">
                Play seamlessly with keyboard, mouse, or touch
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

        {/* Content */}
        <div className="space-y-4 text-xs text-slate-600">
          {/* Keyboard Section */}
          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
            <div className="flex items-center gap-1.5 font-heading font-bold text-slate-800 text-sm mb-2">
              <Keyboard className="w-4 h-4 text-pink-500" />
              <span>Keyboard Controls</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-[11px]">
              <div className="flex items-center gap-2 p-1.5 bg-white rounded-xl border border-slate-100">
                <kbd className="px-1.5 py-0.5 rounded bg-slate-100 border text-slate-700 font-mono font-bold">↑ ↓ ← →</kbd>
                <span>Navigate Grid</span>
              </div>
              <div className="flex items-center gap-2 p-1.5 bg-white rounded-xl border border-slate-100">
                <kbd className="px-1.5 py-0.5 rounded bg-slate-100 border text-slate-700 font-mono font-bold">W A S D</kbd>
                <span>Move Cursor</span>
              </div>
              <div className="flex items-center gap-2 p-1.5 bg-white rounded-xl border border-slate-100">
                <kbd className="px-2 py-0.5 rounded bg-slate-100 border text-slate-700 font-mono font-bold">Space / ↵</kbd>
                <span>Flip Card</span>
              </div>
              <div className="flex items-center gap-2 p-1.5 bg-white rounded-xl border border-slate-100">
                <kbd className="px-1.5 py-0.5 rounded bg-slate-100 border text-slate-700 font-mono font-bold">R</kbd>
                <span>Restart Level</span>
              </div>
              <div className="flex items-center gap-2 p-1.5 bg-white rounded-xl border border-slate-100">
                <kbd className="px-1.5 py-0.5 rounded bg-slate-100 border text-slate-700 font-mono font-bold">H</kbd>
                <span>Use Hint</span>
              </div>
              <div className="flex items-center gap-2 p-1.5 bg-white rounded-xl border border-slate-100">
                <kbd className="px-1.5 py-0.5 rounded bg-slate-100 border text-slate-700 font-mono font-bold">M</kbd>
                <span>Toggle Mute</span>
              </div>
            </div>
          </div>

          {/* Touch & Mobile Section */}
          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
            <div className="flex items-center gap-1.5 font-heading font-bold text-slate-800 text-sm mb-2">
              <Smartphone className="w-4 h-4 text-emerald-500" />
              <span>Touch & Mobile</span>
            </div>
            <ul className="space-y-1.5 text-[11px] text-slate-600 pl-1">
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>Tap any card directly to flip and reveal.</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>Gentle haptic vibration triggers on flips & matches (device supported).</span>
              </li>
            </ul>
          </div>

          {/* Pro Tips Section */}
          <div className="p-3 rounded-2xl bg-amber-50/70 border border-amber-100">
            <div className="flex items-center gap-1.5 font-heading font-bold text-amber-900 text-xs mb-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>Combo & Star Tips</span>
            </div>
            <p className="text-[11px] text-amber-800 leading-relaxed">
              Match pairs back-to-back to build consecutive <strong>Combos</strong> (x2, x3, x4) for big bonus score multipliers. Keep moves under the par rating to secure all <strong>3 stars</strong>!
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-4 pt-3 border-t border-slate-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white font-heading font-semibold text-xs transition-colors"
          >
            Got It! ✨
          </button>
        </div>
      </div>
    </div>
  );
};
