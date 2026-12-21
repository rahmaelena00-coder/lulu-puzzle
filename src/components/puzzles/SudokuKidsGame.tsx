import React, { useState } from 'react';
import { sound } from '../../game/audio';
import { saveLearnLevelComplete } from '../../game/learnProgress';
import { LiveLulu } from '../LiveLulu';
import { ConfettiBurst } from '../ConfettiBurst';

interface SudokuProps {
  onComplete: (stars: number) => void;
}

// 4x4 cute icon Sudoku: 💖 ⭐ 🐱 🌸
const ICONS = ['💖', '⭐', '🐱', '🌸'];

const SOLUTION = [
  ['💖', '⭐', '🐱', '🌸'],
  ['🐱', '🌸', '💖', '⭐'],
  ['⭐', '💖', '🌸', '🐱'],
  ['🌸', '🐱', '⭐', '💖'],
];

const INITIAL_FIXED = [
  [true, true, false, true],
  [true, false, true, true],
  [true, true, true, false],
  [false, true, true, true],
];

export const SudokuKidsGame: React.FC<SudokuProps> = ({ onComplete }) => {
  const [board, setBoard] = useState<string[][]>(() =>
    SOLUTION.map((row, r) => row.map((cell, c) => (INITIAL_FIXED[r][c] ? cell : '')))
  );
  const [activeIcon, setActiveIcon] = useState(ICONS[0]);
  const [done, setDone] = useState(false);

  const handleCell = (r: number, c: number) => {
    if (done || INITIAL_FIXED[r][c]) return;
    if (activeIcon === SOLUTION[r][c]) {
      sound.playCorrect();
      const next = board.map((row, ri) =>
        row.map((val, ci) => (ri === r && ci === c ? activeIcon : val))
      );
      setBoard(next);
      if (next.every((row, ri) => row.every((val, ci) => val === SOLUTION[ri][ci]))) {
        setDone(true);
        saveLearnLevelComplete(29, 1);
        sound.playRoomWin();
        window.setTimeout(() => onComplete(3), 1200);
      }
    } else {
      sound.playWrong();
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4 pb-8 text-center">
      <ConfettiBurst active={done} count={30} />
      <div className="bg-white/95 rounded-3xl border-2 border-[#F1D9EA] p-5 sm:p-6 shadow-sm space-y-5">
        <div className="flex items-center justify-center gap-3">
          <LiveLulu size={74} mood={done ? 'dance' : 'happy'} interactive={false} poseBadge="🌸" />
          <div className="text-left">
            <h2 className="font-display text-2xl font-bold text-[#6D28D9]">Sudoku for Kids (4×4)</h2>
            <p className="text-xs sm:text-sm font-bold text-[#6E4E7D]">
              Every row and column has one 💖, ⭐, 🐱, and 🌸!
            </p>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-2 max-w-xs mx-auto p-3 rounded-3xl bg-[#F5F3FF] border-4 border-[#C4B5FD]">
          {board.map((row, r) =>
            row.map((cell, c) => {
              const isFixed = INITIAL_FIXED[r][c];
              return (
                <button
                  key={`${r}-${c}`}
                  type="button"
                  onClick={() => handleCell(r, c)}
                  className={`aspect-square rounded-2xl border-2 text-2xl sm:text-3xl flex items-center justify-center cursor-pointer transition-all ${
                    isFixed
                      ? 'bg-[#FDF2F8] border-[#F9A8D4] cursor-default'
                      : cell
                        ? 'bg-[#ECFDF5] border-[#10B981]'
                        : 'bg-white border-dashed border-[#8B5CF6] hover:bg-[#FCE7F3]'
                  }`}
                >
                  {cell || '?'}
                </button>
              );
            })
          )}
        </div>

        <div className="flex justify-center gap-3">
          {ICONS.map((icon) => (
            <button
              key={icon}
              type="button"
              onClick={() => { sound.playSelect(); setActiveIcon(icon); }}
              className={`btn-candy w-14 h-14 rounded-2xl border-3 text-3xl flex items-center justify-center cursor-pointer ${
                activeIcon === icon
                  ? 'bg-[#FCE7F3] border-[#EC4899] ring-4 ring-pink-300 scale-110'
                  : 'bg-white border-[#F1D9EA]'
              }`}
            >
              {icon}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
