import React, { useEffect, useState } from 'react';
import { sound } from '../../game/audio';
import { LiveLulu } from '../LiveLulu';
import { ConfettiBurst } from '../ConfettiBurst';

interface Jigsaw12Props {
  onComplete: (stars: number) => void;
}

const TOTAL = 12;
const EMOJI_ART = ['🌸', '🐸', '💖', '⭐', '🐱', '🎀', '🍰', '🦋', '🍓', '🌈', '👑', '✨'];

function createShuffled(): number[] {
  const arr = Array.from({ length: TOTAL }, (_, i) => i);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  if (arr.every((v, i) => v === i)) {
    [arr[0], arr[1]] = [arr[1], arr[0]];
  }
  return arr;
}

export const Jigsaw12Game: React.FC<Jigsaw12Props> = ({ onComplete }) => {
  const [tiles, setTiles] = useState<number[]>(() => createShuffled());
  const [selected, setSelected] = useState<number | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const [solved, setSolved] = useState(false);

  useEffect(() => {
    if (solved) return;
    const t = window.setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => window.clearInterval(t);
  }, [solved]);

  const correctCount = tiles.filter((v, i) => v === i).length;

  const handleTap = (idx: number) => {
    if (solved) return;
    sound.playSelect();
    if (selected === null) {
      setSelected(idx);
      return;
    }
    if (selected === idx) {
      setSelected(null);
      return;
    }
    const next = [...tiles];
    [next[selected], next[idx]] = [next[idx], next[selected]];
    setTiles(next);
    setSelected(null);
    sound.playSnap();

    if (next.every((v, i) => v === i)) {
      setSolved(true);
      sound.playRoomWin();
      window.setTimeout(() => onComplete(elapsed <= 60 ? 3 : 2), 1100);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4 pb-8 text-center">
      <ConfettiBurst active={solved} count={32} />
      <div className="bg-white/95 rounded-3xl border-2 border-[#F1D9EA] p-5 shadow-sm space-y-4">
        <div className="flex items-center justify-between px-4 py-2 bg-[#FFF5FA] rounded-2xl border border-[#F9A8D4] font-display text-sm sm:text-base font-bold text-[#6D28D9] tabular-nums">
          <span>🧩 Placed: {correctCount} / 12</span>
          <span>⏱️ {elapsed}s</span>
        </div>

        <div className="flex items-center justify-center gap-3">
          <LiveLulu size={78} mood={solved ? 'dance' : 'happy'} interactive={false} />
          <div className="text-left">
            <h2 className="font-display text-2xl font-bold text-[#6D28D9]">Lulu Jigsaw 12-Piece</h2>
            <p className="text-xs sm:text-sm font-bold text-[#6E4E7D]">
              Tap two tiles to swap them into order 1 to 12!
            </p>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-2 sm:gap-2.5 max-w-md mx-auto">
          {tiles.map((pieceId, idx) => {
            const isRight = pieceId === idx;
            const isSel = selected === idx;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleTap(idx)}
                className={`btn-candy aspect-square rounded-2xl border-3 flex flex-col items-center justify-center cursor-pointer transition-all shadow-xs ${
                  isSel
                    ? 'bg-[#FCE7F3] border-[#EC4899] ring-4 ring-pink-300 scale-105'
                    : isRight
                      ? 'bg-[#ECFDF5] border-[#10B981]'
                      : 'bg-[#F5F3FF] border-[#C4B5FD]'
                }`}
              >
                <span className="text-2xl sm:text-3xl leading-none">{EMOJI_ART[pieceId]}</span>
                <span className="font-display text-xs font-bold text-[#3B1D4A] mt-1">{pieceId + 1}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
