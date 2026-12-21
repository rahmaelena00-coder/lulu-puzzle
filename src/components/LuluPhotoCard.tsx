import React from 'react';
import { LiveLulu, LiveLuluMood } from './LiveLulu';

type LuluActivity =
  | 'cooking'
  | 'makeup'
  | 'dressup'
  | 'pet'
  | 'cleaning'
  | 'memory'
  | 'celebrate'
  | 'happy';

interface LuluPhotoCardProps {
  activity?: LuluActivity;
  size?: number;
  className?: string;
}

export const LuluPhotoCard: React.FC<LuluPhotoCardProps> = ({
  activity = 'happy',
  size = 140,
  className = '',
}) => {
  const getConfig = (): { mood: LiveLuluMood; emoji: string } => {
    switch (activity) {
      case 'cooking':
        return { mood: 'happy', emoji: '🍳' };
      case 'makeup':
        return { mood: 'blush', emoji: '💄' };
      case 'dressup':
        return { mood: 'wave', emoji: '👗' };
      case 'pet':
        return { mood: 'purr', emoji: '🫧' };
      case 'cleaning':
        return { mood: 'happy', emoji: '🧹' };
      case 'memory':
        return { mood: 'wave', emoji: '🃏' };
      case 'celebrate':
        return { mood: 'dance', emoji: '🌟' };
      default:
        return { mood: 'idle', emoji: '💖' };
    }
  };

  const cfg = getConfig();
  const isSmall = size <= 64;

  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 select-none ${className}`}
      style={{ width: size, height: size }}
    >
      <LiveLulu
        mood={cfg.mood}
        size={Math.round(size * (isSmall ? 0.98 : 0.94))}
        interactive={!isSmall}
        sparkles={activity === 'celebrate'}
        poseBadge={isSmall ? undefined : cfg.emoji}
        frameShape={isSmall ? 'circle' : 'rounded'}
      />
    </div>
  );
};
