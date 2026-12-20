import React from 'react';
import { Film, Sparkles } from 'lucide-react';
import { sound } from '../game/audio';

interface FixedTopBarProps {
  coins: number;
  onOpenDressUp: () => void;
  onOpenWatchVideo: () => void;
}

export const FixedTopBar: React.FC<FixedTopBarProps> = ({
  coins,
  onOpenDressUp,
  onOpenWatchVideo,
}) => {
  return (
    <div className="sticky top-0 z-40 w-full bg-[#FFF5FA]/95 backdrop-blur-sm border-b border-[#F1D9EA] px-3 sm:px-6 py-2.5 shadow-xs">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-2 sm:gap-4 overflow-x-auto">
        {/* Coins readout */}
        <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-white border border-[#F1D9EA] font-display text-sm sm:text-base font-bold text-[#B45309] tabular-nums shrink-0 shadow-2xs">
          <span className="text-lg" aria-hidden="true">🪙</span>
          <span>Coins: {coins}</span>
        </div>

        {/* Action buttons: Dress Up + Watch Video */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              sound.playPop();
              onOpenDressUp();
            }}
            className="btn-candy flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-[#FDF2F8] border-2 border-[#F9A8D4] text-[#DB2777] font-display text-sm font-bold shadow-2xs cursor-pointer whitespace-nowrap"
          >
            <span className="text-base" aria-hidden="true">👗</span>
            <span>Dress Up</span>
          </button>

          <button
            type="button"
            onClick={() => {
              sound.playPop();
              onOpenWatchVideo();
            }}
            className="btn-candy flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-gradient-to-r from-[#EC4899] to-[#8B5CF6] text-white font-display text-sm font-bold shadow-xs cursor-pointer whitespace-nowrap"
          >
            <Film className="w-4 h-4" />
            <span>Watch +50</span>
          </button>
        </div>
      </div>
    </div>
  );
};
