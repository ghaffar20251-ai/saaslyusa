import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  ArrowRight, BadgeCheck, Building2, ClipboardList,
  Compass, FileText, MapPin, Scale, Search, ShieldCheck,
  Star, TriangleAlert, Wallet, Wrench,
} from "lucide-react";
import { SampleHero } from "@/components/saasly/hero";
import { ImageBand } from "@/components/saasly/home-visuals";
import {
  BarChart, ChecklistPanel, FlowSteps, GradientCards, SplitPanel, VividCarousel,
} from "@/components/saasly/page-visuals";
import { MascotChat, PageTools } from "@/components/saasly/value-stack";
import { DisclosureNote } from "@/components/saasly/site";
import { breadcrumbSchema, faqSchema, jsonLdScript, pageHead } from "@/lib/catalog";

// Primary keyword: local seo services near me. SaaSly USA does not sell
// local SEO services and has no local office to recommend. Independent
// choosing guide focused on map pack work. Every price is a named vendor
// figure with source and check date, never a quote.
const faqs = [
  { question: "How much do local SEO services cost?", answer: "Published figures checked 30 December 2026: BrightLocal managed local SEO is $499 a month per location for Essentials, which needs your own web team, and $1,299 per location fully managed. WebFX local plans start at $575 a month per location, and its guide puts local retainers at $500 to $3,000. A Houston agency, Vertical Web, publishes $1,000 a month for a small local area. Your quote depends on locations, competition and who builds the pages." },
  { question: "How much should I expect to pay for SEO?", answer: "For one location, expect $500 to $3,000 a month for managed local work, based on the WebFX local pricing guide checked 30 December 2026, with small businesses often around $1,000. Per location pricing multiplies across profiles, so model every location and the first year total before signing anything." },
  { question: "Is SEO still a thing in 2027?", answer: "Yes, and local intent is the clearest proof. Nearby buyers still search, open Maps, read reviews and ask AI assistants which business to call. Every surface needs the same foundations: a complete Google Business Profile, real reviews, accurate listings and clear service pages. A provider who only sells keywords is behind." },
  { question: "Can ChatGPT do my SEO?", answer: "ChatGPT can help draft service pages, summarise reviews and research competitors, but it cannot own your Google Business Profile, earn real reviews, fix citations, publish pages or measure calls. A local provider may use AI inside the work. Ask what is automated, who checks local facts, and what you approve before anything goes live." },
  { question: "Is doing local SEO worth it?", answer: "It is worth it when nearby customers search for what you sell, one new customer has real value, and you can wait months. Google names three local ranking factors: relevance, distance and prominence. You cannot move the searcher, but profile accuracy, reviews and local proof are work that compounds. Owners who quit in month two usually call it a waste." },
  { question: "Can I do local SEO myself?", answer: "Yes, especially for one location. Claim and complete your Google Business Profile, choose accurate categories, add services, hours, photos and service areas, ask happy customers for reviews and reply to every one, keep name, address and phone consistent, and publish one clear page per service. Hire help when competition or your own time outgrows that routine." },
  { question: "Is it worth paying an SEO company?", answer: "It can be, if the company names exact monthly work per location, reports calls, bookings and direction requests, and leaves your profile, website and data in your ownership. Pay for delivered work, not promises. Google warns there is no way to pay for a better local ranking and no one can guarantee a number one ranking." },
  { question: "How much do freelancers charge for SEO?", answer: "WebFX lists hourly consulting at $75 to $200 or more in its local pricing guide, checked 30 December 2026. A good freelance local SEO near you can cost less than an agency and know your market, but check references, recent local examples, capacity for your locations and who covers the work if they disappear." },
  { question: "Is SEO really worth it?", answer: "For a business that lives on nearby customers, usually yes, provided the work is real: profile, reviews, citations, service pages and honest reporting. It is not worth it when the plan is vague monthly activity, bought links or guaranteed rankings. Judge renewal on enquiries and delivered work, not ranking screenshots." },
  { question: "What is replacing SEO?", answer: "Nothing has replaced being findable and trustworthy where buyers look. Maps, AI answers and marketplaces changed the surface, so profile accuracy, reviews, service pages and original local proof matter more, not less. A provider selling a secret replacement for local SEO is selling a story. Ask what assets they will build that you keep." },
  { question: "Is AI replacing SEO?", answer: "AI is replacing thin local SEO: generic articles, spun city pages and bought links. It has not replaced relevance, distance and prominence, the three factors Google names for local ranking. Your profile, reviews, pages and reputation still decide whether nearby buyers find and choose you, in Maps and in AI answers." },
  { question: "Is SEO becoming obsolete?", answer: "No. Search behaviour is splitting across Google, Maps, AI assistants and marketplaces, which makes accurate local data more valuable, not less. The obsolete part is trick based SEO. Businesses with complete profiles, steady reviews and useful local pages are visible on every surface buyers use." },
  { question: "How do I do SEO on my own?", answer: "Start with Google guidance on local ranking: relevance, distance and prominence. Complete your profile, earn and answer reviews, publish service pages with prices and areas served, fix titles and internal links, keep listings consistent, and review Search Console and profile calls monthly. Three months of basics teaches you enough to judge any provider." },
  { question: "Which tool is best for SEO?", answer: "Start with free Google tools: Business Profile shows calls, direction requests and searches, Search Console shows queries and pages, and Analytics shows what visitors do next. Paid local tools help track rankings by area and audit citations. Buy one only when a monthly decision depends on its data." },
  { question: "What do local SEO services near me include?", answer: "Good local SEO near you includes Google Business Profile work, accurate categories and services, review generation and replies, citation consistency, service and area pages, technical fixes, real local links and reporting on calls and bookings. It should not include guaranteed map pack rankings, bought reviews, fake locations or a profile you do not own. Get the monthly list in writing." },
];

export const Route = createFileRoute("/local-seo-services-near-me")({
  head: () => ({
    ...pageHead(
      "Local SEO Services Near Me Compared 2027",
      "Compare local SEO services near me by map pack work, published per location cost, reviews, citations and red flags before you hire.",
      "/local-seo-services-near-me",
    ),
    scripts: [
      jsonLdScript(breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "SEO Services", path: "/category/seo-services" },
        { name: "Local SEO Services Near Me", path: "/local-seo-services-near-me" },
      ])),
      jsonLdScript(faqSchema(faqs)),
      jsonLdScript({
        "@context": "https://schema.org", "@type": "ItemList",
        name: "Local SEO services near me compared by provider type and published cost",
        itemListElement: [
          "BrightLocal Local SEO Essentials $499 a month per location",
          "WebFX local SEO plans from $575 a month per location",
          "Vertical Web local SEO from $1,000 a month for a small local area",
          "BrightLocal Fully Managed $1,299 a month per location",
        ].map((name, i) => ({ "@type": "ListItem", position: i + 1, name })),
      }),
    ],
  }),
  component: LocalSeoServicesNearMe,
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

const plans = [
  { name: "BrightLocal Essentials", price: 499, unit: "per location" },
  { name: "WebFX local plans from", price: 575, unit: "per location" },
  { name: "Vertical Web rate card", price: 1000, unit: "small area; larger area $1,500 plus $500 per extra location" },
  { name: "BrightLocal Fully Managed", price: 1299, unit: "per location" },
];

function BudgetHelper() {
  const [locations, setLocations] = useState(2);
  const rows = useMemo(() => plans.map((p) => ({
    ...p,
    monthly: p.name.startsWith("Vertical Web") ? (locations <= 1 ? 1000 : 1500 + (locations - 1) * 500) : p.unit === "per location" ? p.price * Math.max(1, locations) : p.price,
    year: (p.name.startsWith("Vertical Web") ? (locations <= 1 ? 1000 : 1500 + (locations - 1) * 500) : p.unit === "per location" ? p.price * Math.max(1, locations) : p.price) * 12,
  })), [locations]);
  return (
    <div className="glass copy-widget">
      <h3 className="copy-widget-title">Local SEO Services Near Me Location Cost Helper</h3>
      <p>Enter your number of locations. The helper multiplies each published per location or monthly figure, because local SEO is usually priced per profile and area. Figures checked 30 December 2026; confirm scope, contract and current price with each provider.</p>
      <label>
        Number of locations
        <input type="number" min={1} max={50} value={locations}
          onChange={(e) => setLocations(Math.min(50, Math.max(1, Number(e.target.value) || 1)))} />
      </label>
      <div className="hub-table-wrap">
        <table className="hub-table">
          <caption className="hub-table-caption">Monthly and first year totals at each published figure</caption>
          <thead><tr><th>Plan</th><th>Published figure</th><th>Your monthly total</th><th>First year total</th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.name}><td>{r.name}</td><td>${r.price.toLocaleString("en-US")} {r.unit}</td>
              <td>${r.monthly.toLocaleString("en-US")}</td><td>${r.year.toLocaleString("en-US")}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="tool-note">Worked check: 2 locations cost $998 a month at $499 per location and $2,598 at $1,299 per location. Vertical Web larger area for 3 locations is $1,500 plus 2 x $500, which is $2,500 a month. Setup fees and add-ons are not included.</p>
    </div>
  );
}

function LocalSeoServicesNearMe() {
  return (
    <main className="page-vivid">
      <SampleHero
        breadcrumb={<nav className="hub-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><ArrowRight size={12} aria-hidden="true" /><Link to="/category/seo-services">SEO Services</Link><ArrowRight size={12} aria-hidden="true" /><span aria-current="page">Local SEO Services Near Me</span></nav>}
        eyebrow="Service Guide · 2027"
        title="Local SEO Services Near Me"
        subcopy="Local SEO services near you compared by map pack work, published per location cost, reviews, citations and red flags, so nearby help earns its fee in calls and bookings."
        primary={{ label: "Compare Local Providers", href: "#best" }}
        secondary={{ label: "Check Location Costs", href: "#budget" }}
        trust={["Independent guide", "SaaSly USA does not sell local SEO services", "No affiliate links on this page"]}
        caption="The map pack rewards proof, not promises."
        chip={{ label: "Prices checked", detail: "Named vendors, 30 December 2026" }}
      />
      <PageTools title="Local SEO Services Near Me" summary="Local SEO services near you compared by map pack work, published per location cost, reviews, citations and red flags, with sourced costs and a location cost helper." pdfHref="/pdf/local-seo-services-near-me-guide.pdf" pdfLabel="Free PDF: Local SEO Near Me Guide" />

      <section className="container section" aria-label="The short answer">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE SHORT ANSWER</span>
          <h2>What Are <span>Local SEO Services Near Me?</span></h2>
          <p className="hub-direct-answer">
            Local SEO services near me means the map pack work itself: profile, categories, reviews, citations and service pages. Providers help nearby buyers
            find you in the Google map pack, Search and AI answers through
            your Business Profile, reviews, citations and service pages.
            Published managed plans checked 30 December 2026 start at $499
            a month per location at BrightLocal. SaaSly USA does not sell
            these services; this guide helps you choose well.
          </p>
        </div></div>
        <ImageBand
          src="/pages/local-seo-services-near-me.webp"
          alt="Local main street at dusk with small businesses, a glowing map pin and review panels above the storefronts"
          title="Near me is decided in the map pack"
          text="Google ranks local results on relevance, distance and prominence. A good provider improves the two you control and reports calls, not only rankings."
          chips={["Profile you own", "Reviews every week", "Calls in the report"]}
        />
        <nav className="hub-toc" aria-label="On this page">
          <a href="#best">Providers Compared</a><a href="#cost">Cost</a>
          <a href="#affordable">Affordable</a><a href="#professional">Professional</a>
          <a href="#small-business">Small Business</a><a href="#choose">How to Choose</a>
          <a href="#budget">Cost Helper</a><a href="#related">Related Guides</a>
          <a href="#faq">FAQ</a>
        </nav>
        <div className="hub-problem-strip glass">
          <div><MapPin size={22} /><strong>Competitors in the map pack</strong><span>Profile, categories, reviews and pages decide local visibility.</span></div>
          <div><Wallet size={22} /><strong>Quotes you cannot compare</strong><span>Compare per location cost, monthly work and exit terms.</span></div>
          <div><TriangleAlert size={22} /><strong>Guaranteed ranking promises</strong><span>Google warns no one can guarantee a number one ranking.</span></div>
          <div><Compass size={22} /><strong>Reports with no calls</strong><span>Tie every plan to calls, bookings and direction requests.</span></div>
        </div>
      </section>

      <section className="container section hv-light hv-light-cream" id="best">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">COMPARE BEFORE YOU HIRE</span>
          <h2>Best <span>Local SEO Services Near Me</span> Compared</h2>
          <p>
            Best near you depends on the job: a marketplace for quick
            estimates, a local agency for market knowledge, a managed
            service for done-for-you pages, or a freelancer for senior time
            at lower overhead. SaaSly USA has not bought these services,
            takes no affiliate fee on this page and does not recommend one
            provider for every town.
          </p>
        </div></div>
        <VividCarousel
          title="Local provider types on this page"
          caption="Published figures checked 30 December 2026. Confirm current price, scope, contract and cancellation with each provider before you pay."
          items={[
            { name: "BrightLocal Essentials", tag: "$499 per location", text: "Managed local strategy, profile, listings and reporting. Your own web team builds the pages, so budget that time honestly." },
            { name: "BrightLocal Fully Managed", tag: "$1,299 per location", text: "Pages written and built for you, website fixes, profile, listings and reporting. A 12-month commitment is asked, so read exit terms." },
            { name: "WebFX Local Plans", tag: "From $575 per location", text: "Large agency with published local guidance and per location reporting. Ask for proof in your market, not only national brand weight." },
            { name: "Local Agency Near You", tag: "From $1,000 published example", text: "Knows neighbourhoods, competitors and local link sources. Vertical Web in Houston publishes $1,000 a month for a small local area, month to month." },
            { name: "Marketplace Estimates", tag: "Free to request", text: "Marketplaces collect nearby pros and reviews fast. Reviews live on the platform, and the cheapest quote still needs vetting." },
          ]}
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">Local SEO services near me by provider type, published cost and watch outs</caption>
            <thead><tr><th>Provider type</th><th>Published figure</th><th>What it covers</th><th>Watch out for</th><th>Source and date</th></tr></thead>
            <tbody>
              <tr><td>BrightLocal Local SEO Essentials</td><td>$499 a month per location</td><td>Strategy, Google Business Profile, listings, reporting, content plan and page templates</td><td>Your web team must build pages; 12-month commitment asked</td><td><a href="https://www.brightlocal.com/local-seo-services/" rel="nofollow noopener" target="_blank">BrightLocal local SEO services</a>, checked 30 Dec 2026</td></tr>
              <tr><td>BrightLocal Fully Managed</td><td>$1,299 a month per location</td><td>Everything in Essentials plus pages written and built, website fixes and schema</td><td>Per location cost multiplies; confirm page count in writing</td><td><a href="https://help.brightlocal.com/hc/en-us/articles/22571961685138-How-much-does-BrightLocal-s-Local-SEO-Services-cost" rel="nofollow noopener" target="_blank">BrightLocal cost help page</a>, checked 30 Dec 2026</td></tr>
              <tr><td>WebFX local SEO plans</td><td>From $575 a month per location</td><td>Citation management, profile work and reporting on views, visits, calls and directions</td><td>Agency packages and commitments vary; ask for local proof</td><td>WebFX local SEO pricing guide, checked 30 Dec 2026</td></tr>
              <tr><td>Vertical Web, Houston local agency</td><td>$1,000 a month small local area; $1,500 larger area plus $500 per extra location; $2,500 citywide</td><td>Map pack, profile, citations and reviews, priced by service area size, month to month, no setup fee</td><td>One city example; your market and trade may price differently</td><td><a href="https://www.verticalweb.com/seo-pricing-plans" rel="nofollow noopener" target="_blank">Vertical Web SEO pricing plans</a>, checked 30 Dec 2026</td></tr>
            </tbody>
          </table>
        </div>
        <InlineQuestions items={[
          { question: "How much do local SEO services cost?", answer: "Managed local plans checked 30 December 2026 start at $499 a month per location at BrightLocal and $575 at WebFX. A Houston agency publishes $1,000 for a small local area." },
          { question: "Is doing local SEO worth it?", answer: "Yes if nearby customers search for what you sell. Google ranks local results on relevance, distance and prominence; profile, reviews and pages improve two of the three." },
          { question: "Can I do local SEO myself?", answer: "Yes for one location. Complete your profile, earn reviews, publish service pages with areas served, fix citations, and check profile calls monthly." },
        ]} />
      </section>

      <section className="container section" id="cost">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">SOURCED COSTS</span>
          <h2>How Much Do <span>Local SEO Services Near Me</span> Cost?</h2>
          <p>
            Local SEO is usually priced per location, because each profile,
            citation set and area page repeats the work. The chart uses
            published figures checked 30 December 2026, so you can model
            one location before quotes arrive.
          </p>
        </div></div>
        <BarChart
          title="Published local SEO figures compared"
          note="Monthly, checked 30 December 2026"
          rows={[
            { label: "BrightLocal Essentials, per location", value: 499, display: "$499" },
            { label: "WebFX local plans from, per location", value: 575, display: "$575" },
            { label: "Vertical Web small local area", value: 1000, display: "$1,000" },
            { label: "BrightLocal Fully Managed, per location", value: 1299, display: "$1,299" },
          ]}
          caption="Vendor figures checked 30 December 2026 from BrightLocal, WebFX and Vertical Web pricing pages."
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">What published sources say local SEO costs, with disagreement shown</caption>
            <thead><tr><th>Source</th><th>Figure</th><th>What it means</th></tr></thead>
            <tbody>
              <tr><td>BrightLocal managed service</td><td>Essentials $499 and Fully Managed $1,299 a month per location, no setup fees</td><td>Transparent per location pricing; Essentials still needs your web team</td></tr>
              <tr><td>WebFX local pricing guide</td><td>Retainers $500 to $3,000 a month; small businesses often about $1,000; hourly $75 to $200 or more</td><td>An agency guide, not a survey; its own plans start at $575 per location</td></tr>
              <tr><td>Vertical Web, Houston agency</td><td>$1,000 small area, $1,500 larger area plus $500 per extra location, $2,500 citywide, month to month</td><td>Area size pricing from one city; competitive trades and metros cost more</td></tr>
            </tbody>
          </table>
        </div>
        <p className="copy-body">
          Sources disagree because they measure different things: a managed
          service price list, an agency pricing guide, and one city agency
          rate card. Use them as market signals, not quotes. Your quote
          should name monthly deliverables per location, who does the work,
          contract length, setup fees, cancellation notice and what you
          keep if you leave.
        </p>
        <InlineQuestions items={[
          { question: "How much should I expect to pay for SEO?", answer: "One location: $500 to $3,000 a month for managed local work per WebFX, checked 30 December 2026. Per location pricing multiplies across profiles." },
          { question: "Is it worth paying an SEO company?", answer: "Only for named monthly work reported against calls and bookings, with your profile and data in your ownership and a short exit in writing." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="affordable">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">SMALL BUDGET, REAL WORK</span>
          <h2>Affordable Local SEO Services <span>Near Me</span></h2>
          <p>
            Affordable local help fixes the map pack bottleneck first.
            Google names three local ranking factors: relevance, distance
            and prominence. You cannot move the searcher, but you can
            complete your profile, earn reviews, fix citations and publish
            service pages that prove where you work.
          </p>
        </div></div>
        <GradientCards cols={4} items={[
          [MapPin, "Profile and categories", "Accurate primary category, services, hours, photos and service areas on Google Business Profile."],
          [Star, "Reviews every week", "Ask happy customers, reply to every review, and fix the complaints that repeat."],
          [FileText, "Service and area pages", "One clear page per service with prices, areas served and local proof buyers can verify."],
          [Search, "Citations and Search Console", "Consistent name, address and phone everywhere, reviewed monthly against calls and bookings."],
        ]} />
        <SplitPanel
          goodTitle="Local and useful signs"
          good={["Local examples you can verify yourself", "Exact monthly deliverables per location", "Work reported from accounts you own", "Short notice to cancel, in writing", "Calls, bookings and directions in the report"]}
          badTitle="Local and harmful signs"
          bad={["Guaranteed map pack or number one rankings", "Bought reviews, fake locations or spam links", "Keyword stuffed business name on your profile", "Long contract with vague monthly work", "Your profile, website or data held hostage"]}
        />
        <p className="copy-body">
          Google is plain about local ranking: there is no way to request
          or pay for a better local ranking, and no one can guarantee a
          number one ranking. Ultimately you are responsible for the
          actions of companies you hire, so a cheap review or link scheme
          near you can cost far more than it saves.
        </p>
      </section>

      <section className="container section" id="professional">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">PROFESSIONAL STANDARD</span>
          <h2>Professional Local SEO Services <span>Near Me</span></h2>
          <p>
            Professional local work is a system, not a monthly mystery:
            audit, profile and citation fixes, service pages, review
            routine, technical repairs, real local links and reporting tied
            to enquiries. Ask who does each part, what you approve, and
            what happens in month one, two and three.
          </p>
        </div></div>
        <div className="hub-two-cards copy-gap">
          <article className="glass hub-check-card">
            <h3>Storefront or Service Area Business</h3>
            <p>A storefront wins on profile accuracy, photos, hours and reviews. A service area business wins on areas served, service pages and proof in each town, without a fake address. A professional provider treats the two differently and never invents a location.</p>
          </article>
          <article className="glass hub-check-card">
            <h3>Multi Location Brands</h3>
            <p>Per location pricing multiplies fast: three locations at $499 are $1,497 a month, and at $1,299 are $3,897 a month, before add-ons. Compare first year totals and ask what changes when locations or pages grow.</p>
          </article>
        </div>
        <InlineQuestions items={[
          { question: "Can ChatGPT do my SEO?", answer: "It can assist with research and drafts. It cannot own your profile, earn reviews, fix citations or measure calls, and local facts need checking." },
          { question: "Which tool is best for SEO?", answer: "Free Google tools first: Business Profile for calls and directions, Search Console for queries, Analytics for what visitors do next." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-cream" id="small-business">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">SMALL BUSINESS ROUTE</span>
          <h2>Local SEO Services Near Me <span>for Small Business</span></h2>
          <p>
            A small business usually needs the local basics done well before
            advanced work: complete profile, steady reviews, consistent
            citations, service pages with prices and areas, and a monthly
            check on calls. A managed essentials plan or a good freelancer
            can be enough while you build proof, provided monthly work is
            exact.
          </p>
        </div></div>
        <FlowSteps
          title="A safe local SEO test"
          note="Ninety days, judged on enquiries"
          steps={[
            [ClipboardList, "Name the bottleneck", "Profile, reviews, citations, pages or publishing"],
            [Wallet, "Pick the provider type", "Agency, managed service, freelancer or marketplace"],
            [Search, "Baseline first", "Calls, bookings, profile actions and Search Console"],
            [BadgeCheck, "Check monthly work", "Pages, fixes and citations actually delivered"],
            [Compass, "Renew or stop", "Compare enquiries with cost before month four"],
          ]}
          caption="Local help earns renewal with delivered work and enquiries, not with ranking screenshots alone."
        />
        <div className="hub-two-cards copy-gap">
          <article className="glass hub-check-card">
            <h3>Worked Example: One Location Year</h3>
            <p>Example only. One location at $499 a month is $5,988 in a year. At $575 it is $6,900, at $1,000 it is $12,000, and at $1,299 fully managed it is $15,588, before setup fees and add-ons. Compare those totals with the value of one new customer.</p>
          </article>
          <article className="glass hub-check-card">
            <h3>Worked Example: Larger Area, Two Locations</h3>
            <p>On the Vertical Web rate card checked 30 December 2026, a larger local area at $1,500 plus $500 for one extra location is $2,000 a month and $24,000 a year. Area size and location count, not keywords alone, drive local pricing.</p>
          </article>
        </div>
      </section>

      <section className="container section" id="choose">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">CHOOSE WELL</span>
          <h2>How to Choose <span>Local SEO Services Near Me</span></h2>
          <p>
            Ask every local provider the same questions and compare written
            answers: exact monthly deliverables per location, local
            examples, who does the work, contract and cancellation, setup
            and add-on fees, account ownership, and how success is
            measured. Walk away from guaranteed map pack rankings and
            secret methods.
          </p>
        </div></div>
        <ChecklistPanel title="Questions to ask before you hire" items={[
          "What exact work happens each month, per location, counted in pages, fixes, citations or reviews?",
          "Can I see recent examples for a business like mine, in a market like mine?",
          "Who does the work, and who reviews it before publishing?",
          "What is the minimum term, cancellation notice and every setup or add-on fee?",
          "Do I own the domain, website, Business Profile, Analytics and Search Console?",
          "How will calls, bookings and direction requests be reported, not only rankings?",
          "What do I keep if I cancel, including pages, citations and reports?",
          "What will you not do at this price?",
        ]} />
        <GradientCards cols={3} items={[
          [ShieldCheck, "Best Local SEO Services Near Me", "Best depends on the job: quick estimates, local knowledge, managed pages or senior freelance time."],
          [Building2, "Local SEO Company Near Me", "A company adds team depth and cover. Verify local proof instead of trusting office count alone."],
          [Wrench, "Free Local SEO Services Near Me", "Free estimates and free Google tools are the honest start. Free ranking promises are not."],
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="budget">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">FREE WORKING HELPER</span>
          <h2>Local SEO Services Near Me <span>Location Cost Helper</span></h2>
          <p>Turn your location count into monthly and first year totals at each published figure, then match the total to customer value.</p>
        </div></div>
        <BudgetHelper />
      </section>

      <section className="container section" id="related" aria-label="Related guides">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">KEEP READING</span>
          <h2>Related <span>SEO Services Guides</span></h2>
          <p>Start with the hub, then compare nearby providers, cheapest plans and copywriting.</p>
        </div></div>
        <div className="tool-related-grid">
          <Link to="/category/seo-services" className="glass hub-related-card"><Scale size={24} /><h3>SEO Services Hub</h3><p>Service types compared, sourced costs, red flags and questions to ask before you hire.</p><span className="text-link">Read the hub <ArrowRight size={15} /></span></Link>
          <Link to="/seo-services-near-me" className="glass hub-related-card"><MapPin size={24} /><h3>SEO Services Near Me</h3><p>Nearby providers compared by type, published per location cost and exact monthly work.</p><span className="text-link">Compare nearby providers <ArrowRight size={15} /></span></Link>
          <Link to="/cheapest-seo-services" className="glass hub-related-card"><Wallet size={24} /><h3>Cheapest SEO Services</h3><p>Lowest published plans compared by exact monthly work, contract terms and red flags.</p><span className="text-link">Compare cheapest plans <ArrowRight size={15} /></span></Link>
          <Link to="/seo-copywriting-services" className="glass hub-related-card"><FileText size={24} /><h3>SEO Copywriting Services</h3><p>Provider models, attributed prices and the brief that prevents generic pages.</p><span className="text-link">Compare copywriting <ArrowRight size={15} /></span></Link>
        </div>
      </section>

      <section className="container section hv-light hv-light-sky" id="faq" aria-label="Frequently asked questions">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">QUESTIONS, ANSWERED</span>
          <h2>Local SEO Services Near Me <span>FAQ</span></h2>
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
          <span className="eyebrow">START LOCAL, MEASURE HONESTLY</span>
          <h2>Local SEO Services Near Me<br /><span>Provider and Cost Comparison</span></h2>
          <p>Name your map pack bottleneck, compare written monthly work per location, and judge renewal on delivered work and enquiries.</p>
          <a href="#budget" className="button primary">Check Location Costs <ArrowRight size={18} /></a>
          <div className="cta-orbit" aria-hidden="true" />
        </div>
        <DisclosureNote />
      </section>
      <MascotChat pageTitle="Local SEO Services Near Me" summary="Local SEO services near you compared by map pack work, published per location cost, reviews, citations and red flags, with sourced costs and a location cost helper." faqs={faqs} />
    </main>
  );
}
