import React, { useState } from 'react';
import { sound } from '../../game/audio';
import { LiveLulu, LiveLuluMood } from '../LiveLulu';
import { ConfettiBurst } from '../ConfettiBurst';

interface PetSalonGameProps {
  onComplete: (stars: number) => void;
}

type SalonStep = 'shampoo' | 'wash' | 'dry' | 'brush' | 'done';

const STEP_META: Record<SalonStep, { label: string; speech: string; hint: string; btn: string }> = {
  shampoo: {
    label: 'Step 1 of 4: Shampoo',
    speech: 'Ooh, soapy bubbles! 🫧',
    hint: 'Tap Lulu or the button to add bubbly shampoo!',
    btn: 'Apply Shampoo 🫧',
  },
  wash: {
    label: 'Step 2 of 4: Rinse',
    speech: 'Warm shower time! 🚿',
    hint: 'Rinse away all the soapy bubbles!',
    btn: 'Rinse Water 🚿',
  },
  dry: {
    label: 'Step 3 of 4: Towel Dry',
    speech: 'Cozy warm towel! 🧺',
    hint: 'Dry Lulu with a fluffy pink towel!',
    btn: 'Dry With Towel 🧺',
  },
  brush: {
    label: 'Step 4 of 4: Brush Fur',
    speech: 'So soft & fluffy! 💖',
    hint: 'Brush Lulu’s tabby fur until it sparkles!',
    btn: 'Brush Fluffy Fur 🖌️',
  },
  done: {
    label: 'Sparkling Clean!',
    speech: 'Meow! I feel amazing! 🌟',
    hint: 'Lulu is fresh, fluffy, and ready to dance!',
    btn: 'Sparkling Clean! 🌟',
  },
};

export const PetSalonGame: React.FC<PetSalonGameProps> = ({ onComplete }) => {
  const [step, setStep] = useState<SalonStep>('shampoo');
  const [mood, setMood] = useState<LiveLuluMood>('idle');

  const meta = STEP_META[step];

  const handleStep = () => {
    if (step === 'shampoo') {
      sound.playPop();
      sound.playGiggle();
      setMood('laugh');
      setStep('wash');
      window.setTimeout(() => setMood('idle'), 750);
    } else if (step === 'wash') {
      sound.playPop();
      setMood('jump');
      setStep('dry');
      window.setTimeout(() => setMood('idle'), 750);
    } else if (step === 'dry') {
      sound.playPurr();
      setMood('purr');
      setStep('brush');
      window.setTimeout(() => setMood('idle'), 900);
    } else if (step === 'brush') {
      sound.playRoomWin();
      sound.playMeow();
      setMood('dance');
      setStep('done');
      window.setTimeout(() => onComplete(3), 1300);
    }
  };

  const renderOverlay = () => {
    if (step === 'wash') {
      return (
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-full">
          {[14, 30, 48, 66, 82].map((left, i) => (
            <span
              key={i}
              className="absolute top-2 text-2xl animate-bubble-drift"
              style={{ left: `${left}%`, animationDelay: `${i * 0.25}s`, '--bd': '1.6s' } as React.CSSProperties}
            >
              🫧
            </span>
          ))}
        </div>
      );
    }
    if (step === 'dry') {
      return (
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-full">
          {[18, 36, 54, 72].map((left, i) => (
            <span
              key={i}
              className="absolute top-0 text-xl animate-water-drop"
              style={{ left: `${left}%`, animationDelay: `${i * 0.18}s` }}
            >
              💧
            </span>
          ))}
        </div>
      );
    }
    if (step === 'brush') {
      return (
        <div className="pointer-events-none absolute inset-0 flex items-end justify-center pb-3">
          <span className="text-3xl animate-pulse">🧺✨</span>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4 pb-8 text-center">
      <ConfettiBurst active={step === 'done'} count={32} />

      <div className="bg-white/95 rounded-3xl border-2 border-[#F1D9EA] p-6 shadow-sm space-y-5">
        <div className="inline-block px-4 py-1 rounded-full bg-[#F5F3FF] border border-[#DDD6FE] text-xs font-extrabold text-[#7C3AED]">
          {meta.label}
        </div>
        <h2 className="font-display text-2xl font-bold text-[#6D28D9]">Pet Salon Lulu</h2>
        <p className="text-sm font-bold text-[#6E4E7D]">{meta.hint}</p>

        {/* Live Animated Interactive Lulu in Tub */}
        <div className="relative max-w-sm mx-auto rounded-[2.5rem] bg-gradient-to-b from-[#ECFEFF] via-[#FDF2F8] to-[#FCE7F3] border-4 border-[#F9A8D4] p-6 flex flex-col items-center justify-center shadow-inner">
          <LiveLulu
            size={195}
            mood={mood}
            dressColor="#F472B6"
            hatColor="#F472B6"
            speechText={meta.speech}
            sparkles={step === 'done' || step === 'brush'}
            poseBadge={step === 'shampoo' ? '🧴' : step === 'wash' ? '🫧' : step === 'dry' ? '🧺' : step === 'brush' ? '🖌️' : '🌟'}
            overlay={renderOverlay()}
            onTapZone={() => {
              if (step !== 'done') handleStep();
            }}
          />
          <p className="text-xs font-bold text-[#7C3AED] mt-2">
            Tap Lulu&apos;s cheeks to giggle, belly to purr, or use the button!
          </p>
        </div>

        <button
          type="button"
          onClick={handleStep}
          disabled={step === 'done'}
          className="btn-candy px-9 py-3.5 rounded-full bg-gradient-to-r from-[#EC4899] to-[#8B5CF6] text-white font-display text-lg font-bold shadow-md cursor-pointer disabled:opacity-75"
        >
          {meta.btn}
        </button>
      </div>
    </div>
  );
};
