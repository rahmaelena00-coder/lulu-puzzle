import React, { useState } from 'react';
import { sound } from '../../game/audio';
import { LuluSvg } from '../LuluSvg';

interface ColorMatchProps {
  onComplete: (stars: number) => void;
}

const SHADES = [
  { id: 'pink', color: '#EC4899', name: 'Pink' },
  { id: 'purple', color: '#8B5CF6', name: 'Purple' },
  { id: 'green', color: '#10B981', name: 'Mint Green' },
  { id: 'yellow', color: '#F59E0B', name: 'Sunny Yellow' },
];

export const ColorMatchDressGame: React.FC<ColorMatchProps> = ({ onComplete }) => {
  const [target] = useState(SHADES[0]);
  const [solved, setSolved] = useState(false);

  const handlePick = (shade: typeof SHADES[0]) => {
    sound.playSelect();
    if (shade.id === target.id) {
      sound.playCorrect();
      setSolved(true);
      window.setTimeout(() => onComplete(3), 850);
    } else {
      sound.playWrong();
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4 pb-8 text-center">
      <div className="bg-white/95 rounded-3xl border-2 border-[#F1D9EA] p-6 shadow-sm space-y-5">
        <h2 className="font-display text-2xl font-bold text-[#6D28D9]">Color Match Dress</h2>
        <p className="text-sm font-bold text-[#6E4E7D]">Match the color shade to Lulu&apos;s dress!</p>

        <div className="flex justify-center -my-2">
          <LuluSvg mood={solved ? 'celebrate' : 'happy'} size={140} />
        </div>

        <div className="flex justify-center gap-4">
          {SHADES.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => handlePick(s)}
              style={{ backgroundColor: s.color }}
              className="btn-candy w-14 h-14 rounded-2xl border-4 border-white shadow-md cursor-pointer hover:scale-110 transition-transform"
              aria-label={s.name}
            />
          ))}
        </div>
        {solved && <p className="font-display font-bold text-emerald-600 text-lg">Perfect match!</p>}
      </div>
    </div>
  );
};
