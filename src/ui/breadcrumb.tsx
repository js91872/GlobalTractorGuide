import Link from 'next/link';
import { siteUrl } from '../data/site';

export function Breadcrumb({ section, label, title, slug }: { section: string; label: string; title: string; slug: string }) {
  const trail = [
    { name: 'Home', path: '/' },
    { name: label, path: '/' + section },
    { name: title, path: '/' + section + '/' + slug },
  ];
  const markup = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map(({ name, path }, index) => ({
      '@type': 'ListItem', position: index + 1, name, item: siteUrl + path,
    })),
  };
  return <nav aria-label="Breadcrumb">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(markup).replaceAll('<', '\\u003c') }} />
    <Link href="/">Home</Link><span aria-hidden="true">/</span><Link href={'/' + section}>{label}</Link>
  </nav>;
}
