import React, { useEffect, useState } from 'react';
import { sound } from '../../game/audio';
import { LiveLulu } from '../LiveLulu';

interface BubblePopProps {
  onComplete: (stars: number) => void;
}

interface Bubble {
  id: number;
  x: number;
  y: number;
  size: number;
  emoji: string;
}

const EMOJIS = ['🫧', '💖', '⭐', '🎈', '🌸'];

export const BubblePopGame: React.FC<BubblePopProps> = ({ onComplete }) => {
  const [bubbles, setBubbles] = useState<Bubble[]>([]);
  const [poppedCount, setPoppedCount] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [gameOver, setGameOver] = useState(false);

  useEffect(() => {
    // Generate initial bubbles
    const init: Bubble[] = Array.from({ length: 12 }, (_, i) => ({
      id: i,
      x: Math.floor(Math.random() * 80) + 10,
      y: Math.floor(Math.random() * 75) + 15,
      size: Math.floor(Math.random() * 16) + 38,
      emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
    }));
    setBubbles(init);
  }, []);

  useEffect(() => {
    if (gameOver) return;
    const timer = window.setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          window.clearInterval(timer);
          setGameOver(true);
          sound.playRoomWin();
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [gameOver]);

  const popBubble = (id: number) => {
    if (gameOver) return;
    sound.playPop();
    const nextCount = poppedCount + 1;
    setPoppedCount(nextCount);
    setBubbles((prev) => prev.filter((b) => b.id !== id));

    // Spawn replacement bubble
    const newBubble: Bubble = {
      id: Date.now() + Math.random(),
      x: Math.floor(Math.random() * 80) + 10,
      y: Math.floor(Math.random() * 75) + 15,
      size: Math.floor(Math.random() * 16) + 38,
      emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
    };
    setBubbles((prev) => [...prev, newBubble]);

    if (nextCount >= 30) {
      setGameOver(true);
      sound.playCorrect();
      window.setTimeout(() => onComplete(3), 800);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4 pb-8 text-center">
      <div className="bg-white/95 rounded-3xl border-2 border-[#F1D9EA] p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-center gap-3">
          <LiveLulu size={78} mood={gameOver ? 'dance' : 'happy'} interactive={false} poseBadge="🫧" />
          <div className="text-left">
            <h2 className="font-display text-2xl font-bold text-[#6D28D9]">Bubble Pop Lulu</h2>
            <p className="text-xs sm:text-sm font-bold text-[#6E4E7D]">Pop 30 pink bubbles in 60 seconds!</p>
          </div>
        </div>
        <div className="flex items-center justify-between px-4 py-2 bg-[#FFF5FA] rounded-2xl border border-[#F9A8D4] font-display text-base font-bold text-[#6D28D9]">
          <span>Popped: {poppedCount} / 30</span>
          <span className="tabular-nums">⏱️ {timeLeft}s</span>
        </div>

        {/* Playfield */}
        <div className="relative w-full h-80 rounded-2xl bg-gradient-to-b from-[#F5F3FF] via-[#FDF2F8] to-[#FFF5FA] border-2 border-[#E9D5FF] overflow-hidden shadow-inner">
          {bubbles.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => popBubble(b.id)}
              style={{
                left: `${b.x}%`,
                top: `${b.y}%`,
                width: `${b.size}px`,
                height: `${b.size}px`,
              }}
              className="absolute rounded-full bg-white/80 border-2 border-pink-300 shadow-md flex items-center justify-center text-xl animate-float-gentle cursor-pointer hover:scale-125 transition-transform"
            >
              {b.emoji}
            </button>
          ))}
          {gameOver && (
            <div className="absolute inset-0 bg-white/90 flex flex-col items-center justify-center p-6 animate-pop-in">
              <h3 className="font-display text-3xl font-bold text-[#6D28D9]">
                {poppedCount >= 30 ? 'Wonderful! 30 Bubbles Popped!' : 'Time Up!'}
              </h3>
              <p className="text-sm font-bold text-[#6E4E7D] mt-2">You popped {poppedCount} bubbles!</p>
              <button
                type="button"
                onClick={() => onComplete(poppedCount >= 30 ? 3 : 2)}
                className="btn-candy mt-4 px-8 py-3 rounded-full bg-gradient-to-r from-[#EC4899] to-[#8B5CF6] text-white font-display text-lg font-bold shadow-md cursor-pointer"
              >
                Continue ✨
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
