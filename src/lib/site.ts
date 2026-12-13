export const SITE = {
  name: 'Inkblade',
  tagline: 'Sharp facts. Sharp minds.',
  url: 'https://inkblade.xyz',
  email: 'contact@inkblade.xyz',
  description:
    'Inkblade is a home for surprising, carefully checked fun facts and interactive trivia quizzes about movies, history, science, space, geography, animals, food and anime.',
};

export const CATEGORIES = [
  { slug: 'movies-tv', name: 'Movies & TV', blurb: 'Behind-the-scenes stories, film history and the craft of the screen.' },
  { slug: 'history', name: 'History', blurb: 'The strange, funny and unbelievable things that really happened.' },
  { slug: 'science', name: 'Science', blurb: 'Everyday questions, busted myths and the human body, explained clearly.' },
  { slug: 'space', name: 'Space', blurb: 'Planets, black holes, astronauts and the strangest corners of the universe.' },
  { slug: 'geography', name: 'Geography', blurb: 'Odd borders, record-breaking places and maps that lie to you.' },
  { slug: 'animals', name: 'Animals', blurb: 'Creatures that are smarter, stranger and tougher than you think.' },
  { slug: 'food-culture', name: 'Food & Culture', blurb: 'Where your favourite foods came from and what they really are.' },
  { slug: 'anime', name: 'Anime', blurb: 'The wild true stories behind the shows, studios and characters fans love.' },
] as const;

export type CategorySlug = (typeof CATEGORIES)[number]['slug'];

export const catName = (slug: string) => CATEGORIES.find((c) => c.slug === slug)?.name ?? slug;

export function formatDate(d: string) {
  return new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}
