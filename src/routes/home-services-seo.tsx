import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  ArrowRight, BadgeCheck, ClipboardList, Compass, FileText, MapPin,
  PhoneCall, Scale, Search, ShieldCheck, Star, TriangleAlert, Wallet, Wrench,
} from "lucide-react";
import { SampleHero } from "@/components/saasly/hero";
import { ImageBand } from "@/components/saasly/home-visuals";
import {
  BarChart, ChecklistPanel, FlowSteps, GradientCards, SplitPanel, VividCarousel,
} from "@/components/saasly/page-visuals";
import { MascotChat, PageTools } from "@/components/saasly/value-stack";
import { DisclosureNote } from "@/components/saasly/site";
import { breadcrumbSchema, faqSchema, jsonLdScript, pageHead } from "@/lib/catalog";

// Primary keyword: home services seo. SaaSly USA does not sell SEO.
// Independent buying guide. Prices are named vendor figures checked
// October to December 2026, never from a search summary.
const faqs = [
  { question: "What does home services SEO include?", answer: "A complete programme covers your Google Business Profile, one page per job you sell, service area pages with real proof, a review ask on every finished job, citations, local links, call tracking and a report tied to booked jobs. Profile posts alone are not a programme." },
  { question: "How much does home services SEO cost?", answer: "Published figures checked October to December 2026 run from $499 a month for one city local SEO to $3,499 for competitive multi-city work, with full service plans at $1,499 to $4,999. Most single location contractors should expect $1,000 to $3,000 a month for real monthly work." },
  { question: "How long does home services SEO take?", answer: "Profile and review fixes can move calls first. Early ranking traction commonly takes three to six months, and payback in six to twelve months is a fair planning range for a single location. Anyone promising map pack results in days is guessing or gaming." },
  { question: "Is home services SEO worth it?", answer: "Yes when one booked job carries real profit and you answer the phone fast. At $450 profit per job, a $499 local plan needs about two extra booked jobs a month and a $1,499 plan needs about four. Judge renewal on booked jobs, not impressions." },
  { question: "What is the best home services SEO company?", answer: "Best depends on your trade, towns and budget. Published price leaders checked December 2026 include Built-Right Digital local SEO from $499 a month, with trade specialists and full service agencies above that. SaaSly USA has not bought these services and takes no affiliate fee on this page." },
  { question: "How do I choose a home services SEO company?", answer: "Ask for counted monthly work, recent service and town pages, where links come from, how calls are tracked, contract length, and what you keep if you cancel. Walk away from guaranteed rankings, swapped city pages and reports full of impressions with no booked jobs." },
  { question: "Does home services SEO work for HVAC and plumbing?", answer: "Yes, these trades are the core case: emergency searches, a map pack of three, and high job values. The same playbook fits roofing, electrical, garage door, pest control and cleaning, with the primary category and service pages matched to each trade." },
  { question: "What is affordable home services SEO?", answer: "Affordable means one city done properly before many towns done thinly: profile, reviews, core service pages and citations from about $499 a month at published rates. Under that, do the free basics yourself rather than buying blog posts nobody reads." },
  { question: "Why is my home services SEO not producing calls?", answer: "Usual causes: wrong primary category, fewer and older reviews than the map pack three, one services page trying to rank for every job, swapped city doorway pages, a phone number that is hard to tap, and missed calls with no text back. Fix in that order." },
  { question: "Do I need a page for every town I serve?", answer: "Only towns you can back with real jobs, photos and reviews. Google treats swapped city name pages as doorway pages. Start with your busiest towns and highest margin jobs, prove each page, then widen." },
  { question: "Should my address show on my Google profile?", answer: "If customers do not come to your address, Google says hide it and list service areas instead, up to 20 areas within about two hours drive of your base, with one profile for the whole area. Virtual offices and extra town profiles risk suspension." },
  { question: "How many reviews do I need to rank?", answer: "Enough to stand beside the three businesses in your map pack, with recent reviews arriving every month. Count their reviews and average rating first. A steady ask after every job beats a one time review blast." },
  { question: "Is SEO better than Local Services Ads for home services?", answer: "They do different jobs. Local Services Ads buy pay per lead calls now while organic rankings build. Many contractors run ads to bridge the first months, then let profile, reviews and pages compound underneath." },
  { question: "Can I do home services SEO myself?", answer: "Yes for the basics: correct category, complete profile, services list, real job photos, review asks, one page per main job, and Search Console checks monthly. Hire help when towns, trades or competitors outgrow your time." },
  { question: "What should a home services SEO report show?", answer: "Calls, form enquiries and booked jobs by service and town, profile views and actions, review count and rating, pages and links delivered, and cost per booked job. Rankings and impressions belong underneath, not as the headline." },
];

export const Route = createFileRoute("/home-services-seo")({
  head: () => ({
    ...pageHead(
      "Home Services SEO Cost and Companies 2027",
      "Home services SEO compared by company, monthly cost, work included and booked jobs needed, for HVAC, plumbing, roofing and electrical trades.",
      "/home-services-seo",
    ),
    scripts: [
      jsonLdScript(breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "SEO Services", path: "/category/seo-services" },
        { name: "Home Services SEO", path: "/home-services-seo" },
      ])),
      jsonLdScript(faqSchema(faqs)),
      jsonLdScript({
        "@context": "https://schema.org", "@type": "ItemList",
        name: "Home services SEO by published monthly price",
        itemListElement: [
          "Built-Right Digital Local SEO $499 a month, one city",
          "Built-Right Digital full service from $1,499 a month",
          "Local Legends growth plans from $2,500 a month",
          "Built-Right Digital AEO and AI search $2,999 a month",
          "Built-Right Digital SEO Plus $3,499 a month",
          "Hook Agency SEO $3,750 a month",
          "Built-Right Digital full service up to $4,999 a month",
        ].map((name, i) => ({ "@type": "ListItem", position: i + 1, name })),
      }),
    ],
  }),
  component: HomeServicesSeo,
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
  { name: "Built-Right Local SEO, one city", price: 499 },
  { name: "Built-Right full service from", price: 1499 },
  { name: "Local Legends plans from", price: 2500 },
  { name: "Built-Right AI search plan", price: 2999 },
  { name: "Built-Right SEO Plus", price: 3499 },
  { name: "Hook Agency SEO", price: 3750 },
  { name: "Built-Right full service top", price: 4999 },
];

function BookedJobHelper() {
  const [profit, setProfit] = useState(450);
  const rows = useMemo(() => tiers.map((t) => ({
    ...t,
    year: t.price * 12,
    jobs: Math.max(1, Math.ceil(t.price / Math.max(1, profit))),
  })), [profit]);
  return (
    <div className="glass copy-widget">
      <h3 className="copy-widget-title">Home Services SEO Booked Job Helper</h3>
      <p>Enter the profit from one booked job. The helper shows each published tier, its first year total, and how many extra booked jobs a month would cover it. Prices checked October to December 2026; confirm scope and current price with each company.</p>
      <label>Profit from one booked job in dollars
        <input type="number" min={1} max={100000} value={profit}
          onChange={(e) => setProfit(Math.min(100000, Math.max(1, Number(e.target.value) || 1)))} />
      </label>
      <div className="hub-table-wrap">
        <table className="hub-table">
          <caption className="hub-table-caption">Published tiers against your booked job profit</caption>
          <thead><tr><th>Published tier</th><th>Monthly</th><th>First year</th><th>Extra booked jobs to cover it</th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.name}><td>{r.name}</td><td>${r.price.toLocaleString("en-US")}</td>
              <td>${r.year.toLocaleString("en-US")}</td><td>{r.jobs} a month</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="tool-note">Worked check: at $450 profit per booked job, a $499 local plan needs 2 extra jobs a month, a $1,499 plan needs 4, and a $3,499 plan needs 8. A $1,499 plan is $17,988 in its first year before ad spend.</p>
    </div>
  );
}

function HomeServicesSeo() {
  return (
    <main className="page-vivid">
      <SampleHero
        breadcrumb={<nav className="hub-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><ArrowRight size={12} aria-hidden="true" /><Link to="/category/seo-services">SEO Services</Link><ArrowRight size={12} aria-hidden="true" /><span aria-current="page">Home Services SEO</span></nav>}
        eyebrow="Service Guide · 2027"
        title="Home Services SEO"
        subcopy="The map pack decides who gets the call when a pipe bursts or an AC dies. Companies, monthly cost and booked job maths compared for HVAC, plumbing, roofing and electrical trades."
        primary={{ label: "Compare Companies", href: "#company" }}
        secondary={{ label: "Check Booked Jobs", href: "#budget" }}
        trust={["Independent guide", "SaaSly USA does not sell SEO", "No affiliate links on this page"]}
        caption="Profile, reviews, service pages, booked jobs."
        chip={{ label: "Prices checked", detail: "Named vendors, Oct to Dec 2026" }}
      />
      <PageTools title="Home Services SEO" summary="Home services SEO compared by company, monthly cost, work included and booked jobs needed, for HVAC, plumbing, roofing and electrical trades." pdfHref="/pdf/home-services-seo-guide.pdf" pdfLabel="Free PDF: Home Services SEO Guide" />

      <section className="container section" aria-label="The short answer">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE SHORT ANSWER</span>
          <h2>What Is <span>Home Services SEO?</span></h2>
          <p className="hub-direct-answer">
            Home services SEO is the work of ranking your Google Business
            Profile and service pages where homeowners search when
            something breaks. It is mostly a map pack and conversion
            game: profile, reviews, one page per job, town pages with
            real proof, and fast answers. SaaSly USA does not sell SEO.
          </p>
        </div></div>
        <ImageBand
          src="/pages/home-services-seo.webp"
          alt="Home services van and technician arriving at a glowing house at twilight with map pins above rooftops"
          title="Win the three map spots"
          text="Emergency searches pick from the top profiles, service pages and review leaders first. Everything on this page serves that moment."
          chips={["Map pack first", "Reviews every job", "Booked jobs, not impressions"]}
        />
        <nav className="hub-toc" aria-label="On this page">
          <a href="#company">Companies</a><a href="#cost">Cost</a>
          <a href="#included">What Is Included</a><a href="#trades">By Trade</a>
          <a href="#choose">How to Choose</a><a href="#budget">Booked Job Helper</a>
          <a href="#related">Related Guides</a><a href="#faq">FAQ</a>
        </nav>
        <div className="hub-problem-strip glass">
          <div><PhoneCall size={22} /><strong>Paying monthly, phone quiet</strong><span>Impressions are not booked jobs.</span></div>
          <div><Star size={22} /><strong>Review gap in the map pack</strong><span>Count the top three before you buy.</span></div>
          <div><FileText size={22} /><strong>Swapped city pages</strong><span>Doorway pages risk the whole site.</span></div>
          <div><TriangleAlert size={22} /><strong>Missed calls, no text back</strong><span>Speed to lead is part of SEO.</span></div>
        </div>
      </section>

      <section className="container section hv-light hv-light-cream" id="company">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">COMPARE BEFORE YOU HIRE</span>
          <h2>Home Services SEO <span>Company</span> Options Compared</h2>
          <p>
            Trade only agencies publish the clearest prices. Guides from
            Podium, CallRail and USA Partner Network explain the playbook
            without printing a price. SaaSly USA has not bought these
            services and takes no affiliate fee here.
          </p>
        </div></div>
        <VividCarousel
          title="Home services SEO options on this page"
          caption="Published figures checked October to December 2026. Confirm current price, scope, contract and cancellation with each company before you pay."
          items={[
            { name: "Built-Right Local SEO", tag: "$499 a month", text: "One city map pack work: core local keywords, citations, on-page audit, profile setup and management. Month to month." },
            { name: "Built-Right Full Service", tag: "$1,499 to $4,999 a month", text: "SEO plus ads management for home service companies. Ad spend is paid separately to Google or Meta." },
            { name: "Local Legends", tag: "Plans from $2,500 a month", text: "Growth plans with SEO, ads, Local Services Ads management, call tracking and a monthly scorecard. Texas based." },
            { name: "Built-Right AI Search", tag: "$2,999 a month", text: "Answer engine work for pages that already rank, aimed at being named in AI answers. A step up, not a starting point." },
            { name: "Built-Right SEO Plus", tag: "$3,499 a month", text: "Competitive or multi-city markets: regional targeting, backlinks and competitor focused content on top of local work." },
            { name: "Hook Agency SEO", tag: "$3,750 a month", text: "Trade agency SEO at the top of published HVAC ranges, with most clients investing more across ads and website." },
            { name: "Podium Guide", tag: "No price printed", text: "The top ranking practical guide for this search. Useful playbook, but you must ask for a quote to compare cost." },
            { name: "Do It Yourself Basics", tag: "Free tools, your time", text: "Profile, reviews, service pages and Search Console. Right first step under about $500 a month of budget." },
          ]}
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">Home services SEO companies by published price, scope and watch outs</caption>
            <thead><tr><th>Company or route</th><th>Monthly figure</th><th>Counted scope</th><th>Watch out</th><th>Source and date</th></tr></thead>
            <tbody>
              <tr><td>Built-Right Digital Local SEO</td><td>$499, month to month</td><td>One city map pack, citations, audit, profile management</td><td>One city only; content and links sit in higher plans</td><td>Vendor pricing read 16 Dec 2026</td></tr>
              <tr><td>Built-Right Digital full service</td><td>$1,499 to $4,999</td><td>SEO plus Google and Meta ads management</td><td>Ad spend extra; above $5M revenue goes custom</td><td>Vendor pricing read 18 Nov 2026</td></tr>
              <tr><td>Local Legends Marketing</td><td>From $2,500</td><td>SEO, ads, Local Services Ads, call tracking, scorecard</td><td>Bundled plan, not SEO alone</td><td>Vendor pricing Nov 2026</td></tr>
              <tr><td>Built-Right Digital AI search</td><td>$2,999</td><td>Answer engine visibility for ranking pages</td><td>Weak value before profile and pages rank</td><td>Vendor pricing read 16 Dec 2026</td></tr>
              <tr><td>Built-Right Digital SEO Plus</td><td>$3,499</td><td>Multi-city targeting, backlinks, competitor content</td><td>Needs job profit that covers 8 extra jobs at $450</td><td>Vendor pricing read 16 Dec 2026</td></tr>
              <tr><td>Hook Agency SEO</td><td>$3,750</td><td>Trade agency SEO programme</td><td>Most clients invest $5,000 to $8,000 across channels</td><td>Agency pricing check 4 Dec 2026</td></tr>
              <tr><td>Podium, CallRail, USA Partner guides</td><td>Not printed</td><td>Playbooks for profile, reviews and service pages</td><td>No price to test until a sales call</td><td>Guides read 30 Dec 2026</td></tr>
            </tbody>
          </table>
        </div>
        <InlineQuestions items={[
          { question: "How much does home services SEO cost?", answer: "Published plans run $499 one city local to $3,499 multi-city, full service $1,499 to $4,999, checked October to December 2026." },
          { question: "Is home services SEO worth it?", answer: "At $450 profit per job, $499 needs about two extra booked jobs a month and $1,499 needs about four." },
          { question: "How long does home services SEO take?", answer: "Early traction in three to six months is a fair range, payback in six to twelve. Days means gaming." },
        ]} />
      </section>

      <section className="container section" id="cost">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">SOURCED COSTS</span>
          <h2>How Much Does <span>Home Services SEO</span> Cost?</h2>
          <p>
            One city local work starts at published $499. Full programmes
            with content, links and ads management run into thousands.
            The chart uses vendor figures checked October to December
            2026, with survey disagreement shown below.
          </p>
        </div></div>
        <BarChart
          title="Published home services SEO tiers"
          note="Monthly, checked Oct to Dec 2026"
          rows={[
            { label: "Built-Right Local SEO", value: 499, display: "$499" },
            { label: "Built-Right full service from", value: 1499, display: "$1,499" },
            { label: "Local Legends from", value: 2500, display: "$2,500" },
            { label: "Built-Right AI search", value: 2999, display: "$2,999" },
            { label: "Built-Right SEO Plus", value: 3499, display: "$3,499" },
            { label: "Hook Agency SEO", value: 3750, display: "$3,750" },
            { label: "Built-Right full service top", value: 4999, display: "$4,999" },
          ]}
          caption="Vendor figures checked October to December 2026. First year totals are 12 times the monthly figure before ad spend and setup fees."
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">What published sources say, with disagreement shown</caption>
            <thead><tr><th>Source</th><th>Figure</th><th>What it means</th></tr></thead>
            <tbody>
              <tr><td>Built-Right Digital pricing, 16 Dec 2026</td><td>Local SEO $499, SEO Plus $3,499, full service $1,499 to $4,999</td><td>One vendor rate card, month to month, ad spend extra</td></tr>
              <tr><td>HVAC agency pricing check, 4 Dec 2026</td><td>HVAC SEO $499 to $3,750, median about $2,500</td><td>Published rate cards only; quote only agencies excluded</td></tr>
              <tr><td>Contractor cost guide, Dec 2026</td><td>$1,500 to $3,000 competitive metro, $1,000 to $1,500 smaller market</td><td>Single location programme with content and links</td></tr>
              <tr><td>Ahrefs survey reported 2026</td><td>Local average $1,557; agencies average $3,209, freelancers $1,348</td><td>Survey averages across industries, not a quote</td></tr>
              <tr><td>TradeOps HVAC guide, 13 Oct 2026</td><td>Agencies $1,000 to $5,000; lists Built-Right $1,000 to $5,000</td><td>Full service range; the $499 local plan sits below it</td></tr>
            </tbody>
          </table>
        </div>
        <p className="copy-body">
          Sources disagree because scope differs. A $499 one city map
          pack plan, a $2,500 bundled growth plan and a $3,750 agency
          programme are not the same product. Compare exact monthly
          deliverables, towns covered, contract length and what you keep
          if you leave, then compare price.
        </p>
        <InlineQuestions items={[
          { question: "What is affordable home services SEO?", answer: "One city done properly from about $499 published. Under that, free basics done by you beat thin blog retainers." },
          { question: "Why is my home services SEO not producing calls?", answer: "Wrong category, review gap, one page for every job, doorway town pages, hard to tap phone, missed calls." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="included">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE PLAYBOOK</span>
          <h2>What Does <span>Home Services SEO</span> Include?</h2>
          <p>
            Google ranks local results on relevance, distance and
            prominence. You control relevance and prominence: correct
            primary category, complete services, real job photos, steady
            reviews, and pages that match each job and town you serve.
          </p>
        </div></div>
        <GradientCards cols={4} items={[
          [MapPin, "Google Business Profile", "Primary category for your money job, services filled in, hours, photos, posts and questions answered."],
          [Wrench, "Job Specific Service Pages", "Water heater replacement, panel upgrades, roof leak repair: problems, on-site process, cost drivers, proof."],
          [Star, "Review Velocity", "Text the review link right after finished work, reply to every review, close the gap with the map pack three."],
          [PhoneCall, "Speed to Lead", "Click to call on mobile, short forms, missed call text back. Ranking without answering wastes the click."],
        ]} />
        <SplitPanel
          goodTitle="Home services SEO that books jobs"
          good={["One profile, correct category, hidden home address", "Service pages with real jobs, photos and reviews", "Town pages only where you actually work", "Call tracking tied to booked jobs and revenue", "Month to month or short notice to cancel"]}
          badTitle="Home services SEO that burns budget"
          bad={["Guaranteed map pack or number one rankings", "Hundreds of swapped city doorway pages", "Blog posts as the main traffic strategy", "Spam citation and directory link packages", "Reports of impressions with no calls counted"]}
        />
        <p className="copy-body">
          Service area rules matter. Google says a business customers do
          not visit should hide its address and list up to 20 service
          areas within about two hours drive of its base, with one
          profile for the whole area. Extra town profiles and virtual
          offices risk suspension of the profile that feeds your calls.
        </p>
      </section>

      <section className="container section" id="trades">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">BY TRADE</span>
          <h2>Home Improvement SEO Services <span>by Trade</span></h2>
          <p>
            Emergency trades win on map pack and speed. Planned work
            wins on service pages, proof and reviews. Match the plan to
            how your customers actually search.
          </p>
        </div></div>
        <div className="hub-two-cards copy-gap">
          <article className="glass hub-check-card">
            <h3>Emergency: HVAC, Plumbing, Electrical</h3>
            <p>Searches happen with water on the floor or no heat. Profile category, open hours, review count and tap to call decide. Bridge with Local Services Ads while organic builds.</p>
          </article>
          <article className="glass hub-check-card">
            <h3>Planned: Roofing, Remodeling, Garage Doors</h3>
            <p>Homeowners compare pages, photos, warranties and reviews over days. Job specific pages with cost drivers and real project proof carry the sale.</p>
          </article>
        </div>
        <FlowSteps
          title="A safe ninety day test"
          note="Judged on booked jobs"
          steps={[
            [ClipboardList, "Baseline first", "Calls, booked jobs, profile actions, reviews"],
            [MapPin, "Fix the profile", "Category, services, areas, photos, hours"],
            [FileText, "Build core pages", "Highest margin jobs, busiest towns, real proof"],
            [Star, "Ask every job", "Review link by text before the van leaves"],
            [BadgeCheck, "Renew or stop", "Cost per booked job before month four"],
          ]}
          caption="Home services SEO earns renewal with delivered pages, reviews and booked jobs, not ranking screenshots alone."
        />
        <InlineQuestions items={[
          { question: "Do I need a page for every town I serve?", answer: "Only towns backed by real jobs, photos and reviews. Swapped city pages are doorway pages in Google policy." },
          { question: "Should my address show on my Google profile?", answer: "Hide it if customers do not visit you. List up to 20 service areas, one profile, no virtual offices." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-cream" id="choose">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">CHOOSE WELL</span>
          <h2>How to Choose <span>Home Services SEO</span></h2>
          <p>
            Ask every company the same questions and compare written
            answers. Walk away from guaranteed rankings, doorway page
            plans and any report that cannot count booked jobs.
          </p>
        </div></div>
        <ChecklistPanel title="Questions to ask before you hire" items={[
          "What exact work happens each month, counted in pages, reviews, links or fixes?",
          "Which towns and jobs come first, and what proof goes on each page?",
          "Can I see recent service and town pages for a trade like mine?",
          "Where do links come from, and can I inspect the last ten?",
          "How are calls, enquiries and booked jobs tracked and reported?",
          "What is the minimum term, cancellation notice and every setup fee?",
          "Do I own the domain, website, profile, Analytics and Search Console?",
          "What will you not do at this price?",
        ]} />
        <GradientCards cols={3} items={[
          [ShieldCheck, "Best Home Services SEO", "Best is the plan that closes your map pack gap with counted work and a short exit."],
          [Search, "Home Services SEO Reviews", "Read reviews for booked job proof and ownership, not star counts alone."],
          [Compass, "SEO for Home Services", "The same playbook from the contractor side: profile, pages, reviews, speed."],
        ]} />
      </section>

      <section className="container section" id="budget">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">FREE WORKING HELPER</span>
          <h2>Home Services SEO <span>Booked Job Helper</span></h2>
          <p>Match your job profit to each published tier before you talk to a company.</p>
        </div></div>
        <BookedJobHelper />
      </section>

      <section className="container section" id="related" aria-label="Related guides">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">KEEP READING</span>
          <h2>Related <span>SEO Services Guides</span></h2>
          <p>Start with the hub, then the local and trade guides.</p>
        </div></div>
        <div className="tool-related-grid">
          <Link to="/category/seo-services" className="glass hub-related-card"><Scale size={24} /><h3>SEO Services Hub</h3><p>Service types compared, sourced costs, red flags and questions to ask before you hire.</p><span className="text-link">Read the hub <ArrowRight size={15} /></span></Link>
          <Link to="/local-seo-for-home-services" className="glass hub-related-card"><Wrench size={24} /><h3>Local SEO for Home Services</h3><p>Map pack work for trades compared by cost per booked job and service area rules.</p><span className="text-link">Read the local guide <ArrowRight size={15} /></span></Link>
          <Link to="/plumber-seo-services" className="glass hub-related-card"><PhoneCall size={24} /><h3>Plumber SEO Services</h3><p>Plumbing SEO compared by published cost, emergency intent and booked job maths.</p><span className="text-link">Compare plumber plans <ArrowRight size={15} /></span></Link>
          <Link to="/affordable-local-seo-services" className="glass hub-related-card"><Wallet size={24} /><h3>Affordable Local SEO Services</h3><p>Local budget tiers compared by published cost, exact work included and contract terms.</p><span className="text-link">Compare local tiers <ArrowRight size={15} /></span></Link>
        </div>
      </section>

      <section className="container section hv-light hv-light-sky" id="faq" aria-label="Frequently asked questions">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">QUESTIONS, ANSWERED</span>
          <h2>Home Services SEO <span>FAQ</span></h2>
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
          <span className="eyebrow">WIN THE MAP PACK, COUNT BOOKED JOBS</span>
          <h2>Home Services SEO<br /><span>Company, Cost and Booked Job Comparison</span></h2>
          <p>Fix the profile, close the review gap, build job pages with real proof, and judge renewal on booked jobs.</p>
          <a href="#budget" className="button primary">Check Booked Jobs <ArrowRight size={18} /></a>
          <div className="cta-orbit" aria-hidden="true" />
        </div>
        <DisclosureNote />
      </section>
      <MascotChat pageTitle="Home Services SEO" summary="Home services SEO compared by company, monthly cost, work included and booked jobs needed, for HVAC, plumbing, roofing and electrical trades." faqs={faqs} />
    </main>
  );
}
