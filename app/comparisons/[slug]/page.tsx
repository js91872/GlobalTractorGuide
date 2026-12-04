import Link from 'next/link';
import { Breadcrumb } from '../../../src/ui/breadcrumb';
import { notFound } from 'next/navigation';
import { comparisons } from '../../../src/data/compare';
import { marketLabel, specs, SpecValue } from '../../../src/ui/catalogue';
import type { TractorModel } from '../../../src/data/schema';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return comparisons.map(({ slug }) => ({ slug })); }
const name = (model: TractorModel) => model.manufacturerId + ' ' + model.name;
async function getComparison({ params }: Props) {
  const { slug } = await params;
  return comparisons.find((comparison) => comparison.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const { first, second, note, slug } = await getComparison(props);
  return { title: name(first) + ' vs ' + name(second), description: note, alternates: { canonical: '/comparisons/' + slug } };
}
export default async function Comparison(props: Props) {
  const comparison = await getComparison(props);
  const { first, second, note, decision } = comparison;
  const choose = (model: TractorModel) => model.variants.find(({ id }) => id === 'hst') ?? model.variants[0];
  const [a, b] = [choose(first), choose(second)];
  const rows = specs.map(([label, read]) => ({ label, a: read(a), b: read(b) })).filter((row) => row.a || row.b);
  return <article className="catalogue">
    <Breadcrumb section="comparisons" label="Comparisons" title={name(first) + ' vs ' + name(second)} slug={comparison.slug} />
    <h1>{name(first)} vs {name(second)}</h1>
    <h2>Key differences</h2><p>{note}</p>
    <h2>Side-by-side specifications</h2>
    <div className="table-scroll" tabIndex={0} role="region" aria-label="Side-by-side specifications">
      <table className="spec-table"><thead><tr><th scope="col">Specification</th>{([{ model: first, variant: a }, { model: second, variant: b }]).map(({ model, variant }) => <th scope="col" key={model.slug}>{name(model)}<small>{marketLabel(variant.market)} · {variant.name}</small></th>)}</tr></thead>
        <tbody>{rows.map((row) => <tr key={row.label}><th scope="row">{row.label}</th><td><SpecValue evidence={row.a} /></td><td><SpecValue evidence={row.b} /></td></tr>)}</tbody>
      </table>
    </div>
    <p>Manufacturers may use different engine rating standards and hydraulic measurement points. Check the basis beside each value and the implement documentation before treating ratings as directly interchangeable.</p>
    <h2>What to verify before buying</h2><p>{decision}</p>
    <p><Link href="/guides/document-implement-fit">Check tractor and implement compatibility</Link></p>
    <p><Link href={'/models/' + first.slug}>{name(first)} model guide</Link> · <Link href={'/models/' + second.slug}>{name(second)} model guide</Link></p>
  </article>;
}
