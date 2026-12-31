import { createFileRoute, Link } from "@tanstack/react-router";
import { numericFieldProps, parseNumericField } from "@/lib/numeric-field";
import { NumericFieldNote } from "@/components/saasly/numeric-note";
import { useMemo, useState } from "react";
import {
  ArrowRight, BadgeCheck, ClipboardList, Compass, FileText, Link2,
  MapPin, Scale, Search, ShieldCheck, Sparkles, TriangleAlert, Wallet, Wrench,
} from "lucide-react";
import { SampleHero } from "@/components/saasly/hero";
import { ImageBand } from "@/components/saasly/home-visuals";
import {
  BarChart, ChecklistPanel, FlowSteps, GradientCards, SplitPanel, VividCarousel,
} from "@/components/saasly/page-visuals";
import { MascotChat, PageTools } from "@/components/saasly/value-stack";
import { DisclosureNote } from "@/components/saasly/site";
import { breadcrumbSchema, faqSchema, jsonLdScript, pageHead } from "@/lib/catalog";

// Primary keyword: services seo. SaaSly USA does not sell SEO services.
// Independent buying guide. Prices are named survey and vendor figures
// checked December 2026. No price taken from an AI Overview.
const faqs = [
  { question: "What are SEO services?", answer: "Ongoing or project based work that helps a website earn organic search traffic and leads: technical fixes, on-page content, local listings and authority building. Good scope names deliverables each month, who owns the accounts, and how calls or sales are tracked." },
  { question: "What are the three types of SEO services?", answer: "The classic three are technical SEO, on-page SEO and off-page SEO. Local SEO and AI search visibility now sit beside them for most businesses, because map results and AI answers send real customers too." },
  { question: "What are the typical services included in SEO services?", answer: "An audit, keyword and page mapping, technical fixes, service and location pages, internal linking, Google Business Profile work, citations and reviews, authority links and brand mentions, plus reporting tied to leads. Ask for counted deliverables, not activity words." },
  { question: "How much should I pay for SEO services?", answer: "The Ahrefs survey of 439 providers puts the average at $2,917 a month, agencies at $3,209 and freelancers near $1,349, while the most common retainer is $501 to $1,000. Local work averages $1,557. Scope and competition move the real quote." },
  { question: "What is the best SEO service?", answer: "Best depends on market and budget. Coalition Technologies publishes average prices by campaign type from $1,000 a month for neighborhood local work, Thrive starts at $500 month to month, and GoDaddy bundles a basic SEO tool from $21.99 a month. SaaSly USA has not bought these services." },
  { question: "What are the best SEO services in the USA?", answer: "Compare published pricing, counted deliverables, contract terms and lead reporting before brand size. A national agency suits competitive national or ecommerce markets. A local specialist or freelancer often fits one city better and costs less." },
  { question: "Can ChatGPT do my SEO?", answer: "AI can draft content, summarize audits and speed research, but it cannot own your accounts, verify facts, earn real links or answer for a ranking drop. Unchecked bulk AI content is a common reason owners fire agencies. Human checking stays essential." },
  { question: "Is SEO dead or evolving in 2027?", answer: "Evolving. Search engines still send buyers, and AI answers now sit above many results, so pages must be crawlable, clear, cited and useful enough to be quoted. The work widened from keywords alone to entities, reviews, brand mentions and direct answers." },
  { question: "What is replacing SEO?", answer: "Nothing has replaced it. AI search, video, maps and social discovery take a growing share of attention, so strong programs cover organic pages, local profiles and AI visibility together instead of betting on one surface." },
  { question: "Can I do SEO by myself?", answer: "Yes, starting with Google Search Central guidance, Search Console, a complete Google Business Profile, clear service pages and reviews. DIY costs time more than money. Hire help when technical debt, competition or content volume outgrows your hours." },
  { question: "Can a beginner do SEO?", answer: "A beginner can learn the fundamentals and fix basics safely: titles, headings, internal links, profile details and helpful pages. Migrations, penalty recovery and competitive link building are where beginners should get experienced help first." },
  { question: "Can I learn SEO in 3 months?", answer: "Three months is enough to learn the core and ship real improvements on one site. Judgment about competition, content quality and link risk takes longer, and results from the work itself usually need four to six months or more to compound." },
  { question: "What are some common SEO mistakes?", answer: "Chasing guaranteed rankings, buying opaque link packages, publishing bulk unchecked AI articles, reporting impressions instead of calls, locking into a year contract, and letting an agency own your domain, profile or analytics. Google warns no one can guarantee number one." },
  { question: "How long do SEO services take to work?", answer: "Profile and technical fixes can show in weeks. Competitive rankings and lead growth usually need four to six months or longer, which is why month to month terms with counted monthly deliverables protect you better than promises." },
  { question: "How do I choose services SEO providers?", answer: "Ask what ships each month, which pages change, how leads are attributed, who owns every account, what links will be built and shown, and how you exit. Compare written answers across providers before price." },
];

export const Route = createFileRoute("/services-seo")({
  head: () => ({
    ...pageHead(
      "Services SEO: Types and Cost 2027",
      "Services SEO explained: types of SEO services, what is included, sourced monthly cost, DIY versus agency and vetting questions before you hire.",
      "/services-seo",
    ),
    scripts: [
      jsonLdScript(breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "SEO Services", path: "/category/seo-services" },
        { name: "Services SEO", path: "/services-seo" },
      ])),
      jsonLdScript(faqSchema(faqs)),
      jsonLdScript({
        "@context": "https://schema.org", "@type": "ItemList",
        name: "Types of SEO services",
        itemListElement: [
          "Technical SEO services",
          "On-page SEO services",
          "Local SEO services",
          "Off-page SEO services",
          "AI search visibility services",
        ].map((name, i) => ({ "@type": "ListItem", position: i + 1, name })),
      }),
    ],
  }),
  component: ServicesSeo,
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
  const [feeText, setFeeText] = useState("1000"); const fee = parseNumericField(feeText, 0, 100000);
  const [profitText, setProfitText] = useState("250"); const profit = parseNumericField(profitText, 1, 100000);
  const result = useMemo(() => {
    const exact = profit > 0 ? fee / profit : 0;
    return { exact, customers: Math.ceil(exact), yearly: fee * 12 };
  }, [fee, profit]);
  return (
    <div className="glass copy-widget">
      <h3 className="copy-widget-title">SEO Break-Even Helper</h3>
      <p>Enter a monthly fee and profit per new customer. The helper shows how many extra customers a month must come from search for the fee to pay for itself.</p>
      <label>Monthly fee in dollars
        <input {...numericFieldProps(feeText, setFeeText)} /><NumericFieldNote text={feeText} min={0} max={100000} />
      </label>
      <label>Profit per customer in dollars
        <input {...numericFieldProps(profitText, setProfitText)} /><NumericFieldNote text={profitText} min={1} max={100000} />
      </label>
      <p className="tool-note">
        At ${fee.toLocaleString("en-US")} a month and ${profit.toLocaleString("en-US")} profit per customer,
        you need {result.exact.toFixed(1)} customers a month, so {result.customers} whole customers,
        and the fee totals ${result.yearly.toLocaleString("en-US")} a year.
      </p>
      <p className="tool-note">Worked check: $1,000 at $250 profit needs 4 customers a month and $12,000 a year. The survey average fee of $2,917 needs 11.7, so 12 customers a month, and $35,004 a year.</p>
    </div>
  );
}

function ServicesSeo() {
  return (
    <main className="page-vivid">
      <SampleHero
        breadcrumb={<nav className="hub-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><ArrowRight size={12} aria-hidden="true" /><span aria-current="page">Services SEO</span></nav>}
        eyebrow="Service Guide · 2027"
        title="Services SEO"
        subcopy="Types of SEO services, what is included, sourced monthly cost and the vetting questions that separate counted work from glossy reports."
        primary={{ label: "Compare Types and Cost", href: "#cost" }}
        secondary={{ label: "Check Break-Even Math", href: "#budget" }}
        trust={["Independent guide", "SaaSly USA does not sell SEO services", "No affiliate links on this page"]}
        caption="Technical, on-page, local, authority, AI visibility."
        chip={{ label: "Prices checked", detail: "Named sources, Dec 2026" }}
      />
      <PageTools title="Services SEO" summary="Services SEO explained: types of SEO services, what is included, sourced monthly cost, DIY versus agency and vetting questions before you hire." pdfHref="/pdf/services-seo-guide.pdf" pdfLabel="Free PDF: Services SEO Guide" />

      <section className="container section" aria-label="The short answer">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE SHORT ANSWER</span>
          <h2>What Are <span>Services SEO</span> and SEO Services?</h2>
          <p className="hub-direct-answer">
            Services SEO means the same work most buyers call SEO
            services: ongoing or project based optimization covering
            technical fixes, on-page content, local listings and
            authority building, designed to earn a website more organic
            search traffic and leads. Most providers bill monthly, and
            gains usually need four to six months or longer to compound.
          </p>
        </div></div>
        <ImageBand
          src="/pages/services-seo.webp"
          alt="Glowing search dashboard with rising traffic chart, map pin and checklist panels"
          title="Counted work, tracked to leads"
          text="Pages changed, profile work done, links shown and calls tracked. That is the report that matters."
          chips={["Deliverables counted monthly", "Accounts owned by you", "No ranking guarantees"]}
        />
        <nav className="hub-toc" aria-label="On this page">
          <a href="#types">Types</a><a href="#included">What Is Included</a>
          <a href="#cost">Cost</a><a href="#buy">Ways to Buy</a>
          <a href="#choose">How to Choose</a><a href="#budget">Break-Even Helper</a>
          <a href="#related">Related Guides</a><a href="#faq">FAQ</a>
        </nav>
        <div className="hub-problem-strip glass">
          <div><TriangleAlert size={22} /><strong>Guaranteed number one</strong><span>Google says no one can promise it.</span></div>
          <div><FileText size={22} /><strong>Reports, no calls</strong><span>Impressions up, phone silent.</span></div>
          <div><Link2 size={22} /><strong>Hidden link packages</strong><span>Links you are not allowed to see.</span></div>
          <div><ShieldCheck size={22} /><strong>Agency owns accounts</strong><span>Domain, profile and data held hostage.</span></div>
        </div>
      </section>

      <section className="container section hv-light hv-light-cream" id="types">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE TYPES</span>
          <h2>Types of <span>SEO Services</span> Explained</h2>
          <p>
            The classic three types are technical, on-page and off-page.
            Local and AI search visibility now belong in the same plan
            for most businesses, because customers arrive from maps and
            AI answers as well as blue links.
          </p>
        </div></div>
        <VividCarousel
          title="SEO service types on this page"
          caption="Match the type to the problem. A slow, broken site needs technical work before content. A local business needs profile and reviews before national links."
          items={[
            { name: "Technical SEO", tag: "Crawl, index, speed", text: "Canonicalization, site architecture, structured data, speed and indexation fixes so search engines can find and trust pages." },
            { name: "On-Page SEO", tag: "Pages that answer", text: "Keyword mapping, titles, headings, service and location pages, internal linking and content that matches buyer intent." },
            { name: "Local SEO", tag: "Maps and reviews", text: "Google Business Profile, citations, review workflows and service-area pages for calls from nearby customers." },
            { name: "Off-Page SEO", tag: "Authority earned", text: "Digital PR, relevant links and brand mentions that other sites choose to give. Opaque packages are the risk." },
            { name: "AI Search Visibility", tag: "Answers that cite you", text: "Clear direct answers, entities and citations so AI overviews and assistants can quote your pages accurately." },
            { name: "Ecommerce SEO", tag: "Catalog architecture", text: "Category and product page systems, filters, faceted navigation and reviews at catalog scale." },
            { name: "Professional Services SEO", tag: "Trust led buying", text: "Expertise pages, credentials, case evidence and local proof for firms where trust decides the shortlist." },
            { name: "Outreach Services SEO", tag: "Links with receipts", text: "Prospecting and placement work. Demand the actual URLs, relevance and placement terms in writing." },
          ]}
        />
        <GradientCards cols={4} items={[
          [Wrench, "Technical First", "If pages cannot be crawled or indexed, content and links cannot save them. Audit before retainer."],
          [Search, "Intent Before Volume", "One page per buyer question, mapped to services you actually sell in places you actually serve."],
          [MapPin, "Local Proof", "Profile, reviews, photos and service pages win the map pack where urgent buyers choose."],
          [Sparkles, "AI Ready Answers", "Direct answers, named sources and clean structure help AI systems cite the right page."],
        ]} />
        <InlineQuestions items={[
          { question: "What are the three types of SEO services?", answer: "Technical, on-page and off-page, with local and AI visibility now beside them for most businesses." },
          { question: "What is professional services SEO?", answer: "SEO for firms where trust decides buying: expertise, credentials, case evidence and local proof pages." },
          { question: "Is SEO dead or evolving in 2027?", answer: "Evolving. Organic pages, maps and AI answers now share the work of sending customers." },
        ]} />
      </section>

      <section className="container section" id="included">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">COUNTED SCOPE</span>
          <h2>What Does <span>Services SEO</span> Include Each Month?</h2>
          <p>
            A real retainer ships visible work every month. Ask for the
            counted list before you sign: pages changed, articles
            published, profile updates, links placed and shown, and how
            calls, bookings or pipeline are attributed.
          </p>
        </div></div>
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">Included work worth paying for, and filler to refuse</caption>
            <thead><tr><th>Area</th><th>Counted deliverable</th><th>Filler version</th></tr></thead>
            <tbody>
              <tr><td>Technical</td><td>Named tickets shipped: indexation, canonicals, speed, schema</td><td>A template audit PDF with a logo</td></tr>
              <tr><td>Content</td><td>Service pages and articles with expert input, edited and internal linked</td><td>Bulk unchecked AI posts by the dozen</td></tr>
              <tr><td>Local</td><td>Profile updates, review replies, citations fixed, call tracking</td><td>Five hundred directory submissions</td></tr>
              <tr><td>Authority</td><td>Relevant placements with URLs shown and terms stated</td><td>Secret links and private blog networks</td></tr>
              <tr><td>Reporting</td><td>Leads, revenue pages, Search Console queries, work log</td><td>Visibility scores and impressions only</td></tr>
            </tbody>
          </table>
        </div>
        <SplitPanel
          goodTitle="SEO service that earns its fee"
          good={["Deliverables counted and dated each month", "You own domain, profile, analytics and Search Console", "Links and placements shown with URLs", "Reports lead with calls, bookings and revenue pages", "Month to month or short notice exit"]}
          badTitle="SEO service to walk away from"
          bad={["Guaranteed number one ranking or AI mention", "Vague optimization with no page list", "Long lock in with heavy exit terms", "Bulk AI content with no expert checking", "Agency controls every account in its own name"]}
        />
      </section>

      <section className="container section hv-light hv-light-sky" id="cost">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">SOURCED COSTS</span>
          <h2>How Much Does <span>Services SEO</span> Cost?</h2>
          <p>
            Published prices differ because scope differs. A neighborhood
            local program and a national ecommerce campaign are
            different products sharing one label, so compare your
            market band, not a headline average.
          </p>
        </div></div>
        <BarChart
          title="Monthly SEO cost benchmarks checked December 2026"
          note="Dollars a month, named sources"
          rows={[
            { label: "Most common retainer top, Ahrefs survey", value: 1000, display: "$1,000" },
            { label: "Local average, Ahrefs survey", value: 1557, display: "$1,557" },
            { label: "All provider average, Ahrefs survey", value: 2917, display: "$2,917" },
            { label: "Agency average, Ahrefs survey", value: 3209, display: "$3,209" },
            { label: "Coalition ecommerce average", value: 3800, display: "$3,800" },
          ]}
          caption="Ahrefs survey of 439 providers, published December 2023, article updated August 2024, checked again December 2026; treat figures as survey data from publication, not a 2026 poll. Coalition Technologies figures are published campaign averages, not quotes."
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">What named sources say, with price differences shown</caption>
            <thead><tr><th>Source</th><th>Figure</th><th>What it means</th></tr></thead>
            <tbody>
              <tr><td>Ahrefs survey, 439 providers, updated Aug 2024</td><td>Average $2,917/mo; most common $501 to $1,000; hourly average $111; project $2,501 to $5,000</td><td>Sellers reporting their own prices, averages pulled up by large agencies</td></tr>
              <tr><td>Backlinko survey, 300+ professionals, updated Dec 29, 2025</td><td>Average retainer $1,000 to $2,500/mo; largest US/UK/Australia tier $2,501 to $5,000 at 34 percent</td><td>Scope differs by sample; both ranges shown</td></tr>
              <tr><td>Coalition Technologies pricing page, Dec 2026</td><td>Averages $1,000 local to $4,700 restricted industries</td><td>Campaign averages by type, final scope quoted</td></tr>
              <tr><td>Thrive and Boostability, checked Dec 2026</td><td>From $500 month to month; local starter $299</td><td>Packaged entry scope, counted deliverables decide value</td></tr>
              <tr><td>GoDaddy, December 2026 prices</td><td>SEO tool bundled from $21.99/mo; managed service quoted, no flat price</td><td>Tool access is not a managed program. Older $4.99 to $19.99 package prices look stale</td></tr>
            </tbody>
          </table>
        </div>
        <p className="copy-body">
          Freelancer averages sit near $1,349 a month in the same Ahrefs
          survey, with guides differing by a dollar on rounding, and
          consultants near $3,250. Pay for counted scope in your market,
          not for the average of everybody else.
        </p>
        <InlineQuestions items={[
          { question: "How much should I pay for SEO services?", answer: "Most common retainer $501 to $1,000, local average $1,557, agency average $3,209 in the Ahrefs survey. Match scope to market." },
          { question: "What is the best SEO service?", answer: "The one with published pricing, counted deliverables, your accounts in your name and lead reporting. Brand size alone proves little." },
        ]} />
      </section>

      <section className="container section" id="buy">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">WAYS TO BUY</span>
          <h2>DIY, Freelancer, Agency or <span>Managed SEO Service</span>?</h2>
          <p>
            Budget lean retainers fit smaller sites and tighter service
            areas. Mid-market agencies fit sprint testing, catalog
            architecture and AI search coverage. Full-service teams fit
            month to month work with technical and creative support.
            DIY fits owners with hours and a simple local market.
          </p>
        </div></div>
        <FlowSteps
          title="A safe first ninety days"
          note="Proof before scale"
          steps={[
            [ClipboardList, "Audit and map", "Technical issues, pages, competitors"],
            [Wrench, "Fix the base", "Indexation, speed, profile, tracking"],
            [Search, "Ship money pages", "Services, locations, direct answers"],
            [Link2, "Earn authority", "Relevant mentions, URLs shown"],
            [BadgeCheck, "Judge by leads", "Calls and pipeline, then scale or exit"],
          ]}
          caption="SEO earns a bigger retainer with shipped work and lead movement, not with a longer contract."
        />
        <GradientCards cols={3} items={[
          [Compass, "Do It Yourself", "Search Console, profile, service pages and reviews. Costs time, teaches judgment, fits simple local markets."],
          [Wallet, "Freelancer or Consultant", "One specialist for audits, pages or strategy. You keep ownership and ship or hire the implementation."],
          [Scale, "Agency or Managed Service", "Team scope for technical, content, local and authority together. Demand counted deliverables and exit terms."],
        ]} />
        <InlineQuestions items={[
          { question: "Can ChatGPT do my SEO?", answer: "It can draft and summarize. It cannot own accounts, verify facts or earn links. Human checking stays essential." },
          { question: "Can I learn SEO in 3 months?", answer: "Core skills yes, on one real site. Competitive judgment and results take longer to compound." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-cream" id="choose">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">CHOOSE WELL</span>
          <h2>How to Choose <span>Services SEO</span> Providers</h2>
          <p>
            Google hiring guidance is blunt: no one can guarantee a
            number one ranking, beware special relationship claims, and
            be wary of unsolicited SEO email. Ask every provider the
            same questions and compare written answers.
          </p>
        </div></div>
        <ChecklistPanel title="Questions to ask before you hire" items={[
          "What exactly ships in month one, and what will I see in the report?",
          "Which pages will change, and who writes and checks the content?",
          "How are calls, bookings or qualified pipeline attributed to search?",
          "Do I own the domain, website, profile, analytics and Search Console?",
          "Which links will you build, and will you show me every URL?",
          "What technical fixes are included, and who ships code changes?",
          "What are the contract length, notice period and exit terms?",
          "What happens to content, links and data if we part ways?",
        ]} />
      </section>

      <section className="container section" id="budget">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">FREE WORKING HELPER</span>
          <h2>Services SEO <span>Break-Even Helper</span></h2>
          <p>Test any quote against profit per customer before you sign.</p>
        </div></div>
        <BudgetHelper />
      </section>

      <section className="container section" id="related" aria-label="Related guides">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">KEEP READING</span>
          <h2>Related <span>SEO Service Guides</span></h2>
          <p>Compare affordable scope, consultants and website design next.</p>
        </div></div>
        <div className="tool-related-grid">
          <Link to="/website-design-and-seo-services" className="glass hub-related-card"><ClipboardList size={24} /><h3>Website Design and SEO Services</h3><p>Build cost, monthly packages, ownership and redesign safety compared before you hire.</p><span className="text-link">Compare design and SEO <ArrowRight size={15} /></span></Link>
          <Link to="/affordable-seo-services" className="glass hub-related-card"><Wallet size={24} /><h3>Affordable SEO Services</h3><p>Counted scope per tier compared by monthly price.</p><span className="text-link">Compare tiers <ArrowRight size={15} /></span></Link>
          <Link to="/seo-consultant-services" className="glass hub-related-card"><Compass size={24} /><h3>SEO Consultant Services</h3><p>Consultants compared by cost, scope and who ships work.</p><span className="text-link">Compare consultants <ArrowRight size={15} /></span></Link>
          <Link to="/white-hat-seo-services" className="glass hub-related-card"><ShieldCheck size={24} /><h3>White Hat SEO Services</h3><p>Safe methods, risky shortcuts and how to tell them apart.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
        </div>
      </section>

      <section className="container section hv-light hv-light-sky" id="faq" aria-label="Frequently asked questions">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">QUESTIONS, ANSWERED</span>
          <h2>Services SEO <span>FAQ</span></h2>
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
          <span className="eyebrow">COUNTED WORK, YOUR ACCOUNTS, LEAD REPORTING</span>
          <h2>Services SEO<br /><span>Types, Cost and Vetting Comparison</span></h2>
          <p>Buy deliverables you can see, on accounts you own, judged by customers who arrive.</p>
          <a href="#budget" className="button primary">Check Break-Even Math <ArrowRight size={18} /></a>
          <div className="cta-orbit" aria-hidden="true" />
        </div>
        <DisclosureNote />
      </section>
      <MascotChat pageTitle="Services SEO" summary="Services SEO explained: types of SEO services, what is included, sourced monthly cost, DIY versus agency and vetting questions before you hire." faqs={faqs} />
    </main>
  );
}
