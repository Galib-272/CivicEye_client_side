import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site-url';

/** /robots.txt: public pages are open to search engines; account pages are also noindex. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/api/'] },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
