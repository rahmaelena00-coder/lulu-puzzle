import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { sound } from '../../game/audio';
import { LuluPhotoCard } from '../LuluPhotoCard';

interface CookingGameProps {
  onComplete: (stars: number) => void;
}

const INGREDIENTS = [
  { id: 'flour', name: 'Flour', emoji: '🌾' },
  { id: 'milk', name: 'Milk', emoji: '🥛' },
  { id: 'strawberry', name: 'Strawberries', emoji: '🍓' },
  { id: 'sugar', name: 'Sweet Sugar', emoji: '🍬' },
  { id: 'butter', name: 'Butter', emoji: '🧈' },
];

export const CookingGame: React.FC<CookingGameProps> = ({ onComplete }) => {
  const [bowl, setBowl] = useState<string[]>([]);
  const [step, setStep] = useState<'mix' | 'bake' | 'decorate' | 'done'>('mix');
  const [message, setMessage] = useState('Step 1: Tap all 5 yummy ingredients to add them to Lulu’s mixing bowl!');

  const addIngredient = (name: string) => {
    if (step !== 'mix') return;
    if (bowl.includes(name)) return;
    sound.playPop();
    const next = [...bowl, name];
    setBowl(next);
    if (next.length === 5) {
      setMessage('All 5 ingredients added! Tap "Bake Cake" to put it in the oven.');
    } else {
      setMessage(`Added ingredient (${next.length}/5)`);
    }
  };

  const handleBake = () => {
    if (bowl.length < 5 || step !== 'mix') return;
    sound.playCorrect();
    setStep('bake');
    setMessage('Cake is baking in the warm oven...');
    window.setTimeout(() => {
      sound.playSnap();
      setStep('decorate');
      setMessage('Step 3: Tap to decorate the cake with fresh strawberry cream!');
    }, 1200);
  };

  const handleDecorate = () => {
    if (step !== 'decorate') return;
    sound.playRoomWin();
    setStep('done');
    setMessage('Cake Ready! Delicious strawberry cake baked & decorated for Lulu!');
    window.setTimeout(() => onComplete(3), 1000);
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4 pb-8 text-center">
      <div className="bg-white/95 rounded-3xl border-2 border-[#F1D9EA] p-6 shadow-sm space-y-5">
        <div className="flex justify-center -my-2">
          <LuluPhotoCard activity="cooking" size={130} />
        </div>
        <h2 className="font-display text-2xl font-bold text-[#6D28D9]">Cooking With Lulu</h2>
        <p className="text-sm font-bold text-[#6E4E7D]">{message}</p>

        {/* Mixing bowl / Cake Display */}
        <div className="relative w-48 h-48 mx-auto rounded-full bg-gradient-to-b from-[#FCE7F3] to-[#FBCFE8] border-4 border-[#EC4899] shadow-inner flex flex-col items-center justify-center p-3">
          <span className="text-5xl mb-1">
            {step === 'done' ? '🎂' : step === 'bake' ? '🔥' : '🥣'}
          </span>
          <div className="flex flex-wrap items-center justify-center gap-1.5 min-h-[36px]">
            {step === 'mix' && (
              <span className="px-3 py-1 rounded-full bg-white text-xs font-bold text-[#3B1D4A] shadow-xs">
                Ingredients: ({bowl.length}/5)
              </span>
            )}
            {step === 'bake' && <span className="text-xs font-bold text-[#92400E]">Baking in oven...</span>}
            {step === 'decorate' && <span className="text-xs font-bold text-[#DB2777]">Adding cream & strawberries!</span>}
            {step === 'done' && <span className="text-xs font-bold text-[#10B981]">Cake Ready! 🌟</span>}
          </div>
        </div>

        {/* 5 Ingredient Buttons */}
        {step === 'mix' && (
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {INGREDIENTS.map((ing) => {
              const added = bowl.includes(ing.name);
              return (
                <button
                  key={ing.id}
                  type="button"
                  disabled={added}
                  onClick={() => addIngredient(ing.name)}
                  className={`btn-candy px-4 py-3 rounded-2xl border-2 text-sm font-bold flex items-center gap-2 cursor-pointer ${
                    added
                      ? 'bg-gray-100 border-gray-300 opacity-50 cursor-not-allowed'
                      : 'bg-[#FFF5FA] border-[#F9A8D4] text-[#3B1D4A]'
                  }`}
                >
                  <span className="text-2xl">{ing.emoji}</span>
                  <span>{ing.name}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Action Buttons */}
        <div className="pt-2 flex items-center justify-center gap-3">
          {bowl.length === 5 && step === 'mix' && (
            <button
              type="button"
              onClick={handleBake}
              className="btn-candy px-8 py-3.5 rounded-full bg-gradient-to-r from-[#EC4899] to-[#8B5CF6] text-white font-display text-lg font-bold shadow-md cursor-pointer"
            >
              Bake Cake 🎂
            </button>
          )}

          {step === 'decorate' && (
            <button
              type="button"
              onClick={handleDecorate}
              className="btn-candy px-8 py-3.5 rounded-full bg-gradient-to-r from-[#10B981] to-[#059669] text-white font-display text-lg font-bold shadow-md cursor-pointer"
            >
              Decorate Cake ✨
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
