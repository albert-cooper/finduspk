import { z, defineCollection } from 'astro:content';

const postsCollection = defineCollection({
  type: 'content',
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      pubDate: z.date(),
      updatedDate: z.string().optional(),
      author: z.string(),
      lang: z.enum(['en']),
      category: z.enum(['buying-guides', 'pta-and-sim', 'warranty-and-repairs', 'setup-and-switching']),
      coverImage: image(),
      coverImageAlt: z.string(),
      tags: z.array(z.string()),
      draft: z.boolean().optional().default(false),
    }),
});

export const collections = {
  posts: postsCollection,
};
