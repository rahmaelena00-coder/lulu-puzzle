import React from 'react';
import { BookOpen, Sparkles } from 'lucide-react';
import { GAMES_15, Game15Meta, LEARN_GAMES } from '../game/games15';
import { sound } from '../game/audio';

interface AllGamesSectionProps {
  onSelectGame: (game: Game15Meta) => void;
}

const GameCard: React.FC<{ game: Game15Meta; onSelect: (g: Game15Meta) => void; badge?: string }> = ({
  game,
  onSelect,
  badge,
}) => (
  <button
    type="button"
    onClick={() => {
      sound.playPop();
      onSelect(game);
    }}
    className="btn-candy text-left bg-white/95 rounded-3xl border-2 border-[#F1D9EA] p-4 sm:p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between min-h-[144px] cursor-pointer group"
  >
    <div className="flex items-start justify-between gap-3">
      <div className="w-14 h-14 rounded-2xl bg-[#FFF5FA] border border-[#F9A8D4] flex items-center justify-center text-3xl shrink-0 shadow-2xs group-hover:scale-105 transition-transform">
        {game.icon}
      </div>
      <div className="flex flex-col items-end gap-1">
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-[#FEF3C7] border border-[#FCD34D] text-xs font-bold text-[#B45309] tabular-nums">
          🪙 +{game.rewardCoins}
        </span>
        {badge && (
          <span className="px-2 py-0.5 rounded-lg bg-[#EDE9FE] text-[10px] font-extrabold text-[#6D28D9]">
            {badge}
          </span>
        )}
      </div>
    </div>

    <div className="mt-3">
      <h3 className="font-display text-lg font-bold text-[#3B1D4A] group-hover:text-[#DB2777] transition-colors leading-snug">
        {game.title}
      </h3>
      <p className="text-xs font-bold text-[#6E4E7D] mt-0.5 line-clamp-1">
        {game.subtitle}
      </p>
    </div>
  </button>
);

export const AllGamesSection: React.FC<AllGamesSectionProps> = ({ onSelectGame }) => {
  return (
    <div className="space-y-8">
      {/* New Section: Learn & Play (8 Educational Games) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-4 pb-2">
        <div className="text-center max-w-2xl mx-auto mb-6">
          <p className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#7C3AED] uppercase tracking-wider mb-1">
            <BookOpen className="w-4 h-4" />
            <span>Ages 4–12 · 8 Brain Games</span>
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#3B1D4A]">
            Learn &amp; Play
          </h2>
          <p className="text-sm sm:text-base font-bold text-[#6E4E7D] mt-1">
            Mazes, Dot to Dot, Word Search, Crossword, Kids Sudoku, Color by Numbers, Spot the Difference &amp; Hidden Picture!
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {LEARN_GAMES.map((game) => (
            <GameCard
              key={`learn-${game.id}`}
              game={game}
              onSelect={onSelectGame}
              badge={game.levels ? `${game.levels} Levels` : 'Learn'}
            />
          ))}
        </div>
      </section>

      {/* Section: All Games (31 Total) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
        <div className="text-center max-w-2xl mx-auto mb-6">
          <p className="inline-flex items-center gap-1 text-xs font-extrabold text-[#DB2777] uppercase tracking-wider mb-1">
            <Sparkles className="w-4 h-4" />
            <span>Huge {GAMES_15.length}-Game Collection</span>
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#3B1D4A]">
            All Games
          </h2>
          <p className="text-sm sm:text-base font-bold text-[#6E4E7D] mt-1">
            Tap any game to play with live animated Lulu, earn coins, and double rewards!
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {GAMES_15.map((game) => (
            <GameCard
              key={game.id}
              game={game}
              onSelect={onSelectGame}
              badge={game.levels ? `${game.levels} Lvls` : undefined}
            />
          ))}
        </div>
      </section>
    </div>
  );
};
