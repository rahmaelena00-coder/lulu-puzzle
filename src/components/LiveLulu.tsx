import React, { useEffect, useState } from 'react';
import { sound } from '../game/audio';

export const LULU_EXACT_IMAGE = '/assets/aistudio/IMG-20261220-WA4521_80a2bb85.jpg';

export type LiveLuluMood =
  | 'idle'
  | 'happy'
  | 'wave'
  | 'jump'
  | 'laugh'
  | 'shake'
  | 'dance'
  | 'blush'
  | 'purr'
  | 'celebrate'
  | 'sleep'
  | 'thinking'
  | 'kiss';

export type LuluTapZone = 'cheek' | 'belly' | 'body';

interface FloatingHeart {
  id: number;
  x: number;
  y: number;
  color: string;
}

export interface LiveLuluProps {
  mood?: LiveLuluMood;
  size?: number;
  className?: string;
  dressColor?: string;
  hatColor?: string;
  lipstickColor?: string | null;
  blushColor?: string | null;
  blushIntensity?: number;
  eyeshadowColor?: string | null;
  eyeshadowVisible?: boolean;
  faceZoom?: boolean;
  interactive?: boolean;
  speechText?: string | null;
  sparkles?: boolean;
  poseBadge?: string;
  frameShape?: 'rounded' | 'circle' | 'mirror';
  onTapZone?: (zone: LuluTapZone) => void;
  overlay?: React.ReactNode;
}

function hexToHueDeg(hex?: string | null): number | null {
  if (!hex) return null;
  const norm = hex.trim().toLowerCase();
  // Keep exact original pink crochet dress for pink shades
  if (
    norm === '#f472b6' ||
    norm === '#ec4899' ||
    norm === '#f9a8d4' ||
    norm === '#fbcfe8' ||
    norm === '#db2777'
  ) {
    return null;
  }
  const clean = norm.replace('#', '');
  if (clean.length !== 6) return null;
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const d = max - min;
  if (d < 0.05) return null;
  let h = 0;
  if (max === r) h = ((g - b) / d) % 6;
  else if (max === g) h = (b - r) / d + 2;
  else h = (r - g) / d + 4;
  h = Math.round(h * 60);
  if (h < 0) h += 360;
  // Base crochet pink in the photo sits near hue ~342 deg
  let delta = h - 342;
  if (delta > 180) delta -= 360;
  if (delta < -180) delta += 360;
  return delta;
}

export const LiveLulu: React.FC<LiveLuluProps> = ({
  mood = 'idle',
  size = 200,
  className = '',
  dressColor = '#F472B6',
  hatColor = '#F472B6',
  lipstickColor = null,
  blushColor = '#F472B6',
  blushIntensity = 0.2,
  eyeshadowColor = null,
  eyeshadowVisible = false,
  faceZoom = false,
  interactive = true,
  speechText = null,
  sparkles = false,
  poseBadge,
  frameShape = 'rounded',
  onTapZone,
  overlay,
}) => {
  const [tapMood, setTapMood] = useState<LiveLuluMood | null>(null);
  const [tapBubble, setTapBubble] = useState<string | null>(null);
  const [hearts, setHearts] = useState<FloatingHeart[]>([]);
  const [animTick, setAnimTick] = useState(0);

  const effectiveMood: LiveLuluMood = tapMood || mood;
  const isLaughing =
    effectiveMood === 'laugh' || effectiveMood === 'celebrate' || effectiveMood === 'dance';
  const isBlushing =
    effectiveMood === 'blush' || Boolean(blushColor && blushIntensity > 0.48);
  const isPurring = effectiveMood === 'purr';
  const isShaking = effectiveMood === 'shake';
  const isJumping = effectiveMood === 'jump';
  const isDancing = effectiveMood === 'dance' || effectiveMood === 'celebrate';
  const isCompact = size <= 64;

  useEffect(() => {
    if (!tapMood && !tapBubble) return;
    const t = window.setTimeout(() => {
      setTapMood(null);
      setTapBubble(null);
    }, 1050);
    return () => window.clearTimeout(t);
  }, [tapMood, tapBubble, animTick]);

  const spawnHearts = (count: number, centerX: number, centerY: number) => {
    const palette = ['#EC4899', '#F43F5E', '#C084FC', '#F472B6'];
    const batch = Array.from({ length: count }, (_, i) => ({
      id: Date.now() + Math.random() + i,
      x: centerX + (i - (count - 1) / 2) * 20 + (Math.random() - 0.5) * 12,
      y: centerY - Math.random() * 12,
      color: palette[i % palette.length],
    }));
    setHearts((prev) => [...prev.slice(-8), ...batch]);
    window.setTimeout(() => {
      const ids = new Set(batch.map((h) => h.id));
      setHearts((prev) => prev.filter((h) => !ids.has(h.id)));
    }, 1100);
  };

  const triggerZone = (zone: LuluTapZone, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (!interactive) return;
    setAnimTick((n) => n + 1);
    if (zone === 'cheek') {
      sound.playGiggle();
      setTapMood('blush');
      setTapBubble('Teehee! 😊');
      spawnHearts(3, 50, 30);
    } else if (zone === 'belly') {
      sound.playPurr();
      setTapMood('purr');
      setTapBubble('Purr~ 💜');
      spawnHearts(2, 50, 56);
    } else {
      sound.playMeow();
      setTapMood('jump');
      setTapBubble('Meow! 💖');
      spawnHearts(4, 50, 22);
    }
    onTapZone?.(zone);
  };

  const outerAnimClass = isCompact
    ? ''
    : isDancing
      ? 'animate-lulu-dance'
      : isJumping
        ? 'animate-lulu-jump'
        : isShaking
          ? 'animate-lulu-shake'
          : isLaughing
            ? 'animate-lulu-laugh'
            : isPurring
              ? 'animate-lulu-purr'
              : 'animate-lulu-bounce';

  const displayBubble = !isCompact ? tapBubble || speechText : null;
  const dressHue = hexToHueDeg(dressColor);
  const hatHue = hexToHueDeg(hatColor);

  // Frame dimensions matching exact photo crop without distortion
  const frameHeight = faceZoom ? size : Math.round(size * 1.04);

  // Exact crop positioning for the 9:16 uploaded cat image:
  // Full cat (frog hat eyes y=22%, slippers y=68%, centered x=48%)
  // Face zoom (frog hat y=21.5%, neck bow y=43.5%, centered x=51%)
  const imgStageStyle: React.CSSProperties = faceZoom
    ? {
        position: 'absolute',
        width: '262%',
        left: '-83.5%',
        top: '-97%',
      }
    : {
        position: 'absolute',
        width: '128%',
        left: '-11.5%',
        top: '-45%',
      };

  const radiusClass =
    frameShape === 'circle'
      ? 'rounded-full'
      : frameShape === 'mirror'
        ? 'rounded-[2.4rem]'
        : isCompact
          ? 'rounded-full'
          : 'rounded-[2rem]';

  // Soft pose tilt for subtle variation without altering her exact look
  const poseTransform =
    effectiveMood === 'wave'
      ? 'rotate(-2deg)'
      : effectiveMood === 'thinking'
        ? 'rotate(3deg)'
        : effectiveMood === 'kiss'
          ? 'scale(1.04)'
          : undefined;

  return (
    <div
      className={`relative inline-flex flex-col items-center justify-end select-none ${className}`}
      style={{ width: size }}
    >
      {/* Cute Comic Speech Bubble */}
      {displayBubble && (
        <div
          key={displayBubble + (tapBubble ? animTick : '')}
          className="relative mb-2 px-4 py-1.5 rounded-2xl bg-white border-2 border-[#F472B6] shadow-[0_6px_16px_rgba(236,72,153,0.22)] font-display text-sm font-bold text-[#6D28D9] whitespace-nowrap animate-pop-in z-20"
        >
          {displayBubble}
          <span
            aria-hidden="true"
            className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3.5 h-3.5 bg-white border-r-2 border-b-2 border-[#F472B6] rotate-45"
          />
        </div>
      )}

      {/* Animated Character Frame */}
      <div
        key={isJumping || isShaking || tapMood ? `m-${animTick}` : 'base'}
        className={`relative ${outerAnimClass} ${interactive ? 'cursor-pointer' : ''}`}
        style={{ width: size, height: frameHeight, transform: poseTransform }}
        onClick={(e) => triggerZone('body', e)}
        role="img"
        aria-label="Lulu the adorable grey tabby cat wearing a pink crochet frog hat, frog dress, and pink frog slippers"
      >
        {/* Floating Hearts on tap */}
        {hearts.map((h) => (
          <span
            key={h.id}
            aria-hidden="true"
            className="pointer-events-none absolute z-30 text-lg animate-meow-pop"
            style={{ left: `${h.x}%`, top: `${h.y}%`, color: h.color }}
          >
            💖
          </span>
        ))}

        {/* Clipped Exact Photo Frame */}
        <div
          className={`relative w-full h-full ${radiusClass} overflow-hidden bg-[#FCE7F3] ${
            isCompact
              ? 'border-2 border-white shadow-sm ring-2 ring-[#F9A8D4]'
              : 'border-[4px] border-white shadow-[0_14px_34px_rgba(236,72,153,0.28)] ring-4 ring-[#F9A8D4]/70'
          }`}
        >
          {/* Breathing exact image canvas (coordinates match the real 9:16 photo!) */}
          <div className={isCompact ? 'relative w-full h-full' : 'relative w-full h-full animate-lulu-breathe'}>
            <div style={imgStageStyle}>
              <img
                src={LULU_EXACT_IMAGE}
                alt="Lulu the cute grey tabby cat in pink crochet frog hat, dress, and slippers"
                draggable={false}
                className="block w-full h-auto select-none pointer-events-none"
                referrerPolicy="no-referrer"
              />

              {/* Live Dress Color Tint Layer (keeps realistic crochet texture & frog pocket!) */}
              {!faceZoom && dressHue !== null && (
                <img
                  src={LULU_EXACT_IMAGE}
                  alt=""
                  aria-hidden="true"
                  draggable={false}
                  className="pointer-events-none select-none absolute inset-0 w-full h-full"
                  style={{
                    filter: `hue-rotate(${dressHue}deg) saturate(1.18)`,
                    clipPath: 'polygon(22% 43%, 44% 41%, 63% 44%, 75% 58%, 68% 63%, 28% 63%, 20% 56%)',
                    WebkitMaskImage:
                      'radial-gradient(ellipse 30% 13% at 48% 53.5%, rgba(0,0,0,0.95) 68%, rgba(0,0,0,0) 100%)',
                    maskImage:
                      'radial-gradient(ellipse 30% 13% at 48% 53.5%, rgba(0,0,0,0.95) 68%, rgba(0,0,0,0) 100%)',
                  }}
                />
              )}

              {/* Live Hat Color Tint Layer for Dress Up Closet */}
              {!faceZoom && hatHue !== null && (
                <img
                  src={LULU_EXACT_IMAGE}
                  alt=""
                  aria-hidden="true"
                  draggable={false}
                  className="pointer-events-none select-none absolute inset-0 w-full h-full"
                  style={{
                    filter: `hue-rotate(${hatHue}deg) saturate(1.15)`,
                    WebkitMaskImage:
                      'radial-gradient(ellipse 22% 11% at 48% 28%, rgba(0,0,0,0.88) 45%, rgba(0,0,0,0) 100%)',
                    maskImage:
                      'radial-gradient(ellipse 22% 11% at 48% 28%, rgba(0,0,0,0.88) 45%, rgba(0,0,0,0) 100%)',
                  }}
                />
              )}

              {/* Live Eyeshadow Overlay on her REAL eyelids */}
              {eyeshadowVisible && eyeshadowColor && (
                <>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-200"
                    style={{
                      left: '45.8%',
                      top: '30.6%',
                      width: '9.5%',
                      height: '2.4%',
                      background: `radial-gradient(ellipse at center, ${eyeshadowColor} 0%, transparent 78%)`,
                      opacity: 0.78,
                      transform: 'translate(-50%, -50%) rotate(-12deg)',
                      filter: 'blur(2px)',
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-200"
                    style={{
                      left: '56.4%',
                      top: '29.8%',
                      width: '9.5%',
                      height: '2.4%',
                      background: `radial-gradient(ellipse at center, ${eyeshadowColor} 0%, transparent 78%)`,
                      opacity: 0.78,
                      transform: 'translate(-50%, -50%) rotate(-10deg)',
                      filter: 'blur(2px)',
                    }}
                  />
                </>
              )}

              {/* Live Blush Overlay on her REAL fluffy cheeks */}
              {(isBlushing || blushIntensity > 0.3) && blushColor && (
                <>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute rounded-full transition-all duration-200"
                    style={{
                      left: '43.2%',
                      top: '33.7%',
                      width: '10.5%',
                      height: '3.2%',
                      background: `radial-gradient(ellipse at center, ${blushColor} 0%, transparent 75%)`,
                      opacity: isBlushing ? 0.85 : blushIntensity,
                      transform: 'translate(-50%, -50%)',
                      filter: 'blur(3px)',
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute rounded-full transition-all duration-200"
                    style={{
                      left: '60.4%',
                      top: '32.6%',
                      width: '10.5%',
                      height: '3.2%',
                      background: `radial-gradient(ellipse at center, ${blushColor} 0%, transparent 75%)`,
                      opacity: isBlushing ? 0.85 : blushIntensity,
                      transform: 'translate(-50%, -50%)',
                      filter: 'blur(3px)',
                    }}
                  />
                </>
              )}

              {/* Live Glossy Lipstick Overlay aligned to her REAL smiling mouth */}
              {lipstickColor && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute rounded-full transition-all duration-200"
                  style={{
                    left: '52.2%',
                    top: '36.2%',
                    width: '9.8%',
                    height: '3.4%',
                    background: `radial-gradient(ellipse at 50% 60%, ${lipstickColor} 20%, rgba(255,255,255,0) 78%)`,
                    opacity: 0.82,
                    mixBlendMode: 'multiply',
                    transform: 'translate(-50%, -50%) rotate(-8deg)',
                  }}
                >
                  <span
                    className="block absolute rounded-full bg-white/70"
                    style={{ left: '28%', bottom: '18%', width: '40%', height: '24%', filter: 'blur(1px)' }}
                  />
                </div>
              )}

              {/* Interactive Hit Zones aligned directly to her REAL cheeks & belly */}
              {interactive && !isCompact && (
                <>
                  <button
                    type="button"
                    aria-label="Tickle Lulu's left cheek"
                    onClick={(e) => triggerZone('cheek', e)}
                    className="absolute rounded-full bg-transparent cursor-pointer focus:outline-none"
                    style={{ left: '37%', top: '31%', width: '13%', height: '6%' }}
                  />
                  <button
                    type="button"
                    aria-label="Tickle Lulu's right cheek"
                    onClick={(e) => triggerZone('cheek', e)}
                    className="absolute rounded-full bg-transparent cursor-pointer focus:outline-none"
                    style={{ left: '54%', top: '30%', width: '13%', height: '6%' }}
                  />
                  {!faceZoom && (
                    <button
                      type="button"
                      aria-label="Pet Lulu's belly"
                      onClick={(e) => triggerZone('belly', e)}
                      className="absolute rounded-full bg-transparent cursor-pointer focus:outline-none"
                      style={{ left: '32%', top: '46%', width: '36%', height: '15%' }}
                    />
                  )}
                </>
              )}
            </div>
          </div>

          {/* Optional overlay inside frame (bubbles, water droplets, towel) */}
          {overlay}
        </div>

        {/* Cute Pose / Action Sparkles */}
        {(sparkles || isDancing) && !isCompact && (
          <>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 -left-2 text-xl animate-sparkle z-20"
            >
              ✨
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 -right-2 text-xl animate-sparkle z-20"
              style={{ animationDelay: '0.45s' }}
            >
              💖
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-4 -left-3 text-lg animate-sparkle z-20"
              style={{ animationDelay: '0.8s' }}
            >
              ⭐
            </span>
          </>
        )}

        {/* Small Action / Pose Prop Badge */}
        {poseBadge && !isCompact && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-1 -right-1 w-9 h-9 rounded-full bg-white border-2 border-[#F9A8D4] shadow-md flex items-center justify-center text-lg z-20"
          >
            {poseBadge}
          </span>
        )}
      </div>
    </div>
  );
};
