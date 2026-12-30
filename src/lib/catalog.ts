import {
  bestLists as bestListData,
  categories as categoryData,
  categoryBySlug,
  comparisons as comparisonData,
  contentCounts,
  guides,
  posts,
  reviews,
  searchIndex,
  services,
  toolBySlug,
  tools as toolData,
} from "@/data";

export { bestListData as bestLists, contentCounts, guides, posts, reviews, searchIndex, services };

const categoryIcons: Record<string, "crm" | "accounting" | "project" | "marketing" | "hr" | "ai"> = {
  crm: "crm",
  accounting: "accounting",
  "project-management": "project",
  "email-marketing": "marketing",
  "hr-payroll": "hr",
  "ai-tools": "ai",
};

const categoryTones: Record<string, string> = {
  crm: "violet",
  accounting: "amber",
  "project-management": "blue",
  "email-marketing": "pink",
  "hr-payroll": "mint",
  "ai-tools": "lavender",
};

export const categories = categoryData.map((category) => ({
  ...category,
  name: category.shortName,
  fullName: category.name,
  icon: categoryIcons[category.slug] ?? "ai",
  color: categoryTones[category.slug] ?? "violet",
}));

function initials(name: string) {
  return name
    .replace(/[^a-zA-Z0-9 ]/g, "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export const tools = toolData.map((tool) => {
  const category = categoryBySlug(tool.categorySlug);
  return {
    ...tool,
    slug: `${tool.slug}-review`,
    toolSlug: tool.slug,
    category: category?.shortName ?? tool.categorySlug,
    letter: initials(tool.name),
    tone: categoryTones[tool.categorySlug] ?? "violet",
    summary: tool.tagline,
    focus: tool.bestFor,
    consideration: tool.cons[0] ?? "Verify current plans and limits",
  };
});

export const comparisons = comparisonData.map((comparison) => {
  const toolA = toolBySlug(comparison.toolASlug);
  const toolB = toolBySlug(comparison.toolBSlug);
  const category = categoryBySlug(comparison.categorySlug);
  return {
    ...comparison,
    a: toolA?.name ?? comparison.toolASlug,
    b: toolB?.name ?? comparison.toolBSlug,
    letters: [initials(toolA?.name ?? "A"), initials(toolB?.name ?? "B")],
    tones: [categoryTones[comparison.categorySlug] ?? "violet", "blue"],
    category: category?.shortName ?? comparison.categorySlug,
    summary: comparison.excerpt,
  };
});

export function filterTools(query = "", category = "") {
  const q = query.trim().toLowerCase();
  return tools.filter(
    (tool) =>
      (!category || tool.category === category || tool.categorySlug === category) &&
      `${tool.name} ${tool.category} ${tool.summary} ${tool.features.join(" ")}`
        .toLowerCase()
        .includes(q),
  );
}

// Central site host. Point this at the custom domain once it is attached
// and verified; until then canonicals must use the live host.
export const siteUrl = "https://saaslyusa.vercel.app";

export function pageHead(title: string, description: string, path = "/", options?: { noindex?: boolean }) {
  const canonical = `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
  return {
    meta: [
      { title: `${title} | SaaSly USA` },
      { name: "description", content: description },
      ...(options?.noindex ? [{ name: "robots", content: "noindex, follow" }] : []),
      { property: "og:title", content: `${title} | SaaSly USA` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonical },
      { property: "og:image", content: `${siteUrl}/og.webp` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: `${title} | SaaSly USA` },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: `${siteUrl}/og.webp` },
    ],
    links: [{ rel: "canonical", href: canonical }],
  };
}

export function jsonLdScript(data: Record<string, unknown>) {
  return {
    type: "application/ld+json",
    children: JSON.stringify(data),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}
