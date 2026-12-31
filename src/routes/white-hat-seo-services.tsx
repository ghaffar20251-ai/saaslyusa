import { createFileRoute, Link } from "@tanstack/react-router";
import { numericFieldProps, parseNumericField } from "@/lib/numeric-field";
import { NumericFieldNote } from "@/components/saasly/numeric-note";
import { useMemo, useState } from "react";
import { ArrowRight, BadgeCheck, Building2, ClipboardList, Compass, FileText, MapPin, PhoneCall, Scale, Search, ShieldCheck, Star, TriangleAlert, Wallet } from "lucide-react";
import { SampleHero } from "@/components/saasly/hero";
import { ImageBand } from "@/components/saasly/home-visuals";
import { BarChart, ChecklistPanel, FlowSteps, GradientCards, SplitPanel, VividCarousel } from "@/components/saasly/page-visuals";
import { MascotChat, PageTools } from "@/components/saasly/value-stack";
import { DisclosureNote } from "@/components/saasly/site";
import { breadcrumbSchema, faqSchema, jsonLdScript, pageHead } from "@/lib/catalog";

// Primary keyword: white hat seo services. SaaSly USA does not sell SEO
// services. Independent comparison guide. Prices are named published
// figures read November to December 2026, never a quote.
const faqs = [
  { question: "What is a white hat in SEO?", answer: "White hat SEO means improving search visibility inside search engine rules: helpful content, clean technical work, honest local profiles and links earned because other sites chose to cite you. It is the opposite of tricks built to manipulate rankings." },
  { question: "What do white hat SEO services include?", answer: "A complete service covers a technical audit and fixes, search intent keyword mapping, helpful content and on-page work, internal linking, digital PR and earned links, local profile work where relevant, and reporting tied to calls, leads and revenue." },
  { question: "How much do white hat SEO services cost?", answer: "Published figures read in late 2026 range from $399 a month for a local plan at 360 Digital Online and from $500 at Thrive, to $1,390 at SEO Engine Boost and $1,500 starter plans elsewhere. WebFX packages were listed at $2,900 to $9,200. Confirm scope and current price in writing." },
  { question: "How much should I pay for SEO services?", answer: "Pay for named monthly work you can inspect, not a ranking promise. In the Ahrefs survey of 439 providers worldwide, the most common retainer band was $501 to $1,000 a month and the average was $2,917, pulled up by large retainers. That survey is global and older, so use it as context, not a quote." },
  { question: "What is the difference between white hat SEO and black hat SEO?", answer: "White hat work earns visibility by helping searchers and following Google spam policies. Black hat work manipulates rankings with bought links, cloaking, doorway pages, keyword stuffing or scaled low value content. Google says violating sites may rank lower or not appear at all." },
  { question: "Does black hat SEO still work?", answer: "It can move rankings briefly, which is why it is sold. The risk is a manual action, algorithmic demotion or a link profile you must pay to clean up later. For a business that needs its domain for years, that trade is usually poor." },
  { question: "Is a black hat or white hat better?", answer: "White hat is better for any business that plans to keep its brand and domain. Black hat trades short term movement for penalty risk and cleanup cost. If a provider will not explain methods in writing, treat the service as black hat whatever the label says." },
  { question: "What are some examples of white hat SEO techniques?", answer: "Fixing crawl and indexation problems, writing pages that answer buyer questions better than rivals, earning links through original data and digital PR, improving Google Business Profile accuracy, earning real reviews, and strengthening internal links to money pages." },
  { question: "What are four types of SEO?", answer: "People usually split SEO into technical SEO, on-page SEO, off-page SEO and local SEO. White hat is not a fifth channel; it describes doing all four inside search engine rules instead of manipulating them." },
  { question: "How long do white hat SEO services take to show results?", answer: "Technical and profile fixes can show early signals in weeks. Content, earned links and competitive keywords usually need three to six months to judge, longer in hard markets. Judge progress monthly on work done, qualified traffic and inquiries." },
  { question: "Is SEO worth it for a small business?", answer: "It can be when customers search before they buy and one customer is worth enough to cover the retainer. At $1,500 a month and $500 profit per customer, you need three extra customers a month to break even. Run your own numbers before signing." },
  { question: "Can I do SEO on my own?", answer: "Yes, especially profile accuracy, reviews, service pages and helpful answers to customer questions. Hire help when technical problems, content volume or link earning exceed your time, and keep ownership of your site, analytics and profiles either way." },
  { question: "Can ChatGPT do SEO?", answer: "AI tools can draft, summarize and spot patterns, but they cannot own your strategy, verify facts or earn trust for you. Google scaled content policy targets many pages made mainly to manipulate rankings, however they are created. Human review and real value are the safeguard." },
  { question: "Is AI replacing SEO?", answer: "AI answers are changing how search results look, so clear entities, sourced facts and genuinely helpful pages matter more, not less. Businesses still need to be found, cited and chosen. White hat work now covers classic rankings and AI visibility together." },
  { question: "How do I choose a white hat SEO provider?", answer: "Ask for anonymized link examples from relevant sites with real traffic, exact monthly deliverables, who owns accounts and data, contract term and exit terms. Walk away from guaranteed number one rankings, secret private link networks or refusal to explain technical changes." },
];

export const Route = createFileRoute("/white-hat-seo-services")({
  head: () => ({
    ...pageHead(
      "White Hat SEO Services Compared 2027",
      "Compare white hat SEO services by published monthly cost, techniques included, contract terms, timelines and red flags to avoid.",
      "/white-hat-seo-services",
    ),
    scripts: [
      jsonLdScript(breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "SEO Services", path: "/category/seo-services" },
        { name: "White Hat SEO Services", path: "/white-hat-seo-services" },
      ])),
      jsonLdScript(faqSchema(faqs)),
      jsonLdScript({
        "@context": "https://schema.org", "@type": "ItemList",
        name: "White hat SEO services compared by published monthly price",
        itemListElement: [
          "360 Digital Online local plan $399 a month",
          "Thrive SEO from $500 a month",
          "Embarque from $1,000 a month",
          "SEO Engine Boost local $1,390 a month",
          "Best SEO Company starter $1,500 a month",
          "WebFX packages $2,900 to $9,200 a month",
        ].map((name, i) => ({ "@type": "ListItem", position: i + 1, name })),
      }),
    ],
  }),
  component: WhiteHatSeoServices,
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
  const [monthlyText, setMonthlyText] = useState("1500"); const monthly = parseNumericField(monthlyText, 1, 100000);
  const [monthsText, setMonthsText] = useState("6"); const months = parseNumericField(monthsText, 1, 60, { integer: true });
  const [profitText, setProfitText] = useState("500"); const profit = parseNumericField(profitText, 1, 1000000);
  const result = useMemo(() => {
    const total = monthly * months;
    const perMonth = profit > 0 ? monthly / profit : 0;
    const totalCustomers = profit > 0 ? total / profit : 0;
    return { total, perMonth, totalCustomers };
  }, [monthly, months, profit]);
  return (
    <div className="glass copy-widget">
      <h3 className="copy-widget-title">White Hat SEO Budget Helper</h3>
      <p>Enter the monthly retainer, how many months you will judge it over, and the profit one new customer brings. The helper shows total spend and how many extra customers must arrive to break even.</p>
      <label>Monthly retainer in dollars
        <input {...numericFieldProps(monthlyText, setMonthlyText)} /><NumericFieldNote text={monthlyText} min={1} max={100000} />
      </label>
      <label>Months you will judge over
        <input {...numericFieldProps(monthsText, setMonthsText, { integer: true })} /><NumericFieldNote text={monthsText} min={1} max={60} integer />
      </label>
      <label>Profit per new customer in dollars
        <input {...numericFieldProps(profitText, setProfitText)} /><NumericFieldNote text={profitText} min={1} max={1000000} />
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
      <p className="tool-note">Worked check: $1,500 a month for 6 months is $9,000. At $500 profit per customer you need 3 extra customers a month, 18 in total, to break even.</p>
    </div>
  );
}

function WhiteHatSeoServices() {
  return (
    <main className="page-vivid">
      <SampleHero
        breadcrumb={<nav className="hub-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><ArrowRight size={12} aria-hidden="true" /><Link to="/category/seo-services">SEO Services</Link><ArrowRight size={12} aria-hidden="true" /><span aria-current="page">White Hat SEO Services</span></nav>}
        eyebrow="Buyer Guide · 2027"
        title="White Hat SEO Services"
        subcopy="White hat SEO compared by published monthly cost, techniques included, contract terms and red flags, so you can grow search visibility without risking your domain."
        primary={{ label: "Compare Providers", href: "#best" }}
        secondary={{ label: "Budget Helper", href: "#budget" }}
        trust={["Independent guide", "SaaSly USA does not sell SEO services", "No affiliate links on this page"]}
        caption="Earned rankings, honest links, reporting tied to customers. No tricks on your domain."
        chip={{ label: "Prices read", detail: "Named providers, Nov to Dec 2026" }}
      />
      <PageTools title="White Hat SEO Services" summary="Compare white hat SEO services by published monthly cost, techniques included, contract terms, timelines and red flags to avoid." pdfHref="/pdf/white-hat-seo-services-guide.pdf" pdfLabel="Free PDF: White Hat SEO Guide" />

      <section className="container section" aria-label="The short answer">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE SHORT ANSWER</span>
          <h2>What Are <span>White Hat SEO Services?</span></h2>
          <p className="hub-direct-answer">
            White hat SEO services improve search visibility inside search
            engine rules: technical fixes, helpful content, honest local
            work and links earned from relevant sites. Published prices
            read in late 2026 start at $399 a month for local plans.
            SaaSly USA does not sell SEO; this guide helps you choose well.
          </p>
        </div></div>
        <ImageBand
          src="/pages/white-hat-seo-services.webp"
          alt="Glowing shield and rising growth chart above a website dashboard at twilight, with earned link threads from city buildings"
          title="Growth your domain can keep"
          text="Technical health, buyer intent content and earned authority, measured in calls and customers rather than ranking screenshots."
          chips={["Inside Google rules", "Earned links only", "No ranking guarantees"]}
        />
        <nav className="hub-toc" aria-label="On this page">
          <a href="#best">Providers Compared</a><a href="#cost">Cost</a>
          <a href="#techniques">Techniques</a><a href="#blackhat">White vs Black Hat</a>
          <a href="#timeline">Timeline</a><a href="#choose">How to Choose</a>
          <a href="#budget">Budget Helper</a><a href="#related">Related Guides</a>
          <a href="#faq">FAQ</a>
        </nav>
        <div className="hub-problem-strip glass">
          <div><Wallet size={22} /><strong>$399 to $9,200 a month</strong><span>Published range is wide; scope explains it.</span></div>
          <div><TriangleAlert size={22} /><strong>Guaranteed number one</strong><span>Google says nobody can guarantee that.</span></div>
          <div><ShieldCheck size={22} /><strong>Secret link networks</strong><span>Private networks are a penalty risk.</span></div>
          <div><PhoneCall size={22} /><strong>Rankings, no customers</strong><span>Report calls and leads, not positions alone.</span></div>
        </div>
      </section>

      <section className="container section hv-light hv-light-cream" id="best">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">COMPARE BEFORE YOU SIGN</span>
          <h2>Best <span>White Hat SEO Services</span> Compared</h2>
          <p>
            Best depends on scope: one local location, a growing content
            program, or a full team. SaaSly USA has not bought these
            services and takes no affiliate fee on this page. Ask every
            provider for link examples and exact monthly deliverables.
          </p>
        </div></div>
        <VividCarousel
          title="Published white hat SEO plans on this page"
          caption="Published figures read November to December 2026. Confirm current price, scope, term and cancellation with each provider."
          items={[
            { name: "360 Digital Online", tag: "$399 / $899 / $1,999 a month", text: "White-hat methods only across local, business growth and advanced ecommerce plans. Final pricing confirmed after audit and strategy call." },
            { name: "Thrive", tag: "SEO from $500 a month", text: "Month-to-month entry point suited to local and small businesses in a November 2026 white hat agency comparison." },
            { name: "Embarque", tag: "From $1,000 a month", text: "Published prices and case studies for SaaS and startups, cancel any time. Note it lists itself first in its own comparison." },
            { name: "SEO Engine Boost", tag: "$1,390 / $2,490 / $4,490", text: "100% white-hat, no bought links, priced by hours of work at about $100 an hour. Local plan about 14 hours a month." },
            { name: "Best SEO Company", tag: "Starter $1,500, Growth $3,500", text: "White-hat only, no paid links. Starter covers technical fixes, profile work and two pages a month after a 90-day start term." },
            { name: "WebFX", tag: "Packages $2,900 to $9,200", text: "Large full-service team with fixed packages and a six-month commitment in the November 2026 comparison. Confirm current terms." },
          ]}
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">White hat SEO services by published price, term and watch outs</caption>
            <thead><tr><th>Provider</th><th>Published figure</th><th>What it can buy</th><th>Watch out</th><th>Source and date</th></tr></thead>
            <tbody>
              <tr><td>360 Digital Online</td><td>$399 local, $899 growth, $1,999 advanced</td><td>Technical, content and links in one plan</td><td>Final price after audit call</td><td>Vendor page read Dec 30, 2026</td></tr>
              <tr><td>Thrive</td><td>SEO from $500 a month</td><td>Local and small business entry plan</td><td>Entry scope is narrow; count deliverables</td><td>Embarque comparison, checked Nov 27, 2026</td></tr>
              <tr><td>SEO Engine Boost</td><td>$1,390 / $2,490 / $4,490 a month</td><td>About 14, 25 or 45 hours of monthly work</td><td>Hours based; confirm what fills them</td><td>Vendor pricing updated Dec 24, 2026</td></tr>
              <tr><td>Best SEO Company</td><td>Starter $1,500, Growth $3,500</td><td>Technical, profile, pages, content, digital PR</td><td>90-day start term before month-to-month</td><td>Vendor page updated Nov 2026</td></tr>
              <tr><td>WebFX</td><td>Packages $2,900 to $9,200 a month</td><td>Large team, fixed package scope</td><td>Six-month commitment listed</td><td>Embarque comparison, checked Nov 27, 2026</td></tr>
            </tbody>
          </table>
        </div>
        <InlineQuestions items={[
          { question: "How much do white hat SEO services cost?", answer: "Published late 2026 figures run $399 local to $9,200 large packages. Most small businesses compare $500 to $1,500 entry plans by exact scope." },
          { question: "What do white hat SEO services include?", answer: "Technical fixes, intent-led content, internal linking, earned links and digital PR, local profile work and reporting tied to inquiries." },
          { question: "How long do white hat SEO services take?", answer: "Early signals in weeks from fixes; judge content and links over three to six months, longer in competitive markets." },
        ]} />
      </section>

      <section className="container section" id="cost">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">SOURCED COSTS</span>
          <h2>White Hat SEO Services <span>Cost</span> Compared</h2>
          <p>
            Price follows hours and competition. A local plan buys profile
            and page work; a growth plan buys content and earned links
            every month. The chart uses published entry figures read in
            late 2026.
          </p>
        </div></div>
        <BarChart
          title="Published white hat SEO entry prices per month"
          note="Entry monthly figures, read Nov to Dec 2026"
          rows={[
            { label: "360 Digital Online local", value: 399, display: "$399" },
            { label: "Thrive SEO from", value: 500, display: "$500" },
            { label: "Embarque from", value: 1000, display: "$1,000" },
            { label: "SEO Engine Boost local", value: 1390, display: "$1,390" },
            { label: "Best SEO Company starter", value: 1500, display: "$1,500" },
            { label: "WebFX package from", value: 2900, display: "$2,900" },
          ]}
          caption="Entry figures only; higher tiers buy more hours, content and link earning. Confirm current price and scope with each provider."
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">Survey context, shown with its limits</caption>
            <thead><tr><th>Source</th><th>Figure</th><th>What it measures</th><th>Limit</th></tr></thead>
            <tbody>
              <tr><td>Ahrefs survey, 439 providers</td><td>Most common $501 to $1,000 a month</td><td>Provider-reported retainers</td><td>Global, page updated Aug 2024</td></tr>
              <tr><td>Ahrefs survey, 439 providers</td><td>Average $2,917 a month</td><td>Mean pulled up by large retainers</td><td>Not a typical small business quote</td></tr>
              <tr><td>Market Aspex cost guide</td><td>Focused program $1,500 to $5,000</td><td>One focused channel, Orlando guide</td><td>Planning range, not a price list</td></tr>
            </tbody>
          </table>
        </div>
        <p className="copy-body">
          Published sources differ because entry plans buy different work. Treat
          every figure here as a dated asking price, then get deliverables,
          term, ownership and cancellation in writing before you sign.
        </p>
        <InlineQuestions items={[
          { question: "How much should I pay for SEO services?", answer: "Pay for inspectable monthly work. Survey context: most common retainer $501 to $1,000, average $2,917 across 439 providers worldwide." },
          { question: "Is SEO worth it for a small business?", answer: "At $1,500 a month and $500 profit per customer, three extra customers a month break even. Run your numbers in the helper below." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="techniques">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">WHAT GOOD WORK LOOKS LIKE</span>
          <h2>White Hat SEO <span>Techniques</span> That Earn Rankings</h2>
          <p>
            Four kinds of work, all inside the rules: technical health,
            on-page answers, earned authority and local accuracy. A
            provider should show you each month what changed and why.
          </p>
        </div></div>
        <GradientCards cols={4} items={[
          [Search, "Technical SEO", "Crawl, indexation, speed, mobile and site structure fixes with a change log you can read."],
          [FileText, "Content and on-page", "Pages mapped to buyer intent, helpful answers, headings and internal links to money pages."],
          [Star, "Earned authority", "Original data, digital PR and outreach that earns citations from relevant sites with real traffic."],
          [MapPin, "Local SEO", "Accurate profile, categories, real reviews and location pages for businesses that serve an area."],
        ]} />
        <FlowSteps
          title="A clean first ninety days"
          note="Work you can inspect each month"
          steps={[
            [ClipboardList, "Audit first", "Technical, content, links and profile baseline"],
            [Compass, "Intent map", "Buyer questions matched to pages you own"],
            [FileText, "Fix and publish", "Technical fixes plus helpful money pages"],
            [Star, "Earn links", "Outreach and PR, examples shared with you"],
            [PhoneCall, "Count customers", "Calls, leads and revenue, not positions alone"],
          ]}
          caption="White hat progress is visible in the work log before it is visible in rankings. Ask to see both."
        />
      </section>

      <section className="container section" id="blackhat">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">KNOW THE LINE</span>
          <h2>White Hat vs <span>Black Hat SEO</span></h2>
          <p>
            Google spam policies name the line clearly: link spam,
            cloaking, doorway abuse, keyword stuffing, hidden text and
            scaled low value content can push a site lower or out of
            results entirely. Your provider works on your domain, so
            their shortcuts become your risk.
          </p>
        </div></div>
        <SplitPanel
          goodTitle="White hat signs"
          good={["Link examples from relevant sites with real traffic", "Exact monthly deliverables and a change log", "You own site, analytics, Search Console and profiles", "Reporting tied to calls, leads and revenue", "No ranking guarantee, honest timelines"]}
          badTitle="Black hat warning signs"
          bad={["Guaranteed number one rankings or instant results", "Secret private link networks or bought link packages", "Scaled pages made mainly to manipulate rankings", "Provider demands account ownership or hides methods", "Fake reviews, fake locations or doorway pages"]}
        />
        <div className="hub-two-cards copy-gap">
          <article className="glass hub-check-card">
            <h3>Worked Example: Local Plan</h3>
            <p>Example only. A $500 a month plan for 6 months costs $3,000. At $250 profit per customer, twelve extra customers over six months break even.</p>
          </article>
          <article className="glass hub-check-card">
            <h3>Worked Example: Growth Plan</h3>
            <p>Example only. A $1,500 a month plan for 6 months costs $9,000. At $500 profit per customer, three extra customers a month break even.</p>
          </article>
        </div>
        <InlineQuestions items={[
          { question: "Does black hat SEO still work?", answer: "Briefly, sometimes. The bill arrives as demotion, manual action or link cleanup on your domain. Long term brands should not take the trade." },
          { question: "What are four types of SEO?", answer: "Technical, on-page, off-page and local. White hat describes doing all four inside search engine rules." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-cream" id="timeline">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">TIMELINE AND PROOF</span>
          <h2>White Hat SEO <span>Results Timeline</span></h2>
          <p>
            Owners in forums ask whether white hat only is a waste of
            time because results feel slow. The honest answer: fixes show
            early, authority compounds. Judge a provider on work quality
            monthly and customers quarterly.
          </p>
        </div></div>
        <GradientCards cols={3} items={[
          [BadgeCheck, "Weeks: foundations", "Indexation, profile accuracy, speed and page fixes. Early signals, not proof yet."],
          [Building2, "Months 2 to 3: content", "Buyer intent pages indexed, internal links strengthened, first earned citations."],
          [PhoneCall, "Months 3 to 6: customers", "Qualified traffic and inquiries judged against break even customers, then scale or stop."],
        ]} />
        <p className="copy-body">
          AI search does not change the standard. Clear entities, sourced
          facts and pages that genuinely help buyers are what get ranked
          and cited. Scaled pages made mainly to manipulate rankings are
          exactly what Google scaled content policy targets, however they
          are produced.
        </p>
      </section>

      <section className="container section" id="choose">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">CHOOSE WELL</span>
          <h2>How to Choose <span>White Hat SEO Services</span></h2>
          <p>
            Ask every provider the same questions and compare written
            answers. Walk away from guaranteed rankings, secret methods
            and any plan that will not name monthly work.
          </p>
        </div></div>
        <ChecklistPanel title="Questions to ask before you sign" items={[
          "Can I see anonymized link examples from relevant sites with real traffic?",
          "What exact work happens each month, counted in pages, fixes and outreach?",
          "Who owns the website, analytics, Search Console and Google Business Profile?",
          "How do you earn links, and what will you never do on my domain?",
          "What is the minimum term, cancellation notice and exit handover?",
          "How will reporting show calls, leads and revenue, not only rankings?",
          "Who writes and fact-checks content, including AI-assisted drafts?",
          "What happens to links, pages and data if I cancel?",
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="budget">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">FREE WORKING HELPER</span>
          <h2>White Hat SEO <span>Budget Helper</span></h2>
          <p>Match retainer, judgment period and customer profit before you sign.</p>
        </div></div>
        <BudgetHelper />
      </section>

      <section className="container section" id="related" aria-label="Related guides">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">KEEP READING</span>
          <h2>Related <span>SEO Services Guides</span></h2>
          <p>Compare the hub, budget tiers and guarantee terms before you hire.</p>
        </div></div>
        <div className="tool-related-grid">
          <Link to="/category/seo-services" className="glass hub-related-card"><Scale size={24} /><h3>SEO Services Hub</h3><p>Service types compared, sourced costs, red flags and questions to ask before you hire.</p><span className="text-link">Read the hub <ArrowRight size={15} /></span></Link>
          <Link to="/white-label-local-seo-services" className="glass hub-related-card"><Building2 size={24} /><h3>White Label Local SEO Services</h3><p>Agency reseller model compared by per client cost, margin and branded reports.</p><span className="text-link">Compare reseller plans <ArrowRight size={15} /></span></Link>
          <Link to="/affordable-local-seo-services" className="glass hub-related-card"><Wallet size={24} /><h3>Affordable Local SEO Services</h3><p>Budget tiers compared by published monthly cost, exact work and contract terms.</p><span className="text-link">Compare budget tiers <ArrowRight size={15} /></span></Link>
          <Link to="/guaranteed-seo-services" className="glass hub-related-card"><ShieldCheck size={24} /><h3>Guaranteed SEO Services</h3><p>Guarantee terms compared, including refund windows and what Google actually says.</p><span className="text-link">Check the guarantee terms <ArrowRight size={15} /></span></Link>
        </div>
      </section>

      <section className="container section hv-light hv-light-sky" id="faq" aria-label="Frequently asked questions">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">QUESTIONS, ANSWERED</span>
          <h2>White Hat SEO Services <span>FAQ</span></h2>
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
          <span className="eyebrow">EARN IT, KEEP IT</span>
          <h2>White Hat SEO Services<br /><span>Cost and Provider Comparison</span></h2>
          <p>Pick the provider whose methods you can inspect, then judge them on customers.</p>
          <a href="#budget" className="button primary">Check Your Budget <ArrowRight size={18} /></a>
          <div className="cta-orbit" aria-hidden="true" />
        </div>
        <DisclosureNote />
      </section>
      <MascotChat pageTitle="White Hat SEO Services" summary="Compare white hat SEO services by published monthly cost, techniques included, contract terms, timelines and red flags to avoid." faqs={faqs} />
    </main>
  );
}
