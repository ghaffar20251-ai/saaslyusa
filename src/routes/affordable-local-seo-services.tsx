import { createFileRoute, Link } from "@tanstack/react-router";
import { numericFieldProps, parseNumericField } from "@/lib/numeric-field";
import { NumericFieldNote } from "@/components/saasly/numeric-note";
import { useMemo, useState } from "react";
import {
  ArrowRight, BadgeCheck, Building2, ClipboardList, Compass, FileText,
  MapPin, Scale, Search, ShieldCheck, Star, TriangleAlert, Wallet, Wrench,
} from "lucide-react";
import { SampleHero } from "@/components/saasly/hero";
import { ImageBand } from "@/components/saasly/home-visuals";
import {
  BarChart, ChecklistPanel, FlowSteps, GradientCards, SplitPanel, VividCarousel,
} from "@/components/saasly/page-visuals";
import { MascotChat, PageTools } from "@/components/saasly/value-stack";
import { DisclosureNote } from "@/components/saasly/site";
import { breadcrumbSchema, faqSchema, jsonLdScript, pageHead } from "@/lib/catalog";

// Primary keyword: affordable local seo services. SaaSly USA does not sell
// local SEO. Independent budget-tier guide. Every price is a named vendor
// figure checked December 30, 2026, never a quote and never from a search
// summary.
const faqs = [
  { question: "How much should I pay for local SEO?", answer: "For one location, the December 30, 2026 rate cards on this page run $49 a month for Boostability listings alone, $195 for SEO Bubbles Starter and $499 per location for BrightLocal Essentials. WebFX puts fuller local retainers at $500 to $3,000. Price the first twelve months, setup included, before you commit." },
  { question: "What is the average cost of local SEO?", answer: "Averages hide the map pack work being bought. A $195 starter plan, a $499 managed essentials plan for each profile and a $500 to $3,000 WebFX retainer range describe different amounts of profile, citation and page work. Compare your town, your category and the deliverables counted each month instead." },
  { question: "How much does SEO cost for a small business?", answer: "A single storefront or service area can begin with the free profile tools, $49 listings cleanup, or a $195 to $299 starter tier, based on December 30, 2026 prices. Once reviews, service pages and monthly reporting need an owner, managed local help usually starts near $499 for each location." },
  { question: "Is doing local SEO worth it?", answer: "It pays when searchers nearby are ready to call, book or visit and each won customer carries real margin. Google weighs relevance, distance and prominence, so accurate categories, fresh reviews, matching citations and town-level service pages are the levers a modest budget can actually move." },
  { question: "Why does local SEO matter in 2027?", answer: "Buyers still start with Search and Maps, check the review count, then ask an AI assistant who to call. Each of those surfaces reads the same signals: a complete Business Profile, believable reviews, consistent listings and pages that name the services and places you cover." },
  { question: "Is SEO still a thing in 2027?", answer: "Yes, and for nearby intent it is more fragmented than before: Google, Maps, AI answers and marketplaces all shortlist local firms. What no longer works is the shortcut shelf of purchased reviews, invented addresses, spun city pages and spam links." },
  { question: "What is replacing SEO?", answer: "Nothing has replaced being the obvious nearby choice. Maps and AI answers changed where the shortlist appears, which raises the value of correct hours, categories, photos, reviews and service-area proof. Anyone pitching a secret replacement for that groundwork is selling a story." },
  { question: "Is AI replacing SEO?", answer: "AI can draft a service page or summarize review themes, but it cannot claim your profile, earn a genuine review, correct a wrong phone number across directories or count the calls. On a small budget, use it for drafts and keep a human checking every local fact." },
  { question: "Is SEO becoming obsolete?", answer: "No. A business with a complete profile, a steady review rhythm and useful pages for each service stays visible in Search, Maps and AI answers. The obsolete purchase is a vague monthly activity report with no fixes, pages or calls you can point to." },
  { question: "Is SEO hard to do?", answer: "The weekly basics are learnable: keep the profile current, ask for and answer reviews, publish a page for each core service, fix mismatched listings and check calls once a month. Bring in budget help when competitors, extra locations or your calendar make that routine slip." },
  { question: "Why is SEO so expensive?", answer: "Skilled time repeats for every profile: strategy, page writing, technical repairs, citation cleanup, review work and reporting. WebFX listed hourly consulting at $75 to $200 or more on December 30, 2026. A very low fee usually means narrower scope, automation or corners cut, so ask what is excluded." },
  { question: "How much should I expect to pay for SEO?", answer: "Budget $195 to $499 a month for a published affordable tier covering one location, and $500 to $3,000 for fuller managed local work, going by the vendor pages and WebFX guide checked December 30, 2026. Every extra profile multiplies per-location pricing." },
  { question: "What do affordable local SEO services include?", answer: "Expect Business Profile categories and services set correctly, citations made consistent, a review request routine, basic repairs to service pages and a report that shows calls. Excluded should be guaranteed positions, bought reviews, fake addresses and any profile held in the provider name." },
  { question: "How long does affordable local SEO take?", answer: "Correcting categories, hours and listings can register within weeks. Reviews, new service pages and local proof normally need a three to six month window before you judge them. A promise of fast, guaranteed map pack placement is a warning sign; Google says nobody can guarantee a number one ranking." },
  { question: "Are affordable local SEO services worth it for small businesses?", answer: "They are when the tier matches the fault: listings cleanup for mismatched data, a starter plan for profile basics, managed essentials when pages and reporting are the gap. Renew on work delivered and inquiries received, not on a screenshot of one keyword." },
];

export const Route = createFileRoute("/affordable-local-seo-services")({
  head: () => ({
    ...pageHead(
      "Affordable Local SEO Services Compared 2027",
      "Compare affordable local SEO services by budget tier, published monthly cost, exact work included, contract terms and red flags.",
      "/affordable-local-seo-services",
    ),
    scripts: [
      jsonLdScript(breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "SEO Services", path: "/category/seo-services" },
        { name: "Affordable Local SEO Services", path: "/affordable-local-seo-services" },
      ])),
      jsonLdScript(faqSchema(faqs)),
      jsonLdScript({
        "@context": "https://schema.org", "@type": "ItemList",
        name: "Affordable local SEO services compared by published monthly tier",
        itemListElement: [
          "Boostability listings management $49 a month",
          "SEO Bubbles Starter $195 a month",
          "Boostability starter SEO from $299 a month",
          "BrightLocal Essentials $499 a month per location",
          "SEO Bubbles Pioneer $495 a month",
          "SEO Bubbles Blast Off $995 a month",
        ].map((name, i) => ({ "@type": "ListItem", position: i + 1, name })),
      }),
    ],
  }),
  component: AffordableLocalSeoServices,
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

const tiers = [
  { name: "Boostability listings", price: 49 },
  { name: "SEO Bubbles Starter", price: 195 },
  { name: "Boostability starter SEO from", price: 299 },
  { name: "SEO Bubbles Pioneer", price: 495 },
  { name: "BrightLocal Essentials per location", price: 499 },
  { name: "SEO Bubbles Blast Off", price: 995 },
];

function BudgetHelper() {
  const [budgetText, setBudgetText] = useState("300"); const budget = parseNumericField(budgetText, 0, 10000);
  const [valueText, setValueText] = useState("150"); const value = parseNumericField(valueText, 1, 100000);
  const rows = useMemo(() => tiers.map((t) => ({
    ...t,
    year: t.price * 12,
    customers: Math.max(1, Math.ceil(t.price / Math.max(1, value))),
    fits: t.price <= budget,
  })), [budget, value]);
  return (
    <div className="glass copy-widget">
      <h3 className="copy-widget-title">Affordable Local SEO Services Budget Helper</h3>
      <p>Type in the amount you can spend each month and the margin one new local customer brings. Each published tier is then shown with its twelve-month cost and the extra customers needed to carry it. Prices were checked December 30, 2026; confirm scope and current price with each provider.</p>
      <label>Monthly budget in dollars
        <input {...numericFieldProps(budgetText, setBudgetText)} /><NumericFieldNote text={budgetText} min={0} max={10000} />
      </label>
      <label>Value of one new customer in dollars
        <input {...numericFieldProps(valueText, setValueText)} /><NumericFieldNote text={valueText} min={1} max={100000} />
      </label>
      <div className="hub-table-wrap">
        <table className="hub-table">
          <caption className="hub-table-caption">Local tiers measured against your monthly budget</caption>
          <thead><tr><th>Published tier</th><th>Monthly</th><th>First year</th><th>Customers to cover it</th><th>Fits budget</th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.name}><td>{r.name}</td><td>${r.price.toLocaleString("en-US")}</td>
              <td>${r.year.toLocaleString("en-US")}</td><td>{r.customers} a month</td>
              <td>{r.fits ? "Yes" : "No"}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="tool-note">Check the math: with $150 margin per customer, a $300 monthly tier must add 2 customers a month to pay for itself. Twelve months of the $195 plan total $2,340; the $499 plan totals $5,988, setup and add-ons aside.</p>
    </div>
  );
}

function AffordableLocalSeoServices() {
  return (
    <main className="page-vivid">
      <SampleHero
        breadcrumb={<nav className="hub-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><ArrowRight size={12} aria-hidden="true" /><Link to="/category/seo-services">SEO Services</Link><ArrowRight size={12} aria-hidden="true" /><span aria-current="page">Affordable Local SEO Services</span></nav>}
        eyebrow="Service Guide · 2027"
        title="Affordable Local SEO Services"
        subcopy="What $49, $195, $299 and $499 a month actually buy for one location: listings, profile basics, starter pages or managed essentials, and where each tier stops."
        primary={{ label: "Compare Budget Tiers", href: "#best" }}
        secondary={{ label: "Check Your Budget", href: "#budget" }}
        trust={["Independent guide", "SaaSly USA does not sell local SEO", "No affiliate links on this page"]}
        caption="Right-sized for one location beats cheap and vague."
        chip={{ label: "Prices checked", detail: "Named vendors, December 30, 2026" }}
      />
      <PageTools title="Affordable Local SEO Services" summary="Affordable local SEO services compared by budget tier, published monthly cost, exact work included, contract terms and red flags, with a budget helper." pdfHref="/pdf/affordable-local-seo-services-guide.pdf" pdfLabel="Free PDF: Affordable Local SEO Guide" />

      <section className="container section" aria-label="The short answer">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE SHORT ANSWER</span>
          <h2>What Are <span>Affordable Local SEO Services?</span></h2>
          <p className="hub-direct-answer">
            Affordable local SEO services are modest plans that keep one
            location findable: a correct Google Business Profile, steady
            reviews, matching citations and service pages for the towns
            you serve. Published tiers checked December 30, 2026 start
            at $49 a month for listings only and $195 for starter help.
            SaaSly USA does not sell local SEO.
          </p>
        </div></div>
        <ImageBand
          src="/pages/affordable-local-seo-services.webp"
          alt="Small local businesses at dusk under a twilight sky with glowing signs and a map pin"
          title="Match the tier to the local fault"
          text="A listings fix will not write service pages, and managed essentials will not help if your address data is wrong everywhere. Buy the tier that repairs your actual local problem."
          chips={["Exact monthly work", "Month to month first", "Profile you own"]}
        />
        <nav className="hub-toc" aria-label="On this page">
          <a href="#best">Tiers Compared</a><a href="#cost">Cost</a>
          <a href="#small-business">Small Business</a><a href="#professional">Professional</a>
          <a href="#near-me">Near Me</a><a href="#choose">How to Choose</a>
          <a href="#budget">Budget Helper</a><a href="#related">Related Guides</a>
          <a href="#faq">FAQ</a>
        </nav>
        <div className="hub-problem-strip glass">
          <div><Wallet size={22} /><strong>Quotes from $200 to $2,500</strong><span>Judge each tier by the local work it names.</span></div>
          <div><TriangleAlert size={22} /><strong>Guaranteed ranking offers</strong><span>Nobody can promise a map pack position.</span></div>
          <div><MapPin size={22} /><strong>Profile you do not own</strong><span>Your profile and listings stay in your name.</span></div>
          <div><Compass size={22} /><strong>Reports with no calls</strong><span>Renew on calls and fixes you can see.</span></div>
        </div>
      </section>

      <section className="container section hv-light hv-light-cream" id="best">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">COMPARE BEFORE YOU HIRE</span>
          <h2>Best <span>Affordable Local SEO Services</span> Compared</h2>
          <p>
            The right budget tier depends on what is broken locally.
            Mismatched name, address and phone data needs listings work.
            A thin profile with few reviews needs starter basics.
            Missing service pages and no call reporting point to managed
            essentials. SaaSly USA has not bought these services and
            takes no affiliate fee here.
          </p>
        </div></div>
        <VividCarousel
          title="Budget tiers for one location"
          caption="Rate cards checked December 30, 2026. Before paying, confirm the current price, the locations covered, the term and how cancellation works."
          items={[
            { name: "Boostability Listings", tag: "$49 a month", text: "Directory listings only, keeping name, address and phone consistent. Useful groundwork, but it builds no pages and earns no reviews." },
            { name: "SEO Bubbles Starter", tag: "$195 a month", text: "A month-to-month starter tier from a San Diego agency. Get the monthly profile, citation and page tasks named before you start." },
            { name: "Boostability Starter SEO", tag: "From $299 a month", text: "Listings plus starter on-page work. Check how much of the setup you do yourself and whether any page writing is included." },
            { name: "SEO Bubbles Pioneer", tag: "$495 a month", text: "A mid tier on month-to-month terms. It advertises a refund if rankings do not improve; ask which keywords, measured from where, in writing." },
            { name: "BrightLocal Essentials", tag: "$499 per location", text: "Managed strategy, profile care, listings and reporting for each location. Your web team still builds the pages, so budget that time." },
            { name: "SEO Bubbles Blast Off", tag: "$995 a month", text: "The top published tier, month to month. At $995 expect named pages, links and call reporting, not profile work alone." },
          ]}
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">Each local tier, what it covers and where it stops</caption>
            <thead><tr><th>Published tier</th><th>Monthly figure</th><th>What it can buy</th><th>What it cannot buy</th><th>Source and date</th></tr></thead>
            <tbody>
              <tr><td>Boostability listings management</td><td>$49</td><td>Consistent business listings across directories</td><td>Pages, reviews strategy, links or ranking work</td><td>Boostability pricing, checked Dec 30, 2026</td></tr>
              <tr><td>SEO Bubbles Starter</td><td>$195, month to month</td><td>Starter local basics from a named local agency</td><td>Enterprise scope; confirm exact monthly deliverables</td><td><a href="https://seobubbles.com/affordable-local-seo-services/" rel="nofollow noopener" target="_blank">SEO Bubbles affordable local SEO</a>, checked Dec 30, 2026</td></tr>
              <tr><td>Boostability starter SEO</td><td>From $299</td><td>Listings plus starter on-page basics</td><td>Written pages and earned links at entry level</td><td>Boostability pricing, checked Dec 30, 2026</td></tr>
              <tr><td>SEO Bubbles Pioneer</td><td>$495, month to month</td><td>Broader monthly local work than Starter</td><td>Guaranteed rankings; interrogate the refund claim</td><td>SEO Bubbles plan page, checked Dec 30, 2026</td></tr>
              <tr><td>BrightLocal Essentials</td><td>$499 per location</td><td>Managed strategy, profile, listings, reporting, templates</td><td>Page building; your web team does that work</td><td><a href="https://www.brightlocal.com/local-seo-services/" rel="nofollow noopener" target="_blank">BrightLocal local SEO services</a>, checked Dec 30, 2026</td></tr>
              <tr><td>SEO Bubbles Blast Off</td><td>$995, month to month</td><td>Top tier monthly scope from one agency</td><td>Multi location depth at one flat fee; confirm locations</td><td>SEO Bubbles plan page, checked Dec 30, 2026</td></tr>
            </tbody>
          </table>
        </div>
        <InlineQuestions items={[
          { question: "How much should I pay for local SEO?", answer: "December 30, 2026 rate cards: $49 for listings alone, $195 to start, $499 per location for managed essentials. Pay only for local work that is named." },
          { question: "Is doing local SEO worth it?", answer: "Yes when nearby searchers are ready to call. Categories, reviews, citations and service pages lift relevance and prominence, the two factors you control." },
          { question: "Why is SEO so expensive?", answer: "The work repeats for every profile. WebFX listed consulting at $75 to $200 an hour or more on December 30, 2026, which is why scope decides the fee." },
        ]} />
      </section>

      <section className="container section" id="cost">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">SOURCED COSTS</span>
          <h2>How Much Do <span>Affordable Local SEO Services</span> Cost?</h2>
          <p>
            These local tiers publish their prices, so you can compare
            them before any sales call. The chart uses vendor rate cards
            checked December 30, 2026. A quote well above them should
            explain which extra locations, pages or review work it adds.
          </p>
        </div></div>
        <BarChart
          title="Published affordable local SEO tiers"
          note="Monthly, checked December 30, 2026"
          rows={[
            { label: "Boostability listings only", value: 49, display: "$49" },
            { label: "SEO Bubbles Starter", value: 195, display: "$195" },
            { label: "Boostability starter SEO from", value: 299, display: "$299" },
            { label: "SEO Bubbles Pioneer", value: 495, display: "$495" },
            { label: "BrightLocal Essentials per location", value: 499, display: "$499" },
            { label: "SEO Bubbles Blast Off", value: 995, display: "$995" },
          ]}
          caption="Boostability, SEO Bubbles and BrightLocal pricing pages, checked December 30, 2026. Per-location fees multiply with each profile."
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">Rate cards and guides, disagreements left visible</caption>
            <thead><tr><th>Source</th><th>Figure</th><th>What it means</th></tr></thead>
            <tbody>
              <tr><td>SEO Bubbles plan page</td><td>$195 Starter, $495 Pioneer, $995 Blast Off, month to month</td><td>One agency rate card; scope per tier must be confirmed in writing</td></tr>
              <tr><td>BrightLocal managed service</td><td>Essentials $499 and Fully Managed $1,299 a month per location</td><td>Managed benchmark; Essentials still needs your web team</td></tr>
              <tr><td>WebFX local pricing guide</td><td>Retainers $500 to $3,000 a month; small businesses often about $1,000; hourly $75 to $200 or more</td><td>An agency guide, not a survey; fuller scope than starter tiers</td></tr>
            </tbody>
          </table>
        </div>
        <p className="copy-body">
          The figures differ because the local scope differs. A $195
          starter plan and a $1,299 fully managed plan are not the same
          purchase. Line up deliverables, locations covered, term,
          setup, cancellation notice and what you keep on exit, and
          only then weigh the monthly price.
        </p>
        <InlineQuestions items={[
          { question: "What is the average cost of local SEO?", answer: "Use tiers, not an average: $195 starter, $499 managed essentials per location, $500 to $3,000 for fuller WebFX retainers, checked December 30, 2026." },
          { question: "How much does SEO cost for a small business?", answer: "Most single-location starts sit between free Google tools and $499 a month. Town competition and extra profiles decide where you land." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="small-business">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">SMALL BUSINESS ROUTE</span>
          <h2>Affordable Local SEO Services <span>for Small Businesses</span></h2>
          <p>
            For a small firm, the nearby basics come first. Google ranks
            local results on relevance, distance and prominence. You
            cannot move the searcher closer, but a modest monthly routine
            can keep improving relevance and prominence.
          </p>
        </div></div>
        <GradientCards cols={4} items={[
          [MapPin, "Profile and categories", "The right primary category, every service listed, current hours, real photos and honest service areas."],
          [Star, "Reviews every week", "Ask each customer, answer every review, and never buy or gate reviews."],
          [FileText, "Service pages", "A page for each core service, with prices where possible, areas served and local proof."],
          [Search, "Citations and calls", "Listings that match everywhere, checked monthly against calls and bookings."],
        ]} />
        <SplitPanel
          goodTitle="Affordable and useful signs"
          good={["A published price with monthly local tasks named", "Month-to-month terms or short cancellation notice", "Reports drawn from accounts in your name", "Nearby client examples you can check yourself", "Calls, bookings and direction requests reported"]}
          badTitle="Cheap and harmful signs"
          bad={["A guaranteed map pack or number one position", "Purchased reviews, invented addresses or spam links", "Secret methods behind vague monthly activity", "A long contract with nothing counted in writing", "Your profile, site or data held hostage on exit"]}
        />
        <p className="copy-body">
          Google states there is no way to request or pay for a better
          local ranking, and nobody can guarantee the top spot. You also
          carry responsibility for any company you hire, so a cheap
          review or link scheme can cost far more than the fee saved.
        </p>
      </section>

      <section className="container section" id="professional">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">PROFESSIONAL STANDARD</span>
          <h2>Professional Affordable Local SEO <span>Services</span></h2>
          <p>
            Professional work at a budget price is still a system: audit
            the profile, repair citations and service pages, run the
            review routine and report calls honestly. Ask who owns each
            task, what you approve, and what months one to three contain.
          </p>
        </div></div>
        <div className="hub-two-cards copy-gap">
          <article className="glass hub-check-card">
            <h3>Worked Example: Starter Year</h3>
            <p>Example only. Twelve months at $195 total $2,340. With $150 margin on each new customer, the plan must add about 16 customers across the year, roughly 2 a month, before setup fees.</p>
          </article>
          <article className="glass hub-check-card">
            <h3>Worked Example: Managed Essentials Year</h3>
            <p>Example only. BrightLocal Essentials at $499 for one location totals $5,988 a year; two locations total $11,976. Model every profile you run before signing, because the fee repeats per location.</p>
          </article>
        </div>
        <InlineQuestions items={[
          { question: "Can AI replace affordable local SEO?", answer: "AI drafts and summarizes well. It cannot claim your profile, earn genuine reviews, repair citations or count calls, and every local fact still needs checking." },
          { question: "Is SEO hard to do myself?", answer: "The basics are learnable: profile upkeep, reviews, service pages, citations and a monthly call check. Hire help when time or town competition outgrows you." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-cream" id="near-me">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">LOCAL OR REMOTE</span>
          <h2>Affordable Local SEO Services <span>Near Me</span></h2>
          <p>
            A provider in your town may know its streets and rivals. A
            remote rate card may cost less and state its scope more
            clearly. Either way, check nearby examples, the monthly tasks
            and who owns the profile. Proximity is not proof.
          </p>
        </div></div>
        <FlowSteps
          title="A ninety-day local test"
          note="Judged on calls and bookings"
          steps={[
            [ClipboardList, "Find the fault", "Listings, profile, reviews, pages or reporting"],
            [Wallet, "Choose the tier", "Fit the budget to the fault, not the promise"],
            [Search, "Record the start", "Calls, bookings, profile actions and Search Console"],
            [BadgeCheck, "Inspect the work", "Fixes, pages and citations actually delivered"],
            [Compass, "Renew or stop", "Set inquiries against cost before month four"],
          ]}
          caption="Renewal should rest on local work delivered and inquiries gained, not a ranking screenshot."
        />
        <GradientCards cols={3} items={[
          [ShieldCheck, "Best Affordable Local SEO Services", "The best tier repairs your local fault, names its deliverables and lets you leave quickly."],
          [Building2, "Affordable Local SEO Company", "An agency adds hands for citations and pages. Verify nearby proof rather than counting its offices."],
          [Wrench, "Affordable Local SEO Packages", "A package should count its work: pages, citations, review tasks and reports each month."],
        ]} />
      </section>

      <section className="container section" id="choose">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">CHOOSE WELL</span>
          <h2>How to Choose <span>Affordable Local SEO Services</span></h2>
          <p>
            Put the same local questions to each provider and compare
            the written replies. Leave any pitch built on guaranteed
            positions, secret methods or monthly work it will not name.
          </p>
        </div></div>
        <ChecklistPanel title="Questions to ask before you hire" items={[
          "Which profile, citation, page and review tasks happen each month, counted how?",
          "How many locations and Business Profiles does this price cover?",
          "Can I see recent results for a firm in a town like mine?",
          "What term, cancellation notice, setup fee and add-ons apply?",
          "Are the domain, site, Business Profile, Analytics and Search Console in my name?",
          "How are calls, bookings and direction requests reported to me?",
          "On exit, do I keep the pages, citations and past reports?",
          "What local work is excluded at this price?",
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="budget">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">FREE WORKING HELPER</span>
          <h2>Affordable Local SEO Services <span>Budget Helper</span></h2>
          <p>Set your monthly budget and customer margin against each local tier before any sales call.</p>
        </div></div>
        <BudgetHelper />
      </section>

      <section className="container section" id="related" aria-label="Related guides">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">KEEP READING</span>
          <h2>Related <span>SEO Services Guides</span></h2>
          <p>Nearby providers, the services hub and medical plans, for the next comparison.</p>
        </div></div>
        <div className="tool-related-grid">
          <Link to="/category/seo-services" className="glass hub-related-card"><Scale size={24} /><h3>SEO Services Hub</h3><p>Every service type with sourced costs and pre-hire questions, beyond the local budget tiers.</p><span className="text-link">Read the hub <ArrowRight size={15} /></span></Link>
          <Link to="/local-seo-services-near-me" className="glass hub-related-card"><MapPin size={24} /><h3>Local SEO Services Near Me</h3><p>Map pack work, published per location cost, reviews, citations and red flags compared.</p><span className="text-link">Compare local providers <ArrowRight size={15} /></span></Link>
          <Link to="/seo-services-near-me" className="glass hub-related-card"><Building2 size={24} /><h3>SEO Services Near Me</h3><p>Nearby providers compared by type, published cost and exact monthly work.</p><span className="text-link">Compare nearby providers <ArrowRight size={15} /></span></Link>
          <Link to="/medical-seo-services" className="glass hub-related-card"><Wallet size={24} /><h3>Medical SEO Services</h3><p>Medical providers compared by published cost, HIPAA tracking and review checks.</p><span className="text-link">Compare medical providers <ArrowRight size={15} /></span></Link>
        </div>
      </section>

      <section className="container section hv-light hv-light-sky" id="faq" aria-label="Frequently asked questions">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">QUESTIONS, ANSWERED</span>
          <h2>Affordable Local SEO Services <span>FAQ</span></h2>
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
          <span className="eyebrow">START AFFORDABLE, MEASURE HONESTLY</span>
          <h2>Affordable Local SEO Services<br /><span>Tier and Cost Comparison</span></h2>
          <p>Find the local fault, buy the tier that repairs it, and renew on calls and work delivered.</p>
          <a href="#budget" className="button primary">Check Your Budget <ArrowRight size={18} /></a>
          <div className="cta-orbit" aria-hidden="true" />
        </div>
        <DisclosureNote />
      </section>
      <MascotChat pageTitle="Affordable Local SEO Services" summary="Affordable local SEO services compared by budget tier, published monthly cost, exact work included, contract terms and red flags, with a budget helper." faqs={faqs} />
    </main>
  );
}
