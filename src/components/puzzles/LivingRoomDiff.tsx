import React, { useEffect, useState } from 'react';
import { sound } from '../../game/audio';
import { LuluPhotoCard } from '../LuluPhotoCard';

interface LivingRoomDiffProps {
  onComplete: (stars: number) => void;
  hintSignal: number;
}

interface LivingDiff {
  id: string;
  label: string;
  cx: number;
  cy: number;
  r: number;
}

const LIVING_DIFFS: LivingDiff[] = [
  { id: 'picture', label: 'Picture frame heart vs star', cx: 112, cy: 84, r: 30 },
  { id: 'clock', label: 'Wall clock color', cx: 238, cy: 76, r: 28 },
  { id: 'pillow', label: 'Sofa pillow color', cx: 118, cy: 196, r: 27 },
  { id: 'flower', label: 'Missing tulip in vase', cx: 274, cy: 162, r: 28 },
  { id: 'lamp', label: 'Lamp shade stripe', cx: 44, cy: 138, r: 30 },
];

interface LivingSvgProps {
  variant: 'A' | 'B';
  foundIds: string[];
  hintId: string | null;
  onSpotClick: (id: string) => void;
  onMissClick: () => void;
}

const LivingRoomScene: React.FC<LivingSvgProps> = ({
  variant,
  foundIds,
  hintId,
  onSpotClick,
  onMissClick,
}) => {
  const isB = variant === 'B';

  return (
    <svg
      viewBox="0 0 340 280"
      className="w-full rounded-2xl border-2 border-[#E9D5FF] bg-white shadow-sm select-none cursor-pointer touch-manipulation"
      onClick={onMissClick}
      role="img"
      aria-label={`Cozy living room illustration ${variant}`}
    >
      {/* Pastel Lavender Wall & Floor */}
      <rect width="340" height="206" fill="#FAF5FF" />
      <rect x="0" y="206" width="340" height="74" fill="#FCE7F3" />
      {/* Baseboard */}
      <rect x="0" y="198" width="340" height="10" fill="#FFFFFF" stroke="#E9CBE0" strokeWidth="1.5" />
      {/* Subtle wallpaper dots */}
      <g fill="#E9D5FF" opacity="0.65">
        <circle cx="28" cy="30" r="3" />
        <circle cx="76" cy="48" r="3" />
        <circle cx="176" cy="36" r="3" />
        <circle cx="296" cy="42" r="3" />
        <circle cx="318" cy="96" r="3" />
        <circle cx="164" cy="112" r="3" />
      </g>

      {/* Cozy Oval Rug */}
      <ellipse cx="172" cy="242" rx="116" ry="26" fill="#DDD6FE" stroke="#A78BFA" strokeWidth="2.5" />
      <ellipse cx="172" cy="242" rx="84" ry="16" fill="#EDE9FE" />

      {/* === DIFF 1: Wall Picture Frame (Heart vs Star) === */}
      <g
        onClick={(e) => {
          e.stopPropagation();
          onSpotClick('picture');
        }}
      >
        <rect x="78" y="52" width="68" height="64" rx="10" fill="#FBCFE8" stroke="#5B4B66" strokeWidth="3" />
        <rect x="87" y="61" width="50" height="46" rx="5" fill="#FFFFFF" />
        {!isB ? (
          <path
            d="M112 96 C98 85, 95 72, 104 70 C109 69, 112 74, 112 76 C112 74, 115 69, 120 70 C129 72, 126 85, 112 96 Z"
            fill="#F472B6"
            stroke="#DB2777"
            strokeWidth="1.5"
          />
        ) : (
          <polygon
            points="112,68 117,79 129,80 120,88 122,99 112,93 102,99 104,88 95,80 107,79"
            fill="#FCD34D"
            stroke="#F59E0B"
            strokeWidth="1.5"
          />
        )}
      </g>

      {/* === DIFF 2: Wall Clock (Mint vs Pink) === */}
      <g
        onClick={(e) => {
          e.stopPropagation();
          onSpotClick('clock');
        }}
      >
        <circle
          cx="238"
          cy="76"
          r="24"
          fill={isB ? '#F9A8D4' : '#86EFAC'}
          stroke="#5B4B66"
          strokeWidth="3"
        />
        <circle cx="238" cy="76" r="17" fill="#FFFFFF" />
        <line x1="238" y1="76" x2="238" y2="64" stroke="#3B1D4A" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="238" y1="76" x2="248" y2="79" stroke="#3B1D4A" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="238" cy="76" r="2.6" fill="#EC4899" />
      </g>

      {/* === Standing Floor Lamp (DIFF 5: Shade Pattern / Color) === */}
      <g
        onClick={(e) => {
          e.stopPropagation();
          onSpotClick('lamp');
        }}
      >
        <rect x="41" y="156" width="6" height="68" rx="3" fill="#A78BFA" stroke="#5B4B66" strokeWidth="2" />
        <ellipse cx="44" cy="226" rx="18" ry="6" fill="#C4B5FD" stroke="#5B4B66" strokeWidth="2.2" />
        <path
          d="M22 158 L30 118 L58 118 L66 158 Z"
          fill={isB ? '#C4B5FD' : '#FDE68A'}
          stroke="#5B4B66"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        {!isB ? (
          <path d="M26 140 L62 140" stroke="#F59E0B" strokeWidth="3.2" strokeLinecap="round" />
        ) : (
          <g fill="#FFFFFF">
            <circle cx="36" cy="134" r="3" />
            <circle cx="51" cy="144" r="3" />
          </g>
        )}
      </g>

      {/* Cute Pastel Sofa */}
      <g>
        {/* Backrest */}
        <rect x="86" y="146" width="150" height="58" rx="20" fill="#F9A8D4" stroke="#5B4B66" strokeWidth="3" />
        {/* Seat cushion */}
        <rect x="78" y="182" width="166" height="32" rx="14" fill="#FBCFE8" stroke="#5B4B66" strokeWidth="3" />
        {/* Armrests */}
        <rect x="70" y="164" width="24" height="50" rx="12" fill="#F472B6" stroke="#5B4B66" strokeWidth="2.8" />
        <rect x="228" y="164" width="24" height="50" rx="12" fill="#F472B6" stroke="#5B4B66" strokeWidth="2.8" />
        {/* Sofa legs */}
        <rect x="88" y="214" width="10" height="12" rx="3" fill="#A78BFA" stroke="#5B4B66" strokeWidth="2" />
        <rect x="224" y="214" width="10" height="12" rx="3" fill="#A78BFA" stroke="#5B4B66" strokeWidth="2" />
      </g>

      {/* Right Purple Cushion */}
      <rect x="184" y="162" width="38" height="34" rx="10" fill="#C4B5FD" stroke="#5B4B66" strokeWidth="2.4" transform="rotate(8 203 179)" />

      {/* === DIFF 3: Left Cushion (Sunny Yellow vs Mint) === */}
      <g
        onClick={(e) => {
          e.stopPropagation();
          onSpotClick('pillow');
        }}
      >
        <rect
          x="100"
          y="162"
          width="38"
          height="34"
          rx="10"
          fill={isB ? '#6EE7B7' : '#FDE047'}
          stroke="#5B4B66"
          strokeWidth="2.4"
          transform="rotate(-8 119 179)"
        />
        <circle cx="119" cy="179" r="5" fill="#FFFFFF" opacity="0.7" />
      </g>

      {/* Side Table & Flower Vase */}
      <rect x="252" y="186" width="54" height="10" rx="4" fill="#DDD6FE" stroke="#5B4B66" strokeWidth="2.2" />
      <rect x="260" y="196" width="7" height="30" rx="2" fill="#C4B5FD" stroke="#5B4B66" strokeWidth="2" />
      <rect x="291" y="196" width="7" height="30" rx="2" fill="#C4B5FD" stroke="#5B4B66" strokeWidth="2" />

      {/* === DIFF 4: Flower Vase (3 tulips vs 2 tulips) === */}
      <g
        onClick={(e) => {
          e.stopPropagation();
          onSpotClick('flower');
        }}
      >
        {/* Stems */}
        <line x1="276" y1="168" x2="264" y2="146" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" />
        <line x1="279" y1="168" x2="288" y2="146" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" />
        {!isB && (
          <line x1="278" y1="168" x2="277" y2="138" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" />
        )}
        {/* Tulips */}
        <circle cx="263" cy="144" r="7" fill="#F472B6" stroke="#5B4B66" strokeWidth="1.8" />
        <circle cx="289" cy="144" r="7" fill="#A78BFA" stroke="#5B4B66" strokeWidth="1.8" />
        {!isB && (
          <circle cx="277" cy="136" r="7.5" fill="#FCD34D" stroke="#5B4B66" strokeWidth="1.8" />
        )}
        {/* Vase */}
        <path
          d="M266 164 L290 164 L293 186 L263 186 Z"
          fill="#BAE6FD"
          stroke="#5B4B66"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      </g>

      {/* Cute sleeping toy frog on rug */}
      <g transform="translate(154, 240)">
        <ellipse cx="0" cy="4" rx="14" ry="9" fill="#86EFAC" stroke="#5B4B66" strokeWidth="2" />
        <circle cx="-7" cy="-4" r="4" fill="#86EFAC" stroke="#5B4B66" strokeWidth="1.8" />
        <circle cx="7" cy="-4" r="4" fill="#86EFAC" stroke="#5B4B66" strokeWidth="1.8" />
        <circle cx="-7" cy="-4" r="1.4" fill="#3B1D4A" />
        <circle cx="7" cy="-4" r="1.4" fill="#3B1D4A" />
        <path d="M-3 5 Q0 8 3 5" fill="none" stroke="#3B1D4A" strokeWidth="1.5" strokeLinecap="round" />
      </g>

      {/* Found Check Rings & Hint Pulse */}
      {LIVING_DIFFS.map((diff) => {
        const isFound = foundIds.includes(diff.id);
        const isHint = hintId === diff.id && !isFound;
        if (isFound) {
          return (
            <g key={diff.id} pointerEvents="none">
              <circle
                cx={diff.cx}
                cy={diff.cy}
                r={diff.r}
                fill="rgba(16, 185, 129, 0.14)"
                stroke="#10B981"
                strokeWidth="4"
              />
              <circle cx={diff.cx + diff.r * 0.7} cy={diff.cy - diff.r * 0.7} r="10" fill="#10B981" />
              <path
                d={`M${diff.cx + diff.r * 0.7 - 4} ${diff.cy - diff.r * 0.7} L${diff.cx + diff.r * 0.7 - 1} ${diff.cy - diff.r * 0.7 + 3} L${diff.cx + diff.r * 0.7 + 4} ${diff.cy - diff.r * 0.7 - 3}`}
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          );
        }
        if (isHint) {
          return (
            <circle
              key={diff.id}
              cx={diff.cx}
              cy={diff.cy}
              r={diff.r + 3}
              fill="rgba(236, 72, 153, 0.16)"
              stroke="#EC4899"
              strokeWidth="4"
              strokeDasharray="6 4"
              className="animate-pulse-ring"
              pointerEvents="none"
            />
          );
        }
        return null;
      })}
    </svg>
  );
};

export const LivingRoomDiff: React.FC<LivingRoomDiffProps> = ({ onComplete, hintSignal }) => {
  const [foundIds, setFoundIds] = useState<string[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const [wobble, setWobble] = useState(false);
  const [hintId, setHintId] = useState<string | null>(null);
  const [lastHintSignal, setLastHintSignal] = useState(0);
  const [feedback, setFeedback] = useState('Spot and tap all 5 differences between Room A and Room B!');

  useEffect(() => {
    if (hintSignal === lastHintSignal) return;
    setLastHintSignal(hintSignal);
    const next = LIVING_DIFFS.find((d) => !foundIds.includes(d.id));
    if (next) {
      setHintId(next.id);
      setFeedback('Hint: Check the sparkling pink circle!');
      sound.playHint();
    }
  }, [hintSignal, lastHintSignal, foundIds]);

  const handleSpotClick = (id: string) => {
    if (foundIds.includes(id)) return;
    sound.playCorrect();
    const next = [...foundIds, id];
    setFoundIds(next);
    setHintId(null);
    const meta = LIVING_DIFFS.find((d) => d.id === id);

    if (next.length === LIVING_DIFFS.length) {
      setFeedback('Amazing! You found all 5 differences in the living room!');
      const stars = mistakes <= 1 ? 3 : mistakes <= 3 ? 2 : 1;
      window.setTimeout(() => onComplete(stars), 650);
    } else {
      setFeedback(`Found: ${meta?.label}! (${next.length}/5)`);
    }
  };

  const handleMissClick = () => {
    sound.playWrong();
    setMistakes((m) => m + 1);
    setWobble(true);
    setFeedback('Not there! Check the frame, clock, lamp, pillow, and flowers.');
    window.setTimeout(() => setWobble(false), 320);
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-3 sm:px-4 pb-8">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white/90 rounded-2xl border border-[#F1D9EA] px-4 py-3 mb-4 shadow-sm">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-11 h-11 shrink-0 -my-1">
            <LuluPhotoCard activity="cleaning" size={44} />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-bold text-[#7C3AED] tabular-nums">
              Living Room · {foundIds.length}/5 differences found
            </p>
            <p className="text-sm sm:text-base font-bold text-[#3B1D4A] truncate">{feedback}</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5" aria-label={`${foundIds.length} of 5 found`}>
          {LIVING_DIFFS.map((d) => (
            <span
              key={d.id}
              className={`w-3.5 h-3.5 rounded-full border transition-colors ${
                foundIds.includes(d.id)
                  ? 'bg-[#10B981] border-[#059669]'
                  : 'bg-[#F3E8FF] border-[#D8B4FE]'
              }`}
            />
          ))}
        </div>
      </div>

      <div
        className={`bg-white/90 rounded-3xl border-2 border-[#E9D5FF] p-4 sm:p-5 shadow-sm ${
          wobble ? 'animate-wobble' : ''
        }`}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="text-center font-display text-sm font-bold text-[#7C3AED] mb-2">
              Room A
            </p>
            <LivingRoomScene
              variant="A"
              foundIds={foundIds}
              hintId={hintId}
              onSpotClick={handleSpotClick}
              onMissClick={handleMissClick}
            />
          </div>
          <div>
            <p className="text-center font-display text-sm font-bold text-[#DB2777] mb-2">
              Room B
            </p>
            <LivingRoomScene
              variant="B"
              foundIds={foundIds}
              hintId={hintId}
              onSpotClick={handleSpotClick}
              onMissClick={handleMissClick}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
