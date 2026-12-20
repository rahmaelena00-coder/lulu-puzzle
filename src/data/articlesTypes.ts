export interface ArticleSection {
  heading?: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  isoDate: string;
  author: 'Lulu Team';
  readTime: string;
  coverEmojis: [string, string, string];
  coverGradient: string;
  accentColor: string;
  sections: ArticleSection[];
}
