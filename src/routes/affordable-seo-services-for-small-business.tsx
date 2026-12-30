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

// Primary keyword: affordable seo services for small business. SaaSly USA
// does not sell SEO. Independent budget guide. Prices are named vendor
// figures checked November to December 2026, never from a search summary.
const faqs = [
  { question: "How much should SEO cost for a small business?", answer: "Published small business plans checked in December 2026 start at $49 a month for listings only and $97 to $99 for automated or entry plans, with counted starter tiers at $299, profile management at $499 and agency help from $500. Most small local businesses should plan on $300 to $1,000 a month for real monthly work." },
  { question: "Is SEO still worth it in 2027?", answer: "Yes, if customers search for what you sell nearby or online. Search now splits across Google, Maps and AI assistants, so an accurate profile, reviews and clear service pages matter more, not less. It is not worth it if you need customers next week or the plan promises guaranteed rankings." },
  { question: "Can ChatGPT do my SEO?", answer: "ChatGPT can draft pages, outlines and review replies. It cannot own your Google Business Profile, check facts about your business, publish fixes, earn reviews or take responsibility. Automated plans at $97 a month publish at volume, so ask who reads each article before it goes live on your site." },
  { question: "What is the cheapest SEO tool available?", answer: "Google Search Console and Google Business Profile are free, and they cover the highest value basics: indexing, search queries, profile accuracy and reviews. Paid tools help later. A small business should master the free Google tools before buying any subscription." },
  { question: "Is it worth paying for SEO services?", answer: "Yes when one new customer is worth real money and you can wait three to six months. At $250 value per customer, a $299 starter plan needs about two extra customers a month to cover itself. Judge renewal on calls and enquiries, not ranking screenshots." },
  { question: "Can I do SEO on my own?", answer: "Yes. Under about $300 a month, do it yourself first: complete your Google Business Profile, ask every happy customer for a review, write clear service pages, fix titles and check Search Console monthly. That routine beats a thin retainer that only sends reports." },
  { question: "What is replacing SEO?", answer: "Nothing has replaced being findable and trustworthy where buyers look. AI answers changed the surface, so accurate business data, real reviews and helpful pages matter more. A provider selling a secret replacement for SEO is selling a story." },
  { question: "Can a beginner do SEO?", answer: "Yes. The beginner routine is profile, reviews, service pages, titles, internal links and Search Console. Hire affordable help when competition, technical problems or your time outgrow that routine, and keep ownership of every account." },
  { question: "Is SEO being phased out?", answer: "No. Thin trick based SEO is being phased out: bought reviews, spam links, spun pages and guaranteed rankings. Helpful pages, accurate local data and real proof are what Google and AI assistants both reward." },
  { question: "Is AI replacing SEO?", answer: "AI is replacing thin SEO, not real proof. It can draft and automate, but it cannot earn reviews, fix your site, build trust or measure calls. Ask any automated plan what a human checks before content and links go live." },
  { question: "What are the top 3 SEO tools?", answer: "For a small business: Google Search Console for queries and indexing, Google Business Profile for Maps and reviews, and Google Analytics for enquiries. All three are free. Add a paid keyword or audit tool only when those stop answering your questions." },
  { question: "Is SEO difficult to learn?", answer: "The basics are learnable in weeks: search intent, titles, headings, internal links, profile and reviews, and reading Search Console. Affordable help makes sense when your market is competitive or your time is worth more than the fee." },
  { question: "What are the best low-cost SEO services for small businesses?", answer: "Best depends on your bottleneck. Listings only from $49, automated content from $97, counted starter tiers at $299, profile management at $499 and agency help from $500 a month, checked December 2026. SaaSly USA has not bought these services and takes no affiliate fee on this page." },
  { question: "What's better than SEO?", answer: "For immediate customers, ads and referrals are faster. For compounding free enquiries, SEO and your Google profile win over time. Most small businesses need reviews and referrals now, plus affordable SEO building underneath." },
  { question: "What is the simplest SEO tool?", answer: "Your Google Business Profile. It is free, it drives Maps calls, and keeping categories, services, photos, hours and reviews accurate is the simplest high value SEO work a small business can do every week." },
];

export const Route = createFileRoute("/affordable-seo-services-for-small-business")({
  head: () => ({
    ...pageHead(
      "Affordable SEO Services for Small Business 2027",
      "Affordable SEO services for small business compared by monthly price, exact work included, break-even customers and contract terms.",
      "/affordable-seo-services-for-small-business",
    ),
    scripts: [
      jsonLdScript(breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "SEO Services", path: "/category/seo-services" },
        { name: "Affordable SEO Services for Small Business", path: "/affordable-seo-services-for-small-business" },
      ])),
      jsonLdScript(faqSchema(faqs)),
      jsonLdScript({
        "@context": "https://schema.org", "@type": "ItemList",
        name: "Affordable SEO services for small business by published monthly price",
        itemListElement: [
          "Boostability listings from $49 a month",
          "Distribb Pro $97 a month",
          "Ranked AI $99 a month",
          "Boostability Local Search Starter $299 to $499 a month",
          "The Affordable SEO Services Starter $299 a month",
          "Whitespark profile management $499 a month",
          "Thrive small business SEO from $500 a month",
          "The Affordable SEO Services Standard $599 a month",
          "The HOTH managed SEO from $1,000 a month",
        ].map((name, i) => ({ "@type": "ListItem", position: i + 1, name })),
      }),
    ],
  }),
  component: AffordableSeoSmallBusiness,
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
  { name: "Boostability listings only", price: 49 },
  { name: "Distribb Pro automated", price: 97 },
  { name: "Ranked AI", price: 99 },
  { name: "Affordable SEO Starter", price: 299 },
  { name: "Whitespark profile plan", price: 499 },
  { name: "Thrive small business from", price: 500 },
  { name: "Affordable SEO Standard", price: 599 },
  { name: "Affordable SEO Premium", price: 999 },
  { name: "The HOTH managed from", price: 1000 },
];

function BudgetHelper() {
  const [budget, setBudget] = useState(300);
  const [value, setValue] = useState(250);
  const rows = useMemo(() => tiers.map((t) => ({
    ...t,
    year: t.price * 12,
    customers: Math.max(1, Math.ceil(t.price / Math.max(1, value))),
    fits: t.price <= budget,
  })), [budget, value]);
  return (
    <div className="glass copy-widget">
      <h3 className="copy-widget-title">Small Business SEO Break-Even Helper</h3>
      <p>Enter your monthly budget and what one new customer is worth in profit. The helper shows each published tier, its first year total, and how many extra customers a month would cover it. Prices checked November to December 2026; confirm scope and current price with each provider.</p>
      <label>Monthly budget in dollars
        <input type="number" min={0} max={10000} value={budget}
          onChange={(e) => setBudget(Math.min(10000, Math.max(0, Number(e.target.value) || 0)))} />
      </label>
      <label>Profit from one new customer in dollars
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
      <p className="tool-note">Worked check: at $250 profit per customer, a $299 starter plan needs 2 extra customers a month and a $599 plan needs 3. An $80 monthly budget is $960 a year, so one $250 customer covers about three months of it.</p>
    </div>
  );
}

function AffordableSeoSmallBusiness() {
  return (
    <main className="page-vivid">
      <SampleHero
        breadcrumb={<nav className="hub-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><ArrowRight size={12} aria-hidden="true" /><Link to="/category/seo-services">SEO Services</Link><ArrowRight size={12} aria-hidden="true" /><span aria-current="page">Affordable SEO Services for Small Business</span></nav>}
        eyebrow="Service Guide · 2027"
        title="Affordable SEO Services for Small Business"
        subcopy="What a small business budget really buys: listings at $49, automation at $97, counted starter work at $299, and the break-even customers each tier needs."
        primary={{ label: "Compare Published Tiers", href: "#best" }}
        secondary={{ label: "Check Break-Even", href: "#budget" }}
        trust={["Independent guide", "SaaSly USA does not sell SEO", "No affiliate links on this page"]}
        caption="Small budget, honest maths, counted work."
        chip={{ label: "Prices checked", detail: "Named vendors, Nov to Dec 2026" }}
      />
      <PageTools title="Affordable SEO Services for Small Business" summary="Affordable SEO services for small business compared by monthly price, exact work included, break-even customers and contract terms, with a budget helper." pdfHref="/pdf/affordable-seo-services-for-small-business-guide.pdf" pdfLabel="Free PDF: Small Business SEO Guide" />

      <section className="container section" aria-label="The short answer">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE SHORT ANSWER</span>
          <h2>What Are <span>Affordable SEO Services for Small Business?</span></h2>
          <p className="hub-direct-answer">
            Affordable SEO services for a small business are right sized
            monthly plans that keep your Google profile, reviews and
            service pages working at a published price. Checked plans run
            from $49 listings and $97 automation to $299 counted starter
            tiers and $500 agency help. SaaSly USA does not sell SEO.
          </p>
        </div></div>
        <ImageBand
          src="/pages/affordable-seo-services-for-small-business.webp"
          alt="Small American main street shops at twilight with glowing windows and rising map pins"
          title="Start local, then widen"
          text="Profile, reviews and service pages first. Content and links earn their budget after the local basics stop leaking calls."
          chips={["Profile and reviews first", "Break-even maths", "Accounts you own"]}
        />
        <nav className="hub-toc" aria-label="On this page">
          <a href="#best">Tiers Compared</a><a href="#cost">Cost</a>
          <a href="#near-me">Near Me</a><a href="#audit">Affordable Audit</a>
          <a href="#professional">Professional Help</a><a href="#choose">How to Choose</a>
          <a href="#budget">Break-Even Helper</a><a href="#related">Related Guides</a>
          <a href="#faq">FAQ</a>
        </nav>
        <div className="hub-problem-strip glass">
          <div><Wallet size={22} /><strong>Only $80 a month spare</strong><span>Do the free basics well first.</span></div>
          <div><TriangleAlert size={22} /><strong>Guaranteed ranking offers</strong><span>Google warns no one can guarantee number one.</span></div>
          <div><FileText size={22} /><strong>Articles nobody checked</strong><span>Ask who reads automated content.</span></div>
          <div><Compass size={22} /><strong>Profile you do not own</strong><span>Keep profile, site and data in your name.</span></div>
        </div>
      </section>

      <section className="container section hv-light hv-light-cream" id="best">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">COMPARE BEFORE YOU HIRE</span>
          <h2>Best <span>Affordable SEO Services for Small Business</span></h2>
          <p>
            Best affordable depends on your bottleneck. Listings fix
            directories. Automation publishes volume. A $299 starter fixes
            key pages. Agency help from $500 adds strategy. SaaSly USA has
            not bought these services and takes no affiliate fee here.
          </p>
        </div></div>
        <VividCarousel
          title="Small business tiers on this page"
          caption="Published figures checked November to December 2026. Confirm current price, scope, contract and cancellation with each provider before you pay."
          items={[
            { name: "Boostability Listings", tag: "From $49 a month", text: "Directory listings only for one location. Useful hygiene, not SEO on its own. No written pages, links or strategist at this level." },
            { name: "Distribb Pro", tag: "$97 a month", text: "Automated articles and backlink exchange at volume. Ask who reads each article, and whether exchange links belong on your main site." },
            { name: "Ranked AI", tag: "$99 a month", text: "25 focus keywords, one article a week, on-page work and about four backlinks a month. Inspect recent articles and links first." },
            { name: "Boostability Starter", tag: "$299 to $499 a month", text: "Standardised local programme: listings, audit, on-page basics and reporting. Written pages and earned links are not included." },
            { name: "Affordable SEO Starter", tag: "$299 a month", text: "Audit, 5 to 8 keywords, on-page work on up to 5 pages, month to month with 30 days notice. No new content listed." },
            { name: "Whitespark Profile Plan", tag: "$499 a month", text: "Full Google Business Profile management: posts, reviews and profile care. Strong when Maps calls are your lifeline." },
            { name: "Thrive Small Business", tag: "From $500 a month", text: "Agency help on month to month terms, local SEO $500 to $1,500. The step up when strategy and content must be included." },
            { name: "Affordable SEO Standard", tag: "$599 a month", text: "Up to 10 pages, two content pieces, local SEO and 2 to 4 backlinks a month. First tier where content and links are counted." },
          ]}
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">Affordable SEO services for small business by published tier, work and watch outs</caption>
            <thead><tr><th>Published tier</th><th>Monthly figure</th><th>Counted work</th><th>Watch out</th><th>Source and date</th></tr></thead>
            <tbody>
              <tr><td>Boostability Listings</td><td>From $49</td><td>Directory listings for one location</td><td>Listings alone will not rank service pages</td><td>Vendor pricing read 22 Nov to 28 Dec 2026</td></tr>
              <tr><td>Distribb Pro</td><td>$97</td><td>30 automated articles, backlink exchange, profile posts</td><td>Exchange links and unchecked articles carry risk</td><td>Vendor pricing via reviews, 1 to 26 Dec 2026</td></tr>
              <tr><td>Ranked AI</td><td>$99 per website</td><td>25 keywords, 1 article a week, on-page work, about 4 backlinks</td><td>$99 must cover articles, links and optimization; inspect samples</td><td>Vendor pages read 28 Dec 2026</td></tr>
              <tr><td>Boostability Local Search Starter</td><td>$299 to $499</td><td>Listings, audit, on-page basics, reporting</td><td>No written pages, earned links or strategist</td><td>Vendor pricing read Oct to Dec 2026</td></tr>
              <tr><td>The Affordable SEO Services Starter</td><td>$299, month to month</td><td>Audit, 5 to 8 keywords, on-page work on up to 5 pages</td><td>No new content listed; 30 days notice to cancel</td><td>Vendor pages read 23 to 30 Dec 2026</td></tr>
              <tr><td>Whitespark profile plan</td><td>$499</td><td>Google profile management, posts and reviews</td><td>Profile only; your website pages still need work</td><td>Vendor pages read 23 Dec 2026</td></tr>
              <tr><td>Thrive small business</td><td>From $500, month to month</td><td>Agency local SEO, local range $500 to $1,500</td><td>Exact monthly output by quote; get it in writing</td><td>Vendor site read 22 Nov 2026</td></tr>
              <tr><td>The Affordable SEO Services Standard</td><td>$599, month to month</td><td>Up to 10 pages, 2 content pieces, local SEO, 2 to 4 backlinks</td><td>Confirm link quality and who writes the content</td><td>Vendor pages read 23 to 30 Dec 2026</td></tr>
              <tr><td>The HOTH managed</td><td>From $1,000</td><td>Dedicated manager across content, links and technical work</td><td>Step up tier; exact output not published</td><td>Vendor site read 22 Nov 2026</td></tr>
            </tbody>
          </table>
        </div>
        <InlineQuestions items={[
          { question: "How much should SEO cost for a small business?", answer: "Listings from $49, automation $97 to $99, counted starter work $299, profile care $499, agency help from $500 a month, checked December 2026." },
          { question: "Is it worth paying for SEO services?", answer: "Yes if one customer is worth real money and you can wait months. At $250 per customer, $299 needs about two extra customers a month." },
          { question: "Can I do SEO on my own?", answer: "Yes. Under about $300 a month, profile, reviews, service pages and Search Console done by you beat a thin retainer." },
        ]} />
      </section>

      <section className="container section" id="cost">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">SOURCED COSTS</span>
          <h2>How Much Do <span>Affordable SEO Services for Small Business</span> Cost?</h2>
          <p>
            Published tiers are the small business advantage: compare
            before a sales call. The chart uses vendor figures checked
            November to December 2026. A quote far above these tiers must
            name the extra work it buys.
          </p>
        </div></div>
        <BarChart
          title="Published small business SEO tiers"
          note="Monthly, checked Nov to Dec 2026"
          rows={[
            { label: "Boostability listings", value: 49, display: "$49" },
            { label: "Distribb Pro", value: 97, display: "$97" },
            { label: "Ranked AI", value: 99, display: "$99" },
            { label: "Affordable SEO Starter", value: 299, display: "$299" },
            { label: "Whitespark profile", value: 499, display: "$499" },
            { label: "Thrive from", value: 500, display: "$500" },
            { label: "Affordable SEO Standard", value: 599, display: "$599" },
            { label: "The HOTH managed from", value: 1000, display: "$1,000" },
          ]}
          caption="Vendor figures checked November to December 2026. First year totals are 12 times the monthly figure before setup fees."
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">What published sources say, with disagreement shown</caption>
            <thead><tr><th>Source</th><th>Figure</th><th>What it means</th></tr></thead>
            <tbody>
              <tr><td>Vendor pages read 23 to 28 Dec 2026</td><td>Affordable plans $49 to $1,000 a month</td><td>Listings, automation, starter tiers, profile care and managed help</td></tr>
              <tr><td>Ahrefs poll reported Nov 2026</td><td>Agencies about $1,819 local average, freelancers about $1,150, 42% charge $250 to $1,000</td><td>Poll of providers, not a quote; fuller scope than starter tiers</td></tr>
              <tr><td>Boostability own pages, Dec 2026</td><td>Professional from $600 on the price card, $1,200 in its FAQ</td><td>Same vendor disagrees with itself; confirm before you budget</td></tr>
              <tr><td>Agency rate cards read 22 Nov 2026</td><td>WebFX from $2,900, Searchbloom from $3,000</td><td>Full agency programmes, a different product from affordable tiers</td></tr>
            </tbody>
          </table>
        </div>
        <p className="copy-body">
          Sources disagree because they measure different things. A $49
          listings plan, a $299 starter tier and a $2,900 agency programme
          are not the same product. Compare exact monthly deliverables,
          contract length, setup fees, cancellation notice and what you
          keep if you leave, then compare price.
        </p>
        <InlineQuestions items={[
          { question: "Can ChatGPT do my SEO?", answer: "It can draft and outline. It cannot own your profile, check facts, publish fixes or earn reviews. Ask who reviews automated work." },
          { question: "What is the cheapest SEO tool available?", answer: "Search Console and Business Profile are free and cover the highest value basics. Master those before any subscription." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="near-me">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">LOCAL FIRST</span>
          <h2>Affordable SEO Services for Small Business <span>Near Me</span></h2>
          <p>
            Nearby help can know your streets and competitors. Remote
            published tiers can be clearer on scope and price. Either way,
            verify examples, exact monthly work and ownership. Location
            is not proof, and distance is not a defect.
          </p>
        </div></div>
        <GradientCards cols={4} items={[
          [Wallet, "Under $100 a month", "Listings or automation only. Do profile, reviews and service pages yourself, and inspect every automated article and link."],
          [MapPin, "$100 to $300 a month", "Starter fixes: audit, key pages, tracked keywords, profile basics. New content is usually excluded at this level."],
          [FileText, "$300 to $600 a month", "Profile care or first counted content and links. Check who writes, who reviews and where links come from."],
          [BadgeCheck, "$600 to $1,000 a month", "Ongoing fixes, regular content and clear reporting. Expect a written monthly plan and enquiry tracking."],
        ]} />
        <SplitPanel
          goodTitle="Affordable and useful signs"
          good={["Published price and counted monthly deliverables", "Month to month or short notice to cancel", "Work reported from accounts you own", "Recent articles and links you can inspect", "Calls and enquiries in the report"]}
          badTitle="Cheap and harmful signs"
          bad={["Guaranteed number one rankings or secret methods", "Backlink exchange or hundreds of submission links", "Unlimited keywords with no page or link counts", "Long contract with vague monthly activity", "Your profile, site or data held hostage"]}
        />
        <p className="copy-body">
          Google is plain about guarantees: no one can guarantee a number
          one ranking, and you are responsible for the actions of
          companies you hire. A cheap link or review scheme can cost far
          more than it saves, so read guarantee fine print before price.
        </p>
      </section>

      <section className="container section" id="audit">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">START WITH AN AUDIT</span>
          <h2>Affordable SEO <span>Audit Services</span></h2>
          <p>
            A counted audit is the safest first purchase: what is broken,
            which pages matter, what your profile is missing, and what to
            fix first. Starter tiers at $299 include an audit. Judge any
            audit by whether it names exact fixes, not scores alone.
          </p>
        </div></div>
        <div className="hub-two-cards copy-gap">
          <article className="glass hub-check-card">
            <h3>Worked Example: $80 a Month</h3>
            <p>Example only. An $80 budget is $960 a year. That buys listings or automation, not agency work. Spend it after the free routine: profile, reviews, service pages and Search Console every month.</p>
          </article>
          <article className="glass hub-check-card">
            <h3>Worked Example: $299 Starter Year</h3>
            <p>Example only. A $299 starter plan is $3,588 in a year. At $250 profit per customer it needs about 15 extra customers in a year, roughly two a month, before setup fees.</p>
          </article>
        </div>
        <InlineQuestions items={[
          { question: "Is SEO still worth it in 2027?", answer: "Yes if buyers search nearby or online. Profile, reviews and clear service pages matter across Google, Maps and AI answers." },
          { question: "Can a beginner do SEO?", answer: "Yes. Profile, reviews, service pages, titles and Search Console are the beginner routine. Hire help when time or competition outgrows it." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-cream" id="professional">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">WHEN TO STEP UP</span>
          <h2>Professional SEO Services <span>for Small Business</span></h2>
          <p>
            Professional help earns its fee when strategy, content and
            links must move together: agency help from $500, counted
            standard tiers at $599, managed programmes from $1,000. Step
            up when break-even maths says two or three extra customers a
            month cover the tier.
          </p>
        </div></div>
        <FlowSteps
          title="A safe affordable test"
          note="Ninety days, judged on enquiries"
          steps={[
            [ClipboardList, "Name the bottleneck", "Profile, pages, content, links or reporting"],
            [Wallet, "Pick the tier", "Match budget to counted scope, not the promise"],
            [Search, "Baseline first", "Calls, enquiries, Search Console and Analytics"],
            [BadgeCheck, "Check monthly work", "Pages, articles and links actually delivered"],
            [Compass, "Renew or stop", "Compare enquiries with cost before month four"],
          ]}
          caption="Affordable help earns renewal with delivered work and enquiries, not with ranking screenshots alone."
        />
        <GradientCards cols={3} items={[
          [ShieldCheck, "Best Affordable SEO Services", "Best is the tier that fixes your bottleneck with counted deliverables and a short exit."],
          [Building2, "Affordable SEO Company", "A company adds team depth. Verify recent work instead of trusting office count alone."],
          [Star, "Local SEO for Small Business", "Maps profile, reviews and service pages first when nearby customers pay the bills."],
        ]} />
      </section>

      <section className="container section" id="choose">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">CHOOSE WELL</span>
          <h2>How to Choose <span>Affordable SEO Services for Small Business</span></h2>
          <p>
            Ask every provider the same questions and compare written
            answers. Walk away from guaranteed rankings, secret methods
            and any plan that will not count monthly work.
          </p>
        </div></div>
        <ChecklistPanel title="Questions to ask before you hire" items={[
          "What exact work happens each month, counted in pages, articles, links or fixes?",
          "Who writes the content, who reviews it, and what is automated?",
          "Can I see recent articles and links made for a business like mine?",
          "What is the minimum term, cancellation notice and every setup or add-on fee?",
          "Do I own the domain, website, Analytics, Search Console and Business Profile?",
          "How will calls, enquiries and bookings be reported?",
          "What do I keep if I cancel, including pages, content and reports?",
          "What will you not do at this price?",
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="budget">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">FREE WORKING HELPER</span>
          <h2>Small Business SEO <span>Break-Even Helper</span></h2>
          <p>Match your budget and customer value to each published tier before you talk to a provider.</p>
        </div></div>
        <BudgetHelper />
      </section>

      <section className="container section" id="related" aria-label="Related guides">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">KEEP READING</span>
          <h2>Related <span>SEO Services Guides</span></h2>
          <p>Start with the hub, then compare affordable tiers and local plans.</p>
        </div></div>
        <div className="tool-related-grid">
          <Link to="/category/seo-services" className="glass hub-related-card"><Scale size={24} /><h3>SEO Services Hub</h3><p>Service types compared, sourced costs, red flags and questions to ask before you hire.</p><span className="text-link">Read the hub <ArrowRight size={15} /></span></Link>
          <Link to="/affordable-seo-services" className="glass hub-related-card"><Wallet size={24} /><h3>Affordable SEO Services</h3><p>Affordable tiers compared by counted pages, keywords, first year total and contract terms.</p><span className="text-link">Compare affordable tiers <ArrowRight size={15} /></span></Link>
          <Link to="/affordable-local-seo-services" className="glass hub-related-card"><MapPin size={24} /><h3>Affordable Local SEO Services</h3><p>Local budget tiers compared by published cost, exact work included and contract terms.</p><span className="text-link">Compare local tiers <ArrowRight size={15} /></span></Link>
          <Link to="/local-seo-for-home-services" className="glass hub-related-card"><Wrench size={24} /><h3>Local SEO for Home Services</h3><p>Map pack work for trades compared by cost per booked job and service area rules.</p><span className="text-link">Read the home services guide <ArrowRight size={15} /></span></Link>
        </div>
      </section>

      <section className="container section hv-light hv-light-sky" id="faq" aria-label="Frequently asked questions">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">QUESTIONS, ANSWERED</span>
          <h2>Affordable SEO Services for Small Business <span>FAQ</span></h2>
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
          <h2>Affordable SEO Services for Small Business<br /><span>Tier and Break-Even Comparison</span></h2>
          <p>Name your bottleneck, pick the tier that fixes it, and judge renewal on delivered work and enquiries.</p>
          <a href="#budget" className="button primary">Check Break-Even <ArrowRight size={18} /></a>
          <div className="cta-orbit" aria-hidden="true" />
        </div>
        <DisclosureNote />
      </section>
      <section className="container section"><div className="hub-section-head"><div><span className="section-eyebrow">COMPLETE GUIDE</span><h2>Affordable SEO for Small Businesses: What to Buy First</h2><p>Small businesses should buy profile accuracy, reviews, service pages and reporting before link packages. Percepture Launch starts at $3,000 a month on its pricing page updated 29 November 2026, which shows how wide the word affordable stretches. Compare exact monthly work, term and ownership at every price.</p></div></div></section>
      <MascotChat pageTitle="Affordable SEO Services for Small Business" summary="Affordable SEO services for small business compared by monthly price, exact work included, break-even customers and contract terms, with a budget helper." faqs={faqs} />
    </main>
  );
}
