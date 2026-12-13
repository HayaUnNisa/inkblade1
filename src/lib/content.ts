export interface ArticleFM {
  title: string;
  description: string;
  category: string;
  date: string;
  quiz?: string;
}

export interface Article extends ArticleFM {
  slug: string;
  words: number;
  minutes: number;
  Content: any;
}

export interface Question {
  q: string;
  options: string[];
  answer: number;
  explain: string;
}

export interface Quiz {
  slug: string;
  title: string;
  category: string;
  description: string;
  date: string;
  intro: string[];
  questions: Question[];
}

const mdModules = import.meta.glob('../data/articles/*.md', { eager: true }) as Record<string, any>;
const rawModules = import.meta.glob('../data/articles/*.md', { eager: true, query: '?raw', import: 'default' }) as Record<string, string>;

export function getArticles(): Article[] {
  return Object.entries(mdModules)
    .map(([path, mod]) => {
      const slug = path.split('/').pop()!.replace(/\.md$/, '');
      const raw = (rawModules[path] || '').replace(/^---[\s\S]*?---/, '');
      const words = raw.split(/\s+/).filter(Boolean).length;
      return {
        ...(mod.frontmatter as ArticleFM),
        slug,
        words,
        minutes: Math.max(3, Math.round(words / 220)),
        Content: mod.Content,
      };
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

const quizModules = import.meta.glob('../data/quizzes/*.json', { eager: true, import: 'default' }) as Record<string, Omit<Quiz, 'slug'>>;

export function getQuizzes(): Quiz[] {
  return Object.entries(quizModules)
    .map(([path, q]) => ({ ...q, slug: path.split('/').pop()!.replace(/\.json$/, '') }))
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}
