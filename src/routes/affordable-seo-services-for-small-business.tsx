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

// Primary keyword: affordable seo services for small business. SaaSly USA
// does not sell SEO. Independent budget guide. Prices are named vendor
// figures checked November to December 2026, never from a search summary.
const faqs = [
  { question: "How much should SEO cost for a small business?", answer: "December 2026 published plans start at $49 monthly for listings alone and $97 to $99 for automated or entry tiers, then counted starter work at $299, profile management at $499 and agency help from $500. For genuine monthly work, most small local firms should budget $300 to $1,000." },
  { question: "Is SEO still worth it in 2027?", answer: "Yes, when buyers search nearby or online for what you sell. Searching splits across Google, Maps and AI assistants now, raising the value of an accurate profile, reviews and clear service pages. Needing customers next week, or a plan promising guaranteed rankings, changes that answer." },
  { question: "Can ChatGPT do my SEO?", answer: "Drafting pages, outlines and review replies suits ChatGPT. Owning the Business Profile, verifying business facts, publishing fixes, earning reviews and carrying responsibility do not. Automated $97 plans publish at volume, so ask who reads every article before it reaches your site." },
  { question: "What is the cheapest SEO tool available?", answer: "Search Console and Business Profile cost nothing and cover the highest-value basics: indexing, queries, profile accuracy and reviews. Paid tools help later; master the free Google pair before buying any subscription." },
  { question: "Is it worth paying for SEO services?", answer: "Yes, when a new customer carries real value and three to six months of patience is possible. At $250 per customer, a $299 starter plan covers itself with about two extra customers monthly. Renewal should follow calls and inquiries, never ranking screenshots." },
  { question: "Can I do SEO on my own?", answer: "Yes. Below roughly $300 monthly, do it yourself first: finish the Business Profile, request reviews from happy customers, write clear service pages, fix titles and check Search Console monthly. That routine beats a thin retainer sending only reports." },
  { question: "What is replacing SEO?", answer: "Nothing has replaced being findable and trustworthy where buyers look. AI answers changed the surface, so accurate business data, genuine reviews and helpful pages matter more. Secret-replacement pitches are stories, not services." },
  { question: "Can a beginner do SEO?", answer: "Yes. Profile, reviews, service pages, titles, internal links and Search Console form the beginner routine. Hire budget help when competition, technical problems or your time outgrow it, keeping ownership of every account." },
  { question: "Is SEO being phased out?", answer: "No. Thin, trick-based SEO is disappearing: bought reviews, spam links, spun pages, guaranteed rankings. Helpful pages, accurate local data and genuine proof are what Google and AI assistants reward." },
  { question: "Is AI replacing SEO?", answer: "Thin SEO is being replaced, genuine proof is not. AI drafts and automates, yet cannot earn reviews, repair your site, build trust or measure calls. Ask automated plans what a human checks before content and links go live." },
  { question: "What are the top 3 SEO tools?", answer: "Search Console for queries and indexing, Business Profile for Maps and reviews, Analytics for inquiries: all three free. Add a paid keyword or audit tool only when that trio stops answering your questions." },
  { question: "Is SEO difficult to learn?", answer: "Basics take weeks to learn: search intent, titles, headings, internal links, profile, reviews and reading Search Console. Budget help makes sense when the market is competitive or your time outvalues the fee." },
  { question: "What are the best low-cost SEO services for small businesses?", answer: "Your bottleneck decides: listings from $49, automated content from $97, counted starter tiers at $299, profile management at $499, agency help from $500 monthly, checked December 2026. SaaSly USA has bought none of these and earns no affiliate fee here." },
  { question: "What's better than SEO?", answer: "Ads and referrals deliver customers faster. Compounding free inquiries come from SEO and the Google profile over time. Most small firms need reviews and referrals now, with affordable SEO building underneath." },
  { question: "What is the simplest SEO tool?", answer: "The Business Profile. Free, driving Maps calls, and keeping categories, services, photos, hours and reviews accurate is the simplest high-value weekly SEO work a small firm can do." },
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
  const [budgetText, setBudgetText] = useState("300"); const budget = parseNumericField(budgetText, 0, 10000);
  const [valueText, setValueText] = useState("250"); const value = parseNumericField(valueText, 1, 100000);
  const rows = useMemo(() => tiers.map((t) => ({
    ...t,
    year: t.price * 12,
    customers: Math.max(1, Math.ceil(t.price / Math.max(1, value))),
    fits: t.price <= budget,
  })), [budget, value]);
  return (
    <div className="glass copy-widget">
      <h3 className="copy-widget-title">Small Business SEO Break-Even Helper</h3>
      <p>Enter the monthly budget and the profit one new customer brings. Every published tier then shows its year-one total and the extra monthly customers needed to cover it. Prices were checked November to December 2026; reconfirm scope and today's figure.</p>
      <label>Monthly budget in dollars
        <input {...numericFieldProps(budgetText, setBudgetText)} /><NumericFieldNote text={budgetText} min={0} max={10000} />
      </label>
      <label>Profit from one new customer in dollars
        <input {...numericFieldProps(valueText, setValueText)} /><NumericFieldNote text={valueText} min={1} max={100000} />
      </label>
      <div className="hub-table-wrap">
        <table className="hub-table">
          <caption className="hub-table-caption">Each published tier weighed against budget and customer value</caption>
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
      <p className="tool-note">Check it: at $250 profit per customer, a $299 starter plan needs 2 extra customers monthly and a $599 plan needs 3. An $80 monthly budget totals $960 yearly, so one $250 customer covers roughly three months.</p>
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
        subcopy="What a small budget genuinely buys: $49 listings, $97 automation, $299 counted starter work, and the break-even customers behind each tier."
        primary={{ label: "Compare Published Tiers", href: "#best" }}
        secondary={{ label: "Check Break-Even", href: "#budget" }}
        trust={["Independent guide", "SaaSly USA does not sell SEO", "No affiliate links on this page"]}
        caption="Small budget, honest math, counted work."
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
          text="Profile, reviews and service pages come first; content and links earn budget once local basics stop leaking calls."
          chips={["Profile and reviews first", "Break-even math", "Accounts you own"]}
        />
        <nav className="hub-toc" aria-label="On this page">
          <a href="#best">Tiers Compared</a><a href="#cost">Cost</a>
          <a href="#near-me">Near Me</a><a href="#audit">Affordable Audit</a>
          <a href="#professional">Professional Help</a><a href="#choose">How to Choose</a>
          <a href="#budget">Break-Even Helper</a><a href="#related">Related Guides</a>
          <a href="#faq">FAQ</a>
        </nav>
        <div className="hub-problem-strip glass">
          <div><Wallet size={22} /><strong>Only $80 a month spare</strong><span>Free basics done well come first.</span></div>
          <div><TriangleAlert size={22} /><strong>Guaranteed ranking offers</strong><span>Google says nobody can guarantee the top spot.</span></div>
          <div><FileText size={22} /><strong>Articles nobody checked</strong><span>Ask who reads the automated content.</span></div>
          <div><Compass size={22} /><strong>Profile you do not own</strong><span>Profile, site and data belong in your name.</span></div>
        </div>
      </section>

      <section className="container section hv-light hv-light-cream" id="best">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">COMPARE BEFORE YOU HIRE</span>
          <h2>Best <span>Affordable SEO Services for Small Business</span></h2>
          <p>
            The bottleneck picks the tier: listings repair directories, automation publishes volume, a $299 starter fixes key pages and agency help from $500 adds strategy. SaaSly USA has bought none of these services and earns no affiliate fee here.
          </p>
        </div></div>
        <VividCarousel
          title="Small business tiers on this page"
          caption="Figures below were checked November to December 2026. Reconfirm today's price, scope, term and cancellation route before paying."
          items={[
            { name: "Boostability Listings", tag: "From $49 a month", text: "Directory listings for a single location: useful hygiene, not SEO alone, with no written pages, links or strategist included." },
            { name: "Distribb Pro", tag: "$97 a month", text: "Automated articles plus backlink exchange at volume. Ask who reads each piece and whether exchange links belong on your main site." },
            { name: "Ranked AI", tag: "$99 a month", text: "25 focus keywords, weekly articles, on-page work and roughly four backlinks monthly. Inspect recent articles and links first." },
            { name: "Boostability Starter", tag: "$299 to $499 a month", text: "Standardized local program covering listings, audit, on-page basics and reporting; written pages and earned links stay excluded." },
            { name: "Affordable SEO Starter", tag: "$299 a month", text: "Audit, 5 to 8 keywords and on-page work across up to 5 pages, rolling monthly with 30 days notice; no new content listed." },
            { name: "Whitespark Profile Plan", tag: "$499 a month", text: "Complete Business Profile management: posts, reviews and profile care, strong when Maps calls are the lifeline." },
            { name: "Thrive Small Business", tag: "From $500 a month", text: "Agency help on rolling terms, local SEO $500 to $1,500: the step up when strategy and content must be included." },
            { name: "Affordable SEO Standard", tag: "$599 a month", text: "Up to 10 pages, two content pieces, local SEO and 2 to 4 backlinks monthly: the first tier counting content and links." },
          ]}
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">Small business tiers by published price, counted work and catches</caption>
            <thead><tr><th>Published tier</th><th>Monthly figure</th><th>Counted work</th><th>Watch out</th><th>Source and date</th></tr></thead>
            <tbody>
              <tr><td>Boostability Listings</td><td>From $49</td><td>Directory listings covering one location</td><td>Listings alone never rank service pages</td><td>Vendor pricing read Nov 22 to Dec 28, 2026</td></tr>
              <tr><td>Distribb Pro</td><td>$97</td><td>30 automated articles, link exchange, profile posts</td><td>Exchange links and unchecked articles carry real risk</td><td>Vendor pricing via reviews, Dec 1 to 26, 2026</td></tr>
              <tr><td>Ranked AI</td><td>$99 per website</td><td>25 keywords, weekly article, on-page work, about 4 backlinks</td><td>$99 must stretch across articles, links and optimization; inspect samples</td><td>Vendor pages checked Dec 28, 2026</td></tr>
              <tr><td>Boostability Local Search Starter</td><td>$299 to $499</td><td>Listings, audit, on-page basics and reporting</td><td>Written pages, earned links and strategist excluded</td><td>Vendor pricing read Oct to Dec 2026</td></tr>
              <tr><td>The Affordable SEO Services Starter</td><td>$299, month to month</td><td>Audit, 5 to 8 keywords, on-page work across up to 5 pages</td><td>New content unlisted; 30 days notice to cancel</td><td>Vendor pages checked Dec 23 to 30, 2026</td></tr>
              <tr><td>Whitespark profile plan</td><td>$499</td><td>Profile management covering posts and reviews</td><td>Profile only; website pages still need work</td><td>Vendor pages checked Dec 23, 2026</td></tr>
              <tr><td>Thrive small business</td><td>From $500, month to month</td><td>Agency local SEO inside a $500 to $1,500 local range</td><td>Monthly output set by quote; get it written down</td><td>Vendor site read Nov 22, 2026</td></tr>
              <tr><td>The Affordable SEO Services Standard</td><td>$599, month to month</td><td>Up to 10 pages, 2 content pieces, local SEO, 2 to 4 backlinks monthly</td><td>Verify link quality and who writes content</td><td>Vendor pages checked Dec 23 to 30, 2026</td></tr>
              <tr><td>The HOTH managed</td><td>From $1,000</td><td>Dedicated manager spanning content, links and technical work</td><td>Step-up tier; exact output unpublished</td><td>Vendor site read Nov 22, 2026</td></tr>
            </tbody>
          </table>
        </div>
        <InlineQuestions items={[
          { question: "How much should SEO cost for a small business?", answer: "Listings from $49, automation $97 to $99, counted starter work $299, profile care $499 and agency help from $500 monthly, checked December 2026." },
          { question: "Is it worth paying for SEO services?", answer: "Yes, when one customer carries real value and months of patience exist. At $250 per customer, $299 needs about two extra customers monthly." },
          { question: "Can I do SEO on my own?", answer: "Yes: below about $300 monthly, profile, reviews, service pages and Search Console done yourself beat a thin retainer." },
        ]} />
      </section>

      <section className="container section" id="cost">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">SOURCED COSTS</span>
          <h2>How Much Do <span>Affordable SEO Services for Small Business</span> Cost?</h2>
          <p>
            Published tiers hand small firms an advantage: comparison before any sales call. This chart plots vendor figures checked November to December 2026, and quotes far above these tiers must name the extra work bought.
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
          caption="Vendor figures checked November to December 2026; year-one totals run 12 times the monthly figure before setup fees."
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">Published sources side by side, disagreements visible</caption>
            <thead><tr><th>Source</th><th>Figure</th><th>What it means</th></tr></thead>
            <tbody>
              <tr><td>Vendor pages checked Dec 23 to 28, 2026</td><td>Affordable plans from $49 to $1,000 monthly</td><td>Listings, automation, starter tiers, profile care, managed help</td></tr>
              <tr><td>Ahrefs poll reported Nov 2026</td><td>Agency local average about $1,819, freelancers about $1,150, 42% charging $250 to $1,000</td><td>Provider poll rather than a quote; fuller scope than starter tiers</td></tr>
              <tr><td>Boostability own pages, Dec 2026</td><td>Professional from $600 on the price card yet $1,200 in its FAQ</td><td>One vendor contradicting itself; confirm before budgeting</td></tr>
              <tr><td>Agency rate cards read Nov 22, 2026</td><td>WebFX from $2,900 and Searchbloom from $3,000</td><td>Full agency programs: a different product from affordable tiers</td></tr>
            </tbody>
          </table>
        </div>
        <p className="copy-body">
          Disagreement reflects different products: a $49 listings plan, a $299 starter tier and a $2,900 agency program are not interchangeable. Compare counted monthly deliverables, term length, setup fees, notice period and what stays yours on exit, then compare price.
        </p>
        <InlineQuestions items={[
          { question: "Can ChatGPT do my SEO?", answer: "Drafting and outlining, yes; owning the profile, checking facts, publishing fixes or earning reviews, no. Ask who reviews automated work." },
          { question: "What is the cheapest SEO tool available?", answer: "Search Console plus Business Profile are free and cover the highest-value basics; master both before subscribing anywhere." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="near-me">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">LOCAL FIRST</span>
          <h2>Affordable SEO Services for Small Business <span>Near Me</span></h2>
          <p>
            Nearby help may know your streets and rivals, while remote published tiers can be clearer on scope and price. Either route needs verified examples, counted monthly work and ownership. Location proves nothing; distance is no defect.
          </p>
        </div></div>
        <GradientCards cols={4} items={[
          [Wallet, "Under $100 a month", "Listings or automation alone; handle profile, reviews and service pages yourself and inspect every automated article and link."],
          [MapPin, "$100 to $300 a month", "Starter fixes covering audit, key pages, tracked keywords and profile basics; new content usually sits outside this level."],
          [FileText, "$300 to $600 a month", "Profile care or the first counted content and links; check authorship, review process and link sources."],
          [BadgeCheck, "$600 to $1,000 a month", "Ongoing fixes, regular content and clear reporting, with a written monthly plan and inquiry tracking expected."],
        ]} />
        <SplitPanel
          goodTitle="Affordable and useful signs"
          good={["Published price and counted monthly deliverables", "Month to month or short notice to cancel", "Work reported from accounts you own", "Recent articles and links you can inspect", "Calls and inquiries in the report"]}
          badTitle="Cheap and harmful signs"
          bad={["Guaranteed number one rankings or secret methods", "Backlink exchange or hundreds of submission links", "Unlimited keywords with no page or link counts", "Long contract with vague monthly activity", "Your profile, site or data held hostage"]}
        />
        <p className="copy-body">
          Google is blunt on guarantees: nobody can guarantee the top ranking, and hired companies' actions remain your responsibility. Cheap link or review schemes can cost far more than they save, so read guarantee fine print before price.
        </p>
      </section>

      <section className="container section" id="audit">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">START WITH AN AUDIT</span>
          <h2>Affordable SEO <span>Audit Services</span></h2>
          <p>
            A counted audit is the safest first buy: what is broken, which pages matter, what the profile lacks and what gets fixed first. Starter tiers at $299 include one; judge audits by named fixes, never scores alone.
          </p>
        </div></div>
        <div className="hub-two-cards copy-gap">
          <article className="glass hub-check-card">
            <h3>Worked Example: $80 a Month</h3>
            <p>Illustration only: $80 monthly totals $960 yearly, buying listings or automation rather than agency work. Spend it after the free routine of profile, reviews, service pages and monthly Search Console checks.</p>
          </article>
          <article className="glass hub-check-card">
            <h3>Worked Example: $299 Starter Year</h3>
            <p>Illustration only: a $299 starter plan reaches $3,588 across a year. At $250 profit per customer it needs about 15 extra customers yearly, roughly two monthly, before setup fees.</p>
          </article>
        </div>
        <InlineQuestions items={[
          { question: "Is SEO still worth it in 2027?", answer: "Yes, when buyers search nearby or online; profile, reviews and clear service pages matter across Google, Maps and AI answers." },
          { question: "Can a beginner do SEO?", answer: "Yes: profile, reviews, service pages, titles and Search Console form the beginner routine, with help hired once time or competition outgrows it." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-cream" id="professional">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">WHEN TO STEP UP</span>
          <h2>Professional SEO Services <span>for Small Business</span></h2>
          <p>
            Professional help earns its fee once strategy, content and links must move together: agency help from $500, counted standard tiers at $599, managed programs from $1,000. Step up when break-even math shows two or three extra monthly customers covering the tier.
          </p>
        </div></div>
        <FlowSteps
          title="A safe affordable test"
          note="Ninety days, judged on inquiries"
          steps={[
            [ClipboardList, "Name the bottleneck", "Profile, pages, content, links or reporting"],
            [Wallet, "Pick the tier", "Fit budget to counted scope, not the promise"],
            [Search, "Baseline first", "Calls, inquiries, Search Console and Analytics"],
            [BadgeCheck, "Check monthly work", "Pages, articles and links actually delivered"],
            [Compass, "Renew or stop", "Compare inquiries with cost before month four"],
          ]}
          caption="Renewal follows delivered work and inquiries, never ranking screenshots alone."
        />
        <GradientCards cols={3} items={[
          [ShieldCheck, "Best Affordable SEO Services", "Best means the tier fixing your bottleneck with counted deliverables and a short exit."],
          [Building2, "Affordable SEO Company", "Team depth comes with a company; verify recent work rather than trusting office count."],
          [Star, "Local SEO for Small Business", "Profile, reviews and service pages first when nearby customers pay the bills."],
        ]} />
      </section>

      <section className="container section" id="choose">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">CHOOSE WELL</span>
          <h2>How to Choose <span>Affordable SEO Services for Small Business</span></h2>
          <p>
            Put identical questions to every provider and compare written replies. Guaranteed rankings, secret methods and plans refusing to count monthly work all end the conversation.
          </p>
        </div></div>
        <ChecklistPanel title="Questions to ask before you hire" items={[
          "Which counted items land monthly: pages, articles, links, fixes?",
          "Who writes content, who reviews it and which parts are automated?",
          "Show recent articles and links produced for a business like mine.",
          "State the minimum term, notice period and every setup or add-on charge.",
          "Will domain, website, Analytics, Search Console and Business Profile sit in my name?",
          "How are calls, inquiries and bookings reported each month?",
          "On cancellation, which pages, content and reports remain mine?",
          "What will you not do at this price?",
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="budget">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">FREE WORKING HELPER</span>
          <h2>Small Business SEO <span>Break-Even Helper</span></h2>
          <p>Weigh budget and customer value against every published tier before speaking to a provider.</p>
        </div></div>
        <BudgetHelper />
      </section>

      <section className="container section" id="related" aria-label="Related guides">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">KEEP READING</span>
          <h2>Related <span>SEO Services Guides</span></h2>
          <p>Weigh affordable tiers, local plans and small business packages.</p>
        </div></div>
        <div className="tool-related-grid">
          <Link to="/seo-services-small-business" className="glass hub-related-card"><Scale size={24} /><h3>SEO Services Small Business</h3><p>Small business tiers compared by monthly cost, counted work and contract length.</p><span className="text-link">Compare small business tiers <ArrowRight size={15} /></span></Link>
          <Link to="/affordable-seo-services" className="glass hub-related-card"><Wallet size={24} /><h3>Affordable SEO Services</h3><p>Affordable tiers compared by counted pages, keywords, first year total and contract terms.</p><span className="text-link">Compare affordable tiers <ArrowRight size={15} /></span></Link>
          <Link to="/affordable-local-seo-services" className="glass hub-related-card"><MapPin size={24} /><h3>Affordable Local SEO Services</h3><p>Local budget tiers judged on published cost, counted work and terms.</p><span className="text-link">Compare local tiers <ArrowRight size={15} /></span></Link>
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
          <p>Pin down the bottleneck, choose the tier fixing it, and let delivered work plus inquiries decide renewal.</p>
          <a href="#budget" className="button primary">Check Break-Even <ArrowRight size={18} /></a>
          <div className="cta-orbit" aria-hidden="true" />
        </div>
        <DisclosureNote />
      </section>
      <section className="container section"><div className="hub-section-head"><div><span className="section-eyebrow">COMPLETE GUIDE</span><h2>Affordable SEO for Small Businesses: What to Buy First</h2><p>Profile accuracy, reviews, service pages and reporting should come before link packages for a small firm. Percepture Launch starts at $3,000 monthly on its pricing page updated November 29, 2026, showing how far the word affordable stretches. At every price, compare counted monthly work, term and ownership.</p></div></div></section>
      <MascotChat pageTitle="Affordable SEO Services for Small Business" summary="Affordable SEO services for small business compared by monthly price, exact work included, break-even customers and contract terms, with a budget helper." faqs={faqs} />
    </main>
  );
}
