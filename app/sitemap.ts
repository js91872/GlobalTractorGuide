import type { MetadataRoute } from 'next';
import { researchModels } from '../src/data/catalogue';
import { comparisons } from '../src/data/compare';
import { guides } from '../src/data/guides';
import { tools } from '../src/tools/definitions';
import { indexingEnabled, siteUrl } from '../src/data/site';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!indexingEnabled) return [];
  const paths = [
    '/', '/about', '/models', '/comparisons', '/guides', '/tools', '/manuals',
    ...researchModels.map(({ slug }) => '/models/' + slug),
    ...comparisons.map(({ slug }) => '/comparisons/' + slug),
    ...Object.keys(guides).map((slug) => '/guides/' + slug),
    ...Object.keys(tools).map((slug) => '/tools/' + slug),
  ];
  return paths.map((path) => ({ url: siteUrl + path }));
}
