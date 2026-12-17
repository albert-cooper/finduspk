import { site, isMultilingual, categoriesData, type LocalizedRecord } from './config';

export type Lang = string;

export const defaultLang: Lang = site.defaultLocale;
export const supportedLocales: Lang[] = site.locales;

export function getLocaleTag(lang: Lang): string {
  return site.localeTags[lang] || lang;
}

export function getOgLocale(lang: Lang): string {
  const tag = getLocaleTag(lang);
  if (tag === 'zh-TW') return 'zh_TW';
  if (tag === 'zh-CN') return 'zh_CN';
  if (tag.startsWith('zh')) return 'zh_CN';
  return 'en_US';
}

export function isChinese(lang: Lang): boolean {
  return getLocaleTag(lang).toLowerCase().startsWith('zh');
}

export function isTraditionalChinese(lang: Lang): boolean {
  return getLocaleTag(lang).toLowerCase() === 'zh-tw';
}

export function pickLocalized<T>(record: LocalizedRecord<T> | undefined, lang: Lang, fallback?: T): T {
  if (!record) return fallback as T;
  const tag = getLocaleTag(lang);
  if (record[lang] !== undefined) return record[lang];
  if (record[tag] !== undefined) return record[tag];
  if (record[defaultLang] !== undefined) return record[defaultLang];
  const values = Object.values(record);
  if (values.length > 0) return values[0];
  return fallback as T;
}

export function getLangFromUrl(url: URL): Lang {
  if (!isMultilingual) return defaultLang;
  const [, seg] = url.pathname.split('/');
  if (seg && supportedLocales.includes(seg)) return seg;
  return defaultLang;
}

export function withLocale(path: string, lang: Lang): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (!isMultilingual) return normalized;
  if (normalized === '/') return `/${lang}/`;
  return `/${lang}${normalized}`;
}

const dictionaries = {
  en: {
    'nav.home': 'Home',
    'nav.posts': 'All Posts',
    'nav.about': 'About Us',
    'nav.contact': 'Contact',
    'nav.privacy': 'Privacy Policy',
    'nav.terms': 'Terms of Service',
    'nav.disclaimer': 'Disclaimer',
    'nav.editorial': 'Editorial Policy',
    'nav.methodology': 'Methodology',
    'nav.search': 'Search',
    'nav.toggleMenu': 'Toggle menu',
    'footer.desks': 'Editorial Desks',
    'footer.quickLinks': 'Quick Links',
    'footer.legal': 'Standards & Legal',
    'footer.editorialTeam': 'Editorial Team',
    'footer.allRightsReserved': 'All rights reserved.',
    'footer.publicationBadge': 'INDEPENDENT PUBLICATION',
    'article.readMore': 'Read More',
    'article.publishedOn': 'Published',
    'article.updatedOn': 'Updated',
    'article.author': 'Author',
    'article.tags': 'Tags',
    'article.relatedPosts': 'Related Articles',
    'article.moreInCategory': 'More in "{category}"',
    'article.previous': 'Previous',
    'article.next': 'Next',
    'article.provenanceTitle': 'AUTHOR & PROVENANCE',
    'article.viewAuthor': 'Author Dossier',
    'article.verifiedEditorial': 'SOURCE-VERIFIED EDITORIAL',
    'article.furtherReading': 'FURTHER READING',
    'home.frontpageKicker': 'FRONT PAGE DISPATCH',
    'home.featured': 'Featured',
    'home.leadStory': 'LEAD STORY',
    'home.latest': 'Latest Articles',
    'home.latestKicker': '02 // LATEST DISPATCHES',
    'home.viewAll': 'View All',
    'home.browseAll': 'Browse Complete Archive',
    'home.exploreCategories': 'Explore Desks',
    'home.standardsKicker': '03 // EDITORIAL STANDARDS',
    'home.standardsTitle': 'Transparency & Verification',
    'home.emptyPosts': 'Articles are being prepared. Check back soon.',
    'archive.kicker': 'COMPLETE ARCHIVE',
    'archive.title': 'All Articles',
    'archive.allFilter': 'All Posts',
    'category.overviewKicker': 'DESK BRIEFING & OVERVIEW',
    'category.overviewTitle': 'Editorial Scope & Essential Reads',
    'category.essentialReads': 'ESSENTIAL READS',
    'category.faqKicker': 'FREQUENTLY ASKED QUESTIONS',
    'category.faqTitle': 'Reader FAQ',
    'tag.kicker': 'TOPIC HUB',
    'tag.noteTitle': 'CURATION NOTE',
    'tag.noteBody': 'Topic hubs group recurring themes across guides, comparisons, and updates once enough articles exist to make browsing useful.',
    'search.kicker': 'FULL-TEXT INDEX SEARCH',
    'search.title': 'Search the Archive',
    'search.noResults': 'No matching articles found for',
    'search.byCategory': '01 // BROWSE BY DESK',
    'search.byTag': '02 // RECURRING TOPIC HUBS',
    'share.title': 'Share Article',
    'share.copyLink': 'Copy Link',
    'share.linkCopied': 'Copied!',
    'author.kicker': 'CONTRIBUTOR DOSSIER',
    'author.coverageAreas': 'COVERAGE AREAS',
    'author.transparency': 'EDITORIAL TRANSPARENCY',
    'author.publishedDispatches': 'PUBLISHED DISPATCHES',
    'author.latestArticles': 'Recent Articles',
    'notFound.title': 'Page Not Found',
    'notFound.description': 'The page you requested does not exist, was moved, or has been archived.',
    'notFound.backHome': 'Back to Home',
  },
  'zh-CN': {
    'nav.home': '首页',
    'nav.posts': '全部文章',
    'nav.about': '关于我们',
    'nav.contact': '联系我们',
    'nav.privacy': '隐私政策',
    'nav.terms': '服务条款',
    'nav.disclaimer': '免责声明',
    'nav.editorial': '编辑政策',
    'nav.methodology': '来源方法',
    'nav.search': '搜索',
    'nav.toggleMenu': '切换菜单',
    'footer.desks': '内容栏目',
    'footer.quickLinks': '快速导航',
    'footer.legal': '规范与法律',
    'footer.editorialTeam': '编辑团队',
    'footer.allRightsReserved': '保留所有权利。',
    'footer.publicationBadge': '独立原创刊物',
    'article.readMore': '阅读全文',
    'article.publishedOn': '发布于',
    'article.updatedOn': '更新于',
    'article.author': '作者',
    'article.tags': '标签',
    'article.relatedPosts': '相关阅读',
    'article.moreInCategory': '更多「{category}」文章',
    'article.previous': '上一篇',
    'article.next': '下一篇',
    'article.provenanceTitle': '作者与来源信号',
    'article.viewAuthor': '查看作者档案',
    'article.verifiedEditorial': '一手来源核查',
    'article.furtherReading': '延伸阅读',
    'home.frontpageKicker': '头版导读 // FRONT PAGE',
    'home.featured': '精选推荐',
    'home.leadStory': '头条深度',
    'home.latest': '最新文章',
    'home.latestKicker': '02 // 最新发布',
    'home.viewAll': '查看全部',
    'home.browseAll': '浏览全部归档',
    'home.exploreCategories': '探索栏目',
    'home.standardsKicker': '03 // 编辑规范与透明度',
    'home.standardsTitle': '独立编辑与来源核查',
    'home.emptyPosts': '内容正在筹备中，敬请期待。',
    'archive.kicker': '完整文章归档',
    'archive.title': '全部文章',
    'archive.allFilter': '全部文章',
    'category.overviewKicker': '栏目定位与精选必读',
    'category.overviewTitle': '栏目范围与推荐起步阅读',
    'category.essentialReads': '本栏必读',
    'category.faqKicker': '常见问题',
    'category.faqTitle': '读者 FAQ',
    'tag.kicker': '主题聚合页',
    'tag.noteTitle': '聚合说明',
    'tag.noteBody': '当同一主题积累足够多篇文章时，我们将其聚合为主题页，方便读者跨栏目连续阅读。',
    'search.kicker': '全站静态索引搜索',
    'search.title': '搜索站内文章',
    'search.noResults': '没有找到相关文章：',
    'search.byCategory': '01 // 按栏目浏览',
    'search.byTag': '02 // 高频主题聚合',
    'share.title': '分享本文',
    'share.copyLink': '复制链接',
    'share.linkCopied': '已复制！',
    'author.kicker': '作者档案',
    'author.coverageAreas': '关注领域',
    'author.transparency': '编辑透明度',
    'author.publishedDispatches': '已发布作品',
    'author.latestArticles': '近期文章',
    'notFound.title': '页面未找到',
    'notFound.description': '抱歉，你访问的页面不存在、已移动或网址有误。',
    'notFound.backHome': '返回首页',
  },
  'zh-TW': {
    'nav.home': '首頁',
    'nav.posts': '全部文章',
    'nav.about': '關於我們',
    'nav.contact': '聯繫我們',
    'nav.privacy': '隱私政策',
    'nav.terms': '服務條款',
    'nav.disclaimer': '免責聲明',
    'nav.editorial': '編輯政策',
    'nav.methodology': '來源方法',
    'nav.search': '搜尋',
    'nav.toggleMenu': '切換選單',
    'footer.desks': '內容欄目',
    'footer.quickLinks': '快速連結',
    'footer.legal': '規範與法律',
    'footer.editorialTeam': '編輯團隊',
    'footer.allRightsReserved': '保留所有權利。',
    'footer.publicationBadge': '獨立原創刊物',
    'article.readMore': '閱讀全文',
    'article.publishedOn': '發布於',
    'article.updatedOn': '更新於',
    'article.author': '作者',
    'article.tags': '標籤',
    'article.relatedPosts': '相關文章',
    'article.moreInCategory': '更多「{category}」文章',
    'article.previous': '上一篇',
    'article.next': '下一篇',
    'article.provenanceTitle': '作者與來源信號',
    'article.viewAuthor': '查看作者檔案',
    'article.verifiedEditorial': '一手來源核查',
    'article.furtherReading': '延伸閱讀',
    'home.frontpageKicker': '頭版導讀 // FRONT PAGE',
    'home.featured': '精選推薦',
    'home.leadStory': '頭條深度',
    'home.latest': '最新文章',
    'home.latestKicker': '02 // 最新發布',
    'home.viewAll': '查看全部',
    'home.browseAll': '瀏覽全部歸檔',
    'home.exploreCategories': '探索欄目',
    'home.standardsKicker': '03 // 編輯規範與透明度',
    'home.standardsTitle': '獨立編輯與來源核查',
    'home.emptyPosts': '內容正在籌備中，敬請期待。',
    'archive.kicker': '完整文章歸檔',
    'archive.title': '全部文章',
    'archive.allFilter': '全部文章',
    'category.overviewKicker': '欄目定位與精選必讀',
    'category.overviewTitle': '欄目範圍與推薦起步閱讀',
    'category.essentialReads': '本欄必讀',
    'category.faqKicker': '常見問題',
    'category.faqTitle': '讀者 FAQ',
    'tag.kicker': '主題聚合頁',
    'tag.noteTitle': '聚合說明',
    'tag.noteBody': '當同一主題累積足夠多篇文章時，我們將其聚合為主題頁，方便讀者跨欄目連續閱讀。',
    'search.kicker': '全站靜態索引搜尋',
    'search.title': '搜尋站內文章',
    'search.noResults': '沒有找到相關文章：',
    'search.byCategory': '01 // 按欄目瀏覽',
    'search.byTag': '02 // 高頻主題聚合',
    'share.title': '分享本文',
    'share.copyLink': '複製連結',
    'share.linkCopied': '已複製！',
    'author.kicker': '作者檔案',
    'author.coverageAreas': '關注領域',
    'author.transparency': '編輯透明度',
    'author.publishedDispatches': '已發布作品',
    'author.latestArticles': '近期文章',
    'notFound.title': '頁面未找到',
    'notFound.description': '抱歉，您訪問的頁面不存在、已移動或網址有誤。',
    'notFound.backHome': '返回首頁',
  },
} as const;

export type UiKey = keyof typeof dictionaries.en;

export function useTranslations(lang: Lang) {
  const tag = getLocaleTag(lang);
  const dict =
    tag === 'zh-TW'
      ? dictionaries['zh-TW']
      : tag.startsWith('zh')
        ? dictionaries['zh-CN']
        : dictionaries.en;

  return function t(key: UiKey): string {
    return dict[key] ?? dictionaries.en[key] ?? key;
  };
}

export function getCategoryName(slug: string, lang: Lang): string {
  const cat = categoriesData.find((c) => c.slug === slug);
  if (!cat) return slug;
  return pickLocalized(cat.name, lang, slug);
}

export function getCategoryList(lang: Lang) {
  return categoriesData.map((cat, idx) => ({
    slug: cat.slug,
    code: cat.code || String(idx + 1).padStart(2, '0'),
    name: pickLocalized(cat.name, lang, cat.slug),
    description: pickLocalized(cat.description, lang, ''),
  }));
}
