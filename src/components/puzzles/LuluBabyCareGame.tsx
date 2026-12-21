import React, { useState } from 'react';
import { sound } from '../../game/audio';
import { LiveLulu, LiveLuluMood } from '../LiveLulu';
import { ConfettiBurst } from '../ConfettiBurst';

interface BabyCareProps {
  onComplete: (stars: number) => void;
}

const TASKS = [
  { id: 'feed', label: 'Feed Milk Bottle', emoji: '🍼', speech: 'Yum yum warm milk!' },
  { id: 'diaper', label: 'Change Diaper', emoji: '🧷', speech: 'So fresh & comfy!' },
  { id: 'bath', label: 'Bubble Bath', emoji: '🛁', speech: 'Splash splash bubbles!' },
  { id: 'lullaby', label: 'Sing Lullaby', emoji: '🎵', speech: 'Sweet dreams! Zzz 💖' },
];

export const LuluBabyCareGame: React.FC<BabyCareProps> = ({ onComplete }) => {
  const [doneIds, setDoneIds] = useState<string[]>([]);
  const [mood, setMood] = useState<LiveLuluMood>('idle');
  const [speech, setSpeech] = useState('Take care of Baby Lulu! 🍼');
  const allDone = doneIds.length === TASKS.length;

  const doTask = (task: typeof TASKS[number]) => {
    if (doneIds.includes(task.id)) return;
    sound.playPop();
    sound.playPurr();
    const next = [...doneIds, task.id];
    setDoneIds(next);
    setSpeech(task.speech);
    setMood(task.id === 'lullaby' ? 'purr' : 'laugh');
    if (next.length === TASKS.length) {
      sound.playRoomWin();
      setMood('dance');
      window.setTimeout(() => onComplete(3), 1200);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4 pb-8 text-center">
      <ConfettiBurst active={allDone} count={32} />
      <div className="bg-white/95 rounded-3xl border-2 border-[#F1D9EA] p-6 shadow-sm space-y-5">
        <h2 className="font-display text-2xl font-bold text-[#6D28D9]">Lulu Baby Care</h2>
        <p className="text-sm font-bold text-[#6E4E7D]">
          Feed, change diaper, bubble bath &amp; lullaby! ({doneIds.length}/4)
        </p>

        <div className="flex justify-center py-3 bg-gradient-to-b from-[#FAF5FF] to-[#FCE7F3] rounded-3xl border-2 border-[#F9A8D4]">
          <LiveLulu
            size={156}
            mood={mood}
            dressColor="#F472B6"
            hatColor="#F472B6"
            speechText={speech}
            sparkles={allDone}
            poseBadge="🍼"
          />
        </div>

        <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
          {TASKS.map((t) => {
            const done = doneIds.includes(t.id);
            return (
              <button
                key={t.id}
                type="button"
                disabled={done}
                onClick={() => doTask(t)}
                className={`btn-candy p-4 rounded-2xl border-2 flex flex-col items-center gap-1 cursor-pointer ${
                  done
                    ? 'bg-[#ECFDF5] border-[#10B981] opacity-80'
                    : 'bg-[#FFF5FA] border-[#F9A8D4]'
                }`}
              >
                <span className="text-3xl">{done ? '💖' : t.emoji}</span>
                <span className="font-display text-sm font-bold text-[#3B1D4A]">{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
