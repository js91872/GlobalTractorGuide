import type { Source, TractorModel, TractorVariant } from './schema';

const manualRecords = [
  { id: 'bx23sManual', models: ['bx23s'], title: 'BX23S, LA340 and BT603 operator manual', edition: 'K2992-7121-8', path: 'bx23s-la340-bt603' },
  { id: 'l2502Manual', models: ['l2502'], title: 'L2502 and L2502-1 operator manual', edition: 'TC880-1973-9', path: 'l2502' },
  { id: 'l3302L3902Manual', models: ['l3302', 'l3902'], title: 'L3302, L3902 and -1 variants operator manual', edition: 'TC820-1973-7', path: 'l3302-l3902' },
  { id: 'l4802Manual', models: ['l4802'], title: 'L4802 operator manual', edition: 'TC830-5973-6', path: 'l4802' },
  { id: 'lx3520Lx4020Manual', models: ['lx3520', 'lx4020'], title: 'LX3520, LX3520SU and LX4020 operator manual', edition: '6F170-6313-2', path: 'lx3520-lx4020' },
];

export const kubotaManualSources: Record<string, Source> = Object.fromEntries(manualRecords.map(({ id, title, edition, path }) => [id, {
  id, title, edition, publisher: 'Kubota Corporation',
  url: `https://www.gartontractor.com/resources/manuals/kubota-${path}-operator-manual` as const,
  reviewedOn: '2026-12-09',
}]));

const serviceRecords: Partial<Record<string, {
  tables: string;
  schedule: string;
  oilHours: number;
  capacities: readonly (readonly [string, number])[];
}>> = {
  bx23sManual: {
    tables: 'Printed p. 31, specifications', schedule: 'Printed p. 117, service intervals', oilHours: 200,
    capacities: [['Engine oil with filter', 3.3], ['Transmission case', 11.3]],
  },
  l2502Manual: {
    tables: 'Printed p. 22, specifications', schedule: 'Printed p. 79, service intervals', oilHours: 200,
    capacities: [['Engine oil with filter', 5.7], ['Engine coolant', 6], ['Transmission case (2WD manual)', 28], ['Transmission case (4WD manual)', 28.5], ['Transmission case (4WD HST)', 26]],
  },
  l3302L3902Manual: {
    tables: 'Printed pp. 23–26, specifications', schedule: 'Printed pp. 93–94, service intervals', oilHours: 400,
    capacities: [['Engine oil with filter', 6.7], ['Engine coolant', 6], ['Transmission case (manual)', 28.5], ['Transmission case (HST)', 26]],
  },
  l4802Manual: {
    tables: 'Printed p. 23, specifications', schedule: 'Printed p. 102, service intervals', oilHours: 400,
    capacities: [['Engine oil with filter', 8.2], ['Engine coolant', 6.5], ['Transmission case', 40]],
  },
  lx3520Lx4020Manual: {
    tables: 'Printed pp. 29, 31, open-station and cab specifications', schedule: 'Printed p. 110, service intervals', oilHours: 200,
    capacities: [['Engine oil with filter', 4.7], ['Transmission case', 21], ['Engine coolant (open station)', 4.5], ['Engine coolant (cab)', 5.8]],
  },
};

export function addKubotaManual(model: TractorModel): TractorModel {
  if (model.manufacturerId !== 'Kubota') return model;
  const record = manualRecords.find(({ models }) => models.includes(model.slug.slice('kubota-'.length)));
  if (!record) return model;
  const source = kubotaManualSources[record.id];
  const data = serviceRecords[record.id];
  const service: TractorVariant = {
    id: 'us-operator-manual', name: 'Operator manual · ' + record.edition, market: 'US',
    capacities: data?.capacities.map(([system, amount]) => ({
      value: { system, capacity: { amount, unit: 'L' } },
      sourceId: source.id, locator: data.tables, basis: 'Check the model and configuration against manual ' + record.edition,
    })),
    service: data && [
      { value: { task: 'Engine oil change', hours: 50, firstService: true }, sourceId: source.id, locator: data.schedule },
      { value: { task: 'Engine oil change', hours: data.oilHours, months: 12 }, sourceId: source.id, locator: data.schedule },
    ],
    manuals: [{
      value: { title: source.title + ' (' + record.edition + ')', url: source.url },
      sourceId: source.id, locator: 'Document details and models printed on the manual',
    }],
  };
  return { ...model, variants: [...model.variants, service] };
}
