import { ARTICLES_PART_1 } from './articlesPart1';
import { ARTICLES_PART_2 } from './articlesPart2';
import { Article } from './articlesTypes';

export type { Article, ArticleSection } from './articlesTypes';

export const ARTICLES: Article[] = [...ARTICLES_PART_1, ...ARTICLES_PART_2];

export function countArticleWords(article: Article): number {
  const parts: string[] = [article.title, article.excerpt];
  article.sections.forEach((s) => {
    if (s.heading) parts.push(s.heading);
    parts.push(...s.paragraphs);
    if (s.bullets) parts.push(...s.bullets);
  });
  return parts
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}
