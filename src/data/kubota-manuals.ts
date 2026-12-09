import type { Source, TractorModel } from './schema';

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

export function addKubotaManual(model: TractorModel): TractorModel {
  if (model.manufacturerId !== 'Kubota') return model;
  const record = manualRecords.find(({ models }) => models.includes(model.slug.slice('kubota-'.length)));
  if (!record) return model;
  const source = kubotaManualSources[record.id];
  return { ...model, variants: [...model.variants, {
    id: 'us-operator-manual', name: 'Operator manual · ' + record.edition, market: 'US',
    manuals: [{
      value: { title: source.title + ' (' + record.edition + ')', url: source.url },
      sourceId: source.id, locator: 'Document details and models printed on the manual',
    }],
  }] };
}
