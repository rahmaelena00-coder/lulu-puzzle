import React, { useMemo, useState } from 'react';
import { sound } from '../../game/audio';
import { loadLearnProgress, saveLearnLevelComplete } from '../../game/learnProgress';
import { LiveLulu } from '../LiveLulu';
import { ConfettiBurst } from '../ConfettiBurst';

interface MazeProps {
  onComplete: (stars: number) => void;
}

// 5x5 (easy) to 7x7 (hard) generated solvable mazes for 10 levels
function buildMaze(level: number): { grid: number[][]; size: number } {
  const size = level <= 4 ? 5 : level <= 7 ? 6 : 7;
  // 0 = open, 1 = wall
  const grid: number[][] = Array.from({ length: size }, () => Array(size).fill(1));

  // Carve deterministic guaranteed path using level seed
  let r = 0;
  let c = 0;
  grid[r][c] = 0;
  let seed = level * 9301 + 49297;
  const rand = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };

  while (r < size - 1 || c < size - 1) {
    if (r === size - 1) c += 1;
    else if (c === size - 1) r += 1;
    else if (rand() < 0.5) r += 1;
    else c += 1;
    grid[r][c] = 0;
  }

  // Open extra friendly branches so it feels like a playful maze
  for (let i = 0; i < size; i++) {
    for (let j = 0; j < size; j++) {
      if (grid[i][j] === 1 && rand() < (level <= 3 ? 0.42 : 0.32)) {
        grid[i][j] = 0;
      }
    }
  }
  grid[0][0] = 0;
  grid[size - 1][size - 1] = 0;
  return { grid, size };
}

export const MazeGame: React.FC<MazeProps> = ({ onComplete }) => {
  const [level, setLevel] = useState(() => Math.min(10, (loadLearnProgress()[24] || 0) + 1));
  const { grid, size } = useMemo(() => buildMaze(level), [level]);
  const [pos, setPos] = useState<{ r: number; c: number }>({ r: 0, c: 0 });
  const [won, setWon] = useState(false);

  const selectLevel = (lv: number) => {
    sound.playSelect();
    setLevel(lv);
    setPos({ r: 0, c: 0 });
    setWon(false);
  };

  const tryMove = (nr: number, nc: number) => {
    if (won) return;
    if (nr < 0 || nc < 0 || nr >= size || nc >= size) return;
    if (grid[nr][nc] === 1) {
      sound.playWrong();
      return;
    }
    const dist = Math.abs(nr - pos.r) + Math.abs(nc - pos.c);
    if (dist !== 1) return;
    sound.playPop();
    setPos({ r: nr, c: nc });
    if (nr === size - 1 && nc === size - 1) {
      setWon(true);
      sound.playRoomWin();
      saveLearnLevelComplete(24, level);
      window.setTimeout(() => onComplete(3), 1100);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4 pb-8 text-center">
      <ConfettiBurst active={won} count={30} />
      <div className="bg-white/95 rounded-3xl border-2 border-[#F1D9EA] p-5 shadow-sm space-y-4">
        <div className="flex items-center justify-center gap-3">
          <LiveLulu size={78} mood={won ? 'dance' : 'happy'} interactive={false} />
          <div className="text-left">
            <h2 className="font-display text-2xl font-bold text-[#6D28D9]">Lulu Mazes · Level {level}/10</h2>
            <p className="text-xs sm:text-sm font-bold text-[#6E4E7D]">
              Tap next path tiles or arrows to guide Lulu home 🏠!
            </p>
          </div>
        </div>

        {/* Level selector */}
        <div className="flex flex-wrap justify-center gap-1.5">
          {Array.from({ length: 10 }, (_, i) => i + 1).map((lv) => (
            <button
              key={lv}
              type="button"
              onClick={() => selectLevel(lv)}
              className={`w-8 h-8 rounded-xl text-xs font-bold cursor-pointer border ${
                level === lv
                  ? 'bg-[#EC4899] text-white border-[#EC4899]'
                  : 'bg-[#FFF5FA] text-[#6D28D9] border-[#F1D9EA]'
              }`}
            >
              {lv}
            </button>
          ))}
        </div>

        {/* Maze Grid */}
        <div
          className="grid gap-1.5 max-w-sm mx-auto p-3 rounded-3xl bg-[#F5F3FF] border-4 border-[#C4B5FD]"
          style={{ gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))` }}
        >
          {grid.map((row, r) =>
            row.map((cell, c) => {
              const isLulu = pos.r === r && pos.c === c;
              const isHome = r === size - 1 && c === size - 1;
              return (
                <button
                  key={`${r}-${c}`}
                  type="button"
                  onClick={() => tryMove(r, c)}
                  className={`aspect-square rounded-xl flex items-center justify-center text-xl sm:text-2xl cursor-pointer transition-colors ${
                    cell === 1
                      ? 'bg-[#C4B5FD]/70 cursor-not-allowed'
                      : isLulu
                        ? 'bg-[#FCE7F3] border-2 border-[#EC4899]'
                        : isHome
                          ? 'bg-[#ECFDF5] border-2 border-[#10B981]'
                          : 'bg-white hover:bg-[#FDF2F8]'
                  }`}
                >
                  {isLulu ? '🐱' : isHome ? '🏠' : cell === 1 ? '🌸' : ''}
                </button>
              );
            })
          )}
        </div>

        {/* Touch Arrow Pad */}
        <div className="flex flex-col items-center gap-1.5">
          <button
            type="button"
            onClick={() => tryMove(pos.r - 1, pos.c)}
            className="btn-candy w-12 h-11 rounded-2xl bg-[#FCE7F3] border-2 border-[#F9A8D4] font-bold text-lg cursor-pointer"
          >
            ▲
          </button>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => tryMove(pos.r, pos.c - 1)}
              className="btn-candy w-12 h-11 rounded-2xl bg-[#FCE7F3] border-2 border-[#F9A8D4] font-bold text-lg cursor-pointer"
            >
              ◀
            </button>
            <button
              type="button"
              onClick={() => tryMove(pos.r + 1, pos.c)}
              className="btn-candy w-12 h-11 rounded-2xl bg-[#FCE7F3] border-2 border-[#F9A8D4] font-bold text-lg cursor-pointer"
            >
              ▼
            </button>
            <button
              type="button"
              onClick={() => tryMove(pos.r, pos.c + 1)}
              className="btn-candy w-12 h-11 rounded-2xl bg-[#FCE7F3] border-2 border-[#F9A8D4] font-bold text-lg cursor-pointer"
            >
              ▶
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
