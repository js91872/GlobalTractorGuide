import type { Metadata } from 'next';
import Link from 'next/link';
import { researchModels } from '../../src/data/catalogue';
import { manufacturers } from '../../src/data/manufacturers';
import { marketLabel, markets } from '../../src/ui/catalogue';

import { indexingEnabled } from '../../src/data/site';

const catalogueMetadata: Metadata = { title: 'Tractor model search', description: 'Find sourced tractor specifications by make, model and market.', alternates: { canonical: '/models' } };
type Query = Record<string, string | string[] | undefined>;
function value(query: Query, key: string) { return typeof query[key] === 'string' ? query[key].trim().slice(0, 100) : ''; }
export async function generateMetadata({ searchParams }: { searchParams: Promise<Query> }): Promise<Metadata> {
  const query = await searchParams;
  const filtered = ['q', 'brand', 'market'].some((key) =>
    [query[key]].flat().some((entry) => entry?.trim()));
  return filtered ? { ...catalogueMetadata, robots: { index: false, follow: indexingEnabled } } : catalogueMetadata;
}

const normalized = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, '');

export default async function Models({ searchParams }: { searchParams: Promise<Query> }) {
  const query = await searchParams;
  const q = value(query, 'q');
  const brand = manufacturers.find(({ name }) => name === value(query, 'brand'));
  const market = value(query, 'market');
  const selectedMarket = Object.hasOwn(markets, market) ? market : '';
  const models = researchModels.filter((model) =>
    (!brand || model.manufacturerId === brand.name) &&
    (!selectedMarket || model.variants.some((variant) => variant.market === selectedMarket)) &&
    normalized(model.manufacturerId + model.name).includes(normalized(q)));
  return <section className="catalogue">
    <h1>Tractor Model Guides</h1>
    <p>Find manufacturer-sourced specifications. Choose a market to see matching configurations.</p>
    <form action="/models" className="filter-form" role="search">
      <label>Make or model<input type="search" name="q" maxLength={100} defaultValue={q} /></label>
      <label>Manufacturer<select name="brand" defaultValue={brand?.name ?? ''}><option value="">All manufacturers</option>{manufacturers.map(({ name }) => <option key={name}>{name}</option>)}</select></label>
      <label>Market<select name="market" defaultValue={selectedMarket}><option value="">All markets</option>{Object.entries(markets).map(([code, name]) => <option key={code} value={code}>{name}</option>)}</select></label>
      <button className="action">Search models</button>
      {(q || brand || selectedMarket) && <Link href="/models">Clear filters</Link>}
    </form>
    <p>{models.length} {models.length === 1 ? 'model' : 'models'} found</p>
    {models.length ? <ul className="rows">{models.map((model) => <li key={model.slug}><Link className="row-title" href={'/models/' + model.slug}>{model.manufacturerId} {model.name}</Link><div>{[...new Set(model.variants.map(({ market }) => marketLabel(market)))].join(' · ')}</div></li>)}</ul> :
      <p>Try a shorter model code or clear the filters. {brand && <a href={brand.url}>Visit {brand.name} for manufacturer information.</a>}</p>}
  </section>;
}
