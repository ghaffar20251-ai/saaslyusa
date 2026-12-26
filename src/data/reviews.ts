import type { Review } from "./types";
import { tools } from "./tools";

// One seed review per tool. Editorial copy is placeholder-ready and should be
// replaced with hands-on findings before each review is promoted as final.
export const reviews: Review[] = tools.map((tool) => ({
  slug: `${tool.slug}-review`,
  toolSlug: tool.slug,
  title: `${tool.name} Review: Features, Pricing and Best Fit`,
  excerpt: `${tool.tagline}. We break down who it fits, where it is strong, and what to verify before you buy.`,
  verdict: `${tool.name} is worth shortlisting for ${tool.bestFor.toLowerCase()}. Confirm current pricing, plan limits and support terms on the vendor site before committing.`,
  author: "SaaSly USA Editorial Team",
  updatedAt: tool.lastUpdated,
  readingTime: "7 min read",
}));

export const reviewBySlug = (slug: string) => reviews.find((review) => review.slug === slug);
export const reviewByTool = (toolSlug: string) => reviews.find((review) => review.toolSlug === toolSlug);
