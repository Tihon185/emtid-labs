export type RoutePath =
  | '/'
  | '/work'
  | '/work/amp'
  | '/work/zenith'
  | '/work/vitalis'
  | '/capabilities'
  | '/studio'
  | '/contact'
  | '/privacy'
  | '/terms'
  | '/cookies';

export type ProductId = 'amp' | 'zenith' | 'vitalis';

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
  projectNote: string;
  highlights: { label: string; value: string }[];
  architecturePillars: { title: string; detail: string }[];
}

export interface CapabilityItem {
  id: string;
  index: string;
  title: string;
  headline: string;
  description: string;
  deliverables: string[];
  scopeNote: string;
  accentHex: string;
}

export interface EngagementModel {
  id: string;
  index: string;
  title: string;
  modelLabel: string;
  idealFor: string;
  description: string;
  outcomes: string[];
}
