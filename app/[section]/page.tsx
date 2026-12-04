import { notFound } from 'next/navigation';
import Link from 'next/link';
import { tools } from '../../src/tools/definitions';
import { guides } from '../../src/data/guides';

export const dynamicParams = false;
export function generateStaticParams() { return [{ section: 'tools' }, { section: 'guides' }]; }
export async function generateMetadata({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  const title = section === 'tools' ? 'Tractor tools' : 'Tractor guides';
  return { title, description: 'Explore Global Tractor Guide’s ' + title.toLowerCase() + '.', alternates: { canonical: '/' + section } };
}
export default async function Directory({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  if (section !== 'tools' && section !== 'guides') notFound();
  const entries = Object.entries(section === 'tools' ? tools : guides);
  return <><h1>{section === 'tools' ? 'Tractor tools' : 'Tractor guides'}</h1><ul className="rows">{entries.map(([slug, item]) => <li key={slug}><Link href={'/' + section + '/' + slug}>{item.title}</Link><p>{item.description}</p></li>)}</ul></>;
}
