import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { numericFieldProps, parseNumericField } from "@/lib/numeric-field";
import { NumericFieldNote } from "@/components/saasly/numeric-note";
import { ArrowRight, BadgeCheck, CalendarClock, ClipboardList, Compass, Eye, FileText, KeyRound, MapPin, Scale, Search, ShieldCheck, Store, Wallet } from "lucide-react";
import { SampleHero } from "@/components/saasly/hero";
import { ImageBand } from "@/components/saasly/home-visuals";
import { BarChart, ChecklistPanel, FlowSteps, GradientCards, SplitPanel, VividCarousel } from "@/components/saasly/page-visuals";
import { MascotChat, PageTools } from "@/components/saasly/value-stack";
import { DisclosureNote } from "@/components/saasly/site";
import { breadcrumbSchema, faqSchema, jsonLdScript, pageHead } from "@/lib/catalog";

// Primary keyword: seo services small business. Independent buying guide.
// Prices named source checked December 2026. No price from AI Overview.
const faqs = [
  { question: "What do SEO services for small business include?", answer: "Counted work: Business Profile and listings, service page fixes, technical cleanup, content, internal links, review process, ethical links and reporting against calls and forms. Ask for monthly counts, because vague optimization is not a deliverable." },
  { question: "How much do SEO services for small business cost?", answer: "Published entry points run $99 to $2,900 a month, but scope differs wildly. The most common retainer band is $501 to $1,000, local averages sit near $1,000 to $1,557, and full agency plans start near $2,900 with commitments." },
  { question: "How do I choose an SEO provider for a small business?", answer: "Match budget tier to your business model first: one location, metro, ecommerce or multi-channel. Then compare counted deliverables, total commitment, ownership and recent reviews. Interview two or three and start read-only." },
  { question: "How long do SEO services for small business take?", answer: "Google says changes take hours to several months to reflect. Owners usually judge shipped work monthly and inquiries over three to six months. A four months to a year line comes from a 2017 Google video, not current guidance." },
  { question: "Are SEO services for small business worth it?", answer: "Worth it when customer profit covers the commitment. At $1,000 a month and $250 profit per customer you need four customers a month. At an $80 budget, do the profile and review basics yourself first." },
  { question: "What are the best SEO service options for small business?", answer: "Best depends on tier. Budget local starters from $299, month-to-month agencies from $500, published local averages near $1,000, and named agency plans from $2,900. Beware best lists that rank their own company first." },
  { question: "What does professional SEO work for a small business look like?", answer: "Written scope with counted pages, posts, tickets and links, accounts in your name, call and form tracking, and honest timelines. Professional shows in deliverables and ownership, not guarantee headlines." },
  { question: "Is $99 SEO worth it for a small business?", answer: "One $99 campaign advertises unlimited keywords and a do not rank do not pay guarantee, details apply, with no page, link or hour count published. Cheap is fine only when scope and guarantee terms are written down." },
  { question: "Local or national SEO: which does a small business need?", answer: "One location needs local: profile, reviews, service pages and local links. Ecommerce and multi-location businesses need broader content and authority work, which is why published averages jump from $1,000 local to $3,800 ecommerce." },
  { question: "What should a $500 to $1,000 package include?", answer: "Profile and listings care, service page fixes, a few content pieces, internal linking, review process and monthly reporting. Ask who edits the website, because some managed plans leave site changes to you." },
  { question: "What contract length is fair?", answer: "Month-to-month or a three-month start with thirty days notice suits most small businesses. Six-month commitments need a clear discount and exit terms, because $2,900 for six months is a $17,400 decision." },
  { question: "Should the agency own my accounts?", answer: "Never. Keep domain, site, Business Profile, Search Console and analytics in your name. Start with read-only access and keep reports and content files in your own drive." },
  { question: "Can anyone guarantee rankings?", answer: "No. Google hiring guidance says no one can guarantee a number one ranking and to find someone else if they promise it. Guarantee fine print often means ranking for a search nobody makes." },
  { question: "How do I read best SEO company lists?", answer: "Check who wrote the list. Several top lists rank their own company first, sometimes disclosed, sometimes not. Use lists for prices and names, then verify scope, terms and reviews yourself." },
  { question: "What results should I track monthly?", answer: "Shipped deliverables first, then calls, forms, profile actions and Search Console clicks for money pages. Impressions alone do not pay rent, so tie reporting to inquiries from month one." },
];

export const Route = createFileRoute("/seo-services-small-business")({
  head: () => ({
    ...pageHead("SEO Services Small Business: Cost by Tier 2027", "Seo services small business by budget tier: $99 campaigns, $299 starters, $1,000 local averages and $2,900 agency plans compared.", "/seo-services-small-business"),
    scripts: [
      jsonLdScript(breadcrumbSchema([{ name: "Home", path: "/" }, { name: "SEO Services", path: "/category/seo-services" }, { name: "SEO Services Small Business", path: "/seo-services-small-business" }])),
      jsonLdScript(faqSchema(faqs)),
      jsonLdScript({ "@context": "https://schema.org", "@type": "ItemList", name: "SEO service tiers for small business by published cost", itemListElement: ["Ultra-cheap campaigns $99 a month, scope uncounted", "Budget local starter from $299 a month", "Month-to-month agency entry from $500 a month", "Neighborhood local average $1,000 a month", "Metro local average $2,000 a month", "Named agency plans from $2,900 a month, six-month commitment", "Ecommerce average $3,800 a month"].map((name, i) => ({ "@type": "ListItem", position: i + 1, name })) }),
    ],
  }),
  component: SeoServicesSmallBusiness,
});

function InlineQuestions({ items }: { items: { question: string; answer: string }[] }) {
  return <div className="hub-inline-questions">{items.map((item) => <details className="glass hub-inline-question" key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div>;
}

function CommitmentHelper() {
  const [monthlyText, setMonthlyText] = useState("1000"); const monthly = parseNumericField(monthlyText, 1, 50000);
  const [monthsText, setMonthsText] = useState("6"); const months = parseNumericField(monthsText, 1, 36, { integer: true });
  const [setupText, setSetupText] = useState("0"); const setup = parseNumericField(setupText, 0, 50000);
  const [profitText, setProfitText] = useState("250"); const profit = parseNumericField(profitText, 1, 100000);
  const rows = useMemo(() => { const total = monthly * months + setup; return { total, yearly: monthly * 12 + setup, customers: Math.ceil(monthly / Math.max(1, profit)), exact: monthly / Math.max(1, profit) }; }, [monthly, months, setup, profit]);
  const field = (label: string, value: string, set: (s: string) => void, min: number, max: number, integer = false) => (
    <label>{label}<input {...numericFieldProps(value, set, { integer })} /><NumericFieldNote text={value} min={min} max={max} integer={integer} /></label>
  );
  return (
    <div className="glass copy-widget">
      <h3 className="copy-widget-title">Small Business SEO Commitment Helper</h3>
      <p>Enter monthly price, commitment months, setup fee and profit per new customer. The helper counts the real commitment and customers needed. It does not predict rankings or sales.</p>
      {field("Monthly price ($)", monthlyText, setMonthlyText, 1, 50000)}
      {field("Commitment (months)", monthsText, setMonthsText, 1, 36, true)}
      {field("Setup fee ($)", setupText, setSetupText, 0, 50000)}
      {field("Profit per new customer ($)", profitText, setProfitText, 1, 100000)}
      <div className="hub-table-wrap"><table className="hub-table"><caption className="hub-table-caption">Your commitment estimate</caption>
        <thead><tr><th>Line</th><th>Estimate</th></tr></thead>
        <tbody>
          <tr><td>Total commitment</td><td>${rows.total.toLocaleString("en-US")}</td></tr>
          <tr><td>First year total</td><td>${rows.yearly.toLocaleString("en-US")}</td></tr>
          <tr><td>New customers needed each month</td><td>{rows.customers.toLocaleString("en-US")} (exact {rows.exact.toFixed(1)})</td></tr>
        </tbody></table></div>
      <p className="tool-note">Worked check: $1,000 a month for 6 months is a $6,000 commitment, needing 4 customers a month at $250 profit. A $2,900 plan on a six-month commitment totals $17,400 before any setup fee.</p>
    </div>
  );
}

function SeoServicesSmallBusiness() {
  return (
    <main className="page-vivid">
      <SampleHero
        breadcrumb={<nav className="hub-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><ArrowRight size={12} aria-hidden="true" /><span aria-current="page">SEO Services Small Business</span></nav>}
        eyebrow="Buying Guide · 2027" title="SEO Services Small Business"
        subcopy="Budget tier by business model: counted deliverables, total commitment, and the guarantee fine print to read first."
        primary={{ label: "Compare Tiers", href: "#tiers" }} secondary={{ label: "Count the Commitment", href: "#budget" }}
        trust={["Independent guide", "SaaSly USA does not sell SEO services", "No affiliate links on this page"]}
        caption="Counted scope beats cheap stickers." chip={{ label: "Prices checked", detail: "Named sources, Dec 2026" }}
      />
      <PageTools title="SEO Services Small Business" summary="Seo services small business by budget tier: $99 campaigns, $299 starters, $1,000 local averages and $2,900 agency plans compared." pdfHref="/pdf/seo-services-small-business-guide.pdf" pdfLabel="Free PDF: SEO Services Small Business Buying Guide" />

      <section className="container section" aria-label="The short answer">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE SHORT ANSWER</span>
          <h2>What Are <span>SEO Service Packages for Small Business</span>?</h2>
          <p className="hub-direct-answer">Seo services small business packages buy counted local and website work: Business Profile care, listings, service page fixes, technical cleanup, content, internal links, review process, ethical links and reporting against calls and forms. Published prices run $99 to $2,900 monthly, with most retainers at $501 to $1,000, neighborhood local averages near $1,000, metro near $2,000 and ecommerce near $3,800.</p>
        </div></div>
        <ImageBand src="/pages/seo-services-small-business.webp" alt="Small business owner reviewing local search results and customer calls" title="Tier follows your business model" text="One location, a metro market and an online store are three different purchases. Match the tier before you compare prices." chips={["Most common $501-$1,000", "Local average about $1,000", "Agency plans from $2,900"]} />
        <nav className="hub-toc" aria-label="On this page"><a href="#tiers">Budget Tiers</a><a href="#cost">Cost</a><a href="#included">What Is Included</a><a href="#risk">Risk Checks</a><a href="#choose">How to Choose</a><a href="#budget">Commitment Helper</a><a href="#related">Related Guides</a><a href="#faq">FAQ</a></nav>
        <div className="hub-problem-strip glass">
          <div><Wallet size={22} /><strong>$80 budget reality</strong><span>Owners ask, agencies cannot staff it.</span></div>
          <div><Eye size={22} /><strong>Uncounted scope</strong><span>Unlimited keywords, no deliverables.</span></div>
          <div><ShieldCheck size={22} /><strong>Guarantee fine print</strong><span>Details apply, read them.</span></div>
          <div><KeyRound size={22} /><strong>Account ownership</strong><span>Your name, removable access.</span></div>
        </div>
      </section>

      <section className="container section hv-light hv-light-cream" id="tiers">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">COMPARE BEFORE YOU BUY</span>
          <h2>Best <span>SEO Service Tiers for Small Business</span> by Business Model</h2>
          <p>Best seo services small business lists mix $99 campaigns, local starters and full agency plans as one market. They are different purchases. Seo services for small business near me fits one location; ecommerce and multi-location work costs more because content and authority scope grows. SaaSly USA has not hired these providers and earns nothing from naming tiers.</p>
        </div></div>
        <VividCarousel title="Small business SEO tiers on this page" caption="Prices checked December 2026 from named vendor pages and guides. Confirm counted scope and notice period before you sign." items={[
          { name: "Ultra-cheap campaign", tag: "$99/mo", text: "Unlimited keywords claimed, scope uncounted." },
          { name: "Budget local starter", tag: "From $299/mo", text: "Listings and basic fixes for one location." },
          { name: "Month-to-month agency", tag: "From $500/mo", text: "Local work with an easy exit." },
          { name: "Neighborhood local", tag: "About $1,000/mo avg", text: "Profile, pages, reviews, local links." },
          { name: "Metro local", tag: "About $2,000/mo avg", text: "Competitive city, more content and proof." },
          { name: "Named agency plan", tag: "From $2,900/mo", text: "Full team, six-month commitment." },
          { name: "Ecommerce program", tag: "About $3,800/mo avg", text: "Catalog content and authority at scale." },
          { name: "Growth package", tag: "From $5,500/mo", text: "Four content pieces, links extra." },
        ]} />
        <div className="hub-table-wrap"><table className="hub-table"><caption className="hub-table-caption">Tiers by published cost, scope and fit</caption>
          <thead><tr><th>Tier</th><th>Published cost</th><th>What you buy</th><th>Best fit</th><th>Source and date</th></tr></thead>
          <tbody>
            <tr><td>Ultra-cheap campaign</td><td>$99/mo, 30 days notice</td><td>Unlimited keywords claimed, no counts</td><td>Only with written scope</td><td>SEO Rank My Business reads, Dec 2026</td></tr>
            <tr><td>Budget local starter</td><td>Listings $49, starter from $299/mo</td><td>Listings, audit, basic fixes</td><td>One location, tight budget</td><td>Boostability reads, Dec 2026</td></tr>
            <tr><td>Month-to-month agency</td><td>From $500/mo, local $500-$1,500</td><td>Local SEO, content, basic links</td><td>Easy exit matters</td><td>Thrive reads, Dec 2026</td></tr>
            <tr><td>Neighborhood local</td><td>Average $1,000/mo</td><td>Profile, pages, reviews, reporting</td><td>Single service area</td><td>Coalition published averages</td></tr>
            <tr><td>Metro local</td><td>Average $2,000/mo</td><td>More pages, links and proof</td><td>Competitive city market</td><td>Coalition published averages</td></tr>
            <tr><td>Named agency plan</td><td>$2,900-$9,200/mo, 6 months</td><td>Team, content, AI search tracking</td><td>Established small business</td><td>WebFX plans, Dec 2026</td></tr>
            <tr><td>Growth package</td><td>Launch $3,000, Growth $5,500/mo</td><td>2 to 4 content pieces, links extra</td><td>Content-led growth</td><td>Percepture, updated Nov 29, 2026</td></tr>
          </tbody></table></div>
        <InlineQuestions items={[
          { question: "What are the best SEO service options for small business?", answer: "Best depends on tier: $299 starters, $500 month-to-month, $1,000 local averages, $2,900 agency plans." },
          { question: "Local or national SEO: which does a small business need?", answer: "One location needs local first. Ecommerce averages $3,800 because scope is bigger." },
          { question: "Is $99 SEO worth it for a small business?", answer: "Only with counted scope and guarantee terms in writing. Unlimited keywords is not a deliverable." },
        ]} />
      </section>

      <section className="container section" id="cost">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">SOURCED PRICES</span>
          <h2>How Much Do <span>SEO Services for Small Business</span> Cost?</h2>
          <p>Published sources differ because tiers differ. A $99 campaign, a $299 starter and a $2,900 agency plan are not the same product at different prices. The disagreement is shown, not averaged away. Professional seo services small business pricing starts where deliverables are counted.</p>
        </div></div>
        <BarChart title="Published small business SEO prices checked December 2026" note="Dollars per month, named vendor prices and published averages" rows={[
          { label: "Ultra-cheap campaign", value: 99, display: "$99" },
          { label: "Budget local starter", value: 299, display: "$299" },
          { label: "Month-to-month agency entry", value: 500, display: "$500" },
          { label: "Neighborhood local average", value: 1000, display: "$1,000" },
          { label: "Metro local average", value: 2000, display: "$2,000" },
          { label: "Named agency plan entry", value: 2900, display: "$2,900" },
          { label: "Ecommerce average", value: 3800, display: "$3,800" },
        ]} caption="Averages are guides, not quotes. Your market and scope move every figure." />
        <div className="hub-table-wrap"><table className="hub-table"><caption className="hub-table-caption">What published sources say, with disagreement shown</caption>
          <thead><tr><th>Source</th><th>Figure</th><th>What it means</th></tr></thead>
          <tbody>
            <tr><td>Ahrefs survey, 439 providers</td><td>Most common $501-$1,000, local average $1,557</td><td>Older survey, still the widest sample</td></tr>
            <tr><td>Coalition published averages</td><td>Local $1,000, metro $2,000, ecommerce $3,800</td><td>Averages by campaign type, not packages</td></tr>
            <tr><td>WebFX own plans vs local read</td><td>SEO $2,900-$9,200; local from $575/location</td><td>Different products, do not mix them</td></tr>
            <tr><td>Boostability reads</td><td>Starter $299 in Dec reads, $480 in a July list</td><td>Plan names and prices move; confirm live</td></tr>
            <tr><td>Percepture packages</td><td>Launch $3,000 with 2 content pieces, links +$1,000</td><td>Content counted, links billed separately</td></tr>
            <tr><td>SEO Rank My Business</td><td>$99, guarantee details apply, no counts</td><td>Cheapest sticker, thinnest published scope</td></tr>
          </tbody></table></div>
        <p className="copy-body">Owners with about $80 a month ask for recommendations and get told plainly that no agency can staff real work at that price. That honesty helps: below a few hundred dollars, spend your own time on the Business Profile, reviews and service pages, then buy help when customer profit covers a counted package.</p>
        <InlineQuestions items={[
          { question: "How much do SEO services for small business cost?", answer: "Entry points $99 to $2,900. Most retainers $501 to $1,000, local averages near $1,000." },
          { question: "Are SEO services for small business worth it?", answer: "When customer profit covers the commitment. Count customers needed before you sign." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="included">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE WORK</span>
          <h2>What Do <span>SEO Services for Small Business</span> Include?</h2>
          <p>Ask for exact monthly counts: pages or posts, technical tickets, profile updates and links. A package that cannot count its work cannot be judged, renewed or canceled on evidence.</p>
        </div></div>
        <GradientCards cols={4} items={[
          [MapPin, "Profile and Listings", "Business Profile, categories, photos, listings consistency."],
          [Store, "Service Pages", "Pages buyers search, one clear intent each."],
          [ClipboardList, "Content and Reviews", "Counted pieces, claims checked, review process."],
          [BadgeCheck, "Reporting Against Inquiries", "Calls and forms beside rankings, monthly."],
        ]} />
        <SplitPanel goodTitle="Package done right" good={["Counted deliverables every month", "Accounts in your name, read-only first", "Call and form tracking from month one", "Month-to-month or short start", "Recent reviews you can verify"]} badTitle="Package red flags" bad={["Unlimited keywords, no deliverable counts", "Guaranteed rankings, details apply", "Best list ranking its own company first", "Long lock-in while results stall", "Impressions reports, no inquiries"]} />
      </section>

      <section className="container section" id="risk">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">RISK AND PROOF</span>
          <h2>Guarantees, Lists and <span>Ownership Checks</span></h2>
          <p>Google hiring guidance is blunt: no one can guarantee a number one ranking. Guarantee fine print can mean ranking somewhere on pages one to eight for one keyword, which is easy and worthless. Best-company lists need the same care, because several rank their own company first.</p>
        </div></div>
        <div className="hub-two-cards copy-gap">
          <article className="glass hub-check-card"><h3>Read the Guarantee</h3><p>Ask which keywords, which position, which location, what refund and what you must supply. If the answer is details apply, the guarantee is marketing, not protection.</p></article>
          <article className="glass hub-check-card"><h3>Check the List Author</h3><p>Use lists for names and prices, then verify scope, contract and recent reviews yourself. Disclosed self-ranking is honest; hidden self-ranking is a warning.</p></article>
        </div>
        <FlowSteps title="A safe small business hire" note="Tier first, contract second" steps={[[Compass, "Pick your tier", "Local, metro or store"], [Search, "Shortlist three", "Reviews and referrals"], [ClipboardList, "Count scope", "Written deliverables"], [CalendarClock, "Short start", "Judge shipped work"], [Scale, "Scale or exit", "Accounts already yours"]]} caption="Judge work monthly, inquiries over a quarter. Keep exit short." />
        <InlineQuestions items={[
          { question: "Can anyone guarantee rankings?", answer: "No. Google says find someone else if they promise number one." },
          { question: "How do I read best SEO company lists?", answer: "Check authorship first. Several lists rank their own company first." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-cream" id="choose">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">CHOOSE WELL</span>
          <h2>How to Choose <span>an SEO Provider for a Small Business</span></h2>
          <p>Ask every candidate the same questions and compare written answers. Local seo services for small business should show recent reviews, counted scope and inquiry reporting before any long commitment.</p>
        </div></div>
        <ChecklistPanel title="Questions to ask before you sign" items={["Which tier fits my business model, and why?", "What ships each month, counted how?", "Who edits the website and profile?", "What is the total commitment and notice period?", "Which accounts do I own, and how is access removed?", "What calls and forms appear in the monthly report?", "What does your guarantee actually promise, in writing?", "What do your most recent reviews complain about?"]} />
        <GradientCards cols={3} items={[[Wallet, "Tight Budget", "$299 to $500 starters with counted basics and easy exit."], [MapPin, "One Location", "About $1,000 local average for profile, pages and reviews."], [Store, "Store or Metro", "$2,900 agency plans when content and authority scope grows."]]} />
      </section>

      <section className="container section" id="budget">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">FREE WORKING HELPER</span>
          <h2>Small Business SEO <span>Commitment Helper</span></h2>
          <p>Match monthly price and commitment length to customer profit before you sign.</p>
        </div></div>
        <CommitmentHelper />
      </section>

      <section className="container section" id="related" aria-label="Related guides">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">KEEP READING</span>
          <h2>Related <span>Small Business SEO Guides</span></h2>
          <p>Compare affordable routes, monthly terms and Amazon plans next.</p>
        </div></div>
        <div className="tool-related-grid">
          <Link to="/affordable-seo-services-for-small-business" className="glass hub-related-card"><Wallet size={24} /><h3>Affordable SEO Services for Small Business</h3><p>Budget reality, DIY floor and break-even by job value.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
          <Link to="/amazon-seo-services" className="glass hub-related-card"><Scale size={24} /><h3>Amazon SEO Services</h3><p>Amazon listing SEO compared by per ASIN cost, monthly plans and ownership checks.</p><span className="text-link">Compare Amazon plans <ArrowRight size={15} /></span></Link>
          <Link to="/monthly-seo-services" className="glass hub-related-card"><CalendarClock size={24} /><h3>Monthly SEO Services</h3><p>Retainer scope, contract length and cancellation terms.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
          <Link to="/category/seo-services" className="glass hub-related-card"><FileText size={24} /><h3>SEO Services Hub</h3><p>Every SEO service guide in one place.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
        </div>
      </section>

      <section className="container section hv-light hv-light-sky" id="faq" aria-label="Frequently asked questions">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">QUESTIONS, ANSWERED</span>
          <h2>SEO Services Small Business <span>FAQ</span></h2>
        </div></div>
        <div className="faq-list">{faqs.map((f) => <details className="glass faq-item" key={f.question}><summary>{f.question}</summary><p>{f.answer}</p></details>)}</div>
      </section>

      <section className="container">
        <div className="final-cta">
          <span className="eyebrow">COUNTED SCOPE, HONEST TIER</span>
          <h2>SEO Services Small Business<br /><span>Tiers, Prices and Commitments Compared</span></h2>
          <p>Pick your tier, then count customers.</p>
          <a href="#budget" className="button primary">Count the Commitment <ArrowRight size={18} /></a>
          <div className="cta-orbit" aria-hidden="true" />
        </div>
        <DisclosureNote />
      </section>
      <MascotChat pageTitle="SEO Services Small Business" summary="Seo services small business by budget tier: $99 campaigns, $299 starters, $1,000 local averages and $2,900 agency plans compared." faqs={faqs} />
    </main>
  );
}
