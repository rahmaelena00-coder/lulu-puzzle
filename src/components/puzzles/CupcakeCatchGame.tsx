import React, { useEffect, useState } from 'react';
import { sound } from '../../game/audio';
import { LiveLulu } from '../LiveLulu';
import { ConfettiBurst } from '../ConfettiBurst';

interface CupcakeCatchProps {
  onComplete: (stars: number) => void;
}

interface DropItem {
  id: number;
  x: number;
  y: number;
  emoji: string;
  isBad: boolean;
}

export const CupcakeCatchGame: React.FC<CupcakeCatchProps> = ({ onComplete }) => {
  const [luluX, setLuluX] = useState(50);
  const [items, setItems] = useState<DropItem[]>([]);
  const [caught, setCaught] = useState(0);
  const [timeLeft, setTimeLeft] = useState(35);
  const [done, setDone] = useState(false);

  const TARGET = 10;

  useEffect(() => {
    if (done) return;
    const spawner = window.setInterval(() => {
      setItems((prev) => [
        ...prev.slice(-10),
        {
          id: Date.now() + Math.random(),
          x: 12 + Math.random() * 76,
          y: 0,
          emoji: Math.random() < 0.2 ? '🌧️' : ['🧁', '🍓', '🍩', '🍰'][Math.floor(Math.random() * 4)],
          isBad: Math.random() < 0.2,
        },
      ]);
    }, 950);

    const ticker = window.setInterval(() => {
      setItems((prev) => {
        const next: DropItem[] = [];
        for (const it of prev) {
          const ny = it.y + 4.5;
          if (ny >= 74 && ny <= 94 && Math.abs(it.x - luluX) < 15) {
            if (it.isBad) {
              sound.playWrong();
            } else {
              sound.playPop();
              setCaught((c) => c + 1);
            }
          } else if (ny < 100) {
            next.push({ ...it, y: ny });
          }
        }
        return next;
      });
    }, 65);

    const timer = window.setInterval(() => {
      setTimeLeft((t) => (t <= 1 ? 0 : t - 1));
    }, 1000);

    return () => {
      window.clearInterval(spawner);
      window.clearInterval(ticker);
      window.clearInterval(timer);
    };
  }, [done, luluX]);

  useEffect(() => {
    if (done) return;
    if (caught >= TARGET || timeLeft === 0) {
      setDone(true);
      sound.playRoomWin();
      window.setTimeout(() => onComplete(caught >= TARGET ? 3 : 2), 1100);
    }
  }, [caught, timeLeft, done, onComplete]);

  const moveByPointer = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const pct = ((e.clientX - rect.left) / rect.width) * 100;
    setLuluX(Math.max(12, Math.min(88, pct)));
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4 pb-8 text-center">
      <ConfettiBurst active={done} count={30} />
      <div className="bg-white/95 rounded-3xl border-2 border-[#F1D9EA] p-5 shadow-sm space-y-4">
        <div className="flex items-center justify-between px-4 py-2 bg-[#FFF5FA] rounded-2xl border border-[#F9A8D4] font-display text-sm sm:text-base font-bold text-[#6D28D9] tabular-nums">
          <span>🧁 Caught: {caught} / {TARGET}</span>
          <span>⏱️ {timeLeft}s</span>
        </div>
        <h2 className="font-display text-2xl font-bold text-[#6D28D9]">Cupcake Catch Lulu</h2>
        <p className="text-xs sm:text-sm font-bold text-[#6E4E7D]">
          Drag your finger or mouse to move Lulu and catch {TARGET} yummy cupcakes!
        </p>

        <div
          className="relative w-full h-80 rounded-3xl bg-gradient-to-b from-[#F5F3FF] via-[#FDF2F8] to-[#FCE7F3] border-2 border-[#E9D5FF] overflow-hidden touch-none select-none cursor-ew-resize"
          onPointerMove={moveByPointer}
          onPointerDown={moveByPointer}
        >
          {items.map((it) => (
            <span
              key={it.id}
              className="absolute text-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none"
              style={{ left: `${it.x}%`, top: `${it.y}%` }}
            >
              {it.emoji}
            </span>
          ))}
          <div
            className="absolute bottom-1 -translate-x-1/2 transition-[left] duration-75 pointer-events-none"
            style={{ left: `${luluX}%` }}
          >
            <LiveLulu size={86} mood={done ? 'dance' : 'happy'} interactive={false} />
          </div>
        </div>

        <div className="flex justify-center gap-4">
          <button
            type="button"
            onClick={() => setLuluX((x) => Math.max(12, x - 14))}
            className="btn-candy px-6 py-2.5 rounded-2xl bg-[#FCE7F3] border-2 border-[#F9A8D4] font-display font-bold text-[#6D28D9] cursor-pointer"
          >
            ◀ Left
          </button>
          <button
            type="button"
            onClick={() => setLuluX((x) => Math.min(88, x + 14))}
            className="btn-candy px-6 py-2.5 rounded-2xl bg-[#FCE7F3] border-2 border-[#F9A8D4] font-display font-bold text-[#6D28D9] cursor-pointer"
          >
            Right ▶
          </button>
        </div>
      </div>
    </div>
  );
};
