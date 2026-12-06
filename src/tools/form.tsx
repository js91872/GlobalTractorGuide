'use client';

import { serialServiceModels, serviceVariantForPin } from './tractor-pin';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { type ToolId, type Field, tools } from './definitions';
import { loan, matchPto, operatingCost, requiredEnginePower } from './calculations';
import { researchModels, sources } from '../data/catalogue';

const fmt = new Intl.NumberFormat('en', { maximumFractionDigits: 2 });
const brands = [...new Set(researchModels.map(({ manufacturerId }) => manufacturerId))].sort();
const variants = researchModels.flatMap((model) => model.variants.map((variant) => ({
  modelSlug: model.slug,
  label: [model.manufacturerId, model.name, variant.market, variant.name].join(' · '),
  key: model.slug + '/' + variant.id,
  variant,
})));

function coverageLabel(variant: (typeof variants)[number]['variant']) {
  const coverage = [
    variant.capacities?.some(({ value }) => value.system !== 'Fuel tank') ? 'fluid capacities' : variant.capacities?.length ? 'fuel tank' : '',
    variant.service?.length ? 'service intervals' : '',
    variant.filters?.length ? 'OEM filters' : '',
    variant.manuals?.length ? 'manual' : '',
  ].filter(Boolean);
  return coverage.length ? coverage.join(', ') : 'specifications only';
}

export default function ToolForm({ id }: { id: Exclude<ToolId, 'tractor-recall-lookup'> }) {
  const [result, setResult] = useState<string[]>([]);
  const [referenceIds, setReferenceIds] = useState<string[]>([]);
  const [brand, setBrand] = useState('');
  const [modelSlug, setModelSlug] = useState('');
  const brandModels = researchModels.filter((model) => model.manufacturerId === brand);
  const selectedModel = brandModels.find(({ slug }) => slug === modelSlug);
  const modelVariants = variants.filter((entry) => entry.modelSlug === modelSlug);
  const modelName = selectedModel?.name ?? '';
  const canUsePin = brand === 'John Deere' && Object.hasOwn(serialServiceModels, modelName);
  const [configuration, setConfiguration] = useState('');
  const [pin, setPin] = useState('');
  const pinModel = modelName as keyof typeof serialServiceModels;
  const usesPin = canUsePin && configuration === 'pin/' + modelName;
  const [matchedConfiguration, setMatchedConfiguration] = useState('');
  const [manualLinks, setManualLinks] = useState<{ title: string; url: string }[]>([]);
  const [error, setError] = useState('');
  const fields: Field[] = tools[id].fields;
  function clearResult() {
    setResult([]);
    setReferenceIds([]);
    setMatchedConfiguration('');
    setManualLinks([]);
    setError('');
  }

  function changeConfiguration(value: string) {
    setConfiguration(value);
    setPin('');
    clearResult();
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const str = (name: string) => String(data.get(name) ?? '').trim();
    const num = (name: string) => str(name) ? Number(str(name)) : NaN;
    clearResult();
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
          const key = usesPin ? serviceVariantForPin(pinModel, pin) : configuration;
          if (!key && usesPin) throw new Error('This PIN or serial suffix does not match the supported format and prefix for this model. Check the model plate, choose a documented range if known, or confirm with Deere.');
          const selected = modelVariants.find((option) => option.key === key);
          if (!selected) throw new Error('Choose a tractor configuration.');
          const { capacities, service, filters, manuals } = selected.variant;
          const deerePublications = canUsePin
            ? [{ title: 'Find the matching John Deere operator manual', url: 'https://www.deere.com/en-us/parts-owner-support/manuals-training' }]
            : [];
          setMatchedConfiguration(selected.label);
          const operatorManuals = [...(manuals?.map(({ value }) => value) ?? []), ...deerePublications];
          setManualLinks(operatorManuals);
          const evidenceIds = [...(capacities ?? []), ...(service ?? []), ...(filters ?? [])].map(({ sourceId }) => sourceId);
          setReferenceIds([...new Set(evidenceIds)].filter((sourceId) => !operatorManuals.some(({ url }) => url === sources[sourceId].url)));
          setResult([
            ...(capacities?.map(({ value, basis }) => value.system + ': ' + fmt.format(value.capacity.amount) + ' ' + value.capacity.unit + (value.specification ? ' · ' + value.specification : '') + (basis ? ' · ' + basis : '')) ?? ['Verified fluid capacities unavailable.']),
            ...(filters?.map(({ value }) => value.system + ' filter: ' + value.partNumber + (value.serialApplicability ? ' · ' + value.serialApplicability : '')) ?? []),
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
      {currentVariant && <>
        <label>Tractor brand<select required value={brand} onChange={(event) => {
          setBrand(event.currentTarget.value);
          setModelSlug('');
          changeConfiguration('');
        }}>
          <option value="">Choose a brand</option>
          {brands.map((name) => <option key={name}>{name}</option>)}
        </select></label>
        <label>Tractor model<select required disabled={!brand} value={modelSlug} onChange={(event) => {
          setModelSlug(event.currentTarget.value);
          changeConfiguration('');
        }}>
          <option value="">Choose a model</option>
          {brandModels.map(({ name, slug }) => <option value={slug} key={slug}>{name}</option>)}
        </select></label>
        <label>Tractor and market<select required disabled={!selectedModel} value={configuration} onChange={(event) => changeConfiguration(event.currentTarget.value)}>
          <option value="">Choose a configuration</option>
          {canUsePin && <option value={'pin/' + modelName}>John Deere {modelName} by PIN</option>}
          {modelVariants.map((option) => <option key={option.key} value={option.key}>{option.label} — {coverageLabel(option.variant)}</option>)}
        </select></label>
        {usesPin && <>
          <label>Tractor PIN or eight-character serial suffix
            <input type="text" maxLength={24} required value={pin} onChange={(event) => {
              setPin(event.currentTarget.value);
              clearResult();
            }} aria-describedby="pin-help" autoComplete="off" spellCheck={false} />
          </label>
          <p id="pin-help">The lookup recognizes {serialServiceModels[pinModel].prefix} suffixes for this model. Choose a documented configuration for other PIN series if you know which guide applies. The PIN stays in this form and is used only to select a service guide.</p>
        </>}
      </>}
      <div><button type="submit" disabled={currentVariant && !configuration}>{currentVariant ? 'Look up data' : 'Calculate'}</button></div>
    </form>
    <div role="status" className="results">{result.length > 0 && <>{matchedConfiguration && <p><strong>{matchedConfiguration}</strong></p>}<ul>{result.map((line) => <li key={line}>{line}</li>)}</ul></>}</div>
    {referenceIds.length > 0 && <ul aria-label="Technical sources">{referenceIds.map((sourceId) => <li key={sourceId}><a href={sources[sourceId].url}>{sources[sourceId].title}</a></li>)}</ul>}
    {manualLinks.length > 0 && <ul aria-label="Operator manuals">{manualLinks.map(({ title, url }) => <li key={url}><a href={url}>{title}</a></li>)}</ul>}
    {error && <p role="alert">{error}</p>}
  </>;
}
