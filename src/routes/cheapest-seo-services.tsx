import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { numericFieldProps, parseNumericField } from "@/lib/numeric-field";
import { NumericFieldNote } from "@/components/saasly/numeric-note";
import {
  ArrowRight, BadgeCheck, Building2, ClipboardList,
  Compass, FileText, MapPin, PiggyBank, Scale, Search, ShieldCheck,
  Sparkles, TriangleAlert, Wallet, Wrench,
} from "lucide-react";
import { SampleHero } from "@/components/saasly/hero";
import { ImageBand } from "@/components/saasly/home-visuals";
import {
  BarChart, ChecklistPanel, FlowSteps, GradientCards, SplitPanel, VividCarousel,
} from "@/components/saasly/page-visuals";
import { MascotChat, PageTools } from "@/components/saasly/value-stack";
import { DisclosureNote } from "@/components/saasly/site";
import { breadcrumbSchema, faqSchema, jsonLdScript, pageHead } from "@/lib/catalog";

// Primary keyword: cheapest seo services. SaaSly USA does not sell SEO
// services. Independent choosing guide. Every price is a named vendor or
// survey figure with source and check date, never a quote.
const faqs = [
  { question: "What is the cheapest SEO?", answer: "The cheapest SEO is doing the basics yourself with free Google tools: a complete Google Business Profile, Search Console, reviews and one strong page for each service. The cheapest paid monthly plans we found published are listings management from $49 a month per location at Boostability and managed plans from $99 a month per website at Ranked AI and SEO Rank My Business, prices checked December 30, 2026. Cheap only helps if the plan names exact monthly work." },
  { question: "How much should SEO services cost?", answer: "In the Ahrefs survey of 439 SEO providers, published December 17, 2023 and updated August 2024, the most common monthly fee was $501 to $1,000 and the average was $2,917 a month. WebFX, checked December 30, 2026, puts a typical retainer at $1,000 to $5,000 a month and small business SEO at $1,500 to $3,500. Plans under $300 exist, but they cover a narrow slice such as listings, tracking or basic fixes." },
  { question: "Can ChatGPT do my SEO?", answer: "ChatGPT can help with research, outlines, drafts and checks, but it cannot own your Google Business Profile, reviews, publishing, internal links, technical fixes or measurement, and its output still needs fact checking. Use it as an assistant inside a human process. If a cheap provider uses AI, ask what is automated, who reviews it, and what you approve before anything is published." },
  { question: "What is the cheapest SEO tool available?", answer: "Google Search Console and Google Business Profile are free and cover indexing, queries, profile, reviews and local visibility. That free pair is the right start for a very small budget. Paid tools add keyword data, audits and rank tracking, but a tool alone does not fix pages or win reviews, so buy one only when you know which decision it will change each month." },
  { question: "Can I do SEO on my own for free?", answer: "Yes, especially for a small local business. Google itself says a small local business can probably do much of the work itself, starting with its SEO starter guide. Claim and complete your Business Profile, ask happy customers for reviews, write one clear page per service with prices and areas served, fix titles and internal links, and check Search Console monthly. Pay for help when time, technical problems or competition outgrow that routine." },
  { question: "Is SEO still a thing in 2027?", answer: "Yes. Search and AI answers still need crawlable pages, clear intent, helpful content, proof, reviews and authority. What changed is the surface: buyers also ask AI assistants, so pages must be easy to extract, verify and cite. A cheap plan that only chases keywords and links, with no useful pages or profile work, is built for a search engine that no longer exists." },
  { question: "Is SEO going away with AI?", answer: "No, but thin SEO is. AI answers reduce clicks for simple questions, which makes service pages, local proof, reviews, prices and original guidance more valuable, not less. Judge a cheap provider on whether it improves those assets and measures calls and bookings, not on whether it promises traffic from articles nobody asked for." },
  { question: "Is SEO worth it for a small business?", answer: "It can be, if customers search for what you sell, one new customer has real value, and you can wait months for results. It is a poor fit if you need customers this week or nobody will supply proof, prices and reviews. Start free, then test the smallest paid plan that names exact work, and compare inquiries before renewing." },
  { question: "Is SEO difficult to learn?", answer: "The basics are learnable: profile, reviews, service pages, titles, internal links and Search Console. The hard parts are judgment under competition, technical problems, link earning and knowing which pages deserve effort. That is why cheap done-for-you plans exist, and why you should still learn enough basics to judge whether the monthly work is real." },
  { question: "Why is SEO so expensive?", answer: "Because good SEO is skilled human time: research, writing, editing, technical fixes, profile and review work, outreach and reporting. In the Ahrefs survey of 439 providers the average hourly rate was $111, and WebFX lists $75 to $200 an hour. A $99 plan therefore buys very little senior time, which is fine for a narrow task and a warning sign for an everything promise." },
  { question: "Is there a free SEO tool?", answer: "Yes. Google Search Console, Google Business Profile and Google Analytics are free, and together they show queries, indexing, calls, directions and visits. Start there before paying for any tool or service. A cheap provider should set these up in accounts you own and report from them, not lock your data inside its own dashboard." },
  { question: "How much does SEO cost in 2027?", answer: "Published figures checked December 30, 2026 run from $49 a month for listings only at Boostability and $99 a month managed plans at Ranked AI and SEO Rank My Business, through $299 starter plans, to the Ahrefs survey most common band of $501 to $1,000 a month. WebFX puts small business retainers at $1,500 to $3,500. The right figure depends on scope, competition and who does the work." },
  { question: "Can I learn SEO in 3 months?", answer: "You can learn and apply the basics in three months: profile and reviews, service pages, titles, internal links, Search Console and simple reporting. Ranking against established competitors usually takes longer. Use the three months to fix foundations and publish useful pages, then judge movement in impressions, calls and inquiries rather than expecting page one on a deadline." },
  { question: "What do cheapest SEO services include?", answer: "It depends on the model. Listings plans clean and manage directory and map listings. Starter managed plans add an audit, on-page fixes, profile setup, rank tracking and reports. Content-led cheap plans add articles and some outreach. What is usually missing at the lowest price is strategy, senior editing, technical development and meaningful link earning, so get the monthly deliverables in writing." },
  { question: "Are cheapest SEO services worth it?", answer: "A cheap plan is worth it when its narrow job matches your bottleneck: wrong listings, an unfinished profile, no tracking, or no steady publishing. It is not worth it when it promises everything, guarantees rankings, or reports activity with no calls or bookings. Google warns that no one can guarantee a number one ranking, so treat any such promise as a reason to walk away." },
];

export const Route = createFileRoute("/cheapest-seo-services")({
  head: () => ({
    ...pageHead(
      "Cheapest SEO Services: Costs and Picks 2027",
      "Compare the cheapest SEO services by published price, exact monthly work, contract and red flags, with sourced costs before you hire anyone.",
      "/cheapest-seo-services",
    ),
    scripts: [
      jsonLdScript(breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "SEO Services", path: "/category/seo-services" },
        { name: "Cheapest SEO Services", path: "/cheapest-seo-services" },
      ])),
      jsonLdScript(faqSchema(faqs)),
      jsonLdScript({
        "@context": "https://schema.org", "@type": "ItemList",
        name: "Cheapest SEO services compared by published starting price",
        itemListElement: [
          "Boostability SEO Listings from $49 a month per location",
          "Ranked AI Standard from $99 a month per website",
          "SEO Rank My Business campaigns from $99 a month",
          "Boostability Local Search Starter from $299 a month",
        ].map((name, i) => ({ "@type": "ListItem", position: i + 1, name })),
      }),
    ],
  }),
  component: CheapestSeoServices,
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
  { name: "Boostability Listings", price: 49, unit: "per location" },
  { name: "Ranked AI Standard", price: 99, unit: "per website" },
  { name: "SEO Rank My Business", price: 99, unit: "per campaign" },
  { name: "Boostability Starter", price: 299, unit: "per month" },
  { name: "Ahrefs most common band low end", price: 501, unit: "per month" },
];

function BudgetHelper() {
  const [budgetText, setBudgetText] = useState("600"); const budget = parseNumericField(budgetText, 0, 10000000);
  const rows = useMemo(() => plans.map((p) => ({
    ...p,
    months: budget > 0 ? Math.floor(budget / p.price) : 0,
    year: p.price * 12,
  })), [budget]);
  return (
    <div className="glass copy-widget">
      <h3 className="copy-widget-title">Cheapest SEO Services Budget Helper</h3>
      <p>Enter a total test budget. The helper shows how many whole months each published starting price would cover, and the first year cost at that price. Starting prices checked December 30, 2026; confirm scope and current price with each vendor.</p>
      <label>
        Total test budget in dollars
        <input {...numericFieldProps(budgetText, setBudgetText)} /><NumericFieldNote text={budgetText} min={0} max={10000000} />
      </label>
      <div className="hub-table-wrap">
        <table className="hub-table">
          <caption className="hub-table-caption">Months covered by your test budget at each published starting price</caption>
          <thead><tr><th>Plan</th><th>Starting price</th><th>Whole months covered</th><th>First year at that price</th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.name}><td>{r.name}</td><td>${r.price} a month {r.unit}</td>
              <td>{r.months}</td><td>${r.year.toLocaleString("en-US")}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="tool-note">Worked check: a $600 budget covers 12 whole months at $49, 6 at $99, 2 at $299 and 1 at $501. Setup fees, add-ons and price changes are not included.</p>
    </div>
  );
}

function CheapestSeoServices() {
  return (
    <main className="page-vivid">
      <SampleHero
        breadcrumb={<nav className="hub-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><ArrowRight size={12} aria-hidden="true" /><Link to="/category/seo-services">SEO Services</Link><ArrowRight size={12} aria-hidden="true" /><span aria-current="page">Cheapest SEO Services</span></nav>}
        eyebrow="Service Guide · 2027"
        title="Cheapest SEO Services"
        subcopy="The cheapest SEO services compared by published price, exact monthly work, contract terms and red flags, so a small budget buys real work instead of promises."
        primary={{ label: "Compare Cheapest Plans", href: "#best" }}
        secondary={{ label: "Check Your Budget", href: "#budget" }}
        trust={["Independent guide", "SaaSly USA does not sell SEO services", "No affiliate links on this page"]}
        caption="Judge the monthly work list, not only the monthly price."
        chip={{ label: "Prices checked", detail: "Named vendors, December 30, 2026" }}
      />
      <PageTools title="Cheapest SEO Services" summary="The cheapest SEO services compared by published price, exact monthly work, contract terms and red flags, with sourced survey costs and a budget helper." pdfHref="/pdf/cheapest-seo-services-guide.pdf" pdfLabel="Free PDF: Cheapest SEO Guide" />

      <section className="container section" aria-label="The short answer">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE SHORT ANSWER</span>
          <h2>What Are <span>Cheapest SEO Services?</span></h2>
          <p className="hub-direct-answer">
            The cheapest SEO services are narrow monthly plans, not full agency
            programs: listings management from $49 a month per location at
            Boostability, and managed plans from $99 a month at Ranked AI and
            SEO Rank My Business, prices checked December 30, 2026. They can
            fix listings, profiles, basics and steady publishing. They cannot
            honestly promise rankings, and SaaSly USA does not sell them.
          </p>
        </div></div>
        <ImageBand
          src="/pages/cheapest-seo-services.webp"
          alt="Small business owner comparing low cost SEO plans, monthly work lists and contract terms"
          title="Cheap is a scope, not a strategy"
          text="At the lowest prices you are buying one slice of SEO. Name the slice, the monthly deliverables and the exit terms before you pay."
          chips={["Exact monthly work", "Accounts you own", "Cancel terms in writing"]}
        />
        <nav className="hub-toc" aria-label="On this page">
          <a href="#best">Cheapest Compared</a><a href="#cost">Cost</a>
          <a href="#small-business">Small Businesses</a><a href="#usa">In USA</a>
          <a href="#monthly">Monthly Budget</a><a href="#choose">How to Choose</a>
          <a href="#budget">Budget Helper</a><a href="#related">Related Guides</a>
          <a href="#faq">FAQ</a>
        </nav>
        <div className="hub-problem-strip glass">
          <div><PiggyBank size={22} /><strong>Budget near $80 a month</strong><span>Start free with profile, reviews and service pages first.</span></div>
          <div><Wallet size={22} /><strong>Quotes you cannot compare</strong><span>Compare deliverables, contract and exit, not price alone.</span></div>
          <div><TriangleAlert size={22} /><strong>Guaranteed ranking promises</strong><span>Google warns no one can guarantee a number one ranking.</span></div>
          <div><Compass size={22} /><strong>Reports with no inquiries</strong><span>Tie every plan to calls, bookings and sales.</span></div>
        </div>
      </section>

      <section className="container section hv-light hv-light-cream" id="best">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">COMPARE BEFORE YOU HIRE</span>
          <h2>Best <span>Cheapest SEO Services</span> Compared</h2>
          <p>
            Best at this price means the clearest scope for your bottleneck,
            not the boldest promise. SaaSly USA has not bought these plans,
            takes no affiliate fee on this page and does not recommend one
            for every business. Prices below are published starting prices
            checked on each vendor page on December 30, 2026.
          </p>
        </div></div>
        <VividCarousel
          title="Cheapest published plans on this page"
          caption="Starting prices checked December 30, 2026. Confirm current price, scope, contract and cancellation with each vendor before you pay."
          items={[
            { name: "Boostability Listings", tag: "From $49 a month", text: "Listings cleanup and management per location. Best when wrong map and directory details are the bottleneck. No website work at this tier." },
            { name: "Ranked AI Standard", tag: "From $99 a month", text: "Managed plan per website with focus keywords, weekly article, on-page work and outreach. Ask to see recent articles and links for a business like yours." },
            { name: "SEO Rank My Business", tag: "From $99 a month", text: "Flat price campaigns since 2014 with a money back guarantee that applies to local campaigns only, capped at one month. Read the guarantee terms closely." },
            { name: "Boostability Starter", tag: "From $299 a month", text: "Local Search Starter adds audit, on-page fixes, Google tools and profile setup, rank tracking and monthly reports. Content and links sit in higher tiers." },
            { name: "Free Google Tools", tag: "$0 a month", text: "Business Profile, Search Console and Analytics. The right first step under $100 a month, and the accounts every paid provider should report from." },
          ]}
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">Cheapest SEO services by published starting price, scope and contract notes</caption>
            <thead><tr><th>Plan</th><th>Published starting price</th><th>What it covers</th><th>Watch out for</th><th>Source and date</th></tr></thead>
            <tbody>
              <tr><td>Boostability SEO Listings</td><td>From $49 a month per location</td><td>Listing validation, cleanup, management, duplicate removal, call and direction tracking</td><td>No website pages, content or links at this tier</td><td><a href="https://www.boostability.com/pricing/" rel="nofollow noopener" target="_blank">Boostability pricing</a>, checked Dec 30, 2026</td></tr>
              <tr><td>Ranked AI Standard</td><td>From $99 a month per website</td><td>25 focus keywords, one blog article a week, on-page optimization, outreach, profile work</td><td>Very little senior time fits in $99; inspect article and link quality</td><td><a href="https://www.ranked.ai/docs/getting-started/seo-service-managed" rel="nofollow noopener" target="_blank">Ranked AI service docs</a>, updated Dec 27, 2026</td></tr>
              <tr><td>SEO Rank My Business</td><td>From $99 a month per campaign</td><td>Local, regional, national or white label campaigns at one flat price</td><td>Money back guarantee is local only, maximum one month, 30 days written notice to cancel</td><td><a href="https://seorankmybusiness.com/seo-campaigns/" rel="nofollow noopener" target="_blank">SEO Rank My Business campaigns</a>, checked Dec 30, 2026</td></tr>
              <tr><td>Boostability Local Search Starter</td><td>From $299 a month</td><td>Website audit, on-page optimization, Google tools and profile setup, rank tracking, monthly reports</td><td>Ongoing content and backlinks need a higher tier; confirm professional tier price in writing</td><td><a href="https://www.boostability.com/pricing/" rel="nofollow noopener" target="_blank">Boostability pricing</a>, checked Dec 30, 2026</td></tr>
            </tbody>
          </table>
        </div>
        <InlineQuestions items={[
          { question: "What is the cheapest SEO?", answer: "Doing the basics yourself with free Google tools. The cheapest paid plans published are listings from $49 a month per location and managed plans from $99 a month, checked December 30, 2026." },
          { question: "Is there a free SEO tool?", answer: "Yes. Google Search Console, Business Profile and Analytics are free and should be set up in accounts you own before you pay any provider." },
          { question: "Can I do SEO on my own for free?", answer: "Yes, especially locally. Complete your profile, earn reviews, publish one strong page per service, fix titles and links, and check Search Console monthly." },
        ]} />
      </section>

      <section className="container section" id="cost">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">SOURCED COSTS</span>
          <h2>How Much Do <span>Cheapest SEO Services</span> Cost?</h2>
          <p>
            Cheap plans sit far below the wider market, and that gap is the
            point: scope must shrink with price. The chart uses published
            starting prices checked December 30, 2026, plus the low end of the
            most common survey band, so you can see what each step buys.
          </p>
        </div></div>
        <BarChart
          title="Published starting prices compared"
          note="Monthly, checked December 30, 2026"
          rows={[
            { label: "Boostability Listings", value: 49, display: "$49" },
            { label: "Ranked AI Standard", value: 99, display: "$99" },
            { label: "SEO Rank My Business", value: 99, display: "$99" },
            { label: "Boostability Starter", value: 299, display: "$299" },
            { label: "Ahrefs most common band, low end", value: 501, display: "$501" },
          ]}
          caption="Vendor starting prices checked December 30, 2026. Ahrefs band from its survey of 439 SEO providers, published December 17, 2023, updated August 2024."
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">What published sources say SEO costs, with disagreement shown</caption>
            <thead><tr><th>Source</th><th>Figure</th><th>What it means</th></tr></thead>
            <tbody>
              <tr><td>Ahrefs survey, 439 providers, global</td><td>Most common $501 to $1,000 a month; average $2,917; freelancers $1,348; agencies $3,209</td><td>Cheap plans under $300 are below the most common band, so expect narrow scope</td></tr>
              <tr><td>WebFX pricing guide</td><td>Retainer $1,000 to $5,000 a month; hourly $75 to $200; project $500 to $5,000; small business $1,500 to $3,500</td><td>An agency guide, not a survey; its own packages start higher</td></tr>
              <tr><td>Vendor starting prices on this page</td><td>$49 listings, $99 managed, $299 starter</td><td>Entry tickets only; add-ons, setup and higher tiers change the real bill</td></tr>
            </tbody>
          </table>
        </div>
        <p className="copy-body">
          Published sources differ because they measure different things: a global
          provider survey, an agency pricing guide, and entry tickets. Use
          them as market signals, not quotes. Your quote should name monthly
          deliverables, who does the work, contract length, setup fees,
          cancellation notice and what you keep if you leave.
        </p>
        <InlineQuestions items={[
          { question: "How much should SEO services cost?", answer: "The Ahrefs survey most common band is $501 to $1,000 a month, average $2,917. WebFX puts small business retainers at $1,500 to $3,500. Under $300 buys a narrow slice." },
          { question: "Why is SEO so expensive?", answer: "Skilled human time. Ahrefs found an average hourly rate of $111 and WebFX lists $75 to $200 an hour, so a $99 plan contains very little senior time." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="small-business">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">SMALL BUDGET, REAL WORK</span>
          <h2>Affordable SEO Services <span>for Small Businesses</span></h2>
          <p>
            Affordable means the plan fits the bottleneck. A plumber with
            wrong listings needs listings fixed. A shop with no service pages
            needs pages. A business with pages but no reviews needs a review
            routine. Paying for articles when your profile is unfinished is
            cheap and useless at the same time.
          </p>
        </div></div>
        <GradientCards cols={4} items={[
          [MapPin, "Listings and profile first", "Correct name, address, phone, hours, categories and photos everywhere customers check."],
          [FileText, "One page per service", "Prices, areas served, proof and customer questions on pages buyers actually search for."],
          [BadgeCheck, "Reviews every week", "Ask happy customers, reply to every review, and fix the complaints that repeat."],
          [Search, "Search Console monthly", "Queries, indexing and clicks in an account you own, reviewed against calls and bookings."],
        ]} />
        <SplitPanel
          goodTitle="Cheap and useful signs"
          good={["Exact monthly deliverables in writing", "Work reported from accounts you own", "Month to month or short notice to cancel", "Recent examples for a business like yours", "Calls and bookings in the report"]}
          badTitle="Cheap and harmful signs"
          bad={["Guaranteed number one rankings", "Hundreds of links or submissions promised", "Secret methods nobody will explain", "Long contract with vague monthly work", "Your domain, profile or data held hostage"]}
        />
        <p className="copy-body">
          Google Search Central warns buyers plainly: no one can guarantee a
          number one ranking on Google, beware of firms that claim to, and be
          careful if a company will not clearly explain what it intends to
          do. Ultimately you are responsible for the actions of companies you
          hire, so a cheap link scheme can cost far more than it saves.
        </p>
      </section>

      <section className="container section" id="usa">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">UNITED STATES BUYERS</span>
          <h2>Cheapest SEO Services <span>in USA</span></h2>
          <p>
            United States buyers should check three things a headline price
            hides: whether the plan is priced per location, per website or
            per campaign; which time zone your contact works in; and whether
            local work means your city and service area or a generic national
            checklist. A $49 listings plan for one location becomes $245 a
            month for five locations at the same published rate.
          </p>
        </div></div>
        <div className="hub-two-cards copy-gap">
          <article className="glass hub-check-card">
            <h3>Local Businesses in One Town</h3>
            <p>Profile, reviews, listings and service pages usually matter more than national articles. A listings or starter plan can be enough while you build proof, provided the monthly work list is exact and reporting shows calls and directions.</p>
          </article>
          <article className="glass hub-check-card">
            <h3>Online and Multi Location Brands</h3>
            <p>Per location and per website pricing multiplies fast, and competition is wider. Compare the first year total, not the first month, and ask what changes when locations, pages or keywords grow beyond the entry tier.</p>
          </article>
        </div>
        <InlineQuestions items={[
          { question: "Is SEO worth it for a small business?", answer: "Yes if customers search for what you sell and one customer has real value. Start free, test the smallest exact-scope plan, and compare inquiries before renewing." },
          { question: "Can ChatGPT do my SEO?", answer: "It can assist with research and drafts. It cannot own your profile, reviews, publishing, fixes or measurement, and output needs fact checking." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-cream" id="monthly">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">MONTHLY PLANS</span>
          <h2>Monthly SEO Services <span>on a Small Budget</span></h2>
          <p>
            Monthly billing is only cheap if you can leave. Check minimum
            term, cancellation notice, setup fees and what happens to pages,
            listings, reports and data when you cancel. One flat price plan
            on this page needs 30 days written notice; another is month to
            month per website. That difference can matter more than $50.
          </p>
        </div></div>
        <FlowSteps
          title="A safe cheap SEO test"
          note="Ninety days, judged on inquiries"
          steps={[
            [ClipboardList, "Name the bottleneck", "Listings, profile, pages, reviews or publishing"],
            [Wallet, "Pick the narrow plan", "Exact deliverables, short exit, accounts you own"],
            [Search, "Baseline first", "Calls, bookings, profile actions and Search Console"],
            [BadgeCheck, "Check monthly work", "Pages, fixes and listings actually delivered"],
            [Compass, "Renew or stop", "Compare inquiries with cost before month four"],
          ]}
          caption="A cheap plan earns renewal with delivered work and inquiries, not with ranking screenshots alone."
        />
        <div className="hub-two-cards copy-gap">
          <article className="glass hub-check-card">
            <h3>Worked Example: $600 Test Budget</h3>
            <p>Example only. A $600 test budget covers 12 whole months of listings at $49, 6 months at $99, or 2 months at $299, before setup fees and add-ons. If listings are the bottleneck, the longest runway wins. If pages are missing, two starter months plus your own publishing may teach you more.</p>
          </article>
          <article className="glass hub-check-card">
            <h3>Worked Example: First Year Totals</h3>
            <p>At published starting prices, $49 a month is $588 in a year, $99 is $1,188, $299 is $3,588 and $501 is $6,012. Compare those totals with the value of one new customer before calling any plan cheap or expensive.</p>
          </article>
        </div>
      </section>

      <section className="container section" id="choose">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">CHOOSE WELL</span>
          <h2>How to Choose <span>Cheapest SEO Services</span></h2>
          <p>
            Ask every provider the same questions and compare written answers:
            exact monthly deliverables, who does the work, recent examples,
            contract and cancellation, setup and add-on fees, account
            ownership, and how success is measured. Walk away from guaranteed
            rankings, secret methods and link schemes.
          </p>
        </div></div>
        <ChecklistPanel title="Questions to ask before you hire" items={[
          "What exact work happens each month, counted in pages, fixes, listings or articles?",
          "Who does the work, and who reviews it before publishing?",
          "Can I see recent examples for a business like mine?",
          "What is the minimum term, cancellation notice and every setup or add-on fee?",
          "Do I own the domain, website, Business Profile, Analytics and Search Console?",
          "How will calls, bookings and sales be reported, not only rankings?",
          "What do I keep if I cancel, including pages, listings and reports?",
          "What will you not do at this price?",
        ]} />
        <GradientCards cols={3} items={[
          [ShieldCheck, "Professional SEO Services", "When competition or revenue justifies senior time, compare professional scope against the cheap slice honestly."],
          [Building2, "Best SEO Services", "Best depends on the job: listings, starter basics, steady publishing or a managed program."],
          [Wrench, "Cheapest SEO Tools", "Free Google tools first. Paid tools only when a monthly decision depends on their data."],
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="budget">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">FREE WORKING HELPER</span>
          <h2>Cheapest SEO Services <span>Budget Helper</span></h2>
          <p>Turn a test budget into months covered and first year totals at each published starting price, then match the runway to your bottleneck.</p>
        </div></div>
        <BudgetHelper />
      </section>

      <section className="container section" id="related" aria-label="Related guides">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">KEEP READING</span>
          <h2>Related <span>SEO Services Guides</span></h2>
          <p>Start with the hub, then compare service types, tools and guarantee terms.</p>
        </div></div>
        <div className="tool-related-grid">
          <Link to="/category/seo-services" className="glass hub-related-card"><Scale size={24} /><h3>SEO Services Hub</h3><p>Service types compared, sourced costs, red flags and questions to ask before you hire.</p><span className="text-link">Read the hub <ArrowRight size={15} /></span></Link>
          <Link to="/guaranteed-seo-services" className="glass hub-related-card"><FileText size={24} /><h3>Guaranteed SEO Services</h3><p>Guarantee terms compared, including refund windows and what Google actually says.</p><span className="text-link">Check the guarantee terms <ArrowRight size={15} /></span></Link>
          <Link to="/seo-ppc-tools" className="glass hub-related-card"><Wrench size={24} /><h3>SEO PPC Tools</h3><p>Paid and organic search tools compared, with a free calculator to split your budget.</p><span className="text-link">Compare tools <ArrowRight size={15} /></span></Link>
          <Link to="/" className="glass hub-related-card"><Sparkles size={24} /><h3>SaaSly USA Home</h3><p>Built guides only: SaaS, the SEO services hub, cheapest SEO services, SEO PPC tools, SEO copywriting services and the marginal revenue formula guide.</p><span className="text-link">Back to home <ArrowRight size={15} /></span></Link>
        </div>
      </section>

      <section className="container section hv-light hv-light-sky" id="faq" aria-label="Frequently asked questions">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">QUESTIONS, ANSWERED</span>
          <h2>Cheapest SEO Services <span>FAQ</span></h2>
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
          <span className="eyebrow">START NARROW, MEASURE HONESTLY</span>
          <h2>Cheapest SEO Services<br /><span>Budget and Provider Comparison</span></h2>
          <p>Name your bottleneck, pick the narrowest plan that fixes it, and judge renewal on delivered work and inquiries.</p>
          <a href="#budget" className="button primary">Check My Budget <ArrowRight size={18} /></a>
          <div className="cta-orbit" aria-hidden="true" />
        </div>
        <DisclosureNote />
      </section>
      <MascotChat pageTitle="Cheapest SEO Services" summary="The cheapest SEO services compared by published price, exact monthly work, contract terms and red flags, with sourced survey costs and a budget helper." faqs={faqs} />
    </main>
  );
}
