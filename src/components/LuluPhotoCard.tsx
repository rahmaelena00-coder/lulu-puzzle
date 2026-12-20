import React, { useState } from 'react';

const LULU_PHOTO = '/assets/aistudio/IMG-20261220-WA4521_80a2bb85.jpg';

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
  const [imgError, setImgError] = useState(false);

  // Activity-specific badge icon & border theme
  const getBadge = () => {
    switch (activity) {
      case 'cooking':
        return { emoji: '🍳', label: 'Chef Lulu' };
      case 'makeup':
        return { emoji: '💄', label: 'Salon Lulu' };
      case 'dressup':
        return { emoji: '👗', label: 'Stylist Lulu' };
      case 'pet':
        return { emoji: '🫧', label: 'Clean Lulu' };
      case 'cleaning':
        return { emoji: '🧹', label: 'Tidy Lulu' };
      case 'memory':
        return { emoji: '🃏', label: 'Smart Lulu' };
      case 'celebrate':
        return { emoji: '🌟', label: 'Yay Lulu!' };
      default:
        return { emoji: '💖', label: 'Sweet Lulu' };
    }
  };

  const badge = getBadge();

  if (imgError) {
    return (
      <div
        style={{ width: size, height: size }}
        className={`rounded-full bg-[#FCE7F3] border-4 border-[#F9A8D4] flex items-center justify-center text-4xl shadow-md ${className}`}
      >
        🐱
      </div>
    );
  }

  return (
    <div
      style={{ width: size, height: size }}
      className={`relative rounded-full overflow-hidden border-[4px] border-white shadow-[0_10px_30px_rgba(236,72,153,0.3)] ring-4 ring-[#F9A8D4] bg-[#FFF5FA] shrink-0 select-none ${className}`}
    >
      <img
        src={LULU_PHOTO}
        alt="Lulu the cute grey tabby cat in pink frog dress"
        className="w-full h-full object-cover object-[50%_38%] scale-110 hover:scale-105 transition-transform duration-300"
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
      />
      <div className="absolute bottom-1 right-1 bg-white/92 backdrop-blur-xs px-2 py-0.5 rounded-full border border-pink-200 text-[11px] font-extrabold text-[#DB2777] shadow-xs flex items-center gap-1">
        <span>{badge.emoji}</span>
      </div>
    </div>
  );
};
