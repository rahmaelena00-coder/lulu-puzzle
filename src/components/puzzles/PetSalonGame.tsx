import React, { useState } from 'react';
import { sound } from '../../game/audio';
import { LuluPhotoCard } from '../LuluPhotoCard';

interface PetSalonGameProps {
  onComplete: (stars: number) => void;
}

type SalonStep = 'shampoo' | 'wash' | 'dry' | 'brush' | 'done';

export const PetSalonGame: React.FC<PetSalonGameProps> = ({ onComplete }) => {
  const [step, setStep] = useState<SalonStep>('shampoo');
  const [message, setMessage] = useState('Step 1: Tap Lulu to apply soapy shampoo bubbles!');

  const handleStep = () => {
    if (step === 'shampoo') {
      sound.playPop();
      setStep('wash');
      setMessage('Step 2: Tap Lulu with warm water shower to rinse!');
    } else if (step === 'wash') {
      sound.playPop();
      setStep('dry');
      setMessage('Step 3: Tap Lulu with cozy warm towel to dry!');
    } else if (step === 'dry') {
      sound.playPop();
      setStep('brush');
      setMessage('Step 4: Tap Lulu with gentle brush for fluffy fur!');
    } else if (step === 'brush') {
      sound.playRoomWin();
      setStep('done');
      setMessage('Lulu is sparkling clean and fluffy!');
      window.setTimeout(() => onComplete(3), 850);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4 pb-8 text-center">
      <div className="bg-white/95 rounded-3xl border-2 border-[#F1D9EA] p-6 shadow-sm space-y-5">
        <h2 className="font-display text-2xl font-bold text-[#6D28D9]">Pet Salon Lulu</h2>
        <p className="text-sm font-bold text-[#6E4E7D]">{message}</p>

        <button
          type="button"
          onClick={handleStep}
          disabled={step === 'done'}
          className="relative inline-block p-4 rounded-full bg-[#FFF5FA] border-4 border-[#F9A8D4] shadow-md hover:scale-105 transition-transform cursor-pointer"
        >
          <LuluPhotoCard activity="pet" size={150} />
          {step === 'shampoo' && (
            <span className="absolute inset-0 flex items-center justify-center text-4xl bg-blue-100/60 rounded-full animate-pulse">
              🫧🫧🫧
            </span>
          )}
          {step === 'wash' && (
            <span className="absolute inset-0 flex items-center justify-center text-4xl bg-cyan-100/60 rounded-full animate-pulse">
              🚿💧🚿
            </span>
          )}
          {step === 'dry' && (
            <span className="absolute inset-0 flex items-center justify-center text-4xl bg-amber-100/60 rounded-full animate-pulse">
              🧺✨
            </span>
          )}
          {step === 'brush' && (
            <span className="absolute inset-0 flex items-center justify-center text-4xl bg-pink-100/60 rounded-full animate-pulse">
              🖌️💖
            </span>
          )}
        </button>

        <div>
          <button
            type="button"
            onClick={handleStep}
            disabled={step === 'done'}
            className="btn-candy px-8 py-3.5 rounded-full bg-gradient-to-r from-[#EC4899] to-[#8B5CF6] text-white font-display text-lg font-bold shadow-md cursor-pointer"
          >
            {step === 'shampoo' && 'Apply Shampoo 🫧'}
            {step === 'wash' && 'Rinse Water 🚿'}
            {step === 'dry' && 'Dry With Towel 🧺'}
            {step === 'brush' && 'Brush Fluffy Fur 🖌️'}
            {step === 'done' && 'Sparkling Clean! 🌟'}
          </button>
        </div>
      </div>
    </div>
  );
};
