import React from 'react';
import { X, Check } from 'lucide-react';
import { ThemeId } from '../types/game';
import { THEMES } from '../data/themes';

interface ThemeSelectorModalProps {
  isOpen: boolean;
  currentThemeId: ThemeId;
  onSelectTheme: (themeId: ThemeId) => void;
  onClose: () => void;
}

export const ThemeSelectorModal: React.FC<ThemeSelectorModalProps> = ({
  isOpen,
  currentThemeId,
  onSelectTheme,
  onClose
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs animate-fadeIn">
      <div className="w-full max-w-sm bg-white/95 rounded-3xl p-5 sm:p-6 shadow-2xl border border-white/80 flex flex-col relative overflow-hidden animate-scaleUp">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🎨</span>
            <div>
              <h3 className="text-lg font-heading font-bold text-slate-800">
                Pastel Aesthetic Themes
              </h3>
              <p className="text-xs text-slate-500">
                Choose your favorite relaxing palette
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

        {/* Theme List */}
        <div className="space-y-2.5">
          {(Object.keys(THEMES) as ThemeId[]).map((themeId) => {
            const theme = THEMES[themeId];
            const isSelected = themeId === currentThemeId;

            return (
              <button
                key={themeId}
                onClick={() => {
                  onSelectTheme(themeId);
                  onClose();
                }}
                className={`w-full p-3 rounded-2xl border transition-all flex items-center justify-between text-left group ${
                  isSelected
                    ? 'border-slate-400 bg-slate-50/90 shadow-2xs ring-2 ring-slate-300'
                    : 'border-slate-100 bg-white/70 hover:bg-slate-50 hover:border-slate-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl flex items-center justify-center text-xl shadow-2xs border border-white/80 bg-white">
                    {theme.icon}
                  </div>
                  <div>
                    <div className="text-sm font-heading font-bold text-slate-800">
                      {theme.name}
                    </div>
                    <div className="text-[11px] text-slate-400">
                      Soft pastel colorway
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {/* Color preview dots */}
                  <div className="flex -space-x-1">
                    <span
                      className="w-4 h-4 rounded-full border border-white shadow-2xs"
                      style={{ backgroundColor: theme.accentColor }}
                    />
                  </div>

                  {isSelected && (
                    <div className="w-6 h-6 rounded-full bg-slate-800 text-white flex items-center justify-center">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Footer */}
        <div className="mt-4 pt-3 border-t border-slate-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-heading font-semibold text-xs transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
