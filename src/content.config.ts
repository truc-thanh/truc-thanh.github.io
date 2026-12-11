import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod'

// Site-wide identity: used by the header, footer, page titles and contact page
const site = defineCollection({
  loader: glob({
    pattern: 'site.md',
    base: './src/content/pages',
  }),
  schema: z.object({
    name: z.string(),
    email: z.string(),
    links: z
      .array(
        z.object({
          label: z.string(),
          url: z.string(),
        })
      )
      .default([]),
    resumeUrl: z.string(),
    location: z.string().optional(),
    availability: z.string().optional(),
    defaultDescription: z.string().optional(),
  }),
});

// Homepage content
const homepage = defineCollection({
  loader: glob({
    pattern: 'homepage.md',
    base: './src/content/pages',
  }),
  schema: z.object({
    headline: z.string(),
    introduction: z.string(),
    profileImage: z.string(),
    featuredProjects: z.array(z.string()).default([]),
  }),
});

// About page content
const about = defineCollection({
  loader: glob({
    pattern: 'about.md',
    base: './src/content/pages',
  }),
  schema: z.object({
    title: z.string(),
    headline: z.string().optional(),
    profileImage: z.string().optional(),
  })
})

// Projects page content
const projectsPage = defineCollection({
  loader: glob({
    pattern: 'projects.md',
    base: './src/content/pages',
  }),
  schema: z.object({
    title: z.string(),
    headline: z.string().optional(),
  })
})

// Contact page content
const contactPage = defineCollection({
  loader: glob({
    pattern: 'contact.md',
    base: './src/content/pages',
  }),
  schema: z.object({
    title: z.string(),
    headline: z.string().optional(),
  })
})

// Projects content
const projects = defineCollection({
  loader: glob({
    pattern: '*.md',
    base: './src/content/projects',
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    links: z
      .array(
        z.object({
          label: z.string(),
          url: z.string(),
        })
      )
      .default([]),
  }),
});

export const collections = {
  site,
  homepage,
  about,
  projectsPage,
  contactPage,
  projects,
};
