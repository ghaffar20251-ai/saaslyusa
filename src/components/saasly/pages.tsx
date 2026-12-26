import { Link } from "@tanstack/react-router";
import { useState, type FormEvent, type ReactNode } from "react";
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  Check,
  CircleAlert,
  ExternalLink,
  FileCheck2,
  Layers3,
  Megaphone,
  SearchCheck,
  ShieldCheck,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import { categoryBySlug, toolBySlug } from "@/data";
import {
  bestLists,
  categories,
  comparisons,
  filterTools,
  guides,
  posts,
  services,
  tools,
} from "@/lib/catalog";
import {
  CategoryCards,
  ComparisonCards,
  PageIntro,
  PreviewNote,
  ReviewCards,
  SearchBar,
  ToolLogo,
} from "./site";

type Tool = (typeof tools)[number];
type Comparison = (typeof comparisons)[number];
type Article = (typeof guides)[number];

function Disclosure() {
  return (
    <div className="disclosure glass">
      <ShieldCheck size={18} />
      <p>
        <strong>Affiliate disclosure:</strong> some outbound buttons are affiliate links. If you buy
        through them, SaaSly USA may earn a commission at no extra cost to you. Commercial
        relationships do not buy rankings or conclusions.
      </p>
    </div>
  );
}

function AdSlot({ position }: { position: string }) {
  void position;
  return null;
}

function AffiliateButton({ tool, label }: { tool: Tool; label?: string }) {
  return (
    <span className="affiliate-wrap">
      <a
        className="button primary"
        href={tool.websiteUrl}
        rel="sponsored nofollow noopener"
        target="_blank"
      >
        {label ?? `Visit ${tool.name}`} <ExternalLink size={15} />
      </a>
      <small>Affiliate link</small>
    </span>
  );
}

function FaqList({ items }: { items: { question: string; answer: string }[] }) {
  return (
    <div className="faq-list">
      {items.map((item) => (
        <details className="glass faq-item" key={item.question}>
          <summary>{item.question}</summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </div>
  );
}

function AuthorBox({ updatedAt }: { updatedAt: string }) {
  return (
    <div className="glass author-box">
      <span className="author-avatar"><Layers3 size={22} /></span>
      <div>
        <strong>SaaSly USA Editorial Team</strong>
        <p>US-focused software research, buying guides and comparison frameworks.</p>
        <small>Last updated {updatedAt}</small>
      </div>
    </div>
  );
}

function SectionTitle({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return (
    <div className="section-heading">
      <div>
        <span className="section-eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        {description ? <p>{description}</p> : null}
      </div>
    </div>
  );
}

function ArticleCards({ items, kind }: { items: Article[]; kind: "guides" | "blog" }) {
  return (
    <div className="three-grid">
      {items.map((article) => (
        <Link
          key={article.slug}
          to={kind === "guides" ? "/guides/$slug" : "/blog/$slug"}
          params={{ slug: article.slug }}
          className="glass review-card article-card"
        >
          <div className="review-top">
            <span className="category-icon tone-lavender"><BookOpen size={24} /></span>
            <span className="tag">{categoryBySlug(article.categorySlug)?.shortName ?? "Guide"}</span>
          </div>
          <h3>{article.title}</h3>
          <p>{article.excerpt}</p>
          <div className="review-meta"><span>{article.readingTime}</span><span>{article.updatedAt}</span></div>
          <span className="text-link">Read article <ArrowRight size={15} /></span>
        </Link>
      ))}
    </div>
  );
}

export function ReviewDirectory({ query, category }: { query: string; category: string }) {
  const items = filterTools(query, category);
  return (
    <main>
      <PageIntro
        eyebrow="SOFTWARE REVIEWS"
        title="Software worth a closer look."
        description="Browse sample software profiles by category, then verify pricing and run a real workflow trial before you commit."
      />
      <div className="container page-body">
        <SearchBar initialQuery={query} initialCategory={category} />
        <div className="filter-links">
          <Link to="/reviews" search={{ q: query }} className={!category ? "selected" : ""}>All categories</Link>
          {categories.map((c) => (
            <Link key={c.slug} to="/reviews" search={{ q: query, category: c.name }} className={category === c.name ? "selected" : ""}>
              {c.name}
            </Link>
          ))}
        </div>
        <p className="result-count">{items.length} software profiles</p>
        {items.length ? <ReviewCards items={items} /> : (
          <div className="glass empty-state">
            <h2>No matching software.</h2>
            <p>Try a shorter search or clear the category filter.</p>
            <Link to="/reviews" className="button primary">Clear filters</Link>
          </div>
        )}
        <PreviewNote />
      </div>
    </main>
  );
}

export function ComparisonDirectory() {
  return (
    <main>
      <PageIntro
        eyebrow="HEAD TO HEAD"
        title="Compare before you commit."
        description="Side-by-side frameworks for fit, workflow depth, pricing shape and the trade-offs that matter to US teams."
      />
      <div className="container page-body">
        <ComparisonCards items={comparisons} />
        <AdSlot position="Comparison directory" />
        <PreviewNote />
      </div>
    </main>
  );
}

export function ReviewArticle({ tool }: { tool: Tool }) {
  const alternatives = tools.filter((item) => item.categorySlug === tool.categorySlug && item.toolSlug !== tool.toolSlug);
  const faqs = [
    { question: `Who is ${tool.name} best for?`, answer: tool.bestFor },
    { question: `Does ${tool.name} have a free plan?`, answer: tool.freePlan },
    { question: "How should pricing be verified?", answer: `${tool.pricingNote} Check the vendor page for current seats, limits, add-ons and taxes before buying.` },
  ];
  return (
    <main>
      <PageIntro eyebrow={`${tool.category.toUpperCase()} REVIEW`} title={`${tool.name} review`} description={tool.description} />
      <div className="container page-body">
        <Disclosure />
        <div className="article-layout">
          <article className="article-content">
            <div className="glass verdict-box premium-verdict">
              <div className="verdict-head">
                <ToolLogo letter={tool.letter} tone={tool.tone} />
                <div>
                  <span className="tag">Editorial guide</span>
                  <h2>{tool.tagline}</h2>
                  <p className="score-line">{tool.priceFrom}</p>
                </div>
              </div>
              <p><strong>Best for:</strong> {tool.bestFor}</p>
              <AffiliateButton tool={tool} />
            </div>
            <AdSlot position="Review top" />
            <h2>Strengths and limitations</h2>
            <div className="info-cards two-cards">
              <div className="glass info-card">
                <h3>Pros</h3>
                <ul className="check-list">{tool.pros.map((item) => <li key={item}><Check size={16} />{item}</li>)}</ul>
              </div>
              <div className="glass info-card">
                <h3>Cons</h3>
                <ul className="check-list negative">{tool.cons.map((item) => <li key={item}><X size={16} />{item}</li>)}</ul>
              </div>
            </div>
            <h2>Features to test in a trial</h2>
            <div className="chip-grid">{tool.features.map((feature) => <span className="glass chip" key={feature}>{feature}</span>)}</div>
            <h2>Integrations and deployment</h2>
            <p>{tool.name} is listed as {tool.deployment.toLowerCase()} software with {tool.support.toLowerCase()} support. Common integration areas include {tool.integrations.join(", ")}.</p>
            <h2>Pricing and plans</h2>
            <div className="table-wrap glass">
              <table className="comparison-table">
                <thead><tr><th>Item</th><th>Current sample note</th></tr></thead>
                <tbody>
                  <tr><td>Starting point</td><td>{tool.priceFrom}</td></tr>
                  <tr><td>Free plan</td><td>{tool.freePlan}</td></tr>
                  <tr><td>Pricing note</td><td>{tool.pricingNote}</td></tr>
                </tbody>
              </table>
            </div>
            <h2>Frequently asked questions</h2>
            <FaqList items={faqs} />
            <AuthorBox updatedAt={tool.lastUpdated} />
          </article>
          <aside className="article-aside">
            <div className="glass info-card sticky-card">
              <span className="tag">Quick facts</span>
              <dl className="fact-list">
                <div><dt>Category</dt><dd>{tool.category}</dd></div>
                <div><dt>Deployment</dt><dd>{tool.deployment}</dd></div>
                <div><dt>Support</dt><dd>{tool.support}</dd></div>
                <div><dt>Updated</dt><dd>{tool.lastUpdated}</dd></div>
              </dl>
              <AffiliateButton tool={tool} label="Check current offer" />
              <Link to="/tools/$slug" params={{ slug: tool.toolSlug }} className="text-link">Open tool profile <ArrowRight size={15} /></Link>
            </div>
            <AdSlot position="Review sidebar" />
          </aside>
        </div>
        {alternatives.length ? (
          <section className="section">
            <SectionTitle eyebrow="ALTERNATIVES" title={`More ${tool.category} options`} />
            <ReviewCards items={alternatives} />
          </section>
        ) : null}
      </div>
    </main>
  );
}

export function ComparisonArticle({ item }: { item: Comparison }) {
  const a = tools.find((tool) => tool.toolSlug === item.toolASlug);
  const b = tools.find((tool) => tool.toolSlug === item.toolBSlug);
  if (!a || !b) return null;
  const winner = item.winnerSlug === a.toolSlug ? a : b;
  const rows: [string, string, string][] = [
    ["Best for", a.bestFor, b.bestFor],
    ["Free plan option", a.freePlan, b.freePlan],
    ["Starting point", a.priceFrom, b.priceFrom],
    ["Free plan", a.freePlan, b.freePlan],
    ["Deployment", a.deployment, b.deployment],
    ["Support", a.support, b.support],
    ["Key features", a.features.slice(0, 3).join(", "), b.features.slice(0, 3).join(", ")],
  ];
  const faqs = [
    { question: `Which is better, ${a.name} or ${b.name}?`, answer: item.verdict },
    { question: `When should I choose ${a.name}?`, answer: item.chooseA },
    { question: `When should I choose ${b.name}?`, answer: item.chooseB },
  ];
  return (
    <main>
      <PageIntro eyebrow={`${item.category.toUpperCase()} COMPARISON`} title={item.title} description={item.excerpt} />
      <div className="container page-body">
        <Disclosure />
        <div className="versus-grid">
          {[a, b].map((tool) => (
            <div className="glass review-card versus-card" key={tool.toolSlug}>
              {winner.toolSlug === tool.toolSlug ? <span className="winner-badge"><BadgeCheck size={15} /> Our pick</span> : null}
              <div className="review-top"><ToolLogo letter={tool.letter} tone={tool.tone} /><span className="tag">{tool.category}</span></div>
              <h2>{tool.name}</h2>
              <p>{tool.tagline}</p>
              <div className="review-meta"><span>{tool.bestFor}</span><span>{tool.priceFrom}</span></div>
              <AffiliateButton tool={tool} />
            </div>
          ))}
        </div>
        <div className="glass verdict-box">
          <span className="tag">Verdict</span>
          <h2>{winner.name} edges this comparison.</h2>
          <p>{item.verdict}</p>
        </div>
        <AdSlot position="Comparison top" />
        <h2 className="article-heading">Side-by-side comparison</h2>
        <div className="table-wrap glass">
          <table className="comparison-table sticky-table">
            <thead><tr><th>Criteria</th><th>{a.name}</th><th>{b.name}</th></tr></thead>
            <tbody>{rows.map(([label, av, bv]) => <tr key={label}><td>{label}</td><td>{av}</td><td>{bv}</td></tr>)}</tbody>
          </table>
        </div>
        <div className="info-cards two-cards">
          <div className="glass info-card"><h3>Choose {a.name} if</h3><p>{item.chooseA}</p></div>
          <div className="glass info-card"><h3>Choose {b.name} if</h3><p>{item.chooseB}</p></div>
        </div>
        <h2 className="article-heading">Frequently asked questions</h2>
        <FaqList items={faqs} />
        <AuthorBox updatedAt={item.updatedAt} />
      </div>
    </main>
  );
}

export function BestSoftware() {
  return (
    <main>
      <PageIntro eyebrow="BEST SOFTWARE" title="Shortlists with a reason." description="Ranked starting points by use case, compared by fit, limits, pricing shape and the checks to make before you buy." />
      <div className="container page-body">
        <Disclosure />
        <div className="three-grid">
          {bestLists.map((list) => (
            <Link key={list.slug} to="/best-software/$slug" params={{ slug: list.slug }} className="glass review-card">
              <div className="review-top"><span className="category-icon tone-amber"><Sparkles size={24} /></span><span className="tag">{categoryBySlug(list.categorySlug)?.shortName}</span></div>
              <h3>{list.title}</h3>
              <p>{list.excerpt}</p>
              <div className="review-meta"><span>{list.toolSlugs.length} picks</span><span>{list.updatedAt}</span></div>
              <span className="text-link">See shortlist <ArrowRight size={15} /></span>
            </Link>
          ))}
        </div>
        <PreviewNote />
      </div>
    </main>
  );
}

export function BestDetail({ slug }: { slug: string }) {
  const list = bestLists.find((item) => item.slug === slug);
  if (!list) return null;
  const picks = list.toolSlugs.map((toolSlug) => tools.find((tool) => tool.toolSlug === toolSlug)).filter(Boolean) as Tool[];
  const faqs = [
    { question: "How were these picks ranked?", answer: "These picks weigh fit, adoption speed, workflow depth and pricing shape. Confirm current plans and limits on the vendor site before you buy." },
    { question: "Should I buy from the first pick?", answer: "Use the first pick as a trial starting point, then test your real workflow, migration path, permissions and total cost." },
  ];
  return (
    <main>
      <PageIntro eyebrow="BEST SOFTWARE" title={list.title} description={list.excerpt} />
      <div className="container page-body">
        <Disclosure />
        <div className="table-wrap glass">
          <table className="comparison-table sticky-table">
            <thead><tr><th>Rank</th><th>Tool</th><th>Best for</th><th>Free plan</th><th>Starting point</th></tr></thead>
            <tbody>{picks.map((tool, index) => <tr key={tool.toolSlug}><td>#{index + 1}</td><td>{tool.name}</td><td>{tool.bestFor}</td><td>{tool.freePlan}</td><td>{tool.priceFrom}</td></tr>)}</tbody>
          </table>
        </div>
        <div className="ranked-list">
          {picks.map((tool, index) => (
            <article className="glass ranked-card" key={tool.toolSlug}>
              <span className="rank-number">#{index + 1}</span>
              <ToolLogo letter={tool.letter} tone={tool.tone} />
              <div>
                <span className="tag">{tool.category}</span>
                <h2>{tool.name}</h2>
                <p>{tool.description}</p>
                <div className="chip-grid compact">{tool.pros.slice(0, 3).map((pro) => <span className="chip" key={pro}>{pro}</span>)}</div>
                <p className="consideration"><CircleAlert size={15} /> {tool.cons[0]}</p>
              </div>
              <div className="ranked-actions">
                <strong>{tool.priceFrom}</strong>
                <span>Starting point</span>
                <AffiliateButton tool={tool} />
                <Link to="/reviews/$slug" params={{ slug: tool.slug }} className="text-link">Read review <ArrowRight size={15} /></Link>
              </div>
            </article>
          ))}
        </div>
        <AdSlot position="Best software" />
        <h2 className="article-heading">Frequently asked questions</h2>
        <FaqList items={faqs} />
        <AuthorBox updatedAt={list.updatedAt} />
      </div>
    </main>
  );
}

export function CategoryPage({ slug }: { slug: string }) {
  const category = categories.find((item) => item.slug === slug);
  if (!category) return null;
  const categoryTools = tools.filter((tool) => tool.categorySlug === slug);
  const categoryComparisons = comparisons.filter((item) => item.categorySlug === slug);
  const categoryGuides = guides.filter((item) => item.categorySlug === slug);
  return (
    <main>
      <PageIntro eyebrow="CATEGORY HUB" title={category.fullName} description={category.intro} />
      <div className="container page-body">
        <SectionTitle eyebrow="TOP PROFILES" title={`${category.name} software`} description={category.description} />
        <ReviewCards items={categoryTools} />
        {categoryComparisons.length ? <section className="section"><SectionTitle eyebrow="COMPARE" title="Head-to-head comparisons" /><ComparisonCards items={categoryComparisons} /></section> : null}
        {categoryGuides.length ? <section className="section"><SectionTitle eyebrow="BUYING GUIDES" title="Choose with confidence" /><ArticleCards items={categoryGuides} kind="guides" /></section> : null}
        <PreviewNote />
      </div>
    </main>
  );
}

export function ToolsDirectory() {
  return (
    <main>
      <PageIntro eyebrow="SOFTWARE TOOLS" title="Every tool profile in one place." description="Quick profiles for pricing shape, best fit, features, integrations and the full review." />
      <div className="container page-body">
        <div className="three-grid">
          {tools.map((tool) => (
            <Link key={tool.toolSlug} to="/tools/$slug" params={{ slug: tool.toolSlug }} className="glass review-card">
              <div className="review-top"><ToolLogo letter={tool.letter} tone={tool.tone} /><span className="tag">{tool.category}</span></div>
              <h3>{tool.name}</h3>
              <p>{tool.tagline}</p>
              <div className="review-meta"><span>{tool.priceFrom}</span><span>{tool.freePlan}</span></div>
              <span className="text-link">Open profile <ArrowRight size={15} /></span>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}

export function ToolProfile({ slug }: { slug: string }) {
  const tool = tools.find((item) => item.toolSlug === slug);
  if (!tool) return null;
  const related = comparisons.filter((item) => item.toolASlug === slug || item.toolBSlug === slug);
  const alternatives = tools.filter((item) => item.categorySlug === tool.categorySlug && item.toolSlug !== slug);
  return (
    <main>
      <PageIntro eyebrow={`${tool.category.toUpperCase()} TOOL`} title={tool.name} description={tool.description} />
      <div className="container page-body">
        <Disclosure />
        <div className="article-layout">
          <article className="article-content">
            <div className="glass verdict-box premium-verdict">
              <div className="verdict-head"><ToolLogo letter={tool.letter} tone={tool.tone} /><div><span className="tag">Tool profile</span><h2>{tool.tagline}</h2><p>{tool.bestFor}</p></div></div>
              <AffiliateButton tool={tool} />
              <Link to="/reviews/$slug" params={{ slug: tool.slug }} className="text-link">Read full review <ArrowRight size={15} /></Link>
            </div>
            
            <h2>Features</h2>
            <div className="chip-grid">{tool.features.map((feature) => <span className="glass chip" key={feature}>{feature}</span>)}</div>
            <h2>Pricing snapshot</h2>
            <p>{tool.priceFrom}. {tool.pricingNote} Free plan: {tool.freePlan}.</p>
            <h2>Alternatives</h2>
            <ReviewCards items={alternatives} />
          </article>
          <aside className="article-aside">
            <div className="glass info-card sticky-card">
              <span className="tag">Quick facts</span>
              <dl className="fact-list">
                <div><dt>Category</dt><dd>{tool.category}</dd></div>
                <div><dt>Deployment</dt><dd>{tool.deployment}</dd></div>
                <div><dt>Support</dt><dd>{tool.support}</dd></div>
                <div><dt>Integrations</dt><dd>{tool.integrations.join(", ")}</dd></div>
              </dl>
            </div>
            <AdSlot position="Tool sidebar" />
          </aside>
        </div>
        {related.length ? <section className="section"><SectionTitle eyebrow="COMPARE" title={`Compare ${tool.name}`} /><ComparisonCards items={related} /></section> : null}
      </div>
    </main>
  );
}

export function GuidesDirectory() {
  return (
    <main>
      <PageIntro eyebrow="BUYING GUIDES" title="Choose software without the regret." description="Practical checklists for requirements, trials, migration, pricing and total cost." />
      <div className="container page-body"><ArticleCards items={guides} kind="guides" /></div>
    </main>
  );
}

export function BlogDirectory() {
  return (
    <main>
      <PageIntro eyebrow="BLOG" title="Software decisions, explained plainly." description="Short, useful articles for US small businesses choosing and running software." />
      <div className="container page-body"><ArticleCards items={posts} kind="blog" /></div>
    </main>
  );
}

export function ArticleDetail({ article, kind }: { article: Article; kind: "guides" | "blog" }) {
  const category = categoryBySlug(article.categorySlug);
  const relatedTools = tools.filter((tool) => tool.categorySlug === article.categorySlug).slice(0, 2);
  const relatedArticles = (kind === "guides" ? guides : posts).filter((item) => item.slug !== article.slug && item.categorySlug === article.categorySlug).slice(0, 3);
  const faqs = [
    { question: "What should I do first?", answer: "Write the workflow, owner, must-have integrations and budget ceiling before opening vendor pricing pages." },
    { question: "How long should a trial run?", answer: "Long enough to complete one real workflow with real data, permissions and reporting. A feature tour is not a trial." },
    { question: "What cost is most often missed?", answer: "Seats, add-ons, implementation, migration, training and the cost of leaving the platform later." },
  ];
  return (
    <main>
      <PageIntro eyebrow={kind === "guides" ? "BUYING GUIDE" : "BLOG"} title={article.title} description={article.excerpt} />
      <div className="container page-body">
        <div className="article-layout">
          <article className="article-content editorial-content">
            <p className="article-meta">{article.author} · {article.updatedAt} · {article.readingTime}</p>
            <h2>Start with the job, not the feature list</h2>
            <p>{article.excerpt} For {category?.name.toLowerCase() ?? "business software"}, the safest shortlist begins with the workflow that must improve, the people who own it and the systems it must connect to.</p>
            <h2>Build a scorecard before demos</h2>
            <p>Score must-haves separately from nice-to-haves. Include migration effort, permissions, reporting, support quality, contract terms and exit cost. A polished demo should not outrank a missing integration.</p>
            <AdSlot position="Article middle" />
            <h2>Run a real trial</h2>
            <p>Use real records, real users and one complete workflow. Ask the team what slowed them down, what they avoided and what they would miss if the tool disappeared tomorrow.</p>
            <h2>Compare total cost</h2>
            <p>Headline pricing rarely includes every seat, add-on, transaction fee, implementation hour or training need. Compare the first-year cost and the likely third-year cost.</p>
            <h2>Frequently asked questions</h2>
            <FaqList items={faqs} />
            <AuthorBox updatedAt={article.updatedAt} />
          </article>
          <aside className="article-aside">
            <div className="glass info-card sticky-card">
              <span className="tag">In this article</span>
              <ul className="toc-list">
                <li>Start with the job</li><li>Build a scorecard</li><li>Run a real trial</li><li>Compare total cost</li><li>FAQ</li>
              </ul>
              <div className="chip-grid compact">{article.tags.map((tag) => <span className="chip" key={tag}>{tag}</span>)}</div>
            </div>
            <AdSlot position="Article sidebar" />
          </aside>
        </div>
        {relatedTools.length ? <section className="section"><SectionTitle eyebrow="RELATED TOOLS" title="Profiles to compare" /><ReviewCards items={relatedTools} /></section> : null}
        {relatedArticles.length ? <section className="section"><SectionTitle eyebrow="KEEP READING" title="Related articles" /><ArticleCards items={relatedArticles} kind={kind} /></section> : null}
      </div>
    </main>
  );
}

export function Methodology() {
  const steps = [
    ["Define the job", "We start with the workflow, team size, budget shape and must-have integrations."],
    ["Check the facts", "Pricing, limits, deployment, support and integrations must be verified against vendor sources."],
    ["Test the workflow", "A real task beats a feature tour. Trial notes should name friction, not just features."],
    ["Disclose the money", "Affiliate and sponsored relationships are labelled before outbound links."],
  ];
  return (
    <main>
      <PageIntro eyebrow="HOW WE REVIEW" title="Clear criteria. No sold rankings." description="Our framework checks facts against vendor sources and keeps commercial relationships visible." />
      <div className="container page-body">
        <div className="info-cards">
          {steps.map(([title, text], index) => (
            <div className="glass info-card" key={title}><span className="tag">Step {index + 1}</span><h2>{title}</h2><p>{text}</p></div>
          ))}
        </div>
        <div className="glass verdict-box">
          <h2>How to read our guides.</h2>
          <p>Start from the job you need done, then confirm current pricing, limits and terms on the vendor site and trial the workflow with real work before you commit.</p>
          <Link to="/legal/$page" params={{ page: "affiliate-disclosure" }} className="text-link">Read affiliate disclosure <ArrowRight size={15} /></Link>
        </div>
      </div>
    </main>
  );
}

const serviceIcons = [SearchCheck, FileCheck2, Megaphone, Layers3, Sparkles, ShieldCheck];

export function Services() {
  return (
    <main>
      <PageIntro eyebrow="SERVICES" title="Help choosing, publishing and growing." description="Software selection help and clearly labelled editorial partnerships for relevant B2B brands." />
      <div className="container page-body">
        <div className="three-grid">
          {services.map((service, index) => {
            const Icon = serviceIcons[index] ?? Sparkles;
            return (
              <Link key={service.slug} to="/services/$slug" params={{ slug: service.slug }} className="glass service-card">
                <Icon size={30} />
                <h3>{service.title}</h3>
                <p>{service.excerpt}</p>
                <span className="text-link">Explore service <ArrowRight size={15} /></span>
              </Link>
            );
          })}
        </div>
      </div>
    </main>
  );
}

export function ServiceDetail({ slug }: { slug: string }) {
  const service = services.find((item) => item.slug === slug);
  if (!service) return null;
  return (
    <main>
      <PageIntro eyebrow="SERVICE" title={service.title} description={service.excerpt} />
      <div className="container page-body">
        <div className="article-layout">
          <article className="article-content">
            <p>{service.description}</p>
            <h2>What is included</h2>
            <ul className="check-list">{service.deliverables.map((item) => <li key={item}><Check size={16} />{item}</li>)}</ul>
            <h2>Process</h2>
            <ol className="process-list">{service.process.map((item, index) => <li key={item}><span>{index + 1}</span>{item}</li>)}</ol>
          </article>
          <aside className="article-aside">
            <div className="glass info-card sticky-card">
              <h3>Start with a fit check</h3>
              <p>Tell us the product, audience and goal. Sponsored work is labelled and rankings are not sold.</p>
              <Link to={service.slug === "guest-posting" ? "/write-for-us" : "/contact"} className="button primary">{service.ctaLabel}</Link>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

function FormShell({ title, description, children, success }: { title: string; description: string; children: ReactNode; success: boolean }) {
  return (
    <div className="glass form-card">
      <h2>{title}</h2>
      <p>{description}</p>
      {success ? <div className="success-note"><BadgeCheck size={20} /> Thanks, your message has been received.</div> : children}
    </div>
  );
}

export function Contact() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (!String(data.get("name") ?? "").trim() || !String(data.get("email") ?? "").includes("@") || String(data.get("message") ?? "").trim().length < 10) {
      setError("Add your name, a valid email and a message of at least 10 characters.");
      return;
    }
    console.info("SaaSly contact preview", Object.fromEntries(data));
    setSent(true);
  }
  return (
    <main>
      <PageIntro eyebrow="CONTACT" title="Talk to SaaSly USA." description="Corrections, partnerships, advertising and software-selection questions." />
      <div className="container page-body narrow-body">
        <FormShell title="Send a message" description="No backend is connected yet. This form validates the fields and shows the launch-ready success state." success={sent}>
          <form className="site-form" onSubmit={submit}>
            <label>Name<input name="name" required autoComplete="name" /></label>
            <label>Email<input name="email" type="email" required autoComplete="email" /></label>
            <label>Topic<select name="topic"><option>General</option><option>Correction</option><option>Partnership</option><option>Advertising</option><option>Software selection</option></select></label>
            <label>Message<textarea name="message" rows={6} required /></label>
            {error ? <p className="form-error">{error}</p> : null}
            <button className="button primary" type="submit">Send message</button>
          </form>
        </FormShell>
      </div>
    </main>
  );
}

export function WriteForUs() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const website = String(data.get("website") ?? "");
    if (!String(data.get("name") ?? "").trim() || !String(data.get("email") ?? "").includes("@") || !website.startsWith("http") || String(data.get("message") ?? "").trim().length < 30) {
      setError("Add your name, valid email, website URL and a pitch of at least 30 characters.");
      return;
    }
    console.info("SaaSly guest post preview", Object.fromEntries(data));
    setSent(true);
  }
  return (
    <main>
      <PageIntro eyebrow="WRITE FOR US" title="Guest posts with reader value." description="Original software, SaaS and small-business articles. Sponsored content is labelled clearly." />
      <div className="container page-body">
        <div className="info-cards">
          <div className="glass info-card"><h2>Accepted topics</h2><p>CRM, accounting, project management, email marketing, HR, payroll, AI tools and automation.</p></div>
          <div className="glass info-card"><h2>Quality rules</h2><p>Original, specific, sourced and useful. No spun copy, fake claims or undisclosed paid links.</p></div>
          <div className="glass info-card"><h2>Pricing</h2><p>Pricing depends on topic, length and placement. Send your pitch and we will reply with current options.</p></div>
        </div>
        <div className="narrow-body">
          <FormShell title="Pitch an article" description="Tell us about your article idea and we will reply if it fits." success={sent}>
            <form className="site-form" onSubmit={submit}>
              <label>Name<input name="name" required autoComplete="name" /></label>
              <label>Email<input name="email" type="email" required autoComplete="email" /></label>
              <label>Website<input name="website" type="url" placeholder="https://example.com" required /></label>
              <label>Proposed title<input name="title" required /></label>
              <label>Topic<select name="topic">{categories.map((category) => <option key={category.slug}>{category.name}</option>)}</select></label>
              <label>Pitch<textarea name="message" rows={6} required /></label>
              {error ? <p className="form-error">{error}</p> : null}
              <button className="button primary" type="submit">Submit pitch</button>
            </form>
          </FormShell>
        </div>
      </div>
    </main>
  );
}

export function About() {
  return (
    <main>
      <PageIntro eyebrow="ABOUT" title="Built for US software decisions." description="SaaSly USA helps small businesses compare software with clear criteria, disclosed commercial links and practical buying guides." />
      <div className="container page-body">
        <div className="info-cards">
          <div className="glass info-card"><h2>What we publish</h2><p>Reviews, comparisons, best-software shortlists, category hubs and buying guides.</p></div>
          <div className="glass info-card"><h2>How we earn</h2><p>Affiliate links, labelled sponsored content, guest posts and display advertising.</p></div>
          <div className="glass info-card"><h2>What we will not sell</h2><p>Rankings, ratings, undisclosed links or conclusions written by a sponsor.</p></div>
        </div>
        <section className="section"><SectionTitle eyebrow="EXPLORE" title="Browse by category" /><CategoryCards /></section>
      </div>
    </main>
  );
}

export function LegalPage({ info }: { info: { title: string; page: string } }) {
  const copy: Record<string, string[]> = {
    privacy: ["SaaSly USA collects only the information you choose to send through forms on this site, plus standard technical data your browser sends when you visit.", "We use that information to reply to messages and understand which guides help readers. You can ask us to delete information you sent by contacting us through the contact page."],
    terms: ["By using SaaSly USA you agree to use its guides for general information when comparing software and services.", "Content is general information, not professional advice. Verify pricing, features and contract terms with the vendor before buying."],
    "affiliate-disclosure": ["Some links are affiliate links. SaaSly USA may earn a commission if you buy through them, at no extra cost to you.", "Affiliate relationships do not buy rankings or conclusions."],
    "advertising-disclosure": ["Sponsored articles, sponsored reviews and display placements are labelled as advertising.", "Advertisers may check factual product details, but they do not control editorial conclusions."],
  };
  return (
    <main>
      <PageIntro eyebrow="TRANSPARENCY" title={info.title} description="How SaaSly USA handles transparency, privacy and terms." />
      <div className="container page-body narrow-body">
        <div className="editorial-content">
          <span className="tag">Transparency</span>
          {(copy[info.page] ?? copy["terms"] ?? []).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <Link to="/how-we-review" className="text-link">How we review <ArrowRight size={15} /></Link>
        </div>
      </div>
    </main>
  );
}

export function HomeGuides() {
  return <ArticleCards items={guides.slice(0, 3)} kind="guides" />;
}
