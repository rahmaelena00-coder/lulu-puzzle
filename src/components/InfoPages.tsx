import React from 'react';
import { ArrowLeft, Mail, Globe } from 'lucide-react';
import { InfoPageId } from '../game/types';

interface InfoPagesProps {
  page: InfoPageId;
  onSelectPage: (page: InfoPageId) => void;
  onClose: () => void;
}

const TABS: { id: InfoPageId; label: string }[] = [
  { id: 'about', label: 'About Us' },
  { id: 'contact', label: 'Contact Us' },
  { id: 'privacy', label: 'Privacy Policy' },
  { id: 'terms', label: 'Terms & Conditions' },
];

export const InfoPages: React.FC<InfoPagesProps> = ({ page, onSelectPage, onClose }) => {
  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-[#FFF5FA]/98 px-4 py-6 sm:py-10"
      role="dialog"
      aria-modal="true"
      aria-label="Lulu Puzzle information page"
    >
      <div className="max-w-3xl mx-auto bg-white rounded-3xl border-2 border-[#F1D9EA] shadow-lg overflow-hidden">
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-7 py-4 border-b border-[#F1D9EA] bg-[#FDF2F8]">
          <button
            type="button"
            onClick={onClose}
            className="btn-candy flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-[#F1D9EA] text-sm font-bold text-[#3B1D4A] whitespace-nowrap cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-[#DB2777]" />
            <span>Back to Game</span>
          </button>
          <span className="font-display font-bold text-lg text-[#6D28D9]">Lulu Puzzle</span>
        </div>

        {/* Navigation tabs */}
        <div className="flex flex-wrap items-center gap-2 px-5 sm:px-7 py-3 border-b border-[#F1D9EA] bg-[#FAF5FF]">
          {TABS.map((tab) => {
            const active = tab.id === page;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectPage(tab.id)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-[#EC4899] text-white shadow-sm'
                    : 'bg-white text-[#6E4E7D] hover:text-[#3B1D4A] border border-[#E9D5FF]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Content body — 100% English */}
        <div className="px-5 sm:px-8 py-6 sm:py-8 space-y-5 text-[#3B1D4A] leading-relaxed text-[15px]">
          {page === 'about' && (
            <>
              <h1 className="font-display text-3xl font-bold text-[#6D28D9]">About Us</h1>
              <p>
                Welcome to <strong>Lulu Puzzle</strong>, a cozy, kid-friendly browser puzzle game
                created at <strong>puzzle.luluai.com</strong>. Our mission is to bring gentle,
                colorful, and joyful mini-games that brighten your day on any phone, tablet, or
                desktop computer.
              </p>
              <p>
                In this adventure, players meet Lulu—a cheerful grey tabby cat wearing her
                favorite pink crocheted frog hat, pink frog dress, and fluffy pink slippers. Her
                house has gotten messy, and every puzzle you solve helps make one more room clean
                and shiny:
              </p>
              <ul className="list-disc pl-6 space-y-1.5 text-[#513261]">
                <li>
                  <strong>Kitchen:</strong> Sort yummy foods into the right baskets and spot 4
                  differences inside the open fridge.
                </li>
                <li>
                  <strong>Bedroom:</strong> Flip 12 pastel cards to match all 6 cozy bedroom pairs.
                </li>
                <li>
                  <strong>Bathroom:</strong> Solve a 9-piece jigsaw puzzle to reveal Lulu in her
                  bubbly bathroom.
                </li>
                <li>
                  <strong>Living Room:</strong> Carefully compare two charming scenes to find 5
                  hidden differences.
                </li>
                <li>
                  <strong>Final Room:</strong> Match 3 or more pastel charms to finish cleaning the
                  house and unlock Lulu&apos;s celebration.
                </li>
              </ul>
              <p>
                Lulu Puzzle is completely free to play, requires no downloads or sign-ups, and is
                designed to be safe, wholesome, and easy to enjoy for kids, girls, and cozy puzzle
                fans of all ages.
              </p>
            </>
          )}

          {page === 'contact' && (
            <>
              <h1 className="font-display text-3xl font-bold text-[#6D28D9]">Contact Us</h1>
              <p>
                We love hearing from players, parents, and fans of Lulu Puzzle! Whether you have a
                question, found a bug, or want to suggest a brand-new room or puzzle idea, please
                reach out anytime.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <a
                  href="mailto:ra882169@gmail.com"
                  className="flex items-center gap-3 p-4 rounded-2xl bg-[#FDF2F8] border border-[#F9A8D4] hover:bg-[#FCE7F3] transition-colors"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#EC4899] text-white flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#9D174D]">Email</p>
                    <p className="font-bold text-[#3B1D4A] truncate">ra882169@gmail.com</p>
                  </div>
                </a>
                <a
                  href="https://puzzle.luluai.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-4 rounded-2xl bg-[#F5F3FF] border border-[#C4B5FD] hover:bg-[#EDE9FE] transition-colors"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#8B5CF6] text-white flex items-center justify-center shrink-0">
                    <Globe className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#5B21B6]">Website</p>
                    <p className="font-bold text-[#3B1D4A] truncate">puzzle.luluai.com</p>
                  </div>
                </a>
              </div>
              <p className="text-sm text-[#6E4E7D]">
                Please allow up to 2–3 business days for email replies. When reporting a technical
                issue, letting us know your device and browser helps us fix it faster.
              </p>
            </>
          )}

          {page === 'privacy' && (
            <>
              <h1 className="font-display text-3xl font-bold text-[#6D28D9]">Privacy Policy</h1>
              <p className="text-sm text-[#6E4E7D]">Last updated: 2026</p>
              <p>
                At <strong>Lulu Puzzle</strong> (<strong>puzzle.luluai.com</strong>), respecting
                your privacy is very important to us. This Privacy Policy explains how information
                is handled when you visit and play our game.
              </p>
              <h2 className="font-display text-xl font-bold text-[#3B1D4A] pt-2">
                1. Local Game Progress
              </h2>
              <p>
                Your earned stars, collected coins, unlocked rooms, and sound settings are stored
                locally inside your own browser using <code>localStorage</code>. We do not collect
                your name, address, phone number, or account password to play Lulu Puzzle.
              </p>
              <h2 className="font-display text-xl font-bold text-[#3B1D4A] pt-2">
                2. Cookies and Advertising
              </h2>
              <p>
                To keep Lulu Puzzle free for everyone, third-party advertising partners such as
                Google AdSense may display family-friendly advertisements when enabled on{' '}
                <strong>puzzle.luluai.com</strong>. These partners may use cookies or similar
                technologies to serve and measure ads in accordance with their own privacy policies
                and applicable child-safety regulations.
              </p>
              <h2 className="font-display text-xl font-bold text-[#3B1D4A] pt-2">
                3. Children&apos;s Privacy
              </h2>
              <p>
                Lulu Puzzle is designed to be safe and wholesome for children and families. We do
                not knowingly collect personal information from children under 13. Parents or
                guardians can clear saved browser data at any time through their browser settings.
              </p>
              <h2 className="font-display text-xl font-bold text-[#3B1D4A] pt-2">
                4. Contact Regarding Privacy
              </h2>
              <p>
                If you have questions about this Privacy Policy, please email us at{' '}
                <a
                  href="mailto:ra882169@gmail.com"
                  className="font-bold text-[#DB2777] underline hover:text-[#9D174D]"
                >
                  ra882169@gmail.com
                </a>
                .
              </p>
            </>
          )}

          {page === 'terms' && (
            <>
              <h1 className="font-display text-3xl font-bold text-[#6D28D9]">
                Terms &amp; Conditions
              </h1>
              <p className="text-sm text-[#6E4E7D]">Last updated: 2026</p>
              <p>
                Welcome to <strong>Lulu Puzzle</strong> (<strong>puzzle.luluai.com</strong>). By
                accessing or playing this game, you agree to the following simple Terms &amp;
                Conditions.
              </p>
              <h2 className="font-display text-xl font-bold text-[#3B1D4A] pt-2">
                1. Personal Enjoyment
              </h2>
              <p>
                Lulu Puzzle is provided free of charge for personal, non-commercial entertainment.
                You may share the game link with friends and family, but you may not copy, resell,
                or redistribute the game code, artwork, or Lulu character without permission.
              </p>
              <h2 className="font-display text-xl font-bold text-[#3B1D4A] pt-2">
                2. In-Game Coins and Stars
              </h2>
              <p>
                All stars, coins, and unlocked room statuses earned in Lulu Puzzle are virtual
                in-game rewards with no real-world monetary value. Clearing your browser storage may
                reset your saved progress.
              </p>
              <h2 className="font-display text-xl font-bold text-[#3B1D4A] pt-2">
                3. Availability and Updates
              </h2>
              <p>
                We strive to keep Lulu Puzzle fast, fun, and accessible on modern mobile and
                desktop browsers. We may update puzzles, visuals, or these terms from time to time
                to improve the experience.
              </p>
              <h2 className="font-display text-xl font-bold text-[#3B1D4A] pt-2">
                4. Contact Information
              </h2>
              <p>
                Questions about these Terms &amp; Conditions may be sent to{' '}
                <a
                  href="mailto:ra882169@gmail.com"
                  className="font-bold text-[#DB2777] underline hover:text-[#9D174D]"
                >
                  ra882169@gmail.com
                </a>{' '}
                or via <strong>puzzle.luluai.com</strong>.
              </p>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 sm:px-8 py-4 border-t border-[#F1D9EA] bg-[#FDF2F8] text-center text-xs sm:text-sm font-semibold text-[#6E4E7D]">
          © 2026 Lulu Puzzle - All Rights Reserved
        </div>
      </div>
    </div>
  );
};
