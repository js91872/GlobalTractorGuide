const paths = {
  search: 'M21 21l-5-5 M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0',
  tractor: 'M3 15V7h8l4 6h5l2 3v3h-3 M11 19h3 M9 7V3h3 M3 7H1 M11 18a4 4 0 1 1-8 0 4 4 0 0 1 8 0 M20 19a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
  file: 'M6 2h8l5 5v15H6z M14 2v6h5 M9 12h7 M9 16h7',
  scale: 'M12 2v19 M6 21h12 M3 6h18 M5 6l-4 8h8z M19 6l-4 8h8z',
  wrench: 'M14 6l4-4a6 6 0 0 1-7 8L5 20a2 2 0 0 1-3-3l9-7a6 6 0 0 1 3-8l-2 4z',
  book: 'M12 6v15 M12 6C8 3 4 3 2 4v15c4-1 7 0 10 2 3-2 6-3 10-2V4c-2-1-6-1-10 2',
  gear: 'M10 2h4l1 4 4-1 2 4-3 3 3 3-2 4-4-1-1 4h-4l-1-4-4 1-2-4 3-3-3-3 2-4 4 1z M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
  calculator: 'M5 2h14v20H5z M8 6h8 M8 11h2 M14 11h2 M8 15h2 M14 15h2 M8 19h2 M14 19h2',
  fuel: 'M3 22h12 M5 22V3h8v19 M5 6h8 M13 12h3v5a2 2 0 0 0 4 0V8l-3-3',
};
export type IconName = keyof typeof paths;
export function Icon({ name }: { name: IconName }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>;
}
