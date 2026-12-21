import React, { useState } from 'react';
import { sound } from '../../game/audio';
import { saveLearnLevelComplete } from '../../game/learnProgress';
import { LiveLulu } from '../LiveLulu';
import { ConfettiBurst } from '../ConfettiBurst';

interface HiddenPictureProps {
  onComplete: (stars: number) => void;
}

const HIDDEN_ITEMS = [
  { id: 'heart', name: 'Heart', emoji: '💖', x: 12, y: 22 },
  { id: 'star', name: 'Star', emoji: '⭐', x: 78, y: 18 },
  { id: 'spoon', name: 'Spoon', emoji: '🥄', x: 32, y: 66 },
  { id: 'bow', name: 'Bow', emoji: '🎀', x: 84, y: 62 },
  { id: 'fish', name: 'Fish', emoji: '🐟', x: 18, y: 76 },
  { id: 'key', name: 'Key', emoji: '🔑', x: 52, y: 34 },
  { id: 'berry', name: 'Berry', emoji: '🍓', x: 64, y: 78 },
  { id: 'crown', name: 'Crown', emoji: '👑', x: 42, y: 16 },
];

const ROOM_DECOR = [
  { emoji: '🛋️', x: 48, y: 64, size: 'text-7xl' },
  { emoji: '🪴', x: 10, y: 54, size: 'text-5xl' },
  { emoji: '🛏️', x: 82, y: 46, size: 'text-6xl' },
  { emoji: '🧸', x: 66, y: 58, size: 'text-4xl' },
  { emoji: '📚', x: 24, y: 42, size: 'text-4xl' },
  { emoji: '🪑', x: 32, y: 78, size: 'text-4xl' },
];

export const HiddenPictureGame: React.FC<HiddenPictureProps> = ({ onComplete }) => {
  const [found, setFound] = useState<string[]>([]);
  const [done, setDone] = useState(false);

  const handleFind = (id: string) => {
    if (done || found.includes(id)) return;
    sound.playCorrect();
    const next = [...found, id];
    setFound(next);
    if (next.length === HIDDEN_ITEMS.length) {
      setDone(true);
      saveLearnLevelComplete(31, 1);
      sound.playRoomWin();
      window.setTimeout(() => onComplete(3), 1200);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4 pb-8 text-center">
      <ConfettiBurst active={done} count={32} />
      <div className="bg-white/95 rounded-3xl border-2 border-[#F1D9EA] p-5 shadow-sm space-y-4">
        <div className="flex items-center justify-center gap-3">
          <LiveLulu size={74} mood={done ? 'dance' : 'happy'} interactive={false} poseBadge="🔎" />
          <div className="text-left">
            <h2 className="font-display text-2xl font-bold text-[#6D28D9]">Hidden Picture Room</h2>
            <p className="text-xs sm:text-sm font-bold text-[#6E4E7D]">
              Find all 8 hidden objects in Lulu&apos;s cozy messy room! ({found.length}/8)
            </p>
          </div>
        </div>

        {/* Checklist */}
        <div className="flex flex-wrap justify-center gap-2">
          {HIDDEN_ITEMS.map((item) => {
            const isFound = found.includes(item.id);
            return (
              <span
                key={item.id}
                className={`px-2.5 py-1 rounded-xl text-xs font-bold border flex items-center gap-1 ${
                  isFound
                    ? 'bg-[#ECFDF5] border-[#10B981] text-[#059669] line-through opacity-75'
                    : 'bg-[#FFF5FA] border-[#F9A8D4] text-[#3B1D4A]'
                }`}
              >
                <span>{item.emoji}</span>
                <span>{item.name}</span>
              </span>
            );
          })}
        </div>

        {/* Messy Room Interactive Stage */}
        <div className="relative w-full h-80 sm:h-96 rounded-3xl bg-gradient-to-b from-[#FAF5FF] via-[#FDF2F8] to-[#FCE7F3] border-4 border-[#F9A8D4] overflow-hidden shadow-inner">
          {ROOM_DECOR.map((d, i) => (
            <span
              key={i}
              aria-hidden="true"
              className={`pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 opacity-55 ${d.size}`}
              style={{ left: `${d.x}%`, top: `${d.y}%` }}
            >
              {d.emoji}
            </span>
          ))}

          {HIDDEN_ITEMS.map((item) => {
            const isFound = found.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleFind(item.id)}
                style={{ left: `${item.x}%`, top: `${item.y}%` }}
                aria-label={`Find ${item.name}`}
                className={`absolute -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full flex items-center justify-center text-2xl cursor-pointer transition-all ${
                  isFound
                    ? 'bg-[#10B981]/20 ring-4 ring-[#10B981] scale-125'
                    : 'opacity-80 hover:opacity-100 hover:scale-125'
                }`}
              >
                {item.emoji}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
