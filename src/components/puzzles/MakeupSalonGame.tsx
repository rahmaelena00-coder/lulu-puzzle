import React, { useState } from 'react';
import { sound } from '../../game/audio';
import { LuluPhotoCard } from '../LuluPhotoCard';

interface MakeupGameProps {
  onComplete: (stars: number) => void;
}

const LIPSTICKS = ['#F43F5E', '#EC4899', '#D946EF', '#FB7185'];
const BLUSHES = ['#F9A8D4', '#F472B6', '#FDA4AF', '#FBCFE8'];
const EYESHADOWS = ['#C084FC', '#818CF8', '#38BDF8', '#F472B6'];

export const MakeupSalonGame: React.FC<MakeupGameProps> = ({ onComplete }) => {
  const [lipstick, setLipstick] = useState(LIPSTICKS[0]);
  const [blush, setBlush] = useState(BLUSHES[0]);
  const [eyeshadow, setEyeshadow] = useState(EYESHADOWS[0]);
  const [done, setDone] = useState(false);

  const handleFinish = () => {
    sound.playRoomWin();
    setDone(true);
    window.setTimeout(() => onComplete(3), 850);
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4 pb-8 text-center">
      <div className="bg-white/95 rounded-3xl border-2 border-[#F1D9EA] p-6 shadow-sm space-y-5">
        <div className="flex justify-center -my-2 relative">
          <LuluPhotoCard activity="makeup" size={140} />
        </div>
        <h2 className="font-display text-2xl font-bold text-[#6D28D9]">Lulu Makeup Salon</h2>
        <p className="text-sm font-bold text-[#6E4E7D]">Choose lipstick, blush, and eyeshadow colors for Lulu!</p>

        {/* Color pickers */}
        <div className="space-y-4 max-w-md mx-auto bg-[#FFF5FA] p-4 rounded-2xl border border-[#F9A8D4]">
          <div>
            <p className="text-xs font-bold text-[#7C3AED] mb-2">💄 Choose Lipstick</p>
            <div className="flex justify-center gap-3">
              {LIPSTICKS.map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => { sound.playSelect(); setLipstick(color); }}
                  style={{ backgroundColor: color }}
                  className={`w-10 h-10 rounded-full border-2 border-white shadow-md cursor-pointer ${
                    lipstick === color ? 'ring-4 ring-pink-400 scale-110' : ''
                  }`}
                />
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-bold text-[#7C3AED] mb-2">🌸 Choose Rosy Blush</p>
            <div className="flex justify-center gap-3">
              {BLUSHES.map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => { sound.playSelect(); setBlush(color); }}
                  style={{ backgroundColor: color }}
                  className={`w-10 h-10 rounded-full border-2 border-white shadow-md cursor-pointer ${
                    blush === color ? 'ring-4 ring-pink-400 scale-110' : ''
                  }`}
                />
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-bold text-[#7C3AED] mb-2">✨ Choose Eyeshadow</p>
            <div className="flex justify-center gap-3">
              {EYESHADOWS.map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => { sound.playSelect(); setEyeshadow(color); }}
                  style={{ backgroundColor: color }}
                  className={`w-10 h-10 rounded-full border-2 border-white shadow-md cursor-pointer ${
                    eyeshadow === color ? 'ring-4 ring-purple-400 scale-110' : ''
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={handleFinish}
          className="btn-candy px-8 py-3.5 rounded-full bg-gradient-to-r from-[#EC4899] to-[#8B5CF6] text-white font-display text-lg font-bold shadow-md cursor-pointer"
        >
          Finish Makeup 💄
        </button>
      </div>
    </div>
  );
};
