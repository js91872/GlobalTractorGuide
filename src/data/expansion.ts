import type { Market, Source, TractorModel, TractorVariant } from './schema.ts';

const urls = {
  lx: ['Kubota USA', 'LX20 brochure', 'https://www.kubotausa.com/docs/default-source/brochure-sheets/3524_kubota_ktc_lx20_brochure_v9.pdf#page=16'],
  lxDimensions: ['Kubota USA', 'LX20 brochure dimensions with R1 tyres', 'https://www.kubotausa.com/docs/default-source/brochure-sheets/3524_kubota_ktc_lx20_brochure_v9.pdf#page=17'],
  deere2025Late: ['John Deere', '2025R replacement parts guide LV588952, HH100001 onward', 'https://www.deere.com/assets/pdfs/common/parts-and-service/manuals-training/2025r-compact-utility-tractor-hh100001-worldwide-edition.pdf#page=1'],
  deere2025Early: ['John Deere', '2025R filter and capacity guide through HH100000', 'https://www.deere.com/assets/pdfs/common/qrg/2r-series-compact-utility-tractors-2025r-hh100000-2032r-gh100007.pdf'],
  t25Manual: ['TYM', 'T25NH North American operator manual, appendix H-3', 'https://tym-new.euwest01.umbraco.io/media/qn2bekx1/t25nh-1181_912_002_0-_operator_manual_na_221213.pdf#page=125'],
  t25: ['TYM USA', 'T25 North American technical specifications', 'https://www.tym.world/en-us/products/tractors/series-2/t25-na'],
  tym: ['TYM USA', 'T224, T254 and T264 technical specifications', 'https://mv.tym.world/en-us/products/tractors/series-1/t224'],
  nh: ['New Holland North America', 'WORKMASTER compact 35/40 brochure', 'https://assets.cnhindustrial.com/nhag/nar/en-us/assets/pdf/agricultural-tractors/workmaster-compact-tier-4b-brochure-us-en.pdf#page=4'],
  deere1023: ['John Deere Canada', '1023E key specifications', 'https://www.deere.ca/en/tractors/compact-tractors/1-series-sub-compact-tractors/1023e/'],
  deere2025: ['John Deere Canada', '2025R key specifications', 'https://www.deere.ca/en/tractors/compact-tractors/2-series-compact-tractors/2025r/'],
  kioti2520: ['KIOTI Canada', 'CS2520H specifications', 'https://www.kioti.com/ca/en/products/tractors/cs/cs2520'],
  kioti2620: ['KIOTI Canada', 'CK2620 specifications', 'https://www.kioti.com/ca/en/products/tractors/ck/ck2620'],
  solis: ['Solis Tractors UK', 'UK compact tractor specifications', 'https://solistractors.co.uk/tractors/'],
  mf135: ['Nebraska Tractor Test Laboratory', 'Nebraska Tractor Test Data 1972, Test 895 summary', 'https://govdocs.nebraska.gov/epubs/U2060/S001-1972.pdf#page=43'],
} as const;
type SourceId = keyof typeof urls;
export const expansionSources: Record<string, Source> = Object.fromEntries(Object.entries(urls).map(([id, [publisher, title, url]]) => [id, { id, publisher, title, url, reviewedOn: (id === 'deere2025Late' || id === 't25Manual') ? '2026-12-04' : '2026-12-03' }]));

type Rating = {
  label: string;
  model?: string;
  cylinders?: number;
  gross?: number;
  engineBasis?: string;
  displacement?: [number, string];
  transmission?: string;
  pto?: number;
  ptoBasis?: string;
  rear?: number;
  mid?: number;
  lift?: number;
  liftUnit?: string;
  liftBasis?: string;
  flow?: [number, string];
  wheelbase?: [number, string];
  width?: [number, string];
  length?: [number, string];
  height?: [number, string];
  clearance?: [number, string];
  mass?: [number, string];
  tank?: number;
  emissions?: string;
};

function makeModel(manufacturerId: string, name: string, market: Market, sourceId: SourceId, overview: string, ratings: Rating[]): TractorModel {
  const variants: TractorVariant[] = ratings.map((r, i) => {
    const fact = <T>(value: T, locator: string, basis?: string) => ({ value, sourceId, locator: r.label + ' · ' + locator, basis });
    const q = (value: number, unit: string, locator: string, basis?: string) => fact({ amount: value, unit }, locator, basis);
    return {
      id: market.toLowerCase() + '-' + (i + 1), name: r.label, market,
      engine: {
        designation: r.model === undefined ? undefined : fact(r.model, 'Engine model'),
        cylinders: r.cylinders === undefined ? undefined : fact(r.cylinders, 'Cylinder count'),
        ratedPower: r.gross === undefined ? undefined : q(r.gross, 'hp', 'Engine power', r.engineBasis),
        displacement: r.displacement === undefined ? undefined : q(...r.displacement, 'Displacement'),
      },
      emissions: r.emissions ? fact(r.emissions, 'Emissions level') : undefined,
      transmission: r.transmission ? fact(r.transmission, 'Transmission') : undefined,
      pto: {
        ratedPower: r.pto === undefined ? undefined : q(r.pto, 'PTO hp', 'PTO power', r.ptoBasis),
        rearSpeed: r.rear === undefined ? undefined : q(r.rear, 'rpm', 'Rear PTO'),
        midSpeed: r.mid === undefined ? undefined : q(r.mid, 'rpm', 'Mid PTO'),
      },
      hydraulics: {
        lift: r.lift === undefined ? undefined : q(r.lift, r.liftUnit ?? 'lb', 'Hitch lift capacity', r.liftBasis),
        implementFlow: r.flow === undefined ? undefined : q(...r.flow, 'Implement flow'),
      },
      dimensions: {
        wheelbase: r.wheelbase === undefined ? undefined : q(...r.wheelbase, 'Wheelbase'),
        width: r.width === undefined ? undefined : q(...r.width, 'Overall width'),
        length: r.length === undefined ? undefined : q(...r.length, 'Overall length', 'With three-point hitch'),
        height: r.height === undefined ? undefined : q(...r.height, 'Height to top of ROPS'),
        clearance: r.clearance === undefined ? undefined : q(...r.clearance, 'Minimum ground clearance'),
        mass: r.mass === undefined ? undefined : q(...r.mass, 'Published weight', r.label),
      },
      capacities: r.tank === undefined ? undefined : [fact({ system: 'Fuel tank', capacity: { amount: r.tank, unit: 'L' } }, 'Fuel tank capacity')],
    };
  });
  return { manufacturerId, name, slug: (manufacturerId + '-' + name).toLowerCase().replaceAll(' ', '-'), overview, variants };
}

const lx = (label: string, model: string, gross: number, pto: number, transmission = 'Hydrostatic'): Rating =>
  ({ label, model, gross, engineBasis: 'SAE J1995 gross', pto, transmission });

const workmaster = (name: string, gross: number, gear: number, hst: number, overview: string) =>
  makeModel('New Holland', name, 'US', 'nh', overview, [
    { label: '12 × 12 gear', gross, engineBasis: 'Gross at 2,600 rpm', pto: gear, rear: 540, tank: 28, cylinders: 3, displacement: [1.9, 'L'], transmission: '12 × 12 gear', emissions: 'Tier 4B Final' },
    { label: 'Three-range hydrostatic', gross, engineBasis: 'Gross at 2,600 rpm', pto: hst, rear: 540, mid: 2000, tank: 28, cylinders: 3, displacement: [1.9, 'L'], transmission: 'Three-range hydrostatic', emissions: 'Tier 4B Final' },
  ]);

const tym = (name: string, rating: Rating, overview: string) => makeModel('TYM', name, 'US', 'tym', overview, [{ ...rating, label: 'ROPS configuration', rear: 540 }]);

export const expansionModels = [
  makeModel('Kubota', 'LX2620', 'US', 'lx', 'The LX2620 brochure lists standard, cab and Special Utility versions with the same published PTO power. The cab uses a different engine suffix and is heavier than the two open-station variants in the R1-tyre table. For a used tractor, check the suffix, fitted tyres and attachments before using the published dimensions to plan storage or transport.', [
    lx('LX2620HSD', 'D1305-E4-D36R', 23.3, 19.4), lx('LX2620HSDC', 'D1305-E4-D26Q', 23.3, 19.4), lx('LX2620SUHSD', 'D1305-E4-D36R', 23.3, 19.4),
  ]),
  makeModel('Kubota', 'LX3520', 'US', 'lx', 'The LX3520 narrow gear-drive variant has a different PTO rating from the HSD and cab configurations. Check the complete model suffix before using the tables to assess a rear-PTO implement.', [
    lx('LX3520DTN', 'V1505-CR-TE5-D40R6', 34.9, 29.6, 'Gear drive'), lx('LX3520HSD', 'V1505-CR-TE5-D40R5', 34.9, 28.7), lx('LX3520HSDC', 'V1505-CR-TE5-D40Q4', 34.9, 28.7), lx('LX3520SUHSDC', 'V1505-CR-TE5-D40Q4', 34.9, 28.7),
  ]),
  makeModel('Kubota', 'LX4020', 'US', 'lx', 'The open-station and cab LX4020 have the same published gross engine rating but different PTO ratings. Compare the relevant PTO figure when sizing an implement, and measure overhead clearance with the tractor in its working configuration.', [
    lx('LX4020HSD', 'V1505-CR-TE5-D40R4', 39.8, 32.6), lx('LX4020HSDC', 'V1505-CR-TE5-D40Q3', 39.8, 31.2),
  ]),
  tym('T224', { label: '', model: 'Yanmar 3TNV74F', gross: 21.5, engineBasis: 'At 3,200 rpm', displacement: [993, 'cc'], lift: 1100, tank: 25, width: [1130, 'mm'], wheelbase: [1350, 'mm'], mass: [668, 'kg'] }, 'The T224 is a TYM Series 1 subcompact. The published width and ROPS weight help plan storage, but measure the actual tractor if it has different tyres, a loader or other attached equipment.'),
  tym('T254', { label: '', model: 'Yanmar 3TNV80F', gross: 23.9, engineBasis: 'At 3,000 rpm', displacement: [1267, 'cc'], transmission: 'Two-range hydrostatic', lift: 1214, tank: 22, width: [1164, 'mm'], wheelbase: [1460, 'mm'], mass: [743, 'kg'] }, 'The T254 and T224 are both Series 1 tractors, but the published tables show different engines, wheelbases and fuel tank sizes. Use the T254-specific manual when checking fluid and service information.'),
  tym('T264', { label: '', model: 'TYM T1100N2', gross: 24, engineBasis: 'At 2,800 rpm', displacement: [1175, 'cc'], transmission: 'Two-range hydrostatic', lift: 1534, tank: 25, width: [1342, 'mm'], wheelbase: [1480, 'mm'], mass: [853, 'kg'] }, 'The Series 2 T264 is wider than the Series 1 T254 in TYM’s published comparison table. Check gates and transport dimensions against the actual tyre setup. Confirm the lift measurement point before comparing its hitch figure with another brand.'),
  makeModel('TYM', 'T25', 'US', 't25', 'The North American T25 specification gives a 50-inch overall width and 2,046-pound weight with ROPS. TYM publishes separate international figures with different dimensions and an engine suffix. Use the market-specific source when planning transport or ordering parts.', [
    { label: 'North American ROPS configuration', model: 'Yanmar 3TNV80F', gross: 24.7, engineBasis: 'At 3,000 rpm', displacement: [1267, 'cc'], transmission: 'Two-range hydrostatic', rear: 540, lift: 1551.2, tank: 25, length: [102.8, 'in'], height: [91.3, 'in'], clearance: [10.2, 'in'], width: [50, 'in'], wheelbase: [61, 'in'], mass: [2046, 'lb with ROPS'] },
  ]),
  workmaster('Workmaster 35', 35, 29.7, 28, 'These figures apply to the Tier 4B WORKMASTER 35 brochure, distinct from the later WORKMASTER 35C. The brochure lists a standard mid-PTO on hydrostatic models and an optional one on gear versions. Check the equipment fitted to a used tractor.'),
  workmaster('Workmaster 40', 40, 34, 32, 'Use the transmission-specific PTO figure when shopping for a driven implement. The 40 and later 40C each have their own publication. Match the full model designation before selecting a loader, backhoe or manual.'),
  makeModel('John Deere', '1023E', 'CA', 'deere1023', 'The Canadian product listing identifies a limited Category 1 hitch and an open operator station. Its published lift rating is measured 24 inches behind the arms. Check saddle and driveline geometry if you intend to use an existing mounted implement.', [
    { label: 'Canadian open station', gross: 21.5, engineBasis: 'SAE J1995 gross at 3,200 rpm', pto: 16.2, transmission: 'Two-range hydrostatic', flow: [13.2, 'L/min'], lift: 344, liftUnit: 'kg', liftBasis: '24 in. behind link arms', mass: [656, 'kg shipping'] },
  ]),
  makeModel('John Deere', '2025R', 'CA', 'deere2025', 'The Canadian listing distinguishes open-station and cab shipping weights. Check the quoted version and weigh the full transport combination with fuel, attachments and ballast before selecting a trailer. Deere publishes separate service figures through HH100000 and from HH100001 onward. The engine oil and transmission quantities differ between those guides. Match the serial number before using the service tables.', [
    { label: 'Canadian open station', gross: 23.9, engineBasis: 'SAE J1995 gross at 3,200 rpm', pto: 18.2, transmission: 'Two-range hydrostatic', flow: [13.4, 'L/min'], lift: 415, liftUnit: 'kg', liftBasis: '24 in. behind link arms', wheelbase: [1600, 'mm'], mass: [849, 'kg shipping'] },
  ]),
  makeModel('KIOTI', 'CS2520H', 'CA', 'kioti2520', 'The Canadian CS2520H specification lists independent rear and mid PTOs. A mid-mount implement needs the matching attachment mechanism, shaft configuration and speed even if the tractor has an available mid PTO.', [
    { label: 'Canadian hydrostatic', gross: 24.5, pto: 18.5, rear: 540, mid: 2200, transmission: 'Hydrostatic', lift: 700, width: [1168, 'mm'], wheelbase: [1400, 'mm'], mass: [705, 'kg'] },
  ]),
  makeModel('KIOTI', 'CK2620', 'CA', 'kioti2620', 'The CK2620 in this record has the manual transmission and live PTO. The CK2620H is a distinct hydrostatic version. The optional mid PTO should be checked on the specific tractor before buying an attachment that needs it.', [
    { label: 'Canadian gear drive', gross: 24.5, pto: 19.5, rear: 540, transmission: 'Manual', lift: 1631, width: [1385, 'mm'], wheelbase: [1670, 'mm'], mass: [1195, 'kg'] },
  ]),
  makeModel('Solis', '26M', 'GB', 'solis', 'The UK distributor lists the 26M with a side-shift gear transmission and two rear PTO speeds. Confirm the selected shaft speed, implement label and size before using a mounted implement.', [
    { label: 'UK 4WD side shift', gross: 26, engineBasis: 'At 2,500 rpm', displacement: [1319, 'cc'], cylinders: 3, transmission: '6 forward / 2 reverse', rear: 540, lift: 750, liftUnit: 'kg' },
  ]),
  makeModel('Solis', '26 HST', 'GB', 'solis', 'The UK ROPS configuration uses a two-range hydrostatic transmission and has separate rear and mid PTO ratings. The 26M gear tractor has its own hitch and PTO figures despite sharing the nominal engine power.', [
    { label: 'UK 4WD ROPS HST', model: 'Mitsubishi S3L2', gross: 26, engineBasis: 'At 2,500 rpm', displacement: [1319, 'cc'], cylinders: 3, transmission: 'Two-range hydrostatic', rear: 540, mid: 2100, lift: 600, liftUnit: 'kg' },
  ]),
  makeModel('Massey Ferguson', '135', 'US', 'mf135', 'Nebraska Test 895 documents the diesel Multi-Power tractor tested in 1965. Other 135s used different engines and gearboxes, so confirm the plate and transmission before buying parts. The reported PTO result is measured test output on this configuration. For a tractor advertised with a different gearbox or engine, keep this test as a historical reference and confirm the actual configuration from the machine and its documentation. When comparing a period test with a current specification sheet, read the test basis before comparing the numbers.', [
    { label: '1965 Nebraska Test 895 diesel', cylinders: 3, displacement: [152.7, 'cu in'], transmission: '12-speed Multi-Power' },
  ]),
];

const mf135 = expansionModels.at(-1)!.variants[0];
mf135.pto = { ratedPower: { value: { amount: 34.86, unit: 'PTO hp' }, sourceId: 'mf135', locator: 'Test 895, standard PTO speed column', basis: 'Measured at 540 PTO rpm and 1,705 engine rpm' } };

mf135.dimensions = { mass: { value: { amount: 5715, unit: 'lb' }, sourceId: 'mf135', locator: 'Test 895, chassis weight', basis: 'As tested' } };
mf135.tyres = [{ value: { front: '6.00-16', rear: '14.9-24' }, sourceId: 'mf135', locator: 'Test 895, chassis tyres', basis: 'Four-ply tyres fitted to the test tractor' }];

const lxDimensions: Record<string, [number, number, number, number, number, number]> = {
  LX2620HSD: [101.8, 53.7, 88.4, 65.6, 14.6, 1775],
  LX2620HSDC: [103.9, 53.7, 84.6, 65.6, 14.6, 2249],
  LX2620SUHSD: [101.8, 53.7, 88.4, 65.6, 14.6, 1775],
  LX3520DTN: [98.2, 39.4, 84, 61, 12.8, 2154],
  LX3520HSD: [101.6, 53.7, 88.4, 66.7, 8.9, 2191],
  LX3520HSDC: [101.6, 53.7, 85.6, 66.7, 8.9, 2624],
  LX3520SUHSDC: [101.6, 53.7, 85.6, 66.7, 12.8, 2590],
  LX4020HSD: [101.6, 53.7, 88.2, 66.7, 8.9, 2191],
  LX4020HSDC: [101.6, 53.7, 85.6, 66.7, 8.9, 2624],
};
for (const model of expansionModels) {
  for (const variant of model.variants) {
    const dimensions = lxDimensions[variant.name];
    if (!dimensions) continue;
    const [length, width, height, wheelbase, clearance, mass] = dimensions;
    const dimension = (amount: number, unit: string, label: string, condition?: string) => ({
      value: { amount, unit }, sourceId: 'lxDimensions', locator: variant.name + ' · ' + label,
      basis: condition ? 'R1 tyres, ' + condition : 'R1 tyres',
    });
    variant.dimensions = {
      length: dimension(length, 'in', 'Overall length', 'without three-point hitch'),
      width: dimension(width, 'in', 'Overall width', 'minimum tread'),
      height: dimension(height, 'in', 'Overall height'),
      wheelbase: dimension(wheelbase, 'in', 'Wheelbase'),
      clearance: dimension(clearance, 'in', 'Ground clearance'),
      mass: dimension(mass, 'lb', 'Published weight'),
    };
  }
}

expansionModels.find(({ slug }) => slug === 'john-deere-2025r')!.variants.push({
  id: 'ca-hh100000-service', name: 'Early tractor service guide · through HH100000', market: 'CA',
  capacities: ([
    ['Fuel tank', 23],
    ['Coolant', 3.2],
    ['Engine oil with filter', 3.2],
    ['Transmission and hydraulic system', 13.1],
    ['Front axle', 3.4],
  ] as const).map(([system, amount]) => ({
    value: { system, capacity: { amount, unit: 'L' } },
    sourceId: 'deere2025Early', locator: '2025R capacities, PDF p. 2',
    basis: 'Approximate, guide applies through HH100000',
  })),
  filters: [{ value: { system: 'Engine oil', partNumber: 'M806418', serialApplicability: 'Through HH100000 in this guide' }, sourceId: 'deere2025Early', locator: 'Engine oil filter, PDF p. 1' }],
});

expansionModels.find(({ slug }) => slug === 'john-deere-2025r')!.variants.push({
  id: 'ca-hh100001-service', name: 'Worldwide service guide · HH100001 onward', market: 'CA',
  capacities: ([
    ['Engine oil with filter', 2.7],
    ['Transmission and hydraulic system', 14.4],
    ['Front axle', 2.8],
  ] as const).map(([system, amount]) => ({
    value: { system, capacity: { amount, unit: 'L' } },
    sourceId: 'deere2025Late', locator: 'LV588952, October 2023, PDF p. 1',
    basis: 'HH100001 onward',
  })),
  filters: ([
    ['Engine oil', 'M806418'],
    ['Hydraulic', 'LVA16054'],
    ['Inline fuel', 'AM116304'],
    ['Fuel element', 'MIU804763'],
  ] as const).map(([system, partNumber]) => ({
    value: { system, partNumber, serialApplicability: 'HH100001 onward in this guide' },
    sourceId: 'deere2025Late', locator: 'LV588952, October 2023, PDF p. 1',
  })),
  service: [
    { value: { task: 'Engine oil and filter change', hours: 200, months: 12 }, sourceId: 'deere2025Late', locator: 'Engine oil and oil filter, PDF p. 1' },
    { value: { task: 'Hydraulic filter change', hours: 200, months: 12 }, sourceId: 'deere2025Late', locator: 'Hydraulic oil filter, PDF p. 1' },
  ],
});

expansionModels.find(({ slug }) => slug === 'tym-t25')!.variants.push({
  id: 'us-t25nh-manual', name: 'T25NH operator manual edition', market: 'US',
  capacities: ([
    ['Fuel tank', 25],
    ['Coolant', 3.7],
    ['Engine oil', 4.5],
    ['Transmission oil', 20],
    ['Front axle oil', 4.5],
  ] as const).map(([system, amount]) => ({
    value: { system, capacity: { amount, unit: 'L' } },
    sourceId: 't25Manual', locator: 'Appendix H-3, oil specification and capacity',
    basis: 'T25NH manual, confirm edition for your tractor',
  })),
  manuals: [{
    value: { title: 'TYM T25NH North American operator manual', url: urls.t25Manual[2] },
    sourceId: 't25Manual', locator: 'Appendix H-3',
  }],
});
