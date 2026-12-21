import React, { useEffect, useState } from 'react';
import { sound } from '../../game/audio';
import { LiveLulu, LiveLuluMood } from '../LiveLulu';
import { ConfettiBurst } from '../ConfettiBurst';

interface FruitSliceProps {
  onComplete: (stars: number) => void;
}

interface FlyingFruit {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  emoji: string;
  isBomb: boolean;
  sliced: boolean;
}

const FRUITS = ['🍓', '🍌', '🥝', '🍑', '🍇'];

export const FruitSliceGame: React.FC<FruitSliceProps> = ({ onComplete }) => {
  const [fruits, setFruits] = useState<FlyingFruit[]>([]);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [mood, setMood] = useState<LiveLuluMood>('idle');
  const [isSwiping, setIsSwiping] = useState(false);
  const [done, setDone] = useState(false);

  const TARGET_SCORE = 15;

  useEffect(() => {
    if (done) return;
    const spawner = window.setInterval(() => {
      const isBomb = Math.random() < 0.22;
      setFruits((prev) => [
        ...prev.slice(-10),
        {
          id: Date.now() + Math.random(),
          x: 15 + Math.random() * 70,
          y: 102,
          vx: (Math.random() - 0.5) * 1.4,
          vy: -(3.6 + Math.random() * 1.4),
          emoji: isBomb ? '💣' : FRUITS[Math.floor(Math.random() * FRUITS.length)],
          isBomb,
          sliced: false,
        },
      ]);
    }, 850);

    const physics = window.setInterval(() => {
      setFruits((prev) =>
        prev
          .map((f) => ({
            ...f,
            x: f.x + f.vx,
            y: f.y + f.vy,
            vy: f.vy + 0.11,
          }))
          .filter((f) => f.y < 118)
      );
    }, 38);

    const timer = window.setInterval(() => {
      setTimeLeft((t) => (t <= 1 ? 0 : t - 1));
    }, 1000);

    return () => {
      window.clearInterval(spawner);
      window.clearInterval(physics);
      window.clearInterval(timer);
    };
  }, [done]);

  useEffect(() => {
    if (done) return;
    if (score >= TARGET_SCORE || timeLeft === 0) {
      setDone(true);
      setMood('dance');
      sound.playRoomWin();
      window.setTimeout(() => onComplete(score >= TARGET_SCORE ? 3 : 2), 1100);
    }
  }, [score, timeLeft, done, onComplete]);

  const sliceFruit = (id: number, isBomb: boolean) => {
    if (done) return;
    setFruits((prev) =>
      prev.map((f) => (f.id === id && !f.sliced ? { ...f, sliced: true } : f))
    );
    if (isBomb) {
      sound.playWrong();
      setScore((s) => Math.max(0, s - 2));
      setMood('shake');
      window.setTimeout(() => setMood('idle'), 600);
    } else {
      sound.playSlice();
      setScore((s) => s + 1);
      setMood('jump');
      window.setTimeout(() => setMood('idle'), 500);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4 pb-8 text-center">
      <ConfettiBurst active={done} count={32} />
      <div className="bg-white/95 rounded-3xl border-2 border-[#F1D9EA] p-5 shadow-sm space-y-4">
        <div className="flex items-center justify-between px-4 py-2 bg-[#FFF5FA] rounded-2xl border border-[#F9A8D4] font-display text-sm sm:text-base font-bold text-[#6D28D9] tabular-nums">
          <span>🍓 Sliced: {score} / {TARGET_SCORE}</span>
          <span>⏱️ {timeLeft}s</span>
        </div>

        <div className="flex items-center justify-center gap-3">
          <LiveLulu size={78} mood={mood} interactive={false} />
          <div className="text-left">
            <h2 className="font-display text-2xl font-bold text-[#6D28D9]">Fruit Slice Lulu</h2>
            <p className="text-xs sm:text-sm font-bold text-[#6E4E7D]">
              Swipe or tap strawberries, banana &amp; kiwi! Avoid bombs 💣
            </p>
          </div>
        </div>

        <div
          className="relative w-full h-80 sm:h-96 rounded-3xl bg-gradient-to-b from-[#FDF2F8] via-[#F5F3FF] to-[#FCE7F3] border-4 border-[#F9A8D4] overflow-hidden touch-none select-none shadow-inner"
          onPointerDown={() => setIsSwiping(true)}
          onPointerUp={() => setIsSwiping(false)}
          onPointerLeave={() => setIsSwiping(false)}
        >
          {fruits.map((f) =>
            f.sliced ? (
              <span
                key={f.id}
                className="pointer-events-none absolute text-3xl -translate-x-1/2 -translate-y-1/2 animate-meow-pop"
                style={{ left: `${f.x}%`, top: `${f.y}%` }}
              >
                {f.isBomb ? '💥' : '✨'}
              </span>
            ) : (
              <button
                key={f.id}
                type="button"
                onPointerDown={(e) => {
                  e.stopPropagation();
                  sliceFruit(f.id, f.isBomb);
                }}
                onPointerEnter={() => {
                  if (isSwiping) sliceFruit(f.id, f.isBomb);
                }}
                style={{ left: `${f.x}%`, top: `${f.y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full flex items-center justify-center text-4xl cursor-pointer transition-transform hover:scale-125"
                aria-label={f.isBomb ? 'Bomb' : 'Fruit'}
              >
                {f.emoji}
              </button>
            )
          )}
        </div>
      </div>
    </div>
  );
};
