import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react';
import { Article, ARTICLES } from '../data/articles';

const VEXSA_ART_URL = '/assets/aistudio/IMG-20261220-WA4521_80a2bb85.jpg';

interface ArticlesPageProps {
  onSelectArticle: (article: Article) => void;
  onBackHome: () => void;
}

export const ArticleCoverArt: React.FC<{ article: Article; large?: boolean }> = ({
  article,
  large = false,
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className={`relative w-full overflow-hidden flex items-center justify-center bg-gradient-to-br ${article.coverGradient} ${
        large ? 'h-64 sm:h-80 rounded-3xl border-2 border-[#F1D9EA]' : 'h-48 rounded-2xl'
      }`}
    >
      {!imgError ? (
        <img
          src={VEXSA_ART_URL}
          alt={article.title}
          className="absolute inset-0 w-full h-full object-cover object-[50%_36%] filter brightness-[0.96]"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
        />
      ) : null}

      {/* Soft gradient wash & emoji overlay badge */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/15 to-transparent pointer-events-none" />

      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between pointer-events-none">
        <div className="flex items-center gap-1.5 bg-white/90 backdrop-blur-xs px-3 py-1.5 rounded-xl border border-white/60 shadow-xs">
          <span className="text-xl" aria-hidden="true">{article.coverEmojis[0]}</span>
          <span className="text-xl" aria-hidden="true">{article.coverEmojis[1]}</span>
          <span className="text-xl" aria-hidden="true">{article.coverEmojis[2]}</span>
        </div>
        <span className="text-xs font-extrabold text-white bg-black/40 px-2.5 py-1 rounded-lg backdrop-blur-xs">
          {article.readTime}
        </span>
      </div>
    </div>
  );
};

export const ArticlesPage: React.FC<ArticlesPageProps> = ({
  onSelectArticle,
  onBackHome,
}) => {
  React.useEffect(() => {
    document.title = 'Articles & Blog – Lulu Puzzle';
  }, []);

  return (
    <main className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 flex-1">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#7C3AED] uppercase tracking-wider mb-1">
            <BookOpen className="w-4 h-4" />
            <span>Lulu Puzzle Blog</span>
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#3B1D4A]">
            Cozy Articles &amp; Tips
          </h1>
          <p className="text-sm sm:text-base font-bold text-[#6E4E7D] mt-1 max-w-2xl">
            Kid-friendly guides on easy puzzle games, boosting memory, cozy cleaning habits, and
            relaxing after school.
          </p>
        </div>

        <button
          type="button"
          onClick={onBackHome}
          className="btn-candy flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white border border-[#F1D9EA] text-sm font-bold text-[#3B1D4A] shadow-xs cursor-pointer whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4 text-[#DB2777]" />
          <span>Back Home</span>
        </button>
      </div>

      {/* 6 Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {ARTICLES.map((article) => (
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
              <div className="mt-4 flex items-center gap-2 text-xs font-bold text-[#6E4E7D]">
                <time dateTime={article.isoDate}>{article.date}</time>
                <span aria-hidden="true">·</span>
                <span>{article.author}</span>
              </div>
              <h2 className="font-display text-xl font-bold text-[#3B1D4A] mt-1.5 group-hover:text-[#DB2777] transition-colors leading-snug">
                {article.title}
              </h2>
              <p className="text-sm font-semibold text-[#513261] mt-2 leading-relaxed line-clamp-3">
                {article.excerpt}
              </p>
            </button>

            <div className="mt-auto pt-4 flex items-center justify-between border-t border-[#F8E7F2] mt-4">
              <span className="text-xs font-bold text-[#7C3AED]">{article.readTime}</span>
              <button
                type="button"
                onClick={() => onSelectArticle(article)}
                className="btn-candy inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FDF2F8] border border-[#F9A8D4] text-xs font-bold text-[#DB2777] cursor-pointer whitespace-nowrap"
              >
                <span>Read Article</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
};
