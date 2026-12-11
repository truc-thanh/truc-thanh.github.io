import { getEntry } from 'astro:content';

/**
 * Site-level identity (name, resume link, availability) lives in
 * src/content/pages/site.md so it can be changed from the CMS without
 * touching components. Every page reads it through here.
 */
export async function getSite() {
  const site = await getEntry('site', 'site');

  if (!site) {
    throw new Error('Site content not found: src/content/pages/site.md');
  }

  return site;
}
