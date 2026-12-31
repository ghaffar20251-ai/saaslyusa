import { useState } from "react";
import { Link } from "@tanstack/react-router";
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
  ComparisonCards,
  PageIntro,
  DisclosureNote,
  ReviewCards,
  SearchBar,
  ToolLogo,
} from "./site";
import { MascotChat } from "./value-stack";

type Tool = (typeof tools)[number];
type Comparison = (typeof comparisons)[number];
type Article = (typeof guides)[number];

function Disclosure() {
  return (
    <div className="disclosure glass">
      <ShieldCheck size={18} />
      <p>
        <strong>Affiliate disclosure:</strong> some outbound buttons may be affiliate links. If you buy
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
      <small>External link</small>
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
        description="Browse software profiles by category, then verify pricing and run a real workflow trial before you commit."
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
        <DisclosureNote />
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
        <DisclosureNote />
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
                <thead><tr><th>Item</th><th>Current note</th></tr></thead>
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
        <DisclosureNote />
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
        <DisclosureNote />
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
    ["Check the facts", "Where a guide states pricing, limits or terms, it names the source and date checked, or tells you to check the vendor for current figures."],
    ["State the limits", "Guides state what was not tested. Where we have not bought or trialed a product or service, the page says so instead of implying hands on testing."],
    ["Disclose the money", "Affiliate links are disclosed before outbound links. We do not accept guest posts, sponsored articles or paid links, and rankings are not for sale."],
  ];
  return (
    <main>
      <PageIntro eyebrow="HOW WE REVIEW" title="Clear criteria. No sold rankings." description="Our framework names sources and dates, states limits, and keeps commercial relationships visible." />
      <div className="container page-body">
        <div className="info-cards">
          {steps.map(([title, text], index) => (
            <div className="glass info-card" key={title}><span className="tag">Step {index + 1}</span><h2>{title}</h2><p>{text}</p></div>
          ))}
        </div>
        <div className="glass verdict-box">
          <h2>How to read our guides.</h2>
          <p>Start from the job you need done, then confirm current pricing, limits and terms on the vendor site and trial the workflow with real work before you commit. That trial step is advice for you as the buyer. It is not a claim that SaaSly USA trialed every product or service named in a guide.</p>
          <Link to="/legal/$page" params={{ page: "affiliate-disclosure" }} className="text-link">Read affiliate disclosure <ArrowRight size={15} /></Link>
        </div>
      </div>
      <MascotChat pageTitle="How We Review" summary="how SaaSly USA reviews software and services" faqs={[
        { question: "How do you review software and services?", answer: "We start with the workflow, team size, budget shape and must-have integrations. Where a guide states pricing, limits or terms, it names the source and date checked, or tells you to check the vendor for current figures." },
        { question: "Do you accept paid rankings?", answer: "No. Affiliate links are disclosed before outbound links. We do not accept guest posts, sponsored articles or paid links, and rankings are not for sale." },
        { question: "Did you trial every product?", answer: "Guides state what was not tested. Where we have not bought or trialed a product or service, the page says so instead of implying hands on testing." },
      ]} />
    </main>
  );
}

const serviceIcons = [SearchCheck, FileCheck2, Megaphone, Layers3, Sparkles, ShieldCheck];

export function Services() {
  return (
    <main>
      <PageIntro eyebrow="SERVICES" title="Help choosing, publishing and growing." description="Software selection help for US small businesses." />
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
              <p>Tell us the product, audience and goal. Rankings are not sold.</p>
              <Link to="/contact" className="button primary">{service.ctaLabel}</Link>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

// Web3Forms access keys are public form identifiers, safe in browser code.
const WEB3FORMS_ACCESS_KEY = (import.meta.env['VITE_WEB3FORMS_ACCESS_KEY'] as string | undefined)?.trim() || "463dc7f2-34b7-46fe-a160-372ce9e93a28";

function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (data.get("botcheck")) return;
    if (!WEB3FORMS_ACCESS_KEY) { setStatus("error"); return; }
    setStatus("sending");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: "SaaSly USA contact form",
          from_name: "SaaSly USA website",
          name: data.get("name"),
          email: data.get("email"),
          topic: data.get("topic"),
          page: data.get("page"),
          message: data.get("message"),
        }),
      });
      const result = await response.json().catch(() => null);
      if (response.ok && result?.success) { setStatus("sent"); form.reset(); }
      else setStatus("error");
    } catch { setStatus("error"); }
  }
  if (!WEB3FORMS_ACCESS_KEY) {
    return <p>The contact form is being set up and is not accepting messages yet. Please check back soon. No email address is published on this site.</p>;
  }
  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <input type="checkbox" name="botcheck" className="contact-honeypot" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <label>Your name<input name="name" required autoComplete="name" maxLength={120} /></label>
      <label>Your email<input name="email" type="email" required autoComplete="email" maxLength={200} /></label>
      <label>Topic<select name="topic" required defaultValue="Correction"><option>Correction</option><option>Question about a guide</option><option>Other</option></select></label>
      <label>Page address (for corrections)<input name="page" inputMode="url" autoComplete="url" maxLength={500} placeholder="https://saaslyusa.vercel.app/..." /></label>
      <label>Message<textarea name="message" required rows={6} maxLength={5000} /></label>
      <button type="submit" className="button primary" disabled={status === "sending"}>{status === "sending" ? "Sending..." : "Send message"}</button>
      {status === "sent" && <p role="status">Thank you. Your message has been sent.</p>}
      {status === "error" && <p role="alert">Sorry, your message could not be sent. Please try again in a few minutes.</p>}
    </form>
  );
}

export function Contact() {
  return (
    <main>
      <PageIntro eyebrow="CONTACT" title="Talk to SaaSly USA." description="Corrections and questions about our guides." />
      <div className="container page-body narrow-body">
        <div className="info-cards">
          <div className="glass info-card">
            <h2>Send a message</h2>
            <p>Use this form for corrections and questions. For a correction, add the page address and the line that needs fixing. We do not publish an email address on this site.</p>
            <ContactForm />
          </div>
          <div className="glass info-card">
            <h2>Questions about a guide</h2>
            <p>Each guide names its sources and shows its working, so start with the sources and FAQ on that page. For how we judge software and services, read <Link to="/how-we-review" className="text-link">how we review</Link>.</p>
          </div>
          <div className="glass info-card">
            <h2>What we do not accept</h2>
            <p>We do not accept guest posts, sponsored articles, paid links or paid rankings. Offers to buy coverage are declined.</p>
          </div>
        </div>
      </div>
      <MascotChat pageTitle="Contact SaaSly USA" summary="contacting SaaSly USA about corrections and questions" faqs={[
        { question: "How do I contact SaaSly USA?", answer: "Use the form on this page for corrections and questions. For a correction, add the page address and the line that needs fixing. We do not publish an email address on this site." },
        { question: "Do you accept guest posts or paid links?", answer: "No. We do not accept guest posts, sponsored articles, paid links or paid rankings. Offers to buy coverage are declined." },
        { question: "Where do I check a figure in a guide?", answer: "Each guide names its sources and shows its working, so start with the sources and FAQ on that page." },
      ]} />
    </main>
  );
}

export function WriteForUs() {
  return (
    <main>
      <PageIntro eyebrow="EDITORIAL POLICY" title="We do not sell coverage." description="SaaSly USA does not accept guest posts, sponsored articles, paid links or paid rankings." />
      <div className="container page-body narrow-body">
        <div className="info-cards">
          <div className="glass info-card"><h2>No guest posts</h2><p>Articles are written by our own editorial team. We do not publish guest posts, with or without payment.</p></div>
          <div className="glass info-card"><h2>No paid links</h2><p>Outbound links are editorial or disclosed affiliate links. Links are never sold.</p></div>
          <div className="glass info-card"><h2>No paid rankings</h2><p>Positions in our guides follow the criteria on the page. Commercial relationships do not buy rankings or conclusions.</p></div>
        </div>
      </div>
      <MascotChat pageTitle="Editorial Policy" summary="the SaaSly USA editorial policy on guest posts, paid links and paid rankings" faqs={[
        { question: "Do you accept guest posts?", answer: "No. Articles are written by our own editorial team. We do not publish guest posts, with or without payment." },
        { question: "Can I buy a link?", answer: "No. Outbound links are editorial or disclosed affiliate links. Links are never sold." },
        { question: "Can I buy a ranking?", answer: "No. Positions in our guides follow the criteria on the page. Commercial relationships do not buy rankings or conclusions." },
      ]} />
    </main>
  );
}

export function About() {
  return (
    <main>
      <PageIntro eyebrow="ABOUT" title="Built for US software decisions." description="SaaSly USA helps small businesses compare software with clear criteria, disclosed commercial links and practical buying guides." />
      <div className="container page-body">
        <div className="info-cards">
          <div className="glass info-card"><h2>What we publish</h2><p>Independent guides to SaaS, SEO services, SEO tools and SaaS revenue metrics, with sources named and working shown.</p></div>
          <div className="glass info-card"><h2>How we earn</h2><p>Any affiliate links will be disclosed on the page. We do not accept guest posts, sponsored articles or paid links.</p></div>
          <div className="glass info-card"><h2>What we will not sell</h2><p>Rankings, ratings, links or conclusions. Coverage cannot be bought.</p></div>
        </div>
        <section className="section"><SectionTitle eyebrow="EXPLORE" title="Start with these guides" />
        <div className="three-grid">
          <Link to="/category/seo-services" className="glass review-card"><h3>SEO Services</h3><p>Types, sourced cost figures and how to choose a provider.</p><span className="text-link">Read the hub <ArrowRight size={15} /></span></Link>
          <Link to="/seo-ppc-tools" className="glass review-card"><h3>SEO PPC Tools</h3><p>Paid and organic search tools compared by job.</p><span className="text-link">Compare tools <ArrowRight size={15} /></span></Link>
          <Link to="/marginal-revenue-formula" className="glass review-card"><h3>Marginal Revenue Formula</h3><p>The formula, worked examples and a free calculator.</p><span className="text-link">Learn the formula <ArrowRight size={15} /></span></Link>
          <Link to="/ai-automation-services" className="glass review-card"><h3>AI Automation Services</h3><p>Pilot and retainer costs, platforms and a payback helper.</p><span className="text-link">Compare services <ArrowRight size={15} /></span></Link>
          <Link to="/cheapest-seo-services" className="glass review-card"><h3>Cheapest SEO Services</h3><p>Lowest published prices judged by exact monthly work.</p><span className="text-link">Compare prices <ArrowRight size={15} /></span></Link>
          <Link to="/ebay-fee-calculator" className="glass review-card"><h3>eBay Fee Calculator</h3><p>Category fees, per order fee and profit before you list.</p><span className="text-link">Calculate fees <ArrowRight size={15} /></span></Link>
        </div>
      </section>
      </div>
      <MascotChat pageTitle="About SaaSly USA" summary="what SaaSly USA publishes and how it earns" faqs={[
        { question: "What does SaaSly USA publish?", answer: "Independent guides to SaaS, SEO services, SEO tools and SaaS revenue metrics, with sources named and working shown." },
        { question: "How does SaaSly USA earn money?", answer: "Any affiliate links will be disclosed on the page. We do not accept guest posts, sponsored articles or paid links." },
        { question: "What will you not sell?", answer: "Rankings, ratings, links or conclusions. Coverage cannot be bought." },
      ]} />
    </main>
  );
}

export function LegalPage({ info }: { info: { title: string; page: string } }) {
  const copy: Record<string, string[]> = {
    privacy: ["Effective date: December 31, 2026. SaaSly USA does not run accounts on this site, and no email address is published. The contact form sends your name, email address, topic, optional page address and message through Web3Forms, a form delivery service, to our inbox so we can reply. Do not send passwords or other secrets through the form. Standard technical data your browser sends when you visit may be logged by our hosting provider.", "The Ask SaaSly chatbot runs in your browser and answers only from the page you are reading. Questions you type into it are not sent to SaaSly USA and are not stored by us. The Listen button uses your browser speech service; text is read aloud on your device and the voice may be provided by your browser or operating system.", "This site does not set advertising or analytics cookies. Your browser or hosting provider may use strictly necessary technical storage to deliver pages securely. If analytics or advertising is added later, this policy will be updated and consent will be requested where required before non-essential cookies are used.", "Messages sent through the contact form are used only to answer your correction or question. Web3Forms processes the submission to deliver it; see the Web3Forms privacy policy for how it handles form data."],
    terms: ["Effective date: December 30, 2026. By using SaaSly USA you agree to use its guides for general information when comparing software and services.", "Content is general information, not professional advice. Verify pricing, features and contract terms with the vendor before buying."],
    "affiliate-disclosure": ["Some links may be affiliate links. If affiliate programs are live on a page, SaaSly USA may earn a commission if you buy through them, at no extra cost to you.", "Affiliate relationships do not buy rankings or conclusions."],
    "advertising-disclosure": ["SaaSly USA does not accept guest posts, sponsored articles, paid links or paid rankings.", "Some outbound links may be affiliate links; where they are used, they will be disclosed as such. If display advertising ever runs on this site, it will be labeled as advertising and kept separate from editorial content."],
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
      <MascotChat pageTitle={info.title} summary="SaaSly USA transparency, privacy and terms" faqs={[
        { question: "Where is the privacy policy?", answer: "The Privacy Policy is linked in the footer under Transparency. It explains the contact form, the chatbot and cookies in plain words." },
        { question: "Do you accept sponsored articles?", answer: "No. SaaSly USA does not accept guest posts, sponsored articles, paid links or paid rankings." },
        { question: "Are affiliate links disclosed?", answer: "Some links may be affiliate links. If affiliate programs are live on a page, SaaSly USA may earn a commission if you buy through them, at no extra cost to you. Affiliate relationships do not buy rankings or conclusions." },
      ]} />
    </main>
  );
}

export function HomeGuides() {
  return <ArticleCards items={guides.slice(0, 3)} kind="guides" />;
}
