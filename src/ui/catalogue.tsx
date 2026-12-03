import Link from 'next/link';
import { sources } from '../data/catalogue';
import type { Evidence, Quantity, TractorVariant } from '../data/schema';

export const markets = { US: 'United States', CA: 'Canada', GB: 'United Kingdom' } as const;
export function marketLabel(market: string) { return markets[market as keyof typeof markets] ?? market; }

export function Breadcrumb({ section, label }: { section: string; label: string }) {
  return <nav aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href={'/' + section}>{label}</Link></nav>;
}

export function formatEvidence(value?: Evidence<Quantity | string | number>) {
  if (!value) return 'Unavailable';
  const figure = value.value;
  return typeof figure === 'object' ? figure.amount + ' ' + figure.unit : String(figure);
}

export function SpecValue({ evidence }: { evidence?: Evidence<Quantity | string | number> }) {
  return <>{formatEvidence(evidence)}{evidence?.basis && <small>{evidence.basis}</small>}{evidence && <small><a href={sources[evidence.sourceId].url} title={evidence.locator}>{sources[evidence.sourceId].publisher}</a></small>}</>;
}

export const specs: [string, (variant: TractorVariant) => Evidence<Quantity | string | number> | undefined][] = [
  ['Engine model', (v) => v.engine?.designation], ['Engine power', (v) => v.engine?.ratedPower], ['Displacement', (v) => v.engine?.displacement],
  ['Emission standard', (v) => v.emissions], ['Transmission', (v) => v.transmission],
  ['PTO power', (v) => v.pto?.ratedPower], ['Rear PTO speed', (v) => v.pto?.rearSpeed], ['Mid PTO speed', (v) => v.pto?.midSpeed],
  ['Implement hydraulic flow', (v) => v.hydraulics?.implementFlow], ['Total hydraulic flow', (v) => v.hydraulics?.totalFlow], ['Hitch lift', (v) => v.hydraulics?.lift],
  ['Length', (v) => v.dimensions?.length], ['Width', (v) => v.dimensions?.width], ['Wheelbase', (v) => v.dimensions?.wheelbase], ['Weight', (v) => v.dimensions?.mass],
];
