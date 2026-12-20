import React, { useMemo, useState } from 'react';
import { sound } from '../../game/audio';
import { LuluPhotoCard } from '../LuluPhotoCard';

interface KitchenPuzzleProps {
  onComplete: (stars: number) => void;
  hintSignal: number;
}

type FoodCategory = 'fruits' | 'veggies' | 'treats';

interface FoodItem {
  id: string;
  emoji: string;
  label: string;
  category: FoodCategory;
}

const FOOD_ITEMS: FoodItem[] = [
  { id: 'strawberry', emoji: '🍓', label: 'Strawberry', category: 'fruits' },
  { id: 'banana', emoji: '🍌', label: 'Banana', category: 'fruits' },
  { id: 'apple', emoji: '🍎', label: 'Apple', category: 'fruits' },
  { id: 'carrot', emoji: '🥕', label: 'Carrot', category: 'veggies' },
  { id: 'broccoli', emoji: '🥦', label: 'Broccoli', category: 'veggies' },
  { id: 'corn', emoji: '🌽', label: 'Corn', category: 'veggies' },
  { id: 'cupcake', emoji: '🧁', label: 'Cupcake', category: 'treats' },
  { id: 'donut', emoji: '🍩', label: 'Donut', category: 'treats' },
  { id: 'cookie', emoji: '🍪', label: 'Cookie', category: 'treats' },
];

const BINS: { id: FoodCategory; title: string; icon: string; bg: string; border: string; active: string }[] = [
  {
    id: 'fruits',
    title: 'Fruit Basket',
    icon: '🍇',
    bg: 'bg-[#FFF0F6]',
    border: 'border-[#F9A8D4]',
    active: 'ring-4 ring-pink-400 scale-[1.02]',
  },
  {
    id: 'veggies',
    title: 'Veggie Bin',
    icon: '🥬',
    bg: 'bg-[#ECFDF5]',
    border: 'border-[#86EFAC]',
    active: 'ring-4 ring-emerald-400 scale-[1.02]',
  },
  {
    id: 'treats',
    title: 'Treat Shelf',
    icon: '🍰',
    bg: 'bg-[#F5F3FF]',
    border: 'border-[#C4B5FD]',
    active: 'ring-4 ring-purple-400 scale-[1.02]',
  },
];

interface FridgeDiff {
  id: string;
  label: string;
  cx: number;
  cy: number;
  r: number;
}

const FRIDGE_DIFFS: FridgeDiff[] = [
  { id: 'milk', label: 'Milk carton color', cx: 92, cy: 102, r: 30 },
  { id: 'cupcake', label: 'Extra cupcake on middle shelf', cx: 214, cy: 175, r: 28 },
  { id: 'cheese', label: 'Missing heart on cheese jar', cx: 108, cy: 248, r: 28 },
  { id: 'apple', label: 'Apple color in crisper', cx: 196, cy: 324, r: 29 },
];

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

interface FridgeSvgProps {
  variant: 'A' | 'B';
  foundIds: string[];
  hintId: string | null;
  onSpotClick: (id: string) => void;
  onMissClick: () => void;
}

const FridgeSvg: React.FC<FridgeSvgProps> = ({
  variant,
  foundIds,
  hintId,
  onSpotClick,
  onMissClick,
}) => {
  const isB = variant === 'B';

  return (
    <svg
      viewBox="0 0 290 380"
      className="w-full max-w-[290px] mx-auto rounded-2xl border-2 border-[#E9CBE0] bg-white shadow-sm select-none cursor-pointer touch-manipulation"
      onClick={onMissClick}
      role="img"
      aria-label={`Open fridge illustration ${variant}`}
    >
      {/* Pastel kitchen tile background */}
      <rect width="290" height="380" fill="#FDF2F8" />
      <g opacity="0.5">
        <line x1="0" y1="60" x2="290" y2="60" stroke="#FBCFE8" strokeWidth="1.5" />
        <line x1="0" y1="120" x2="290" y2="120" stroke="#FBCFE8" strokeWidth="1.5" />
        <line x1="0" y1="180" x2="290" y2="180" stroke="#FBCFE8" strokeWidth="1.5" />
        <line x1="0" y1="240" x2="290" y2="240" stroke="#FBCFE8" strokeWidth="1.5" />
        <line x1="0" y1="300" x2="290" y2="300" stroke="#FBCFE8" strokeWidth="1.5" />
      </g>

      {/* Fridge outer shell */}
      <rect x="26" y="18" width="238" height="344" rx="22" fill="#F9A8D4" stroke="#5B4B66" strokeWidth="3.5" />
      {/* Inner cool cream interior */}
      <rect x="42" y="34" width="206" height="312" rx="14" fill="#FFFDF9" stroke="#C4B5FD" strokeWidth="2.5" />

      {/* Top glow lamp */}
      <ellipse cx="145" cy="46" rx="46" ry="8" fill="#FEF3C7" />

      {/* Shelves */}
      <rect x="44" y="128" width="202" height="10" rx="4" fill="#EDE9FE" stroke="#A78BFA" strokeWidth="1.5" />
      <rect x="44" y="204" width="202" height="10" rx="4" fill="#EDE9FE" stroke="#A78BFA" strokeWidth="1.5" />
      <rect x="44" y="278" width="202" height="10" rx="4" fill="#EDE9FE" stroke="#A78BFA" strokeWidth="1.5" />

      {/* === TOP SHELF === */}
      {/* Diff 1: Milk carton (blue-mint vs strawberry pink) */}
      <g
        onClick={(e) => {
          e.stopPropagation();
          onSpotClick('milk');
        }}
      >
        <path
          d="M72 78 L92 64 L112 78 L112 128 L72 128 Z"
          fill={isB ? '#F9A8D4' : '#BAE6FD'}
          stroke="#5B4B66"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <rect x="76" y="88" width="32" height="22" rx="4" fill="#FFFFFF" opacity="0.88" />
        <text x="92" y="103" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#3B1D4A">
          MILK
        </text>
        <circle cx="92" cy="72" r="3" fill={isB ? '#DB2777' : '#0284C7'} />
      </g>

      {/* Yogurt cups */}
      <rect x="132" y="96" width="34" height="32" rx="6" fill="#DDD6FE" stroke="#5B4B66" strokeWidth="2.2" />
      <rect x="129" y="90" width="40" height="8" rx="4" fill="#A78BFA" stroke="#5B4B66" strokeWidth="2" />
      <circle cx="149" cy="112" r="6" fill="#F472B6" />

      {/* Orange juice bottle */}
      <rect x="184" y="72" width="36" height="56" rx="10" fill="#FDE68A" stroke="#5B4B66" strokeWidth="2.4" />
      <rect x="191" y="61" width="22" height="12" rx="4" fill="#F59E0B" stroke="#5B4B66" strokeWidth="2" />
      <circle cx="202" cy="100" r="9" fill="#FB923C" />

      {/* === MIDDLE SHELF === */}
      {/* Strawberry bowl */}
      <path d="M62 178 Q94 210 126 178 Z" fill="#FBCFE8" stroke="#5B4B66" strokeWidth="2.2" />
      <text x="76" y="177" fontSize="18">🍓</text>
      <text x="96" y="177" fontSize="18">🍓</text>

      {/* Little cheese wedge */}
      <polygon points="140,204 176,204 170,174" fill="#FCD34D" stroke="#5B4B66" strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx="156" cy="196" r="3" fill="#F59E0B" />
      <circle cx="165" cy="190" r="2.2" fill="#F59E0B" />

      {/* Diff 2: Cupcake present only in variant A, or swapped frosting/absent in B */}
      <g
        onClick={(e) => {
          e.stopPropagation();
          onSpotClick('cupcake');
        }}
      >
        {!isB ? (
          <g>
            <path d="M196 184 L230 184 L225 204 L201 204 Z" fill="#F9A8D4" stroke="#5B4B66" strokeWidth="2" />
            <path d="M192 184 Q202 158 213 162 Q226 158 234 184 Z" fill="#C4B5FD" stroke="#5B4B66" strokeWidth="2" />
            <circle cx="213" cy="156" r="4.5" fill="#F43F5E" />
          </g>
        ) : (
          <rect x="190" y="150" width="46" height="52" fill="transparent" />
        )}
      </g>

      {/* === LOWER SHELF === */}
      {/* Diff 3: Jam jar with or without pink heart label */}
      <g
        onClick={(e) => {
          e.stopPropagation();
          onSpotClick('cheese');
        }}
      >
        <rect x="82" y="232" width="52" height="46" rx="12" fill="#FCA5A5" stroke="#5B4B66" strokeWidth="2.4" />
        <rect x="78" y="222" width="60" height="12" rx="5" fill="#F472B6" stroke="#5B4B66" strokeWidth="2" />
        <rect x="90" y="242" width="36" height="24" rx="5" fill="#FFFFFF" />
        {!isB && (
          <path
            d="M108 259 C103 254, 99 249, 103 246 C106 244, 108 247, 108 248 C108 247, 110 244, 113 246 C117 249, 113 254, 108 259 Z"
            fill="#EC4899"
          />
        )}
      </g>

      {/* Egg tray */}
      <rect x="150" y="254" width="84" height="24" rx="8" fill="#E0E7FF" stroke="#5B4B66" strokeWidth="2" />
      <ellipse cx="168" cy="249" rx="9" ry="12" fill="#FFFBEB" stroke="#5B4B66" strokeWidth="1.8" />
      <ellipse cx="192" cy="249" rx="9" ry="12" fill="#FFFBEB" stroke="#5B4B66" strokeWidth="1.8" />
      <ellipse cx="216" cy="249" rx="9" ry="12" fill="#FFFBEB" stroke="#5B4B66" strokeWidth="1.8" />

      {/* === CRISPER DRAWER === */}
      <rect x="54" y="298" width="182" height="40" rx="10" fill="#E0F2FE" fillOpacity="0.65" stroke="#7DD3FC" strokeWidth="2" />
      {/* Carrots & greens */}
      <text x="72" y="328" fontSize="24">🥕</text>
      <text x="108" y="328" fontSize="24">🥦</text>
      <text x="142" y="328" fontSize="24">🍋</text>

      {/* Diff 4: Red Apple vs Green Apple */}
      <g
        onClick={(e) => {
          e.stopPropagation();
          onSpotClick('apple');
        }}
      >
        <circle
          cx="196"
          cy="322"
          r="15"
          fill={isB ? '#4ADE80' : '#FB7185'}
          stroke="#5B4B66"
          strokeWidth="2.2"
        />
        <path d="M196 307 Q200 299 204 303" fill="none" stroke="#16A34A" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="191" cy="317" r="3" fill="#FFFFFF" opacity="0.65" />
      </g>

      {/* Cute frog handle magnet on top edge */}
      <circle cx="242" cy="186" r="10" fill="#86EFAC" stroke="#5B4B66" strokeWidth="2" />
      <circle cx="239" cy="184" r="1.6" fill="#3B1D4A" />
      <circle cx="245" cy="184" r="1.6" fill="#3B1D4A" />

      {/* Found markers & Hint rings */}
      {FRIDGE_DIFFS.map((diff) => {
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
              <circle cx={diff.cx + diff.r * 0.68} cy={diff.cy - diff.r * 0.68} r="10" fill="#10B981" />
              <path
                d={`M${diff.cx + diff.r * 0.68 - 4} ${diff.cy - diff.r * 0.68} L${diff.cx + diff.r * 0.68 - 1} ${diff.cy - diff.r * 0.68 + 3} L${diff.cx + diff.r * 0.68 + 4} ${diff.cy - diff.r * 0.68 - 3}`}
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

export const KitchenPuzzle: React.FC<KitchenPuzzleProps> = ({ onComplete, hintSignal }) => {
  const initialItems = useMemo(() => shuffle(FOOD_ITEMS), []);
  const [stage, setStage] = useState<'sort' | 'fridge'>('sort');
  const [remaining, setRemaining] = useState<FoodItem[]>(initialItems);
  const [sortedMap, setSortedMap] = useState<Record<FoodCategory, FoodItem[]>>({
    fruits: [],
    veggies: [],
    treats: [],
  });
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [dragId, setDragId] = useState<string | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [wobbleBin, setWobbleBin] = useState<FoodCategory | null>(null);
  const [feedback, setFeedback] = useState('Tap a food item, then tap its matching basket!');

  // Stage 2: Fridge differences
  const [foundIds, setFoundIds] = useState<string[]>([]);
  const [fridgeWobble, setFridgeWobble] = useState(false);
  const [hintId, setHintId] = useState<string | null>(null);
  const [lastHintSignal, setLastHintSignal] = useState(0);

  // React to global Hint button
  React.useEffect(() => {
    if (hintSignal === lastHintSignal) return;
    setLastHintSignal(hintSignal);
    if (stage === 'sort' && remaining.length > 0) {
      const target = selectedId
        ? remaining.find((i) => i.id === selectedId) || remaining[0]
        : remaining[0];
      setSelectedId(target.id);
      const binName = BINS.find((b) => b.id === target.category)?.title;
      setFeedback(`Hint: Put ${target.emoji} ${target.label} in the ${binName}!`);
      sound.playHint();
    } else if (stage === 'fridge') {
      const next = FRIDGE_DIFFS.find((d) => !foundIds.includes(d.id));
      if (next) {
        setHintId(next.id);
        setFeedback(`Hint: Look closely near the pink circle!`);
        sound.playHint();
      }
    }
  }, [hintSignal, lastHintSignal, stage, remaining, selectedId, foundIds]);

  const placeItemInBin = (itemId: string, binId: FoodCategory) => {
    const item = remaining.find((i) => i.id === itemId);
    if (!item) return;

    if (item.category === binId) {
      sound.playCorrect();
      const nextRemaining = remaining.filter((i) => i.id !== itemId);
      setRemaining(nextRemaining);
      setSortedMap((prev) => ({
        ...prev,
        [binId]: [...prev[binId], item],
      }));
      setSelectedId(null);
      setDragId(null);
      if (nextRemaining.length === 0) {
        setFeedback('Yay! All food is sorted! Now spot 4 differences in the fridge!');
        window.setTimeout(() => {
          sound.playSnap();
          setStage('fridge');
        }, 650);
      } else {
        setFeedback(`Great job! ${item.emoji} ${item.label} goes right there!`);
      }
    } else {
      sound.playWrong();
      setMistakes((m) => m + 1);
      setWobbleBin(binId);
      setFeedback(`Oops! Try another basket for ${item.emoji} ${item.label}.`);
      window.setTimeout(() => setWobbleBin(null), 350);
    }
  };

  const handleSpotClick = (id: string) => {
    if (foundIds.includes(id)) return;
    sound.playCorrect();
    const nextFound = [...foundIds, id];
    setFoundIds(nextFound);
    setHintId(null);
    const diff = FRIDGE_DIFFS.find((d) => d.id === id);
    if (nextFound.length === FRIDGE_DIFFS.length) {
      setFeedback('Sparkling clean fridge! You found every single difference!');
      const stars = mistakes <= 1 ? 3 : mistakes <= 3 ? 2 : 1;
      window.setTimeout(() => onComplete(stars), 650);
    } else {
      setFeedback(`Found: ${diff?.label}! (${nextFound.length}/${FRIDGE_DIFFS.length})`);
    }
  };

  const handleMissClick = () => {
    sound.playWrong();
    setMistakes((m) => m + 1);
    setFridgeWobble(true);
    setFeedback('Not quite! Look closely at the milk, cupcake, jam jar, and crisper.');
    window.setTimeout(() => setFridgeWobble(false), 320);
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-3 sm:px-4 pb-8">
      {/* Stage indicator bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white/90 rounded-2xl border border-[#F1D9EA] px-4 py-3 mb-4 shadow-sm">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-11 h-11 shrink-0 -my-1">
            <LuluPhotoCard activity="cleaning" size={44} />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-bold text-[#7C3AED] tabular-nums">
              Kitchen · Stage {stage === 'sort' ? '1 of 2' : '2 of 2'}
              {stage === 'sort'
                ? ` · ${9 - remaining.length}/9 sorted`
                : ` · ${foundIds.length}/${FRIDGE_DIFFS.length} found`}
            </p>
            <p className="text-sm sm:text-base font-bold text-[#3B1D4A] truncate">{feedback}</p>
          </div>
        </div>
      </div>

      {stage === 'sort' ? (
        <div className="space-y-5">
          {/* Messy table items */}
          <div className="bg-white/90 rounded-3xl border-2 border-[#F1D9EA] p-4 sm:p-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-center gap-3 min-h-[112px]">
              {remaining.map((item) => {
                const isSelected = selectedId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    draggable
                    onDragStart={() => {
                      setDragId(item.id);
                      setSelectedId(item.id);
                      sound.playSelect();
                    }}
                    onDragEnd={() => setDragId(null)}
                    onClick={() => {
                      sound.playSelect();
                      setSelectedId(isSelected ? null : item.id);
                    }}
                    className={`btn-candy flex flex-col items-center justify-center min-w-[78px] sm:min-w-[88px] min-h-[78px] sm:min-h-[86px] rounded-2xl border-2 px-3 py-2 cursor-grab active:cursor-grabbing ${
                      isSelected
                        ? 'bg-[#FCE7F3] border-[#EC4899] ring-4 ring-pink-200 scale-105 shadow-md'
                        : 'bg-[#FFF9FC] border-[#F1D9EA] hover:border-[#F472B6] shadow-sm'
                    }`}
                  >
                    <span className="text-3xl sm:text-4xl leading-none" aria-hidden="true">
                      {item.emoji}
                    </span>
                    <span className="mt-1 text-xs font-bold text-[#3B1D4A] whitespace-nowrap">
                      {item.label}
                    </span>
                  </button>
                );
              })}
              {remaining.length === 0 && (
                <p className="text-lg font-display font-bold text-[#10B981]">
                  All food neatly put away! Opening the fridge...
                </p>
              )}
            </div>
          </div>

          {/* 3 Pastel Sorting Bins */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
            {BINS.map((bin) => {
              const isWobble = wobbleBin === bin.id;
              const isTargetReady = Boolean(selectedId || dragId);
              return (
                <button
                  key={bin.id}
                  type="button"
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    if (dragId) placeItemInBin(dragId, bin.id);
                  }}
                  onClick={() => {
                    if (selectedId) {
                      placeItemInBin(selectedId, bin.id);
                    } else {
                      sound.playPop();
                      setFeedback(`First tap a food item above, then tap ${bin.title}!`);
                    }
                  }}
                  className={`flex flex-col items-center rounded-3xl border-2 ${bin.bg} ${bin.border} p-4 min-h-[146px] transition-transform duration-150 ${
                    isWobble ? 'animate-wobble border-rose-400' : ''
                  } ${isTargetReady ? 'hover:scale-[1.03] shadow-md cursor-pointer' : 'shadow-sm'}`}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl" aria-hidden="true">{bin.icon}</span>
                    <span className="font-display text-lg font-bold text-[#3B1D4A] whitespace-nowrap">
                      {bin.title}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-2 min-h-[52px]">
                    {sortedMap[bin.id].map((it) => (
                      <span
                        key={it.id}
                        className="animate-pop-in text-3xl bg-white/80 rounded-xl px-2 py-1 border border-white shadow-xs"
                        title={it.label}
                      >
                        {it.emoji}
                      </span>
                    ))}
                    {sortedMap[bin.id].length === 0 && (
                      <span className="text-xs font-bold text-[#6E4E7D]/80">
                        {isTargetReady ? 'Tap here to place!' : 'Drop items here'}
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div
          className={`bg-white/90 rounded-3xl border-2 border-[#F1D9EA] p-4 sm:p-5 shadow-sm ${
            fridgeWobble ? 'animate-wobble' : ''
          }`}
        >
          <p className="text-center text-sm font-bold text-[#6E4E7D] mb-4">
            Tap any of the <span className="text-[#DB2777]">4 differences</span> on either fridge!
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
            <div>
              <p className="text-center font-display text-sm font-bold text-[#7C3AED] mb-2">
                Fridge A
              </p>
              <FridgeSvg
                variant="A"
                foundIds={foundIds}
                hintId={hintId}
                onSpotClick={handleSpotClick}
                onMissClick={handleMissClick}
              />
            </div>
            <div>
              <p className="text-center font-display text-sm font-bold text-[#DB2777] mb-2">
                Fridge B
              </p>
              <FridgeSvg
                variant="B"
                foundIds={foundIds}
                hintId={hintId}
                onSpotClick={handleSpotClick}
                onMissClick={handleMissClick}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
