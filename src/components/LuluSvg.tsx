import React from 'react';
import { LiveLulu, LiveLuluMood } from './LiveLulu';

export type LuluMood = 'happy' | 'wave' | 'thinking' | 'celebrate' | 'kiss';

interface LuluSvgProps {
  mood?: LuluMood;
  className?: string;
  size?: number;
  dressColor?: string;
  hatColor?: string;
  interactive?: boolean;
}

export const LuluSvg: React.FC<LuluSvgProps> = ({
  mood = 'happy',
  className = '',
  size = 180,
  dressColor = '#F472B6',
  hatColor = '#F472B6',
  interactive = true,
}) => {
  const mapped: LiveLuluMood = mood === 'celebrate' ? 'dance' : mood;
  return (
    <LiveLulu
      mood={mapped}
      size={size}
      className={className}
      dressColor={dressColor}
      hatColor={hatColor}
      interactive={interactive}
      sparkles={mood === 'celebrate'}
    />
  );
};
