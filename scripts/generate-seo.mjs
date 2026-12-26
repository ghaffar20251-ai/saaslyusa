import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const siteUrl = (process.env.VITE_SITE_URL || "https://saaslyusa.com").replace(/\/$/, "");
const today = new Date().toISOString().slice(0, 10);

const readData = (file) => readFileSync(path.join(root, "src/data", file), "utf8");
const slugs = (source) => [...source.matchAll(/\bslug:\s*"([^"]+)"/g)].map((match) => match[1]);
const unique = (items) => [...new Set(items)];

const categorySlugs = slugs(readData("categories.ts"));
const toolSlugs = slugs(readData("tools.ts"));
const comparisonSlugs = slugs(readData("comparisons.ts"));
const guidesSource = readData("guides.ts");
const [guidesPart, bestPart = ""] = guidesSource.split("export const bestLists");
const guideSlugs = slugs(guidesPart);
const bestSlugs = slugs(bestPart);
const postSlugs = slugs(readData("posts.ts"));
const serviceSlugs = slugs(readData("services.ts"));

const routes = unique([
  "/",
  "/reviews",
  "/comparisons",
  "/best-software",
  "/guides",
  "/tools",
  "/services",
  "/blog",
  "/write-for-us",
  "/about",
  "/how-we-review",
  "/contact",
  "/legal/privacy",
  "/legal/terms",
  "/legal/affiliate-disclosure",
  "/legal/advertising-disclosure",
  ...categorySlugs.map((slug) => `/category/${slug}`),
  ...toolSlugs.map((slug) => `/tools/${slug}`),
  ...toolSlugs.map((slug) => `/reviews/${slug}-review`),
  ...comparisonSlugs.map((slug) => `/comparisons/${slug}`),
  ...bestSlugs.map((slug) => `/best-software/${slug}`),
  ...guideSlugs.map((slug) => `/guides/${slug}`),
  ...postSlugs.map((slug) => `/blog/${slug}`),
  ...serviceSlugs.map((slug) => `/services/${slug}`),
]);

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes
  .map((route) => `  <url><loc>${siteUrl}${route}</loc><lastmod>${today}</lastmod></url>`)
  .join("\n")}\n</urlset>\n`;

const robots = `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`;

writeFileSync(path.join(root, "public/sitemap.xml"), sitemap);
writeFileSync(path.join(root, "public/robots.txt"), robots);
console.log(`Generated sitemap.xml (${routes.length} URLs) and robots.txt`);
