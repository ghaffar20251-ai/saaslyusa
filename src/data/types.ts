export interface Category {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  intro: string;
}

export interface Tool {
  slug: string;
  name: string;
  categorySlug: string;
  tagline: string;
  description: string;
  bestFor: string;
  priceFrom: string;
  pricingNote: string;
  websiteUrl: string;
  affiliateUrl: string;
  rating: number;
  pros: string[];
  cons: string[];
  features: string[];
  integrations: string[];
  deployment: string;
  support: string;
  freePlan: string;
  lastUpdated: string;
}

export interface Review {
  slug: string;
  toolSlug: string;
  title: string;
  excerpt: string;
  verdict: string;
  author: string;
  updatedAt: string;
  readingTime: string;
}

export interface Comparison {
  slug: string;
  title: string;
  toolASlug: string;
  toolBSlug: string;
  categorySlug: string;
  excerpt: string;
  verdict: string;
  winnerSlug: string;
  chooseA: string;
  chooseB: string;
  updatedAt: string;
}

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  categorySlug: string;
  author: string;
  updatedAt: string;
  readingTime: string;
  tags: string[];
}

export interface BestList {
  slug: string;
  title: string;
  excerpt: string;
  categorySlug: string;
  toolSlugs: string[];
  updatedAt: string;
}

export interface Service {
  slug: string;
  title: string;
  excerpt: string;
  description: string;
  deliverables: string[];
  process: string[];
  ctaLabel: string;
}

export interface Faq {
  question: string;
  answer: string;
}
