import React, { useMemo, useState } from 'react';
import { sound } from '../../game/audio';
import { loadLearnProgress, saveLearnLevelComplete } from '../../game/learnProgress';
import { LiveLulu } from '../LiveLulu';
import { ConfettiBurst } from '../ConfettiBurst';

interface SpotDiffProps {
  onComplete: (stars: number) => void;
}

const SCENE_ICONS = ['🌸', '🐱', '🎀', '🍰', '⭐', '🦋', '🍓', '💖', '👑'];

export const SpotDiffLevelsGame: React.FC<SpotDiffProps> = ({ onComplete }) => {
  const [level, setLevel] = useState(() => Math.min(10, (loadLearnProgress()[30] || 0) + 1));
  const [found, setFound] = useState<number[]>([]);
  const [done, setDone] = useState(false);

  const { leftGrid, rightGrid, diffIndices } = useMemo(() => {
    const left = Array.from({ length: 9 }, (_, i) => SCENE_ICONS[(i + level) % SCENE_ICONS.length]);
    const diffs = [
      (level + 0) % 9,
      (level + 2) % 9,
      (level + 4) % 9,
      (level + 5) % 9,
      (level + 7) % 9,
    ];
    const right = left.map((icon, idx) =>
      diffs.includes(idx) ? SCENE_ICONS[(SCENE_ICONS.indexOf(icon) + 3) % SCENE_ICONS.length] : icon
    );
    return { leftGrid: left, rightGrid: right, diffIndices: diffs };
  }, [level]);

  const handleTap = (idx: number) => {
    if (done || found.includes(idx)) return;
    if (diffIndices.includes(idx)) {
      sound.playCorrect();
      const next = [...found, idx];
      setFound(next);
      if (next.length >= 5) {
        setDone(true);
        saveLearnLevelComplete(30, level);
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
      <div className="bg-white/95 rounded-3xl border-2 border-[#F1D9EA] p-5 shadow-sm space-y-4">
        <div className="flex items-center justify-center gap-3">
          <LiveLulu size={74} mood={done ? 'dance' : 'happy'} interactive={false} poseBadge="👀" />
          <div className="text-left">
            <h2 className="font-display text-2xl font-bold text-[#6D28D9]">
              Spot the Difference · Level {level}/10
            </h2>
            <p className="text-xs sm:text-sm font-bold text-[#6E4E7D]">
              Tap all 5 differences on the right scene! ({found.length}/5 found)
            </p>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-1.5">
          {Array.from({ length: 10 }, (_, i) => i + 1).map((lv) => (
            <button
              key={lv}
              type="button"
              onClick={() => {
                sound.playSelect();
                setLevel(lv);
                setFound([]);
                setDone(false);
              }}
              className={`w-8 h-8 rounded-xl text-xs font-bold cursor-pointer border ${
                level === lv ? 'bg-[#EC4899] text-white border-[#EC4899]' : 'bg-[#FFF5FA] text-[#6D28D9] border-[#F1D9EA]'
              }`}
            >
              {lv}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mx-auto">
          <div className="rounded-2xl bg-[#FFF5FA] border-2 border-[#F9A8D4] p-3">
            <p className="text-xs font-extrabold text-[#DB2777] mb-2">Scene A</p>
            <div className="grid grid-cols-3 gap-2">
              {leftGrid.map((icon, idx) => (
                <div
                  key={idx}
                  className="aspect-square rounded-xl bg-white border border-pink-200 flex items-center justify-center text-3xl"
                >
                  {icon}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-[#F5F3FF] border-2 border-[#C4B5FD] p-3">
            <p className="text-xs font-extrabold text-[#7C3AED] mb-2">Scene B (Tap Differences!)</p>
            <div className="grid grid-cols-3 gap-2">
              {rightGrid.map((icon, idx) => {
                const isFound = found.includes(idx);
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleTap(idx)}
                    className={`aspect-square rounded-xl border-2 flex items-center justify-center text-3xl cursor-pointer transition-all ${
                      isFound
                        ? 'bg-[#ECFDF5] border-[#10B981] ring-2 ring-emerald-300 scale-105'
                        : 'bg-white border-purple-200 hover:bg-[#FCE7F3]'
                    }`}
                  >
                    {icon}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
