import React, { useState } from 'react';
import { Menu, Music, Volume2, VolumeX, X } from 'lucide-react';
import { InfoPageId } from '../game/types';

export type NavSection = 'home' | 'play' | 'articles' | 'about' | 'contact';

interface SiteHeaderProps {
  active: NavSection;
  sfxEnabled: boolean;
  musicEnabled: boolean;
  onGoHome: () => void;
  onPlay: () => void;
  onGoArticles: () => void;
  onOpenInfo: (page: InfoPageId) => void;
  onToggleSfx: () => void;
  onToggleMusic: () => void;
}

const NAV_ITEMS: { id: NavSection; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'play', label: 'Play' },
  { id: 'articles', label: 'Articles' },
  { id: 'about', label: 'About Us' },
  { id: 'contact', label: 'Contact Us' },
];

export const SiteHeader: React.FC<SiteHeaderProps> = ({
  active,
  sfxEnabled,
  musicEnabled,
  onGoHome,
  onPlay,
  onGoArticles,
  onOpenInfo,
  onToggleSfx,
  onToggleMusic,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (id: NavSection) => {
    setMobileOpen(false);
    if (id === 'home') onGoHome();
    else if (id === 'play') onPlay();
    else if (id === 'articles') onGoArticles();
    else if (id === 'about') onOpenInfo('about');
    else if (id === 'contact') onOpenInfo('contact');
  };

  return (
    <header className="sticky top-0 z-30 w-full bg-[#FFF5FA]/95 backdrop-blur-sm border-b border-[#F1D9EA]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Zone 1: Brand wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="font-display text-xl sm:text-2xl font-bold bg-gradient-to-r from-[#EC4899] to-[#7C3AED] bg-clip-text text-transparent whitespace-nowrap shrink-0 cursor-pointer"
        >
          Lulu Puzzle
        </button>

        {/* Zone 2: Desktop top menu */}
        <nav
          aria-label="Main navigation"
          className="hidden md:flex items-center gap-6 text-sm font-bold text-[#513261]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`whitespace-nowrap shrink-0 pb-0.5 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#DB2777] border-b-2 border-[#EC4899]'
                    : 'hover:text-[#DB2777]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Audio buttons + Mobile menu toggle */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onToggleMusic}
            aria-label={musicEnabled ? 'Mute background music' : 'Enable background music'}
            className={`btn-candy flex items-center justify-center w-10 h-10 rounded-xl border cursor-pointer ${
              musicEnabled
                ? 'bg-[#F5F3FF] border-[#C4B5FD] text-[#6D28D9]'
                : 'bg-white border-[#E5E7EB] text-[#9CA3AF]'
            }`}
          >
            <Music className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onToggleSfx}
            aria-label={sfxEnabled ? 'Mute sound effects' : 'Enable sound effects'}
            className={`btn-candy flex items-center justify-center w-10 h-10 rounded-xl border cursor-pointer ${
              sfxEnabled
                ? 'bg-[#FDF2F8] border-[#F9A8D4] text-[#DB2777]'
                : 'bg-white border-[#E5E7EB] text-[#9CA3AF]'
            }`}
          >
            {sfxEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden btn-candy flex items-center justify-center w-10 h-10 rounded-xl bg-white border border-[#F1D9EA] text-[#3B1D4A] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden px-4 pb-4 pt-2 border-t border-[#F1D9EA] bg-[#FFF5FA] grid grid-cols-1 gap-1.5"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`text-left px-4 py-3 rounded-xl font-bold text-sm transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#FCE7F3] text-[#DB2777]'
                    : 'bg-white text-[#3B1D4A] border border-[#F1D9EA]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
};
