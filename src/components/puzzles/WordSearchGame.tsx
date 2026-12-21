import React, { useState } from 'react';
import { sound } from '../../game/audio';
import { saveLearnLevelComplete } from '../../game/learnProgress';
import { LiveLulu } from '../LiveLulu';
import { ConfettiBurst } from '../ConfettiBurst';

interface WordSearchProps {
  onComplete: (stars: number) => void;
}

const TARGET_WORDS = ['LULU', 'CAT', 'PINK', 'LOVE', 'CAKE', 'STAR'];

const GRID_LETTERS: string[][] = [
  ['L', 'U', 'L', 'U', 'Q', 'B', 'M', 'Z'],
  ['P', 'I', 'N', 'K', 'C', 'A', 'T', 'R'],
  ['X', 'C', 'A', 'K', 'E', 'D', 'F', 'G'],
  ['L', 'O', 'V', 'E', 'H', 'J', 'K', 'N'],
  ['S', 'T', 'A', 'R', 'W', 'V', 'B', 'M'],
  ['D', 'R', 'E', 'S', 'S', 'T', 'Y', 'U'],
  ['A', 'E', 'I', 'O', 'U', 'P', 'L', 'K'],
  ['M', 'N', 'B', 'V', 'C', 'X', 'Z', 'Q'],
];

const WORD_COORDS: Record<string, string[]> = {
  LULU: ['0-0', '0-1', '0-2', '0-3'],
  PINK: ['1-0', '1-1', '1-2', '1-3'],
  CAT: ['1-4', '1-5', '1-6'],
  CAKE: ['2-1', '2-2', '2-3', '2-4'],
  LOVE: ['3-0', '3-1', '3-2', '3-3'],
  STAR: ['4-0', '4-1', '4-2', '4-3'],
};

export const WordSearchGame: React.FC<WordSearchProps> = ({ onComplete }) => {
  const [foundWords, setFoundWords] = useState<string[]>([]);
  const [selectedWordCells, setSelectedWordCells] = useState<Set<string>>(new Set());
  const [done, setDone] = useState(false);

  const handleTapCell = (r: number, c: number) => {
    if (done) return;
    const key = `${r}-${c}`;
    const matched = TARGET_WORDS.find(
      (w) => !foundWords.includes(w) && WORD_COORDS[w].includes(key)
    );
    if (matched) {
      sound.playCorrect();
      const nextWords = [...foundWords, matched];
      setFoundWords(nextWords);
      setSelectedWordCells((prev) => {
        const s = new Set(prev);
        WORD_COORDS[matched].forEach((k) => s.add(k));
        return s;
      });
      if (nextWords.length === TARGET_WORDS.length) {
        setDone(true);
        saveLearnLevelComplete(27, 1);
        sound.playRoomWin();
        window.setTimeout(() => onComplete(3), 1200);
      }
    } else {
      sound.playSelect();
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4 pb-8 text-center">
      <ConfettiBurst active={done} count={30} />
      <div className="bg-white/95 rounded-3xl border-2 border-[#F1D9EA] p-5 shadow-sm space-y-4">
        <div className="flex items-center justify-center gap-3">
          <LiveLulu size={74} mood={done ? 'dance' : 'happy'} interactive={false} poseBadge="🔤" />
          <div className="text-left">
            <h2 className="font-display text-2xl font-bold text-[#6D28D9]">Word Search (8×8)</h2>
            <p className="text-xs sm:text-sm font-bold text-[#6E4E7D]">
              Tap any letter of the cute English words! ({foundWords.length}/{TARGET_WORDS.length})
            </p>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-2">
          {TARGET_WORDS.map((w) => {
            const isFound = foundWords.includes(w);
            return (
              <span
                key={w}
                className={`px-3 py-1 rounded-xl font-display text-sm font-bold border ${
                  isFound
                    ? 'bg-[#ECFDF5] border-[#10B981] text-[#059669] line-through'
                    : 'bg-[#FFF5FA] border-[#F9A8D4] text-[#6D28D9]'
                }`}
              >
                {w}
              </span>
            );
          })}
        </div>

        <div className="grid grid-cols-8 gap-1 sm:gap-1.5 max-w-sm mx-auto bg-[#F5F3FF] p-2.5 rounded-2xl border-2 border-[#DDD6FE]">
          {GRID_LETTERS.map((row, r) =>
            row.map((letter, c) => {
              const highlighted = selectedWordCells.has(`${r}-${c}`);
              return (
                <button
                  key={`${r}-${c}`}
                  type="button"
                  onClick={() => handleTapCell(r, c)}
                  className={`aspect-square rounded-lg font-display font-bold text-sm sm:text-base flex items-center justify-center cursor-pointer transition-colors ${
                    highlighted
                      ? 'bg-[#EC4899] text-white shadow-xs'
                      : 'bg-white text-[#3B1D4A] hover:bg-[#FCE7F3]'
                  }`}
                >
                  {letter}
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
