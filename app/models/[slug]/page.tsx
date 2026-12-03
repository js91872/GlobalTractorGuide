import Link from 'next/link';
import { Breadcrumb } from '../../../src/ui/breadcrumb';
import { notFound } from 'next/navigation';
import { researchModels, sources } from '../../../src/data/catalogue';
import { comparisons } from '../../../src/data/compare';
import { marketLabel, specs, SpecValue } from '../../../src/ui/catalogue';
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return researchModels.map(({ slug }) => ({ slug })); }
async function getModel({ params }: Props) {
  const { slug } = await params;
  return researchModels.find((model) => model.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const model = await getModel(props);
  return { title: model.manufacturerId + ' ' + model.name + ' specifications', description: 'Compare sourced engine, PTO, transmission and maintenance information for the ' + model.manufacturerId + ' ' + model.name + '.', alternates: { canonical: '/models/' + model.slug } };
}
export default async function Model(props: Props) {
  const model = await getModel(props);
  const related = comparisons.filter(({ first, second }) => first === model || second === model);
  return <article className="catalogue">
    <Breadcrumb section="models" label="Models" title={model.manufacturerId + ' ' + model.name} slug={model.slug} />
    <h1>{model.manufacturerId} {model.name}</h1>
    {model.overview && <p>{model.overview}</p>}
    <p>Specifications are listed by market and configuration. Verify that the referenced publication applies to your machine before ordering parts or planning service.</p>
    {model.variants.map((variant) => {
      const entries = specs.map(([label, read]) => ({ label, evidence: read(variant) }));
      const references = [
        ...entries.flatMap(({ evidence }) => evidence ? [evidence.sourceId] : []),
        ...(variant.capacities ?? []).map(({ sourceId }) => sourceId),
        ...(variant.service ?? []).map(({ sourceId }) => sourceId),
        ...(variant.manuals ?? []).map(({ sourceId }) => sourceId),
        ...(variant.implements ?? []).map(({ sourceId }) => sourceId),
      ];
      return <section className="catalogue-section" key={variant.id}>
        <h2>{marketLabel(variant.market)} · {variant.name}</h2>
        {entries.some(({ evidence }) => evidence) && <table className="spec-table"><thead><tr><th scope="col">Specification</th><th scope="col">Published value</th></tr></thead><tbody>
          {entries.map(({ label, evidence }) => <tr key={label}><th scope="row">{label}</th><td><SpecValue evidence={evidence} /></td></tr>)}
        </tbody></table>}
        <h3>Capacities and service</h3>
        {variant.capacities?.length || variant.service?.length ? <ul>
          {variant.capacities?.map(({ value, sourceId }) => <li key={value.system}>{value.system} · {value.capacity.amount} {value.capacity.unit} · <a href={sources[sourceId].url}>{sources[sourceId].publisher}</a></li>)}
          {variant.service?.map(({ value, locator }, index) => <li key={index}>{value.task} · {value.firstService ? 'first service at ' : 'every '}{value.hours} hours · {locator}</li>)}
        </ul> : <p>Verified capacities and service intervals unavailable for this configuration.</p>}
        {variant.manuals?.map(({ value }) => <p key={value.url}><a href={value.url}>{value.title}</a></p>)}
        {variant.implements?.length ? <><h3>Manufacturer-listed implements</h3><ul>{variant.implements.map(({ value }) => <li key={value.name}>{value.name} · {value.requirements}</li>)}</ul></> : null}
        <h3>Sources</h3>
        <ul>{[...new Set(references)].map((id) => <li key={id}><a href={sources[id].url}>{sources[id].title}</a> · reviewed <time>{sources[id].reviewedOn}</time></li>)}</ul>
      </section>;
    })}
    <p>Verified production years, serial-number ranges and filter references are currently unavailable.</p>
    {related.length > 0 && <section><h2>Related comparisons</h2><ul>{related.map(({ slug, first, second }) => <li key={slug}><Link href={'/comparisons/' + slug}>{first.manufacturerId} {first.name} vs {second.manufacturerId} {second.name}</Link></li>)}</ul></section>}
    <p><Link href="/manuals">Find operator manuals</Link> · <Link href="/tools/service-lookup">Service lookup</Link></p>
  </article>;
}
