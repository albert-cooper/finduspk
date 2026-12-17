import { getCollection } from 'astro:content';
import { supportedLocales, withLocale, type Lang } from './i18n';
import { slugifyTag } from './tag-utils';

export type Post = Awaited<ReturnType<typeof getCollection<'posts'>>>[number];

const postsCache = new Map<Lang, Post[]>();
let allPublishedCache: Post[] | null = null;

async function getAllPublishedPosts(): Promise<Post[]> {
  if (allPublishedCache) return allPublishedCache;
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  allPublishedCache = posts;
  return posts;
}

export function getArticleSlug(fullSlug: string): string {
  const localePattern = supportedLocales.map((l) => l.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
  return fullSlug.replace(new RegExp(`/(${localePattern}|index)$`), '');
}

const displayDate = new Intl.DateTimeFormat('en', {
  year: 'numeric', month: '2-digit', day: '2-digit', timeZone: 'UTC',
});

export function formatDisplayDate(dateInput: Date | string): string {
  const d = new Date(dateInput);
  if (Number.isNaN(d.getTime())) return String(dateInput);
  const parts = Object.fromEntries(displayDate.formatToParts(d).map(({ type, value }) => [type, value]));
  return `${parts.year}.${parts.month}.${parts.day}`;
}

export function toIsoDate(dateInput: Date | string): string {
  const d = new Date(dateInput);
  if (Number.isNaN(d.getTime())) return String(dateInput);
  return d.toISOString();
}

export async function getPostsByLang(lang: Lang): Promise<Post[]> {
  const cached = postsCache.get(lang);
  if (cached) return cached;

  const allPosts = await getAllPublishedPosts();
  const suffix = `/${lang}`;
  const filtered = allPosts.filter((post) => {
    if (post.slug.endsWith(suffix)) return true;
    if (supportedLocales.length === 1) return true;
    return false;
  });

  const sorted = filtered.sort(
    (a, b) => new Date(b.data.pubDate).getTime() - new Date(a.data.pubDate).getTime()
  );

  postsCache.set(lang, sorted);
  return sorted;
}

export async function getAvailableLocalesForPost(articleSlug: string): Promise<Record<string, string>> {
  const result: Record<string, string> = {};
  for (const locale of supportedLocales) {
    const posts = await getPostsByLang(locale);
    const match = posts.find((p) => getArticleSlug(p.slug) === articleSlug);
    if (match) {
      result[locale] = withLocale(`/posts/${articleSlug}/`, locale);
    }
  }
  return result;
}

export async function getPostsByCategory(lang: Lang, category: string): Promise<Post[]> {
  const allPosts = await getPostsByLang(lang);
  return allPosts.filter((post) => post.data.category === category);
}

export async function getPostsByTag(lang: Lang, tag: string): Promise<Post[]> {
  const allPosts = await getPostsByLang(lang);
  const targetSlug = slugifyTag(tag);
  return allPosts.filter((post) =>
    post.data.tags.some((t) => slugifyTag(t) === targetSlug)
  );
}

export async function getFeaturedPosts(lang: Lang, limit = 4): Promise<Post[]> {
  const allPosts = await getPostsByLang(lang);
  return allPosts.slice(0, limit);
}

export async function getLatestPosts(lang: Lang, limit = 12, offset = 0): Promise<Post[]> {
  const allPosts = await getPostsByLang(lang);
  return allPosts.slice(offset, offset + limit);
}

const RELATED_TIME_WINDOW_MS = 90 * 24 * 60 * 60 * 1000;

export async function getRelatedPosts(
  lang: Lang,
  currentPost: { slug: string; data: { tags: string[]; category: string; pubDate: Date | string; author: string } },
  limit = 3
): Promise<Post[]> {
  const allPosts = await getPostsByLang(lang);
  const currentTags = currentPost.data.tags.map((t) => t.toLowerCase());
  const currentCategory = currentPost.data.category;
  const currentAuthor = currentPost.data.author;
  const currentPubDate = new Date(currentPost.data.pubDate).getTime();

  const scored = allPosts
    .filter((post) => post.slug !== currentPost.slug)
    .map((post) => {
      let score = 0;
      const postTags = post.data.tags.map((t) => t.toLowerCase());
      const tagMatches = postTags.filter((tag) => currentTags.includes(tag)).length;
      const maxTags = Math.max(currentTags.length, postTags.length);
      score += maxTags > 0 ? (tagMatches / maxTags) * 0.4 : 0;

      if (post.data.category === currentCategory) score += 0.3;

      const timeDiff = Math.abs(new Date(post.data.pubDate).getTime() - currentPubDate);
      score += Math.max(0, (RELATED_TIME_WINDOW_MS - timeDiff) / RELATED_TIME_WINDOW_MS) * 0.2;

      if (post.data.author === currentAuthor) score += 0.1;

      return { post, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);

  return scored.map((item) => item.post);
}

export async function getAdjacentPosts(lang: Lang, currentSlug: string, category?: string) {
  const posts = category ? await getPostsByCategory(lang, category) : await getPostsByLang(lang);
  const currentIndex = posts.findIndex((post) => post.slug === currentSlug);

  return {
    prev: currentIndex > 0 ? posts[currentIndex - 1] : null,
    next: currentIndex >= 0 && currentIndex < posts.length - 1 ? posts[currentIndex + 1] : null,
  };
}