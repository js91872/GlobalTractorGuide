import { deereRecallPage, notices } from '../../../src/tools/recalls';
import Link from 'next/link';
import { Breadcrumb } from '../../../src/ui/breadcrumb';
import { notFound } from 'next/navigation';
import { type ToolId, tools } from '../../../src/tools/definitions';
import { methodology, toolExamples } from '../../../src/tools/methods';
import RecallForm from '../../../src/tools/recall-form';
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
  const toolId = slug as ToolId;
  const example = guide ? null : toolExamples[toolId];
  return <article className="reading">
    <Breadcrumb section={section} label={section === 'tools' ? 'Tools' : 'Guides'} title={title} slug={slug} />
    <h1>{title}</h1><p>{description}</p>
    {guide ? <>{guide.sections.map(([heading, body]) => <section key={heading}><h2>{heading}</h2><p>{body}</p></section>)}<p><a href={guide.source}>Manufacturer reference</a></p><h2>Related resources</h2><ul>{guide.related.map(([href, label]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul></> :
      <>{toolId === 'tractor-recall-lookup' ? <>
        <h2>Published notices covered by this lookup</h2>
        <ul>{notices.map((notice) => <li key={notice.id}><a href={notice.url}>CPSC {notice.id} · {notice.title}</a> · <time dateTime={notice.date}>{notice.displayDate}</time> · John Deere {notice.models.join(', ')}</li>)}</ul>
        <p>Use the <a href={deereRecallPage}>manufacturer recall portal</a> to confirm whether your tractor is included and ask an authorized dealer about repair history.</p>
        <RecallForm />
      </> : <ToolForm id={toolId} />}<h2>Method</h2><p>{methodology[slug as ToolId][0]}</p><h2>What to check</h2><p>{methodology[slug as ToolId][1]}</p>{example && <><h2>Worked example</h2><p>{example.example}</p><p><Link href={example.href}>{example.label}</Link></p></>}</>}
  </article>;
}
