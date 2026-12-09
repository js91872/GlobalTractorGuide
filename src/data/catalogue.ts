import type { Source, TractorModel, Evidence, Quantity } from './schema';
import { expansionModels, expansionSources } from "./expansion.ts";

import { deereCompactService, deereCompactSources } from './deere-compact-service.ts';

import { addOwnershipRecords, ownershipSources } from './ownership.ts';

import { addKubotaManual, kubotaManualSources } from './kubota-manuals.ts';

const reviewedOn = '2026-12-03';
export const sources: Record<string, Source> = {
  ...expansionSources,
  ...ownershipSources,
  ...kubotaManualSources,
  ...deereCompactSources,
  kubotaL: { id: 'kubotaL', publisher: 'Kubota USA', title: 'L02 series brochure', url: 'https://www.kubotausa.com/docs/default-source/brochure-sheets/l02-brochure94d1fc18-71d8-40e0-b75a-1b8f1a52a115.pdf#page=3', reviewedOn },
  deereServiceEarly: { id: 'deereServiceEarly', publisher: 'John Deere', title: '1025R worldwide replacement parts guide through HJ100000', url: 'https://www.deere.com/assets/pdfs/region-4/rpg-parts/1025r%28till-hj100000%29-cut-rpg.pdf', reviewedOn: '2026-12-04' },
  deereService: { id: 'deereService', publisher: 'John Deere', title: '1025R replacement parts and capacities, HJ100001 onward', url: 'https://www.deere.com/assets/pdfs/common/qrg/1025r%28post-hj100001%29-cut-rpg.pdf', edition: 'Worldwide edition, June 2022', reviewedOn: '2026-12-04' },
  deere: { id: 'deere', publisher: 'John Deere US', title: '1025R specifications', url: 'https://www.deere.com/en-us/products-and-solutions/tractors/compact-tractors/1025r-sub-compact-tractor-mdi4mexw', reviewedOn },
  kioti: { id: 'kioti', publisher: 'KIOTI US', title: 'CS2220H specifications', url: 'https://www.kioti.com/products/tractors/cs/cs2220', reviewedOn },
  kiotiCA: { id: 'kiotiCA', publisher: 'KIOTI Canada', title: 'CS2220H Canadian specifications', url: 'https://www.kioti.com/ca/en/products/tractors/cs/cs2220', reviewedOn },
  mahindraManual: { id: 'mahindraManual', publisher: 'Mahindra USA', title: 'eMax 20S operator manual', url: 'https://www.mahindrausa.com/wp-content/uploads/2024/03/eMax-20S-Operator-Manual_compressed-1.pdf', edition: 'Appendix §10.1, printed p. 77', reviewedOn },
  kubota: { id: 'kubota', publisher: 'Kubota USA', title: 'BX series brochure', url: 'https://www.kubotausa.com/docs/default-source/brochure-sheets/bx-series-brochure.pdf#page=13', edition: 'US brochure, specifications page', reviewedOn },
  kubotaManual: { id: 'kubotaManual', publisher: 'Kubota Corporation', title: 'BX1880 / BX2380 / BX2680 U.S. operator manual', url: 'https://www.gartontractor.com/resources/manuals/kubota-bx1880-bx2380-bx2680-k2871-7131-8-operator-manual', edition: 'U.S. ROPS edition K2871-7131-8', reviewedOn: '2026-12-04' },
  mf: { id: 'mf', publisher: 'Massey Ferguson', title: 'US subcompact specifications', url: 'https://www.masseyferguson.com/en_us/products/tractors/sub-compact/', reviewedOn },
  case: { id: 'case', publisher: 'Case IH', title: 'Farmall Compact C Series II brochure', url: 'https://assets.cnhindustrial.com/caseih/NAFTA/NAFTAASSETS/Products/Tractors/Farmall-C-Compact-Series/Brochures/Farmall_Compact_C_Brochure_06-19_CIH19051501_Pages.pdf#page=8', edition: 'CIH19051501, 2019', reviewedOn: '2026-12-06' },
};

function quantity(amount: number, unit: string, sourceId: string, locator: string): Evidence<Quantity> {
  return { value: { amount, unit }, sourceId, locator };
}

const kubota: TractorModel[] = [
  { name: 'BX1880', engine: 'D722', power: 16.6, pto: 13.7, cc: 719, mass: 1336, height: 81.9, clearance: 7.6 },
  { name: 'BX2380', engine: 'D902', power: 21.6, pto: 17.7, cc: 898, mass: 1443, height: 83.1, clearance: 8.4 },
  { name: 'BX2680', engine: 'D1005', power: 23.3, pto: 19.2, cc: 1001, mass: 1521, height: 83.1, clearance: 8.9 },
  { name: 'BX23S', engine: 'D902', power: 21.6, pto: 17.7, cc: 898, mass: 1600, height: 86.2, clearance: 8.4 },
].map(({ name, engine, power, pto, cc, mass, height, clearance }): TractorModel => ({
  name, slug: 'kubota-' + name.toLowerCase(), manufacturerId: 'Kubota',
  variants: [{
    id: 'us-brochure', name: 'US brochure configuration', market: 'US',
    engine: { designation: { value: engine, sourceId: 'kubota', locator: 'Engine model' }, cylinders: { value: 3, sourceId: 'kubota', locator: 'Engine type' }, ratedPower: { ...quantity(power, 'gross hp at 3,200 rpm', 'kubota', 'Engine gross horsepower'), basis: 'SAE J1995' }, displacement: quantity(cc, 'cc', 'kubota', 'Displacement') },
    drive: { value: '4WD', sourceId: 'kubota', locator: 'Drive method' },
    hitch: { value: name === 'BX23S' ? 'Optional' : 'SAE Category I', sourceId: 'kubota', locator: 'Three-point hitch' },
    transmission: { value: 'Two-range hydrostatic', sourceId: 'kubota', locator: 'Transmission' },
    pto: { ratedPower: quantity(pto, 'PTO hp at 3,200 engine rpm', 'kubota', 'PTO horsepower'), rearSpeed: quantity(540, 'rpm', 'kubota', 'Rear PTO'), midSpeed: quantity(2500, 'rpm', 'kubota', 'Mid PTO') },
    hydraulics: { lift: { ...quantity(680, 'lb', 'kubota', 'Three-point lift capacity'), basis: '24 in. behind the pin' } },
    dimensions: {
      length: { ...quantity(name === 'BX23S' ? 99 : 95.5, 'in', 'kubota', 'Length'), basis: name === 'BX23S' ? 'With front guard' : 'With three-point hitch' },
      height: { ...quantity(height, 'in', 'kubota', 'Height'), basis: 'With ROPS' },
      mass: { ...quantity(mass, 'lb', 'kubota', 'Tractor weight'), basis: name === 'BX23S' ? 'With ROPS, front guard and control valve assembly' : 'With ROPS' },
      clearance: { ...quantity(clearance, 'in', 'kubota', 'Ground clearance'), basis: 'At front axle' },
      wheelbase: quantity(55.1, 'in', 'kubota', 'Wheelbase'), ...(name !== 'BX23S' ? { width: quantity(name === 'BX1880' ? 44.1 : 45.1, 'in', 'kubota', 'Overall width') } : {}) },
    tyres: [{
      value: name === 'BX1880' ? { front: '16 × 7.5-8', rear: '24 × 12-12' } : { front: '18 × 8.5-10', rear: '26 × 12-12' },
      sourceId: 'kubota', locator: 'Tire size', basis: 'Turf option',
    }],
    capacities: [{ value: { system: 'Fuel tank', capacity: { amount: 25, unit: 'L' } }, sourceId: 'kubota', locator: 'Fuel tank capacity' }],
  }, ...(['BX1880', 'BX2380', 'BX2680'].includes(name) ? [{
    id: 'us-operator-manual',
    capacities: ([
      ['Fuel tank', 25, 'Printed p. 74', undefined],
      ['Engine oil with filter', name === 'BX1880' ? 3 : name === 'BX2680' ? 4 : 3.3, 'Printed pp. 74, 89', undefined],
      ['Coolant including recovery tank', name === 'BX1880' ? 2.9 : name === 'BX2680' ? 3.3 : 3.1, 'Printed p. 74', undefined],
      ['Transmission case', 11.3, 'Printed p. 74', 'Kubota Super UDT-2'],
      ['Front axle case', 3.6, 'Printed p. 74', 'Kubota Super UDT-2 or SAE 80–SAE 90 gear oil'],
    ] as const).map(([system, amount, locator, specification]) => ({ value: { system, capacity: { amount, unit: 'L' }, specification }, sourceId: 'kubotaManual', locator })),
    name: 'U.S. ROPS operator manual · K2871-7131-8', market: 'US' as const,
    service: [
      { value: { task: 'Engine oil and filter change', hours: 50, firstService: true }, sourceId: 'kubotaManual', locator: 'Printed p. 73, items 1–2' },
      { value: { task: 'Engine oil change', hours: 200, months: 12 }, sourceId: 'kubotaManual', locator: 'Printed p. 89, engine oil' },
      { value: { task: 'Engine oil filter replacement', hours: 200 }, sourceId: 'kubotaManual', locator: 'Printed pp. 73, 89, engine oil filter' },
      { value: { task: 'Transmission fluid change', hours: 400 }, sourceId: 'kubotaManual', locator: 'Printed p. 73, item 4' },
    ],
    manuals: [{ value: { title: sources.kubotaManual.title, url: sources.kubotaManual.url }, sourceId: 'kubotaManual', locator: 'Service intervals, printed pp. 73–74' }],
  }] : [])],
}));

const mf: TractorModel[] = [
  { name: 'GC1723E', power: 22.5, pto: 18.3, flow: 6.3, mass: 1466 },
  { name: 'GC1725M', power: 24.5, pto: 18.5, flow: 6.9, mass: 1477 },
].map(({ name, power, pto, flow, mass }) => ({
  name, slug: 'massey-ferguson-' + name.toLowerCase(), manufacturerId: 'Massey Ferguson',
  variants: [{
    id: 'us-hst', name: 'US hydrostatic configuration', market: 'US',
    engine: { ratedPower: quantity(power, 'hp', 'mf', 'Engine HP column') },
    transmission: { value: '2-range hydrostatic', sourceId: 'mf', locator: 'Transmission column' },
    pto: { ratedPower: quantity(pto, 'PTO hp', 'mf', 'PTO HP column') },
    hydraulics: {
      implementFlow: quantity(flow, 'US gal/min', 'mf', 'Implement hydraulic flow column'),
      lift: { ...quantity(661, 'lb', 'mf', 'Rear lift capacity column'), basis: '24 in. behind' },
    },
    dimensions: { mass: { ...quantity(mass, 'lb', 'mf', 'Base weight column'), basis: 'Base weight' } },
  }],
}));

const caseIH: TractorModel[] = [
  { name: 'Farmall 35C', power: 35, gear: 29.7, hst: 28, cab: false, tank: 40, height: 93.5, weight: 3175 },
  { name: 'Farmall 40C', power: 40, gear: 34, hst: 32, cab: true, tank: 47, height: 88.5, weight: 3803 },
].map(({ name, power, gear, hst, cab, tank, height, weight }) => ({
  name, slug: 'case-ih-' + name.toLowerCase().replace(' ', '-'), manufacturerId: 'Case IH',
  variants: [
    { name: 'Mechanical shuttle', id: 'gear', transmission: '12 × 12 mechanical shuttle', pto: gear },
    { name: 'Hydrostatic', id: 'hst', transmission: '3-range hydrostatic', pto: hst },
  ].map(({ name, id, transmission, pto }) => ({
    name: name + (cab ? ' · cab' : ' · non-cab'), id, market: 'US',
    engine: { cylinders: { value: 3, sourceId: 'case', locator: 'Engine type' }, ratedPower: quantity(power, 'hp at 2,600 rpm', 'case', 'Engine HP'), displacement: quantity(1.9, 'L', 'case', 'Engine displacement') },
    emissions: { value: 'Tier 4 B/Final', sourceId: 'case', locator: 'Engine type' },
    transmission: { value: transmission, sourceId: 'case', locator: 'Transmission / PTO' },
    pto: { ratedPower: quantity(pto, 'PTO hp', 'case', 'PTO HP by transmission'), rearSpeed: quantity(540, 'rpm', 'case', 'Standard PTO speed'), midSpeed: { ...quantity(2000, 'rpm', 'case', 'Mid-PTO speed'), basis: 'Optional' } },
    hitch: { value: 'Category I', sourceId: 'case', locator: 'Three-point hitch' },
    hydraulics: {
      implementFlow: quantity(8.2, 'US gal/min', 'case', 'Hydraulic pump flow'),
      lift: { ...quantity(1433, 'lb', 'case', 'Three-point lift'), basis: '24 in. behind ball ends' },
    },
    dimensions: {
      width: { ...quantity(66.4, 'in', 'case', 'Overall width'), basis: 'Standard wheels and tyres' },
      wheelbase: quantity(66, 'in', 'case', 'Wheelbase'),
      height: { ...quantity(height, 'in', 'case', 'Height to top'), basis: cab ? 'To top of cab' : 'To top of ROPS' },
      mass: { ...quantity(weight, 'lb', 'case', 'Weight'), basis: cab ? 'Cab brochure configuration' : 'Non-cab brochure configuration' },
    },
    capacities: [{ value: { system: 'Fuel tank', capacity: { amount: tank, unit: 'L' } }, sourceId: 'case', locator: 'Fuel capacity' }],
    implements: [{ value: { name: 'L350A loader', requirements: 'Confirm mount, carrier and load measurement point for the tractor and attachment quoted.' }, sourceId: 'caseLoader', locator: 'Compatible tractor models' }],
  })),
}));



const additional: TractorModel[] = [
  { name: '1025R', slug: 'john-deere-1025r', manufacturerId: 'John Deere', variants: [{
    id: 'us-hst', name: 'US product listing', market: 'US',
    engine: { ratedPower: { ...quantity(24, 'hp at 3,200 rpm', 'deere', 'Rated engine power'), basis: 'SAE J1995' } },
    transmission: { value: 'Two-range hydrostatic', sourceId: 'deere', locator: 'Transmission type' },
    pto: { ratedPower: quantity(18, 'PTO hp', 'deere', 'Rated PTO power'), rearSpeed: quantity(540, 'rpm', 'deere', 'PTO speed'), midSpeed: quantity(2100, 'rpm', 'deere', 'PTO speed') },
  }, {
    id: 'hj100000-service', name: 'Worldwide service guide · through HJ100000', market: 'US',
    capacities: ([
      ['Fuel tank', 21.2], ['Coolant', 3.7], ['Engine oil with filter', 2.7],
      ['Transmission and hydraulic system', 12.3], ['Front axle', 2.8],
    ] as const).map(([system, amount]) => ({
      value: { system, capacity: { amount, unit: 'L' } }, sourceId: 'deereServiceEarly',
      locator: 'Parts and capacities', basis: 'Confirm service fill in the operator manual',
    })),
    filters: ([['Engine oil', 'M806418'], ['Hydraulic', 'LVA16054']] as const).map(([system, partNumber]) => ({
      value: { system, partNumber, serialApplicability: 'Through HJ100000 in this edition' },
      sourceId: 'deereServiceEarly', locator: 'Maintenance parts',
    })),
  }, {
    id: 'hj100001-service', name: 'Worldwide service guide · HJ100001 onward', market: 'US',
    capacities: ([
      ['Fuel tank', 21.2],
      ['Coolant', 3.7],
      ['Engine oil with filter', 2.7],
      ['Transmission and hydraulic system', 12.3],
      ['Front axle', 2.8],
    ] as const).map(([system, amount]) => ({ value: { system, capacity: { amount, unit: 'L' } }, sourceId: 'deereService', locator: 'Capacities, PDF p. 2', basis: 'Approximate, guide applies from HJ100001' })),
    filters: ([
      ['Engine oil', 'M806418'],
      ['Hydraulic', 'LVA16054'],
      ['Inline fuel', 'AM116304'],
      ['Fuel filter', 'MIU804763'],
    ] as const).map(([system, partNumber]) => ({ value: { system, partNumber, serialApplicability: 'HJ100001 onward in this edition' }, sourceId: 'deereService', locator: 'Replacement parts, PDF p. 1' })),
    service: [
      { value: { task: 'Engine oil filter replacement', hours: 200, months: 12 }, sourceId: 'deereService', locator: 'PDF p. 1, oil filter' },
      { value: { task: 'Hydraulic filter replacement', hours: 50, firstService: true }, sourceId: 'deereService', locator: 'PDF p. 1, hydraulic filter' },
      { value: { task: 'Hydraulic filter replacement', hours: 200 }, sourceId: 'deereService', locator: 'PDF p. 1, hydraulic filter' },
    ],
  }] },
  { name: 'CS2220H', slug: 'kioti-cs2220', manufacturerId: 'KIOTI', variants: ([
    ['US', 'US hydrostatic listing', 'kioti'],
    ['CA', 'Canadian hydrostatic listing', 'kiotiCA'],
  ] as const).map(([market, name, sourceId]) => ({
    id: market.toLowerCase() + '-hst', name, market,
    engine: {
      designation: { value: '3C100LWH-U3', sourceId, locator: 'Engine model' },
      displacement: quantity(1007, 'cc', sourceId, 'Engine displacement'),
      ratedPower: quantity(21, 'hp', sourceId, 'Engine power'),
    },
    hitch: { value: 'Category 1', sourceId, locator: 'Hitch category' },
    transmission: { value: 'Hydrostatic', sourceId, locator: 'Transmission' },
    pto: {
      ratedPower: quantity(16.3, 'PTO hp', sourceId, 'PTO power'),
      rearSpeed: { ...quantity(540, 'rpm', sourceId, 'Rear speed'), basis: 'First gear' },
      midSpeed: quantity(2200, 'rpm', sourceId, 'Mid speed'),
    },
    hydraulics: {
      lift: { ...quantity(700, 'lb', sourceId, 'Hitch lift capacity'), basis: 'Measurement point unspecified' },
    },
    dimensions: {
      length: { ...quantity(99.3, 'in', sourceId, 'Length with hitch'), basis: 'With hitch' },
      width: quantity(45.9, 'in', sourceId, 'Width'),
      wheelbase: quantity(55.1, 'in', sourceId, 'Wheelbase'),
      height: quantity(88, 'in', sourceId, 'Height'),
      clearance: quantity(6.4, 'in', sourceId, 'Ground clearance'),
      mass: { ...quantity(1554, 'lb', sourceId, 'Weight'), basis: 'Weight condition unspecified' },
    },
    tyres: [{ value: { front: '18-850-10', rear: '26-12-12' }, sourceId, locator: 'Tyre options', basis: 'Turf listing' }],
    capacities: [{ value: { system: 'Fuel tank', capacity: { amount: 25.5, unit: 'L' } }, sourceId, locator: 'Fuel capacity' }],
  })) },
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
const modelNotes: Record<string, string> = {
  'kubota-bx1880': 'The narrowest of the BX models in the cited brochure, the BX1880 has 13.7 PTO horsepower at rated engine speed. Check actual width with the tyres installed if storage or access is tight.',
  'kubota-bx2380': 'The US brochure lists a D902 engine and two-range hydrostatic transmission. Its mid and rear PTOs run at different rated speeds. If you are shopping for a mid-mount mower, verify the deck model and mounting kit rather than using rear PTO compatibility as a substitute. For a used tractor, ask for the deck identification plate and confirm the combination in Kubota literature before counting that attachment in the purchase price.',
  'kubota-bx2680': 'The BX2680 uses the D1005 engine. Gross horsepower figures differ across Kubota brochure editions. The table keeps the rating from the linked US brochure alongside its engine speed and measurement basis.',
  'kubota-bx23s': 'The BX23S is sold as a backhoe package. Check if the three-point hitch parts are included when buying used, especially when moving from backhoe work to tasks that use rear-mounted implements.',
  'kubota-l2502': 'The L2502 gear and HST configurations share the gross horsepower rating in the cited L02 brochure, with different PTO output. Earlier literature lists other ratings, so confirm the specification for the actual model year.',
  'kubota-l3302': 'The L3302 has higher published PTO output than the L2502 in both 4WD versions. Confirm the transmission and exact PTO rating when choosing a driven implement or assessing an existing attachment.',
  'kubota-l3902': 'Kubota lists the LA526 and BH77 for this model family. Check the tractor configuration and installation hardware when a loader or backhoe is included in a used-equipment listing.',
  'kubota-l4802': 'The L4802 brochure distinguishes the conventional 4WD variants from the narrow gear-drive model. The configurations below cover the conventional 4WD tractor, with different PTO figures by transmission.',
  'massey-ferguson-gc1723e': 'The US listing gives 18.3 PTO horsepower and a two-range hydrostatic transmission. The US listing labels the figure as implement hydraulic flow. If an implement specifies a minimum usable flow, confirm the flow at the applicable outlet and the required pressure.',
  'massey-ferguson-gc1725m': 'The GC1725M has a higher engine rating than the GC1723E, while the two US PTO ratings are close. Start with the implement’s PTO requirement when choosing between the two for driven equipment.',
  'case-ih-farmall-35c': 'The North American compact brochure lists separate PTO ratings for the mechanical shuttle and hydrostatic versions. Verify the transmission on a listing and check whether any optional mid-PTO equipment is fitted.',
  'case-ih-farmall-40c': 'The Farmall 40C brochure gives different PTO outputs for the mechanical and hydrostatic versions. Keep the 40C suffix when checking parts or manuals because neighbouring Farmall variants have separate configurations.',
  'john-deere-1025r': 'The US product table lists both rear and mid PTOs with different speeds. Deere has published differing PTO ratings in other editions. Use the publication that matches the full product identification number and build configuration. If you are comparing the 1025R with a BX2380 for mower duty, check the mid PTO rating and deck fitment first. For a rear-driven implement, use the rear PTO requirements and check the actual hitch and driveline hardware.',
  'kioti-cs2220': 'The CS2220H is listed in both the US and Canada. The US and Canadian manufacturer listings show matching core figures and are cited separately. The hitch lift figure has no stated measurement point, so ask KIOTI for the comparable rating before weighing it against a 24-inch-behind figure.',
  'mahindra-emax-20s': 'Mahindra’s operator manual gives the lift rating at both the link ends and 24 inches behind them. Use the figure at the applicable measurement point when comparing with another tractor.',
};

const deere1026: TractorModel = {
  slug: 'john-deere-1026r', manufacturerId: 'John Deere', name: '1026R',
  overview: 'Compare the Deere service guides for the 1026R at HJ200000 and HJ200001. The later guide lists another change in air filter fitment at JJ202259, so confirm the full serial number before ordering.',
  variants: deereCompactService('1026R'),
};

export const researchModels: TractorModel[] = [...kubota, ...kubotaL, ...mf, ...caseIH, ...additional, ...expansionModels, deere1026].map((model) => ({
  ...model,
  variants: model.slug === 'john-deere-1023e' ? [...model.variants, ...deereCompactService('1023E')] : model.variants,
  overview: model.overview ?? modelNotes[model.slug],
})).map(addOwnershipRecords).map(addKubotaManual);
