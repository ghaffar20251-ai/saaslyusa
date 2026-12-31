import { createFileRoute, Link } from "@tanstack/react-router";
import { numericFieldProps, parseNumericField } from "@/lib/numeric-field";
import { NumericFieldNote } from "@/components/saasly/numeric-note";
import { useMemo, useState } from "react";
import {
  ArrowRight, BadgeCheck, CalendarClock, ClipboardList, Compass, FileText,
  KeyRound, Scale, Search, ShieldCheck, TriangleAlert, Wallet,
} from "lucide-react";
import { SampleHero } from "@/components/saasly/hero";
import { ImageBand } from "@/components/saasly/home-visuals";
import {
  BarChart, ChecklistPanel, FlowSteps, GradientCards, SplitPanel, VividCarousel,
} from "@/components/saasly/page-visuals";
import { MascotChat, PageTools } from "@/components/saasly/value-stack";
import { DisclosureNote } from "@/components/saasly/site";
import { breadcrumbSchema, faqSchema, jsonLdScript, pageHead } from "@/lib/catalog";

// Primary keyword: monthly seo services. SaaSly USA does not sell
// monthly SEO. Independent buying guide. Prices and contract terms
// are named source figures checked December 2026.
const faqs = [
  { question: "How much does monthly SEO cost?", answer: "Published entry plans start at $199 a month for basic on-page work, counted local plans run $595 to $995, and full-service agency plans start at $2,900. The Ahrefs survey of 439 providers found the most common retainer was $501 to $1,000 a month." },
  { question: "What do monthly SEO services include?", answer: "A solid retainer counts monthly work: technical fixes, page and content updates, local profile and review work, authority links and reporting tied to inquiries. If deliverables are not counted in writing, the month can fill with filler tasks." },
  { question: "Is SEO still worth it in 2027?", answer: "Yes, when searches in your market bring buyers and the scope targets those searches. Google results and AI answers both draw on clear, useful pages. Worth it depends on customer profit against the retainer, not on traffic alone." },
  { question: "How much should I expect to pay for SEO?", answer: "Budget by scope. Lean local work sits near $500 to $1,000 a month, growth plans near $995 to $2,500, and enterprise retainers $2,900 and up. Coalition publishes averages from $1,000 local to $3,800 ecommerce a month." },
  { question: "Is it worth paying for SEO services monthly?", answer: "Monthly beats one-off when competitors keep publishing and your pages need steady technical, content and authority work. It is not worth it when scope is vague, reporting shows impressions only, or customer profit cannot cover the fee." },
  { question: "Can ChatGPT do my SEO?", answer: "ChatGPT can draft and summarize, but it cannot crawl your site, fix indexing, earn links or know your customers. Use AI as an assistant inside a counted plan, with a human checking facts, pages and results." },
  { question: "Can I do SEO on my own instead of a monthly plan?", answer: "Yes, for a small local site with time to learn: Business Profile, service pages, reviews and Search Console basics. A monthly plan buys specialist hours and consistency when your time earns more elsewhere." },
  { question: "Is AI replacing SEO?", answer: "No. AI answers change where clicks land, but answer engines cite pages that rank and prove expertise. Monthly work now adds AI visibility tracking beside rankings, clicks and conversions." },
  { question: "Why is SEO so expensive?", answer: "You pay for specialist hours across technical work, content, links and reporting, plus tools. Cheap plans cut scope, usually links or senior time. Compare counted deliverables per month, not the headline price." },
  { question: "How long do monthly SEO services take to show results?", answer: "Judge over months, not weeks. Google says changes can take hours to several months to show, and whole-site improvement can take several months to confirm. Technical and local fixes usually move first." },
  { question: "What contract length should monthly SEO have?", answer: "Month-to-month or a short 3-month start protects you while results build. Six-month commitments, like every WebFX SEO plan, need counted scope and a clear exit. Always ask the cancellation notice in writing." },
  { question: "What are affordable monthly SEO services?", answer: "A counted plan near $500 to $995 a month aimed at local pages, reviews and technical basics first. Entry $199 plans cover on-page basics only, with no link building listed, so they suit low-competition niches." },
  { question: "What should a monthly SEO report show?", answer: "Work shipped with counts, Search Console clicks and queries, rankings for money searches, calls and inquiries, and next month priorities. Impressions and keyword counts alone do not prove the retainer earns." },
  { question: "Who owns the accounts and content in a monthly plan?", answer: "You should. Analytics, Search Console, Business Profile, content and files stay in your accounts with the provider as a removable user. Confirm ownership before the first payment, not at cancellation." },
  { question: "Are monthly SEO services worth it for a small business?", answer: "Worth it when a few extra customers a month cover the fee and scope targets buying searches. Run the commitment helper below with your price, term and customer profit before you sign." },
];

export const Route = createFileRoute("/monthly-seo-services")({
  head: () => ({
    ...pageHead(
      "Monthly SEO Services Cost and Plans 2027",
      "Monthly SEO services compared by published price, counted scope, contract length and cancellation terms, with commitment math before you sign.",
      "/monthly-seo-services",
    ),
    scripts: [
      jsonLdScript(breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "SEO Services", path: "/category/seo-services" },
        { name: "Monthly SEO Services", path: "/monthly-seo-services" },
      ])),
      jsonLdScript(faqSchema(faqs)),
      jsonLdScript({
        "@context": "https://schema.org", "@type": "ItemList",
        name: "Monthly SEO services by published price",
        itemListElement: [
          "TemplateMonster monthly SEO from $199 a month, no link building listed",
          "Loganix Standard $500 setup then $500 a month, 2 links a month",
          "Enlightened Media Local $595, Growth $995, Dominate $1,750 or more a month",
          "Coalition Technologies averages $1,000 local to $3,800 ecommerce a month",
          "WebFX Silver $2,900 to Diamond $9,200 a month, 6-month commitment",
        ].map((name, i) => ({ "@type": "ListItem", position: i + 1, name })),
      }),
    ],
  }),
  component: MonthlySeo,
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

function CostHelper() {
  const [monthlyText, setMonthlyText] = useState("995"); const monthly = parseNumericField(monthlyText, 0, 100000);
  const [monthsText, setMonthsText] = useState("12"); const months = parseNumericField(monthsText, 1, 60, { integer: true });
  const [setupText, setSetupText] = useState("0"); const setup = parseNumericField(setupText, 0, 100000);
  const [profitText, setProfitText] = useState("250"); const profit = parseNumericField(profitText, 1, 100000);
  const rows = useMemo(() => {
    const commitment = monthly * months + setup;
    return {
      commitment,
      year: monthly * 12 + setup,
      customers: Math.ceil(monthly / Math.max(1, profit)),
    };
  }, [monthly, months, setup, profit]);
  return (
    <div className="glass copy-widget">
      <h3 className="copy-widget-title">Monthly SEO Commitment Helper</h3>
      <p>Enter the monthly price, minimum term in months, any setup fee and profit per new customer. The helper counts the true commitment and customers needed. It does not predict rankings or sales.</p>
      <label>Monthly price ($)
        <input {...numericFieldProps(monthlyText, setMonthlyText)} /><NumericFieldNote text={monthlyText} min={0} max={100000} />
      </label>
      <label>Minimum term (months)
        <input {...numericFieldProps(monthsText, setMonthsText, { integer: true })} /><NumericFieldNote text={monthsText} min={1} max={60} integer />
      </label>
      <label>Setup fee ($)
        <input {...numericFieldProps(setupText, setSetupText)} /><NumericFieldNote text={setupText} min={0} max={100000} />
      </label>
      <label>Profit per new customer ($)
        <input {...numericFieldProps(profitText, setProfitText)} /><NumericFieldNote text={profitText} min={1} max={100000} />
      </label>
      <div className="hub-table-wrap">
        <table className="hub-table">
          <caption className="hub-table-caption">Your commitment estimate</caption>
          <thead><tr><th>Line</th><th>Estimate</th></tr></thead>
          <tbody>
            <tr><td>Minimum commitment total</td><td>${rows.commitment.toLocaleString("en-US", { maximumFractionDigits: 2 })}</td></tr>
            <tr><td>First year total</td><td>${rows.year.toLocaleString("en-US", { maximumFractionDigits: 2 })}</td></tr>
            <tr><td>New customers needed each month</td><td>{rows.customers.toLocaleString("en-US")}</td></tr>
          </tbody>
        </table>
      </div>
      <p className="tool-note">Worked check: $995 a month for 12 months is $11,940, and at $250 profit per customer needs about 4 customers a month. A $2,900 plan on a 6-month commitment is $17,400 before you can leave. A $500 setup plus $500 a month is $6,500 in year one.</p>
    </div>
  );
}

function MonthlySeo() {
  return (
    <main className="page-vivid">
      <SampleHero
        breadcrumb={<nav className="hub-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><ArrowRight size={12} aria-hidden="true" /><span aria-current="page">Monthly SEO Services</span></nav>}
        eyebrow="Service Guide · 2027"
        title="Monthly SEO Services"
        subcopy="Published prices, counted monthly scope and contract terms compared, so the retainer you sign earns its keep every month."
        primary={{ label: "Compare Plans", href: "#company" }}
        secondary={{ label: "Check Commitment", href: "#budget" }}
        trust={["Independent guide", "SaaSly USA does not sell SEO", "No affiliate links on this page"]}
        caption="Counted scope, clear term, your accounts."
        chip={{ label: "Prices checked", detail: "Named sources, Dec 2026" }}
      />
      <PageTools title="Monthly SEO Services" summary="Monthly SEO services compared by published price, counted scope, contract length and cancellation terms, with commitment math before you sign." pdfHref="/pdf/monthly-seo-services-guide.pdf" pdfLabel="Free PDF: Monthly SEO Services Guide" />

      <section className="container section" aria-label="The short answer">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE SHORT ANSWER</span>
          <h2>What Are <span>Monthly SEO Services?</span></h2>
          <p className="hub-direct-answer">
            Monthly SEO services are an ongoing retainer where a
            provider improves your Google visibility every month:
            technical fixes, pages and content, local profile work,
            authority links and reporting. Published plans run
            from $199 basic to $2,900 full-service and up.
           Counted local plans run $595 to $995, and the most common retainer band is $501 to $1,000.</p>
        </div></div>
        <ImageBand
          src="/pages/monthly-seo-services.webp"
          alt="Monthly calendar of SEO work beside a rising search visibility line"
          title="The month is the product. Count what ships in it"
          text="Prices differ because scope and contract length differ. Compare deliverables per month and the exit terms."
          chips={["Entry plans from $199/mo", "Most common $501 to $1,000", "Terms: monthly to 6-month lock"]}
        />
        <nav className="hub-toc" aria-label="On this page">
          <a href="#company">Compare Plans</a><a href="#cost">Cost</a>
          <a href="#included">What Is Included</a><a href="#contract">Contract and Ownership</a>
          <a href="#choose">How to Choose</a><a href="#budget">Commitment Helper</a>
          <a href="#related">Related Guides</a><a href="#faq">FAQ</a>
        </nav>
        <div className="hub-problem-strip glass">
          <div><CalendarClock size={22} /><strong>Lock-in first</strong><span>Six months before proof.</span></div>
          <div><ClipboardList size={22} /><strong>Uncounted scope</strong><span>Filler tasks fill the month.</span></div>
          <div><Wallet size={22} /><strong>Setup fee surprise</strong><span>Headline price is not year one.</span></div>
          <div><KeyRound size={22} /><strong>Accounts in their name</strong><span>Leaving means starting over.</span></div>
        </div>
      </section>

      <section className="container section hv-light hv-light-cream" id="company">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">COMPARE BEFORE YOU SIGN</span>
          <h2>Best <span>Monthly SEO Services</span> Plans Compared</h2>
          <p>
            Monthly seo packages split four ways: lean on-page
            plans, link-only packages, counted local retainers and
            full-service agency plans. Ongoing monthly seo services
            differ most on counted scope and minimum term, not on
            promises. SaaSly USA has not bought these services and
            earns nothing from naming them.
          </p>
        </div></div>
        <VividCarousel
          title="Monthly SEO plans on this page"
          caption="Prices and terms checked December 2026 from named provider and guide sources. Confirm scope, term and cancellation before you sign."
          items={[
            { name: "TemplateMonster", tag: "From $199 a month", text: "Checkup, setup, keyword research for 5 pages, 1,800 words a month. No links listed." },
            { name: "Loganix Standard", tag: "$500 setup, then $500/mo", text: "Two guest post links a month. No minimum term, 30-day cancellation." },
            { name: "Enlightened Media", tag: "$595 to $1,750+/mo", text: "Local, Growth and Dominate plans. 3-month start, then month to month." },
            { name: "Thrive Agency", tag: "From $500 a month", text: "Full-service entry with month-to-month terms reported." },
            { name: "Coalition Technologies", tag: "Averages $1,000 to $3,800/mo", text: "Published averages by campaign type, custom scope, no fixed package." },
            { name: "WebFX", tag: "$2,900 to $9,200/mo", text: "Five published tiers with AI tracking. Every plan: 6-month commitment." },
            { name: "Mannix Marketing", tag: "Quote only in reads", text: "Monthly packages named, price not printed in sources read." },
            { name: "LP Agency", tag: "Quote only in reads", text: "National monthly packages, dedicated account management named." },
          ]}
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">Plans by published price, scope and term</caption>
            <thead><tr><th>Provider</th><th>Published price</th><th>Counted scope</th><th>Term</th><th>Source and date</th></tr></thead>
            <tbody>
              <tr><td>TemplateMonster</td><td>From $199/mo</td><td>5 pages, 1,800 words/mo, no links listed</td><td>Monthly plan</td><td>Package reads, Nov 2026</td></tr>
              <tr><td>Loganix</td><td>$500 setup, $500 or $1,000/mo</td><td>2 links a month, review in setup</td><td>No minimum, 30-day notice</td><td>Package reviews, Dec 2026</td></tr>
              <tr><td>Enlightened Media</td><td>$595 / $995 / $1,750+/mo</td><td>Local to multi-city, Growth 4 content pieces</td><td>3-month start, then monthly</td><td>Provider page, Dec 2026</td></tr>
              <tr><td>Thrive Agency</td><td>From $500/mo</td><td>Full-service entry scope by quote</td><td>Month to month reported</td><td>Agency reads, Dec 2026</td></tr>
              <tr><td>Coalition Technologies</td><td>Averages $1,000-$3,800/mo</td><td>Custom scope, averages not packages</td><td>Month to month reported</td><td>Pricing page, Dec 2026</td></tr>
              <tr><td>WebFX</td><td>$2,900-$9,200/mo</td><td>150-300 phrases, 2-8 content assets/mo</td><td>6-month commitment</td><td>WebFX pricing, Dec 2026</td></tr>
            </tbody>
          </table>
        </div>
        <InlineQuestions items={[
          { question: "How much does monthly SEO cost?", answer: "From $199 basic to $2,900 full-service, with $501 to $1,000 the most common retainer band." },
          { question: "How much should I expect to pay for SEO?", answer: "Lean local $500 to $1,000, growth $995 to $2,500, enterprise $2,900 and up a month." },
          { question: "What contract length should monthly SEO have?", answer: "Month-to-month or a 3-month start. Six-month locks need counted scope and a clear exit." },
        ]} />
      </section>

      <section className="container section" id="cost">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">SOURCED COSTS</span>
          <h2>How Much Do <span>Monthly SEO Services</span> Cost?</h2>
          <p>
            Average seo cost per month depends on what the month
            contains. Lean plans buy on-page basics, link packages
            buy two links, counted retainers buy pages, profile
            work and reporting, and enterprise plans buy a team.
            Published sources differ because they measure different months,
            so compare counted scope.
          </p>
        </div></div>
        <BarChart
          title="Published monthly SEO prices checked December 2026"
          note="Dollars per month, named sources"
          rows={[
            { label: "TemplateMonster entry plan", value: 199, display: "$199" },
            { label: "Loganix Standard, 2 links", value: 500, display: "$500" },
            { label: "Enlightened Media Local", value: 595, display: "$595" },
            { label: "Enlightened Media Growth", value: 995, display: "$995" },
            { label: "Coalition metro local average", value: 2000, display: "$2,000" },
            { label: "WebFX Silver entry tier", value: 2900, display: "$2,900" },
            { label: "Coalition ecommerce average", value: 3800, display: "$3,800" },
          ]}
          caption="Published prices and averages, not quotes. Setup fees and minimum terms sit on top where stated."
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">What published sources say, with disagreement shown</caption>
            <thead><tr><th>Source</th><th>Figure</th><th>What it means</th></tr></thead>
            <tbody>
              <tr><td>TemplateMonster reads, Nov 2026</td><td>From $199/mo, no link building listed</td><td>On-page basics for low-competition sites</td></tr>
              <tr><td>Loganix reviews, Dec 2026</td><td>$500 setup, then $500 or $1,000/mo</td><td>Two links a month is the whole deliverable</td></tr>
              <tr><td>Enlightened Media, Dec 2026</td><td>$595 / $995 / $1,750+ a month</td><td>Counted local to multi-city scope</td></tr>
              <tr><td>Coalition pricing page, Dec 2026</td><td>Averages $1,000 local to $3,800 ecommerce</td><td>Budget guidance, not a fixed package</td></tr>
              <tr><td>WebFX pricing, Dec 2026</td><td>$2,900 to $9,200/mo, 6-month commitment</td><td>Team, AI tracking, $17,400 minimum entry</td></tr>
              <tr><td>Ahrefs survey, 439 providers</td><td>Average about $2,917/mo, common $501-$1,000</td><td>Older survey, checked Dec 2026</td></tr>
            </tbody>
          </table>
        </div>
        <p className="copy-body">
          Affordable monthly seo services usually means a counted
          local scope near $595 to $995, or a lean $199 plan where
          links are not the bottleneck. Seo services monthly
          pricing only makes sense beside term: a $995 plan you can
          leave after 3 months risks $2,985, while a $2,900 plan
          locked for 6 months risks $17,400. Monthly seo services
          rates are a commitment total, not a monthly sticker.
        </p>
        <InlineQuestions items={[
          { question: "Is it worth paying for SEO services monthly?", answer: "Yes when scope is counted and customer profit covers the fee. No when reporting shows impressions only." },
          { question: "Why is SEO so expensive?", answer: "Specialist hours across technical, content, links and reporting. Cheap plans cut scope." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="included">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE PLAYBOOK</span>
          <h2>What Does <span>Monthly SEO Services</span> Include?</h2>
          <p>
            A solid monthly retainer runs in phases. Month 1 to 2
            fixes the foundation, then content, authority and
            reporting compound. Every month should ship counted
            work tied to searches that bring inquiries.
          </p>
        </div></div>
        <GradientCards cols={4} items={[
          [Search, "Foundation First", "Crawl, index, speed and internal linking fixes before scaling content."],
          [FileText, "Content and Intent", "Money pages refreshed first, then new service and comparison pages."],
          [ShieldCheck, "Authority Safely", "Editorial outreach and digital PR, never bulk link packages."],
          [ClipboardList, "Reporting That Counts", "Rankings, non-brand clicks, conversions and AI citations monthly."],
        ]} />
        <SplitPanel
          goodTitle="A month that builds your asset"
          good={["Exact counts: fixes, pages, links, dev tickets", "Reports tied to calls and inquiries", "Your accounts, content and data", "Short start, then month to month", "Next month priorities in writing"]}
          badTitle="A month that rents you reports"
          bad={["Guaranteed rankings or AI placement", "Same filler tasks every month", "Impressions and keyword counts only", "Six-month lock, vague scope", "Logins and content held hostage"]}
        />
      </section>

      <section className="container section" id="contract">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">CONTRACT AND OWNERSHIP</span>
          <h2>Term, Cancellation and <span>Ownership Checks</span></h2>
          <p>
            Google warns that nobody can guarantee a #1 ranking
            and tells owners to beware guarantee claims. The
            contract is where monthly SEO risk hides: minimum
            term, setup fee, cancellation notice and who owns the
            accounts and content when you leave.
          </p>
        </div></div>
        <div className="hub-two-cards copy-gap">
          <article className="glass hub-check-card">
            <h3>Price the Whole Commitment</h3>
            <p>Multiply monthly price by minimum term and add setup. Month-to-month at $500 risks one month. A 3-month start at $995 risks $2,985. A 6-month lock at $2,900 risks $17,400 before proof.</p>
          </article>
          <article className="glass hub-check-card">
            <h3>Own the Four Things</h3>
            <p>Domain, Analytics and Search Console, Business Profile, and published content, all in your accounts. Confirm the provider works as a removable user and files live in your drive.</p>
          </article>
        </div>
        <FlowSteps
          title="A safe monthly SEO start"
          note="Short term first, scale second"
          steps={[
            [Search, "Audit and baseline", "Search Console data first"],
            [ClipboardList, "Counted scope", "Deliverables per month"],
            [CalendarClock, "Short start", "Monthly or 3-month term"],
            [BadgeCheck, "Monthly review", "Inquiries, not impressions"],
            [Scale, "Scale or exit", "Ownership already yours"],
          ]}
          caption="Results take months. Your exit should not."
        />
        <InlineQuestions items={[
          { question: "How long do monthly SEO services take to show results?", answer: "Months, not weeks. Google says changes can take hours to several months to show." },
          { question: "Who owns the accounts and content in a monthly plan?", answer: "You should, from day one, with the provider as a removable user." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-cream" id="choose">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">CHOOSE WELL</span>
          <h2>How to Choose <span>Monthly SEO Services</span></h2>
          <p>
            Ask every provider the same questions and compare
            written answers. Best monthly seo services lists are
            marketing. Counted scope, term and ownership decide.
          </p>
        </div></div>
        <ChecklistPanel title="Questions to ask before you sign" items={[
          "What exactly ships each month: fixes, pages, links, tickets?",
          "What is the minimum term, setup fee and cancellation notice?",
          "What is the full commitment total before I can leave?",
          "Which Search Console and inquiry numbers appear in reports?",
          "Are my accounts, content and data in my name from day one?",
          "How are links earned, and which tactics do you refuse?",
          "Who does the work, and is any of it subcontracted?",
          "What happens to content and files if I cancel?",
        ]} />
        <GradientCards cols={3} items={[
          [Wallet, "Lean Route", "Entry on-page or link-only plans when that is the real bottleneck."],
          [Compass, "Counted Retainer", "Local to growth scope with monthly counts and short term."],
          [ShieldCheck, "Full-Service Route", "Agency team and AI tracking when the commitment math works."],
        ]} />
      </section>

      <section className="container section" id="budget">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">FREE WORKING HELPER</span>
          <h2>Monthly SEO <span>Commitment Helper</span></h2>
          <p>Match monthly price, minimum term and setup fee to customer profit before you sign.</p>
        </div></div>
        <CostHelper />
      </section>

      <section className="container section" id="related" aria-label="Related guides">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">KEEP READING</span>
          <h2>Related <span>SEO Buying Guides</span></h2>
          <p>Compare freelance, affordable and marketing bundle routes next.</p>
        </div></div>
        <div className="tool-related-grid">
          <Link to="/freelance-seo-services" className="glass hub-related-card"><Compass size={24} /><h3>Freelance SEO Services</h3><p>One specialist, marketplace fees and vetting checks.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
          <Link to="/affordable-seo-services" className="glass hub-related-card"><Wallet size={24} /><h3>Affordable SEO Services</h3><p>Counted scope per tier, not the cheapest ticket.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
          <Link to="/services-seo" className="glass hub-related-card"><ClipboardList size={24} /><h3>Services SEO</h3><p>Types of SEO services, counted scope and vetting.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
          <Link to="/marketing-and-seo-services" className="glass hub-related-card"><Scale size={24} /><h3>Marketing and SEO Services</h3><p>Full service bundle vs specialist, agency prices and fee vs ad spend math.</p><span className="text-link">Compare bundle vs specialist <ArrowRight size={15} /></span></Link>
        </div>
      </section>

      <section className="container section hv-light hv-light-sky" id="faq" aria-label="Frequently asked questions">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">QUESTIONS, ANSWERED</span>
          <h2>Monthly SEO Services <span>FAQ</span></h2>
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
          <span className="eyebrow">COUNTED SCOPE, CLEAR TERM</span>
          <h2>Monthly SEO Services<br /><span>Prices, Scope and Terms Compared</span></h2>
          <p>Start short, own your accounts, then count customers.</p>
          <a href="#budget" className="button primary">Check Commitment <ArrowRight size={18} /></a>
          <div className="cta-orbit" aria-hidden="true" />
        </div>
        <DisclosureNote />
      </section>
      <MascotChat pageTitle="Monthly SEO Services" summary="Monthly SEO services compared by published price, counted scope, contract length and cancellation terms, with commitment math before you sign." faqs={faqs} />
    </main>
  );
}
