import { Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  Search,
  Menu,
  X,
  Layers3,
  ShieldCheck,
  Check,
  Users,
  Wallet,
  KanbanSquare,
  Megaphone,
  Sparkles,
  ChevronDown,
} from "lucide-react";
import { categories, comparisons, searchIndex, tools } from "@/lib/catalog";

export function Brand() {
  return (
    <span className="brand">
      <Layers3 size={30} strokeWidth={1.7} />
      <span>
        SaaSly<span className="brand-country">USA</span>
      </span>
    </span>
  );
}
export function Header() {
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return (
    <header className="site-header">
      <div className="container nav-row">
        <Link to="/" aria-label="SaaSly USA home">
          <Brand />
        </Link>
        <nav
          aria-label="Main navigation"
          className={open ? "main-nav is-open" : "main-nav"}
          onClick={() => setOpen(false)}
        >
          <Link to="/" activeOptions={{ exact: true }}>
            Home
          </Link>
          <Link to="/reviews">Reviews</Link>
          <Link to="/comparisons">Comparisons</Link>
          <Link to="/best-software">Best Software</Link>
          <Link to="/services">Services</Link>
          <Link to="/blog">Blog</Link>
        </nav>
        <div className="nav-actions">
          <Link to="/reviews" className="icon-button nav-search" aria-label="Search software">
            <Search size={19} />
          </Link>
          <Link to="/best-software" className="button primary nav-cta">
            Get Free Software Match <ArrowRight size={16} />
          </Link>
          <button
            className="icon-button mobile-toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            data-testid={ready ? "navigation-ready" : "navigation-loading"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
          <span data-testid={ready ? "site-ready" : "site-loading"} className="sr-only">
            Navigation ready
          </span>
        </div>
      </div>
    </header>
  );
}
export function Footer() {
  return (
    <footer className="site-footer container">
      <div className="footer-grid">
        <div>
          <Link to="/" aria-label="SaaSly USA home">
            <Brand />
          </Link>
          <p>
            Better software.
            <br />
            Smarter business decisions.
          </p>
          <span className="tiny">Made for US businesses.</span>
        </div>
        <div>
          <h3>Explore</h3>
          <Link to="/reviews">Software Reviews</Link>
          <Link to="/comparisons">Comparisons</Link>
          <Link to="/best-software">Best Software</Link>
          <Link to="/tools">Software Tools</Link>
          <Link to="/guides">Buying Guides</Link>
        </div>
        <div>
          <h3>Company</h3>
          <Link to="/how-we-review">How We Review</Link>
          <Link to="/services">Our Services</Link>
          <Link to="/write-for-us">Write for Us</Link>
          <Link to="/blog">Blog</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div>
          <h3>Transparency</h3>
          <Link to="/legal/$page" params={{ page: "affiliate-disclosure" }}>
            Affiliate Disclosure
          </Link>
          <Link to="/legal/$page" params={{ page: "privacy" }}>
            Privacy Policy
          </Link>
          <Link to="/legal/$page" params={{ page: "terms" }}>
            Terms of Use
          </Link>
          <Link to="/legal/$page" params={{ page: "advertising-disclosure" }}>
            Advertising Disclosure
          </Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} SaaSly USA. All rights reserved.</span>
        <span>Independent software guides · Affiliate links disclosed</span>
      </div>
    </footer>
  );
}
export function SearchBar({
  initialQuery = "",
  initialCategory = "",
}: {
  initialQuery?: string;
  initialCategory?: string;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);
  const [focused, setFocused] = useState(false);
  useEffect(() => {
    setQuery(initialQuery);
    setCategory(initialCategory);
  }, [initialQuery, initialCategory]);
  const suggestions = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return [];
    const planEntries = [
      { title: "SEO Services", description: "local, technical and industry SEO services.", href: "/category/seo-services", type: "Category", categorySlug: undefined, keywords: "seo services local seo technical seo hire agency" },
      { title: "AI Tools & Services", description: "AI tools and automation services for business.", href: "/tools", type: "Category", categorySlug: "ai-tools", keywords: "ai tools automation ai services" },
      { title: "Software Development Services", description: "custom software, SaaS and CRM development.", href: "/services", type: "Category", categorySlug: undefined, keywords: "software development saas development crm implementation" },
      { title: "SaaS Revenue & Metrics", description: "ARR, deferred revenue and marginal revenue.", href: "/guides", type: "Category", categorySlug: undefined, keywords: "arr deferred revenue marginal revenue saas metrics" },
      { title: "SEO Tools", description: "audits, rank tracking and keyword research tools.", href: "/tools", type: "Category", categorySlug: undefined, keywords: "seo tools rank tracker audit keyword research" },
      { title: "Calculators & Templates", description: "CPM, eBay fee and bottleneck calculators, one pager template.", href: "/tools", type: "Category", categorySlug: undefined, keywords: "calculator cpm ebay fee bottleneck one pager template" },
    ];
    return [...planEntries, ...searchIndex]
      .filter((entry) => !category || entry.title === category || (category === "AI Tools & Services" && entry.categorySlug === "ai-tools") || (category === "SEO Services" && entry.type === "Service"))
      .filter((entry) => `${entry.title} ${entry.description} ${entry.keywords}`.toLowerCase().includes(needle))
      .slice(0, 6);
  }, [category, query]);
  return (
    <div className="search-shell">
    <form action="/reviews" className="search-bar" role="search">
      <Search size={22} className="search-leading" />
      <input
        aria-label="Search software and guides"
        name="q"
        placeholder="Search tools, comparisons and guides…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => window.setTimeout(() => setFocused(false), 140)}
        autoComplete="off"
      />
      <div className="category-select">
        <select
          name="category"
          aria-label="Software category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">All categories</option>
          {["SEO Services", "AI Tools & Services", "Software Development Services", "SaaS Revenue & Metrics", "SEO Tools", "Calculators & Templates"].map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
        <ChevronDown size={15} />
      </div>
      <button className="search-submit" aria-label="Find software" type="submit">
        <ArrowRight size={23} />
      </button>
    </form>
    {focused && query.trim() ? (
      <div className="search-results glass" role="listbox" aria-label="Search suggestions">
        {suggestions.length ? suggestions.map((entry) => (
          <a key={entry.href} href={entry.href} role="option" aria-selected="false">
            <span><strong>{entry.title}</strong><small>{entry.description}</small></span>
            <em>{entry.type}</em>
          </a>
        )) : <p>No matches yet. Try a category or a shorter search.</p>}
      </div>
    ) : null}
    </div>
  );
}
export function CategoryCards() {
  const icons = {
    crm: Users,
    accounting: Wallet,
    project: KanbanSquare,
    marketing: Megaphone,
    hr: Users,
    ai: Sparkles,
  };
  return (
    <div className="category-grid">
      {categories.map((c) => {
        const Icon = icons[c.icon];
        return (
          <Link
            to="/category/$slug"
            params={{ slug: c.slug }}
            className="glass category-card"
            key={c.slug}
          >
            <span className={`category-icon tone-${c.color}`}>
              <Icon size={28} strokeWidth={1.6} />
            </span>
            <h3>{c.name}</h3>
            <p>{c.description}</p>
            <span className="card-arrow">
              <ArrowRight size={17} />
            </span>
          </Link>
        );
      })}
    </div>
  );
}
export function ToolLogo({ letter, tone = "violet" }: { letter: string; tone?: string }) {
  return (
    <span aria-hidden="true" className={`tool-logo tone-${tone}`}>
      {letter}
    </span>
  );
}
export function ComparisonCards({ items = comparisons.slice(0, 3) }: { items?: typeof comparisons }) {
  return (
    <div className="three-grid">
      {items.map((c) => (
        <Link
          to="/comparisons/$slug"
          params={{ slug: c.slug }}
          className="glass comparison-card"
          key={c.slug}
        >
          <div className="comparison-art">
            <ToolLogo letter={c.letters[0] ?? ""} tone={c.tones[0] ?? "violet"} />
            <span className="versus">vs</span>
            <ToolLogo letter={c.letters[1] ?? ""} tone={c.tones[1] ?? "violet"} />
          </div>
          <div className="comparison-body">
            <span className="tag">{c.category}</span>
            <h3>
              {c.a} vs {c.b}
            </h3>
            <p>{c.summary}</p>
            <span className="text-link">
              Explore comparison <ArrowRight size={15} />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
export function ReviewCards({ items = tools.slice(0, 3) }: { items?: typeof tools }) {
  return (
    <div className="three-grid">
      {items.map((t) => (
        <Link
          to="/reviews/$slug"
          params={{ slug: t.slug }}
          className="glass review-card"
          key={t.slug}
        >
          <div className="review-top">
            <ToolLogo letter={t.letter} tone={t.tone} />
            <span className="tag">{t.category}</span>
          </div>
          <h3>{t.name}</h3>
          <p>{t.summary}</p>
          <div className="review-meta"><span>{t.bestFor}</span><span>{t.priceFrom}</span></div>
          <div className="review-note">
            <Check size={14} />
            <span>{t.focus}</span>
          </div>
          <span className="text-link">
            Read the guide <ArrowRight size={15} />
          </span>
        </Link>
      ))}
    </div>
  );
}
export function PreviewNote() {
  return (
    <div className="preview-note">
      <ShieldCheck size={17} />
      <span>
        Independent guidance: confirm current pricing, limits and terms on the vendor site before
        you buy. Affiliate links are disclosed and do not buy rankings.
      </span>
    </div>
  );
}
export function PageIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="page-intro">
      <div className="container">
        <Link to="/" className="breadcrumb">
          Home <ArrowRight size={12} />
        </Link>
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </div>
  );
}
