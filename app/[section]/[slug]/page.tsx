import Link from 'next/link';
import { notFound } from 'next/navigation';
import { type ToolId, tools } from '../../../src/tools/definitions';
import { methodology } from '../../../src/tools/methods';
import ToolForm from '../../../src/tools/form';
import { guides } from '../../../src/data/guides';

type Props = { params: Promise<{ section: string; slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return [['tools', tools], ['guides', guides]].flatMap(([section, items]) => Object.keys(items).map((slug) => ({ section, slug })));
}
function entry(section: string, slug: string) {
  const entries = section === 'tools' ? tools : section === 'guides' ? guides : null;
  if (!entries || !Object.hasOwn(entries, slug)) notFound();
  return entries[slug as keyof typeof entries] as { title: string; description: string };
}
export async function generateMetadata({ params }: Props) {
  const { section, slug } = await params;
  const { title, description } = entry(section, slug);
  return { title, description, alternates: { canonical: '/' + section + '/' + slug } };
}
export default async function Item({ params }: Props) {
  const { section, slug } = await params;
  const { title, description } = entry(section, slug);
  const guide = section === 'guides' ? guides[slug as keyof typeof guides] : null;
  return <article className="reading">
    <nav aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href={'/' + section}>{section === 'tools' ? 'Tools' : 'Guides'}</Link></nav>
    <h1>{title}</h1><p>{description}</p>
    {guide ? <>{guide.sections.map(([heading, body]) => <section key={heading}><h2>{heading}</h2><p>{body}</p></section>)}<p><a href={guide.source}>Manufacturer reference</a></p></> :
      <><ToolForm id={slug as ToolId} /><h2>Method</h2><p>{methodology[slug as ToolId][0]}</p><h2>What to check</h2><p>{methodology[slug as ToolId][1]}</p></>}
  </article>;
}
