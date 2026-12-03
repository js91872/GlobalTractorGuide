import type { MetadataRoute } from 'next';
import { indexingEnabled, siteUrl } from '../src/data/site';

export default function robots(): MetadataRoute.Robots {
  return indexingEnabled
    ? { rules: { userAgent: '*', allow: '/' }, sitemap: siteUrl + '/sitemap.xml' }
    : { rules: { userAgent: '*', disallow: '/' } };
}
