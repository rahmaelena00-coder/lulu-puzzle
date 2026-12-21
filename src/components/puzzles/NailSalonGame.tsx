import React, { useState } from 'react';
import { sound } from '../../game/audio';
import { LiveLulu } from '../LiveLulu';
import { ConfettiBurst } from '../ConfettiBurst';

interface NailSalonProps {
  onComplete: (stars: number) => void;
}

const COLORS = ['#F43F5E', '#EC4899', '#8B5CF6', '#38BDF8', '#F59E0B', '#10B981'];
const STICKERS = ['💖', '⭐', '🌸', '🎀', '🦋'];

export const NailSalonGame: React.FC<NailSalonProps> = ({ onComplete }) => {
  const [polish, setPolish] = useState(COLORS[1]);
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
      window.setTimeout(() => onComplete(3), 1100);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4 pb-8 text-center">
      <ConfettiBurst active={done} count={30} />
      <div className="bg-white/95 rounded-3xl border-2 border-[#F1D9EA] p-6 shadow-sm space-y-5">
        <div className="flex justify-center">
          <LiveLulu
            size={128}
            mood={done ? 'dance' : 'happy'}
            dressColor="#F472B6"
            hatColor="#F472B6"
            sparkles={done}
            poseBadge="💅"
            speechText={done ? 'So shiny! 💅' : 'Paint my nails!'}
          />
        </div>
        <h2 className="font-display text-2xl font-bold text-[#6D28D9]">Nail Salon Lulu</h2>
        <p className="text-sm font-bold text-[#6E4E7D]">
          Choose nail polish color and add 4 cute stickers! ({stickers.length}/4)
        </p>

        {/* Live painted paw */}
        <div className="w-56 h-44 mx-auto rounded-3xl bg-gradient-to-b from-[#FFF5FA] to-[#FAF5FF] border-4 border-[#F9A8D4] shadow-inner flex flex-col items-center justify-center relative p-3">
          <div className="flex items-end justify-center gap-2.5">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className="w-9 rounded-t-full rounded-b-2xl border-2 border-[#5B4B66]/30 flex flex-col items-center justify-start pt-1.5 shadow-sm transition-all"
                style={{
                  height: i === 1 || i === 2 ? '84px' : '70px',
                  backgroundColor: '#E5DFEC',
                }}
              >
                <span
                  className="w-6 h-7 rounded-t-full rounded-b-md border border-white/70 shadow-inner transition-colors flex items-center justify-center text-xs"
                  style={{ backgroundColor: polish }}
                >
                  {stickers[i] || ''}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Colors */}
        <div className="flex flex-wrap justify-center gap-3">
          {COLORS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => {
                sound.playSelect();
                setPolish(c);
              }}
              style={{ backgroundColor: c }}
              className={`w-11 h-11 rounded-full border-3 border-white shadow-md cursor-pointer transition-transform ${
                polish === c ? 'ring-4 ring-[#8B5CF6] scale-110' : ''
              }`}
              aria-label={`Polish ${c}`}
            />
          ))}
        </div>

        {/* Stickers */}
        {!done && (
          <div className="flex flex-wrap justify-center gap-3">
            {STICKERS.map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => addSticker(st)}
                className="btn-candy w-12 h-12 rounded-2xl bg-white border-2 border-[#F9A8D4] text-2xl flex items-center justify-center shadow-xs cursor-pointer"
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
