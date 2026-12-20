import React, { useEffect, useState } from 'react';
import { ArrowLeft, Check, Play, Share2 } from 'lucide-react';
import { Article, ARTICLES } from '../data/articles';
import { sound } from '../game/audio';
import { ArticleCoverArt } from './ArticlesPage';

interface ArticleDetailPageProps {
  article: Article;
  onBack: () => void;
  onPlayGame: () => void;
  onSelectArticle: (article: Article) => void;
}

export const ArticleDetailPage: React.FC<ArticleDetailPageProps> = ({
  article,
  onBack,
  onPlayGame,
  onSelectArticle,
}) => {
  const [shareNote, setShareNote] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.title = `${article.title} – Lulu Puzzle`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', article.excerpt);
  }, [article]);

  const handleShare = async () => {
    sound.playPop();
    const url = `https://puzzle.luluai.com/#articles/${article.slug}`;
    const text = `${article.title} — Read on Lulu Puzzle!`;
    try {
      if (navigator.share) {
        await navigator.share({ title: article.title, text, url });
        setShareNote('Thanks for sharing!');
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(`${text} ${url}`);
        setShareNote('Link copied!');
      } else {
        setShareNote('Visit puzzle.luluai.com to share!');
      }
    } catch {
      setShareNote('Visit puzzle.luluai.com to share!');
    }
    window.setTimeout(() => setShareNote(null), 2600);
  };

  const related = ARTICLES.filter((a) => a.id !== article.id).slice(0, 3);

  return (
    <main className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-7 sm:py-10 flex-1">
      {/* Top action strip: Back & Share */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <button
          type="button"
          onClick={() => {
            sound.playPop();
            onBack();
          }}
          className="btn-candy inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white border border-[#F1D9EA] text-sm font-bold text-[#3B1D4A] shadow-xs cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-[#DB2777]" />
          <span>Back to Articles</span>
        </button>

        <div className="flex items-center gap-2">
          {shareNote && (
            <span className="inline-flex items-center gap-1 text-xs font-bold text-[#10B981]">
              <Check className="w-4 h-4" />
              {shareNote}
            </span>
          )}
          <button
            type="button"
            onClick={handleShare}
            className="btn-candy inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[#F5F3FF] border border-[#C4B5FD] text-sm font-bold text-[#6D28D9] shadow-xs cursor-pointer"
          >
            <Share2 className="w-4 h-4" />
            <span>Share</span>
          </button>
        </div>
      </div>

      {/* Full Article Body */}
      <article className="bg-white/95 rounded-3xl border-2 border-[#F1D9EA] p-5 sm:p-8 lg:p-10 shadow-sm">
        <ArticleCoverArt article={article} large />

        <div className="mt-6 flex flex-wrap items-center gap-2 text-xs sm:text-sm font-bold text-[#6E4E7D]">
          <time dateTime={article.isoDate}>{article.date}</time>
          <span aria-hidden="true">·</span>
          <span className="text-[#7C3AED]">By {article.author}</span>
          <span aria-hidden="true">·</span>
          <span>{article.readTime}</span>
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#3B1D4A] mt-2 leading-tight [text-wrap:balance]">
          {article.title}
        </h1>

        <div className="mt-6 space-y-6 text-[#3B1D4A] text-[16px] leading-8 font-medium">
          {article.sections.map((section, idx) => (
            <section key={idx} className="space-y-3">
              {section.heading && (
                <h2 className="font-display text-2xl font-bold text-[#6D28D9] pt-2">
                  {section.heading}
                </h2>
              )}
              {section.paragraphs.map((p, pIdx) => (
                <p key={pIdx} className="text-[#452754]">
                  {p}
                </p>
              ))}
              {section.bullets && (
                <ul className="list-disc pl-6 space-y-2 text-[#452754] pt-1">
                  {section.bullets.map((b, bIdx) => (
                    <li key={bIdx}>{b}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {/* Friendly in-article callout to play Lulu Puzzle */}
        <div className="mt-10 p-6 rounded-3xl bg-gradient-to-r from-[#FDF2F8] via-[#FAF5FF] to-[#FCE7F3] border-2 border-[#F9A8D4] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <h3 className="font-display text-2xl font-bold text-[#6D28D9]">
              Ready to play Lulu Puzzle?
            </h3>
            <p className="text-sm font-bold text-[#513261] mt-1">
              Help Lulu clean all 5 cozy pastel rooms and earn golden stars!
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              sound.playPop();
              onPlayGame();
            }}
            className="btn-candy inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#EC4899] to-[#8B5CF6] text-white font-display text-lg font-bold shadow-[0_5px_0_#7E22CE] border-2 border-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Play className="w-5 h-5 fill-white" />
            <span>Play Now</span>
          </button>
        </div>
      </article>

      {/* More Articles */}
      <section className="mt-10">
        <h2 className="font-display text-2xl font-bold text-[#3B1D4A] mb-4">
          More Cozy Articles
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {related.map((rel) => (
            <button
              key={rel.id}
              type="button"
              onClick={() => {
                sound.playPop();
                onSelectArticle(rel);
              }}
              className="btn-candy text-left bg-white/95 rounded-2xl border-2 border-[#F1D9EA] p-3.5 shadow-xs cursor-pointer"
            >
              <div
                className={`h-24 rounded-xl bg-gradient-to-br ${rel.coverGradient} flex items-center justify-center gap-2 text-3xl`}
                aria-hidden="true"
              >
                <span>{rel.coverEmojis[0]}</span>
                <span>{rel.coverEmojis[1]}</span>
                <span>{rel.coverEmojis[2]}</span>
              </div>
              <p className="mt-2.5 font-display text-base font-bold text-[#3B1D4A] leading-snug line-clamp-2">
                {rel.title}
              </p>
              <p className="mt-1 text-xs font-bold text-[#7C3AED]">{rel.author}</p>
            </button>
          ))}
        </div>
      </section>
    </main>
  );
};
