import siteConfig from '../../config/site.json';
import categoriesConfig from '../../config/categories.json';
import authorsConfig from '../../config/authors.json';
import integrationsConfig from '../../config/integrations.json';
import themeConfig from '../../config/theme.json';
import pagesConfig from '../../config/pages.json';
import directoryConfig from '../../config/directory.json';

export type LocalizedRecord<T = string> = Record<string, T>;

export interface FaqItem {
  question: string;
  answer: string;
}

export interface CategoryConfig {
  slug: string;
  code: string;
  name: LocalizedRecord<string>;
  description: LocalizedRecord<string>;
  seoTitle: LocalizedRecord<string>;
  seoDescription: LocalizedRecord<string>;
  intro: LocalizedRecord<string[]>;
  faq: LocalizedRecord<FaqItem[]>;
}

export interface AuthorProfileConfig {
  slug: string;
  name: LocalizedRecord<string>;
  role: LocalizedRecord<string>;
  bio: LocalizedRecord<string>;
  expertise: LocalizedRecord<string[]>;
  aliases: string[];
}

export interface DirectoryItem {
  name: string;
  description: string;
  url: string;
  badge?: string;
  articleSlug?: string;
  articleLabel?: string;
  checkedOn?: string;
}

export interface DirectorySection {
  id: string;
  code: string;
  name: LocalizedRecord<string>;
  shortName: LocalizedRecord<string>;
  description: LocalizedRecord<string>;
  items: DirectoryItem[];
}

export const site = siteConfig as {
  name: string;
  domain: string;
  url: string;
  foundedYear: number;
  defaultLocale: string;
  locales: string[];
  localeTags: Record<string, string>;
  localeLabels: Record<string, { label: string; short: string }>;
  tagline: LocalizedRecord<string>;
  description: LocalizedRecord<string>;
  manifesto: LocalizedRecord<string>;
  editionLabel: LocalizedRecord<string>;
  searchPlaceholder: LocalizedRecord<string>;
  contactEmail: string;
  publisherEntity: LocalizedRecord<string>;
  social: Record<string, string>;
  logo: { light: string; dark: string };
  favicon: string;
  ogImage: string;
};

export const categoriesData = (categoriesConfig.categories ?? []) as CategoryConfig[];
export const authorsData = authorsConfig as {
  defaultAuthor: string;
  profiles: AuthorProfileConfig[];
};
export const integrations = integrationsConfig as {
  search: { enabled: boolean; provider: string };
  adsense: {
    enabled: boolean;
    publisherId: string;
    verificationMode: 'auto-ads' | 'meta';
  };
  directory: {
    enabled: boolean;
    slug: string;
    navCode: string;
    title: LocalizedRecord<string>;
    shortLabel: LocalizedRecord<string>;
    description: LocalizedRecord<string>;
  };
  comments: { enabled: boolean; provider: string | null };
  analytics: { enabled: boolean; provider: string | null; id?: string };
};

export const theme = themeConfig as {
  source?: string;
  sourceQuery?: string;
  styleId?: string;
  styleName?: string;
  defaultMode: 'light' | 'dark';
  radius: string;
  controlRadius: string;
  googleFontsUrl: string;
  fonts: { serif: string; sans: string; mono: string };
  colors: {
    light: Record<string, string>;
    dark: Record<string, string>;
  };
  keyEffects?: string;
  antiPatterns?: string;
};

export const pagesMeta = pagesConfig as {
  lastUpdated: LocalizedRecord<string>;
  nicheLabel: LocalizedRecord<string>;
  audienceSummary: LocalizedRecord<string>;
  missionParagraphs: LocalizedRecord<string[]>;
  contactResponseWindow: LocalizedRecord<string>;
  hostingRegion: LocalizedRecord<string>;
  legalJurisdictionNote: LocalizedRecord<string>;
  aiAssistanceDisclosure: LocalizedRecord<string>;
};

export const directoryData = (directoryConfig.sections ?? []) as DirectorySection[];

export const isMultilingual = site.locales.length > 1;

export function getCategoryBySlug(slug: string): CategoryConfig | undefined {
  return categoriesData.find((c) => c.slug === slug);
}

export function isValidAdSenseId(id: string): boolean {
  return /^ca-pub-\d{16}$/.test(id.trim());
}

export function getThemeCssVariables(): string {
  const lightEntries = Object.entries(theme.colors.light)
    .map(([key, value]) => `--color-${key}: ${value};`)
    .join('\n  ');
  const darkEntries = Object.entries(theme.colors.dark)
    .map(([key, value]) => `--color-${key}: ${value};`)
    .join('\n  ');

  return `:root {\n  --theme-font-serif: ${theme.fonts.serif};\n  --theme-font-sans: ${theme.fonts.sans};\n  --theme-font-mono: ${theme.fonts.mono};\n  --radius-card: ${theme.radius};\n  --radius-control: ${theme.controlRadius};\n  ${lightEntries}\n}\n.dark {\n  ${darkEntries}\n}`;
}