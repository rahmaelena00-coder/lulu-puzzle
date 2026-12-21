import React, { useMemo, useState } from 'react';
import { sound } from '../../game/audio';
import { loadLearnProgress, saveLearnLevelComplete } from '../../game/learnProgress';
import { LiveLulu } from '../LiveLulu';
import { ConfettiBurst } from '../ConfettiBurst';

interface DotToDotProps {
  onComplete: (stars: number) => void;
}

const SHAPE_NAMES = [
  'Heart', 'Star', 'Cat Ear', 'Flower', 'Crown',
  'Bow', 'Butterfly', 'Cupcake', 'Cloud', 'Rainbow',
];

const PAINT_COLORS = ['#EC4899', '#A855F7', '#FBBF24', '#34D399', '#38BDF8', '#FB7185'];

function generate20Dots(level: number): { x: number; y: number }[] {
  const pts: { x: number; y: number }[] = [];
  for (let i = 0; i < 20; i++) {
    const t = (i / 20) * Math.PI * 2 - Math.PI / 2;
    let x = 150;
    let y = 135;
    if (level % 3 === 1) {
      // Heart curve
      const hx = 16 * Math.pow(Math.sin(t), 3);
      const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
      x = 150 + hx * 5.8;
      y = 138 + hy * 5.8;
    } else if (level % 3 === 2) {
      // Star shape
      const r = i % 2 === 0 ? 100 : 50;
      x = 150 + Math.cos(t) * r;
      y = 135 + Math.sin(t) * r;
    } else {
      // Flower petals
      const r = 74 + Math.cos(t * 5) * 28;
      x = 150 + Math.cos(t) * r;
      y = 135 + Math.sin(t) * r;
    }
    pts.push({ x: Math.round(x), y: Math.round(y) });
  }
  return pts;
}

export const DotToDotGame: React.FC<DotToDotProps> = ({ onComplete }) => {
  const [level, setLevel] = useState(() => Math.min(10, (loadLearnProgress()[25] || 0) + 1));
  const dots = useMemo(() => generate20Dots(level), [level]);
  const [nextDot, setNextDot] = useState(1);
  const [fillColor, setFillColor] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const connected = nextDot > 20;

  const handleDotClick = (num: number) => {
    if (connected) return;
    if (num === nextDot) {
      sound.playPop();
      setNextDot(num + 1);
      if (num === 20) sound.playCorrect();
    } else {
      sound.playWrong();
    }
  };

  const handleColor = (c: string) => {
    if (!connected || done) return;
    sound.playSnap();
    setFillColor(c);
    setDone(true);
    saveLearnLevelComplete(25, level);
    sound.playRoomWin();
    window.setTimeout(() => onComplete(3), 1200);
  };

  const polyPoints = dots
    .slice(0, Math.min(nextDot - 1, 20))
    .map((p) => `${p.x},${p.y}`)
    .join(' ');

  return (
    <div className="w-full max-w-2xl mx-auto px-4 pb-8 text-center">
      <ConfettiBurst active={done} count={30} />
      <div className="bg-white/95 rounded-3xl border-2 border-[#F1D9EA] p-5 shadow-sm space-y-4">
        <div className="flex items-center justify-center gap-3">
          <LiveLulu size={74} mood={done ? 'dance' : 'happy'} interactive={false} poseBadge="✏️" />
          <div className="text-left">
            <h2 className="font-display text-2xl font-bold text-[#6D28D9]">
              Dot to Dot · #{level} {SHAPE_NAMES[level - 1]}
            </h2>
            <p className="text-xs sm:text-sm font-bold text-[#6E4E7D]">
              {connected
                ? 'Now tap a color below to paint your drawing! 🎨'
                : `Tap dot number ${nextDot} (connecting 1 to 20)!`}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-1.5">
          {Array.from({ length: 10 }, (_, i) => i + 1).map((lv) => (
            <button
              key={lv}
              type="button"
              onClick={() => {
                sound.playSelect();
                setLevel(lv);
                setNextDot(1);
                setFillColor(null);
                setDone(false);
              }}
              className={`w-8 h-8 rounded-xl text-xs font-bold cursor-pointer border ${
                level === lv ? 'bg-[#8B5CF6] text-white border-[#8B5CF6]' : 'bg-[#FFF5FA] text-[#6D28D9] border-[#F1D9EA]'
              }`}
            >
              {lv}
            </button>
          ))}
        </div>

        <div className="max-w-sm mx-auto rounded-3xl bg-[#FFF5FA] border-4 border-[#F9A8D4] p-2">
          <svg viewBox="0 0 300 270" className="w-full h-auto">
            {connected && (
              <polygon
                points={dots.map((p) => `${p.x},${p.y}`).join(' ')}
                fill={fillColor || 'rgba(249,168,212,0.3)'}
                stroke="#EC4899"
                strokeWidth="4"
                strokeLinejoin="round"
                style={{ transition: 'fill 260ms ease' }}
              />
            )}
            {!connected && nextDot > 2 && (
              <polyline
                points={polyPoints}
                fill="none"
                stroke="#EC4899"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}
            {!connected &&
              dots.map((p, idx) => {
                const num = idx + 1;
                const isDone = num < nextDot;
                const isTarget = num === nextDot;
                return (
                  <g
                    key={num}
                    onClick={() => handleDotClick(num)}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={p.x}
                      cy={p.y}
                      r={isTarget ? 15 : 12}
                      fill={isDone ? '#10B981' : isTarget ? '#EC4899' : '#FFFFFF'}
                      stroke={isDone ? '#059669' : '#8B5CF6'}
                      strokeWidth="2.5"
                    />
                    <text
                      x={p.x}
                      y={p.y + 4}
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="800"
                      fill={isDone || isTarget ? '#FFFFFF' : '#3B1D4A'}
                    >
                      {num}
                    </text>
                  </g>
                );
              })}
          </svg>
        </div>

        {connected && (
          <div className="flex flex-wrap justify-center gap-3">
            {PAINT_COLORS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => handleColor(c)}
                style={{ backgroundColor: c }}
                className="btn-candy w-11 h-11 rounded-full border-3 border-white shadow-md cursor-pointer"
                aria-label={`Color ${c}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
