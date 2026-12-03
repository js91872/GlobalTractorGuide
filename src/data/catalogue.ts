import type { Source, TractorModel, Evidence, Quantity } from './schema';

const reviewedOn = '2026-12-03';
export const sources: Record<string, Source> = {
  kubota: { id: 'kubota', publisher: 'Kubota USA', title: 'BX series brochure', url: 'https://www.kubotausa.com/docs/default-source/brochure-sheets/bx-series-brochure.pdf#page=13', edition: 'US brochure, specifications page', reviewedOn },
  kubotaManual: { id: 'kubotaManual', publisher: 'Kubota', title: 'BX1880 / BX2380 / BX2680 operator manual', url: 'https://media.kubota.io/uploads/BX1880-BX2380-BX2680-Tractor-Operator-Manual.pdf', edition: 'Operator manual, printed p. 71', reviewedOn },
  mf: { id: 'mf', publisher: 'Massey Ferguson', title: 'US subcompact specifications', url: 'https://www.masseyferguson.com/en_us/products/tractors/sub-compact/', reviewedOn },
  case: { id: 'case', publisher: 'Case IH', title: 'Farmall Compact brochure', url: 'https://assets.cnhindustrial.com/caseih/NAFTA/NAFTAASSETS/Products/Tractors/Farmall-C-Compact-Series/Brochures/CIH22041801_Farmall_Compact_Series_Brochure_Pages.pdf#page=30', edition: 'CIH22041801', reviewedOn },
};

function quantity(amount: number, unit: string, sourceId: string, locator: string): Evidence<Quantity> {
  return { value: { amount, unit }, sourceId, locator };
}

const kubota: TractorModel[] = [
  { name: 'BX1880', engine: 'D722', power: 16.6, pto: 13.7, cc: 719 },
  { name: 'BX2380', engine: 'D902', power: 21.6, pto: 17.7, cc: 898 },
  { name: 'BX2680', engine: 'D1005', power: 23.3, pto: 19.2, cc: 1001 },
  { name: 'BX23S', engine: 'D902', power: 21.6, pto: 17.7, cc: 898 },
].map(({ name, engine, power, pto, cc }): TractorModel => ({
  name, slug: 'kubota-' + name.toLowerCase(), manufacturerId: 'Kubota',
  variants: [{
    id: 'us-brochure', name: 'US brochure configuration', market: 'US',
    engine: { designation: { value: engine, sourceId: 'kubota', locator: 'Engine model' }, ratedPower: { ...quantity(power, 'gross hp at 3,200 rpm', 'kubota', 'Engine gross horsepower'), basis: 'SAE J1995' }, displacement: quantity(cc, 'cc', 'kubota', 'Displacement') },
    transmission: { value: 'Two-range hydrostatic', sourceId: 'kubota', locator: 'Transmission' },
    pto: { ratedPower: quantity(pto, 'PTO hp at 3,200 engine rpm', 'kubota', 'PTO horsepower'), rearSpeed: quantity(540, 'rpm', 'kubota', 'Rear PTO'), midSpeed: quantity(2500, 'rpm', 'kubota', 'Mid PTO') },
    hydraulics: { lift: { ...quantity(680, 'lb', 'kubota', 'Three-point lift capacity'), basis: '24 in. behind the pin' } },
    dimensions: { wheelbase: quantity(55.1, 'in', 'kubota', 'Wheelbase') },
    capacities: [{ value: { system: 'Fuel tank', capacity: { amount: 25, unit: 'L' } }, sourceId: 'kubota', locator: 'Fuel tank capacity' }],
  }, ...(['BX1880', 'BX2380', 'BX2680'].includes(name) ? [{
    id: 'us-operator-manual', name: 'Operator manual schedule (confirm edition)', market: 'US' as const,
    service: [
      { value: { task: 'Engine oil and filter change', hours: 50, firstService: true }, sourceId: 'kubotaManual', locator: 'Printed p. 71, items 1–2' },
      { value: { task: 'Engine oil and filter change', hours: 200 }, sourceId: 'kubotaManual', locator: 'Printed p. 71, items 1–2; see *1 and calendar schedule' },
      { value: { task: 'Transmission fluid change', hours: 400 }, sourceId: 'kubotaManual', locator: 'Printed p. 71, item 4' },
    ],
    manuals: [{ value: { title: sources.kubotaManual.title, url: sources.kubotaManual.url }, sourceId: 'kubotaManual', locator: 'Service intervals, printed p. 71' }],
  }] : [])],
}));

const mf: TractorModel[] = [
  { name: 'GC1723E', power: 22.5, pto: 18.3, flow: 6.3 },
  { name: 'GC1725M', power: 24.5, pto: 18.5, flow: 6.9 },
].map(({ name, power, pto, flow }) => ({
  name, slug: 'massey-ferguson-' + name.toLowerCase(), manufacturerId: 'Massey Ferguson',
  variants: [{
    id: 'us-hst', name: 'US hydrostatic configuration', market: 'US',
    engine: { ratedPower: quantity(power, 'hp', 'mf', 'Engine HP column') },
    transmission: { value: '2-range hydrostatic', sourceId: 'mf', locator: 'Transmission column' },
    pto: { ratedPower: quantity(pto, 'PTO hp', 'mf', 'PTO HP column') },
    hydraulics: { totalFlow: quantity(flow, 'US gal/min', 'mf', 'Total flow column') },
  }],
}));

const caseIH: TractorModel[] = [
  { name: 'Farmall 35C', power: 35, gear: 29.7, hst: 28 },
  { name: 'Farmall 40C', power: 40, gear: 34, hst: 32 },
].map(({ name, power, gear, hst }) => ({
  name, slug: 'case-ih-' + name.toLowerCase().replace(' ', '-'), manufacturerId: 'Case IH',
  variants: [
    { name: 'Mechanical shuttle', id: 'gear', transmission: '12 × 12 mechanical shuttle', pto: gear },
    { name: 'Hydrostatic', id: 'hst', transmission: '3-range hydrostatic', pto: hst },
  ].map(({ name, id, transmission, pto }) => ({
    name, id, market: 'US',
    engine: { ratedPower: quantity(power, 'hp at 2,600 rpm', 'case', 'Engine HP'), displacement: quantity(1.9, 'L', 'case', 'Engine displacement') },
    emissions: { value: 'Tier 4 B/Final', sourceId: 'case', locator: 'Engine type' },
    transmission: { value: transmission, sourceId: 'case', locator: 'Transmission / PTO' },
    pto: { ratedPower: quantity(pto, 'PTO hp', 'case', 'PTO HP by transmission'), rearSpeed: quantity(540, 'rpm', 'case', 'Standard PTO speed') },
  })),
}));

export const researchModels = [...kubota, ...mf, ...caseIH];
