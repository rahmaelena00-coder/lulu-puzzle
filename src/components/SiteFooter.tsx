import React from 'react';
import { InfoPageId } from '../game/types';

interface SiteFooterProps {
  onGoHome: () => void;
  onGoArticles: () => void;
  onOpenInfo: (page: InfoPageId) => void;
}

export const SiteFooter: React.FC<SiteFooterProps> = ({
  onGoHome,
  onGoArticles,
  onOpenInfo,
}) => {
  return (
    <footer className="relative z-10 w-full px-4 py-6 text-center border-t border-[#F1D9EA] bg-white/60">
      <nav
        aria-label="Footer navigation"
        className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs sm:text-sm font-bold text-[#6E4E7D] mb-2"
      >
        <button
          type="button"
          onClick={onGoHome}
          className="hover:text-[#DB2777] underline-offset-4 hover:underline cursor-pointer whitespace-nowrap"
        >
          Home
        </button>
        <span aria-hidden="true">·</span>
        <button
          type="button"
          onClick={onGoArticles}
          className="hover:text-[#DB2777] underline-offset-4 hover:underline cursor-pointer whitespace-nowrap"
        >
          Articles
        </button>
        <span aria-hidden="true">·</span>
        <button
          type="button"
          onClick={() => onOpenInfo('about')}
          className="hover:text-[#DB2777] underline-offset-4 hover:underline cursor-pointer whitespace-nowrap"
        >
          About Us
        </button>
        <span aria-hidden="true">·</span>
        <button
          type="button"
          onClick={() => onOpenInfo('contact')}
          className="hover:text-[#DB2777] underline-offset-4 hover:underline cursor-pointer whitespace-nowrap"
        >
          Contact Us
        </button>
        <span aria-hidden="true">·</span>
        <button
          type="button"
          onClick={() => onOpenInfo('privacy')}
          className="hover:text-[#DB2777] underline-offset-4 hover:underline cursor-pointer whitespace-nowrap"
        >
          Privacy Policy
        </button>
        <span aria-hidden="true">·</span>
        <button
          type="button"
          onClick={() => onOpenInfo('terms')}
          className="hover:text-[#DB2777] underline-offset-4 hover:underline cursor-pointer whitespace-nowrap"
        >
          Terms &amp; Conditions
        </button>
      </nav>
      <p className="text-[11px] sm:text-xs font-semibold text-[#6E4E7D]/85">
        © 2026 Lulu Puzzle - All Rights Reserved
      </p>
    </footer>
  );
};
