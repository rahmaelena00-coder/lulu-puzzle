import React, { useMemo } from 'react';

interface ConfettiBurstProps {
  active?: boolean;
  count?: number;
  className?: string;
}

const CONFETTI_COLORS = ['#EC4899', '#A855F7', '#FBBF24', '#34D399', '#38BDF8', '#FB7185', '#F472B6'];

export const ConfettiBurst: React.FC<ConfettiBurstProps> = ({
  active = true,
  count = 36,
  className = '',
}) => {
  const pieces = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${(i * 97) % 100}%`,
      delay: `${((i * 17) % 140) / 100}s`,
      duration: `${2.2 + ((i * 23) % 14) / 10}s`,
      drift: `${((i % 2 === 0 ? 1 : -1) * (20 + ((i * 13) % 70)))}px`,
      rotate: `${(i % 2 === 0 ? 1 : -1) * (360 + ((i * 41) % 360))}deg`,
      color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
      isRound: i % 3 === 0,
      size: 7 + (i % 6),
    }));
  }, [count]);

  if (!active) return null;

  return (
    <div
      className={`pointer-events-none fixed inset-0 overflow-hidden z-[80] ${className}`}
      aria-hidden="true"
    >
      {pieces.map((p) => (
        <span
          key={p.id}
          className="absolute top-0 animate-confetti-fall"
          style={
            {
              left: p.left,
              width: `${p.size}px`,
              height: p.isRound ? `${p.size}px` : `${Math.round(p.size * 1.5)}px`,
              borderRadius: p.isRound ? '9999px' : '3px',
              backgroundColor: p.color,
              animationDelay: p.delay,
              '--cd': p.duration,
              '--cx': p.drift,
              '--cr': p.rotate,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
};
