import React from 'react';
import { ArrowLeft, Lightbulb, Music, Volume2, VolumeX, Star } from 'lucide-react';

interface HeaderHudProps {
  title: string;
  subtitle?: string;
  coins: number;
  stars: number;
  totalStars?: number;
  sfxEnabled: boolean;
  musicEnabled: boolean;
  showHint?: boolean;
  onBack: () => void;
  onHint?: () => void;
  onToggleSfx: () => void;
  onToggleMusic: () => void;
}

export const HeaderHud: React.FC<HeaderHudProps> = ({
  title,
  subtitle,
  coins,
  stars,
  totalStars = 15,
  sfxEnabled,
  musicEnabled,
  showHint = false,
  onBack,
  onHint,
  onToggleSfx,
  onToggleMusic,
}) => {
  return (
    <header className="sticky top-0 z-30 w-full px-3 sm:px-5 py-2.5 bg-[#FFF5FA]/92 backdrop-blur-sm border-b border-[#F1D9EA]">
      <div className="max-w-5xl mx-auto flex items-center justify-between gap-2 sm:gap-4">
        {/* Left: Back + Title */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <button
            type="button"
            onClick={onBack}
            aria-label="Go back"
            className="btn-candy flex items-center justify-center w-11 h-11 rounded-2xl bg-white border border-[#F1D9EA] text-[#3B1D4A] shadow-xs shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5 text-[#DB2777]" />
          </button>
          <div className="min-w-0">
            <h1 className="font-display text-lg sm:text-xl font-bold text-[#3B1D4A] leading-tight truncate">
              {title}
            </h1>
            {subtitle && (
              <p className="hidden sm:block text-xs font-bold text-[#7C3AED] truncate">{subtitle}</p>
            )}
            <p className="sm:hidden flex items-center gap-2 text-[11px] font-bold text-[#7C3AED] tabular-nums">
              <span className="inline-flex items-center gap-0.5">
                <Star className="w-3 h-3 fill-[#FBBF24] text-[#F59E0B]" />
                {stars}/{totalStars}
              </span>
              <span className="text-[#B45309]">🪙 {coins}</span>
            </p>
          </div>
        </div>

        {/* Right: Stats + Hint + Audio */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Stars & Coins (clean tabular readouts) */}
          <div className="hidden sm:flex items-center gap-3 px-3 py-1.5 rounded-2xl bg-white border border-[#F1D9EA] text-sm font-bold text-[#3B1D4A] tabular-nums">
            <span className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-[#FBBF24] text-[#F59E0B]" />
              {stars}/{totalStars}
            </span>
            <span className="flex items-center gap-1 text-[#B45309]">
              <span aria-hidden="true">🪙</span>
              {coins}
            </span>
          </div>

          {showHint && onHint && (
            <button
              type="button"
              onClick={onHint}
              className="btn-candy flex items-center gap-1 h-11 px-3 rounded-2xl bg-[#FEF3C7] border border-[#FCD34D] text-[#92400E] text-xs sm:text-sm font-bold shadow-xs cursor-pointer whitespace-nowrap"
              aria-label="Show hint"
            >
              <Lightbulb className="w-4 h-4" />
              <span className="hidden sm:inline">Hint</span>
            </button>
          )}

          <button
            type="button"
            onClick={onToggleMusic}
            aria-label={musicEnabled ? 'Mute background music' : 'Play background music'}
            className={`btn-candy flex items-center justify-center w-11 h-11 rounded-2xl border shadow-xs cursor-pointer ${
              musicEnabled
                ? 'bg-[#F5F3FF] border-[#C4B5FD] text-[#6D28D9]'
                : 'bg-white border-[#E5E7EB] text-[#9CA3AF]'
            }`}
          >
            <Music className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onToggleSfx}
            aria-label={sfxEnabled ? 'Mute sound effects' : 'Enable sound effects'}
            className={`btn-candy flex items-center justify-center w-11 h-11 rounded-2xl border shadow-xs cursor-pointer ${
              sfxEnabled
                ? 'bg-[#FDF2F8] border-[#F9A8D4] text-[#DB2777]'
                : 'bg-white border-[#E5E7EB] text-[#9CA3AF]'
            }`}
          >
            {sfxEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </header>
  );
};
