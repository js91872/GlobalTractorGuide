import type { Source, TractorVariant } from './schema';

export const deereCompactSources = {
  deereCompactEarly: {
    id: 'deereCompactEarly', publisher: 'John Deere', title: '1E and 1R filter and capacity guide — early serial ranges',
    url: 'https://jdparts.deere.com/partsmkt/unsecured/document/english/checklst/1E_and_1R_Series_Compact_Utility_Tractors_1023E_HJ100000_1025R_HJ100000_1026R_HJ200000.pdf',
    edition: 'February 2021', reviewedOn: '2026-12-04',
  },
  deereCompactLate: {
    id: 'deereCompactLate', publisher: 'John Deere', title: '1E and 1R filter and capacity guide — later serial ranges',
    url: 'https://jdparts.deere.com/partsmkt/unsecured/document/english/checklst/1E_and_1R_Series_Compact_Utility_Tractors_1023E_HJ100001_1025R_HJ100001_1026R_HJ200001.pdf',
    edition: 'February 2021', reviewedOn: '2026-12-04',
  },
} satisfies Record<string, Source>;

export const deereCompactRanges = {
  '1023E': { split: 100000, airSplit: 117913 },
  '1026R': { split: 200000, airSplit: 202258 },
} as const;

export function deereCompactService(model: keyof typeof deereCompactRanges): TractorVariant[] {
  const { split, airSplit } = deereCompactRanges[model];
  return [false, true].map((late): TractorVariant => {
    const sourceId = late ? 'deereCompactLate' : 'deereCompactEarly';
    const boundary = 'HJ' + (late ? split + 1 : split);
    const serial = late ? boundary + ' onward' : 'Through ' + boundary;
    const airEarly = late ? 'Guide range through JJ' + airSplit : serial;
    const commonFilters = [
      ['Engine oil', 'M806418', serial],
      ['Hydraulic', 'LVA16054', serial],
      ['Inline fuel', 'AM116304', serial],
      ['Fuel element', 'MIU804763', serial],
      ['Primary air', 'M113621', airEarly],
      ['Secondary air', 'M123378', airEarly],
    ];
    if (late) commonFilters.push(
      ['Primary air', 'LVU34503', 'JJ' + (airSplit + 1) + ' onward in this guide'],
      ['Secondary air', 'LVU34504', 'JJ' + (airSplit + 1) + ' onward in this guide'],
    );

    return {
      id: boundary.toLowerCase() + '-service', name: 'Service guide · ' + serial, market: 'US',
      capacities: ([
        ['Fuel tank', 21.2, undefined],
        ['Coolant', 3.7, 'Cool-Gard II'],
        ['Engine oil with filter', 2.7, 'Plus-50'],
        ['Transmission and hydraulic system', 12.3, 'Hy-Gard'],
        ['Front axle', 2.8, 'Hy-Gard'],
      ] as const).map(([system, amount, specification]) => ({
        value: { system, capacity: { amount, unit: 'L' }, specification },
        sourceId, locator: 'PDF p. 2, capacities', basis: 'Approximate',
      })),
      filters: commonFilters.map(([system, partNumber, serialApplicability]) => ({
        value: { system, partNumber, serialApplicability }, sourceId, locator: 'PDF p. 1, filter overview',
      })),
      service: [
        { value: { task: 'Engine oil filter replacement', hours: 200, months: 12 }, sourceId, locator: 'PDF p. 1, oil filter' },
        { value: { task: 'Hydraulic filter replacement', hours: 50, firstService: true }, sourceId, locator: 'PDF p. 1, hydraulic filter' },
        { value: { task: 'Hydraulic filter replacement', hours: 200 }, sourceId, locator: 'PDF p. 1, hydraulic filter' },
        { value: { task: 'Inline and engine fuel filter replacement', hours: 400, months: 12 }, sourceId, locator: 'PDF p. 1, fuel filters' },
      ],
    };
  });
}
