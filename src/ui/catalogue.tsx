import { sources } from '../data/catalogue';
import type { Evidence, Quantity, TractorVariant } from '../data/schema';

export const markets = { US: 'United States', CA: 'Canada', GB: 'United Kingdom' } as const;
export function marketLabel(market: string) { return markets[market as keyof typeof markets] ?? market; }

export function formatEvidence(value?: Evidence<Quantity | string | number>) {
  if (!value) return 'Unavailable';
  const figure = value.value;
  return typeof figure === 'object' ? figure.amount + ' ' + figure.unit : String(figure);
}

export function SpecValue({ evidence, showSource = true }: { evidence?: Evidence<Quantity | string | number>; showSource?: boolean }) {
  return <>{formatEvidence(evidence)}{evidence?.basis && <small>{evidence.basis}</small>}{showSource && evidence && <small><a href={sources[evidence.sourceId].url} title={evidence.locator}>{sources[evidence.sourceId].publisher}</a></small>}</>;
}

export const specs: [string, (variant: TractorVariant) => Evidence<Quantity | string | number> | undefined][] = [
  ['Engine model', (v) => v.engine?.designation], ['Engine power', (v) => v.engine?.ratedPower], ['Displacement', (v) => v.engine?.displacement], ['Cylinders', (v) => v.engine?.cylinders],
  ['Emission standard', (v) => v.emissions], ['Transmission', (v) => v.transmission], ['Drive', (v) => v.drive], ['Three-point hitch', (v) => v.hitch],
  ['PTO power', (v) => v.pto?.ratedPower], ['Rear PTO speed', (v) => v.pto?.rearSpeed], ['Mid PTO speed', (v) => v.pto?.midSpeed],
  ['Implement hydraulic flow', (v) => v.hydraulics?.implementFlow], ['Total hydraulic flow', (v) => v.hydraulics?.totalFlow], ['Hitch lift', (v) => v.hydraulics?.lift],
  ['Length', (v) => v.dimensions?.length], ['Width', (v) => v.dimensions?.width], ['Wheelbase', (v) => v.dimensions?.wheelbase], ['Height', (v) => v.dimensions?.height], ['Ground clearance', (v) => v.dimensions?.clearance], ['Weight', (v) => v.dimensions?.mass],
  ['Fuel tank capacity', (v) => {
    const tank = v.capacities?.find(({ value }) => value.system === 'Fuel tank');
    return tank && { ...tank, value: tank.value.capacity };
  }],
  ['Published tyre option', (v) => {
    const tyres = v.tyres?.[0];
    return tyres && { ...tyres, value: 'Front ' + tyres.value.front + ' / Rear ' + tyres.value.rear };
  }],
];
