import { createFileRoute, Link } from "@tanstack/react-router";
import { numericFieldProps, parseNumericField } from "@/lib/numeric-field";
import { NumericFieldNote } from "@/components/saasly/numeric-note";
import { useMemo, useState } from "react";
import {
  ArrowRight, BadgeCheck, ClipboardList, Compass, FileText, Globe,
  KeyRound, Scale, Search, ShieldCheck, TriangleAlert, UserCheck, Wallet,
} from "lucide-react";
import { SampleHero } from "@/components/saasly/hero";
import { ImageBand } from "@/components/saasly/home-visuals";
import {
  BarChart, ChecklistPanel, FlowSteps, GradientCards, SplitPanel, VividCarousel,
} from "@/components/saasly/page-visuals";
import { MascotChat, PageTools } from "@/components/saasly/value-stack";
import { DisclosureNote } from "@/components/saasly/site";
import { breadcrumbSchema, faqSchema, jsonLdScript, pageHead } from "@/lib/catalog";

// Primary keyword: freelance seo services. SaaSly USA does not sell
// freelance SEO. Independent buying guide. Rates and platform fees
// are named source figures checked December 2026.
const faqs = [
  { question: "How much do freelance SEO services cost?", answer: "Upwork SEO experts mostly list $15 to $35 an hour with a median near $21, while established freelancers in the Ahrefs survey of 439 providers averaged $71.59 an hour and $1,348.63 a month on retainer. Fiverr gigs start at $5. Marketplace fees sit on top of the rate." },
  { question: "What do freelance SEO services include?", answer: "One specialist doing technical fixes, keyword and page work, local profile and review work, content briefs, internal linking and reporting. Scope is whatever the contract counts: hours, pages, audits or links. If it is not counted in writing, it is not included." },
  { question: "Is a freelancer cheaper than an SEO agency?", answer: "Usually. The Ahrefs survey put freelancer retainers at $1,348.63 a month on average against $3,209 for agencies and $3,250 for consultancies. You trade team cover and breadth for one person who knows your site and answers directly." },
  { question: "Where is the best place to hire a freelance SEO expert?", answer: "Upwork for hourly or monthly work you interview for, Fiverr or Legiit for one fixed job with a clear finish line, Toptal or MarketerHire for vetted senior help at premium rates, and directories like Clutch for reviewed shortlists. Match the route to the job size." },
  { question: "What fees do freelance marketplaces add?", answer: "Upwork charges clients 5% on its Basic plan. Fiverr charges buyers 5.5% plus $3.50 on orders under $200, and sellers 20%. Legiit adds a 3% processing fee on card or PayPal payments. A $500 Fiverr order costs the buyer $527.50 and pays the seller $400." },
  { question: "How long do freelance SEO services take to show results?", answer: "Judge movement over a quarter. Technical and local fixes can show in weeks, while content and authority work compounds over 6 to 12 months. Anyone promising page one in 30 days is selling a guarantee Google itself warns against." },
  { question: "How do I vet a freelance SEO before hiring?", answer: "Ask for case studies tied to leads or revenue, not impressions, references you can contact, who actually does the work, and a small paid trial job first. Check that your Analytics, Search Console and Business Profile stay in your accounts." },
  { question: "Are cheap Fiverr SEO gigs safe?", answer: "Small checkable tasks can be fine: an audit, keyword list or profile setup. Bulk link packages and guaranteed ranking gigs are the risk, because paid link schemes break Google spam policies and the penalty lands on your site, not the seller." },
  { question: "What are affordable freelance SEO services for a small business?", answer: "A counted monthly scope near the common freelancer retainer band of $251 to $500, or a few hours a month at a marketplace rate, aimed at local pages, reviews and technical basics first. Affordable stops working when scope is vague." },
  { question: "Should I pay hourly, per project or monthly?", answer: "Fixed price for a named deliverable like an audit. Hourly for diagnosis and fixes you can review. Monthly retainer for ongoing content, local and authority work, with counted deliverables each month and a cancellation route." },
  { question: "What happens if my SEO freelancer disappears?", answer: "With accounts, files and documentation in your hands, you lose time, not the asset. Keep logins, keyword maps, content and reports in your own drive, and agree notice and handover terms before the first payment." },
  { question: "Can a freelancer do local SEO for my business?", answer: "Yes. Local work suits a solo specialist: Business Profile, categories, reviews, service area pages and citations. The Ahrefs survey found local retainers average $1,557 a month across provider types, with freelancers below that." },
  { question: "Do freelance SEO services cover AI search visibility?", answer: "Good specialists now structure pages so answer engines can cite them: clear entities, direct answers, structured data and original proof. Ask how they measure AI citations, and treat any guaranteed AI placement claim as a red flag." },
  { question: "What should a freelance SEO proposal show?", answer: "Counted scope, hours or deliverables, rate and platform fees, reporting with Search Console data, account ownership, minimum term, cancellation and handover. All in writing before you fund the first milestone." },
  { question: "Are freelance SEO services worth it?", answer: "Worth it when customer profit covers the retainer with room to spare and the scope targets searches that bring inquiries. Run the break even helper below with your own numbers before you sign a monthly plan." },
];

export const Route = createFileRoute("/freelance-seo-services")({
  head: () => ({
    ...pageHead(
      "Freelance SEO Services Cost and Rates 2027",
      "Freelance SEO services compared by hourly rates, retainers, marketplace fees and vetting checks, with break even math before you hire.",
      "/freelance-seo-services",
    ),
    scripts: [
      jsonLdScript(breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "SEO Services", path: "/category/seo-services" },
        { name: "Freelance SEO Services", path: "/freelance-seo-services" },
      ])),
      jsonLdScript(faqSchema(faqs)),
      jsonLdScript({
        "@context": "https://schema.org", "@type": "ItemList",
        name: "Freelance SEO hiring routes by published price",
        itemListElement: [
          "Fiverr SEO gigs from $5, buyer fee 5.5 percent",
          "Legiit SEO services from $6, average order about $90",
          "Upwork SEO experts mostly $15 to $35 an hour, median about $21",
          "Established freelancers average $71.59 an hour, Ahrefs survey",
          "Toptal vetted specialists reported $60 to $200 or more an hour",
        ].map((name, i) => ({ "@type": "ListItem", position: i + 1, name })),
      }),
    ],
  }),
  component: FreelanceSeo,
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
  const [hoursText, setHoursText] = useState("10"); const hours = parseNumericField(hoursText, 0, 500);
  const [rateText, setRateText] = useState("75"); const rate = parseNumericField(rateText, 0, 1000);
  const [feeText, setFeeText] = useState("5"); const fee = parseNumericField(feeText, 0, 50);
  const [profitText, setProfitText] = useState("250"); const profit = parseNumericField(profitText, 1, 100000);
  const rows = useMemo(() => {
    const base = hours * rate;
    const total = base * (1 + fee / 100);
    return {
      base,
      total,
      customers: Math.ceil(total / Math.max(1, profit)),
      year: total * 12,
    };
  }, [hours, rate, fee, profit]);
  return (
    <div className="glass copy-widget">
      <h3 className="copy-widget-title">Freelance SEO Break Even Helper</h3>
      <p>Enter hours a month, the hourly rate, the marketplace fee percent and profit per new customer. The helper counts true monthly cost and customers needed. It does not predict rankings or sales.</p>
      <label>Hours each month
        <input {...numericFieldProps(hoursText, setHoursText)} /><NumericFieldNote text={hoursText} min={0} max={500} />
      </label>
      <label>Hourly rate ($)
        <input {...numericFieldProps(rateText, setRateText)} /><NumericFieldNote text={rateText} min={0} max={1000} />
      </label>
      <label>Marketplace fee (%)
        <input {...numericFieldProps(feeText, setFeeText)} /><NumericFieldNote text={feeText} min={0} max={50} />
      </label>
      <label>Profit per new customer ($)
        <input {...numericFieldProps(profitText, setProfitText)} /><NumericFieldNote text={profitText} min={1} max={100000} />
      </label>
      <div className="hub-table-wrap">
        <table className="hub-table">
          <caption className="hub-table-caption">Your break even estimate</caption>
          <thead><tr><th>Line</th><th>Estimate</th></tr></thead>
          <tbody>
            <tr><td>Freelancer pay before fees</td><td>${rows.base.toLocaleString("en-US", { maximumFractionDigits: 2 })}</td></tr>
            <tr><td>True monthly cost with fee</td><td>${rows.total.toLocaleString("en-US", { maximumFractionDigits: 2 })}</td></tr>
            <tr><td>New customers needed each month</td><td>{rows.customers.toLocaleString("en-US")}</td></tr>
            <tr><td>Year total at same hours</td><td>${rows.year.toLocaleString("en-US", { maximumFractionDigits: 2 })}</td></tr>
          </tbody>
        </table>
      </div>
      <p className="tool-note">Worked check: 10 hours at $75 is $750, plus a 5% marketplace fee is $787.50 a month. The average freelancer retainer of $1,349 at $250 profit per customer needs about 6 customers a month. A $500 Fiverr order costs you $527.50 and pays the seller $400.</p>
    </div>
  );
}

function FreelanceSeo() {
  return (
    <main className="page-vivid">
      <SampleHero
        breadcrumb={<nav className="hub-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><ArrowRight size={12} aria-hidden="true" /><span aria-current="page">Freelance SEO Services</span></nav>}
        eyebrow="Service Guide · 2027"
        title="Freelance SEO Services"
        subcopy="Hourly rates, retainers and marketplace fees compared, so you hire one specialist with counted scope and your accounts stay yours."
        primary={{ label: "Compare Routes", href: "#company" }}
        secondary={{ label: "Check Break Even", href: "#budget" }}
        trust={["Independent guide", "SaaSly USA does not sell SEO", "No affiliate links on this page"]}
        caption="One specialist, counted scope, fees in the open."
        chip={{ label: "Rates checked", detail: "Named sources, Dec 2026" }}
      />
      <PageTools title="Freelance SEO Services" summary="Freelance SEO services compared by hourly rates, retainers, marketplace fees and vetting checks, with break even math before you hire." pdfHref="/pdf/freelance-seo-services-guide.pdf" pdfLabel="Free PDF: Freelance SEO Services Guide" />

      <section className="container section" aria-label="The short answer">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE SHORT ANSWER</span>
          <h2>What Are <span>Freelance SEO Services?</span></h2>
          <p className="hub-direct-answer">
            Freelance SEO services hire one independent specialist
            to grow your Google visibility: technical fixes, page
            and keyword work, local profile and reviews, content
            and links. You pay hourly, per project or monthly,
            usually below agency retainers, with scope counted in
            writing.
           Marketplace rates mostly list $15 to $35 an hour, while established freelancers averaged $71.59 an hour in survey data.</p>
        </div></div>
        <ImageBand
          src="/pages/freelance-seo-services.webp"
          alt="Freelance SEO specialist workspace beside a chart of published hourly rates"
          title="Cheaper than an agency, if you vet the person"
          text="The saving is real. So is the risk: one person, marketplace fees, and link gigs that can hurt your site."
          chips={["Median $21/hr on Upwork", "Average retainer $1,349/mo", "Fees on top of rate"]}
        />
        <nav className="hub-toc" aria-label="On this page">
          <a href="#company">Where to Hire</a><a href="#cost">Cost</a>
          <a href="#included">What Is Included</a><a href="#risk">Risk and Ownership</a>
          <a href="#choose">How to Choose</a><a href="#budget">Break Even Helper</a>
          <a href="#related">Related Guides</a><a href="#faq">FAQ</a>
        </nav>
        <div className="hub-problem-strip glass">
          <div><TriangleAlert size={22} /><strong>Guaranteed page one</strong><span>The oldest red flag in SEO.</span></div>
          <div><Wallet size={22} /><strong>Fees on top of rate</strong><span>Marketplace cuts change the math.</span></div>
          <div><KeyRound size={22} /><strong>Accounts in their name</strong><span>Leaving means starting over.</span></div>
          <div><UserCheck size={22} /><strong>Who does the work?</strong><span>Profiles get subcontracted out.</span></div>
        </div>
      </section>

      <section className="container section hv-light hv-light-cream" id="company">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">COMPARE BEFORE YOU HIRE</span>
          <h2>Best <span>Freelance SEO Services</span> Routes Compared</h2>
          <p>
            Buyers meet four routes: open marketplaces, packaged
            gig marketplaces, vetted networks and directories.
            Seo services freelance listings differ most on vetting
            and fees, not on promises. SaaSly USA has not bought
            these services and earns nothing from naming them.
          </p>
        </div></div>
        <VividCarousel
          title="Freelance SEO hiring routes on this page"
          caption="Rates and fees checked December 2026 from named marketplace and guide sources. Confirm scope and who executes before you pay."
          items={[
            { name: "Upwork", tag: "Mostly $15 to $35 an hour", text: "Largest pool, hourly or fixed, escrow and time tracking. Vetting is on you." },
            { name: "Fiverr", tag: "Gigs from $5", text: "Fixed price tasks with a clear finish line. Buyer fee 5.5% on top." },
            { name: "Legiit", tag: "Services from $6", text: "SEO only marketplace, average order about $90, packaged link and local work." },
            { name: "Toptal", tag: "Reported $60 to $200+/hr", text: "Screened senior specialists plus $79 a month subscription." },
            { name: "MarketerHire", tag: "About $5,000+/mo", text: "Vetted marketing match for ongoing part time leadership." },
            { name: "Clutch and GoodFirms", tag: "Directory shortlists", text: "Reviewed freelancers and small agencies. Some listings are agencies." },
            { name: "Direct Hire", tag: "No marketplace fee", text: "Referrals and LinkedIn proof. You handle contract and payment safety." },
            { name: "Local Freelancers", tag: "Quote by city", text: "Nearby specialists from map results. Judge proof, not distance." },
          ]}
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">Routes by published price, fees and watch outs</caption>
            <thead><tr><th>Route</th><th>Published price</th><th>Strength</th><th>Watch out</th><th>Source and date</th></tr></thead>
            <tbody>
              <tr><td>Upwork</td><td>Mostly $15-$35/hr, median about $21; client fee 5%</td><td>Choice, escrow, hourly tracking</td><td>Wide quality range, you vet</td><td>Marketplace reads, Dec 2026</td></tr>
              <tr><td>Fiverr</td><td>Gigs $5-$500; buyer fee 5.5% plus $3.50 under $200</td><td>Fast fixed price tasks</td><td>Risky bulk link gigs</td><td>Platform fee guides, Dec 2026</td></tr>
              <tr><td>Legiit</td><td>From $6, average order about $90; 3% card fee</td><td>SEO only, packaged scope</td><td>Link quality varies by seller</td><td>Legiit terms reads, Nov-Dec 2026</td></tr>
              <tr><td>Toptal</td><td>Reported $60-$200+/hr plus $79/mo</td><td>Screened senior talent</td><td>Premium cost, deposit reported</td><td>Platform comparisons, Nov-Dec 2026</td></tr>
              <tr><td>Established freelancer</td><td>Average $71.59/hr, $1,348.63/mo retainer</td><td>Direct relationship, no fee stack</td><td>No team cover if unavailable</td><td>Ahrefs survey, 439 providers</td></tr>
              <tr><td>MarketerHire</td><td>Typically $5,000-$10,000/mo, one guide to $20,000+</td><td>Vetted match, fast start</td><td>Guides disagree on ceiling</td><td>Platform comparisons, Dec 2026</td></tr>
            </tbody>
          </table>
        </div>
        <InlineQuestions items={[
          { question: "How much do freelance SEO services cost?", answer: "Marketplace median near $21 an hour, established average $71.59 an hour or $1,349 a month." },
          { question: "Where is the best place to hire a freelance SEO expert?", answer: "Upwork to interview, Fiverr or Legiit for fixed jobs, Toptal for vetted senior help." },
          { question: "What fees do freelance marketplaces add?", answer: "Upwork 5% client fee, Fiverr 5.5% buyer fee, Legiit 3% card processing." },
        ]} />
      </section>

      <section className="container section" id="cost">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">SOURCED COSTS</span>
          <h2>How Much Do <span>Freelance SEO Services</span> Cost?</h2>
          <p>
            Two honest numbers describe this market. Marketplace
            listings cluster low because the pool is global and
            junior heavy. Established independents with their own
            clients charge agency adjacent rates. Published sources differ
            because they measure different freelancers, so compare
            like with like.
          </p>
        </div></div>
        <BarChart
          title="Published freelance SEO hourly rates checked December 2026"
          note="Dollars per hour, named sources"
          rows={[
            { label: "Upwork median SEO expert", value: 21, display: "$21" },
            { label: "Upwork typical top of range", value: 35, display: "$35" },
            { label: "Ahrefs freelancer average", value: 72, display: "$71.59" },
            { label: "Ahrefs agency average", value: 99, display: "$98.90" },
            { label: "Experienced marketplace specialist", value: 150, display: "$150+" },
            { label: "Ahrefs consultant average", value: 171, display: "$171.18" },
          ]}
          caption="Survey averages and marketplace medians, not quotes. Platform fees sit on top where stated."
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">What published sources say, with disagreement shown</caption>
            <thead><tr><th>Source</th><th>Figure</th><th>What it means</th></tr></thead>
            <tbody>
              <tr><td>Upwork reads, Dec 2026</td><td>SEO experts mostly $15-$35/hr, median about $21</td><td>Global marketplace pool, junior heavy</td></tr>
              <tr><td>Ahrefs survey, 439 providers</td><td>Freelancers $71.59/hr, $1,348.63/mo, common retainer $251-$500</td><td>Established independents, older survey</td></tr>
              <tr><td>Ahrefs survey, same poll</td><td>Agencies $3,209/mo, consultants $3,250/mo</td><td>The saving a freelancer must justify</td></tr>
              <tr><td>Fiverr fee guides, Dec 2026</td><td>Gigs $5-$500, buyer 5.5%, seller 20%</td><td>Cheap entry, fee stack on both sides</td></tr>
              <tr><td>Legiit terms reads, Nov-Dec 2026</td><td>From $6, average order about $90, seller fee 15%</td><td>Packaged SEO tasks, link heavy</td></tr>
              <tr><td>Toptal comparisons, Nov-Dec 2026</td><td>Reported $60-$200+/hr plus $79/mo</td><td>Vetting priced into the rate</td></tr>
            </tbody>
          </table>
        </div>
        <p className="copy-body">
          Affordable freelance seo services usually means a counted
          monthly scope in the $251 to $500 retainer band or a few
          marketplace hours aimed at local basics first.
          Professional freelance seo services add senior strategy,
          technical depth and reporting at consultant adjacent
          rates. A freelance seo expert list or directory rank is a
          shortlist, not proof. Judge proof, scope and ownership.
        </p>
        <InlineQuestions items={[
          { question: "Is a freelancer cheaper than an SEO agency?", answer: "Yes on average: $1,349 a month against $3,209 in the Ahrefs survey, with less cover." },
          { question: "Should I pay hourly, per project or monthly?", answer: "Fixed for named deliverables, hourly for diagnosis, monthly for counted ongoing work." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="included">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE PLAYBOOK</span>
          <h2>What Does <span>Freelance SEO Services</span> Include?</h2>
          <p>
            A good solo specialist covers the same ground as an
            agency, one pair of hands at a time. Technical health,
            pages that match searches, local proof, content and
            authority, reported against inquiries. The contract
            counts it, or it does not happen.
          </p>
        </div></div>
        <GradientCards cols={4} items={[
          [Search, "Technical and Pages", "Crawl and index fixes, titles, headings, internal links and speed basics."],
          [Globe, "Local and Reviews", "Business Profile, categories, service area pages and a review route."],
          [FileText, "Content and Briefs", "Keyword mapped pages and updates, written or briefed by a named person."],
          [ShieldCheck, "Authority Safely", "Editorial links and digital PR, never bulk packages that risk penalties."],
        ]} />
        <SplitPanel
          goodTitle="A freelancer who builds your asset"
          good={["Case studies tied to leads or revenue", "Counted hours or deliverables monthly", "Your accounts, files and data", "Small paid trial before retainer", "Notice and handover in writing"]}
          badTitle="A gig that rents you risk"
          bad={["Guaranteed rankings or AI placement", "Thousands of links for a few dollars", "Reports with impressions only", "Subcontracted work, never disclosed", "Logins and data held hostage"]}
        />
      </section>

      <section className="container section" id="risk">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">RISK AND OWNERSHIP</span>
          <h2>Keep Your Accounts, Data and <span>Rankings Safe</span></h2>
          <p>
            The cheapest gigs in this market sell links by volume.
            Paid link schemes break Google spam policies, and the
            penalty lands on your domain long after the seller has
            been paid. The same caution covers guaranteed rankings
            and AI placement promises: Google warns that nobody can
            guarantee first place.
          </p>
        </div></div>
        <div className="hub-two-cards copy-gap">
          <article className="glass hub-check-card">
            <h3>Own the Four Things</h3>
            <p>Domain, hosting or platform admin, Analytics and Search Console, and your Business Profile, all in your accounts with the freelancer as a removable user. Files, keyword maps and reports live in your drive.</p>
          </article>
          <article className="glass hub-check-card">
            <h3>Plan for One Person</h3>
            <p>A freelancer is one calendar. Agree response times, holiday cover, notice period and a handover pack. If the work matters, document it monthly so a replacement starts from evidence, not memory.</p>
          </article>
        </div>
        <FlowSteps
          title="A safe freelance SEO hire"
          note="Trial first, retainer second"
          steps={[
            [Search, "Shortlist", "Proof tied to revenue"],
            [ClipboardList, "Paid trial", "One named deliverable"],
            [BadgeCheck, "Check the work", "Data, quality, communication"],
            [Scale, "Counted retainer", "Scope, fees, cancellation"],
            [Compass, "Monthly review", "Inquiries, not impressions"],
          ]}
          caption="A small trial job reveals more than any profile badge or review count."
        />
        <InlineQuestions items={[
          { question: "Are cheap Fiverr SEO gigs safe?", answer: "Checkable tasks yes, bulk link and guarantee gigs no. The penalty lands on your site." },
          { question: "What happens if my SEO freelancer disappears?", answer: "With accounts and files in your hands you lose time, not the asset." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-cream" id="choose">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">CHOOSE WELL</span>
          <h2>How to Choose <span>Freelance SEO Services</span></h2>
          <p>
            Ask every candidate the same questions and compare
            written answers. Best freelance seo services claims and
            best SEO expert badges are marketing. References, trial
            work and contract terms decide.
          </p>
        </div></div>
        <ChecklistPanel title="Questions to ask before you hire" items={[
          "Which similar businesses grew inquiries, and may I contact them?",
          "Who actually does the work, and is any of it subcontracted?",
          "What exactly is counted each month: hours, pages, fixes, links?",
          "What is the rate, platform fee and true monthly total?",
          "Which Search Console and inquiry numbers appear in reports?",
          "Are my accounts, files and data in my name from day one?",
          "How are links earned, and which tactics do you refuse to use?",
          "What are the minimum term, cancellation and handover terms?",
        ]} />
        <GradientCards cols={3} items={[
          [Wallet, "Gig Route", "Fiverr or Legiit for one fixed, checkable job with a finish line."],
          [UserCheck, "Marketplace Route", "Upwork hourly or monthly, interviewed and trialed by you."],
          [ShieldCheck, "Vetted Route", "Toptal or direct senior hire when a mistake would be expensive."],
        ]} />
      </section>

      <section className="container section" id="budget">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">FREE WORKING HELPER</span>
          <h2>Freelance SEO <span>Break Even Helper</span></h2>
          <p>Match hours, rate and marketplace fee to customer profit before you hire.</p>
        </div></div>
        <CostHelper />
      </section>

      <section className="container section" id="related" aria-label="Related guides">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">KEEP READING</span>
          <h2>Related <span>SEO Buying Guides</span></h2>
          <p>Compare consultant routes, small business budgets and marketing bundles next.</p>
        </div></div>
        <div className="tool-related-grid">
          <Link to="/seo-consultant-services" className="glass hub-related-card"><Compass size={24} /><h3>SEO Consultant Services</h3><p>Consultant, agency and fractional routes compared by cost.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
          <Link to="/affordable-seo-services-for-small-business" className="glass hub-related-card"><Wallet size={24} /><h3>Affordable SEO for Small Business</h3><p>Small budget routes with break even math and red flags.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
          <Link to="/services-seo" className="glass hub-related-card"><ClipboardList size={24} /><h3>Services SEO</h3><p>Types of SEO services, counted scope and vetting checks.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
          <Link to="/marketing-and-seo-services" className="glass hub-related-card"><Scale size={24} /><h3>Marketing and SEO Services</h3><p>Full service bundle vs specialist, agency prices and fee vs ad spend math.</p><span className="text-link">Compare bundle vs specialist <ArrowRight size={15} /></span></Link>
        </div>
      </section>

      <section className="container section hv-light hv-light-sky" id="faq" aria-label="Frequently asked questions">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">QUESTIONS, ANSWERED</span>
          <h2>Freelance SEO Services <span>FAQ</span></h2>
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
          <span className="eyebrow">ONE SPECIALIST, COUNTED SCOPE</span>
          <h2>Freelance SEO Services<br /><span>Rates, Fees and Vetting Compared</span></h2>
          <p>Start with a paid trial and ownership in writing, then count customers.</p>
          <a href="#budget" className="button primary">Check Break Even <ArrowRight size={18} /></a>
          <div className="cta-orbit" aria-hidden="true" />
        </div>
        <DisclosureNote />
      </section>
      <MascotChat pageTitle="Freelance SEO Services" summary="Freelance SEO services compared by hourly rates, retainers, marketplace fees and vetting checks, with break even math before you hire." faqs={faqs} />
    </main>
  );
}
