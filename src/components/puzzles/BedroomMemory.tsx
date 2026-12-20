import React, { useEffect, useMemo, useRef, useState } from 'react';
import { sound } from '../../game/audio';
import { LuluPhotoCard } from '../LuluPhotoCard';

interface BedroomMemoryProps {
  onComplete: (stars: number) => void;
  hintSignal: number;
}

type PairKey = 'hat' | 'bunny' | 'moon' | 'slipper' | 'yarn' | 'pillow';

interface MemoryCard {
  uid: string;
  pair: PairKey;
  label: string;
  bg: string;
}

const PAIR_DEFS: { pair: PairKey; label: string; bg: string }[] = [
  { pair: 'hat', label: 'Frog Hat', bg: '#FCE7F3' },
  { pair: 'bunny', label: 'Plushie', bg: '#F5F3FF' },
  { pair: 'moon', label: 'Sleepy Moon', bg: '#FEF9C3' },
  { pair: 'slipper', label: 'Pink Slipper', bg: '#FFE4E6' },
  { pair: 'yarn', label: 'Yarn Ball', bg: '#E0F2FE' },
  { pair: 'pillow', label: 'Berry Pillow', bg: '#ECFDF5' },
];

function createDeck(): MemoryCard[] {
  const deck: MemoryCard[] = [];
  PAIR_DEFS.forEach((def) => {
    deck.push({ uid: `${def.pair}-a`, ...def });
    deck.push({ uid: `${def.pair}-b`, ...def });
  });
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

const CardArt: React.FC<{ pair: PairKey }> = ({ pair }) => {
  switch (pair) {
    case 'hat':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 sm:w-20 sm:h-20">
          <circle cx="24" cy="24" r="11" fill="#F472B6" stroke="#5B4B66" strokeWidth="2.5" />
          <circle cx="56" cy="24" r="11" fill="#F472B6" stroke="#5B4B66" strokeWidth="2.5" />
          <circle cx="24" cy="24" r="5.5" fill="#FFF" />
          <circle cx="56" cy="24" r="5.5" fill="#FFF" />
          <circle cx="25" cy="24" r="2.8" fill="#3B1D4A" />
          <circle cx="55" cy="24" r="2.8" fill="#3B1D4A" />
          <path d="M12 56 C12 28, 68 28, 68 56 Z" fill="#F472B6" stroke="#5B4B66" strokeWidth="2.5" />
          <path d="M10 56 Q20 48 30 56 Q40 48 50 56 Q60 48 70 56 L68 64 L12 64 Z" fill="#FBCFE8" stroke="#5B4B66" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M33 43 Q40 48 47 43" fill="none" stroke="#831843" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case 'bunny':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 sm:w-20 sm:h-20">
          <ellipse cx="30" cy="24" rx="7" ry="16" fill="#DDD6FE" stroke="#5B4B66" strokeWidth="2.4" />
          <ellipse cx="50" cy="24" rx="7" ry="16" fill="#DDD6FE" stroke="#5B4B66" strokeWidth="2.4" />
          <ellipse cx="30" cy="25" rx="3.2" ry="9" fill="#F9A8D4" />
          <ellipse cx="50" cy="25" rx="3.2" ry="9" fill="#F9A8D4" />
          <circle cx="40" cy="48" r="19" fill="#EDE9FE" stroke="#5B4B66" strokeWidth="2.5" />
          <circle cx="33" cy="46" r="2.8" fill="#3B1D4A" />
          <circle cx="47" cy="46" r="2.8" fill="#3B1D4A" />
          <ellipse cx="27" cy="51" rx="4" ry="2.2" fill="#F9A8D4" opacity="0.8" />
          <ellipse cx="53" cy="51" rx="4" ry="2.2" fill="#F9A8D4" opacity="0.8" />
          <path d="M37 52 Q40 56 43 52" fill="none" stroke="#5B4B66" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'moon':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 sm:w-20 sm:h-20">
          <path
            d="M48 16 C29 18, 16 34, 21 51 C26 66, 44 73, 58 62 C44 64, 34 52, 36 37 C37 28, 42 21, 48 16 Z"
            fill="#FCD34D"
            stroke="#5B4B66"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <polygon points="56,22 58,28 64,28 59,32 61,38 56,34 51,38 53,32 48,28 54,28" fill="#F472B6" stroke="#5B4B66" strokeWidth="1.5" />
          <circle cx="62" cy="47" r="3" fill="#A78BFA" />
        </svg>
      );
    case 'slipper':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 sm:w-20 sm:h-20">
          <ellipse cx="40" cy="48" rx="26" ry="15" fill="#F472B6" stroke="#5B4B66" strokeWidth="2.6" />
          <ellipse cx="40" cy="44" rx="18" ry="9" fill="#FBCFE8" />
          <circle cx="29" cy="34" r="6" fill="#F9A8D4" stroke="#5B4B66" strokeWidth="2.2" />
          <circle cx="47" cy="34" r="6" fill="#F9A8D4" stroke="#5B4B66" strokeWidth="2.2" />
          <circle cx="29" cy="34" r="2.2" fill="#3B1D4A" />
          <circle cx="47" cy="34" r="2.2" fill="#3B1D4A" />
          <path d="M35 45 Q40 49 45 45" fill="none" stroke="#831843" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'yarn':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 sm:w-20 sm:h-20">
          <circle cx="40" cy="40" r="22" fill="#7DD3FC" stroke="#5B4B66" strokeWidth="2.5" />
          <path d="M22 33 Q40 24 58 34" fill="none" stroke="#0284C7" strokeWidth="2.4" />
          <path d="M19 44 Q40 34 61 44" fill="none" stroke="#0284C7" strokeWidth="2.4" />
          <path d="M26 55 Q42 46 56 54" fill="none" stroke="#0284C7" strokeWidth="2.4" />
          <path d="M56 54 Q68 62 62 68 Q56 72 68 74" fill="none" stroke="#0284C7" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );
    case 'pillow':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 sm:w-20 sm:h-20">
          <rect x="14" y="20" width="52" height="40" rx="14" fill="#86EFAC" stroke="#5B4B66" strokeWidth="2.5" />
          <rect x="20" y="26" width="40" height="28" rx="10" fill="#BBF7D0" />
          <path
            d="M40 49 C31 41, 28 32, 34 30 C37 29, 40 32, 40 34 C40 32, 43 29, 46 30 C52 32, 49 41, 40 49 Z"
            fill="#F472B6"
            stroke="#5B4B66"
            strokeWidth="1.8"
          />
        </svg>
      );
  }
};

export const BedroomMemory: React.FC<BedroomMemoryProps> = ({ onComplete, hintSignal }) => {
  const initialDeck = useMemo(() => createDeck(), []);
  const [cards] = useState<MemoryCard[]>(initialDeck);
  const [flipped, setFlipped] = useState<string[]>([]);
  const [matchedPairs, setMatchedPairs] = useState<PairKey[]>([]);
  const [moves, setMoves] = useState(0);
  const [busy, setBusy] = useState(false);
  const [hintUids, setHintUids] = useState<string[]>([]);
  const [lastHintSignal, setLastHintSignal] = useState(0);
  const [message, setMessage] = useState('Flip two cards to find all 6 cozy bedroom pairs!');
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  useEffect(() => {
    if (hintSignal === lastHintSignal) return;
    setLastHintSignal(hintSignal);
    if (busy) return;
    const unmatched = cards.filter((c) => !matchedPairs.includes(c.pair));
    if (unmatched.length === 0) return;
    const pickPair = unmatched[0].pair;
    const pairUids = cards.filter((c) => c.pair === pickPair).map((c) => c.uid);
    setHintUids(pairUids);
    sound.playHint();
    setMessage('Hint: Peek at the two glowing cards!');
    const t = window.setTimeout(() => setHintUids([]), 1600);
    timersRef.current.push(t);
  }, [hintSignal, lastHintSignal, busy, cards, matchedPairs]);

  const handleFlip = (card: MemoryCard) => {
    if (busy) return;
    if (matchedPairs.includes(card.pair)) return;
    if (flipped.includes(card.uid)) return;

    sound.playFlip();
    const nextFlipped = [...flipped, card.uid];
    setFlipped(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);
      setBusy(true);
      const first = cards.find((c) => c.uid === nextFlipped[0]);
      if (first && first.pair === card.pair) {
        const nextMatched = [...matchedPairs, card.pair];
        const t = window.setTimeout(() => {
          sound.playCorrect();
          setMatchedPairs(nextMatched);
          setFlipped([]);
          setHintUids([]);
          setBusy(false);
          if (nextMatched.length === PAIR_DEFS.length) {
            const totalMoves = moves + 1;
            const stars = totalMoves <= 10 ? 3 : totalMoves <= 14 ? 2 : 1;
            setMessage('All bedroom pairs matched! Cozy and tidy!');
            const wt = window.setTimeout(() => onComplete(stars), 550);
            timersRef.current.push(wt);
          } else {
            setMessage(`Sweet match! You found ${card.label}!`);
          }
        }, 320);
        timersRef.current.push(t);
      } else {
        const t = window.setTimeout(() => {
          sound.playWrong();
          setFlipped([]);
          setBusy(false);
          setMessage('Almost! Remember where those cards were hiding.');
        }, 720);
        timersRef.current.push(t);
      }
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto px-3 sm:px-4 pb-8">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white/90 rounded-2xl border border-[#F1D9EA] px-4 py-3 mb-4 shadow-sm">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-11 h-11 shrink-0 -my-1">
            <LuluPhotoCard activity="memory" size={44} />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-bold text-[#7C3AED] tabular-nums">
              Bedroom · {matchedPairs.length}/6 pairs · {moves} moves
            </p>
            <p className="text-sm sm:text-base font-bold text-[#3B1D4A] truncate">{message}</p>
          </div>
        </div>
      </div>

      {/* 12-card grid: 3x4 on narrow mobile, 4x3 on tablet/desktop */}
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 sm:gap-4 bg-white/85 rounded-3xl border-2 border-[#E9D5FF] p-3 sm:p-5 shadow-sm">
        {cards.map((card) => {
          const isMatched = matchedPairs.includes(card.pair);
          const isFaceUp = isMatched || flipped.includes(card.uid);
          const isHint = hintUids.includes(card.uid);

          return (
            <button
              key={card.uid}
              type="button"
              onClick={() => handleFlip(card)}
              disabled={isMatched}
              aria-label={isFaceUp ? card.label : 'Hidden memory card'}
              className={`memory-card-perspective aspect-[4/4.3] w-full rounded-2xl focus:outline-none focus-visible:ring-4 focus-visible:ring-purple-400 ${
                isHint ? 'animate-hint-bounce ring-4 ring-pink-400' : ''
              }`}
            >
              <div
                className={`memory-card-inner relative w-full h-full ${
                  isFaceUp ? 'memory-card-flipped' : ''
                }`}
              >
                {/* Card Back */}
                <div className="memory-card-face absolute inset-0 rounded-2xl border-2 border-[#D8B4FE] bg-gradient-to-br from-[#F472B6] via-[#C084FC] to-[#8B5CF6] shadow-md flex flex-col items-center justify-center">
                  <svg viewBox="0 0 48 48" className="w-10 h-10 opacity-90">
                    <circle cx="15" cy="18" r="5" fill="#FFF" />
                    <circle cx="24" cy="13" r="5" fill="#FFF" />
                    <circle cx="33" cy="18" r="5" fill="#FFF" />
                    <ellipse cx="24" cy="30" rx="11" ry="9" fill="#FFF" />
                  </svg>
                </div>

                {/* Card Front */}
                <div
                  className={`memory-card-face memory-card-front absolute inset-0 rounded-2xl border-2 shadow-sm flex flex-col items-center justify-center p-2 ${
                    isMatched ? 'border-[#10B981] ring-2 ring-emerald-200' : 'border-[#F1D9EA]'
                  }`}
                  style={{ backgroundColor: card.bg }}
                >
                  <CardArt pair={card.pair} />
                  <span className="mt-1 text-[11px] sm:text-xs font-bold text-[#3B1D4A] whitespace-nowrap">
                    {card.label}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
