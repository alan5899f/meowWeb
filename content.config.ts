import { defineCollection, defineContentConfig, z } from '@nuxt/content'

const item = z.object({ title: z.string(), text: z.string().optional(), icon: z.string().optional() })

export default defineContentConfig({
  collections: {
    blog: defineCollection({
      type: 'page',
      source: 'blog/*.md',
      schema: z.object({
        date: z.date(),
        category: z.enum(['ios', 'android', 'web', 'journey', 'life']),
        tags: z.array(z.string()).default([]),
        featured: z.boolean().default(false),
        cover: z.string().optional(),
        rawbody: z.string(),
      }),
    }),
    projects: defineCollection({
      type: 'data',
      source: 'projects/*.json',
      schema: z.object({
        slug: z.string(),
        order: z.number(),
        featured: z.boolean().default(false),
        title: z.string(),
        platforms: z.array(z.string()),
        categories: z.array(z.enum(['ios', 'android', 'web', 'other'])),
        badge: z.string().optional(),
        tagline: z.string().optional(),
        summary: z.string(),
        intro: z.string().optional(),
        cover: z.string().optional(),
        coverStyle: z.enum(['cover', 'icon', 'text']),
        coverBg: z.string(),
        coverFg: z.string().optional(),
        dark: z.boolean().default(false),
        theme: z.object({ bg: z.string(), surface: z.string(), accent: z.string() }).optional(),
        tags: z.array(z.string()),
        appStore: z.string().optional(),
        playStore: z.string().optional(),
        github: z.string().optional(),
        website: z.string().optional(),
        status: z.string().optional(),
        type: z.string().optional(),
        role: z.string().optional(),
        period: z.string().optional(),
        problem: z.string().optional(),
        solution: z.string().optional(),
        result: z.string().optional(),
        post: z.string().optional(),
        screenshots: z.array(z.object({ src: z.string(), alt: z.string() })).optional(),
        features: z.array(item).optional(),
        stack: z.array(z.object({ name: z.string(), use: z.string() })).optional(),
        timeline: z.array(item.extend({ date: z.string() })).optional(),
      }),
    }),
  },
})
