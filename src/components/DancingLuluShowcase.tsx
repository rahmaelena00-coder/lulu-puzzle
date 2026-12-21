import React, { useMemo, useState } from 'react';
import { Pause, Play, RotateCw, Sparkles } from 'lucide-react';
import { sound } from '../game/audio';

const DANCING_LULU_IMG = '/assets/aistudio/IMG-20261220-WA8908_bf12efce.jpg';

const CONFETTI_COLORS = ['#EC4899', '#A855F7', '#FBBF24', '#34D399', '#38BDF8', '#FB7185', '#F472B6'];

interface DancingLuluShowcaseProps {
  size?: number;
  className?: string;
  showControls?: boolean;
  caption?: string;
}

export const DancingLuluShowcase: React.FC<DancingLuluShowcaseProps> = ({
  size = 264,
  className = '',
  showControls = true,
  caption = 'Dancing · Jumping · Clapping · Spinning!',
}) => {
  const [playing, setPlaying] = useState(true);
  const [runKey, setRunKey] = useState(0);

  const confetti = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        id: i,
        left: `${(i * 41 + 7) % 94}%`,
        delay: `${((i * 19) % 300) / 100}s`,
        dur: `${2.4 + ((i * 13) % 16) / 10}s`,
        drift: `${(i % 2 === 0 ? 1 : -1) * (12 + ((i * 11) % 34))}px`,
        rot: `${(i % 2 === 0 ? 1 : -1) * (280 + ((i * 37) % 240))}deg`,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        round: i % 3 === 0,
        w: 6 + (i % 5),
      })),
    []
  );

  const handleToggle = () => {
    sound.playPop();
    setPlaying((p) => !p);
  };

  const handleReplay = () => {
    sound.playGiggle();
    setPlaying(true);
    setRunKey((k) => k + 1);
  };

  return (
    <div className={`flex flex-col items-center gap-3 ${className}`}>
      {/* Looping Animated Stage */}
      <div
        className="relative overflow-hidden rounded-[2.25rem] border-[4px] border-white shadow-[0_20px_50px_rgba(236,72,153,0.28)] ring-4 ring-[#F9A8D4]/70 bg-gradient-to-b from-[#FCE7F3] via-[#FAF5FF] to-[#FBCFE8]"
        style={{ width: size, height: size }}
      >
        {/* Falling Confetti Loop */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden z-20" aria-hidden="true">
          {confetti.map((p) => (
            <span
              key={p.id}
              className="absolute -top-3 animate-stage-confetti"
              style={
                {
                  left: p.left,
                  width: `${p.w}px`,
                  height: p.round ? `${p.w}px` : `${Math.round(p.w * 1.5)}px`,
                  borderRadius: p.round ? '9999px' : '2px',
                  backgroundColor: p.color,
                  animationDelay: p.delay,
                  animationPlayState: playing ? 'running' : 'paused',
                  '--scd': p.dur,
                  '--scx': p.drift,
                  '--scr': p.rot,
                } as React.CSSProperties
              }
            />
          ))}
        </div>

        {/* Dancing, Jumping, Clapping, Spinning EXACT Cat Image */}
        <div
          key={runKey}
          className="relative w-full h-full flex items-center justify-center z-10 animate-lulu-choreography"
          style={{ animationPlayState: playing ? 'running' : 'paused' }}
          onClick={handleReplay}
        >
          <img
            src={DANCING_LULU_IMG}
            alt="Lulu the cute grey tabby cat in pink crochet frog hat and dress dancing happily with falling confetti"
            draggable={false}
            className="w-full h-full object-cover select-none cursor-pointer"
            referrerPolicy="no-referrer"
          />

          {/* Paw Clap Burst Icons synced with Clap phase (44% - 66%) */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-[38%] text-2xl animate-clap-pop drop-shadow-sm"
            style={{ animationPlayState: playing ? 'running' : 'paused' }}
          >
            👏
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-3 top-[38%] text-2xl animate-clap-pop drop-shadow-sm"
            style={{ animationPlayState: playing ? 'running' : 'paused', animationDelay: '0.12s' }}
          >
            ✨
          </span>
        </div>

        {/* Subtle Loop Badge */}
        <div className="pointer-events-none absolute top-3 left-3 z-30 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/88 backdrop-blur-xs border border-pink-200 text-[10px] font-extrabold text-[#DB2777] shadow-xs">
          <Sparkles className="w-3 h-3" />
          <span>{playing ? 'LOOPING' : 'PAUSED'}</span>
        </div>
      </div>

      {/* Caption & Playback Controls */}
      {showControls && (
        <div className="flex flex-col items-center gap-2">
          <p className="text-xs font-extrabold text-[#7C3AED]">{caption}</p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleToggle}
              className="btn-candy inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white border-2 border-[#F9A8D4] text-xs font-display font-bold text-[#DB2777] shadow-xs cursor-pointer"
            >
              {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{playing ? 'Pause' : 'Play'}</span>
            </button>
            <button
              type="button"
              onClick={handleReplay}
              className="btn-candy inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#EC4899] to-[#8B5CF6] text-white text-xs font-display font-bold shadow-xs cursor-pointer"
            >
              <RotateCw className="w-3.5 h-3.5" />
              <span>Replay Dance</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
