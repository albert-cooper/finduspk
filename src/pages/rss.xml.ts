import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { site } from '../lib/config';
import { pickLocalized } from '../lib/i18n';
import { getPostsByLang, getArticleSlug } from '../lib/posts';

export async function GET(context: APIContext) {
  const posts = await getPostsByLang('en');
  return rss({
    title: site.name,
    description: pickLocalized(site.description, 'en', site.name),
    site: context.site!,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      author: post.data.author,
      categories: [post.data.category, ...post.data.tags],
      link: `/posts/${getArticleSlug(post.slug)}/`,
    })),
    customData: '<language>en</language>',
  });
}
