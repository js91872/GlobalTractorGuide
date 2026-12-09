import type { Source, TractorModel, TractorVariant } from './schema';

export const ownershipSources = {
  caseLoader: {
    id: 'caseLoader', publisher: 'Case IH', title: 'L350A loader compatibility',
    url: 'https://www.caseih.com/en-us/unitedstates/products/loaders-attachments/l300-series-loaders/l350a', reviewedOn: '2026-12-06',
  },
  mfParts: {
    id: 'mfParts', publisher: 'AGCO Parts', title: 'GC1723E and GC1725M parts quick reference',
    url: 'https://dam.agcocorp.com/content/dam/multisite/multi-brand/parts/na/multi-country/documents/Massey_Ferguson_GC1700_Machine_Specific_Quick_Reference_Guide_GC1723E_GC1725M.pdf', reviewedOn: '2026-12-06',
  },
  mfBrochure: {
    id: 'mfBrochure', publisher: 'Massey Ferguson North America', title: 'GC1700 E and M Series brochure',
    url: 'https://www.masseyferguson.com/content/dam/public/masseyfergusonglobal/markets/en_us/assets/product-brochures/tractors/mf-gc1700/massey-ferguson-gc1700-e-and-m-series-brochure-lr-MF19B002AG.pdf#page=6',
    edition: 'MF19B002AG', reviewedOn: '2026-12-06',
  },
  nhFull: {
    id: 'nhFull', publisher: 'New Holland', title: 'U.S. compact tractor full-line brochure',
    url: 'https://assets.cnhindustrial.com/nhag/nar/en-us/assets/pdf/agricultural-tractors/compact-tractor-full-line-brochure-us-en.pdf#page=26', reviewedOn: '2026-12-06',
  },
  nhLoader: {
    id: 'nhLoader', publisher: 'New Holland', title: 'WORKMASTER compact 25/35/40 attachments',
    url: 'https://agriculture.newholland.com/en-us/nar/products/tractors-telehandlers/workmaster-compact-25-35-40-series/workmaster-35', reviewedOn: '2026-12-06',
  },
  nhManual: {
    id: 'nhManual', publisher: 'New Holland', title: 'WORKMASTER 35 and 40 operator manual',
    url: 'https://cnhi-p-001-delivery.sitecorecontenthub.cloud/api/public/content/c784024cc2f9424282d70ca1c09412ff?v=c0942d76',
    edition: '92157413, November 2023', reviewedOn: '2026-12-06',
  },
} satisfies Record<string, Source>;

export const ownershipSections: Partial<Record<string, readonly (readonly [string, string])[]>> = {
  'kubota-bx23s': [
    ['Buying a BX23S with a backhoe', 'Check the loader and backhoe tags against the manual. Kubota publishes LA340 and LA340S loader configurations and identifies the BT603 backhoe. Check whether the carrier is pin-on or quick attach before pricing a replacement bucket. Ask the seller to show which three-point hitch parts come with the tractor if you also plan to use rear-mounted tools.'],
    ['Choose the right cover', 'The linked K2992-7121-8 manual names the BX23S tractor, LA340 loader and BT603 backhoe. Check the equipment list on the cover against your machine and find the separate attachment documentation if the model tag differs.'],
  ],
  'kubota-l2502': [
    ['Compare gear and hydrostatic for your implement', 'The U.S. brochure lists 19.8 PTO hp for the gear version and 18.4 PTO hp with hydrostatic drive. An implement requiring 19 PTO hp illustrates why the transmission matters. Confirm its full requirements, including dimensions and hitch geometry, before selecting a tractor.'],
    ['Check the loader and manual together', 'Kubota lists the LA526 for the L2502. Check the loader tag and carrier before buying pallet forks or a replacement bucket. For service, the TC880-1973-9 operator manual lists L2502 and L2502-1. Verify the full machine designation before selecting the schedule.'],
  ],
  'kubota-l3302': [
    ['Choose between the L3302 and L3902', 'Both are listed for the LA526 loader. If the deciding job is rear-PTO work, compare implement demand against the documented transmission. The L3302 has 28 PTO hp with gear drive or 26.1 with hydrostatic, while the L3902 has 32.1 or 30.3 respectively.'],
    ['Check the suffix before using a maintenance table', 'Operator manual TC820-1973-7 covers the L3302, L3902 and their -1 variants. Use the model and applicable transmission column before recording capacities or service intervals.'],
  ],
  'kubota-l3902': [
    ['Separate shaft power from loader performance', 'The L3902 has more listed PTO power than the L3302 and Kubota pairs both with the LA526. When comparing used machines for bucket work, verify the carrier, bucket weight and actual loader configuration. A higher PTO figure by itself gives no loader rating.'],
    ['Service documents for a used L3902', 'Check the model plate for the -1 suffix and use the matching section of manual TC820-1973-7. Ask which implements were supplied with the unit and keep their maintenance documents with the tractor manual.'],
  ],
  'kubota-l4802': [
    ['Standard versus narrow configurations', 'Kubota lists a separate L4802 narrow configuration. Before choosing a machine for an orchard row or narrow gate, confirm the configuration and measure the fitted tyres and any carrier or bucket. The standard model figures on this page apply to the configurations listed in each table.'],
    ['Check the loader rating at the point you need', 'Kubota pairs the L4802 with the LA766. Its 1,675 lb rating at the pin at full height and 2,147 lb rating at the pin at 1.5 metres describe different positions. Ask for the comparable load point and height when evaluating different carriers or loaders.'],
  ],
  'kubota-lx4020': [
    ['Open station and cab ratings', 'The US brochure lists 32.6 PTO hp for the HSD configuration and 31.2 PTO hp for the HSDC. If the tractor will power an existing implement, check the suffix on the machine and use the corresponding PTO figure. Measure the actual overhead clearance with the fitted tyres.'],
    ['Match the LX4020 manual to the tractor', 'Kubota document 6F170-6313-2 names the LX4020 alongside the LX3520 and LX3520SU. Use the LX4020 instructions for the equipment on the machine. Keep the loader or mower documentation separately and verify attachment fitment by its own model number.'],
  ],
  'case-ih-farmall-35c': [
    ['Choosing the 35C transmission', 'The Series II brochure rates the mechanical shuttle at 29.7 PTO hp and the hydrostatic at 28 PTO hp. For a rear cutter, match its minimum PTO requirement to the transmission actually offered. For a mid-mounted attachment, confirm the optional 2,000 rpm PTO and the attachment mounting hardware are present.'],
    ['Loader and storage checks', 'Case IH lists the L350A on both the 35C and 40C. On the non-cab 35C from this brochure, measure the gate and overhead opening with the actual tyres, ROPS, and attached bucket. Ask for separate ratings at the lift height and forward load point you need.'],
  ],
  'case-ih-farmall-40c': [
    ['Cab model and PTO choice', 'This reference covers the 40C cab configuration in the Series II brochure. It lists 34 PTO hp with the shuttle and 32 PTO hp with hydrostatic drive. Check the station and transmission on the machine before using the cab weight or fuel tank figure for a purchase decision.'],
    ['What carries over from the 35C', 'Both tractors are listed for the L350A loader and the brochure gives them the same three-point lift rating at 24 inches behind the link ends. The 40C’s higher PTO rating is a reason to compare it for driven implements. It does not change the published hitch rating.'],
  ],
  'massey-ferguson-gc1723e': [
    ['Loader and mower selection', 'Confirm the loader and carrier identification before including a bucket or fork set in the purchase. The earlier North American brochure describes DL95 pin-on and FL1805 quick-attach arrangements. A mid-mounted mower also needs the correct deck, mounting hardware and driveline for the tractor.'],
    ['First service shopping list', 'AGCO’s GC1723E and GC1725M quick reference lists engine oil filter 3710280M3 and separate hydraulic filter positions. Identify the filter position and ask the dealer to confirm current fitment and supersessions against the full serial number.'],
  ],
  'massey-ferguson-gc1725m': [
    ['Distinguish the M and MB packages', 'The earlier brochure gives the GC1725MB a separate tractor-loader-backhoe package entry. On a used GC1725M, check the full model badge, the actual backhoe and subframe, and whether the three-point hardware comes with the sale.'],
    ['Compare the brochure edition and filter position', 'The earlier North American brochure and the U.S. product listing give different PTO figures. Use the rating that matches your tractor and compare it with the implement manual. AGCO lists several hydraulic filters by function, so write down which position is being serviced.'],
  ],
  'new-holland-workmaster-35': [
    ['Where the 35 differs from the 40', 'The U.S. brochure lists the same wheelbase and hitch rating for both. The 35 provides 29.7 PTO hp in gear drive or 28 PTO hp with hydrostatic drive. If a specific rear implement drives the purchase, compare its minimum PTO requirement with those figures.'],
    ['Use the PIN before buying service supplies', 'New Holland manual 92157413 for the 35 starts at LSM0W35RTP0014395. The capacities and intervals below apply to that publication. Check the full PIN and match the operator manual before applying those values to an earlier machine.'],
  ],
  'new-holland-workmaster-40': [
    ['Choose between shuttle and hydrostatic', 'The WORKMASTER 40 uses a 12 × 12 shuttle or a three-range hydrostatic transmission in the documented brochure. The corresponding ratings are 34 and 32 PTO hp. For an existing mid-mounted implement, inspect the PTO and mounting hardware fitted to the tractor.'],
    ['Loader and service planning', 'New Holland pairs the 35/40 with the 140TL loader. Check the mount and carrier on the quoted machine. Manual 92157413 applies to the 40 from LSM0W40RCP0014022 and gives the capacity basis and service schedule used below.'],
  ],
};

const mfFilters = [
  ['Engine oil', '3710280M3'], ['Engine air', '6259119M91'], ['Fuel element', '3608255M1'],
  ['Hydraulic suction', '7069558M92'], ['Hydraulic line', '3757286M1'], ['Hydraulic filter position', '6258877M91'],
];

export function addOwnershipRecords(model: TractorModel): TractorModel {
  if (model.slug === 'massey-ferguson-gc1723e' || model.slug === 'massey-ferguson-gc1725m') {
    return { ...model, variants: model.variants.map((variant) => ({
      ...variant,
      filters: mfFilters.map(([system, partNumber]) => ({
        value: { system, partNumber, serialApplicability: 'Confirm filter position and serial with AGCO' },
        sourceId: 'mfParts', locator: 'Filters table',
      })),
      implements: [{
        value: { name: 'FL1805 loader / CB65 backhoe', requirements: 'Listed in the AGCO parts guide. Confirm the attachment, carrier, and subframe for the exact tractor package.' },
        sourceId: 'mfParts', locator: 'Loader and backhoe table',
      }],
    })) };
  }
  if (model.slug !== 'new-holland-workmaster-35' && model.slug !== 'new-holland-workmaster-40') return model;

  const pin = model.name.endsWith('35') ? 'LSM0W35RTP0014395' : 'LSM0W40RCP0014022';
  const manual = ownershipSources.nhManual;
  const service: TractorVariant = {
    id: 'us-92157413', name: 'Operator manual 92157413 · ' + pin + ' onward', market: 'US',
    manuals: [{ value: { title: manual.title + ' 92157413', url: manual.url, serialApplicability: pin + ' and after' }, sourceId: manual.id, locator: 'Title page' }],
    capacities: ([
      ['Engine oil with filter', 5.5], ['Engine coolant', 7], ['Transmission and hydraulic system', 32],
      ['Front axle', 6.5], ['Fuel tank', 28],
    ] as const).map(([system, amount]) => ({
      value: { system, capacity: { amount, unit: 'L' } }, sourceId: manual.id, locator: 'Printed pp. 7-10 and 7-16',
      basis: 'Manual 92157413, ' + pin + ' and after',
    })),
    service: [
      { value: { task: 'Engine oil and filter change', hours: 50, firstService: true }, sourceId: manual.id, locator: 'Printed pp. 7-11, 7-15' },
      { value: { task: 'Engine oil and filter change', hours: 300 }, sourceId: manual.id, locator: 'Printed pp. 7-11, 7-34' },
      { value: { task: 'Hydrostatic transmission filter replacement (HST only)', hours: 300 }, sourceId: manual.id, locator: 'Printed pp. 7-11, 7-36' },
      { value: { task: 'Front axle and differential fluid change', hours: 600 }, sourceId: manual.id, locator: 'Printed pp. 7-11, 7-42' },
      { value: { task: 'Transmission fluid change', hours: 600 }, sourceId: manual.id, locator: 'Printed pp. 7-11, 7-44' },
    ],
  };
  const fact = (amount: number, unit: string, locator: string) => ({ value: { amount, unit }, sourceId: 'nhFull', locator: 'Printed p. 26, ' + locator });
  return { ...model, variants: [...model.variants.map((variant) => ({
    ...variant,
    dimensions: {
      width: { ...fact(66.5, 'in', 'width'), basis: 'Published brochure configuration' },
      wheelbase: fact(67.5, 'in', 'wheelbase'),
    },
    hydraulics: {
      implementFlow: fact(8.2, 'US gal/min', 'implement hydraulic flow'),
      lift: { ...fact(1433, 'lb', 'three-point lift capacity'), basis: '24 in. behind ball ends' },
    },
    implements: [{
      value: { name: '140TL loader', requirements: 'New Holland pairs it with the 35/40. Confirm mount, carrier and load point before comparing lift ratings.' },
      sourceId: 'nhLoader', locator: 'Loader section',
    }],
  })), service] };
}
