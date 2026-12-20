import React from 'react';
import { Play, Sparkles } from 'lucide-react';
import { GAMES_15, Game15Meta } from '../game/games15';
import { sound } from '../game/audio';

interface AllGamesSectionProps {
  onSelectGame: (game: Game15Meta) => void;
}

export const AllGamesSection: React.FC<AllGamesSectionProps> = ({ onSelectGame }) => {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <div className="text-center max-w-2xl mx-auto mb-8">
        <p className="inline-flex items-center gap-1 text-xs font-extrabold text-[#7C3AED] uppercase tracking-wider mb-1">
          <Sparkles className="w-4 h-4" />
          <span>Huge 15-Game Collection</span>
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#3B1D4A]">
          All Lulu Games
        </h2>
        <p className="text-sm sm:text-base font-bold text-[#6E4E7D] mt-1">
          Choose from 15 cozy puzzle and salon games! Play, solve, earn coins, and dress up Lulu.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {GAMES_15.map((game) => (
          <button
            key={game.id}
            type="button"
            onClick={() => {
              sound.playPop();
              onSelectGame(game);
            }}
            className="btn-candy text-left bg-white/95 rounded-3xl border-2 border-[#F1D9EA] p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between min-h-[140px] cursor-pointer group"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="w-14 h-14 rounded-2xl bg-[#FFF5FA] border border-[#F9A8D4] flex items-center justify-center text-3xl shrink-0 shadow-2xs group-hover:scale-105 transition-transform">
                {game.icon}
              </div>
              <div className="text-right">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-[#FEF3C7] border border-[#FCD34D] text-xs font-bold text-[#B45309] tabular-nums">
                  🪙 +{game.rewardCoins}
                </span>
              </div>
            </div>

            <div className="mt-3">
              <h3 className="font-display text-lg font-bold text-[#3B1D4A] group-hover:text-[#DB2777] transition-colors">
                {game.title}
              </h3>
              <p className="text-xs font-bold text-[#6E4E7D] mt-0.5 line-clamp-1">
                {game.subtitle}
              </p>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
};
