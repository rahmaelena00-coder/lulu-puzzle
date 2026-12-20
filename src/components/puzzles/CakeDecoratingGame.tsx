import React, { useState } from 'react';
import { sound } from '../../game/audio';

interface CakeDecoProps {
  onComplete: (stars: number) => void;
}

export const CakeDecoratingGame: React.FC<CakeDecoProps> = ({ onComplete }) => {
  const [toppings, setToppings] = useState<string[]>([]);
  const [done, setDone] = useState(false);

  const addTopping = (emoji: string) => {
    if (done) return;
    sound.playPop();
    const next = [...toppings, emoji];
    setToppings(next);
    if (next.length >= 5) {
      sound.playRoomWin();
      setDone(true);
      window.setTimeout(() => onComplete(3), 850);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4 pb-8 text-center">
      <div className="bg-white/95 rounded-3xl border-2 border-[#F1D9EA] p-6 shadow-sm space-y-5">
        <h2 className="font-display text-2xl font-bold text-[#6D28D9]">Cake Decorating</h2>
        <p className="text-sm font-bold text-[#6E4E7D]">Tap toppings to decorate Lulu&apos;s cake! ({toppings.length}/5)</p>

        {/* Cake display */}
        <div className="relative w-48 h-48 mx-auto rounded-3xl bg-gradient-to-b from-[#FCE7F3] to-[#FBCFE8] border-4 border-[#EC4899] shadow-inner flex flex-col items-center justify-center">
          <span className="text-5xl">🎂</span>
          <div className="absolute inset-x-4 bottom-4 flex flex-wrap justify-center gap-1.5 min-h-[32px]">
            {toppings.map((t, i) => (
              <span key={i} className="text-2xl animate-pop-in">{t}</span>
            ))}
          </div>
        </div>

        {!done && (
          <div className="flex justify-center gap-3">
            {['🍓', '🍒', '🕯️', '⭐', '🫐', '🌸'].map((emoji) => (
              <button
                key={emoji}
                type="button"
                onClick={() => addTopping(emoji)}
                className="btn-candy w-12 h-12 rounded-2xl bg-white border-2 border-[#F9A8D4] text-2xl flex items-center justify-center shadow-xs cursor-pointer hover:scale-110"
              >
                {emoji}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
