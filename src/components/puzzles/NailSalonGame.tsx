import React, { useState } from 'react';
import { sound } from '../../game/audio';

interface NailSalonProps {
  onComplete: (stars: number) => void;
}

const COLORS = ['#F43F5E', '#EC4899', '#8B5CF6', '#38BDF8', '#F59E0B'];
const STICKERS = ['💖', '⭐', '🌸', '🎀'];

export const NailSalonGame: React.FC<NailSalonProps> = ({ onComplete }) => {
  const [polish, setPolish] = useState(COLORS[0]);
  const [stickers, setStickers] = useState<string[]>([]);
  const [done, setDone] = useState(false);

  const addSticker = (s: string) => {
    if (done) return;
    sound.playPop();
    const next = [...stickers, s];
    setStickers(next);
    if (next.length >= 4) {
      sound.playRoomWin();
      setDone(true);
      window.setTimeout(() => onComplete(3), 850);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4 pb-8 text-center">
      <div className="bg-white/95 rounded-3xl border-2 border-[#F1D9EA] p-6 shadow-sm space-y-5">
        <h2 className="font-display text-2xl font-bold text-[#6D28D9]">Lulu Nail Salon</h2>
        <p className="text-sm font-bold text-[#6E4E7D]">Choose nail polish color and cute stickers! ({stickers.length}/4)</p>

        {/* Paw illustration */}
        <div className="w-40 h-40 mx-auto rounded-3xl bg-[#FFF5FA] border-4 border-[#F9A8D4] shadow-inner flex flex-col items-center justify-center relative">
          <span className="text-6xl">🐾</span>
          <div className="absolute inset-x-2 bottom-3 flex justify-center gap-2">
            {stickers.map((st, i) => (
              <span key={i} className="text-xl animate-pop-in">{st}</span>
            ))}
          </div>
        </div>

        {/* Colors */}
        <div className="flex justify-center gap-3">
          {COLORS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => { sound.playSelect(); setPolish(c); }}
              style={{ backgroundColor: c }}
              className={`w-10 h-10 rounded-full border-2 border-white shadow-md cursor-pointer ${
                polish === c ? 'ring-4 ring-pink-400 scale-110' : ''
              }`}
            />
          ))}
        </div>

        {/* Stickers */}
        {!done && (
          <div className="flex justify-center gap-3">
            {STICKERS.map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => addSticker(st)}
                className="btn-candy w-12 h-12 rounded-2xl bg-white border-2 border-[#F9A8D4] text-2xl flex items-center justify-center shadow-xs cursor-pointer hover:scale-110"
              >
                {st}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
