import React, { useState } from 'react';
import { Camera } from 'lucide-react';
import { sound } from '../../game/audio';
import { LiveLulu } from '../LiveLulu';
import { ConfettiBurst } from '../ConfettiBurst';

interface BarbieLuluProps {
  onComplete: (stars: number) => void;
}

const OUTFITS = [
  { name: 'Pink Princess', color: '#EC4899', hat: '#F472B6' },
  { name: 'Lavender Dream', color: '#8B5CF6', hat: '#A78BFA' },
  { name: 'Sky Fairy', color: '#0EA5E9', hat: '#38BDF8' },
  { name: 'Mint Blossom', color: '#10B981', hat: '#34D399' },
  { name: 'Sunny Star', color: '#F59E0B', hat: '#FBBF24' },
  { name: 'Cherry Pop', color: '#F43F5E', hat: '#FB7185' },
  { name: 'Peach Glow', color: '#F97316', hat: '#FB923C' },
  { name: 'Orchid Spark', color: '#D946EF', hat: '#E879F9' },
  { name: 'Ice Blue', color: '#06B6D4', hat: '#67E8F9' },
  { name: 'Royal Plum', color: '#7E22CE', hat: '#C084FC' },
];

const BarbieSvg: React.FC<{ dressColor: string; size?: number }> = ({ dressColor, size = 148 }) => (
  <svg viewBox="0 0 180 250" width={size} height={Math.round((size * 250) / 180)} className="animate-lulu-bounce overflow-visible">
    <ellipse cx="90" cy="238" rx="44" ry="9" fill="rgba(109,40,217,0.14)" />
    {/* Blonde flowing hair */}
    <path d="M52 54 C44 100, 46 138, 56 154 C68 144, 112 144, 124 154 C134 138, 136 100, 128 54 C124 22, 56 22, 52 54 Z" fill="#FDE047" stroke="#A16207" strokeWidth="2.5" />
    {/* Legs */}
    <rect x="74" y="196" width="12" height="36" rx="6" fill="#FDE6D2" stroke="#9A6B50" strokeWidth="2" />
    <rect x="94" y="196" width="12" height="36" rx="6" fill="#FDE6D2" stroke="#9A6B50" strokeWidth="2" />
    {/* Shoes */}
    <ellipse cx="80" cy="232" rx="10" ry="6" fill={dressColor} stroke="#5B4B66" strokeWidth="2" />
    <ellipse cx="100" cy="232" rx="10" ry="6" fill={dressColor} stroke="#5B4B66" strokeWidth="2" />
    {/* Gown Dress */}
    <path d="M68 112 L112 112 L144 202 Q90 216 36 202 Z" fill={dressColor} stroke="#5B4B66" strokeWidth="2.8" strokeLinejoin="round" style={{ transition: 'fill 260ms ease' }} />
    <path d="M74 122 L106 122 L126 196 Q90 204 54 196 Z" fill="rgba(255,255,255,0.22)" />
    <path d="M68 112 Q90 124 112 112" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
    {/* Arms */}
    <path d="M68 116 L46 154" stroke="#FDE6D2" strokeWidth="10" strokeLinecap="round" />
    <path d="M112 116 L134 154" stroke="#FDE6D2" strokeWidth="10" strokeLinecap="round" />
    {/* Head */}
    <ellipse cx="90" cy="70" rx="28" ry="30" fill="#FDE6D2" stroke="#9A6B50" strokeWidth="2.4" />
    {/* Bangs */}
    <path d="M62 66 Q76 42 118 58 Q106 36 90 36 Q68 36 62 66 Z" fill="#FDE047" stroke="#A16207" strokeWidth="2" />
    {/* Cute Face */}
    <g className="animate-blink">
      <circle cx="80" cy="72" r="4" fill="#3B1D4A" />
      <circle cx="100" cy="72" r="4" fill="#3B1D4A" />
      <circle cx="78.8" cy="70.5" r="1.4" fill="#FFFFFF" />
      <circle cx="98.8" cy="70.5" r="1.4" fill="#FFFFFF" />
    </g>
    <ellipse cx="72" cy="80" rx="5" ry="3" fill="#F9A8D4" opacity="0.7" />
    <ellipse cx="108" cy="80" rx="5" ry="3" fill="#F9A8D4" opacity="0.7" />
    <path d="M84 84 Q90 90 96 84" fill="none" stroke="#EC4899" strokeWidth="2.5" strokeLinecap="round" />
    {/* Sparkle Tiara */}
    <path d="M74 44 L82 32 L90 41 L98 32 L106 44 Z" fill="#FBBF24" stroke="#B45309" strokeWidth="1.6" />
  </svg>
);

export const BarbieLuluDressUp: React.FC<BarbieLuluProps> = ({ onComplete }) => {
  const [barbieIdx, setBarbieIdx] = useState(0);
  const [luluIdx, setLuluIdx] = useState(0);
  const [tab, setTab] = useState<'barbie' | 'lulu'>('barbie');
  const [flash, setFlash] = useState(false);
  const [photoTaken, setPhotoTaken] = useState(false);

  const isMatch = barbieIdx === luluIdx;

  const handlePhoto = () => {
    sound.playSnap();
    sound.playRoomWin();
    setFlash(true);
    window.setTimeout(() => setFlash(false), 260);
    setPhotoTaken(true);
    window.setTimeout(() => onComplete(3), 1300);
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4 pb-8 text-center">
      <ConfettiBurst active={photoTaken} count={32} />
      {flash && <div className="fixed inset-0 bg-white z-[90] pointer-events-none opacity-85" />}

      <div className="bg-white/95 rounded-3xl border-2 border-[#F1D9EA] p-5 shadow-sm space-y-4">
        <h2 className="font-display text-2xl font-bold text-[#6D28D9]">Barbie + Lulu Dress Up</h2>
        <p className="text-sm font-bold text-[#6E4E7D]">
          Pick from 10 matching dresses each, then snap a cute photo!
        </p>

        {/* Stage */}
        <div className="relative rounded-3xl bg-gradient-to-b from-[#FFF5FA] via-[#FAF5FF] to-[#FCE7F3] border-4 border-[#F9A8D4] px-4 py-5 flex items-end justify-center gap-4 sm:gap-8 shadow-inner">
          <div className="flex flex-col items-center">
            <BarbieSvg dressColor={OUTFITS[barbieIdx].color} size={128} />
            <span className="mt-1 px-3 py-0.5 rounded-full bg-white border border-pink-200 text-xs font-bold text-[#DB2777]">
              {OUTFITS[barbieIdx].name}
            </span>
          </div>
          <div className="flex flex-col items-center">
            <LiveLulu
              size={140}
              mood={photoTaken ? 'dance' : isMatch ? 'laugh' : 'happy'}
              dressColor={OUTFITS[luluIdx].color}
              hatColor={OUTFITS[luluIdx].hat}
              sparkles={isMatch || photoTaken}
              speechText={photoTaken ? 'Say Cheese! 📸' : isMatch ? 'Twinsies! 💖' : null}
            />
            <span className="mt-1 px-3 py-0.5 rounded-full bg-white border border-purple-200 text-xs font-bold text-[#7C3AED]">
              {OUTFITS[luluIdx].name}
            </span>
          </div>
        </div>

        {/* Character Tabs */}
        <div className="flex justify-center gap-2 max-w-sm mx-auto">
          <button
            type="button"
            onClick={() => { sound.playSelect(); setTab('barbie'); }}
            className={`btn-candy flex-1 py-2.5 rounded-2xl font-display font-bold cursor-pointer ${
              tab === 'barbie' ? 'bg-[#EC4899] text-white' : 'bg-[#FFF5FA] text-[#6E4E7D] border border-[#F1D9EA]'
            }`}
          >
            👸 Barbie (10 Dresses)
          </button>
          <button
            type="button"
            onClick={() => { sound.playSelect(); setTab('lulu'); }}
            className={`btn-candy flex-1 py-2.5 rounded-2xl font-display font-bold cursor-pointer ${
              tab === 'lulu' ? 'bg-[#8B5CF6] text-white' : 'bg-[#FFF5FA] text-[#6E4E7D] border border-[#F1D9EA]'
            }`}
          >
            🐱 Lulu (10 Dresses)
          </button>
        </div>

        {/* 10 Dress Swatches */}
        <div className="grid grid-cols-5 gap-2.5 max-w-md mx-auto">
          {OUTFITS.map((o, i) => {
            const active = tab === 'barbie' ? barbieIdx === i : luluIdx === i;
            return (
              <button
                key={o.name}
                type="button"
                onClick={() => {
                  sound.playPop();
                  if (tab === 'barbie') setBarbieIdx(i);
                  else setLuluIdx(i);
                }}
                style={{ backgroundColor: o.color }}
                className={`btn-candy h-12 rounded-2xl border-2 border-white text-white font-display font-bold text-xs shadow-sm cursor-pointer ${
                  active ? 'ring-4 ring-[#6D28D9] scale-105' : ''
                }`}
                aria-label={o.name}
              >
                {i + 1}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          disabled={photoTaken}
          onClick={handlePhoto}
          className="btn-candy inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#EC4899] to-[#8B5CF6] text-white font-display text-lg font-bold shadow-md cursor-pointer"
        >
          <Camera className="w-5 h-5" />
          <span>{photoTaken ? 'Cute Photo Saved!' : 'Take Matching Photo!'}</span>
        </button>
      </div>
    </div>
  );
};
