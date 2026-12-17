# AGENTS.md

## Project Overview

- **Brand:** FIND US PK
- **Domain:** https://www.finduspk.com
- **Language Mode:** Single-language (en=en)
- **Design System:** Vibrant & Block-based (source: ui-ux-pro-max; see `design-system/*/MASTER.md` and `config/theme.json`)
- **Stack:** Astro 5 (SSG), React 19, Tailwind CSS 4, Pagefind, Zod
- **Categories:** buying-guides, pta-and-sim, warranty-and-repairs, setup-and-switching
- **Default Author:** FIND US PK Editorial

## Commands

```bash
npm run dev      # Local dev server (localhost:4321)
npm run build    # Static build to ./dist/ + Pagefind search index
npm run preview  # Preview production build
```

## Content Contract (auto-blog-publisher compatible)

Each article lives in `src/content/posts/{slug}/`:

```text
my-article-slug/
├── en.md
└── cover.webp
```

Required frontmatter fields (`src/content/config.ts`):
- `title`: string
- `description`: string
- `pubDate`: YYYY-MM-DD
- `updatedDate`: string (optional)
- `author`: "FIND US PK Editorial"
- `lang`: "en"
- `category`: "buying-guides" | "pta-and-sim" | "warranty-and-repairs" | "setup-and-switching"
- `coverImage`: "./cover.webp" (16:9, 1280x720 recommended)
- `coverImageAlt`: string
- `tags`: string[]
- `draft`: false

## Architecture Rules

- **Single Source of Truth:** Site metadata, categories, authors, theme tokens, and AdSense switches live in `config/*.json`; visual design rules live in `design-system/*/MASTER.md`.
- **Trailing Slashes:** `trailingSlash: 'always'` — all internal links must end with `/`.
- **Thin-Page Protection:** Tags with `<2` posts do not generate pages; `2` posts emit `noindex,follow`; `>=3` posts emit `index,follow`. All `/tag/` URLs are excluded from sitemap.
- **No Leaked Scratch Files:** Never put `.research.md` or raw search JSON inside `src/content/posts/`.

## Deployment

Use `npm ci` and `npm run build` on Vercel or Cloudflare Pages. The static output is `dist/`. This project uses `https://www.finduspk.com` as its canonical URL to match the existing Blogger host. Before changing DNS, confirm who operates the current site and which content to retain, then plan any old URL mappings from a full export. Fill in the actual operator and public email in `config/site.json`, confirm the privacy and hosting information in `config/pages.json`, and verify the domain and sitemap in Search Console after deployment.

Advertising is disabled in the local preview. If enabling AdSense, configure the real publisher ID in `config/integrations.json`, use the publisher-specific `ads.txt` record supplied by Google, and set up a Google-certified CMP where required. Review the articles and public disclosures before launch.
