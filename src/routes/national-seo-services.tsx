import { createFileRoute, Link } from "@tanstack/react-router";
import { numericFieldProps, parseNumericField } from "@/lib/numeric-field";
import { NumericFieldNote } from "@/components/saasly/numeric-note";
import { useMemo, useState } from "react";
import { ArrowRight, BadgeCheck, Building2, ClipboardList, Compass, FileText, Globe2, MapPin, PhoneCall, Scale, Search, ShieldCheck, Star, TriangleAlert, Wallet } from "lucide-react";
import { SampleHero } from "@/components/saasly/hero";
import { ImageBand } from "@/components/saasly/home-visuals";
import { BarChart, ChecklistPanel, FlowSteps, GradientCards, SplitPanel, VividCarousel } from "@/components/saasly/page-visuals";
import { MascotChat, PageTools } from "@/components/saasly/value-stack";
import { DisclosureNote } from "@/components/saasly/site";
import { breadcrumbSchema, faqSchema, jsonLdScript, pageHead } from "@/lib/catalog";

// Primary keyword: national seo services. SaaSly USA does not sell SEO
// services. Independent comparison guide. Prices are named published
// figures read November to December 2026, never a quote.
const faqs = [
  { question: "What are national SEO services?", answer: "They are campaigns built to win broad, non-branded searches across the United States rather than in one town. The work centers on site architecture, category and guide hubs, earned links and visibility in AI answers, judged by qualified traffic, leads and revenue." },
  { question: "What do national SEO services include?", answer: "Expect a technical audit with fixes, a keyword and intent map, category and content hubs, internal linking, digital PR for earned links, structured data and entity work for AI answers, branch signals where locations exist, and reporting tied to pipeline." },
  { question: "How much do national SEO services cost?", answer: "Late 2026 published floors ran from $500 a month for a narrow Thrive entry plan to $3,000 at Searchbloom and $5,000 at Victorious, with WebFX packages at $2,900 to $9,200. Those floors buy very different scope, so compare counted monthly work, term and ownership." },
  { question: "How much do SEO services usually cost?", answer: "Ahrefs surveyed 439 providers worldwide and found the most common retainer band was $501 to $1,000 a month, with a $2,917 average lifted by large retainers. Countrywide programs usually sit above that survey, because content and link earning at national scale cost more." },
  { question: "What is the difference between national SEO and local SEO?", answer: "Local work wins the map and town searches through a Business Profile, reviews and location pages. National work wins broad searches everywhere through authority, content depth and technical health. If buyers must be near you, start local; if you ship or sell online nationwide, go national." },
  { question: "How long do national SEO services take to show results?", answer: "Crawl, architecture and page repairs can move signals within weeks. Competitive head terms normally need three to six months for traction and six to twelve months or more for durable authority. Review the work monthly and the customers quarterly." },
  { question: "Is national SEO worth it for a small business?", answer: "Only when customers anywhere in the country can buy and each one is worth enough. At $3,000 a month with $1,000 profit per customer, three extra customers a month break even. A firm serving one area usually gains more from local work first." },
  { question: "What are the top SEO services in the USA?", answer: "No neutral best list exists, and agencies publishing rankings often place themselves first. Compare published price, counted scope, contract term, case studies in your business model and reporting quality. This page sets Thrive, Straight North, WebFX, Searchbloom and Victorious side by side on those fields." },
  { question: "Which SEO company is best?", answer: "The right firm is the one whose written scope fits your market and budget, shows earned links from relevant sites, leaves accounts and data in your name and reports leads and revenue. Reject guaranteed number one rankings; Google says nobody can guarantee that." },
  { question: "What do SEO services do?", answer: "They make a site easier to crawl, understand and trust: repairing technical faults, building pages that answer buyer questions, earning citations and links, and tracing which searches become customers. Every month of work should be inspectable." },
  { question: "Can ChatGPT do SEO?", answer: "AI tools draft, summarize and spot patterns, but they cannot set strategy, verify facts or earn trust on your behalf. National programs also structure entities and sourced facts so AI answers can cite the site, with human review as the safeguard." },
  { question: "Is AI replacing SEO?", answer: "AI answers are reshaping the results page, so clear entities, sourced facts and genuinely helpful pages count for more, not less. A national brand still has to be found, cited and chosen across classic rankings and AI answers alike." },
  { question: "Is SEO still a thing in 2027?", answer: "Yes. Search still begins most buying journeys, and AI answers draw on the same crawlable, trusted, well structured pages. Thin pages built only to rank are fading; evidence-rich hubs are the durable national asset." },
  { question: "Can a beginner do national SEO on their own?", answer: "A beginner can publish helpful buyer answers, tidy internal links and keep profile data accurate. Beating national competitors usually demands technical depth, content volume and link earning beyond one person, so hire those parts and keep ownership either way." },
  { question: "How do I choose a national SEO provider?", answer: "Ask for case studies in your model, deliverables counted in pages, fixes and outreach, who writes and approves content, how links are earned, the term and exit terms, and reporting tied to pipeline. Compare written answers, not sales claims." },
];

export const Route = createFileRoute("/national-seo-services")({
  head: () => ({
    ...pageHead(
      "National SEO Services Compared 2027",
      "Compare national SEO services by published monthly cost, scope included, contract terms, timelines and national vs local fit.",
      "/national-seo-services",
    ),
    scripts: [
      jsonLdScript(breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "SEO Services", path: "/category/seo-services" },
        { name: "National SEO Services", path: "/national-seo-services" },
      ])),
      jsonLdScript(faqSchema(faqs)),
      jsonLdScript({
        "@context": "https://schema.org", "@type": "ItemList",
        name: "National SEO services compared by published monthly price",
        itemListElement: [
          "Thrive Agency entry SEO from $500 a month",
          "Straight North from $1,500 a month, most clients $4,000 to $8,000",
          "WebFX packages $2,900 to $9,200 a month",
          "Searchbloom SEO from $3,000 a month",
          "Victorious programs from $5,000 a month",
        ].map((name, i) => ({ "@type": "ListItem", position: i + 1, name })),
      }),
    ],
  }),
  component: NationalSeoServices,
});

function InlineQuestions({ items }: { items: { question: string; answer: string }[] }) {
  return (
    <div className="hub-inline-questions">
      {items.map((item) => (
        <details className="glass hub-inline-question" key={item.question}>
          <summary>{item.question}</summary><p>{item.answer}</p>
        </details>
      ))}
    </div>
  );
}

function BudgetHelper() {
  const [monthlyText, setMonthlyText] = useState("3000"); const monthly = parseNumericField(monthlyText, 1, 200000);
  const [monthsText, setMonthsText] = useState("12"); const months = parseNumericField(monthsText, 1, 60, { integer: true });
  const [profitText, setProfitText] = useState("1000"); const profit = parseNumericField(profitText, 1, 1000000);
  const result = useMemo(() => {
    const total = monthly * months;
    const perMonth = profit > 0 ? monthly / profit : 0;
    const totalCustomers = profit > 0 ? total / profit : 0;
    return { total, perMonth, totalCustomers };
  }, [monthly, months, profit]);
  return (
    <div className="glass copy-widget">
      <h3 className="copy-widget-title">National SEO Budget Helper</h3>
      <p>Set the monthly retainer, the judging window in months and the profit each new customer carries. The helper totals the spend and shows how many extra customers must arrive to cover it.</p>
      <label>Monthly retainer in dollars
        <input {...numericFieldProps(monthlyText, setMonthlyText)} /><NumericFieldNote text={monthlyText} min={1} max={200000} />
      </label>
      <label>Months you will judge over
        <input {...numericFieldProps(monthsText, setMonthsText, { integer: true })} /><NumericFieldNote text={monthsText} min={1} max={60} integer />
      </label>
      <label>Profit per new customer in dollars
        <input {...numericFieldProps(profitText, setProfitText)} /><NumericFieldNote text={profitText} min={1} max={1000000} />
      </label>
      <div className="hub-table-wrap">
        <table className="hub-table">
          <caption className="hub-table-caption">Break-even customers at your retainer and margin</caption>
          <thead><tr><th>Total spend</th><th>Customers per month</th><th>Customers in total</th></tr></thead>
          <tbody>
            <tr><td>${result.total.toLocaleString("en-US")}</td><td>{result.perMonth.toFixed(1)}</td><td>{result.totalCustomers.toFixed(1)}</td></tr>
          </tbody>
        </table>
      </div>
      <p className="tool-note">Check the math: twelve months at $3,000 total $36,000. With $1,000 profit per customer, break-even is 3 extra customers a month, 36 across the year.</p>
    </div>
  );
}

function NationalSeoServices() {
  return (
    <main className="page-vivid">
      <SampleHero
        breadcrumb={<nav className="hub-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><ArrowRight size={12} aria-hidden="true" /><Link to="/category/seo-services">SEO Services</Link><ArrowRight size={12} aria-hidden="true" /><span aria-current="page">National SEO Services</span></nav>}
        eyebrow="Buyer Guide · 2027"
        title="National SEO Services"
        subcopy="Countrywide campaigns compared by retainer, counted scope, contract term and timeline, so you do not pay national rates for buyers who must be nearby."
        primary={{ label: "Compare Providers", href: "#best" }}
        secondary={{ label: "Budget Helper", href: "#budget" }}
        trust={["Independent guide", "SaaSly USA does not sell SEO services", "No affiliate links on this page"]}
        caption="Head terms, earned links and pipeline reporting. No position is promised."
        chip={{ label: "Prices checked", detail: "Named providers, Nov to Dec 2026" }}
      />
      <PageTools title="National SEO Services" summary="Compare national SEO services by published monthly cost, scope included, contract terms, timelines and national vs local fit." pdfHref="/pdf/national-seo-services-guide.pdf" pdfLabel="Free PDF: National SEO Guide" />

      <section className="container section" aria-label="The short answer">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE SHORT ANSWER</span>
          <h2>What Are <span>National SEO Services?</span></h2>
          <p className="hub-direct-answer">
            National SEO services compete for broad, non-branded
            searches across the United States, using technical health,
            category and guide hubs, earned links and AI answer
            visibility. Late 2026 published floors ran $500 to $5,000 a
            month by scope, with WebFX packages at $2,900 to $9,200.
            SaaSly USA does not sell SEO.</p>
        </div></div>
        <ImageBand
          src="/pages/national-seo-services.webp"
          alt="Glowing map of the United States with light threads connecting city skylines coast to coast above a rising website dashboard at twilight"
          title="Fifty states, one shortlist"
          text="Architecture, buyer-intent hubs and earned citations, measured in qualified leads and revenue instead of ranking screenshots."
          chips={["Broad non-branded keywords", "Earned links only", "No ranking guarantees"]}
        />
        <nav className="hub-toc" aria-label="On this page">
          <a href="#best">Providers Compared</a><a href="#cost">Cost</a>
          <a href="#included">What Is Included</a><a href="#local">National vs Local</a>
          <a href="#timeline">Timeline</a><a href="#choose">How to Choose</a>
          <a href="#budget">Budget Helper</a><a href="#related">Related Guides</a>
          <a href="#faq">FAQ</a>
        </nav>
        <div className="hub-problem-strip glass">
          <div><Wallet size={22} /><strong>$500 to $9,200 a month</strong><span>The spread is scope, from entry to enterprise.</span></div>
          <div><TriangleAlert size={22} /><strong>National price, local buyers</strong><span>Nearby buyers need local work first.</span></div>
          <div><ShieldCheck size={22} /><strong>Guaranteed number one</strong><span>No firm can promise the top position.</span></div>
          <div><PhoneCall size={22} /><strong>Impressions, no pipeline</strong><span>Demand leads and revenue in the report.</span></div>
        </div>
      </section>

      <section className="container section hv-light hv-light-cream" id="best">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">COMPARE BEFORE YOU SIGN</span>
          <h2>Best <span>National SEO Services</span> Compared</h2>
          <p>
            The right choice depends on the size of the fight: a narrow
            entry plan, a mid-size content and links program, or a
            search-only team at scale. SaaSly USA has not bought these
            services and takes no affiliate fee here. Agencies that
            publish best lists often rank themselves first.
          </p>
        </div></div>
        <VividCarousel
          title="Published national SEO plans on this page"
          caption="Published November to December 2026 figures. Confirm the current price, counted scope, term and cancellation terms with each provider."
          items={[
            { name: "Thrive Agency", tag: "Entry SEO from $500 a month", text: "A month-to-month entry point in December 2026 comparisons. Treat the floor as narrow starter scope, not a full countrywide program, and count the deliverables." },
            { name: "Straight North", tag: "From $1,500, most $4,000 to $8,000", text: "Custom plans whose published floor sits well below typical client spend. Ask what the usual budget buys each month." },
            { name: "WebFX", tag: "Packages $2,900 to $9,200", text: "A large full-service team with fixed packages and a six-month commitment in late 2026 comparisons. Confirm the current terms." },
            { name: "Searchbloom", tag: "SEO from $3,000 a month", text: "National, local and ecommerce SEO built on authority, relevance and technology. No lengthy contracts stated; the fee rises with competition and scope." },
            { name: "Victorious", tag: "Programs from $5,000 a month", text: "Search-only programs covering SEO and AI search together, priced by the products or services optimized. One November 2026 guide put the floor near $8,000." },
            { name: "LP Agency and SEO National", tag: "Price not published", text: "Both surface for this search with monthly packages and entrepreneur-led positioning. Neither published an SEO price in the sources checked, so get scope and term in writing." },
          ]}
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">National providers by retainer, term and watch outs</caption>
            <thead><tr><th>Provider</th><th>Published figure</th><th>What it can buy</th><th>Watch out</th><th>Source and date</th></tr></thead>
            <tbody>
              <tr><td>Thrive Agency</td><td>Entry SEO from $500 a month</td><td>Narrow starter scope, month-to-month</td><td>Not a full national program at the floor</td><td>National guides checked Dec 2026</td></tr>
              <tr><td>Straight North</td><td>From $1,500, most $4,000 to $8,000</td><td>Custom mid-size program</td><td>Floor is below typical spend</td><td>National guide checked Dec 2026</td></tr>
              <tr><td>WebFX</td><td>Packages $2,900 to $9,200 a month</td><td>Fixed package scope, large team</td><td>Six-month commitment listed</td><td>Comparisons checked Nov to Dec 2026</td></tr>
              <tr><td>Searchbloom</td><td>SEO from $3,000 a month</td><td>Technical, content, links, analyst</td><td>Custom scope; counts not published</td><td>Pricing guides Tekenza, Velavix and SapphireKit, read Dec 21 to 28, 2026; confirm on vendor site</td></tr>
              <tr><td>Victorious</td><td>From $5,000 a month</td><td>Search-only SEO plus AI search</td><td>One guide said about $8,000; confirm</td><td>Guides checked Nov to Dec 2026</td></tr>
            </tbody>
          </table>
        </div>
        <InlineQuestions items={[
          { question: "How much do national SEO services cost?", answer: "Late 2026 floors ran $500 for entry scope to $5,000 for search-only programs. Most national buyers compare $2,900 to $5,000 plans on counted scope." },
          { question: "What do national SEO services include?", answer: "Architecture and indexation fixes, intent-led hubs, internal linking, earned links through digital PR, AI answer structure and pipeline reporting." },
          { question: "How long do national SEO services take?", answer: "Repairs can signal within weeks. Judge traction across three to six months and authority across six to twelve months or more." },
        ]} />
      </section>

      <section className="container section" id="cost">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">SOURCED COSTS</span>
          <h2>National SEO Services <span>Cost</span> Compared</h2>
          <p>
            The retainer follows competition, catalog size and how much
            content and link earning happens each month. The chart uses
            published entry figures from late 2026. A floor is an asking
            price, not evidence of scope.
          </p>
        </div></div>
        <BarChart
          title="Published national SEO entry prices per month"
          note="Entry monthly figures, Nov to Dec 2026"
          rows={[
            { label: "Thrive Agency entry", value: 500, display: "$500" },
            { label: "Straight North from", value: 1500, display: "$1,500" },
            { label: "WebFX package from", value: 2900, display: "$2,900" },
            { label: "Searchbloom SEO from", value: 3000, display: "$3,000" },
            { label: "Victorious from", value: 5000, display: "$5,000" },
          ]}
          caption="Entry figures only; typical national spend is often higher. Guides disagree on the Victorious floor, $5,000 versus about $8,000, so confirm price and scope."
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">Yearly totals and survey context, limits shown</caption>
            <thead><tr><th>Source</th><th>Figure</th><th>What it measures</th><th>Limit</th></tr></thead>
            <tbody>
              <tr><td>Thrive entry floor</td><td>$500 a month, $6,000 a year</td><td>Narrow starter scope</td><td>Not full national scope</td></tr>
              <tr><td>Searchbloom floor</td><td>$3,000 a month, $36,000 a year</td><td>Custom national program floor</td><td>Deliverable counts not published</td></tr>
              <tr><td>Victorious floor</td><td>$5,000 a month, $60,000 a year</td><td>Search-only program floor</td><td>One guide said about $8,000</td></tr>
              <tr><td>Ahrefs survey, 439 providers</td><td>Most common $501 to $1,000, average $2,917</td><td>Provider-reported retainers, all scopes</td><td>Global survey, not national only</td></tr>
            </tbody>
          </table>
        </div>
        <p className="copy-body">
          Floors differ because the national work behind them differs.
          Get deliverables counted in pages, fixes and outreach, with
          term, ownership and cancellation settled in writing first.
        </p>
        <InlineQuestions items={[
          { question: "How much do SEO services usually cost?", answer: "In the Ahrefs survey the common band was $501 to $1,000 and the average $2,917 across 439 providers. National scope usually sits above that." },
          { question: "Is national SEO worth it for a small business?", answer: "A $3,000 retainer at $1,000 profit per customer needs three extra customers a month to break even. Test your margin in the helper below." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="included">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">WHAT GOOD WORK LOOKS LIKE</span>
          <h2>What National SEO Services <span>Include</span></h2>
          <p>
            Four inspectable workstreams carry a national campaign:
            technical health, content matched to intent, earned
            authority and AI answer visibility, with branch signals
            layered in where locations exist.
          </p>
        </div></div>
        <GradientCards cols={4} items={[
          [Search, "Technical SEO", "Crawl and indexation, speed, mobile rendering, architecture, structured data and migration safeguards, all change-logged."],
          [FileText, "Content and keywords", "Head terms and long-tail intent mapped to category, product and guide hubs, refreshed on a cycle."],
          [Star, "Authority and links", "Digital PR and outreach that earn citations from relevant, trafficked sites, with examples shared."],
          [Globe2, "AI answer visibility", "Named entities, sourced facts and structured hubs so AI answers can cite you beside classic rankings."],
        ]} />
        <FlowSteps
          title="The first ninety days, countrywide"
          note="Inspectable work, month by month"
          steps={[
            [ClipboardList, "Baseline audit", "Technical state, content, links and national rivals"],
            [Compass, "Intent map", "Buyer questions across states matched to your hubs"],
            [FileText, "Fix and publish", "Architecture repairs plus category and guide pages"],
            [Star, "Earn authority", "Outreach and PR, with link examples shared"],
            [PhoneCall, "Count pipeline", "Qualified leads and revenue over impressions"],
          ]}
          caption="Countrywide progress appears in the work log before it appears in rankings. Ask to see both monthly."
        />
      </section>

      <section className="container section" id="local">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">SCOPE FIRST</span>
          <h2>National SEO vs <span>Local SEO</span></h2>
          <p>
            The costly error is scope, not effort: national rates spent
            on buyers who must be nearby, or town tactics used for a
            product that ships anywhere. Map where revenue can come from
            before comparing agencies.
          </p>
        </div></div>
        <SplitPanel
          goodTitle="National SEO fits when"
          good={["Customers buy online or you ship to every state", "Broad non-branded searches drive the pipeline", "National brands and marketplaces are the rivals", "Hubs and earned links can compound over time", "Organic sessions are traced through to revenue"]}
          badTitle="Start local instead when"
          bad={["Buyers must visit you, or you travel to them", "The map pack and reviews decide the call", "One town or service area brings most revenue", "The retainer needs customers you cannot serve", "Your profile still shows wrong hours or categories"]}
        />
        <div className="hub-two-cards copy-gap">
          <article className="glass hub-check-card">
            <h3>Worked Example: Mid-Size Program</h3>
            <p>Example only. Twelve months at $3,000 total $36,000. At $1,000 profit per customer, 36 extra customers across the year cover the program.</p>
          </article>
          <article className="glass hub-check-card">
            <h3>Worked Example: Search-Only Program</h3>
            <p>Example only. A search-only program at $5,000 a month totals $60,000 a year. At $2,500 profit per customer, two extra customers a month break even.</p>
          </article>
        </div>
        <InlineQuestions items={[
          { question: "What is the difference between national SEO and local SEO?", answer: "Local wins the map and town searches; national wins broad countrywide searches on authority and depth. Match the scope to where buyers sit." },
          { question: "Can a beginner do national SEO on their own?", answer: "The basics, yes: helpful hubs, internal links and accurate profiles. Competitive head terms need technical depth and link earning beyond one person." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-cream" id="timeline">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">TIMELINE AND PROOF</span>
          <h2>National SEO <span>Results Timeline</span></h2>
          <p>
            With AI answers absorbing clicks, owners ask if national SEO
            still earns its retainer. Repairs show early, authority
            compounds, and sourced hubs are what get ranked and cited.
            Judge the work monthly and customers quarterly.
          </p>
        </div></div>
        <GradientCards cols={3} items={[
          [BadgeCheck, "Weeks: foundations", "Indexation, architecture, speed and hub repairs. Early signals, not proof yet."],
          [Building2, "Months 3 to 6: traction", "Hubs indexed, internal links strengthened, first earned citations and qualified national traffic."],
          [PhoneCall, "Months 6 to 12: authority", "Non-branded growth set against break-even customers, then scale, hold or stop."],
        ]} />
        <p className="copy-body">
          Google warns that nobody can guarantee the top ranking and
          to distrust claims of a special relationship with Google.
          You remain responsible for any firm you hire, so its methods
          belong in the contract.
        </p>
      </section>

      <section className="container section" id="choose">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">CHOOSE WELL</span>
          <h2>How to Choose <span>National SEO Services</span></h2>
          <p>
            Put identical national questions to each finalist and compare
            the written replies. Reject guaranteed positions, secret
            methods and any retainer that will not count its monthly work.
          </p>
        </div></div>
        <ChecklistPanel title="Questions to ask before you sign" items={[
          "Can I see case studies in my business model, with pipeline, not rank screenshots?",
          "Which pages, technical fixes and outreach tasks happen each month, counted how?",
          "Who writes, fact-checks and approves the hubs, including AI-assisted drafts?",
          "How are links earned, and can I see anonymized examples from trafficked sites?",
          "Are the site, analytics, Search Console and branch profiles in my name?",
          "What term, cancellation notice and exit handover apply to the retainer?",
          "How does reporting trace organic sessions to pipeline and revenue?",
          "On exit or replatforming, what happens to hubs, links and data?",
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="budget">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">FREE WORKING HELPER</span>
          <h2>National SEO <span>Budget Helper</span></h2>
          <p>Set the retainer against your judging window and customer margin first.</p>
        </div></div>
        <BudgetHelper />
      </section>

      <section className="container section" id="related" aria-label="Related guides">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">KEEP READING</span>
          <h2>Related <span>SEO Services Guides</span></h2>
          <p>Compare Denver, local scope and international expansion before you hire.</p>
        </div></div>
        <div className="tool-related-grid">
          <Link to="/denver-seo-services" className="glass hub-related-card"><Scale size={24} /><h3>Denver SEO Services</h3><p>Denver providers compared by entry tier, contract totals and exact monthly work.</p><span className="text-link">Compare Denver providers <ArrowRight size={15} /></span></Link>
          <Link to="/seo-services-near-me" className="glass hub-related-card"><MapPin size={24} /><h3>SEO Services Near Me</h3><p>Local provider choice compared by map pack, published cost and contract terms.</p><span className="text-link">Compare local options <ArrowRight size={15} /></span></Link>
          <Link to="/affordable-local-seo-services" className="glass hub-related-card"><Wallet size={24} /><h3>Affordable Local SEO Services</h3><p>Local budget tiers by monthly cost, named work and contract terms, if national scope is too much.</p><span className="text-link">Compare budget tiers <ArrowRight size={15} /></span></Link>
          <Link to="/international-seo-services" className="glass hub-related-card"><ShieldCheck size={24} /><h3>International SEO Services</h3><p>Multi-market SEO compared by hreflang, localization cost and market entry scope.</p><span className="text-link">Compare international plans <ArrowRight size={15} /></span></Link>
        </div>
      </section>

      <section className="container section hv-light hv-light-sky" id="faq" aria-label="Frequently asked questions">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">QUESTIONS, ANSWERED</span>
          <h2>National SEO Services <span>FAQ</span></h2>
        </div></div>
        <div className="faq-list">
          {faqs.map((f) => (
            <details className="glass faq-item" key={f.question}>
              <summary>{f.question}</summary><p>{f.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="container">
        <div className="final-cta">
          <span className="eyebrow">RANK NATIONWIDE, PAY FOR PROOF</span>
          <h2>National SEO Services<br /><span>Cost and Provider Comparison</span></h2>
          <p>Choose the firm whose national scope you can inspect, then judge it on pipeline.</p>
          <a href="#budget" className="button primary">Check Your Budget <ArrowRight size={18} /></a>
          <div className="cta-orbit" aria-hidden="true" />
        </div>
        <DisclosureNote />
      </section>
      <MascotChat pageTitle="National SEO Services" summary="Compare national SEO services by published monthly cost, scope included, contract terms, timelines and national vs local fit." faqs={faqs} />
    </main>
  );
}
