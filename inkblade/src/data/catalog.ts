import type { Chapter, Series, Weekday } from './types';
import { seeded } from '@/lib/utils';

/* ════════════════════════════════════════════════════════════════════
   CATALOG
   ────────────────────────────────────────────────────────────────────
   This file is the single source of truth for every series on Inkblade.
   To publish your own comics see README.md → "Adding your comics".

   Quick version:
   1. Put page images in  public/comics/<slug>/<chapter>/001.webp, 002.webp …
   2. In the series entry below, replace `demoChapters(...)` with real
      chapters, using the `pages()` helper:

        chapters: [
          { number: 1, title: 'The First Cut', date: '2026-11-01',
            pages: pages('crimson-moonblade', 1, 24) },
        ]

   3. Add a cover at public/comics/<slug>/cover.webp and set `cover`.
   ════════════════════════════════════════════════════════════════════ */

/** Builds page URLs: /comics/<slug>/<chapter>/001.<ext> … */
export function pages(slug: string, chapter: number, count: number, ext = 'webp'): string[] {
  return Array.from({ length: count }, (_, i) => `/comics/${slug}/${chapter}/${String(i + 1).padStart(3, '0')}.${ext}`);
}

const TITLE_A = ['The', 'A', 'Beneath the', 'Before the', 'After the', 'Within the', 'Beyond the', 'Under the'];
const TITLE_B = [
  'Silent Blade', 'Red Tide', 'Paper Oath', 'Broken Lantern', 'First Snow', 'Iron Bell', 'Long Night',
  'Hidden Gate', 'Ash Garden', 'Moon Debt', 'Ninth Scroll', 'Last Duel', 'Falling Petals', 'Crow Market',
  'Glass Shrine', 'Storm Pact', 'Hollow Crown', 'Ink Serpent', 'River of Lies', 'Burning Sky',
];

/** Generates demo chapters until real ones are uploaded. Newest chapter dropped `latestDaysAgo` days ago. */
function demoChapters(slug: string, count: number, latestDaysAgo: number, every = 7): Chapter[] {
  const r = seeded(slug + 'ch');
  const now = Date.now();
  return Array.from({ length: count }, (_, i) => {
    const number = i + 1;
    const daysAgo = latestDaysAgo + (count - number) * every;
    const date = new Date(now - daysAgo * 86400000 - Math.floor(r() * 8) * 3600000).toISOString();
    const title = `${TITLE_A[Math.floor(r() * TITLE_A.length)]} ${TITLE_B[Math.floor(r() * TITLE_B.length)]}`;
    return { number, title, date, pages: [], placeholderPages: 14 + Math.floor(r() * 10) };
  });
}

type Seed = Omit<Series, 'chapters'> & { chapterCount: number; latestDaysAgo: number; every?: number };

const seeds: Seed[] = [
  {
    slug: 'crimson-moonblade', title: 'Crimson Moonblade', altTitle: '紅月の刃', kanji: '紅月',
    author: 'Ren Kagami', artist: 'Ren Kagami', status: 'Ongoing', year: 2023,
    genres: ['Action', 'Fantasy', 'Supernatural'], rating: 4.9, views: 48_200_000, follows: 1_940_000,
    synopsis:
      'Under a moon that bleeds every hundred years, the exiled swordsman Akane Shiro carries a blade that drinks memory instead of blood. Each cut erases a piece of who he was — and the shrine-lords who exiled him are counting on him forgetting why.',
    cover: '/theme/dark-cover.webp', banner: '/theme/dark-full.webp',
    palette: ['#e11d48', '#0b0a14'], schedule: 'Sat', direction: 'rtl', featured: true,
    weeklyScore: 98, monthlyScore: 97, chapterCount: 148, latestDaysAgo: 0.2,
  },
  {
    slug: 'sakura-oathkeeper', title: 'Sakura Oathkeeper', altTitle: '桜の誓い', kanji: '桜誓',
    author: 'Mio Hanazono', artist: 'Kei Arashi', status: 'Ongoing', year: 2024,
    genres: ['Fantasy', 'Adventure', 'Romance'], rating: 4.8, views: 36_700_000, follows: 1_520_000,
    synopsis:
      'Sworn to guard a sky-castle that only appears at sunrise, Yuki Shirogane has kept her oath for three hundred dawns. When a stranger climbs the waterfall stair carrying her own lost sword, the oath begins to unravel petal by petal.',
    cover: '/theme/light-cover.webp', banner: '/theme/light-full.webp',
    palette: ['#d03e74', '#f2ecfb'], schedule: 'Wed', direction: 'rtl', featured: true,
    weeklyScore: 95, monthlyScore: 96, chapterCount: 86, latestDaysAgo: 1,
  },
  {
    slug: 'ashen-ronin', title: 'Ashen Ronin', altTitle: '灰の浪人', kanji: '灰',
    author: 'Daichi Morimoto', artist: 'Daichi Morimoto', status: 'Ongoing', year: 2021,
    genres: ['Action', 'Historical', 'Martial Arts'], rating: 4.7, views: 29_100_000, follows: 980_000,
    synopsis:
      'In a province where the castle burned with its lord inside, one retainer survived — covered in the ash of everyone he failed. Now he sells his sword town by town, collecting the names of the men who lit the fire.',
    palette: ['#9ca3af', '#1f2937'], schedule: 'Mon', direction: 'rtl', featured: true,
    weeklyScore: 88, monthlyScore: 91, chapterCount: 212, latestDaysAgo: 2,
  },
  {
    slug: 'neon-kitsune', title: 'Neon Kitsune', altTitle: '電狐', kanji: '電狐',
    author: 'Aya Takeda', artist: 'Studio Hoshi', status: 'Ongoing', year: 2025,
    genres: ['Sci-Fi', 'Mystery', 'Thriller'], rating: 4.6, views: 18_400_000, follows: 760_000,
    synopsis:
      'Neo-Kyoto, 2189. A fox spirit trapped inside a city-wide AI starts leaving riddles in traffic lights. Hacker-courier Sora is the only one who can read them — and every answer gets someone erased from the grid.',
    palette: ['#22d3ee', '#1e1b4b'], schedule: 'Fri', direction: 'ltr',
    weeklyScore: 92, monthlyScore: 84, chapterCount: 54, latestDaysAgo: 0.6,
  },
  {
    slug: 'lantern-keeper', title: 'The Last Lantern Keeper', altTitle: '灯守', kanji: '灯',
    author: 'Hina Asakura', artist: 'Hina Asakura', status: 'Completed', year: 2019,
    genres: ['Slice of Life', 'Supernatural', 'Fantasy'], rating: 4.9, views: 22_800_000, follows: 1_100_000,
    synopsis:
      'Every night, an old woman lights the lanterns that guide lost spirits home. When her granddaughter inherits the job, she discovers each lantern holds a story — and one of them is waiting for her.',
    palette: ['#f59e0b', '#451a03'], schedule: 'Sun', direction: 'rtl',
    weeklyScore: 70, monthlyScore: 78, chapterCount: 96, latestDaysAgo: 120,
  },
  {
    slug: 'ten-thousand-swords', title: 'Tide of Ten Thousand Swords', altTitle: '万剣の潮', kanji: '万剣',
    author: 'Kaito Ryu', artist: 'Kaito Ryu', status: 'Ongoing', year: 2022,
    genres: ['Martial Arts', 'Action', 'Adventure'], rating: 4.5, views: 31_500_000, follows: 1_050_000,
    synopsis:
      'Once a decade the sea gives back the swords of drowned warriors. Fisherman\'s son Jin pulls up a blade that refuses to let go of his hand — and every sect on the coast wants it back.',
    palette: ['#3b82f6', '#082f49'], schedule: 'Thu', direction: 'rtl',
    weeklyScore: 86, monthlyScore: 89, chapterCount: 301, latestDaysAgo: 0.9, every: 3.5,
  },
  {
    slug: 'paper-crane-protocol', title: 'Paper Crane Protocol', altTitle: '折鶴', kanji: '鶴',
    author: 'Noa Fujii', artist: 'Ten Mizuki', status: 'Ongoing', year: 2025,
    genres: ['Sci-Fi', 'Thriller', 'Psychological'], rating: 4.4, views: 9_600_000, follows: 410_000,
    synopsis:
      'A thousand paper cranes grant one wish. A thousand cranes folded by a quantum lab grant something else entirely. Researcher Emi has folded nine hundred and ninety-nine.',
    palette: ['#f8fafc', '#334155'], schedule: 'Tue', direction: 'ltr',
    weeklyScore: 81, monthlyScore: 72, chapterCount: 38, latestDaysAgo: 0.1,
  },
  {
    slug: 'hollow-shrine', title: 'Hollow Shrine Detective', altTitle: '虚社探偵', kanji: '虚',
    author: 'Shun Kurosawa', artist: 'Ami Kurosawa', status: 'Ongoing', year: 2023,
    genres: ['Mystery', 'Supernatural', 'Horror'], rating: 4.6, views: 14_300_000, follows: 620_000,
    synopsis:
      'The shrine is empty — the god left years ago. Its last priest now solves cases for the yokai who stayed behind, billing them in favours, secrets, and occasionally teeth.',
    palette: ['#a855f7', '#1a0b2e'], schedule: 'Wed', direction: 'rtl',
    weeklyScore: 84, monthlyScore: 80, chapterCount: 72, latestDaysAgo: 2.5,
  },
  {
    slug: 'moth-and-matcha', title: 'Moth & Matcha', altTitle: '蛾と抹茶', kanji: '茶',
    author: 'Rina Sato', artist: 'Rina Sato', status: 'Ongoing', year: 2024,
    genres: ['Romance', 'Comedy', 'Slice of Life'], rating: 4.7, views: 12_900_000, follows: 870_000,
    synopsis:
      'A night-owl tea-house owner and a moth spirit who can only visit after midnight. Their rule: no falling in love before the morning tea. They are both terrible at rules.',
    palette: ['#84cc16', '#1a2e05'], schedule: 'Sat', direction: 'rtl',
    weeklyScore: 79, monthlyScore: 82, chapterCount: 64, latestDaysAgo: 3,
  },
  {
    slug: 'ironbloom-academy', title: 'Ironbloom Academy', altTitle: '鉄花学園', kanji: '鉄花',
    author: 'Yuto Hayami', artist: 'Mika Ono', status: 'Ongoing', year: 2024,
    genres: ['School', 'Action', 'Comedy'], rating: 4.3, views: 16_100_000, follows: 690_000,
    synopsis:
      'At the academy for mecha gardeners, students grow giant armoured flowers to defend the city. Haru is last in class — his flower only blooms when he is losing.',
    palette: ['#f43f5e', '#27272a'], schedule: 'Mon', direction: 'rtl',
    weeklyScore: 76, monthlyScore: 74, chapterCount: 89, latestDaysAgo: 4,
  },
  {
    slug: 'whispering-ink', title: 'Whispering Ink', altTitle: '囁く墨', kanji: '墨',
    author: 'Kyo Natsume', artist: 'Kyo Natsume', status: 'Hiatus', year: 2020,
    genres: ['Horror', 'Psychological', 'Mystery'], rating: 4.5, views: 11_200_000, follows: 540_000,
    synopsis:
      'A manga artist buys antique ink from a closing shop. Whatever she draws with it happens the next morning. Her editor wants more chapters. Her neighbours want her to stop.',
    palette: ['#e5e5e5', '#0a0a0a'], schedule: 'Fri', direction: 'rtl',
    weeklyScore: 62, monthlyScore: 66, chapterCount: 47, latestDaysAgo: 45,
  },
  {
    slug: 'skyforge-drifters', title: 'Skyforge Drifters', altTitle: '空鍛', kanji: '空',
    author: 'Hiro Tanabe', artist: 'Sei Amano', status: 'Ongoing', year: 2025,
    genres: ['Adventure', 'Fantasy', 'Action'], rating: 4.4, views: 7_800_000, follows: 380_000,
    synopsis:
      'Floating islands, broken airships and a blacksmith girl who can forge wind. The Drifters salvage the sky for a living — until they salvage a sealed coffin with a crown inside.',
    palette: ['#38bdf8', '#0c4a6e'], schedule: 'Sun', direction: 'ltr',
    weeklyScore: 74, monthlyScore: 69, chapterCount: 29, latestDaysAgo: 1.6,
  },
];

export const catalog: Series[] = seeds.map(({ chapterCount, latestDaysAgo, every, ...s }) => ({
  ...s,
  chapters: demoChapters(s.slug, chapterCount, latestDaysAgo, every),
}));

export const genres = Array.from(new Set(catalog.flatMap((s) => s.genres))).sort();

export const genreKanji: Record<string, string> = {
  Action: '闘', Adventure: '旅', Comedy: '笑', Fantasy: '幻', Historical: '史', Horror: '怖',
  'Martial Arts': '武', Mystery: '謎', Psychological: '心', Romance: '恋', School: '学',
  'Sci-Fi': '機', 'Slice of Life': '日', Supernatural: '霊', Thriller: '緊',
};

export const weekdays: Weekday[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export const getSeries = (slug?: string) => catalog.find((s) => s.slug === slug);
export const latestChapter = (s: Series) => s.chapters[s.chapters.length - 1];

export const latestUpdates = () =>
  catalog
    .map((s) => ({ series: s, chapter: latestChapter(s) }))
    .filter((x) => x.chapter)
    .sort((a, b) => +new Date(b.chapter.date) - +new Date(a.chapter.date));
