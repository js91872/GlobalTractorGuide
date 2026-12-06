import type { Metadata } from 'next';
import Link from 'next/link';
import { researchModels } from '../../src/data/catalogue';
import { marketLabel } from '../../src/ui/catalogue';

export const metadata: Metadata = { title: 'Official tractor operator manuals', description: 'Find official operator manuals and manufacturer literature portals by tractor make and model.', alternates: { canonical: '/manuals' } };
const portals = [
  ['Case IH operator manuals and FieldOps access', 'https://www.caseih.com/en-us/unitedstates/service-support/operators-manuals'],
  ['Massey Ferguson technical publications through AGCO', 'https://www.agcopubs.com/'],
  ['KIOTI Canada owner manual directory', 'https://www.kioti.com/ca/en/owner-manuals'],
  ['TYM US download library', 'https://production.tym.world/en-us/parts-support/download-library'],
  ['John Deere technical publications', 'https://techpubs.deere.com/'],
  ['New Holland compact tractor resources', 'https://agriculture.newholland.com/en-us/nar/services-and-solutions/compact-tractor-resources'],
];
export default function Manuals() {
  return <section className="catalogue"><h1>Operator Manuals</h1><p>Use your model code, sales market and serial number to confirm the edition before relying on a service interval or operating procedure.</p>
    <h2>Model-specific manuals</h2><p>Match the market and any published serial limit shown beside each manual. If your model is missing, use its manufacturer portal below and search by the full model and product identification number.</p><ul className="rows">{researchModels.flatMap((model) => model.variants.flatMap((variant) => variant.manuals?.map(({ value }) =>
      <li key={model.slug + value.url}><Link className="row-title" href={'/models/' + model.slug}>{model.manufacturerId} {model.name}</Link> · {marketLabel(variant.market)}<div><a href={value.url}>{value.title}</a>{value.serialApplicability && <div>Serial applicability: {value.serialApplicability}</div>}</div></li>) ?? []))}</ul>
    <h2>Manufacturer publication portals</h2><ul>{portals.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}</ul>
    <p><Link href="/guides/find-the-operator-manual">How to find the right manual edition</Link></p>
  </section>;
}
