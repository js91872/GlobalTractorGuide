export const serialServiceModels = {
  '1023E': { prefix: 'HJ', split: 100000, early: 'john-deere-1023e/hj100000-service', late: 'john-deere-1023e/hj100001-service' },
  '1026R': { prefix: 'HJ', split: 200000, early: 'john-deere-1026r/hj200000-service', late: 'john-deere-1026r/hj200001-service' },
  '1025R': { prefix: 'HJ', split: 100000, early: 'john-deere-1025r/hj100000-service', late: 'john-deere-1025r/hj100001-service' },
  '2025R': { prefix: 'HH', split: 100000, early: 'john-deere-2025r/ca-hh100000-service', late: 'john-deere-2025r/ca-hh100001-service' },
} as const;

export function serviceVariantForPin(model: keyof typeof serialServiceModels, input: string) {
  const pin = input.trim().toUpperCase();
  const record = serialServiceModels[model];
  const suffix = /^[A-Z]{2}[0-9]{6}$/.test(pin)
    ? pin
    : new RegExp('^1LV' + model + '[A-Z0-9][A-Z]{2}[0-9]{6}$').test(pin) ? pin.slice(-8) : null;
  if (!suffix || !suffix.startsWith(record.prefix) || suffix.endsWith('000000')) return null;
  return Number(suffix.slice(2)) <= record.split ? record.early : record.late;
}
