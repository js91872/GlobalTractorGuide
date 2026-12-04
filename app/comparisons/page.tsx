import type { Metadata } from 'next';
import Link from 'next/link';
import { comparisons } from '../../src/data/compare';
export const metadata: Metadata = { title: 'Tractor comparisons', description: 'Compare tractor power, PTO and hydraulics using separate manufacturer sources.', alternates: { canonical: '/comparisons' } };
export default function Comparisons() {
  return <section className="catalogue"><h1>Tractor Comparisons</h1><p>Compare the published ratings of specific tractor configurations side by side.</p><ul className="rows">{comparisons.map(({ first, second, slug, note }) => <li key={slug}><Link className="row-title" href={'/comparisons/' + slug}>{first.manufacturerId} {first.name} vs {second.manufacturerId} {second.name}</Link><p>{note}</p></li>)}</ul></section>;
}
