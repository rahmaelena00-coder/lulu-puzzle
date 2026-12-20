import React, { useEffect, useState } from 'react';
import { ArrowRight, Play } from 'lucide-react';
import { InfoPageId } from '../game/types';
import { Article, ARTICLES } from '../data/articles';
import { Game15Meta } from '../game/games15';
import { LuluSvg } from './LuluSvg';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
import { ArticleCoverArt } from './ArticlesPage';
import { AllGamesSection } from './AllGamesSection';

const NEW_LULU_LOGO_URL = '/assets/aistudio/IMG-20261220-WA4521_80a2bb85.jpg';

interface HomeScreenProps {
  onPlay: () => void;
  onSelectGame15: (game: Game15Meta) => void;
  onOpenDressUp: () => void;
  onGoArticles: () => void;
  onSelectArticle: (article: Article) => void;
  onOpenInfo: (page: InfoPageId) => void;
  sfxEnabled: boolean;
  musicEnabled: boolean;
  onToggleSfx: () => void;
  onToggleMusic: () => void;
  shortcutsDisabled?: boolean;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  onPlay,
  onSelectGame15,
  onOpenDressUp,
  onGoArticles,
  onSelectArticle,
  onOpenInfo,
  sfxEnabled,
  musicEnabled,
  onToggleSfx,
  onToggleMusic,
  shortcutsDisabled = false,
}) => {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    document.title = 'Lulu Puzzle – Cute Cat Room Cleaning Game';
  }, []);

  useEffect(() => {
    if (shortcutsDisabled) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (tag === 'BUTTON' || tag === 'A') return;
        e.preventDefault();
        onPlay();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onPlay, shortcutsDisabled]);

  const latestThree = ARTICLES.slice(0, 3);

  return (
    <div className="min-h-screen w-full flex flex-col justify-between relative overflow-x-clip bg-gradient-to-b from-[#FFF5FA] via-[#FAF5FF] to-[#FCE7F3]">
      {/* Background cover wash using the new main image */}
      {!imgError && (
        <div className="absolute inset-0 pointer-events-none opacity-15 overflow-hidden">
          <img
            src={NEW_LULU_LOGO_URL}
            alt=""
            className="w-full h-full object-cover filter blur-xl scale-110"
            referrerPolicy="no-referrer"
          />
        </div>
      )}

      {/* Top Navigation Menu: Home | Play | Articles | About Us | Contact Us */}
      <SiteHeader
        active="home"
        sfxEnabled={sfxEnabled}
        musicEnabled={musicEnabled}
        onGoHome={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        onPlay={onPlay}
        onGoArticles={onGoArticles}
        onOpenInfo={onOpenInfo}
        onToggleSfx={onToggleSfx}
        onToggleMusic={onToggleMusic}
      />

      <main className="relative z-10 flex-1 w-full">
        {/* Hero Section with the new uploaded MAIN logo / hero image */}
        <section className="max-w-5xl mx-auto flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-12 px-4 pt-6 sm:pt-10 pb-10">
          {!imgError ? (
            <div className="relative shrink-0 animate-float-gentle">
              <div className="w-[260px] sm:w-[310px] lg:w-[340px] rounded-[2rem] overflow-hidden border-4 border-white shadow-[0_20px_50px_rgba(236,72,153,0.28)] bg-[#FFF8FB]">
                <img
                  src={NEW_LULU_LOGO_URL}
                  alt="Lulu Puzzle main logo artwork"
                  className="w-full h-auto block object-cover aspect-[9/14.5] object-[50%_50%]"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                />
              </div>
            </div>
          ) : (
            <div className="animate-float-gentle">
              <LuluSvg mood="wave" size={220} />
            </div>
          )}

          <div className="flex flex-col items-center lg:items-start text-center lg:text-left max-w-md">
            <p className="text-xs sm:text-sm font-extrabold tracking-widest uppercase text-[#8B5CF6] mb-1">
              puzzle.vexsaai.com
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.12] bg-gradient-to-r from-[#EC4899] via-[#C026D3] to-[#7C3AED] bg-clip-text text-transparent py-1">
              Lulu Puzzle
            </h1>
            <p className="text-base sm:text-lg font-bold text-[#513261] mt-3 mb-6">
              15 Cozy Games! Help Lulu clean her house, cook cakes, style outfits, and play fun puzzles.
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 w-full">
              <button
                type="button"
                onClick={onPlay}
                className="btn-candy flex items-center justify-center gap-2 px-9 py-4 rounded-full bg-gradient-to-r from-[#EC4899] to-[#8B5CF6] text-white font-display text-xl font-bold shadow-md cursor-pointer"
              >
                <Play className="w-6 h-6 fill-white" />
                <span>Pick Room to Clean</span>
              </button>

              <button
                type="button"
                onClick={onOpenDressUp}
                className="btn-candy flex items-center gap-2 px-6 py-4 rounded-full bg-white border-2 border-[#F9A8D4] text-[#DB2777] font-display text-lg font-bold shadow-xs cursor-pointer"
              >
                <span>👗 Dress Up Closet</span>
              </button>
            </div>
          </div>
        </section>

        {/* Section: All Games (15 cards) */}
        <AllGamesSection onSelectGame={onSelectGame15} />

        {/* Latest Articles Section */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-4 pb-12">
          <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#3B1D4A]">
                Latest Articles
              </h2>
              <p className="text-sm font-bold text-[#6E4E7D] mt-0.5">
                Cute puzzle tips, memory tricks, and cozy cleaning guides.
              </p>
            </div>
            <button
              type="button"
              onClick={onGoArticles}
              className="btn-candy inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-white border border-[#F1D9EA] text-sm font-bold text-[#DB2777] shadow-xs cursor-pointer whitespace-nowrap"
            >
              <span>View All 6 Articles</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {latestThree.map((article) => (
              <article
                key={article.id}
                className="flex flex-col bg-white/95 rounded-3xl border-2 border-[#F1D9EA] p-4 shadow-sm hover:shadow-md transition-shadow"
              >
                <button
                  type="button"
                  onClick={() => onSelectArticle(article)}
                  className="text-left block w-full cursor-pointer group"
                >
                  <ArticleCoverArt article={article} />
                  <div className="mt-3 flex items-center gap-2 text-xs font-bold text-[#6E4E7D]">
                    <time dateTime={article.isoDate}>{article.date}</time>
                    <span aria-hidden="true">·</span>
                    <span>{article.author}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#3B1D4A] mt-1 group-hover:text-[#DB2777] transition-colors leading-snug">
                    {article.title}
                  </h3>
                  <p className="text-sm font-semibold text-[#513261] mt-1.5 line-clamp-2">
                    {article.excerpt}
                  </p>
                </button>
                <div className="mt-auto pt-3 flex items-center justify-end">
                  <button
                    type="button"
                    onClick={() => onSelectArticle(article)}
                    className="inline-flex items-center gap-1 text-xs font-extrabold text-[#DB2777] hover:text-[#9D174D] cursor-pointer"
                  >
                    <span>Read more</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter
        onGoHome={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        onGoArticles={onGoArticles}
        onOpenInfo={onOpenInfo}
      />
    </div>
  );
};
