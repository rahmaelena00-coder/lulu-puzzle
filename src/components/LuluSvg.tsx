import React from 'react';

export type LuluMood = 'happy' | 'wave' | 'thinking' | 'celebrate' | 'kiss';

interface LuluSvgProps {
  mood?: LuluMood;
  className?: string;
  size?: number;
}

/**
 * Lulu: Cute grey tabby cat wearing a pink frog dress, pink frog hat, and pink slippers.
 * Pure inline SVG — zero external image files.
 */
export const LuluSvg: React.FC<LuluSvgProps> = ({ mood = 'happy', className = '', size }) => {
  const isKiss = mood === 'kiss';
  const isCelebrate = mood === 'celebrate';
  const isThinking = mood === 'thinking';
  const isWave = mood === 'wave';

  return (
    <svg
      viewBox="0 0 240 280"
      width={size}
      height={size ? Math.round((size * 280) / 240) : undefined}
      className={`select-none overflow-visible ${className}`}
      role="img"
      aria-label="Lulu the cute grey tabby cat wearing a pink frog dress, frog hat, and pink slippers"
    >
      <defs>
        <linearGradient id="luluHatPink" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#F9A8D4" />
          <stop offset="100%" stopColor="#EC4899" />
        </linearGradient>
        <linearGradient id="luluHatLight" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FCE7F3" />
          <stop offset="100%" stopColor="#F472B6" />
        </linearGradient>
        <linearGradient id="luluFur" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#CBC5D3" />
          <stop offset="100%" stopColor="#9E97A8" />
        </linearGradient>
        <linearGradient id="luluDress" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FBCFE8" />
          <stop offset="55%" stopColor="#F472B6" />
          <stop offset="100%" stopColor="#DB2777" />
        </linearGradient>
        <linearGradient id="luluFrogGreen" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#BBF7D0" />
          <stop offset="100%" stopColor="#4ADE80" />
        </linearGradient>
      </defs>

      {/* Soft ground shadow */}
      <ellipse cx="120" cy="264" rx="54" ry="11" fill="rgba(109, 40, 217, 0.14)" />

      {/* Grey Tabby Tail */}
      <g className="animate-tail">
        <path
          d="M158 208 C196 202, 206 168, 190 154 C180 146, 174 162, 182 172 C188 180, 180 194, 156 196 Z"
          fill="url(#luluFur)"
          stroke="#5B4B66"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path d="M174 196 L181 205" stroke="#6B6275" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M187 183 L196 187" stroke="#6B6275" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M187 167 L195 162" stroke="#6B6275" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* Legs */}
      <rect x="92" y="218" width="22" height="32" rx="10" fill="url(#luluFur)" stroke="#5B4B66" strokeWidth="3" />
      <rect x="126" y="218" width="22" height="32" rx="10" fill="url(#luluFur)" stroke="#5B4B66" strokeWidth="3" />

      {/* Pink Slippers */}
      <g>
        <ellipse cx="98" cy="252" rx="22" ry="12" fill="#F472B6" stroke="#5B4B66" strokeWidth="3" />
        <ellipse cx="96" cy="249" rx="15" ry="7" fill="#FBCFE8" />
        <circle cx="84" cy="245" r="5" fill="#F9A8D4" stroke="#5B4B66" strokeWidth="2" />
        <circle cx="96" cy="241" r="5" fill="#F9A8D4" stroke="#5B4B66" strokeWidth="2" />
      </g>

      {/* Pink Frog Dress */}
      <g>
        <path
          d="M84 156 L156 156 C168 184, 174 206, 172 222 C164 230, 152 222, 144 228 C136 234, 128 222, 120 228 C112 222, 104 234, 96 228 C88 222, 76 230, 68 222 C66 206, 72 184, 84 156 Z"
          fill="url(#luluDress)"
          stroke="#5B4B66"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* Frog Patch on Dress */}
        <g transform="translate(120, 203)">
          <circle cx="-11" cy="-9" r="6.5" fill="url(#luluFrogGreen)" stroke="#5B4B66" strokeWidth="2" />
          <circle cx="11" cy="-9" r="6.5" fill="url(#luluFrogGreen)" stroke="#5B4B66" strokeWidth="2" />
          <ellipse cx="0" cy="0" rx="19" ry="12.5" fill="url(#luluFrogGreen)" stroke="#5B4B66" strokeWidth="2" />
          <circle cx="-11" cy="-9" r="2.6" fill="#3B1D4A" />
          <circle cx="11" cy="-9" r="2.6" fill="#3B1D4A" />
        </g>
      </g>

      {/* Arms */}
      <g
        transform={
          isCelebrate
            ? 'rotate(-118 82 164)'
            : isWave
              ? 'rotate(-108 82 164)'
              : isThinking
                ? 'rotate(-42 82 164)'
                : 'rotate(8 82 164)'
        }
        style={{ transition: 'transform 260ms ease' }}
      >
        <path
          d="M84 156 C66 164, 58 184, 66 196 C72 204, 82 198, 86 184 Z"
          fill="url(#luluFur)"
          stroke="#5B4B66"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </g>

      <g
        className={isKiss ? 'animate-paw-kiss' : undefined}
        transform={
          isCelebrate
            ? 'rotate(118 158 164)'
            : isKiss
              ? 'rotate(-68 158 164)'
              : 'rotate(-8 158 164)'
        }
        style={{ transition: 'transform 260ms ease' }}
      >
        <path
          d="M156 156 C174 164, 182 184, 174 196 C168 204, 158 198, 154 184 Z"
          fill="url(#luluFur)"
          stroke="#5B4B66"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </g>

      {/* Head */}
      <g>
        <ellipse cx="120" cy="112" rx="54" ry="48" fill="url(#luluFur)" stroke="#5B4B66" strokeWidth="3.2" />
        <ellipse cx="120" cy="126" rx="22" ry="15" fill="#F4EFF7" />
        <ellipse cx="88" cy="124" rx="10" ry="6" fill="#F9A8D4" opacity="0.72" />
        <ellipse cx="152" cy="124" rx="10" ry="6" fill="#F9A8D4" opacity="0.72" />
        <ellipse cx="99" cy="110" rx="8.5" ry="10.5" fill="#3B1D4A" />
        <ellipse cx="141" cy="110" rx="8.5" ry="10.5" fill="#3B1D4A" />
        <path
          d="M115 119 Q120 117 125 119 Q122 125 120 125 Q118 125 115 119 Z"
          fill="#F472B6"
          stroke="#5B4B66"
          strokeWidth="1.6"
        />
      </g>

      {/* Pink Frog Hat */}
      <g>
        <circle cx="84" cy="48" r="21" fill="url(#luluHatPink)" stroke="#5B4B66" strokeWidth="3.2" />
        <circle cx="84" cy="48" r="12.5" fill="#FFFFFF" stroke="#5B4B66" strokeWidth="2.4" />
        <circle cx="86" cy="49" r="6.8" fill="#3B1D4A" />

        <circle cx="156" cy="48" r="21" fill="url(#luluHatPink)" stroke="#5B4B66" strokeWidth="3.2" />
        <circle cx="156" cy="48" r="12.5" fill="#FFFFFF" stroke="#5B4B66" strokeWidth="2.4" />
        <circle cx="154" cy="49" r="6.8" fill="#3B1D4A" />

        <path
          d="M60 92 C58 50, 86 42, 120 42 C154 42, 182 50, 180 92 Z"
          fill="url(#luluHatPink)"
          stroke="#5B4B66"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
      </g>

      {isKiss && (
        <g className="animate-kiss-float" transform="translate(132, 126)">
          <path
            d="M0 6 C-8 -6, -18 4, 0 18 C18 4, 8 -6, 0 6 Z"
            fill="#F43F5E"
            stroke="#FFFFFF"
            strokeWidth="2"
          />
        </g>
      )}
    </svg>
  );
};
