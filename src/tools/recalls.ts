export const deereRecallPage = 'https://www.deere.com/en-us/parts-owner-support/recall-information';
export const notices: {
  id: string;
  title: string;
  date: string;
  displayDate: string;
  models: string[];
  hazard: string;
  url: string;
  ranges?: Record<string, readonly [number, number]>;
}[] = [
  {
    id: '24-377',
    title: 'Compact utility tractor brake linkage recall',
    date: '2024-09-26',
    displayDate: 'September 26, 2024',
    models: ['1023E', '1025R', '2025R'],
    hazard: 'The brake linkage can fail and cause loss of braking. Deere determines inclusion for individual machines by serial number.',
    url: 'https://www.cpsc.gov/Recalls/2024/John-Deere-Recalls-Compact-Utility-Tractors-Due-to-Crash-Hazard',
  },
  {
    id: '20-706',
    title: 'Compact utility tractor front cab support recall',
    date: '2019-10-31',
    displayDate: 'October 31, 2019',
    models: ['4044R', '4052R', '4066R'],
    hazard: 'Front cab support bolts can fail during a rollover. CPSC specifies a 17-character serial number starting with 1LV and ending in a six-digit number within the model’s published range.',
    url: 'https://www.cpsc.gov/Recalls/2020/John-Deere-Recalls-Compact-Utility-Tractors-Due-to-Injury-Hazard-Recall-Alert',
    ranges: { '4044R': [400284, 401619], '4052R': [400381, 403424], '4066R': [401588, 407220] },
  },
];

export const recallModels = [...new Set(notices.flatMap(({ models }) => models))];

export function recallsForModel(model: string) {
  return notices.filter(({ models }) => models.includes(model));
}

export function recallRangeMatch(range: readonly [number, number], input: string) {
  const pin = input.trim().toUpperCase();
  if (!/^1LV[A-Z0-9]{8}[0-9]{6}$/.test(pin)) return 'invalid';
  const suffix = Number(pin.slice(-6));
  return suffix >= range[0] && suffix <= range[1] ? 'within' : 'outside';
}
