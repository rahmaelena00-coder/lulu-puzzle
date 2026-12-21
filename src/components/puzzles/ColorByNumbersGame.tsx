import React, { useState } from 'react';
import { sound } from '../../game/audio';
import { saveLearnLevelComplete } from '../../game/learnProgress';
import { LiveLulu } from '../LiveLulu';
import { ConfettiBurst } from '../ConfettiBurst';

interface ColorByNumbersProps {
  onComplete: (stars: number) => void;
}

const PALETTE = [
  { num: 1, name: 'Pink', color: '#F472B6' },
  { num: 2, name: 'Purple', color: '#A78BFA' },
  { num: 3, name: 'Yellow', color: '#FDE047' },
  { num: 4, name: 'Mint', color: '#6EE7B7' },
];

const ZONES = [
  { id: 'hat', label: '1', target: 1, d: 'M60 96 C60 40, 140 40, 140 96 Z', tx: 100, ty: 72 },
  { id: 'earL', label: '1', target: 1, d: 'M62 56 A18 18 0 1 0 62 55.9 Z', tx: 68, ty: 44 },
  { id: 'earR', label: '1', target: 1, d: 'M122 56 A18 18 0 1 0 122 55.9 Z', tx: 132, ty: 44 },
  { id: 'face', label: '2', target: 2, d: 'M56 128 A44 38 0 1 0 144 128 A44 38 0 1 0 56 128 Z', tx: 100, ty: 132 },
  { id: 'dress', label: '4', target: 4, d: 'M68 164 L132 164 L148 228 L52 228 Z', tx: 100, ty: 198 },
  { id: 'star', label: '3', target: 3, d: 'M100 178 L108 194 L124 196 L112 206 L115 222 L100 214 L85 222 L88 206 L76 196 L92 194 Z', tx: 100, ty: 205 },
];

export const ColorByNumbersGame: React.FC<ColorByNumbersProps> = ({ onComplete }) => {
  const [selectedNum, setSelectedNum] = useState(1);
  const [filled, setFilled] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  const handleZone = (zoneId: string, target: number) => {
    if (done || filled[zoneId]) return;
    if (selectedNum === target) {
      sound.playPop();
      const color = PALETTE.find((p) => p.num === target)?.color || '#F472B6';
      const next = { ...filled, [zoneId]: color };
      setFilled(next);
      if (Object.keys(next).length === ZONES.length) {
        setDone(true);
        saveLearnLevelComplete(26, 1);
        sound.playRoomWin();
        window.setTimeout(() => onComplete(3), 1200);
      }
    } else {
      sound.playWrong();
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4 pb-8 text-center">
      <ConfettiBurst active={done} count={30} />
      <div className="bg-white/95 rounded-3xl border-2 border-[#F1D9EA] p-5 shadow-sm space-y-4">
        <div className="flex items-center justify-center gap-3">
          <LiveLulu size={74} mood={done ? 'dance' : 'happy'} interactive={false} poseBadge="🖌️" />
          <div className="text-left">
            <h2 className="font-display text-2xl font-bold text-[#6D28D9]">Color by Numbers</h2>
            <p className="text-xs sm:text-sm font-bold text-[#6E4E7D]">
              Tap a number color, then tap the matching area! ({Object.keys(filled).length}/{ZONES.length})
            </p>
          </div>
        </div>

        <div className="max-w-xs mx-auto rounded-3xl bg-[#FFF5FA] border-4 border-[#F9A8D4] p-3">
          <svg viewBox="0 0 200 245" className="w-full h-auto">
            {ZONES.map((z) => (
              <g key={z.id} onClick={() => handleZone(z.id, z.target)} className="cursor-pointer">
                <path
                  d={z.d}
                  fill={filled[z.id] || '#FFFFFF'}
                  stroke="#5B4B66"
                  strokeWidth="3"
                  style={{ transition: 'fill 220ms ease' }}
                />
                {!filled[z.id] && (
                  <text
                    x={z.tx}
                    y={z.ty}
                    textAnchor="middle"
                    fontSize="16"
                    fontWeight="800"
                    fill="#6D28D9"
                  >
                    {z.label}
                  </text>
                )}
              </g>
            ))}
          </svg>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          {PALETTE.map((p) => (
            <button
              key={p.num}
              type="button"
              onClick={() => { sound.playSelect(); setSelectedNum(p.num); }}
              style={{ backgroundColor: p.color }}
              className={`btn-candy w-14 h-14 rounded-2xl border-3 border-white text-[#3B1D4A] font-display text-xl font-bold shadow-md cursor-pointer ${
                selectedNum === p.num ? 'ring-4 ring-[#6D28D9] scale-110' : ''
              }`}
            >
              {p.num}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
