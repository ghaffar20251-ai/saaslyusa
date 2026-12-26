import { categories } from "./categories";
import { comparisons } from "./comparisons";
import { bestLists, guides } from "./guides";
import { posts } from "./posts";
import { reviews } from "./reviews";
import { services } from "./services";
import { tools } from "./tools";

export * from "./categories";
export * from "./comparisons";
export * from "./guides";
export * from "./posts";
export * from "./reviews";
export * from "./services";
export * from "./tools";
export * from "./types";

export interface SearchEntry {
  title: string;
  description: string;
  href: string;
  type: string;
  categorySlug?: string;
  keywords: string;
}

export const searchIndex: SearchEntry[] = [
  ...tools.map((tool) => ({ title: tool.name, description: tool.tagline, href: `/tools/${tool.slug}`, type: "Tool", categorySlug: tool.categorySlug, keywords: `${tool.name} ${tool.features.join(" ")} ${tool.bestFor}` })),
  ...reviews.map((review) => ({ title: review.title, description: review.excerpt, href: `/reviews/${review.slug}`, type: "Review", categorySlug: tools.find((tool) => tool.slug === review.toolSlug)?.categorySlug, keywords: review.title })),
  ...comparisons.map((comparison) => ({ title: comparison.title, description: comparison.excerpt, href: `/comparisons/${comparison.slug}`, type: "Comparison", categorySlug: comparison.categorySlug, keywords: comparison.title })),
  ...bestLists.map((list) => ({ title: list.title, description: list.excerpt, href: `/best-software/${list.slug}`, type: "Best software", categorySlug: list.categorySlug, keywords: list.title })),
  ...guides.map((guide) => ({ title: guide.title, description: guide.excerpt, href: `/guides/${guide.slug}`, type: "Guide", categorySlug: guide.categorySlug, keywords: `${guide.title} ${guide.tags.join(" ")}` })),
  ...posts.map((post) => ({ title: post.title, description: post.excerpt, href: `/blog/${post.slug}`, type: "Article", categorySlug: post.categorySlug, keywords: `${post.title} ${post.tags.join(" ")}` })),
  ...categories.map((category) => ({ title: category.name, description: category.description, href: `/category/${category.slug}`, type: "Category", categorySlug: category.slug, keywords: category.name })),
  ...services.map((service) => ({ title: service.title, description: service.excerpt, href: `/services/${service.slug}`, type: "Service", keywords: service.title })),
];

export const contentCounts = {
  tools: tools.length,
  comparisons: comparisons.length,
  categories: categories.length,
  articles: guides.length + posts.length,
  reviews: reviews.length,
  bestLists: bestLists.length,
  totalPages:
    tools.length + reviews.length + comparisons.length + bestLists.length + guides.length + posts.length + categories.length + services.length,
};
