import React, { useState } from 'react';
import { Check, X } from 'lucide-react';
import { sound } from '../game/audio';
import { LiveLulu } from './LiveLulu';

interface DressUpModalProps {
  isOpen: boolean;
  onClose: () => void;
  coins: number;
  onUpdateCoins: (newCoins: number) => void;
}

interface OutfitItem {
  id: string;
  name: string;
  price: number;
  icon: string;
}

const HATS: OutfitItem[] = [
  { id: 'frog-pink', name: 'Classic Pink Frog Hat', price: 0, icon: '🐸' },
  { id: 'frog-lavender', name: 'Lavender Frog Hat', price: 50, icon: '💜' },
  { id: 'frog-mint', name: 'Mint Green Frog Hat', price: 50, icon: '🌿' },
  { id: 'frog-gold', name: 'Sunny Gold Frog Crown', price: 100, icon: '👑' },
];

const DRESSES: OutfitItem[] = [
  { id: 'dress-pink', name: 'Pink Frog Dress', price: 0, icon: '👗' },
  { id: 'dress-purple', name: 'Purple Velvet Dress', price: 60, icon: '💜' },
  { id: 'dress-sky', name: 'Sky Blue Dress', price: 60, icon: '🦋' },
  { id: 'dress-rainbow', name: 'Rainbow Sparkle Dress', price: 120, icon: '🌈' },
];

export const DressUpModal: React.FC<DressUpModalProps> = ({
  isOpen,
  onClose,
  coins,
  onUpdateCoins,
}) => {
  const [activeTab, setActiveTab] = useState<'hats' | 'dresses'>('hats');
  const [equippedHat, setEquippedHat] = useState<string>('frog-pink');
  const [equippedDress, setEquippedDress] = useState<string>('dress-pink');
  const [ownedHats, setOwnedHats] = useState<string[]>(['frog-pink']);
  const [ownedDresses, setOwnedDresses] = useState<string[]>(['dress-pink']);
  const [notice, setNotice] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleBuyOrEquipHat = (hat: OutfitItem) => {
    sound.playSelect();
    if (ownedHats.includes(hat.id)) {
      setEquippedHat(hat.id);
      setNotice(`Equipped ${hat.name}!`);
    } else if (coins >= hat.price) {
      sound.playCorrect();
      onUpdateCoins(coins - hat.price);
      setOwnedHats([...ownedHats, hat.id]);
      setEquippedHat(hat.id);
      setNotice(`Unlocked & equipped ${hat.name}!`);
    } else {
      sound.playWrong();
      setNotice(`Need ${hat.price} coins! Watch videos to get +50 coins.`);
    }
    window.setTimeout(() => setNotice(null), 2400);
  };

  const handleBuyOrEquipDress = (dress: OutfitItem) => {
    sound.playSelect();
    if (ownedDresses.includes(dress.id)) {
      setEquippedDress(dress.id);
      setNotice(`Equipped ${dress.name}!`);
    } else if (coins >= dress.price) {
      sound.playCorrect();
      onUpdateCoins(coins - dress.price);
      setOwnedDresses([...ownedDresses, dress.id]);
      setEquippedDress(dress.id);
      setNotice(`Unlocked & equipped ${dress.name}!`);
    } else {
      sound.playWrong();
      setNotice(`Need ${dress.price} coins! Watch videos to get +50 coins.`);
    }
    window.setTimeout(() => setNotice(null), 2400);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#3B1D4A]/50 px-4 py-6"
      role="dialog"
      aria-modal="true"
      aria-label="Lulu Dress Up Closet"
    >
      <div className="w-full max-w-lg bg-white rounded-3xl border-4 border-[#F9A8D4] shadow-2xl overflow-hidden animate-pop-in flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#FDF2F8] border-b border-[#F1D9EA]">
          <div className="flex items-center gap-2">
            <span className="text-2xl" aria-hidden="true">👗</span>
            <h2 className="font-display text-2xl font-bold text-[#6D28D9]">
              Lulu&apos;s Dress Up Closet
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              sound.playPop();
              onClose();
            }}
            aria-label="Close dress up"
            className="btn-candy w-10 h-10 rounded-xl bg-white border border-[#F1D9EA] flex items-center justify-center text-[#3B1D4A] cursor-pointer"
          >
            <X className="w-5 h-5 text-[#DB2777]" />
          </button>
        </div>

        {/* Closet Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {/* Live Lulu Preview */}
          <div className="flex flex-col items-center justify-center bg-gradient-to-b from-[#FFF5FA] to-[#FAF5FF] rounded-2xl border-2 border-[#F1D9EA] p-4">
            <div className="my-1">
              <LiveLulu
                size={156}
                mood={notice?.includes('Unlocked') ? 'dance' : 'happy'}
                hatColor={
                  equippedHat === 'frog-lavender'
                    ? '#A78BFA'
                    : equippedHat === 'frog-mint'
                      ? '#34D399'
                      : equippedHat === 'frog-gold'
                        ? '#FBBF24'
                        : '#F472B6'
                }
                dressColor={
                  equippedDress === 'dress-purple'
                    ? '#8B5CF6'
                    : equippedDress === 'dress-sky'
                      ? '#38BDF8'
                      : equippedDress === 'dress-rainbow'
                        ? '#EC4899'
                        : '#F472B6'
                }
                sparkles={equippedDress === 'dress-rainbow' || equippedHat === 'frog-gold'}
                speechText={notice || 'Try on outfits! 👗'}
              />
            </div>
            <div className="mt-2 flex flex-wrap justify-center items-center gap-2 text-xs font-bold text-[#7C3AED]">
              <span className="px-3 py-1 rounded-full bg-white border border-[#E9D5FF] shadow-xs">
                Hat: {HATS.find((h) => h.id === equippedHat)?.name}
              </span>
              <span className="px-3 py-1 rounded-full bg-white border border-[#E9D5FF] shadow-xs">
                Outfit: {DRESSES.find((d) => d.id === equippedDress)?.name}
              </span>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 border-b border-[#F1D9EA] pb-3">
            <button
              type="button"
              onClick={() => {
                sound.playPop();
                setActiveTab('hats');
              }}
              className={`flex-1 py-2.5 rounded-xl font-display text-base font-bold transition-colors cursor-pointer ${
                activeTab === 'hats'
                  ? 'bg-[#EC4899] text-white shadow-sm'
                  : 'bg-[#FFF5FA] text-[#6E4E7D] border border-[#F1D9EA]'
              }`}
            >
              Frog Hats &amp; Crowns
            </button>
            <button
              type="button"
              onClick={() => {
                sound.playPop();
                setActiveTab('dresses');
              }}
              className={`flex-1 py-2.5 rounded-xl font-display text-base font-bold transition-colors cursor-pointer ${
                activeTab === 'dresses'
                  ? 'bg-[#EC4899] text-white shadow-sm'
                  : 'bg-[#FFF5FA] text-[#6E4E7D] border border-[#F1D9EA]'
              }`}
            >
              Frog Dresses
            </button>
          </div>

          {/* Items Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {activeTab === 'hats' &&
              HATS.map((hat) => {
                const owned = ownedHats.includes(hat.id);
                const equipped = equippedHat === hat.id;
                return (
                  <button
                    key={hat.id}
                    type="button"
                    onClick={() => handleBuyOrEquipHat(hat)}
                    className={`btn-candy flex items-center justify-between p-3.5 rounded-2xl border-2 text-left cursor-pointer transition-all ${
                      equipped
                        ? 'bg-[#FCE7F3] border-[#EC4899] ring-2 ring-pink-300 shadow-sm'
                        : 'bg-white border-[#F1D9EA] hover:border-[#F472B6]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-3xl" aria-hidden="true">{hat.icon}</span>
                      <div>
                        <p className="font-display text-sm font-bold text-[#3B1D4A]">{hat.name}</p>
                        <p className="text-xs font-bold text-[#7C3AED]">
                          {owned ? (equipped ? 'Equipped' : 'Owned') : `🪙 ${hat.price} coins`}
                        </p>
                      </div>
                    </div>
                    {equipped && <Check className="w-5 h-5 text-[#EC4899]" />}
                  </button>
                );
              })}

            {activeTab === 'dresses' &&
              DRESSES.map((dress) => {
                const owned = ownedDresses.includes(dress.id);
                const equipped = equippedDress === dress.id;
                return (
                  <button
                    key={dress.id}
                    type="button"
                    onClick={() => handleBuyOrEquipDress(dress)}
                    className={`btn-candy flex items-center justify-between p-3.5 rounded-2xl border-2 text-left cursor-pointer transition-all ${
                      equipped
                        ? 'bg-[#FCE7F3] border-[#EC4899] ring-2 ring-pink-300 shadow-sm'
                        : 'bg-white border-[#F1D9EA] hover:border-[#F472B6]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-3xl" aria-hidden="true">{dress.icon}</span>
                      <div>
                        <p className="font-display text-sm font-bold text-[#3B1D4A]">{dress.name}</p>
                        <p className="text-xs font-bold text-[#7C3AED]">
                          {owned ? (equipped ? 'Equipped' : 'Owned') : `🪙 ${dress.price} coins`}
                        </p>
                      </div>
                    </div>
                    {equipped && <Check className="w-5 h-5 text-[#EC4899]" />}
                  </button>
                );
              })}
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-[#FDF2F8] border-t border-[#F1D9EA] flex items-center justify-between">
          <span className="text-sm font-bold text-[#B45309] tabular-nums">
            🪙 Coins available: {coins}
          </span>
          <button
            type="button"
            onClick={() => {
              sound.playPop();
              onClose();
            }}
            className="btn-candy px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#EC4899] to-[#8B5CF6] text-white font-display text-sm font-bold shadow-sm cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
