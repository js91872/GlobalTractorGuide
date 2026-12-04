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
  const serviceDescription: Record<string, string> = {
    'john-deere-1026r': 'John Deere 1026R fluid capacities, OEM filter numbers and service intervals for the HJ200000 and HJ200001 serial groups.',
    'john-deere-1025r': 'John Deere 1025R engine and PTO specs, plus oil capacity, service intervals and filter numbers for HJ100001 and later.',
    'kubota-bx2380': 'Kubota BX2380 US specifications, including PTO power, dimensions, engine oil capacity with filter and operator manual service intervals.',
  };
  return { title: model.manufacturerId + ' ' + model.name + (model.slug === 'john-deere-1026r' ? ' service specs and filters' : ' specifications'), description: serviceDescription[model.slug] ?? 'Compare sourced engine, PTO, transmission and maintenance information for the ' + model.manufacturerId + ' ' + model.name + '.', alternates: { canonical: '/models/' + model.slug } };
}
export default async function Model(props: Props) {
  const model = await getModel(props);
  const serviceVariant = model.variants.find(({ service }) => service?.length);
  const related = comparisons.filter(({ first, second }) => first === model || second === model);
  return <article className="catalogue">
    <Breadcrumb section="models" label="Models" title={model.manufacturerId + ' ' + model.name} slug={model.slug} />
    <h1>{model.manufacturerId} {model.name}</h1>
    {model.overview && <p>{model.overview}</p>}
    {['john-deere-1023e', 'john-deere-1025r', 'john-deere-1026r', 'john-deere-2025r'].includes(model.slug) && <p><Link href="/tools/service-lookup">Find filters and fluids by tractor PIN</Link></p>}
    {['john-deere-1023e', 'john-deere-1025r', 'john-deere-2025r'].includes(model.slug) && <p><Link href="/tools/tractor-recall-lookup">Check U.S. recall notices</Link></p>}
    <p>Specifications are listed by market and configuration. Verify that the referenced publication applies to your machine before ordering parts or planning service.</p>
    {serviceVariant && <p><a href="#service-data">Jump to fluid capacities and service</a></p>}
    {model.variants.map((variant) => {
      const entries = specs.map(([label, read]) => ({ label, evidence: read(variant) }));
      const references = [
        ...entries.flatMap(({ evidence }) => evidence ? [evidence.sourceId] : []),
        ...(variant.capacities ?? []).map(({ sourceId }) => sourceId),
        ...(variant.service ?? []).map(({ sourceId }) => sourceId),
        ...(variant.filters ?? []).map(({ sourceId }) => sourceId),
        ...(variant.manuals ?? []).map(({ sourceId }) => sourceId),
        ...(variant.implements ?? []).map(({ sourceId }) => sourceId),
      ];
      return <section className="catalogue-section" key={variant.id} id={variant === serviceVariant ? 'service-data' : undefined}>
        <h2>{marketLabel(variant.market)} · {variant.name}</h2>
        {entries.some(({ evidence }) => evidence) && <table className="spec-table"><thead><tr><th scope="col">Specification</th><th scope="col">Published value</th></tr></thead><tbody>
          {entries.map(({ label, evidence }) => <tr key={label}><th scope="row">{label}</th><td><SpecValue evidence={evidence} /></td></tr>)}
        </tbody></table>}
        {!!variant.capacities?.length && <>
          <h3>Fluid capacities</h3>
          <table className="spec-table"><thead><tr><th scope="col">System</th><th scope="col">Published capacity</th></tr></thead>
            <tbody>{variant.capacities.map((evidence) => <tr key={evidence.value.system}><th scope="row">{evidence.value.system}</th><td><SpecValue evidence={{ ...evidence, value: evidence.value.capacity, basis: [evidence.value.specification, evidence.basis].filter(Boolean).join(' · ') }} /></td></tr>)}</tbody>
          </table>
        </>}
        {!!variant.service?.length && <>
          <h3>Selected service intervals</h3>
          <ul>{variant.service.map(({ value, sourceId, locator }, index) => <li key={index}>
            {value.task} · {value.firstService ? 'first service at ' : 'every '}{value.hours} hours{value.months ? ' or ' + value.months + ' months, whichever comes first' : ''} · <a href={sources[sourceId].url}>{locator}</a>
          </li>)}</ul>
        </>}
        {!!variant.filters?.length && <>
          <h3>Filter part numbers</h3>
          <table className="spec-table"><thead><tr><th scope="col">Filter</th><th scope="col">Part number and applicability</th></tr></thead><tbody>
            {variant.filters.map((evidence) => <tr key={evidence.value.system + evidence.value.partNumber}><th scope="row">{evidence.value.system}</th><td><SpecValue evidence={{ ...evidence, value: evidence.value.partNumber, basis: evidence.value.serialApplicability }} /></td></tr>)}
          </tbody></table>
        </>}
        {variant.manuals?.map(({ value }) => <p key={value.url}><a href={value.url}>{value.title}</a></p>)}
        {variant.implements?.length ? <><h3>Manufacturer-listed implements</h3><ul>{variant.implements.map(({ value }) => <li key={value.name}>{value.name} · {value.requirements}</li>)}</ul></> : null}
        <h3>Sources</h3>
        <ul>{[...new Set(references)].map((id) => <li key={id}><a href={sources[id].url}>{sources[id].title}</a> · reviewed <time>{sources[id].reviewedOn}</time></li>)}</ul>
      </section>;
    })}
    <p>Use the serial applicability and source notes shown for your configuration when ordering parts or planning service.</p>
    {related.length > 0 && <section><h2>Related comparisons</h2><ul>{related.map(({ slug, first, second }) => <li key={slug}><Link href={'/comparisons/' + slug}>{first.manufacturerId} {first.name} vs {second.manufacturerId} {second.name}</Link></li>)}</ul></section>}
    <p><Link href="/manuals">Find operator manuals</Link> · <Link href="/tools/service-lookup">Service lookup</Link></p>
  </article>;
}
