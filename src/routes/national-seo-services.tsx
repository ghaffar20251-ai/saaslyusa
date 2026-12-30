import { createFileRoute, Link } from "@tanstack/react-router";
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
  { question: "What are national SEO services?", answer: "National SEO services help a business rank for broad, non-branded keywords across the whole country, not one town. The work is technical health, content hubs, earned links and AI answer visibility, measured in qualified traffic, leads and revenue." },
  { question: "What do national SEO services include?", answer: "A complete program covers a technical audit and fixes, keyword and intent mapping, category and content hubs, internal linking, digital PR and earned links, structured data and entity work for AI answers, hybrid local signals if you have branches, and reporting tied to pipeline." },
  { question: "How much do national SEO services cost?", answer: "Published floors read in late 2026 run from $500 a month for a narrow Thrive entry plan to $3,000 at Searchbloom and from $5,000 at Victorious. WebFX packages were $2,900 to $9,200. Floors buy very different scope, so compare exact monthly work, term and ownership." },
  { question: "How much do SEO services usually cost?", answer: "In the Ahrefs survey of 439 providers worldwide, the most common retainer band was $501 to $1,000 a month and the average was $2,917, pulled up by large retainers. National programs usually sit above that survey because content and link earning at country scale cost more." },
  { question: "What is the difference between national SEO and local SEO?", answer: "Local SEO wins the map and town searches through your Google Business Profile, reviews and location pages. National SEO wins broad searches across the country through authority, content depth and technical health. If buyers must be near you, start local; if you ship or sell online nationwide, go national." },
  { question: "How long do national SEO services take to show results?", answer: "Technical and page fixes can show early signals in weeks. Competitive national keywords usually need three to six months for real traction and six to twelve months or more to build strong authority. Judge work monthly and customers quarterly." },
  { question: "Is national SEO worth it for a small business?", answer: "Only if customers across the country can buy from you and one customer is worth enough. At $3,000 a month and $1,000 profit per customer, you need three extra customers a month to break even. A local business usually gets more from local SEO first." },
  { question: "What are the top SEO services in the USA?", answer: "There is no single best list, and agencies that publish rankings often rank themselves first. Compare published price, scope, contract term, case studies in your business model and reporting quality. This page compares Thrive, Straight North, WebFX, Searchbloom and Victorious on those fields." },
  { question: "Which SEO company is best?", answer: "The best company is the one whose written scope fits your market and budget, shows link examples from relevant sites, lets you own your accounts and data, and reports leads and revenue. Walk away from guaranteed number one rankings; Google says nobody can guarantee that." },
  { question: "What do SEO services do?", answer: "They make your site easier to crawl, understand and trust: fixing technical problems, building pages that answer buyer questions, earning citations and links, and measuring which searches become customers. Good work is inspectable every month." },
  { question: "Can ChatGPT do SEO?", answer: "AI tools can draft, summarise and spot patterns, but they cannot own strategy, verify facts or earn trust for you. National programs now also structure entities and sourced facts so AI answers can cite you. Human review and real value are the safeguard." },
  { question: "Is AI replacing SEO?", answer: "AI answers are changing how results look, so clear entities, sourced facts and genuinely helpful pages matter more, not less. Businesses still need to be found, cited and chosen, in classic rankings and AI answers together." },
  { question: "Is SEO still a thing in 2027?", answer: "Yes. Search still starts most buying journeys, and AI answers pull from the same crawlable, trusted, well structured pages. What is fading is thin content made only to rank. Helpful pages with real evidence are the durable play." },
  { question: "Can a beginner do national SEO on their own?", answer: "A beginner can fix profile accuracy, publish helpful buyer answers and clean up internal links. National competition usually needs technical depth, content volume and link earning beyond one person, so hire for those parts and keep ownership either way." },
  { question: "How do I choose a national SEO provider?", answer: "Ask for case studies in your model, exact monthly deliverables counted in pages, fixes and outreach, who writes and approves content, how links are earned, term and exit terms, and reporting tied to pipeline. Compare written answers, not sales claims." },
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
  const [monthly, setMonthly] = useState(3000);
  const [months, setMonths] = useState(12);
  const [profit, setProfit] = useState(1000);
  const result = useMemo(() => {
    const total = monthly * months;
    const perMonth = profit > 0 ? monthly / profit : 0;
    const totalCustomers = profit > 0 ? total / profit : 0;
    return { total, perMonth, totalCustomers };
  }, [monthly, months, profit]);
  return (
    <div className="glass copy-widget">
      <h3 className="copy-widget-title">National SEO Budget Helper</h3>
      <p>Enter the monthly retainer, how many months you will judge it over, and the profit one new customer brings. The helper shows total spend and how many extra customers must arrive to break even.</p>
      <label>Monthly retainer in dollars
        <input type="number" min={1} max={200000} value={monthly}
          onChange={(e) => setMonthly(Math.min(200000, Math.max(1, Number(e.target.value) || 1)))} />
      </label>
      <label>Months you will judge over
        <input type="number" min={1} max={60} value={months}
          onChange={(e) => setMonths(Math.min(60, Math.max(1, Number(e.target.value) || 1)))} />
      </label>
      <label>Profit per new customer in dollars
        <input type="number" min={1} max={1000000} value={profit}
          onChange={(e) => setProfit(Math.min(1000000, Math.max(1, Number(e.target.value) || 1)))} />
      </label>
      <div className="hub-table-wrap">
        <table className="hub-table">
          <caption className="hub-table-caption">Your break even point at these inputs</caption>
          <thead><tr><th>Total spend</th><th>Customers per month</th><th>Customers in total</th></tr></thead>
          <tbody>
            <tr><td>${result.total.toLocaleString("en-US")}</td><td>{result.perMonth.toFixed(1)}</td><td>{result.totalCustomers.toFixed(1)}</td></tr>
          </tbody>
        </table>
      </div>
      <p className="tool-note">Worked check: $3,000 a month for 12 months is $36,000. At $1,000 profit per customer you need 3 extra customers a month, 36 in total, to break even.</p>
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
        subcopy="National SEO compared by published monthly cost, scope included, contract terms and timeline, so you can rank across the country without overpaying for local work."
        primary={{ label: "Compare Providers", href: "#best" }}
        secondary={{ label: "Budget Helper", href: "#budget" }}
        trust={["Independent guide", "SaaSly USA does not sell SEO services", "No affiliate links on this page"]}
        caption="Broad keywords, earned authority, reporting tied to pipeline. No ranking guarantees."
        chip={{ label: "Prices read", detail: "Named providers, Nov to Dec 2026" }}
      />
      <PageTools title="National SEO Services" summary="Compare national SEO services by published monthly cost, scope included, contract terms, timelines and national vs local fit." pdfHref="/pdf/national-seo-services-guide.pdf" pdfLabel="Free PDF: National SEO Guide" />

      <section className="container section" aria-label="The short answer">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE SHORT ANSWER</span>
          <h2>What Are <span>National SEO Services?</span></h2>
          <p className="hub-direct-answer">
            National SEO services rank your business for broad,
            non-branded keywords across the whole United States through
            technical health, content hubs, earned links and AI answer
            visibility. Published floors read in late 2026 run $500 to
            $5,000 a month by scope. SaaSly USA does not sell SEO.
           Confirm the exact scope, current price, contract term and ownership in writing before you hire or buy.</p>
        </div></div>
        <ImageBand
          src="/pages/national-seo-services.webp"
          alt="Glowing map of the United States with light threads connecting city skylines coast to coast above a rising website dashboard at twilight"
          title="One country, one search battle"
          text="Technical health, buyer intent content and earned authority, measured in qualified leads and revenue rather than ranking screenshots."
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
          <div><Wallet size={22} /><strong>$500 to $9,200 a month</strong><span>Published range is wide; scope explains it.</span></div>
          <div><TriangleAlert size={22} /><strong>National price, local buyers</strong><span>If buyers must be near you, start local.</span></div>
          <div><ShieldCheck size={22} /><strong>Guaranteed number one</strong><span>Google says nobody can guarantee that.</span></div>
          <div><PhoneCall size={22} /><strong>Impressions, no pipeline</strong><span>Report leads and revenue, not positions alone.</span></div>
        </div>
      </section>

      <section className="container section hv-light hv-light-cream" id="best">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">COMPARE BEFORE YOU SIGN</span>
          <h2>Best <span>National SEO Services</span> Compared</h2>
          <p>
            Best depends on scope: a narrow entry plan, a mid-size
            content and links program, or a search-only team at scale.
            SaaSly USA has not bought these services and takes no
            affiliate fee on this page. Note that agencies publishing
            best lists often rank themselves first.
          </p>
        </div></div>
        <VividCarousel
          title="Published national SEO plans on this page"
          caption="Published figures read November to December 2026. Confirm current price, scope, term and cancellation with each provider."
          items={[
            { name: "Thrive Agency", tag: "Entry SEO from $500 a month", text: "Month-to-month entry point in December 2026 comparisons. Treat it as a narrow starter scope, not a full national program, and count deliverables." },
            { name: "Straight North", tag: "From $1,500, most $4,000 to $8,000", text: "Custom plans where the published floor sits well below what most clients invest. Ask what the typical budget buys each month." },
            { name: "WebFX", tag: "Packages $2,900 to $9,200", text: "Large full-service team with fixed published packages and a six-month commitment in late 2026 comparisons. Confirm current terms." },
            { name: "Searchbloom", tag: "SEO from $3,000 a month", text: "National, local and ecommerce SEO with authority, relevance and technology method. No lengthy contracts stated; price rises with competition and scope." },
            { name: "Victorious", tag: "Programs from $5,000 a month", text: "Search-only programs covering SEO and AI search together, priced by products or services optimised. One November 2026 guide put the floor near $8,000." },
            { name: "LP Agency and SEO National", tag: "Price not published", text: "Both appear for this search with monthly packages and entrepreneur-led positioning. Neither published an SEO price in sources read, so get scope and term in writing." },
          ]}
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">National SEO services by published price, term and watch outs</caption>
            <thead><tr><th>Provider</th><th>Published figure</th><th>What it can buy</th><th>Watch out</th><th>Source and date</th></tr></thead>
            <tbody>
              <tr><td>Thrive Agency</td><td>Entry SEO from $500 a month</td><td>Narrow starter scope, month-to-month</td><td>Not a full national program at the floor</td><td>National guides checked Dec 2026</td></tr>
              <tr><td>Straight North</td><td>From $1,500, most $4,000 to $8,000</td><td>Custom mid-size program</td><td>Floor is below typical spend</td><td>National guide checked Dec 2026</td></tr>
              <tr><td>WebFX</td><td>Packages $2,900 to $9,200 a month</td><td>Fixed package scope, large team</td><td>Six-month commitment listed</td><td>Comparisons checked Nov to Dec 2026</td></tr>
              <tr><td>Searchbloom</td><td>SEO from $3,000 a month</td><td>Technical, content, links, analyst</td><td>Custom scope; counts not published</td><td>Pricing guides Tekenza, Velavix and SapphireKit, read 21 to 28 Dec 2026; confirm on vendor site</td></tr>
              <tr><td>Victorious</td><td>From $5,000 a month</td><td>Search-only SEO plus AI search</td><td>One guide said about $8,000; confirm</td><td>Guides checked Nov to Dec 2026</td></tr>
            </tbody>
          </table>
        </div>
        <InlineQuestions items={[
          { question: "How much do national SEO services cost?", answer: "Published late 2026 floors run $500 entry to $5,000 search-only programs. Most national buyers compare $2,900 to $5,000 plans by exact scope." },
          { question: "What do national SEO services include?", answer: "Technical fixes, intent-led content hubs, internal linking, earned links and digital PR, AI answer structure and reporting tied to pipeline." },
          { question: "How long do national SEO services take?", answer: "Early signals in weeks from fixes; judge traction over three to six months and authority over six to twelve months or more." },
        ]} />
      </section>

      <section className="container section" id="cost">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">SOURCED COSTS</span>
          <h2>National SEO Services <span>Cost</span> Compared</h2>
          <p>
            Price follows competition, catalog size and how much content
            and link earning happens monthly. The chart uses published
            entry figures read in late 2026. A floor is an asking price,
            not proof of scope.
          </p>
        </div></div>
        <BarChart
          title="Published national SEO entry prices per month"
          note="Entry monthly figures, read Nov to Dec 2026"
          rows={[
            { label: "Thrive Agency entry", value: 500, display: "$500" },
            { label: "Straight North from", value: 1500, display: "$1,500" },
            { label: "WebFX package from", value: 2900, display: "$2,900" },
            { label: "Searchbloom SEO from", value: 3000, display: "$3,000" },
            { label: "Victorious from", value: 5000, display: "$5,000" },
          ]}
          caption="Entry figures only; typical spend is often higher. Victorious floor disagrees across guides, $5,000 versus about $8,000. Confirm current price and scope."
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">Annual maths and survey context, shown with limits</caption>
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
          Sources disagree because floors buy different work. Get
          deliverables counted in pages, fixes and outreach, plus term,
          ownership and cancellation, in writing before you sign.
        </p>
        <InlineQuestions items={[
          { question: "How much do SEO services usually cost?", answer: "Survey context: most common retainer $501 to $1,000, average $2,917 across 439 providers worldwide. National scope usually sits above that." },
          { question: "Is national SEO worth it for a small business?", answer: "At $3,000 a month and $1,000 profit per customer, three extra customers a month break even. Run your numbers in the helper below." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="included">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">WHAT GOOD WORK LOOKS LIKE</span>
          <h2>What National SEO Services <span>Include</span></h2>
          <p>
            Five kinds of work, all inspectable: technical health,
            content and intent, earned authority, AI answer visibility
            and hybrid local signals where branches exist.
          </p>
        </div></div>
        <GradientCards cols={4} items={[
          [Search, "Technical SEO", "Crawl, indexation, speed, mobile, architecture, structured data and migration safeguards with a change log."],
          [FileText, "Content and keywords", "Head terms plus long-tail intent mapped to category, product and guide hubs, refreshed on a cycle."],
          [Star, "Authority and links", "Digital PR and outreach earning citations from relevant sites with real traffic, examples shared with you."],
          [Globe2, "AI answer visibility", "Clear entities, sourced facts and structured pages so AI answers can cite you alongside classic rankings."],
        ]} />
        <FlowSteps
          title="A clean first ninety days"
          note="Work you can inspect each month"
          steps={[
            [ClipboardList, "Audit first", "Technical, content, links and competitor baseline"],
            [Compass, "Intent map", "National buyer questions matched to hubs you own"],
            [FileText, "Fix and publish", "Technical fixes plus category and guide pages"],
            [Star, "Earn authority", "Outreach and PR, link examples shared with you"],
            [PhoneCall, "Count pipeline", "Qualified leads and revenue, not impressions alone"],
          ]}
          caption="National progress shows in the work log before it shows in rankings. Ask to see both, every month."
        />
      </section>

      <section className="container section" id="local">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">SCOPE FIRST</span>
          <h2>National SEO vs <span>Local SEO</span></h2>
          <p>
            The expensive mistake is scope, not effort: paying national
            rates to reach buyers who must be near you, or doing local
            tactics for a product that ships anywhere. Decide where your
            revenue map lives before you compare agencies.
          </p>
        </div></div>
        <SplitPanel
          goodTitle="National SEO fits when"
          good={["Customers buy online or you ship across the country", "Broad non-branded keywords drive your pipeline", "You compete with national brands and marketplaces", "Content hubs and earned links can compound", "Reporting ties organic sessions to revenue"]}
          badTitle="Start local instead when"
          bad={["Buyers must visit you or you travel to them", "The map pack and reviews decide who gets the call", "One town or service area brings most revenue", "A national retainer needs customers you cannot serve", "Your profile still has wrong hours, categories or photos"]}
        />
        <div className="hub-two-cards copy-gap">
          <article className="glass hub-check-card">
            <h3>Worked Example: Mid-Size Program</h3>
            <p>Example only. A $3,000 a month program for 12 months costs $36,000. At $1,000 profit per customer, 36 extra customers in the year break even.</p>
          </article>
          <article className="glass hub-check-card">
            <h3>Worked Example: Search-Only Program</h3>
            <p>Example only. A $5,000 a month program for 12 months costs $60,000. At $2,500 profit per customer, two extra customers a month break even.</p>
          </article>
        </div>
        <InlineQuestions items={[
          { question: "What is the difference between national SEO and local SEO?", answer: "Local wins the map and town searches. National wins broad country-wide searches through authority and content depth. Match scope to where buyers are." },
          { question: "Can a beginner do national SEO on their own?", answer: "Basics yes: helpful pages, internal links, profile accuracy. Competitive national terms usually need technical depth and link earning beyond one person." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-cream" id="timeline">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">TIMELINE AND PROOF</span>
          <h2>National SEO <span>Results Timeline</span></h2>
          <p>
            Owners ask whether SEO is still worth paying for when AI
            answers absorb clicks. The honest answer: fixes show early,
            authority compounds, and clear sourced pages are what get
            ranked and cited. Judge work monthly, customers quarterly.
          </p>
        </div></div>
        <GradientCards cols={3} items={[
          [BadgeCheck, "Weeks: foundations", "Indexation, architecture, speed and hub fixes. Early signals, not proof yet."],
          [Building2, "Months 3 to 6: traction", "Content hubs indexed, internal links strengthened, first earned citations and qualified traffic."],
          [PhoneCall, "Months 6 to 12: authority", "Non-branded growth judged against break even customers, then scale, hold or stop."],
        ]} />
        <p className="copy-body">
          Google says no one can guarantee a number one ranking and
          warns against providers who claim a special relationship with
          Google. You stay responsible for the actions of any company
          you hire, so methods belong in writing.
        </p>
      </section>

      <section className="container section" id="choose">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">CHOOSE WELL</span>
          <h2>How to Choose <span>National SEO Services</span></h2>
          <p>
            Ask every provider the same questions and compare written
            answers. Walk away from guaranteed rankings, secret methods
            and any plan that will not name monthly work.
          </p>
        </div></div>
        <ChecklistPanel title="Questions to ask before you sign" items={[
          "Can I see case studies in my business model, not generic rank screenshots?",
          "What exact work happens each month, counted in pages, fixes and outreach?",
          "Who writes and approves content, including AI-assisted drafts?",
          "How are links earned, and can I see anonymised examples with real traffic?",
          "Who owns the website, analytics, Search Console and profiles?",
          "What is the minimum term, cancellation notice and exit handover?",
          "How will reporting tie organic sessions to pipeline and revenue?",
          "What happens to pages, links and data if I cancel or replatform?",
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="budget">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">FREE WORKING HELPER</span>
          <h2>National SEO <span>Budget Helper</span></h2>
          <p>Match retainer, judgement period and customer profit before you sign.</p>
        </div></div>
        <BudgetHelper />
      </section>

      <section className="container section" id="related" aria-label="Related guides">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">KEEP READING</span>
          <h2>Related <span>SEO Services Guides</span></h2>
          <p>Compare the hub, local scope and clean methods before you hire.</p>
        </div></div>
        <div className="tool-related-grid">
          <Link to="/category/seo-services" className="glass hub-related-card"><Scale size={24} /><h3>SEO Services Hub</h3><p>Service types compared, sourced costs, red flags and questions to ask before you hire.</p><span className="text-link">Read the hub <ArrowRight size={15} /></span></Link>
          <Link to="/seo-services-near-me" className="glass hub-related-card"><MapPin size={24} /><h3>SEO Services Near Me</h3><p>Local provider choice compared by map pack, published cost and contract terms.</p><span className="text-link">Compare local options <ArrowRight size={15} /></span></Link>
          <Link to="/affordable-local-seo-services" className="glass hub-related-card"><Wallet size={24} /><h3>Affordable Local SEO Services</h3><p>Budget tiers compared by published monthly cost, exact work and contract terms.</p><span className="text-link">Compare budget tiers <ArrowRight size={15} /></span></Link>
          <Link to="/white-hat-seo-services" className="glass hub-related-card"><ShieldCheck size={24} /><h3>White Hat SEO Services</h3><p>Clean techniques compared by published cost, contract terms and red flags.</p><span className="text-link">Compare clean methods <ArrowRight size={15} /></span></Link>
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
          <p>Pick the provider whose scope you can inspect, then judge them on pipeline.</p>
          <a href="#budget" className="button primary">Check Your Budget <ArrowRight size={18} /></a>
          <div className="cta-orbit" aria-hidden="true" />
        </div>
        <DisclosureNote />
      </section>
      <MascotChat pageTitle="National SEO Services" summary="Compare national SEO services by published monthly cost, scope included, contract terms, timelines and national vs local fit." faqs={faqs} />
    </main>
  );
}
