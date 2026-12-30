import { createFileRoute, Link } from "@tanstack/react-router";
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
// figure checked 30 December 2026, never a quote and never from a search
// summary.
const faqs = [
  { question: "How much should I pay for local SEO?", answer: "Published plans checked 30 December 2026 run from $49 a month for listings only at Boostability and $195 a month for SEO Bubbles Starter, to $499 a month per location for BrightLocal Essentials. WebFX puts local retainers at $500 to $3,000. Pay for named monthly work, and model the first year total before signing." },
  { question: "What is the average cost of local SEO?", answer: "No single average settles it, because sources measure different things: a $195 published starter plan, a $499 per location managed plan, and a WebFX guide range of $500 to $3,000 a month with small businesses often around $1,000, all checked 30 December 2026. Use tiers, not an average, to judge a quote." },
  { question: "How much does SEO cost for a small business?", answer: "A small single-location business can start with free Google tools, a $49 listings plan, or a $195 to $299 starter plan, checked 30 December 2026. Managed local work is usually $499 a month per location and up. The right tier depends on competition, locations and whether pages and links are included." },
  { question: "Is doing local SEO worth it?", answer: "Yes when nearby customers search for what you sell and one customer is worth real money. Google ranks local results on relevance, distance and prominence. Affordable work improves profile, reviews, citations and service pages. It is not worth it if the plan is vague activity or guaranteed rankings." },
  { question: "Why does local SEO matter in 2027?", answer: "Nearby buyers still search, open Maps, read reviews and ask AI assistants who to call. Every surface uses the same foundations: complete Google Business Profile, real reviews, accurate listings and clear service pages. Affordable local SEO keeps those foundations correct every month." },
  { question: "Is SEO still a thing in 2027?", answer: "Yes. Search is splitting across Google, Maps, AI assistants and marketplaces, which makes accurate local data more valuable. The obsolete part is trick based SEO: bought reviews, fake locations, spun city pages and spam links." },
  { question: "What is replacing SEO?", answer: "Nothing has replaced being findable and trustworthy where buyers look. Maps and AI answers changed the surface, so profile accuracy, reviews and local proof matter more. A provider selling a secret replacement for local SEO is selling a story." },
  { question: "Is AI replacing SEO?", answer: "AI replaces thin local SEO, not local proof. It can draft pages and summarise reviews, but it cannot own your profile, earn real reviews, fix citations or measure calls. Ask any provider what is automated and who checks local facts." },
  { question: "Is SEO becoming obsolete?", answer: "No. Businesses with complete profiles, steady reviews and useful local pages are visible in Search, Maps and AI answers. What is obsolete is paying for vague monthly activity with no delivered work you can inspect." },
  { question: "Is SEO hard to do?", answer: "The basics are learnable: complete your Google Business Profile, earn and answer reviews, publish service pages with areas served, keep listings consistent, and check calls monthly. Hire affordable help when competition or your time outgrows that routine." },
  { question: "Why is SEO so expensive?", answer: "Because real work takes skilled hours: strategy, pages, technical fixes, citations, reviews and reporting, repeated per location. WebFX lists hourly consulting at $75 to $200 or more, checked 30 December 2026. Very cheap plans cut scope, automate, or cut corners. Ask what is not included." },
  { question: "How much should I expect to pay for SEO?", answer: "For one location, expect $195 to $499 a month for an affordable published plan and $500 to $3,000 for fuller managed local work, based on vendor pages and the WebFX guide checked 30 December 2026. Per location pricing multiplies across profiles." },
  { question: "What does affordable local seo services include?", answer: "A real affordable plan includes Google Business Profile work, categories and services, citation consistency, review routine, basic service page fixes and reporting on calls. It should not include guaranteed rankings, bought reviews, fake locations or a profile you do not own. Get monthly deliverables in writing." },
  { question: "How long does affordable local SEO take?", answer: "Profile and citation fixes can show early signals in weeks, while reviews, pages and local proof usually need three to six months to judge. Any provider promising fast guaranteed map pack rankings is a red flag. Google says no one can guarantee a number one ranking." },
  { question: "Are affordable local SEO services worth it for small businesses?", answer: "They can be, if the tier matches the bottleneck: listings only for inconsistent data, a starter plan for profile and basics, managed essentials when pages and reporting matter. Judge renewal on delivered work and enquiries, not ranking screenshots." },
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
  const [budget, setBudget] = useState(300);
  const [value, setValue] = useState(150);
  const rows = useMemo(() => tiers.map((t) => ({
    ...t,
    year: t.price * 12,
    customers: Math.max(1, Math.ceil(t.price / Math.max(1, value))),
    fits: t.price <= budget,
  })), [budget, value]);
  return (
    <div className="glass copy-widget">
      <h3 className="copy-widget-title">Affordable Local SEO Services Budget Helper</h3>
      <p>Enter your monthly budget and what one new customer is worth. The helper shows each published tier, its first year total, and how many extra customers a month would cover it. Figures checked 30 December 2026; confirm scope and current price with each provider.</p>
      <label>Monthly budget in dollars
        <input type="number" min={0} max={10000} value={budget}
          onChange={(e) => setBudget(Math.min(10000, Math.max(0, Number(e.target.value) || 0)))} />
      </label>
      <label>Value of one new customer in dollars
        <input type="number" min={1} max={100000} value={value}
          onChange={(e) => setValue(Math.min(100000, Math.max(1, Number(e.target.value) || 1)))} />
      </label>
      <div className="hub-table-wrap">
        <table className="hub-table">
          <caption className="hub-table-caption">Published tiers against your budget and customer value</caption>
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
      <p className="tool-note">Worked check: at $150 per customer, a $300 budget needs 2 extra customers a month to break even. A $195 plan is $2,340 in a year and a $499 plan is $5,988, before setup fees and add-ons.</p>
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
        subcopy="Affordable local SEO compared by budget tier, so you can see what $49, $195, $299 and $499 a month can realistically buy, and what each tier cannot do."
        primary={{ label: "Compare Budget Tiers", href: "#best" }}
        secondary={{ label: "Check Your Budget", href: "#budget" }}
        trust={["Independent guide", "SaaSly USA does not sell local SEO", "No affiliate links on this page"]}
        caption="Affordable means right sized, not cut corners."
        chip={{ label: "Prices checked", detail: "Named vendors, 30 December 2026" }}
      />
      <PageTools title="Affordable Local SEO Services" summary="Affordable local SEO services compared by budget tier, published monthly cost, exact work included, contract terms and red flags, with a budget helper." pdfHref="/pdf/affordable-local-seo-services-guide.pdf" pdfLabel="Free PDF: Affordable Local SEO Guide" />

      <section className="container section" aria-label="The short answer">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE SHORT ANSWER</span>
          <h2>What Are <span>Affordable Local SEO Services?</span></h2>
          <p className="hub-direct-answer">
            Affordable local SEO services are right sized plans that improve
            your Google Business Profile, reviews, citations and service
            pages without enterprise pricing. Published tiers checked 30
            December 2026 start at $49 a month for listings only and $195 a
            month for a starter plan. SaaSly USA does not sell these
            services; this guide helps you choose well.
          </p>
        </div></div>
        <ImageBand
          src="/pages/affordable-local-seo-services.webp"
          alt="Small local businesses at dusk under a twilight sky with glowing signs and a map pin"
          title="Buy the tier that fixes your bottleneck"
          text="Listings only, starter basics, or managed essentials: each tier buys different work. The cheapest plan is only affordable if it does the job you actually need."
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
          <div><Wallet size={22} /><strong>Quotes from $200 to $2,500</strong><span>Compare tiers by exact work, not by promise.</span></div>
          <div><TriangleAlert size={22} /><strong>Guaranteed ranking offers</strong><span>Google warns no one can guarantee number one.</span></div>
          <div><MapPin size={22} /><strong>Profile you do not own</strong><span>Keep domain, profile and data in your name.</span></div>
          <div><Compass size={22} /><strong>Reports with no calls</strong><span>Judge renewal on enquiries and delivered work.</span></div>
        </div>
      </section>

      <section className="container section hv-light hv-light-cream" id="best">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">COMPARE BEFORE YOU HIRE</span>
          <h2>Best <span>Affordable Local SEO Services</span> Compared</h2>
          <p>
            Best affordable depends on your bottleneck. Inconsistent
            listings need a listings plan. A weak profile and no review
            routine need starter basics. Missing pages and reporting need
            managed essentials. SaaSly USA has not bought these services
            and takes no affiliate fee on this page.
          </p>
        </div></div>
        <VividCarousel
          title="Affordable tiers on this page"
          caption="Published figures checked 30 December 2026. Confirm current price, scope, contract and cancellation with each provider before you pay."
          items={[
            { name: "Boostability Listings", tag: "$49 a month", text: "Listings management only. Good for consistent name, address and phone. It is not a full local SEO plan and will not build pages." },
            { name: "SEO Bubbles Starter", tag: "$195 a month", text: "Month to month starter tier from a San Diego local agency. Ask exactly which profile, citation and page work happens each month." },
            { name: "Boostability Starter SEO", tag: "From $299 a month", text: "Starter search plan with listings and on-page basics. Check how much setup is self guided and what writing is excluded." },
            { name: "SEO Bubbles Pioneer", tag: "$495 a month", text: "Mid tier, month to month. The provider advertises a refund claim if rankings do not improve; ask which rankings, measured where, in writing." },
            { name: "BrightLocal Essentials", tag: "$499 per location", text: "Managed strategy, profile, listings and reporting. Your own web team builds pages, so budget that time honestly." },
            { name: "SEO Bubbles Blast Off", tag: "$995 a month", text: "Top published tier, month to month. At this level expect named pages, links and reporting, not only profile work." },
          ]}
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">Affordable local SEO services by published tier, work and watch outs</caption>
            <thead><tr><th>Published tier</th><th>Monthly figure</th><th>What it can buy</th><th>What it cannot buy</th><th>Source and date</th></tr></thead>
            <tbody>
              <tr><td>Boostability listings management</td><td>$49</td><td>Consistent business listings across directories</td><td>Pages, reviews strategy, links or ranking work</td><td>Boostability pricing, checked 30 Dec 2026</td></tr>
              <tr><td>SEO Bubbles Starter</td><td>$195, month to month</td><td>Starter local basics from a named local agency</td><td>Enterprise scope; confirm exact monthly deliverables</td><td><a href="https://seobubbles.com/affordable-local-seo-services/" rel="nofollow noopener" target="_blank">SEO Bubbles affordable local SEO</a>, checked 30 Dec 2026</td></tr>
              <tr><td>Boostability starter SEO</td><td>From $299</td><td>Listings plus starter on-page basics</td><td>Written pages and earned links at entry level</td><td>Boostability pricing, checked 30 Dec 2026</td></tr>
              <tr><td>SEO Bubbles Pioneer</td><td>$495, month to month</td><td>Broader monthly local work than Starter</td><td>Guaranteed rankings; interrogate the refund claim</td><td>SEO Bubbles plan page, checked 30 Dec 2026</td></tr>
              <tr><td>BrightLocal Essentials</td><td>$499 per location</td><td>Managed strategy, profile, listings, reporting, templates</td><td>Page building; your web team does that work</td><td><a href="https://www.brightlocal.com/local-seo-services/" rel="nofollow noopener" target="_blank">BrightLocal local SEO services</a>, checked 30 Dec 2026</td></tr>
              <tr><td>SEO Bubbles Blast Off</td><td>$995, month to month</td><td>Top tier monthly scope from one agency</td><td>Multi location depth at one flat fee; confirm locations</td><td>SEO Bubbles plan page, checked 30 Dec 2026</td></tr>
            </tbody>
          </table>
        </div>
        <InlineQuestions items={[
          { question: "How much should I pay for local SEO?", answer: "Published tiers checked 30 December 2026: $49 listings only, $195 starter, $499 per location managed essentials. Pay for named monthly work." },
          { question: "Is doing local SEO worth it?", answer: "Yes if nearby customers search for what you sell. Profile, reviews, citations and pages improve relevance and prominence." },
          { question: "Why is SEO so expensive?", answer: "Skilled hours repeated per location. Hourly consulting is listed at $75 to $200 or more by WebFX, checked 30 December 2026." },
        ]} />
      </section>

      <section className="container section" id="cost">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">SOURCED COSTS</span>
          <h2>How Much Do <span>Affordable Local SEO Services</span> Cost?</h2>
          <p>
            Affordable tiers are published, which is their strength: you can
            compare before a sales call. The chart uses vendor figures
            checked 30 December 2026. A quote far above these tiers must
            name the extra work it buys.
          </p>
        </div></div>
        <BarChart
          title="Published affordable local SEO tiers"
          note="Monthly, checked 30 December 2026"
          rows={[
            { label: "Boostability listings only", value: 49, display: "$49" },
            { label: "SEO Bubbles Starter", value: 195, display: "$195" },
            { label: "Boostability starter SEO from", value: 299, display: "$299" },
            { label: "SEO Bubbles Pioneer", value: 495, display: "$495" },
            { label: "BrightLocal Essentials per location", value: 499, display: "$499" },
            { label: "SEO Bubbles Blast Off", value: 995, display: "$995" },
          ]}
          caption="Vendor figures checked 30 December 2026 from Boostability, SEO Bubbles and BrightLocal pricing pages."
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">What published sources say, with disagreement shown</caption>
            <thead><tr><th>Source</th><th>Figure</th><th>What it means</th></tr></thead>
            <tbody>
              <tr><td>SEO Bubbles plan page</td><td>$195 Starter, $495 Pioneer, $995 Blast Off, month to month</td><td>One agency rate card; scope per tier must be confirmed in writing</td></tr>
              <tr><td>BrightLocal managed service</td><td>Essentials $499 and Fully Managed $1,299 a month per location</td><td>Managed benchmark; Essentials still needs your web team</td></tr>
              <tr><td>WebFX local pricing guide</td><td>Retainers $500 to $3,000 a month; small businesses often about $1,000; hourly $75 to $200 or more</td><td>An agency guide, not a survey; fuller scope than starter tiers</td></tr>
            </tbody>
          </table>
        </div>
        <p className="copy-body">
          Sources disagree because they sell different scope. A $195 starter
          plan and a $1,299 fully managed plan are not the same product.
          Compare exact monthly deliverables, locations covered, contract
          length, setup fees, cancellation notice and what you keep if you
          leave, then compare price.
        </p>
        <InlineQuestions items={[
          { question: "What is the average cost of local SEO?", answer: "Tiers beat averages: $195 starter, $499 managed essentials per location, $500 to $3,000 fuller retainers per WebFX, checked 30 December 2026." },
          { question: "How much does SEO cost for a small business?", answer: "Free Google tools to $499 a month covers most single-location starts. Competition and locations decide the tier." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="small-business">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">SMALL BUSINESS ROUTE</span>
          <h2>Affordable Local SEO Services <span>for Small Businesses</span></h2>
          <p>
            A small business usually needs the local basics done well before
            advanced work. Google names three local ranking factors:
            relevance, distance and prominence. You cannot move the
            searcher, but affordable work improves the other two every
            month.
          </p>
        </div></div>
        <GradientCards cols={4} items={[
          [MapPin, "Profile and categories", "Accurate primary category, services, hours, photos and service areas."],
          [Star, "Reviews every week", "Ask happy customers and reply to every review. Never buy reviews."],
          [FileText, "Service pages", "One clear page per service with prices, areas served and local proof."],
          [Search, "Citations and calls", "Consistent listings, reviewed monthly against calls and bookings."],
        ]} />
        <SplitPanel
          goodTitle="Affordable and useful signs"
          good={["Published price and exact monthly deliverables", "Month to month or short notice to cancel", "Work reported from accounts you own", "Local examples you can verify yourself", "Calls and bookings in the report"]}
          badTitle="Cheap and harmful signs"
          bad={["Guaranteed number one or map pack rankings", "Bought reviews, fake locations or spam links", "Secret methods and vague monthly activity", "Long contract with no written deliverables", "Your profile, website or data held hostage"]}
        />
        <p className="copy-body">
          Google is plain about local ranking: there is no way to request
          or pay for a better local ranking, and no one can guarantee a
          number one ranking. You are responsible for the actions of
          companies you hire, so a cheap review or link scheme can cost far
          more than it saves.
        </p>
      </section>

      <section className="container section" id="professional">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">PROFESSIONAL STANDARD</span>
          <h2>Professional Affordable Local SEO <span>Services</span></h2>
          <p>
            Professional affordable work is a system at a smaller scope:
            audit, profile and citation fixes, service page repairs, review
            routine and honest reporting. Ask who does each part, what you
            approve, and what happens in month one, two and three.
          </p>
        </div></div>
        <div className="hub-two-cards copy-gap">
          <article className="glass hub-check-card">
            <h3>Worked Example: Starter Year</h3>
            <p>Example only. A $195 starter plan is $2,340 in a year. At $150 value per customer, it needs about 16 extra customers in a year, roughly 2 a month, to cover itself before setup fees.</p>
          </article>
          <article className="glass hub-check-card">
            <h3>Worked Example: Managed Essentials Year</h3>
            <p>Example only. BrightLocal Essentials at $499 per location is $5,988 a year for one location and $11,976 for two. Per location pricing multiplies, so model every profile before signing.</p>
          </article>
        </div>
        <InlineQuestions items={[
          { question: "Can AI replace affordable local SEO?", answer: "AI can draft and summarise. It cannot own your profile, earn reviews, fix citations or measure calls, and local facts need checking." },
          { question: "Is SEO hard to do myself?", answer: "Basics are learnable: profile, reviews, service pages, citations and monthly call checks. Hire help when time or competition outgrows you." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-cream" id="near-me">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">LOCAL OR REMOTE</span>
          <h2>Affordable Local SEO Services <span>Near Me</span></h2>
          <p>
            A nearby provider may know your streets and competitors. A
            remote published tier may be cheaper and clearer on scope.
            Either way, verify local examples, exact monthly work and
            ownership. Nearness is not proof, and distance is not a defect.
          </p>
        </div></div>
        <FlowSteps
          title="A safe affordable test"
          note="Ninety days, judged on enquiries"
          steps={[
            [ClipboardList, "Name the bottleneck", "Listings, profile, reviews, pages or reporting"],
            [Wallet, "Pick the tier", "Match budget to the bottleneck, not the promise"],
            [Search, "Baseline first", "Calls, bookings, profile actions and Search Console"],
            [BadgeCheck, "Check monthly work", "Fixes, pages and citations actually delivered"],
            [Compass, "Renew or stop", "Compare enquiries with cost before month four"],
          ]}
          caption="Affordable help earns renewal with delivered work and enquiries, not with ranking screenshots alone."
        />
        <GradientCards cols={3} items={[
          [ShieldCheck, "Best Affordable Local SEO Services", "Best is the tier that fixes your bottleneck with written deliverables and a short exit."],
          [Building2, "Affordable Local SEO Company", "A company adds team depth. Verify local proof instead of trusting office count alone."],
          [Wrench, "Affordable Local SEO Packages", "Packages should name counts: pages, citations, reviews routine and reports each month."],
        ]} />
      </section>

      <section className="container section" id="choose">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">CHOOSE WELL</span>
          <h2>How to Choose <span>Affordable Local SEO Services</span></h2>
          <p>
            Ask every provider the same questions and compare written
            answers. Walk away from guaranteed rankings, secret methods and
            any plan that will not name monthly work.
          </p>
        </div></div>
        <ChecklistPanel title="Questions to ask before you hire" items={[
          "What exact work happens each month, counted in pages, fixes, citations or reviews?",
          "Which locations and profiles are covered at this price?",
          "Can I see recent examples for a business like mine?",
          "What is the minimum term, cancellation notice and every setup or add-on fee?",
          "Do I own the domain, website, Business Profile, Analytics and Search Console?",
          "How will calls, bookings and direction requests be reported?",
          "What do I keep if I cancel, including pages, citations and reports?",
          "What will you not do at this price?",
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="budget">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">FREE WORKING HELPER</span>
          <h2>Affordable Local SEO Services <span>Budget Helper</span></h2>
          <p>Match your budget and customer value to each published tier before you talk to a provider.</p>
        </div></div>
        <BudgetHelper />
      </section>

      <section className="container section" id="related" aria-label="Related guides">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">KEEP READING</span>
          <h2>Related <span>SEO Services Guides</span></h2>
          <p>Start with the hub, then compare nearby providers and cheapest plans.</p>
        </div></div>
        <div className="tool-related-grid">
          <Link to="/category/seo-services" className="glass hub-related-card"><Scale size={24} /><h3>SEO Services Hub</h3><p>Service types compared, sourced costs, red flags and questions to ask before you hire.</p><span className="text-link">Read the hub <ArrowRight size={15} /></span></Link>
          <Link to="/local-seo-services-near-me" className="glass hub-related-card"><MapPin size={24} /><h3>Local SEO Services Near Me</h3><p>Map pack work, published per location cost, reviews, citations and red flags compared.</p><span className="text-link">Compare local providers <ArrowRight size={15} /></span></Link>
          <Link to="/seo-services-near-me" className="glass hub-related-card"><Building2 size={24} /><h3>SEO Services Near Me</h3><p>Nearby providers compared by type, published cost and exact monthly work.</p><span className="text-link">Compare nearby providers <ArrowRight size={15} /></span></Link>
          <Link to="/cheapest-seo-services" className="glass hub-related-card"><Wallet size={24} /><h3>Cheapest SEO Services</h3><p>Lowest published plans compared by exact monthly work, contract terms and red flags.</p><span className="text-link">Compare cheapest plans <ArrowRight size={15} /></span></Link>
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
          <p>Name your bottleneck, pick the tier that fixes it, and judge renewal on delivered work and enquiries.</p>
          <a href="#budget" className="button primary">Check Your Budget <ArrowRight size={18} /></a>
          <div className="cta-orbit" aria-hidden="true" />
        </div>
        <DisclosureNote />
      </section>
      <MascotChat pageTitle="Affordable Local SEO Services" summary="Affordable local SEO services compared by budget tier, published monthly cost, exact work included, contract terms and red flags, with a budget helper." faqs={faqs} />
    </main>
  );
}
