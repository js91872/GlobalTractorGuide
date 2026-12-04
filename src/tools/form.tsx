'use client';

import { useState } from 'react';
import type { FormEvent } from 'react';
import { type ToolId, type Field, tools } from './definitions';
import { loan, matchPto, operatingCost, requiredEnginePower } from './calculations';
import { researchModels, sources } from '../data/catalogue';

const fmt = new Intl.NumberFormat('en', { maximumFractionDigits: 2 });
const variants = researchModels.flatMap((model) => model.variants.map((variant) => ({
  label: [model.manufacturerId, model.name, variant.market, variant.name].join(' · '),
  key: model.slug + '/' + variant.id,
  variant,
})));

export default function ToolForm({ id }: { id: ToolId }) {
  const [result, setResult] = useState<string[]>([]);
  const [referenceIds, setReferenceIds] = useState<string[]>([]);
  const [error, setError] = useState('');
  const fields: Field[] = tools[id].fields;
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const str = (name: string) => String(data.get(name) ?? '').trim();
    const num = (name: string) => str(name) ? Number(str(name)) : NaN;
    setResult([]);
    setReferenceIds([]);
    setError('');
    try {
      switch (id) {
        case 'tractor-loan': {
          const fees = (name: string) => str(name) ? num(name) : 0;
          const primaryFee = fees('fee');
          if (!Number.isFinite(primaryFee) || primaryFee < 0) throw new Error('Enter a non-negative financed fee.');
          const value = loan(num('price') + primaryFee, num('apr'), num('term'));
          const rows = ['Monthly payment: ' + fmt.format(value.payment), 'Total interest: ' + fmt.format(value.interest), 'Total repayment: ' + fmt.format(value.total)];
          const quoteFields = ['priceB', 'aprB', 'termB'];
          if ([...quoteFields, 'feeB'].some((name) => str(name))) {
            if (quoteFields.some((name) => !str(name))) throw new Error('Enter the amount, rate and term for offer B.');
            const secondFee = fees('feeB');
            if (!Number.isFinite(secondFee) || secondFee < 0) throw new Error('Enter a non-negative financed fee for offer B.');
            const second = loan(num('priceB') + secondFee, num('aprB'), num('termB'));
            rows.push('Offer B monthly payment: ' + fmt.format(second.payment),
              'Offer B total interest: ' + fmt.format(second.interest),
              'Offer B total repayment: ' + fmt.format(second.total),
              'Difference in total repayment (B minus A): ' + fmt.format(second.total - value.total));
          }
          setResult(rows);
          break;
        }
        case 'tractor-horsepower': {
          const value = requiredEnginePower(num('power'), num('reserve'), num('ratio'));
          setResult(['Target PTO power: ' + fmt.format(value.pto) + ' hp', 'Estimated engine power: ' + fmt.format(value.engine) + ' hp']);
          break;
        }
        case 'operating-cost': {
          const value = operatingCost(num('fuel'), num('price'), num('hours'), num('fixed'), num('maintenance'));
          setResult(['Fuel per hour: ' + fmt.format(value.fuel), 'Total per hour: ' + fmt.format(value.hourly), 'Estimated annual total: ' + fmt.format(value.annual)]);
          break;
        }
        case 'pto-compatibility': {
          const matches = matchPto(
            { power: num('tp'), rpm: num('tr'), hitch: str('th'), shaft: str('ts') },
            { power: num('ip'), rpm: num('ir'), hitch: str('ih'), shaft: str('is') },
          );
          const labels = { power: 'Rated power', speed: 'PTO speed', hitch: 'Hitch category', shaft: 'Shaft profile' };
          setResult(Object.entries(matches).map(([key, value]) => labels[key as keyof typeof labels] + (value ? ': matches entered requirement' : ': mismatch')));
          break;
        }
        case 'service-lookup': {
          const selected = variants.find((option) => option.key === str('variant'));
          if (!selected) throw new Error('Choose a tractor configuration.');
          const { capacities, service } = selected.variant;
          setReferenceIds([...new Set([...(capacities ?? []), ...(service ?? [])].map(({ sourceId }) => sourceId))]);
          setResult([
            ...(capacities?.map(({ value }) => value.system + ': ' + fmt.format(value.capacity.amount) + ' ' + value.capacity.unit) ?? ['Verified fluid capacities unavailable.']),
            ...(service?.map(({ value }) => value.task + ': ' + [value.hours && (value.firstService ? 'first service at ' : 'every ') + value.hours + ' hours', value.months && value.months + ' months'].filter(Boolean).join(' / ')) ?? ['Verified service intervals unavailable.']),
          ]);
        }
      }
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Check the inputs and try again.');
    }
  }
  const currentVariant = id === 'service-lookup';
  return <>
    <form onSubmit={submit}>
      {fields.map((field) => <label key={field.name}>{field.label}<input name={field.name} type={field.kind ?? 'number'} min={field.kind ? undefined : field.min ?? 0} step={field.kind ? undefined : 'any'} required /></label>)}
      {id === 'tractor-loan' && <>
        <label>Offer A financed fee (optional)<input name="fee" type="number" min="0" step="any" /></label>
        <details>
          <summary>Compare a second financing offer</summary>
          <p>Use the same currency. Exclude each separately entered fee from its financed amount.</p>
          <label>Offer B financed amount<input name="priceB" type="number" min="0" step="any" /></label>
          <label>Offer B annual percentage rate (%)<input name="aprB" type="number" min="0" step="any" /></label>
          <label>Offer B term in months<input name="termB" type="number" min="1" step="any" /></label>
          <label>Offer B financed fee (optional)<input name="feeB" type="number" min="0" step="any" /></label>
        </details>
      </>}
      {currentVariant && <label>Tractor and market<select name="variant" required defaultValue=""><option value="">Choose a configuration</option>{variants.map((option) => <option key={option.key} value={option.key}>{option.label}</option>)}</select></label>}
      <div><button type="submit">{currentVariant ? 'Look up data' : 'Calculate'}</button></div>
    </form>
    <div role="status" className="results">{result.length > 0 && <ul>{result.map((line) => <li key={line}>{line}</li>)}</ul>}</div>
    {referenceIds.length > 0 && <ul aria-label="Technical sources">{referenceIds.map((sourceId) => <li key={sourceId}><a href={sources[sourceId].url}>{sources[sourceId].title}</a></li>)}</ul>}
    {error && <p role="alert">{error}</p>}
  </>;
}
