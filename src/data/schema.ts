export const markets = ['US', 'CA', 'GB', 'DE', 'FR', 'IT', 'ES', 'PL', 'BR', 'MX', 'AR'] as const;
export type Market = (typeof markets)[number];

export interface Source {
  id: string;
  publisher: string;
  title: string;
  url: `https://${string}`;
  edition?: string;
  reviewedOn: `${number}-${number}-${number}`;
}

export interface Evidence<T> {
  value: T;
  sourceId: string;
  locator: string;
  basis?: string;
}

export interface Manufacturer {
  id: string;
  name: string;
  website: `https://${string}`;
}

export interface Quantity {
  amount: number;
  unit: string;
}

export interface TractorModel {
  overview?: string;
  slug: string;
  manufacturerId: string;
  name: string;
  production?: Evidence<{ from: number; until?: number }>;
  variants: TractorVariant[];
}

export interface TractorVariant {
  id: string;
  name: string;
  market: Market;
  modelYears?: { from: number; until?: number };
  emissions?: Evidence<string>;
  engine?: {
    designation?: Evidence<string>;
    displacement?: Evidence<Quantity>;
    cylinders?: Evidence<number>;
    ratedPower?: Evidence<Quantity>;
  };
  drive?: Evidence<string>;
  hitch?: Evidence<string>;
  transmission?: Evidence<string>;
  pto?: {
    rearSpeed?: Evidence<Quantity>;
    midSpeed?: Evidence<Quantity>;
    ratedPower?: Evidence<Quantity>;
  };
  hydraulics?: {
    implementFlow?: Evidence<Quantity>;
    totalFlow?: Evidence<Quantity>;
    lift?: Evidence<Quantity>;
  };
  dimensions?: {
    length?: Evidence<Quantity>;
    width?: Evidence<Quantity>;
    height?: Evidence<Quantity>;
    wheelbase?: Evidence<Quantity>;
    clearance?: Evidence<Quantity>;
    mass?: Evidence<Quantity>;
  };
  tyres?: Evidence<{ front: string; rear: string }>[];
  capacities?: Evidence<{ system: string; capacity: Quantity; specification?: string }>[];
  service?: Evidence<{ task: string; hours?: number; months?: number; firstService?: boolean }>[];
  filters?: Evidence<{ system: string; partNumber: string; serialApplicability?: string }>[];
  serialNumbers?: Evidence<{ from: string; until?: string; year?: number }>[];
  manuals?: Evidence<{ title: string; url: `https://${string}`; serialApplicability?: string }>[];
  implements?: Evidence<{ name: string; requirements: string }>[];
}
