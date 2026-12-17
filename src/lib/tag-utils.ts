export function normalizeTagLabel(tag: string): string {
  return tag.trim().replace(/\s+/g, ' ');
}

export function slugifyTag(tag: string): string {
  return normalizeTagLabel(tag)
    .toLowerCase()
    .normalize('NFKD')
    .replace(/['"]/g, '')
    .replace(/&/g, ' and ')
    .replace(/[^\p{Letter}\p{Number}]+/gu, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-{2,}/g, '-');
}
