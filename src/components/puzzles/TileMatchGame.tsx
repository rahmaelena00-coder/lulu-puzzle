import React, { useState } from 'react';
import { sound } from '../../game/audio';
import { LiveLulu } from '../LiveLulu';

interface TileMatchProps {
  onComplete: (stars: number) => void;
}

const TILES = ['🍓', '💖', '⭐', '🍌', '🌸'];

export const TileMatchGame: React.FC<TileMatchProps> = ({ onComplete }) => {
  const [board, setBoard] = useState<string[]>(() =>
    Array.from({ length: 12 }, () => TILES[Math.floor(Math.random() * TILES.length)])
  );
  const [matches, setMatches] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const handleSelect = (idx: number) => {
    sound.playSelect();
    if (selectedIdx === null) {
      setSelectedIdx(idx);
    } else {
      const next = [...board];
      [next[selectedIdx], next[idx]] = [next[idx], next[selectedIdx]];
      setBoard(next);
      setSelectedIdx(null);

      // Check matches
      if (next[idx] === next[(idx + 1) % 12] && next[idx] === next[(idx + 2) % 12]) {
        sound.playCorrect();
        const nextM = matches + 1;
        setMatches(nextM);
        if (nextM >= 3) {
          sound.playRoomWin();
          window.setTimeout(() => onComplete(3), 850);
        }
      }
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4 pb-8 text-center">
      <div className="bg-white/95 rounded-3xl border-2 border-[#F1D9EA] p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-center gap-3">
          <LiveLulu size={78} mood={matches >= 3 ? 'dance' : 'happy'} interactive={false} poseBadge="🍓" />
          <div className="text-left">
            <h2 className="font-display text-2xl font-bold text-[#6D28D9]">Tile Match 3</h2>
            <p className="text-xs sm:text-sm font-bold text-[#6E4E7D]">Match 3 cute tiles in a row! ({matches}/3 matches)</p>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-3 max-w-xs mx-auto">
          {board.map((tile, i) => {
            const isSelected = selectedIdx === i;
            return (
              <button
                key={i}
                type="button"
                onClick={() => handleSelect(i)}
                className={`btn-candy aspect-square rounded-2xl border-2 text-3xl flex items-center justify-center cursor-pointer transition-transform ${
                  isSelected
                    ? 'bg-[#FCE7F3] border-[#EC4899] ring-4 ring-pink-300 scale-105'
                    : 'bg-[#FFF5FA] border-[#F9A8D4] hover:scale-102'
                }`}
              >
                {tile}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
