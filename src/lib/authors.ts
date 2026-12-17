import { authorsData, type AuthorProfileConfig } from './config';
import { withLocale, type Lang } from './i18n';

function normalizeAuthorName(name: string): string {
  return name.trim().toLowerCase();
}

export function getAuthorProfiles(): AuthorProfileConfig[] {
  return authorsData.profiles;
}

export function getDefaultAuthorProfile(): AuthorProfileConfig | null {
  return authorsData.profiles[0] ?? null;
}

export function getAuthorProfileBySlug(slug: string): AuthorProfileConfig | null {
  return authorsData.profiles.find((p) => p.slug === slug) ?? null;
}

export function getAuthorProfileByName(name: string): AuthorProfileConfig | null {
  const normalized = normalizeAuthorName(name);
  return (
    authorsData.profiles.find(
      (p) =>
        p.aliases.some((alias) => normalizeAuthorName(alias) === normalized) ||
        Object.values(p.name).some((v) => normalizeAuthorName(v) === normalized)
    ) ?? null
  );
}

export function authorMatchesProfile(authorName: string, profile: AuthorProfileConfig): boolean {
  const normalized = normalizeAuthorName(authorName);
  return (
    profile.aliases.some((alias) => normalizeAuthorName(alias) === normalized) ||
    Object.values(profile.name).some((v) => normalizeAuthorName(v) === normalized)
  );
}

export function getAuthorHref(lang: Lang, authorName: string): string {
  const profile = getAuthorProfileByName(authorName);
  return profile ? withLocale(`/authors/${profile.slug}/`, lang) : withLocale('/about/', lang);
}
