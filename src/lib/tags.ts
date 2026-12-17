import { supportedLocales, withLocale, type Lang } from './i18n';
import { getPostsByLang, type Post } from './posts';
import { normalizeTagLabel, slugifyTag } from './tag-utils';

export const MIN_TAG_HUB_POSTS = 2;
export const MIN_INDEXABLE_TAG_HUB_POSTS = 3;

export interface TagHub {
  slug: string;
  label: string;
  count: number;
  posts: Post[];
}

const tagMapCache = new Map<Lang, Map<string, TagHub>>();

function pickPreferredLabel(current: string, next: string): string {
  if (!current) return next;
  if (current === current.toUpperCase() && next !== next.toUpperCase()) return next;
  return current.length <= next.length ? current : next;
}

async function buildTagMap(lang: Lang): Promise<Map<string, TagHub>> {
  const cached = tagMapCache.get(lang);
  if (cached) return cached;

  const posts = await getPostsByLang(lang);
  const tagMap = new Map<string, TagHub>();

  for (const post of posts) {
    for (const rawTag of post.data.tags) {
      const label = normalizeTagLabel(rawTag);
      const slug = slugifyTag(label);
      if (!slug) continue;

      const current = tagMap.get(slug);
      if (!current) {
        tagMap.set(slug, { slug, label, count: 1, posts: [post] });
        continue;
      }

      current.label = pickPreferredLabel(current.label, label);
      current.count += 1;
      current.posts.push(post);
    }
  }

  tagMapCache.set(lang, tagMap);
  return tagMap;
}

export async function getTagHubs(lang: Lang): Promise<TagHub[]> {
  const tagMap = await buildTagMap(lang);
  return Array.from(tagMap.values())
    .filter((hub) => hub.count >= MIN_TAG_HUB_POSTS)
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
}

export async function getTagHubBySlug(lang: Lang, slug: string): Promise<TagHub | null> {
  const tagMap = await buildTagMap(lang);
  const hub = tagMap.get(slug);
  if (!hub || hub.count < MIN_TAG_HUB_POSTS) return null;
  return hub;
}

export async function getAvailableLocalesForTag(tagSlug: string): Promise<Record<string, string>> {
  const result: Record<string, string> = {};
  for (const locale of supportedLocales) {
    const hub = await getTagHubBySlug(locale, tagSlug);
    if (hub) {
      result[locale] = withLocale(`/tag/${tagSlug}/`, locale);
    }
  }
  return result;
}

export async function getLinkedPostTags(lang: Lang, tags: string[]) {
  const hubs = await getTagHubs(lang);
  const hubMap = new Map(hubs.map((hub) => [hub.slug, hub]));

  return tags.map((tag) => {
    const label = normalizeTagLabel(tag);
    const slug = slugifyTag(label);
    const hub = hubMap.get(slug);

    return {
      label,
      slug,
      href: hub ? withLocale(`/tag/${hub.slug}/`, lang) : null,
    };
  });
}

export function isIndexableTagHub(count: number): boolean {
  return count >= MIN_INDEXABLE_TAG_HUB_POSTS;
}
