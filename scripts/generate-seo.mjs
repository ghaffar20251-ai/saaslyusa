import { writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
// Central site host: set VITE_SITE_URL to the custom domain once it is
// attached and verified. Until then the live host is the canonical host.
const siteUrl = (process.env.VITE_SITE_URL || "https://saaslyusa.vercel.app").replace(/\/$/, "");
const today = new Date().toISOString().slice(0, 10);

// Only real, indexable pages belong in the sitemap. Seed catalog routes
// (reviews, comparisons, best-software, blog, guides, services, tools and
// seed categories) are noindex and stay out until they are built for real.
const routes = [
  "/",
  "/category/seo-services",
  "/seo-ppc-tools",
  "/seo-copywriting-services",
  "/cheapest-seo-services",
  "/seo-services-near-me",
  "/local-seo-services-near-me",
  "/tool-discovery-for-ai-agents",
  "/ai-automation-services",
  "/affordable-local-seo-services",
  "/top-ai-agentic-tools-twitter-discussions",
  "/best-ai-video-generator-tools",
  "/plumber-seo-services",
  "/houston-seo-services",
  "/white-label-local-seo-services",
  "/white-hat-seo-services",
  "/ai-tools-for-high-fidelity-ui-to-code-conversion",
  "/national-seo-services",
  "/ai-invoice-generator",
  "/local-seo-for-home-services",
  "/small-tools-seo",
  "/what-are-free-ai-tools-for-students",
  "/bottleneck-calculator",
  "/ebay-fee-calculator",
  "/cpm-calculator",
  "/one-pager-template",
  "/affordable-seo-services",
  "/how-to-calculate-marginal-revenue",
  "/small-seo-tools",
  "/international-seo-services",
  "/affordable-seo-services-for-small-business",
  "/home-services-seo",
  "/swiss-fadp-vs-eu-gdpr-ai-services-comparison",
  "/is-deferred-revenue-a-liability",
  "/automotive-seo-services",
  "/seo-consultant-services",
  "/is-unearned-revenue-a-liability",
  "/healthcare-software-development-services",
  "/services-seo",
  "/ai-chatbot-development-services",
  "/ai-integration-services",
  "/medical-seo-services",
  "/amazon-seo-services",
  "/website-design-and-seo-services",
  "/freelance-seo-services",
  "/monthly-seo-services",
  "/ai-tools-for-hr",
  "/is-deferred-revenue-a-current-liability",
  "/youtube-seo-services",
  "/affordable-seo-services-for-small-businesses",
  "/seo-services-consultant",
  "/seo-services-small-business",
  "/denver-seo-services",
  "/guaranteed-seo-services",
  "/seo-services-houston",
  "/best-ai-photo-restoration-tools",
  "/ai-video-creation-tools",
  "/seo-for-home-services",
  "/marketing-and-seo-services",
  "/marginal-revenue-formula",
  "/about",
  "/how-we-review",
  "/contact",
  "/legal/privacy",
  "/legal/terms",
  "/legal/affiliate-disclosure",
  "/legal/advertising-disclosure",
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes
  .map((route) => `  <url><loc>${siteUrl}${route}</loc><lastmod>${today}</lastmod></url>`)
  .join("\n")}\n</urlset>\n`;

const robots = `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`;

writeFileSync(path.join(root, "public/sitemap.xml"), sitemap);
writeFileSync(path.join(root, "public/robots.txt"), robots);
console.log(`Generated sitemap.xml (${routes.length} URLs) and robots.txt`);
