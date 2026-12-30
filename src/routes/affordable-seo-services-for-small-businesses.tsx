import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowRight, BadgeCheck, CalendarClock, ClipboardList, Compass, Eye, FileText, KeyRound, Scale, Search, ShieldCheck, Wallet } from "lucide-react";
import { SampleHero } from "@/components/saasly/hero";
import { ImageBand } from "@/components/saasly/home-visuals";
import { BarChart, ChecklistPanel, FlowSteps, GradientCards, SplitPanel, VividCarousel } from "@/components/saasly/page-visuals";
import { MascotChat, PageTools } from "@/components/saasly/value-stack";
import { DisclosureNote } from "@/components/saasly/site";
import { breadcrumbSchema, faqSchema, jsonLdScript, pageHead } from "@/lib/catalog";

// Primary keyword: affordable seo services for small businesses. Independent buying guide.
// Prices named source checked December 2026. No price from AI Overview.
const faqs = [
  { question: "How much should SEO cost for a small business?", answer: "Published affordable plans run $97 to $999 a month, flat managed services sit near $699, and agency lists often start at $1,500. An Ahrefs poll put local agencies near $1,819 a month and freelancers near $1,150, with about 42 percent charging $250 to $1,000." },
  { question: "What does affordable seo services for small businesses include?", answer: "At $299: an audit, 5 to 8 keywords, on-page work on up to five pages, technical basics and Search Console setup. Higher tiers add new pages, local profile work, links and calls. Always check whether content and links are in your tier or the next one." },
  { question: "How long does affordable seo services for small businesses take?", answer: "Judge over three to six months of counted work, not weeks. Technical fixes and profile cleanup show first, content and links compound later. Any provider promising rankings by a fixed date is selling certainty Google does not give." },
  { question: "Is affordable seo services for small businesses worth it?", answer: "Worth it when one new customer a month covers the fee and the scope counts pages, content and reporting. At $250 profit per customer, a $299 plan needs about two customers a month. Below that maths, do the free basics yourself first." },
  { question: "What are the best affordable seo services for small businesses?", answer: "Best depends on route: a $97 to $99 platform or AI-assisted plan for tiny budgets, a $299 fixed package for counted basics, a $699 flat managed service, or an agency from $1,500. Beware lists ranking their own product first." },
  { question: "What are professional seo services for small businesses?", answer: "A named team with counted deliverables, local and technical work, content, ethical links, monthly reporting and month-to-month terms. Professional shows in written scope and ownership, not in a higher price or a guarantee." },
  { question: "How to choose affordable seo services for small businesses?", answer: "Compare first-year totals, counted pages and keywords, whether content and links are included, contract and notice period, who does the work, and whether you keep domain, site, profile and analytics access. Read recent reviews, not only averages." },
  { question: "Can SEO be done for $80 a month?", answer: "Not as meaningful human work. Owners asking with about $80 a month are told plainly that a company contracting at that price would mostly be taking the money. Spend it on Search Console, your Business Profile and targeted fixes instead." },
  { question: "Is SEO still worth it in 2027?", answer: "Yes for businesses buyers search for by service and town, provided the work targets those searches and reports enquiries. It is not worth paying for generic articles, link exchanges or reports that never mention calls." },
  { question: "Can ChatGPT do my SEO?", answer: "It can draft and summarise, but it cannot own your profile, fix your site safely, earn real links or be accountable for claims. Unchecked AI articles are the main risk inside the cheapest $97 to $99 plans, so review everything published." },
  { question: "Can I do SEO on my own?", answer: "Yes, the basics: Search Console, a complete Business Profile, service pages that answer buyer questions, reviews and fast mobile pages. Hire help when time, technical fixes or content volume become the bottleneck." },
  { question: "What is the 80/20 rule in SEO?", answer: "Most results come from a small set of moves: the right service pages, a strong local profile, reviews, technical health and a few relevant links. Affordable plans should fund those first, not hundreds of generic posts." },
  { question: "Are money-back ranking guarantees safe?", answer: "Treat them as a red flag. Google warns no one can guarantee a number one ranking, and phrases like Google approved SEO are invented. A guarantee usually hides weak tactics, narrow terms or a refund you will struggle to claim." },
  { question: "Should an SEO provider own my accounts?", answer: "Never. Keep domain, hosting, CMS, Business Profile, Search Console and analytics in your name, and grant removable access. Ownership is the difference between cancelling a service and rebuilding your presence." },
  { question: "What contract length should affordable SEO have?", answer: "Month-to-month with 30 days notice is the fair standard at this price. Early termination fees and long lock-ins need a clear discount in return. Always price the full first year before signing." },
];

export const Route = createFileRoute("/affordable-seo-services-for-small-businesses")({
  head: () => ({
    ...pageHead("Affordable SEO Services for Small Businesses 2027", "Affordable SEO services for small businesses compared by route: $99 platforms, $299 packages, $699 flat plans and agency prices, with first-year maths.", "/affordable-seo-services-for-small-businesses"),
    scripts: [
      jsonLdScript(breadcrumbSchema([{ name: "Home", path: "/" }, { name: "SEO Services", path: "/category/seo-services" }, { name: "Affordable SEO Services for Small Businesses", path: "/affordable-seo-services-for-small-businesses" }])),
      jsonLdScript(faqSchema(faqs)),
      jsonLdScript({ "@context": "https://schema.org", "@type": "ItemList", name: "Affordable SEO services for small businesses by published price", itemListElement: ["Distribb Pro $97 a month, autopilot platform, backlink exchange", "Ranked AI Standard $99 a month per website, month to month", "SEOValley from $250 a month, month to month reported", "The Affordable SEO Services $299, $599 or $999 a month, month to month", "Momentum by Morningscore $699 a month flat, cancel anytime", "The HOTH Starter $1,000 a month managed plan"].map((name, i) => ({ "@type": "ListItem", position: i + 1, name })) }),
    ],
  }),
  component: AffordableSmallBusinesses,
});

function InlineQuestions({ items }: { items: { question: string; answer: string }[] }) {
  return <div className="hub-inline-questions">{items.map((item) => <details className="glass hub-inline-question" key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div>;
}

function CostHelper() {
  const [monthly, setMonthly] = useState(299);
  const [months, setMonths] = useState(12);
  const [profit, setProfit] = useState(250);
  const rows = useMemo(() => ({ total: monthly * months, customers: Math.ceil(monthly / Math.max(1, profit)), exact: monthly / Math.max(1, profit) }), [monthly, months, profit]);
  const field = (label: string, value: number, set: (n: number) => void, min: number, max: number) => (
    <label>{label}<input type="number" min={min} max={max} value={value} onChange={(e) => set(Math.min(max, Math.max(min, Number(e.target.value) || min)))} /></label>
  );
  return (
    <div className="glass copy-widget">
      <h3 className="copy-widget-title">Affordable SEO First-Year Helper</h3>
      <p>Enter monthly price, months you will honestly give it, and profit per new customer. The helper counts the real spend and customers needed. It does not predict rankings or sales.</p>
      {field("Monthly price ($)", monthly, setMonthly, 0, 100000)}
      {field("Months you will commit", months, setMonths, 1, 60)}
      {field("Profit per new customer ($)", profit, setProfit, 1, 100000)}
      <div className="hub-table-wrap"><table className="hub-table"><caption className="hub-table-caption">Your first-year estimate</caption>
        <thead><tr><th>Line</th><th>Estimate</th></tr></thead>
        <tbody>
          <tr><td>Total spend over the term</td><td>${rows.total.toLocaleString("en-US")}</td></tr>
          <tr><td>New customers needed each month</td><td>{rows.customers.toLocaleString("en-US")} (exact {rows.exact.toFixed(1)})</td></tr>
        </tbody></table></div>
      <p className="tool-note">Worked check: $299 a month for 12 months is $3,588, and at $250 profit per customer needs about 2 customers a month. A $99 plan is $1,188 a year, $699 flat is $8,388, and $1,500 agency entry is $18,000.</p>
    </div>
  );
}

function AffordableSmallBusinesses() {
  return (
    <main className="page-vivid">
      <SampleHero
        breadcrumb={<nav className="hub-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><ArrowRight size={12} aria-hidden="true" /><span aria-current="page">Affordable SEO Services for Small Businesses</span></nav>}
        eyebrow="Service Guide · 2027" title="Affordable SEO Services for Small Businesses"
        subcopy="Four buying routes compared by published price and first-year total, so affordable means counted work, not a guarantee."
        primary={{ label: "Compare Routes", href: "#company" }} secondary={{ label: "Check First Year", href: "#budget" }}
        trust={["Independent guide", "SaaSly USA does not sell SEO services", "No affiliate links on this page"]}
        caption="Platform, package, flat plan, agency." chip={{ label: "Prices checked", detail: "Named sources, Dec 2026" }}
      />
      <PageTools title="Affordable SEO Services for Small Businesses" summary="Affordable SEO services for small businesses compared by route: $99 platforms, $299 packages, $699 flat plans and agency prices, with first-year maths." pdfHref="/pdf/affordable-seo-services-for-small-businesses-guide.pdf" pdfLabel="Free PDF: Affordable SEO for Small Businesses Guide" />

      <section className="container section" aria-label="The short answer">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE SHORT ANSWER</span>
          <h2>What Are <span>Affordable SEO Services for Small Businesses?</span></h2>
          <p className="hub-direct-answer">Affordable SEO services for small businesses are counted monthly plans that fix your site, local profile and service pages so buyers find you on Google. Published prices run $97 to $999 a month, with flat managed plans near $699 and agencies from $1,500.</p>
        </div></div>
        <ImageBand src="/pages/affordable-seo-services-for-small-businesses.webp" alt="Small shopfronts under rising search chart bars" title="Affordable is a route, not a sticker price" text="A $99 platform, a $299 package and a $1,500 agency buy very different work. Compare scope and first-year totals." chips={["Platforms from $97/mo", "Packages from $299/mo", "Agency lists from $1,500/mo"]} />
        <nav className="hub-toc" aria-label="On this page"><a href="#company">Compare Routes</a><a href="#cost">Cost</a><a href="#included">What Is Included</a><a href="#risk">Risk and Ownership</a><a href="#choose">How to Choose</a><a href="#budget">First-Year Helper</a><a href="#related">Related Guides</a><a href="#faq">FAQ</a></nav>
        <div className="hub-problem-strip glass">
          <div><Wallet size={22} /><strong>$80 budgets</strong><span>Too small for human work.</span></div>
          <div><Eye size={22} /><strong>Biased lists</strong><span>Own product ranked first.</span></div>
          <div><ShieldCheck size={22} /><strong>Fake guarantees</strong><span>Money back if no rank.</span></div>
          <div><KeyRound size={22} /><strong>Account ownership</strong><span>Domain and profile must stay yours.</span></div>
        </div>
      </section>

      <section className="container section hv-light hv-light-cream" id="company">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">COMPARE BEFORE YOU SIGN</span>
          <h2>Best <span>Affordable SEO Services for Small Businesses</span> by Route</h2>
          <p>An affordable seo services company in usa sells one of four routes: an autopilot platform, a fixed package, a flat managed service, or a full agency. Best affordable seo services for small businesses lists often rank the list maker own product first, so read the disclosure before the ranking. SaaSly USA has not bought these services and earns nothing from naming them.</p>
        </div></div>
        <VividCarousel title="Affordable SEO routes on this page" caption="Prices checked December 2026 from named provider and guide sources. Confirm scope, content, links and notice period before you sign." items={[
          { name: "Distribb Pro", tag: "$97 a month", text: "Autopilot articles and exchange links. Own-product list, review output." },
          { name: "Ranked AI Standard", tag: "$99 a month", text: "25 keywords, weekly article, about 4 links. Month to month." },
          { name: "SEOValley", tag: "From $250 a month", text: "Small sites with a few services, month to month reported." },
          { name: "Affordable SEO Starter", tag: "$299 a month", text: "Audit, 5 to 8 keywords, five pages. No new content listed." },
          { name: "Affordable SEO Standard", tag: "$599 a month", text: "Adds pages, local work, links and a strategy call." },
          { name: "Momentum", tag: "$699 a month flat", text: "Fixes, content and AI search. List maker own service." },
          { name: "The HOTH Starter", tag: "$1,000 a month", text: "Managed campaign step-up tier." },
          { name: "Agency entry", tag: "From $1,500 a month", text: "Where most agency lists start, per Distribb comparison." },
        ]} />
        <div className="hub-table-wrap"><table className="hub-table"><caption className="hub-table-caption">Routes by published price, scope and term</caption>
          <thead><tr><th>Provider</th><th>Published price</th><th>Counted scope</th><th>Term</th><th>Source and date</th></tr></thead>
          <tbody>
            <tr><td>Distribb</td><td>$97 Pro / $495 Accelerator</td><td>Autopilot articles, exchange links; human review on Accelerator</td><td>Cancel anytime reported</td><td>Own comparison checked 3 Oct 2026</td></tr>
            <tr><td>Ranked AI</td><td>$99 / $198 / $349 per website</td><td>25 to 100 keywords, weekly articles, outreach links</td><td>Month to month, 7-day trial</td><td>Morningscore list 23 Dec 2026</td></tr>
            <tr><td>SEOValley</td><td>From $250/mo</td><td>Small-site package</td><td>Month to month reported</td><td>Morningscore list 23 Dec 2026</td></tr>
            <tr><td>The Affordable SEO Services</td><td>$299 / $599 / $999/mo</td><td>5 to 20 pages, 5 to 30 keywords, links on higher tiers</td><td>Month to month, 30 days notice</td><td>Own pricing pages, Dec 2026</td></tr>
            <tr><td>Boostability</td><td>Listings $49, starter $299-$499/mo</td><td>Managed local basics</td><td>Early termination may apply</td><td>Distribb and Morningscore, Oct-Dec 2026</td></tr>
            <tr><td>Momentum by Morningscore</td><td>$699/mo flat</td><td>Fixes, content and AI search done for you</td><td>Cancel anytime</td><td>Own list 23 Dec 2026, disclosed</td></tr>
            <tr><td>The HOTH</td><td>Starter $1,000/mo</td><td>Managed SEO campaign</td><td>Confirm before signing</td><td>Distribb comparison 3 Oct 2026</td></tr>
          </tbody></table></div>
        <InlineQuestions items={[
          { question: "How much should SEO cost for a small business?", answer: "Published affordable plans run $97 to $999 a month, flat plans near $699, agencies from $1,500." },
          { question: "Can SEO be done for $80 a month?", answer: "Not as meaningful human work. Do the free basics and targeted fixes instead." },
          { question: "Are money-back ranking guarantees safe?", answer: "No. Google warns no one can guarantee a number one ranking. Treat it as a red flag." },
        ]} />
      </section>

      <section className="container section" id="cost">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">SOURCED COSTS</span>
          <h2>How Much Do <span>Affordable SEO Services for Small Businesses</span> Cost?</h2>
          <p>Price follows who does the work. Platforms automate articles and links, packages count pages and keywords, flat services add a team, and agencies add strategy. Sources disagree where starter tiers exclude content or links, so the disagreement is shown instead of averaged away.</p>
        </div></div>
        <BarChart title="Published affordable SEO prices checked December 2026" note="Dollars per month, named sources" rows={[
          { label: "Distribb Pro platform", value: 97, display: "$97" },
          { label: "Ranked AI Standard", value: 99, display: "$99" },
          { label: "SEOValley entry", value: 250, display: "$250" },
          { label: "Affordable SEO Starter", value: 299, display: "$299" },
          { label: "Affordable SEO Standard", value: 599, display: "$599" },
          { label: "Momentum flat plan", value: 699, display: "$699" },
          { label: "Affordable SEO Premium", value: 999, display: "$999" },
          { label: "HOTH Starter managed", value: 1000, display: "$1,000" },
        ]} caption="Published starting prices, not quotes. First year is twelve times the monthly figure." />
        <div className="hub-table-wrap"><table className="hub-table"><caption className="hub-table-caption">What published sources say, with disagreement shown</caption>
          <thead><tr><th>Source</th><th>Figure</th><th>What it means</th></tr></thead>
          <tbody>
            <tr><td>Morningscore list, 23 Dec 2026</td><td>$99 to $1,000/mo across seven services</td><td>Prices checked on provider sites; own Momentum disclosed</td></tr>
            <tr><td>Affordable SEO cost guide, 2026</td><td>USA small business $299 to $3,000/mo</td><td>Under $299 not recommended by the seller itself</td></tr>
            <tr><td>Distribb comparison, 3 Oct 2026</td><td>Most agency lists start $1,500/mo</td><td>Fair agency price, not a few-hundred budget</td></tr>
            <tr><td>Ahrefs poll via Nathan Ojaokomo, Nov 2026</td><td>Agencies about $1,819, freelancers about $1,150</td><td>About 42 percent charged $250 to $1,000</td></tr>
            <tr><td>Perceptive guide, 28 Nov 2026</td><td>Packages starting $3,000/mo</td><td>Affordable label spans thirty times the $99 floor</td></tr>
            <tr><td>Affordable SEO plan reads, Dec 2026</td><td>Standard links 2-4 vs 4-6 a month</td><td>Own pages disagree; confirm link count in writing</td></tr>
          </tbody></table></div>
        <p className="copy-body">Affordable seo services small business buyers should price the tier that includes content, local work and links, not the headline tier. A $299 starter with no new content is a setup plan. The real comparison is $599 counted package against $699 flat managed against $1,500 agency entry, each over a full year.</p>
        <InlineQuestions items={[
          { question: "Is affordable seo services for small businesses worth it?", answer: "When one or two new customers a month cover the fee and scope is counted in writing." },
          { question: "What contract length should affordable SEO have?", answer: "Month-to-month with 30 days notice. Price any lock-in over the full term." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="included">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE PLAYBOOK</span>
          <h2>What Does <span>Affordable SEO Services for Small Businesses</span> Include?</h2>
          <p>Professional seo services for small businesses fund the 80/20 first: service pages buyers search, a complete local profile, reviews, technical health and a few relevant links, reported against enquiries every month.</p>
        </div></div>
        <GradientCards cols={4} items={[
          [Search, "Service Pages That Match Searches", "One clear page per service and town you serve."],
          [Eye, "Local Profile and Reviews", "Categories, photos, hours and steady review requests."],
          [ClipboardList, "Technical Basics Fixed", "Indexing, speed, titles and Search Console setup."],
          [BadgeCheck, "Reporting Against Enquiries", "Calls and forms beside rankings, every month."],
        ]} />
        <SplitPanel goodTitle="Affordable and honest" good={["Counted pages, keywords and links", "Month-to-month, 30 days notice", "You own domain, site and profiles", "Recent reviews you can read", "AI content reviewed before publishing"]} badTitle="Cheap and risky" bad={["Guaranteed rankings or money back", "Google approved or secret method claims", "Link exchanges sold as outreach", "Starter tier with no content or local work", "Provider owns your accounts"]} />
      </section>

      <section className="container section" id="risk">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">RISK AND OWNERSHIP</span>
          <h2>Listicle Bias, Guarantees and <span>Ownership Checks</span></h2>
          <p>Two of the ranking lists for this search sell their own service, and one $99 provider advertises a money-back ranking guarantee with Google approved wording. Google hiring guidance is blunt: no one can guarantee a number one ranking. Read disclosures and recent reviews before prices.</p>
        </div></div>
        <div className="hub-two-cards copy-gap">
          <article className="glass hub-check-card"><h3>Own Every Account</h3><p>Domain, hosting, CMS, Business Profile, Search Console and analytics stay in your name. Grant removable access only, and keep content files and reports in your drive.</p></article>
          <article className="glass hub-check-card"><h3>Review the Cheap Output</h3><p>At $97 to $99, articles and links are automated or exchanged. Approve claims, prices and links before publishing, or the saving becomes a cleanup bill.</p></article>
        </div>
        <FlowSteps title="A safe affordable SEO start" note="Free basics first, counted plan second" steps={[[Search, "Free baseline", "Search Console and profile"], [ClipboardList, "Counted scope", "Pages, content, links"], [CalendarClock, "Month to month", "30 days notice standard"], [BadgeCheck, "Monthly review", "Enquiries, not rankings only"], [Scale, "Scale or exit", "Accounts already yours"]]} caption="Give counted work three to six months. Keep exit at thirty days." />
        <InlineQuestions items={[
          { question: "Should an SEO provider own my accounts?", answer: "Never. Keep every account in your name and grant removable access." },
          { question: "Can ChatGPT do my SEO?", answer: "Drafts yes, accountability no. Review every AI article and claim before publishing." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-cream" id="choose">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">CHOOSE WELL</span>
          <h2>How to Choose <span>Affordable SEO Services for Small Businesses</span></h2>
          <p>Ask every provider the same questions and compare written answers. Affordable seo services for small businesses reviews matter most when they are recent, because small teams change and quality churns. A shortlist with counted scope beats a ranked list with a sales agenda.</p>
        </div></div>
        <ChecklistPanel title="Questions to ask before you sign" items={["Which pages, keywords, content and links are counted each month?", "Is local profile work in my tier or the next one up?", "What is the first-year total, setup fee and notice period?", "Who does the work, and is AI or subcontracting used?", "Can I approve articles and links before they publish?", "Which accounts do I own, and how is access removed?", "What enquiries and calls appear in the monthly report?", "What do your most recent reviews complain about?"]} />
        <GradientCards cols={3} items={[[Wallet, "Platform Route", "$97 to $99 automation when you will review output yourself."], [Compass, "Package Route", "$299 to $699 counted work with a person accountable."], [ShieldCheck, "Agency Route", "$1,000 to $1,500 plus when competition or locations demand it."]]} />
      </section>

      <section className="container section" id="budget">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">FREE WORKING HELPER</span>
          <h2>Affordable SEO <span>First-Year Helper</span></h2>
          <p>Match monthly price and honest commitment length to customer profit before you sign.</p>
        </div></div>
        <CostHelper />
      </section>

      <section className="container section" id="related" aria-label="Related guides">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">KEEP READING</span>
          <h2>Related <span>SEO Buying Guides</span></h2>
          <p>Compare the singular budget guide, monthly terms and freelance route next.</p>
        </div></div>
        <div className="tool-related-grid">
          <Link to="/affordable-seo-services-for-small-business" className="glass hub-related-card"><Wallet size={24} /><h3>Affordable SEO for Small Business</h3><p>One business budget reality, DIY floor and local first.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
          <Link to="/affordable-seo-services" className="glass hub-related-card"><Scale size={24} /><h3>Affordable SEO Services</h3><p>Counted scope per tier, not the cheapest ticket.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
          <Link to="/monthly-seo-services" className="glass hub-related-card"><CalendarClock size={24} /><h3>Monthly SEO Services</h3><p>Retainer scope, contract length and cancellation terms.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
          <Link to="/category/seo-services" className="glass hub-related-card"><FileText size={24} /><h3>SEO Services Hub</h3><p>Every SEO service guide in one place.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
        </div>
      </section>

      <section className="container section hv-light hv-light-sky" id="faq" aria-label="Frequently asked questions">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">QUESTIONS, ANSWERED</span>
          <h2>Affordable SEO Services for Small Businesses <span>FAQ</span></h2>
        </div></div>
        <div className="faq-list">{faqs.map((f) => <details className="glass faq-item" key={f.question}><summary>{f.question}</summary><p>{f.answer}</p></details>)}</div>
      </section>

      <section className="container">
        <div className="final-cta">
          <span className="eyebrow">COUNTED WORK, CLEAR TERM</span>
          <h2>Affordable SEO Services for Small Businesses<br /><span>Routes, Prices and First Year Compared</span></h2>
          <p>Start month to month, own your accounts, then count customers.</p>
          <a href="#budget" className="button primary">Check First Year <ArrowRight size={18} /></a>
          <div className="cta-orbit" aria-hidden="true" />
        </div>
        <DisclosureNote />
      </section>
      <MascotChat pageTitle="Affordable SEO Services for Small Businesses" summary="Affordable SEO services for small businesses compared by route: $99 platforms, $299 packages, $699 flat plans and agency prices, with first-year maths." faqs={faqs} />
    </main>
  );
}
