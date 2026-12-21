import React, { useState } from 'react';
import { sound } from '../../game/audio';
import { saveLearnLevelComplete } from '../../game/learnProgress';
import { LiveLulu } from '../LiveLulu';
import { ConfettiBurst } from '../ConfettiBurst';

interface CrosswordProps {
  onComplete: (stars: number) => void;
}

const CLUES = [
  { id: 'cat', emoji: '🐱', hint: 'Across 1: Cute pet that says Meow', answer: 'CAT' },
  { id: 'sun', emoji: '☀️', hint: 'Across 2: Bright yellow in the sky', answer: 'SUN' },
  { id: 'dog', emoji: '🐶', hint: 'Across 3: Friendly pup that barks', answer: 'DOG' },
  { id: 'cake', emoji: '🎂', hint: 'Across 4: Sweet birthday treat', answer: 'CAKE' },
];

export const CrosswordGame: React.FC<CrosswordProps> = ({ onComplete }) => {
  const [inputs, setInputs] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  const handleChange = (id: string, answer: string, val: string) => {
    if (done) return;
    const cleaned = val.toUpperCase().replace(/[^A-Z]/g, '').slice(0, answer.length);
    const next = { ...inputs, [id]: cleaned };
    setInputs(next);
    if (cleaned === answer) {
      sound.playCorrect();
    }
    if (CLUES.every((c) => next[c.id] === c.answer)) {
      setDone(true);
      saveLearnLevelComplete(28, 1);
      sound.playRoomWin();
      window.setTimeout(() => onComplete(3), 1200);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4 pb-8 text-center">
      <ConfettiBurst active={done} count={30} />
      <div className="bg-white/95 rounded-3xl border-2 border-[#F1D9EA] p-5 sm:p-6 shadow-sm space-y-5">
        <div className="flex items-center justify-center gap-3">
          <LiveLulu size={74} mood={done ? 'dance' : 'happy'} interactive={false} poseBadge="📝" />
          <div className="text-left">
            <h2 className="font-display text-2xl font-bold text-[#6D28D9]">Crossword Simple (5×5 Clues)</h2>
            <p className="text-xs sm:text-sm font-bold text-[#6E4E7D]">
              Type each word using the cute picture clues!
            </p>
          </div>
        </div>

        <div className="space-y-3 max-w-md mx-auto">
          {CLUES.map((c) => {
            const val = inputs[c.id] || '';
            const solved = val === c.answer;
            return (
              <div
                key={c.id}
                className={`p-3.5 rounded-2xl border-2 flex items-center justify-between gap-3 ${
                  solved ? 'bg-[#ECFDF5] border-[#10B981]' : 'bg-[#FFF5FA] border-[#F9A8D4]'
                }`}
              >
                <div className="flex items-center gap-3 text-left">
                  <span className="text-3xl">{c.emoji}</span>
                  <div>
                    <p className="font-display text-sm font-bold text-[#3B1D4A]">{c.hint}</p>
                    <p className="text-xs font-bold text-[#7C3AED]">{c.answer.length} letters</p>
                  </div>
                </div>
                <input
                  type="text"
                  value={val}
                  maxLength={c.answer.length}
                  onChange={(e) => handleChange(c.id, c.answer, e.target.value)}
                  placeholder={c.answer.replace(/./g, '_')}
                  aria-label={c.hint}
                  className="w-24 sm:w-28 text-center uppercase tracking-widest font-display font-bold text-lg py-2 px-2 rounded-xl bg-white border-2 border-[#C4B5FD] text-[#6D28D9] focus:outline-none focus:border-[#EC4899]"
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
