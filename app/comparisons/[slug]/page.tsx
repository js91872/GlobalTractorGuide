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
    {comparison.slug === 'john-deere-1025r-vs-kubota-bx2380' && <section>
      <h2>Loader and mower packages</h2>
      <p>Compare the <a href="https://www.deere.com/en-us/products-solutions/loaders/front-end-loaders/120r-loader-mtq3mva">John Deere 120R</a> with the exact <a href="https://www.kubotausa.com/docs/default-source/brochure-sheets/bx-series-brochure.pdf#page=8">Kubota LA344 or LA344S package</a> on the machine. Ask for lift at full height at the same distance ahead of the pivot, the type of carrier, and the bucket or fork weight. A rating measured at the pivot does not answer how much the loader can lift with a load farther forward.</p>
      <div className="table-scroll" tabIndex={0} role="region" aria-label="Published loader ratings">
        <table className="spec-table"><thead><tr><th scope="col">Tractor and loader</th><th scope="col">Published lift</th><th scope="col">Measurement basis</th></tr></thead><tbody>
          <tr><th scope="row">1025R with 120R</th><td>517 lb</td><td><a href="https://www.deere.com/en/loaders/front-end-loaders-for-tractors/h260-loader/">Deere lineup figure for the 1025R</a>. Confirm lift point and height for the quoted loader.</td></tr>
          <tr><th scope="row">BX2380 with LA344</th><td>509 lb</td><td>500 mm forward of the pivot at maximum height.</td></tr>
          <tr><th scope="row">BX2380 with LA344S</th><td>423 lb</td><td>500 mm forward of the pivot at maximum height.</td></tr>
        </tbody></table>
      </div>
      <p>The <a href="https://www.kubotausa.com/docs/default-source/sales1source/bx2380-detailed-specifications.pdf#page=6">Kubota loader table</a> also gives pivot-pin ratings of 739 lb for the LA344 and 613 lb for the LA344S at maximum height. Deere lists the 120R at 553 lb on the 2025R in its lineup, separately from the 1025R figure. Use the model-specific sources to confirm which loader configuration meets your needs before comparing the ratings.</p>
      <h2>Service and parts planning</h2>
      <p>Check the separate service sources before estimating what to buy for the first service. Deere publishes a guide that applies from HJ100001. Kubota lists different engine oil capacities within the BX family.</p>
      <ul><li><Link href="/models/john-deere-1025r#service-data">1025R capacities and filter references</Link></li><li><Link href="/models/kubota-bx2380#service-data">BX2380 oil capacity and service intervals</Link></li></ul>
    </section>}
    <h2>What to verify before buying</h2><p>{decision}</p>
    <p><Link href="/guides/document-implement-fit">Check tractor and implement compatibility</Link></p>
    <p><Link href={'/models/' + first.slug}>{name(first)} model guide</Link> · <Link href={'/models/' + second.slug}>{name(second)} model guide</Link></p>
  </article>;
}
