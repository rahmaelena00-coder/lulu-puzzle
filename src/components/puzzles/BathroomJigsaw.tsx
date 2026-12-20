import React, { useEffect, useState } from 'react';
import { Eye, Sparkles } from 'lucide-react';
import { sound } from '../../game/audio';
import { LuluPhotoCard } from '../LuluPhotoCard';

interface BathroomJigsawProps {
  onComplete: (stars: number) => void;
  hintSignal: number;
}

/**
 * Renders the exact 3x3 slice of Lulu's bubbly pastel bathroom illustration.
 * Pure inline SVG using viewBox slicing so zero external images are needed.
 */
const BathroomSceneSlice: React.FC<{ pieceId: number; full?: boolean }> = ({ pieceId, full = false }) => {
  const col = pieceId % 3;
  const row = Math.floor(pieceId / 3);
  const viewBox = full ? '0 0 300 300' : `${col * 100} ${row * 100} 100 100`;

  return (
    <svg viewBox={viewBox} className="w-full h-full block select-none pointer-events-none">
      <defs>
        <linearGradient id="bjWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E0F2FE" />
          <stop offset="55%" stopColor="#F5F3FF" />
          <stop offset="100%" stopColor="#FCE7F3" />
        </linearGradient>
        <linearGradient id="bjHat" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F9A8D4" />
          <stop offset="100%" stopColor="#EC4899" />
        </linearGradient>
        <linearGradient id="bjDress" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FBCFE8" />
          <stop offset="100%" stopColor="#DB2777" />
        </linearGradient>
        <linearGradient id="bjTub" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#DDD6FE" />
        </linearGradient>
      </defs>

      {/* Pastel Bathroom Wall Tiles */}
      <rect width="300" height="300" fill="url(#bjWall)" />
      <g stroke="#FFFFFF" strokeWidth="2.5" opacity="0.65">
        <line x1="0" y1="50" x2="300" y2="50" />
        <line x1="0" y1="100" x2="300" y2="100" />
        <line x1="0" y1="150" x2="300" y2="150" />
        <line x1="0" y1="200" x2="300" y2="200" />
        <line x1="0" y1="250" x2="300" y2="250" />
        <line x1="60" y1="0" x2="60" y2="300" />
        <line x1="120" y1="0" x2="120" y2="300" />
        <line x1="180" y1="0" x2="180" y2="300" />
        <line x1="240" y1="0" x2="240" y2="300" />
      </g>

      {/* Round arched bathroom mirror */}
      <ellipse cx="70" cy="86" rx="44" ry="52" fill="#BAE6FD" stroke="#F472B6" strokeWidth="6" />
      <path d="M46 66 L76 116" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" opacity="0.65" />
      <path d="M64 56 L84 88" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.65" />

      {/* Hanging Lavender Towel */}
      <rect x="236" y="64" width="38" height="86" rx="8" fill="#C4B5FD" stroke="#5B4B66" strokeWidth="2.5" />
      <line x1="236" y1="130" x2="274" y2="130" stroke="#A78BFA" strokeWidth="4" />
      <circle cx="255" cy="58" r="5" fill="#F472B6" stroke="#5B4B66" strokeWidth="2" />

      {/* Sparkly Floating Window Star */}
      <polygon points="244,24 248,34 259,34 250,40 254,50 244,44 235,50 238,40 230,34 240,34" fill="#FDE047" stroke="#F59E0B" strokeWidth="1.5" />

      {/* Cute Lulu Centered in Bathroom */}
      <g transform="translate(150, 148)">
        {/* Tail */}
        <path d="M36 68 C68 62, 74 36, 62 28 C55 24, 52 38, 58 46 C62 52, 54 60, 34 60 Z" fill="#A8A1B2" stroke="#5B4B66" strokeWidth="2.8" />
        {/* Legs */}
        <rect x="-24" y="76" width="18" height="28" rx="8" fill="#B5AEBF" stroke="#5B4B66" strokeWidth="2.6" />
        <rect x="6" y="76" width="18" height="28" rx="8" fill="#B5AEBF" stroke="#5B4B66" strokeWidth="2.6" />
        {/* Pink Slippers */}
        <ellipse cx="-18" cy="108" rx="18" ry="10" fill="#F472B6" stroke="#5B4B66" strokeWidth="2.6" />
        <ellipse cx="18" cy="108" rx="18" ry="10" fill="#F472B6" stroke="#5B4B66" strokeWidth="2.6" />
        {/* Pink Frog Dress */}
        <path
          d="M-32 18 L32 18 L46 84 Q34 90 22 84 Q10 90 0 84 Q-10 90 -22 84 Q-34 90 -46 84 Z"
          fill="url(#bjDress)"
          stroke="#5B4B66"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        {/* Green frog motif on dress */}
        <circle cx="-9" cy="54" r="5.5" fill="#4ADE80" stroke="#5B4B66" strokeWidth="1.8" />
        <circle cx="9" cy="54" r="5.5" fill="#4ADE80" stroke="#5B4B66" strokeWidth="1.8" />
        <ellipse cx="0" cy="61" rx="16" ry="10" fill="#86EFAC" stroke="#5B4B66" strokeWidth="1.8" />
        <circle cx="-9" cy="54" r="2" fill="#3B1D4A" />
        <circle cx="9" cy="54" r="2" fill="#3B1D4A" />
        <path d="M-4 63 Q0 67 4 63" fill="none" stroke="#3B1D4A" strokeWidth="1.6" strokeLinecap="round" />

        {/* Arms waving */}
        <path d="M-30 22 C-50 12, -56 -2, -46 -8 C-38 -12, -32 2, -24 22 Z" fill="#B5AEBF" stroke="#5B4B66" strokeWidth="2.6" />
        <path d="M30 22 C50 12, 56 -2, 46 -8 C38 -12, 32 2, 24 22 Z" fill="#B5AEBF" stroke="#5B4B66" strokeWidth="2.6" />

        {/* Head */}
        <ellipse cx="0" cy="-22" rx="46" ry="40" fill="#B8B2C2" stroke="#5B4B66" strokeWidth="3" />
        <path d="M-44 -26 L-34 -24 M-46 -18 L-34 -18 M44 -26 L34 -24 M46 -18 L34 -18" stroke="#6B6275" strokeWidth="2.8" strokeLinecap="round" />
        <ellipse cx="0" cy="-10" rx="18" ry="12" fill="#F4EFF7" />
        <ellipse cx="-26" cy="-12" rx="8" ry="4.5" fill="#F9A8D4" opacity="0.75" />
        <ellipse cx="26" cy="-12" rx="8" ry="4.5" fill="#F9A8D4" opacity="0.75" />
        <ellipse cx="-17" cy="-24" rx="7" ry="8.5" fill="#3B1D4A" />
        <circle cx="-14" cy="-27" r="2.8" fill="#FFF" />
        <ellipse cx="17" cy="-24" rx="7" ry="8.5" fill="#3B1D4A" />
        <circle cx="20" cy="-27" r="2.8" fill="#FFF" />
        <polygon points="-4,-15 4,-15 0,-10" fill="#F472B6" />
        <path d="M-9 -7 Q-4 -2 0 -6 Q4 -2 9 -7" fill="none" stroke="#5B4B66" strokeWidth="2.4" strokeLinecap="round" />

        {/* Pink Crocheted Frog Hat */}
        <circle cx="-30" cy="-76" r="18" fill="url(#bjHat)" stroke="#5B4B66" strokeWidth="2.8" />
        <circle cx="30" cy="-76" r="18" fill="url(#bjHat)" stroke="#5B4B66" strokeWidth="2.8" />
        <circle cx="-30" cy="-76" r="10.5" fill="#FFF" stroke="#5B4B66" strokeWidth="2" />
        <circle cx="30" cy="-76" r="10.5" fill="#FFF" stroke="#5B4B66" strokeWidth="2" />
        <circle cx="-28" cy="-75" r="5.5" fill="#3B1D4A" />
        <circle cx="28" cy="-75" r="5.5" fill="#3B1D4A" />
        <path d="M-50 -38 C-52 -72, -26 -80, 0 -80 C26 -80, 52 -72, 50 -38 Z" fill="url(#bjHat)" stroke="#5B4B66" strokeWidth="2.8" />
        <path d="M-54 -40 Q-40 -48 -26 -40 Q-12 -48 0 -42 Q12 -48 26 -40 Q40 -48 54 -40 L52 -30 Q0 -44 -52 -30 Z" fill="#FBCFE8" stroke="#5B4B66" strokeWidth="2.6" strokeLinejoin="round" />
        <path d="M-10 -56 Q0 -50 10 -56" fill="none" stroke="#831843" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* Cute Rubber Ducky */}
      <g transform="translate(238, 224)">
        <ellipse cx="0" cy="18" rx="22" ry="14" fill="#FDE047" stroke="#5B4B66" strokeWidth="2.4" />
        <circle cx="-6" cy="2" r="13" fill="#FDE047" stroke="#5B4B66" strokeWidth="2.4" />
        <polygon points="-24,4 -16,0 -16,8" fill="#FB923C" stroke="#5B4B66" strokeWidth="1.8" strokeLinejoin="round" />
        <circle cx="-10" cy="0" r="2.2" fill="#3B1D4A" />
        <path d="M-2 14 Q8 22 16 14" fill="none" stroke="#F59E0B" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* Bathroom Rug */}
      <ellipse cx="150" cy="274" rx="112" ry="20" fill="#FBCFE8" stroke="#F472B6" strokeWidth="3" />
      <ellipse cx="150" cy="274" rx="86" ry="12" fill="#FCE7F3" />

      {/* Soap Bubbles floating across corners */}
      {[
        { x: 36, y: 42, r: 16 },
        { x: 60, y: 24, r: 9 },
        { x: 266, y: 184, r: 14 },
        { x: 36, y: 204, r: 18 },
        { x: 68, y: 228, r: 11 },
        { x: 274, y: 276, r: 12 },
        { x: 24, y: 268, r: 10 },
      ].map((b, idx) => (
        <g key={idx}>
          <circle cx={b.x} cy={b.y} r={b.r} fill="rgba(255,255,255,0.68)" stroke="#67E8F9" strokeWidth="2.2" />
          <circle cx={b.x - b.r * 0.3} cy={b.y - b.r * 0.3} r={b.r * 0.25} fill="#FFFFFF" />
        </g>
      ))}
    </svg>
  );
};

function makeShuffledOrder(): number[] {
  const arr = [0, 1, 2, 3, 4, 5, 6, 7, 8];
  do {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  } while (arr.every((v, i) => v === i));
  return arr;
}

const VEXSA_JIGSAW_URL = '/assets/aistudio/IMG-20261220-WA4521_80a2bb85.jpg';

const PhotoJigsawTile: React.FC<{ pieceId: number; full?: boolean; onFail: () => void }> = ({
  pieceId,
  full = false,
  onFail,
}) => {
  // Crop the vertical key art squarely around Lulu (centered vertically at ~40%)
  const col = pieceId % 3;
  const row = Math.floor(pieceId / 3);

  if (full) {
    return (
      <img
        src={VEXSA_JIGSAW_URL}
        alt="Lulu complete puzzle preview"
        className="w-full h-full object-cover object-[50%_40%] block select-none pointer-events-none"
        referrerPolicy="no-referrer"
        onError={onFail}
      />
    );
  }

  return (
    <div className="relative w-full h-full overflow-hidden pointer-events-none select-none bg-[#FDF2F8]">
      <img
        src={VEXSA_JIGSAW_URL}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        onError={onFail}
        className="absolute max-w-none w-[300%] h-[300%] object-cover object-[50%_40%]"
        style={{
          left: `-${col * 100}%`,
          top: `-${row * 100}%`,
        }}
      />
    </div>
  );
};

export const BathroomJigsaw: React.FC<BathroomJigsawProps> = ({ onComplete, hintSignal }) => {
  // slots[boardIndex] = pieceId currently placed at that slot
  const [slots, setSlots] = useState<number[]>(() => makeShuffledOrder());
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [swaps, setSwaps] = useState(0);
  const [showPreview, setShowPreview] = useState(false);
  const [hintIndex, setHintIndex] = useState<number | null>(null);
  const [lastHintSignal, setLastHintSignal] = useState(0);
  const [solved, setSolved] = useState(false);
  const [useSvgFallback, setUseSvgFallback] = useState(false);
  const [message, setMessage] = useState('Drag or tap two pieces to swap them and reveal Lulu!');

  const correctCount = slots.filter((pieceId, idx) => pieceId === idx).length;

  useEffect(() => {
    if (hintSignal === lastHintSignal) return;
    setLastHintSignal(hintSignal);
    const wrongIdx = slots.findIndex((pieceId, idx) => pieceId !== idx);
    if (wrongIdx !== -1) {
      setHintIndex(wrongIdx);
      setShowPreview(true);
      sound.playHint();
      setMessage(`Hint: Tile #${wrongIdx + 1} needs piece #${wrongIdx + 1}!`);
      window.setTimeout(() => setShowPreview(false), 1800);
    }
  }, [hintSignal, lastHintSignal, slots]);

  const swapTiles = (a: number, b: number) => {
    if (solved || a === b) {
      setSelectedIndex(null);
      return;
    }
    const next = [...slots];
    [next[a], next[b]] = [next[b], next[a]];
    setSlots(next);
    setSwaps((s) => s + 1);
    setSelectedIndex(null);
    setDragIndex(null);
    setHintIndex(null);

    const aRight = next[a] === a;
    const bRight = next[b] === b;

    if (next.every((pieceId, idx) => pieceId === idx)) {
      setSolved(true);
      sound.playCorrect();
      setMessage('Yay! Lulu is squeaky clean and sparkling!');
      const totalSwaps = swaps + 1;
      const stars = totalSwaps <= 10 ? 3 : totalSwaps <= 16 ? 2 : 1;
      window.setTimeout(() => onComplete(stars), 850);
    } else if (aRight || bRight) {
      sound.playSnap();
      setMessage('Nice snap! Keep going!');
    } else {
      sound.playPop();
      setMessage('Good swap! Try matching the borders and bubbles.');
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto px-3 sm:px-4 pb-8">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white/90 rounded-2xl border border-[#F1D9EA] px-4 py-3 mb-4 shadow-sm">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-11 h-11 shrink-0 -my-1">
            <LuluPhotoCard activity="pet" size={44} />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-bold text-[#0891B2] tabular-nums">
              Bathroom · {correctCount}/9 right · {swaps} swaps
            </p>
            <p className="text-sm sm:text-base font-bold text-[#3B1D4A] truncate">{message}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            sound.playPop();
            setShowPreview((v) => !v);
          }}
          className="btn-candy flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#ECFEFF] border border-[#67E8F9] text-sm font-bold text-[#0E7490] whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Eye className="w-4 h-4" />
          <span>{showPreview ? 'Hide Picture' : 'Peek'}</span>
        </button>
      </div>

      <div className="bg-white/90 rounded-3xl border-2 border-[#A5F3FC] p-3 sm:p-5 shadow-sm">
        <div className="relative max-w-[440px] mx-auto aspect-square">
          {showPreview && (
            <div className="absolute inset-0 z-20 rounded-2xl overflow-hidden border-4 border-[#EC4899] shadow-xl bg-white">
              {useSvgFallback ? (
                <BathroomSceneSlice pieceId={0} full />
              ) : (
                <PhotoJigsawTile pieceId={0} full onFail={() => setUseSvgFallback(true)} />
              )}
              <div className="absolute bottom-2 inset-x-2 bg-white/90 rounded-xl px-3 py-1 text-center text-xs font-bold text-[#DB2777]">
                Goal picture — tap Peek to keep solving
              </div>
            </div>
          )}

          <div
            className={`grid grid-cols-3 grid-rows-3 w-full h-full rounded-2xl overflow-hidden border-4 border-[#F472B6] bg-[#FDF2F8] transition-all duration-300 ${
              solved ? 'gap-0 shadow-lg' : 'gap-1.5 p-1.5'
            }`}
          >
            {slots.map((pieceId, slotIdx) => {
              const isSelected = selectedIndex === slotIdx;
              const isRight = pieceId === slotIdx;
              const isHint = hintIndex === slotIdx;

              return (
                <button
                  key={`${slotIdx}-${pieceId}`}
                  type="button"
                  draggable={!solved}
                  onDragStart={() => {
                    setDragIndex(slotIdx);
                    setSelectedIndex(slotIdx);
                    sound.playSelect();
                  }}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    if (dragIndex !== null) {
                      swapTiles(dragIndex, slotIdx);
                    }
                  }}
                  onClick={() => {
                    if (solved) return;
                    if (selectedIndex === null) {
                      sound.playSelect();
                      setSelectedIndex(slotIdx);
                    } else if (selectedIndex === slotIdx) {
                      setSelectedIndex(null);
                    } else {
                      swapTiles(selectedIndex, slotIdx);
                    }
                  }}
                  aria-label={`Puzzle tile ${pieceId + 1} in position ${slotIdx + 1}`}
                  className={`relative w-full h-full overflow-hidden transition-transform duration-150 touch-manipulation cursor-grab active:cursor-grabbing ${
                    solved ? 'rounded-none border-0' : 'rounded-xl border-2'
                  } ${
                    isSelected
                      ? 'border-[#EC4899] ring-4 ring-pink-300 scale-[0.95] z-10'
                      : isHint
                        ? 'border-[#F59E0B] ring-4 ring-amber-300 animate-hint-bounce z-10'
                        : isRight && !solved
                          ? 'border-[#10B981]'
                          : 'border-white shadow-sm'
                  }`}
                >
                  {useSvgFallback ? (
                    <BathroomSceneSlice pieceId={pieceId} />
                  ) : (
                    <PhotoJigsawTile pieceId={pieceId} onFail={() => setUseSvgFallback(true)} />
                  )}
                  {!solved && (
                    <span
                      className={`absolute top-1 left-1 w-6 h-6 rounded-lg text-[11px] font-bold flex items-center justify-center shadow-xs ${
                        isRight ? 'bg-[#10B981] text-white' : 'bg-white/88 text-[#3B1D4A]'
                      }`}
                    >
                      {pieceId + 1}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {solved && (
            <div className="mt-3 flex items-center justify-center gap-2 text-[#10B981] font-display font-bold text-lg animate-pop-in">
              <Sparkles className="w-5 h-5" />
              <span>Bathroom puzzle complete!</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
