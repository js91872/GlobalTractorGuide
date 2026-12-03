import type { Source, TractorModel, Evidence, Quantity } from './schema';

const reviewedOn = '2026-12-03';
export const sources: Record<string, Source> = {
  kubotaL: { id: 'kubotaL', publisher: 'Kubota USA', title: 'L02 series brochure', url: 'https://www.kubotausa.com/docs/default-source/brochure-sheets/l02-brochure94d1fc18-71d8-40e0-b75a-1b8f1a52a115.pdf#page=3', reviewedOn },
  deere: { id: 'deere', publisher: 'John Deere US', title: '1025R specifications', url: 'https://www.deere.com/en-us/products-and-solutions/tractors/compact-tractors/1025r-sub-compact-tractor-mdi4mexw', reviewedOn },
  kioti: { id: 'kioti', publisher: 'KIOTI US', title: 'CS2220H specifications', url: 'https://www.kioti.com/products/tractors/cs/cs2220', reviewedOn },
  kiotiCA: { id: 'kiotiCA', publisher: 'KIOTI Canada', title: 'CS2220H Canadian specifications', url: 'https://www.kioti.com/ca/en/products/tractors/cs/cs2220', reviewedOn },
  mahindraManual: { id: 'mahindraManual', publisher: 'Mahindra USA', title: 'eMax 20S operator manual', url: 'https://www.mahindrausa.com/wp-content/uploads/2024/03/eMax-20S-Operator-Manual_compressed-1.pdf', edition: 'Appendix §10.1, printed p. 77', reviewedOn },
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
    dimensions: { wheelbase: quantity(55.1, 'in', 'kubota', 'Wheelbase'), ...(name !== 'BX23S' ? { width: quantity(name === 'BX1880' ? 44.1 : 45.1, 'in', 'kubota', 'Overall width') } : {}) },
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



const additional: TractorModel[] = [
  { name: '1025R', slug: 'john-deere-1025r', manufacturerId: 'John Deere', variants: [{
    id: 'us-hst', name: 'US product listing', market: 'US',
    engine: { ratedPower: { ...quantity(24, 'hp at 3,200 rpm', 'deere', 'Rated engine power'), basis: 'SAE J1995' } },
    transmission: { value: 'Two-range hydrostatic', sourceId: 'deere', locator: 'Transmission type' },
    pto: { ratedPower: quantity(18, 'PTO hp', 'deere', 'Rated PTO power'), rearSpeed: quantity(540, 'rpm', 'deere', 'PTO speed'), midSpeed: quantity(2100, 'rpm', 'deere', 'PTO speed') },
  }] },
  { name: 'CS2220H', slug: 'kioti-cs2220', manufacturerId: 'KIOTI', variants: [{
    id: 'us-hst', name: 'US hydrostatic listing', market: 'US',
    engine: { ratedPower: quantity(21, 'hp', 'kioti', 'Engine power') },
    transmission: { value: 'Hydrostatic', sourceId: 'kioti', locator: 'Transmission' },
    pto: { ratedPower: quantity(16.3, 'PTO hp', 'kioti', 'PTO power'), rearSpeed: quantity(540, 'rpm', 'kioti', 'Rear speed'), midSpeed: quantity(2200, 'rpm', 'kioti', 'Mid speed') },
    dimensions: { length: quantity(99.3, 'in', 'kioti', 'Length with hitch'), width: quantity(45.9, 'in', 'kioti', 'Width'), wheelbase: quantity(55.1, 'in', 'kioti', 'Wheelbase') },
    capacities: [{ value: { system: 'Fuel tank', capacity: { amount: 25.5, unit: 'L' } }, sourceId: 'kioti', locator: 'Fuel capacity' }],
  }, {
    id: 'ca-hst', name: 'Canadian hydrostatic listing', market: 'CA',
    engine: { ratedPower: quantity(21, 'hp', 'kiotiCA', 'Engine power') },
    transmission: { value: 'Hydrostatic', sourceId: 'kiotiCA', locator: 'Transmission' },
  }] },
  { name: 'eMax 20S', slug: 'mahindra-emax-20s', manufacturerId: 'Mahindra', variants: [{
    id: 'us-hst', name: 'eMaxS 20HST operator manual configuration', market: 'US',
    engine: { designation: { value: 'Yanmar 3TNV74F', sourceId: 'mahindraManual', locator: 'Appendix §10.1' }, ratedPower: quantity(19, 'hp at 3,000 rpm', 'mahindraManual', 'Appendix §10.1 rated output'), displacement: quantity(993, 'cc', 'mahindraManual', 'Appendix §10.1 displacement') },
    transmission: { value: 'Two-range hydrostatic', sourceId: 'mahindraManual', locator: 'Appendix §10.1' },
    pto: { rearSpeed: quantity(540, 'rpm', 'mahindraManual', 'Appendix §10.1'), midSpeed: { ...quantity(2500, 'rpm', 'mahindraManual', 'Appendix §10.1'), basis: 'Optional' } },
    hydraulics: { implementFlow: quantity(4.17, 'US gal/min', 'mahindraManual', 'Appendix §10.1 implement pump capacity'), lift: { ...quantity(679, 'lb', 'mahindraManual', 'Appendix §10.1 hitch lift'), basis: '24 in. behind link ends' } },
    manuals: [{ value: { title: sources.mahindraManual.title, url: sources.mahindraManual.url }, sourceId: 'mahindraManual', locator: 'Cover and Appendix §10.1' }],
  }] },
];
const kubotaL: TractorModel[] = [
  { name: 'L2502', gross: 23.3, gear: 19.8, hst: 18.4, tank: 42, loader: 'LA526', backhoe: 'BH77' },
  { name: 'L3302', gross: 33, gear: 28, hst: 26.1, tank: 42, loader: 'LA526', backhoe: 'BH77' },
  { name: 'L3902', gross: 37.5, gear: 32.1, hst: 30.3, tank: 42, loader: 'LA526', backhoe: 'BH77' },
  { name: 'L4802', gross: 48.4, gear: 40.5, hst: 38.9, tank: 51, loader: 'LA766', backhoe: 'BH92' },
].map(({ name, gross, gear, hst, tank, loader, backhoe }) => ({
  slug: 'kubota-' + name.toLowerCase(), manufacturerId: 'Kubota', name,
  variants: [
    { id: 'gear', name: '4WD gear drive', power: gear },
    { id: 'hst', name: '4WD hydrostatic', power: hst },
  ].map(({ id, name, power }) => ({
    id, name, market: 'US',
    engine: { ratedPower: { ...quantity(gross, 'gross hp', 'kubotaL', 'Horsepower ranges, printed p. 2'), basis: 'SAE J1995' } },
    transmission: { value: name, sourceId: 'kubotaL', locator: 'Specifications by configuration' },
    pto: { ratedPower: quantity(power, 'PTO hp', 'kubotaL', 'Horsepower ranges, printed p. 2'), rearSpeed: quantity(540, 'rpm', 'kubotaL', 'PTO / Engine speed table') },
    capacities: [{ value: { system: 'Fuel tank', capacity: { amount: tank, unit: 'L' } }, sourceId: 'kubotaL', locator: 'Fuel Tank Capacity table' }],
    implements: [loader, backhoe].map((implement) => ({ value: { name: implement, requirements: 'Confirm mounting hardware and model-year applicability.' }, sourceId: 'kubotaL', locator: 'Implement compatibility' })),
  })),
}));
export const researchModels = [...kubota, ...kubotaL, ...mf, ...caseIH, ...additional];
