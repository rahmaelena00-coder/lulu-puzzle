import React, { useState } from 'react';
import { sound } from '../../game/audio';
import { LiveLulu, LiveLuluMood } from '../LiveLulu';
import { ConfettiBurst } from '../ConfettiBurst';

interface DentistProps {
  onComplete: (stars: number) => void;
}

const INITIAL_TEETH = [
  { id: 0, dirty: true, cavity: false },
  { id: 1, dirty: true, cavity: true },
  { id: 2, dirty: true, cavity: false },
  { id: 3, dirty: true, cavity: true },
  { id: 4, dirty: true, cavity: false },
  { id: 5, dirty: true, cavity: false },
];

export const LuluDentistGame: React.FC<DentistProps> = ({ onComplete }) => {
  const [teeth, setTeeth] = useState(INITIAL_TEETH);
  const [tool, setTool] = useState<'brush' | 'polish'>('brush');
  const [mood, setMood] = useState<LiveLuluMood>('idle');
  const [done, setDone] = useState(false);

  const cleanCount = teeth.filter((t) => !t.dirty && !t.cavity).length;

  const handleTooth = (id: number) => {
    if (done) return;
    setTeeth((prev) => {
      const next = prev.map((t) => {
        if (t.id !== id) return t;
        if (tool === 'brush' && t.dirty) {
          sound.playPop();
          setMood('happy');
          return { ...t, dirty: false };
        }
        if (tool === 'polish' && t.cavity) {
          sound.playSnap();
          setMood('laugh');
          return { ...t, cavity: false };
        }
        sound.playSelect();
        return t;
      });
      if (next.every((t) => !t.dirty && !t.cavity)) {
        setDone(true);
        setMood('dance');
        sound.playRoomWin();
        window.setTimeout(() => onComplete(3), 1100);
      }
      return next;
    });
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4 pb-8 text-center">
      <ConfettiBurst active={done} count={30} />
      <div className="bg-white/95 rounded-3xl border-2 border-[#F1D9EA] p-6 shadow-sm space-y-5">
        <div className="flex justify-center">
          <LiveLulu
            size={132}
            mood={mood}
            dressColor="#F472B6"
            hatColor="#F472B6"
            sparkles={done}
            poseBadge="🪥"
            speechText={done ? 'Sparkly smile! 😁' : 'Brush & fix my teeth!'}
          />
        </div>
        <h2 className="font-display text-2xl font-bold text-[#6D28D9]">Lulu Dentist</h2>
        <p className="text-sm font-bold text-[#6E4E7D]">
          Use Brush for yellow spots &amp; Fix Tool for cavities! ({cleanCount}/6 sparkling)
        </p>

        {/* Cute Mouth Row */}
        <div className="max-w-md mx-auto rounded-[2.5rem] bg-gradient-to-b from-[#FB7185] to-[#F43F5E] p-5 border-4 border-[#F9A8D4] shadow-inner">
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5 bg-[#9F1239]/25 p-3 rounded-3xl">
            {teeth.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => handleTooth(t.id)}
                className={`btn-candy h-16 rounded-2xl border-2 border-white flex flex-col items-center justify-center shadow-md cursor-pointer transition-colors ${
                  t.dirty ? 'bg-[#FEF08A]' : 'bg-white'
                }`}
              >
                <span className="text-2xl">{t.cavity ? '🦠' : t.dirty ? '🫧' : '✨'}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex justify-center gap-3">
          <button
            type="button"
            onClick={() => { sound.playSelect(); setTool('brush'); }}
            className={`btn-candy px-6 py-3 rounded-2xl font-display font-bold cursor-pointer ${
              tool === 'brush' ? 'bg-[#EC4899] text-white shadow-md' : 'bg-[#FFF5FA] text-[#6E4E7D] border-2 border-[#F1D9EA]'
            }`}
          >
            🪥 Toothbrush
          </button>
          <button
            type="button"
            onClick={() => { sound.playSelect(); setTool('polish'); }}
            className={`btn-candy px-6 py-3 rounded-2xl font-display font-bold cursor-pointer ${
              tool === 'polish' ? 'bg-[#8B5CF6] text-white shadow-md' : 'bg-[#FFF5FA] text-[#6E4E7D] border-2 border-[#F1D9EA]'
            }`}
          >
            ✨ Cavity Fixer
          </button>
        </div>
      </div>
    </div>
  );
};
