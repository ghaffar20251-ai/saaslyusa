import { createFileRoute, Link } from "@tanstack/react-router";
import { numericFieldProps, parseNumericField } from "@/lib/numeric-field";
import { NumericFieldNote } from "@/components/saasly/numeric-note";
import { useMemo, useState } from "react";
import {
  ArrowRight, BadgeCheck, Building2, ClipboardList,
  Compass, FileText, MapPin, Scale, Search, ShieldCheck,
  Sparkles, Star, TriangleAlert, Wallet, Wrench,
} from "lucide-react";
import { SampleHero } from "@/components/saasly/hero";
import { ImageBand } from "@/components/saasly/home-visuals";
import {
  BarChart, ChecklistPanel, FlowSteps, GradientCards, SplitPanel, VividCarousel,
} from "@/components/saasly/page-visuals";
import { MascotChat, PageTools } from "@/components/saasly/value-stack";
import { DisclosureNote } from "@/components/saasly/site";
import { breadcrumbSchema, faqSchema, jsonLdScript, pageHead } from "@/lib/catalog";

// Primary keyword: seo services near me. SaaSly USA does not sell SEO
// services and has no local office to recommend. Independent choosing
// guide. Every price is a named vendor or survey figure with source and
// check date, never a quote.
const faqs = [
  { question: "How much does SEO usually cost?", answer: "Published local figures checked December 30, 2026: BrightLocal managed local SEO is $499 a month per location for Essentials, which needs your own web team, and $1,299 per location fully managed. WebFX puts local retainers at $500 to $3,000 a month, with small businesses often around $1,000, and its own plans start at $575 a month per location. Your quote depends on locations, competition and who builds the pages." },
  { question: "Is SEO dead or evolving in 2027?", answer: "Evolving. Nearby buyers still search, call and ask AI assistants, and every surface needs the same foundations: a complete Google Business Profile, real reviews, clear service pages, accurate listings and proof. A nearby provider who only sells keywords and links is behind. Judge them on profile, pages, reviews and calls, not on promises about beating the algorithm." },
  { question: "How much should I expect to pay for SEO?", answer: "For one location, expect a few hundred dollars a month for narrow help and $500 to $3,000 for managed local work, based on the WebFX local pricing guide checked December 30, 2026. In the Ahrefs survey of 439 providers, the most common monthly fee was $501 to $1,000 and the average was $2,917. Per location pricing multiplies, so model every location before signing." },
  { question: "Can ChatGPT do my SEO?", answer: "ChatGPT can help research, draft service pages and summarize reviews, but it cannot own your Google Business Profile, earn real reviews, fix listings, publish pages or measure calls. A nearby provider may use AI inside the work. Ask what is automated, who checks facts and local details, and what you approve before anything goes live." },
  { question: "Is it worth paying for SEO services?", answer: "It can be, if nearby customers search for what you sell, one new customer has real value, and you can wait months. Owners who quit in month two or buy vague packages usually call it a waste. Pay only for named monthly work, reported against calls, bookings and direction requests, with a short exit if the work does not appear." },
  { question: "Can I do SEO on my own?", answer: "Yes, especially for one location. Claim and complete your Google Business Profile, choose accurate categories, add services, hours and photos, ask happy customers for reviews, publish one clear page per service with areas served, and check Search Console monthly. Hire help when competition, technical problems or your own time outgrow that routine." },
  { question: "What is replacing SEO?", answer: "Nothing has replaced being findable and trustworthy where buyers look. AI answers, maps and marketplaces changed the surface, so profile accuracy, reviews, service pages and original local proof matter more, not less. A provider selling a secret replacement for SEO is selling a story. Ask what assets they will build that you keep." },
  { question: "Is AI replacing SEO?", answer: "AI is replacing thin SEO: generic articles, spun pages and bought links. It has not replaced local relevance, distance and prominence, the three factors Google names for local ranking. Your profile, reviews, pages and reputation still decide whether nearby buyers find and choose you, in search results and in AI answers." },
  { question: "Is SEO in high demand?", answer: "Local demand is steady because nearby search turns into calls, visits and bookings. That demand also attracts weak sellers, cold outreach and guaranteed ranking pitches. High demand is a reason to vet carefully, compare written monthly work, and keep ownership of your profile, website and data from day one." },
  { question: "Is SEO hard to do?", answer: "The local basics are learnable: profile, categories, reviews, listings, service pages and Search Console. The hard parts are judgment against established competitors, technical fixes, earning real local links and knowing which pages deserve effort. Learn enough basics to judge a provider, even if you hire the work out." },
  { question: "How much do freelancers charge for SEO?", answer: "In the Ahrefs survey of 439 providers, freelancers averaged $1,348 a month, and WebFX lists hourly consulting at $75 to $200 or more, checked December 30, 2026. A good freelance SEO near you can cost less than an agency and know your market, but check references, recent local examples and who covers the work if they disappear." },
  { question: "Why is SEO so expensive?", answer: "Because real local work is skilled human time: profile and listing fixes, service pages, review systems, technical repairs, local outreach and reporting. Per location pricing reflects repeated work for each profile and area. A very cheap everything promise usually means automation, thin content or bought links, which can cost more later." },
  { question: "Which AI tool is best for SEO?", answer: "Start with free Google tools: Business Profile, Search Console and Analytics show how nearby buyers find you and what they do next. AI assistants help with drafts and research, but no tool replaces reviews, accurate listings and useful service pages. Buy a paid tool only when a monthly decision depends on its data." },
  { question: "How do I learn SEO as a beginner?", answer: "Start with Google guidance on local ranking: relevance, distance and prominence. Complete your profile, earn and answer reviews, publish service pages with prices and areas, fix titles and internal links, and review Search Console monthly. Three months of basics teaches you enough to judge any nearby provider." },
  { question: "What do SEO services near me include?", answer: "Good nearby SEO includes Google Business Profile work, accurate categories and services, review generation and replies, listing consistency, service and area pages, technical fixes, real local links and reporting on calls and bookings. It should not include guaranteed rankings, bought reviews, spam links or a profile you do not own. Get the monthly list in writing." },
];

export const Route = createFileRoute("/seo-services-near-me")({
  head: () => ({
    ...pageHead(
      "SEO Services Near Me: Costs and Picks 2027",
      "Compare SEO services near me by provider type, published per location cost, exact monthly work and red flags before you hire a local agency.",
      "/seo-services-near-me",
    ),
    scripts: [
      jsonLdScript(breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "SEO Services", path: "/category/seo-services" },
        { name: "SEO Services Near Me", path: "/seo-services-near-me" },
      ])),
      jsonLdScript(faqSchema(faqs)),
      jsonLdScript({
        "@context": "https://schema.org", "@type": "ItemList",
        name: "SEO services near me compared by provider type and published cost",
        itemListElement: [
          "BrightLocal Local SEO Essentials $499 a month per location",
          "WebFX local SEO plans from $575 a month",
          "BrightLocal Fully Managed $1,299 a month per location",
          "Freelance SEO average $1,348 a month in the Ahrefs survey",
        ].map((name, i) => ({ "@type": "ListItem", position: i + 1, name })),
      }),
    ],
  }),
  component: SeoServicesNearMe,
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
  { name: "BrightLocal Fully Managed", price: 1299, unit: "per location" },
  { name: "Freelancer average, Ahrefs survey", price: 1348, unit: "per month" },
];

function BudgetHelper() {
  const [locationsText, setLocationsText] = useState("2"); const locations = parseNumericField(locationsText, 1, 50, { integer: true });
  const rows = useMemo(() => plans.map((p) => ({
    ...p,
    monthly: p.unit === "per location" ? p.price * Math.max(1, locations) : p.price,
    year: (p.unit === "per location" ? p.price * Math.max(1, locations) : p.price) * 12,
  })), [locations]);
  return (
    <div className="glass copy-widget">
      <h3 className="copy-widget-title">SEO Services Near Me Location Cost Helper</h3>
      <p>Enter your number of locations. The helper multiplies only figures published per location; monthly averages stay flat, because nearby SEO is usually priced per profile and area. Figures checked December 30, 2026; confirm scope, contract and current price with each provider.</p>
      <label>
        Number of locations
        <input {...numericFieldProps(locationsText, setLocationsText, { integer: true })} /><NumericFieldNote text={locationsText} min={1} max={50} integer />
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
      <p className="tool-note">Worked check: 2 locations cost $998 a month and $11,976 a year at $499 per location, and $2,598 a month and $31,176 a year at $1,299 per location. Setup fees and add-ons are not included.</p>
    </div>
  );
}

function SeoServicesNearMe() {
  return (
    <main className="page-vivid">
      <SampleHero
        breadcrumb={<nav className="hub-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><ArrowRight size={12} aria-hidden="true" /><Link to="/category/seo-services">SEO Services</Link><ArrowRight size={12} aria-hidden="true" /><span aria-current="page">SEO Services Near Me</span></nav>}
        eyebrow="Service Guide · 2027"
        title="SEO Services Near Me"
        subcopy="SEO services near you compared by provider type, published per location cost, exact monthly work and red flags, so nearby help earns its fee in calls and bookings."
        primary={{ label: "Compare Nearby Providers", href: "#best" }}
        secondary={{ label: "Check Location Costs", href: "#budget" }}
        trust={["Independent guide", "SaaSly USA does not sell SEO services", "No affiliate links on this page"]}
        caption="Near you matters less than proof, ownership and monthly work."
        chip={{ label: "Prices checked", detail: "Named vendors, December 30, 2026" }}
      />
      <PageTools title="SEO Services Near Me" summary="SEO services near you compared by provider type, published per location cost, exact monthly work and red flags, with sourced survey costs and a location cost helper." pdfHref="/pdf/seo-services-near-me-guide.pdf" pdfLabel="Free PDF: Near Me SEO Guide" />

      <section className="container section" aria-label="The short answer">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE SHORT ANSWER</span>
          <h2>What Are <span>SEO Services Near Me?</span></h2>
          <p className="hub-direct-answer">
            SEO services near me means choosing who to hire nearby: a
            local agency, a freelancer, a marketplace seller or a national
            firm with local plans. Published managed local plans checked
            December 30, 2026 start at $499 a month per location at
            BrightLocal, with WebFX local plans from $575. SaaSly USA does
            not sell these services.
          </p>
        </div></div>
        <ImageBand
          src="/pages/seo-services-near-me.webp"
          alt="Small business owner on a local main street comparing nearby SEO providers, reviews and monthly work"
          title="Nearby is a starting point, not proof"
          text="A local address helps only when the provider shows local examples, names monthly work, and leaves your profile and data in your ownership."
          chips={["Local examples", "Accounts you own", "Calls in the report"]}
        />
        <nav className="hub-toc" aria-label="On this page">
          <a href="#best">Providers Compared</a><a href="#cost">Cost</a>
          <a href="#affordable">Affordable</a><a href="#professional">Professional</a>
          <a href="#freelance">Freelance</a><a href="#choose">How to Choose</a>
          <a href="#budget">Cost Helper</a><a href="#related">Related Guides</a>
          <a href="#faq">FAQ</a>
        </nav>
        <div className="hub-problem-strip glass">
          <div><MapPin size={22} /><strong>Map pack competitors ahead</strong><span>Profile, categories, reviews and pages decide local visibility.</span></div>
          <div><Wallet size={22} /><strong>Quotes you cannot compare</strong><span>Compare per location cost, monthly work and exit terms.</span></div>
          <div><TriangleAlert size={22} /><strong>Guaranteed ranking promises</strong><span>Google warns no one can guarantee a number one ranking.</span></div>
          <div><Compass size={22} /><strong>Reports with no calls</strong><span>Tie every plan to calls, bookings and direction requests.</span></div>
        </div>
      </section>

      <section className="container section hv-light hv-light-cream" id="best">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">COMPARE BEFORE YOU HIRE</span>
          <h2>Best <span>SEO Services Near Me</span> Compared</h2>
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
          title="Nearby provider types on this page"
          caption="Published figures checked December 30, 2026. Confirm current price, scope, contract and cancellation with each provider before you pay."
          items={[
            { name: "BrightLocal Essentials", tag: "$499 per location", text: "Managed local strategy, profile, listings and reporting. Your own web team builds the pages, so budget that time honestly." },
            { name: "BrightLocal Fully Managed", tag: "$1,299 per location", text: "Pages written and built for you, website fixes, profile, listings and reporting. A 12-month commitment is asked, so read exit terms." },
            { name: "WebFX Local Plans", tag: "From $575 a month per location", text: "Large agency with many locations and published local guidance. Ask for proof in your market, not only national brand weight." },
            { name: "Local Agency Near You", tag: "Quote based", text: "Knows neighborhoods, competitors and local link sources, and you can meet in person. Smaller teams may lack technical depth." },
            { name: "Marketplace Estimates", tag: "Free to request", text: "Marketplaces collect nearby pros and reviews fast. Reviews live on the platform, and the cheapest quote still needs vetting." },
          ]}
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">SEO services near me by provider type, published cost and watch outs</caption>
            <thead><tr><th>Provider type</th><th>Published figure</th><th>What it covers</th><th>Watch out for</th><th>Source and date</th></tr></thead>
            <tbody>
              <tr><td>BrightLocal Local SEO Essentials</td><td>$499 a month per location</td><td>Strategy, Google Business Profile, listings, reporting, content plan and page templates</td><td>Your web team must build pages; 12-month commitment asked</td><td><a href="https://www.brightlocal.com/local-seo-services/" rel="nofollow noopener" target="_blank">BrightLocal local SEO services</a>, checked Dec 30, 2026</td></tr>
              <tr><td>BrightLocal Fully Managed</td><td>$1,299 a month per location</td><td>Everything in Essentials plus pages written and built, website fixes and schema</td><td>Per location cost multiplies; confirm page count in writing</td><td><a href="https://help.brightlocal.com/hc/en-us/articles/22571961685138-How-much-does-BrightLocal-s-Local-SEO-Services-cost" rel="nofollow noopener" target="_blank">BrightLocal cost help page</a>, checked Dec 30, 2026</td></tr>
              <tr><td>WebFX local SEO plans</td><td>From $575 a month</td><td>Citation management, profile work and reporting on views, visits, calls and directions</td><td>Agency packages and commitments vary; ask for local proof</td><td>WebFX local SEO pricing guide, checked Dec 30, 2026</td></tr>
              <tr><td>Freelance SEO near you</td><td>Average $1,348 a month in survey</td><td>Senior time, local knowledge, flexible scope, lower overhead than an agency</td><td>Capacity and cover if they disappear; check references</td><td>Ahrefs survey of 439 providers, published Dec 17, 2023</td></tr>
            </tbody>
          </table>
        </div>
        <InlineQuestions items={[
          { question: "How much does SEO usually cost?", answer: "Managed local plans checked December 30, 2026 start at $499 a month per location at BrightLocal and $575 at WebFX. WebFX puts local retainers at $500 to $3,000 a month." },
          { question: "Is it worth paying for SEO services?", answer: "Yes if nearby customers search for what you sell and one customer has real value. Pay for named monthly work reported against calls and bookings, with a short exit." },
          { question: "Can I do SEO on my own?", answer: "Yes for one location. Complete your profile, earn reviews, publish service pages with areas served, fix listings, and check Search Console monthly." },
        ]} />
      </section>

      <section className="container section" id="cost">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">SOURCED COSTS</span>
          <h2>How Much Do <span>SEO Services Near Me</span> Cost?</h2>
          <p>
            Nearby SEO is usually priced per location, because each profile,
            listing set and area page repeats the work. The chart uses
            published figures checked December 30, 2026, plus the freelancer
            survey average, so you can model one location before quotes
            arrive.
          </p>
        </div></div>
        <BarChart
          title="Published local SEO figures compared"
          note="Monthly, checked December 30, 2026"
          rows={[
            { label: "BrightLocal Essentials, per location", value: 499, display: "$499" },
            { label: "WebFX local plans from", value: 575, display: "$575" },
            { label: "BrightLocal Fully Managed, per location", value: 1299, display: "$1,299" },
            { label: "Freelancer average, Ahrefs survey", value: 1348, display: "$1,348" },
          ]}
          caption="Vendor figures checked December 30, 2026. Ahrefs average from its survey of 439 SEO providers, published December 17, 2023, updated August 2024."
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">What published sources say local SEO costs, with disagreement shown</caption>
            <thead><tr><th>Source</th><th>Figure</th><th>What it means</th></tr></thead>
            <tbody>
              <tr><td>BrightLocal managed service</td><td>Essentials $499 and Fully Managed $1,299 a month per location, no setup fees</td><td>Transparent per location pricing; Essentials still needs your web team</td></tr>
              <tr><td>WebFX local pricing guide</td><td>Retainers $500 to $3,000 a month; small businesses often about $1,000; hourly $75 to $200 or more; projects $500 to $5,000</td><td>An agency guide, not a survey; its own plans start at $575</td></tr>
              <tr><td>Ahrefs survey, 439 providers, global</td><td>Most common $501 to $1,000 a month; average $2,917; freelancers $1,348</td><td>Wider market signal; local quotes below $500 buy narrow scope</td></tr>
            </tbody>
          </table>
        </div>
        <p className="copy-body">
          Published sources differ because they measure different things: one
          managed service price list, an agency pricing guide, and a global
          provider survey. Use them as market signals, not quotes. Your
          quote should name monthly deliverables per location, who does the
          work, contract length, setup fees, cancellation notice and what
          you keep if you leave.
        </p>
        <InlineQuestions items={[
          { question: "How much should I expect to pay for SEO?", answer: "One location: $500 to $3,000 a month for managed local work per WebFX, checked December 30, 2026. Per location pricing multiplies across profiles." },
          { question: "Why is SEO so expensive?", answer: "Skilled human time repeated per location: profile, listings, pages, reviews, fixes and reporting. Very cheap everything promises usually mean automation or bought links." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="affordable">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">SMALL BUDGET, REAL WORK</span>
          <h2>Affordable SEO Services <span>Near Me</span></h2>
          <p>
            Affordable nearby help fixes the local bottleneck first. Google
            names three local ranking factors: relevance, distance and
            prominence. You cannot move the searcher, but you can complete
            your profile, earn reviews, fix listings and publish service
            pages that prove where you work.
          </p>
        </div></div>
        <GradientCards cols={4} items={[
          [MapPin, "Profile and categories", "Accurate primary category, services, hours, photos and service areas on Google Business Profile."],
          [Star, "Reviews every week", "Ask happy customers, reply to every review, and fix the complaints that repeat."],
          [FileText, "Service and area pages", "One clear page per service with prices, areas served and local proof buyers can verify."],
          [Search, "Listings and Search Console", "Consistent name, address and phone, reviewed monthly against calls and bookings."],
        ]} />
        <SplitPanel
          goodTitle="Nearby and useful signs"
          good={["Local examples you can verify yourself", "Exact monthly deliverables per location", "Work reported from accounts you own", "Short notice to cancel, in writing", "Calls, bookings and directions in the report"]}
          badTitle="Nearby and harmful signs"
          bad={["Guaranteed map pack or number one rankings", "Bought reviews or hundreds of spam links", "Secret methods nobody will explain", "Long contract with vague monthly work", "Your profile, website or data held hostage"]}
        />
        <p className="copy-body">
          Google is plain about local ranking: there is no way to request
          or pay for a better local ranking, and no one can guarantee a
          number one ranking. Ultimately you are responsible for the
          actions of companies you hire, so a cheap link or review scheme
          near you can cost far more than it saves.
        </p>
      </section>

      <section className="container section" id="professional">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">PROFESSIONAL STANDARD</span>
          <h2>Professional SEO Services <span>Near Me</span></h2>
          <p>
            Professional nearby work is a system, not a monthly mystery:
            audit, profile and listing fixes, service pages, review routine,
            technical repairs, real local links and reporting tied to
            inquiries. Ask who does each part, what you approve, and what
            happens in month one, two and three.
          </p>
        </div></div>
        <div className="hub-two-cards copy-gap">
          <article className="glass hub-check-card">
            <h3>One Location, One Town</h3>
            <p>Profile, reviews, listings and service pages usually matter more than national articles. A managed essentials plan or a good freelancer can be enough while you build proof, provided monthly work is exact and reporting shows calls.</p>
          </article>
          <article className="glass hub-check-card">
            <h3>Multi Location Brands</h3>
            <p>Per location pricing multiplies fast: three locations at $499 are $1,497 a month, and at $1,299 are $3,897 a month, before add-ons. Compare first year totals and ask what changes when locations or pages grow.</p>
          </article>
        </div>
        <InlineQuestions items={[
          { question: "Can ChatGPT do my SEO?", answer: "It can assist with research and drafts. It cannot own your profile, earn reviews, fix listings or measure calls, and local facts need checking." },
          { question: "Is SEO hard to do?", answer: "Local basics are learnable. Judgment against established competitors, technical fixes and real local links are the hard parts worth hiring for." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-cream" id="freelance">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">FREELANCE OPTION</span>
          <h2>Freelance SEO Services <span>Near Me</span></h2>
          <p>
            A freelance SEO near you can know your streets, competitors and
            customers, with lower overhead than an agency. Check recent
            local examples, references you can call, capacity for your
            locations, and cover if they are ill or disappear. Put scope,
            ownership and exit in writing either way.
          </p>
        </div></div>
        <FlowSteps
          title="A safe nearby SEO test"
          note="Ninety days, judged on inquiries"
          steps={[
            [ClipboardList, "Name the bottleneck", "Profile, reviews, listings, pages or publishing"],
            [Wallet, "Pick the provider type", "Agency, managed service, freelancer or marketplace"],
            [Search, "Baseline first", "Calls, bookings, profile actions and Search Console"],
            [BadgeCheck, "Check monthly work", "Pages, fixes and listings actually delivered"],
            [Compass, "Renew or stop", "Compare inquiries with cost before month four"],
          ]}
          caption="Nearby help earns renewal with delivered work and inquiries, not with ranking screenshots alone."
        />
        <div className="hub-two-cards copy-gap">
          <article className="glass hub-check-card">
            <h3>Worked Example: One Location Year</h3>
            <p>Example only. One location at $499 a month is $5,988 in a year. At $575 it is $6,900, and at $1,299 fully managed it is $15,588, before setup fees and add-ons. Compare those totals with the value of one new customer.</p>
          </article>
          <article className="glass hub-check-card">
            <h3>Worked Example: Three Locations</h3>
            <p>Three locations at $499 per location are $1,497 a month and $17,964 a year. Fully managed at $1,299 per location is $3,897 a month and $46,764 a year. The gap must buy pages and fixes your team cannot do.</p>
          </article>
        </div>
      </section>

      <section className="container section" id="choose">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">CHOOSE WELL</span>
          <h2>How to Choose <span>SEO Services Near Me</span></h2>
          <p>
            Ask every nearby provider the same questions and compare written
            answers: exact monthly deliverables per location, local examples,
            who does the work, contract and cancellation, setup and add-on
            fees, account ownership, and how success is measured. Walk away
            from guaranteed rankings and secret methods.
          </p>
        </div></div>
        <ChecklistPanel title="Questions to ask before you hire" items={[
          "What exact work happens each month, per location, counted in pages, fixes, listings or reviews?",
          "Can I see recent examples for a business like mine, in a market like mine?",
          "Who does the work, and who reviews it before publishing?",
          "What is the minimum term, cancellation notice and every setup or add-on fee?",
          "Do I own the domain, website, Business Profile, Analytics and Search Console?",
          "How will calls, bookings and direction requests be reported, not only rankings?",
          "What do I keep if I cancel, including pages, listings and reports?",
          "What will you not do at this price?",
        ]} />
        <GradientCards cols={3} items={[
          [ShieldCheck, "Best SEO Services Near Me", "Best depends on the job: quick estimates, local knowledge, managed pages or senior freelance time."],
          [Building2, "SEO Company Near Me", "A company adds team depth and cover. Verify local proof instead of trusting office count alone."],
          [Wrench, "Free SEO Services Near Me", "Free estimates and free Google tools are the honest start. Free ranking promises are not."],
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="budget">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">FREE WORKING HELPER</span>
          <h2>SEO Services Near Me <span>Location Cost Helper</span></h2>
          <p>Turn your location count into monthly and first year totals at each published figure, then match the total to customer value.</p>
        </div></div>
        <BudgetHelper />
      </section>

      <section className="container section" id="related" aria-label="Related guides">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">KEEP READING</span>
          <h2>Related <span>SEO Services Guides</span></h2>
          <p>Compare cheapest plans, tools and copywriting, or go national when nearby scope is too small.</p>
        </div></div>
        <div className="tool-related-grid">
          <Link to="/national-seo-services" className="glass hub-related-card"><Scale size={24} /><h3>National SEO Services</h3><p>Countrywide campaigns compared by published retainer, location architecture and contract terms.</p><span className="text-link">Compare national plans <ArrowRight size={15} /></span></Link>
          <Link to="/cheapest-seo-services" className="glass hub-related-card"><Wallet size={24} /><h3>Cheapest SEO Services</h3><p>Lowest published plans compared by exact monthly work, contract terms and red flags.</p><span className="text-link">Compare cheapest plans <ArrowRight size={15} /></span></Link>
          <Link to="/seo-copywriting-services" className="glass hub-related-card"><FileText size={24} /><h3>SEO Copywriting Services</h3><p>Provider models, attributed prices and the brief that prevents generic pages.</p><span className="text-link">Compare copywriting <ArrowRight size={15} /></span></Link>
          <Link to="/seo-ppc-tools" className="glass hub-related-card"><Wrench size={24} /><h3>SEO PPC Tools</h3><p>Paid and organic search tools compared, with a free calculator to split your budget.</p><span className="text-link">Compare tools <ArrowRight size={15} /></span></Link>
        </div>
      </section>

      <section className="container section hv-light hv-light-sky" id="faq" aria-label="Frequently asked questions">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">QUESTIONS, ANSWERED</span>
          <h2>SEO Services Near Me <span>FAQ</span></h2>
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
          <h2>SEO Services Near Me<br /><span>Provider and Cost Comparison</span></h2>
          <p>Name your bottleneck, compare written monthly work per location, and judge renewal on delivered work and inquiries.</p>
          <a href="#budget" className="button primary">Check Location Costs <ArrowRight size={18} /></a>
          <div className="cta-orbit" aria-hidden="true" />
        </div>
        <DisclosureNote />
      </section>
      <MascotChat pageTitle="SEO Services Near Me" summary="SEO services near you compared by provider type, published per location cost, exact monthly work and red flags, with sourced survey costs and a location cost helper." faqs={faqs} />
    </main>
  );
}
