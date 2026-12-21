import React, { useState } from 'react';
import { sound } from '../../game/audio';
import { LiveLulu, LiveLuluMood } from '../LiveLulu';
import { ConfettiBurst } from '../ConfettiBurst';

interface DoctorProps {
  onComplete: (stars: number) => void;
}

const STEPS = [
  { id: 'temp', label: 'Check Temperature', emoji: '🌡️', speech: 'Warm forehead! Check me!' },
  { id: 'heart', label: 'Use Stethoscope', emoji: '🩺', speech: 'Thump-thump! Sounds great!' },
  { id: 'med', label: 'Give Strawberry Medicine', emoji: '💊', speech: 'Yummy sweet medicine!' },
  { id: 'band', label: 'Add Heart Bandage', emoji: '🩹', speech: 'All better! Thank you! 💖' },
];

export const LuluDoctorGame: React.FC<DoctorProps> = ({ onComplete }) => {
  const [stepIdx, setStepIdx] = useState(0);
  const [mood, setMood] = useState<LiveLuluMood>('shake');
  const [done, setDone] = useState(false);

  const handleCare = (idx: number) => {
    if (done || idx !== stepIdx) return;
    sound.playPop();
    sound.playGiggle();
    setMood(idx >= 2 ? 'happy' : 'jump');
    if (idx + 1 >= STEPS.length) {
      setDone(true);
      setMood('dance');
      sound.playRoomWin();
      window.setTimeout(() => onComplete(3), 1200);
    } else {
      setStepIdx(idx + 1);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4 pb-8 text-center">
      <ConfettiBurst active={done} count={30} />
      <div className="bg-white/95 rounded-3xl border-2 border-[#F1D9EA] p-6 shadow-sm space-y-5">
        <h2 className="font-display text-2xl font-bold text-[#6D28D9]">Lulu Doctor Clinic</h2>
        <p className="text-sm font-bold text-[#6E4E7D]">
          Help Lulu feel better! Step {Math.min(stepIdx + 1, 4)} of 4
        </p>

        <div className="flex justify-center py-3 bg-gradient-to-b from-[#ECFEFF] to-[#FFF5FA] rounded-3xl border-2 border-[#F9A8D4]">
          <LiveLulu
            size={180}
            mood={mood}
            dressColor="#F472B6"
            hatColor="#F472B6"
            sparkles={done}
            poseBadge="🩺"
            speechText={done ? 'All better! 🌟' : STEPS[stepIdx].speech}
          />
        </div>

        <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
          {STEPS.map((st, idx) => {
            const completed = done || idx < stepIdx;
            const current = !done && idx === stepIdx;
            return (
              <button
                key={st.id}
                type="button"
                disabled={!current}
                onClick={() => handleCare(idx)}
                className={`btn-candy p-3.5 rounded-2xl border-2 flex flex-col items-center gap-1 cursor-pointer transition-all ${
                  completed
                    ? 'bg-[#ECFDF5] border-[#10B981] opacity-80'
                    : current
                      ? 'bg-[#FCE7F3] border-[#EC4899] ring-4 ring-pink-200 animate-pulse'
                      : 'bg-gray-50 border-gray-200 opacity-50 cursor-not-allowed'
                }`}
              >
                <span className="text-3xl">{completed ? '✅' : st.emoji}</span>
                <span className="font-display text-xs font-bold text-[#3B1D4A]">{st.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
