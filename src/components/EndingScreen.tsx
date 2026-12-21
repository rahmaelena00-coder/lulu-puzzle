import React, { useEffect, useState } from 'react';
import { Check, RotateCcw, Share2, Star } from 'lucide-react';
import { sound } from '../game/audio';
import { DancingLuluShowcase } from './DancingLuluShowcase';

interface EndingScreenProps {
  totalStars: number;
  totalCoins: number;
  onPlayAgain: () => void;
  onBackToMap: () => void;
}

const FLYING_HEARTS = [
  { left: '8%', bottom: '8%', size: 28, color: '#F472B6', hx: '24px', hy: '-420px', hd: '3.2s', delay: '0s', hr: '20deg' },
  { left: '16%', bottom: '4%', size: 22, color: '#C084FC', hx: '-18px', hy: '-390px', hd: '3.8s', delay: '0.4s', hr: '-16deg' },
  { left: '26%', bottom: '12%', size: 32, color: '#EC4899', hx: '34px', hy: '-440px', hd: '3.1s', delay: '0.8s', hr: '18deg' },
  { left: '38%', bottom: '6%', size: 24, color: '#FB7185', hx: '-26px', hy: '-410px', hd: '3.5s', delay: '1.1s', hr: '-22deg' },
  { left: '50%', bottom: '10%', size: 34, color: '#F43F5E', hx: '16px', hy: '-460px', hd: '2.9s', delay: '0.2s', hr: '12deg' },
  { left: '62%', bottom: '5%', size: 26, color: '#A855F7', hx: '30px', hy: '-400px', hd: '3.6s', delay: '0.6s', hr: '-18deg' },
  { left: '72%', bottom: '11%', size: 30, color: '#F472B6', hx: '-22px', hy: '-430px', hd: '3.3s', delay: '1.3s', hr: '24deg' },
  { left: '82%', bottom: '7%', size: 24, color: '#FB7185', hx: '18px', hy: '-380px', hd: '3.9s', delay: '0.5s', hr: '-14deg' },
  { left: '90%', bottom: '12%', size: 28, color: '#EC4899', hx: '-32px', hy: '-440px', hd: '3.0s', delay: '1.0s', hr: '16deg' },
  { left: '12%', bottom: '18%', size: 20, color: '#F9A8D4', hx: '40px', hy: '-360px', hd: '4.1s', delay: '1.7s', hr: '-20deg' },
  { left: '44%', bottom: '16%', size: 22, color: '#C4B5FD', hx: '-36px', hy: '-400px', hd: '3.7s', delay: '1.4s', hr: '22deg' },
  { left: '78%', bottom: '18%', size: 22, color: '#F9A8D4', hx: '-28px', hy: '-370px', hd: '3.4s', delay: '1.9s', hr: '-15deg' },
];

export const EndingScreen: React.FC<EndingScreenProps> = ({
  totalStars,
  totalCoins,
  onPlayAgain,
  onBackToMap,
}) => {
  const [phase, setPhase] = useState<'run' | 'kiss'>('run');
  const [shareNote, setShareNote] = useState<string | null>(null);

  useEffect(() => {
    sound.playRoomWin();
    const kissTimer = window.setTimeout(() => {
      setPhase('kiss');
      sound.playKiss();
    }, 980);
    return () => window.clearTimeout(kissTimer);
  }, []);

  const handleShare = async () => {
    sound.playPop();
    const shareText = `I helped Lulu clean her whole house in Lulu Puzzle and earned ${totalStars}/15 stars and ${totalCoins} coins! Play free at https://puzzle.vexsaai.com`;
    try {
      if (navigator.share) {
        await navigator.share({
          title: 'Lulu Puzzle',
          text: shareText,
          url: 'https://puzzle.vexsaai.com',
        });
        setShareNote('Thanks for sharing!');
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareText);
        setShareNote('Share link copied!');
      } else {
        setShareNote('Visit puzzle.vexsaai.com to share!');
      }
    } catch {
      setShareNote('Visit puzzle.vexsaai.com to share!');
    }
    window.setTimeout(() => setShareNote(null), 2600);
  };

  return (
    <div className="min-h-screen w-full relative overflow-hidden flex flex-col items-center justify-center px-4 py-8 bg-gradient-to-b from-[#FDF2F8] via-[#FAF5FF] to-[#FCE7F3]">
      {/* Sparkling clean house rays backdrop */}
      <svg
        viewBox="0 0 1000 700"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none fixed inset-0 w-full h-full opacity-75"
        aria-hidden="true"
      >
        <polygon points="150,0 400,0 600,700 0,700" fill="rgba(255,255,255,0.45)" />
        <polygon points="620,0 820,0 1000,700 500,700" fill="rgba(255,255,255,0.35)" />
        {[
          { x: 140, y: 120, c: '#FDE047' },
          { x: 860, y: 110, c: '#FDE047' },
          { x: 240, y: 310, c: '#F9A8D4' },
          { x: 780, y: 270, c: '#C4B5FD' },
          { x: 120, y: 520, c: '#A78BFA' },
          { x: 880, y: 510, c: '#F472B6' },
          { x: 500, y: 80, c: '#FDE047' },
        ].map((s, i) => (
          <polygon
            key={i}
            points={`${s.x},${s.y - 16} ${s.x + 5},${s.y - 5} ${s.x + 16},${s.y} ${s.x + 5},${s.y + 5} ${s.x},${s.y + 16} ${s.x - 5},${s.y + 5} ${s.x - 16},${s.y} ${s.x - 5},${s.y - 5}`}
            fill={s.c}
            className="animate-sparkle"
            style={{ animationDelay: `${i * 0.28}s` }}
          />
        ))}
      </svg>

      {/* Flying hearts across the entire screen */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-10" aria-hidden="true">
        {FLYING_HEARTS.map((h, idx) => (
          <svg
            key={idx}
            viewBox="0 0 32 32"
            width={h.size}
            height={h.size}
            className="absolute animate-heart-fly"
            style={
              {
                left: h.left,
                bottom: h.bottom,
                animationDelay: h.delay,
                '--hx': h.hx,
                '--hy': h.hy,
                '--hd': h.hd,
                '--hr': h.hr,
              } as React.CSSProperties
            }
          >
            <path
              d="M16 28 C6 20, 3 11, 9 7 C12.5 5, 16 8, 16 10 C16 8, 19.5 5, 23 7 C29 11, 26 20, 16 28 Z"
              fill={h.color}
              stroke="#FFFFFF"
              strokeWidth="1.5"
            />
          </svg>
        ))}
      </div>

      {/* Main celebration card */}
      <div className="relative z-20 w-full max-w-xl text-center">
        <div className="relative inline-flex justify-center mb-4">
          <DancingLuluShowcase size={236} showControls={false} />
          {phase === 'kiss' && (
            <svg
              viewBox="0 0 40 40"
              className="pointer-events-none absolute -top-1 right-1 w-14 h-14 animate-kiss-float drop-shadow-md"
              aria-hidden="true"
            >
              <path
                d="M20 35 C7 25, 4 13, 12 9 C16 7, 20 11, 20 13 C20 11, 24 7, 28 9 C36 13, 33 25, 20 35 Z"
                fill="#F43F5E"
                stroke="#FFFFFF"
                strokeWidth="2.5"
              />
            </svg>
          )}
        </div>

        <div className="bg-white/94 rounded-3xl border-4 border-[#F9A8D4] px-6 py-6 sm:px-8 sm:py-7 shadow-[0_18px_40px_rgba(139,92,246,0.18)] animate-pop-in">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#6D28D9] leading-snug">
            Thank you! You helped me clean my house! You&apos;re the best!
          </h1>

          <div className="flex flex-wrap items-center justify-center gap-6 mt-5 py-3 px-4 rounded-2xl bg-[#FDF2F8] border border-[#F1D9EA] tabular-nums">
            <div className="flex items-center gap-2 font-display text-xl font-bold text-[#3B1D4A]">
              <Star className="w-6 h-6 fill-[#FBBF24] text-[#F59E0B]" />
              <span>{totalStars} / 15 Stars</span>
            </div>
            <div className="flex items-center gap-2 font-display text-xl font-bold text-[#B45309]">
              <span className="text-2xl" aria-hidden="true">🪙</span>
              <span>{totalCoins} Coins</span>
            </div>
          </div>

          {shareNote && (
            <div className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-[#10B981]">
              <Check className="w-4 h-4" />
              <span>{shareNote}</span>
            </div>
          )}

          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                sound.playPop();
                onPlayAgain();
              }}
              className="btn-candy w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-[#EC4899] to-[#8B5CF6] text-white font-display text-xl font-bold shadow-[0_6px_0_#7E22CE] border-2 border-white min-h-[58px] cursor-pointer"
            >
              <RotateCcw className="w-5 h-5" />
              <span>Play Again</span>
            </button>
            <button
              type="button"
              onClick={handleShare}
              className="btn-candy w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#F5F3FF] text-[#6D28D9] border-2 border-[#C4B5FD] font-display text-xl font-bold min-h-[58px] shadow-sm cursor-pointer"
            >
              <Share2 className="w-5 h-5" />
              <span>Share</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              sound.playPop();
              onBackToMap();
            }}
            className="mt-4 text-sm font-bold text-[#6E4E7D] hover:text-[#DB2777] underline-offset-4 hover:underline cursor-pointer"
          >
            Back to House Map
          </button>
        </div>

        <p className="mt-5 text-xs font-semibold text-[#6E4E7D]">
          © 2026 Lulu Puzzle - All Rights Reserved
        </p>
      </div>
    </div>
  );
};
