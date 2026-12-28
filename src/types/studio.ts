export type RoutePath =
  | '/'
  | '/work'
  | '/work/amp'
  | '/work/zenith'
  | '/work/detailing'
  | '/capabilities'
  | '/studio'
  | '/contact'
  | '/privacy'
  | '/terms'
  | '/cookies';

export type ProductId = 'amp' | 'zenith' | 'vitalis' | 'detailing';

export interface ProductSpec {
  id: ProductId;
  route: RoutePath;
  name: string;
  tagline: string;
  category: string;
  stage: string;
  platform: string;
  accentHex: string;
  summary: string;
  clientProof: string;
  highlights: { label: string; value: string }[];
  architecturePillars: { title: string; detail: string }[];
}

export interface CapabilityItem {
  id: string;
  index: string;
  title: string;
  headline: string;
  description: string;
  bestFor: string;
  scopeNote: string;
  priceNote?: string;
  deliverables: string[];
  includes: string[];
  notIncluded: string[];
  timeline: string;
  startingPrice: string;
  accentHex: string;
}

export interface EngagementModel {
  id: string;
  index: string;
  title: string;
  duration: string;
  idealFor: string;
  description: string;
  outcomes: string[];
}
