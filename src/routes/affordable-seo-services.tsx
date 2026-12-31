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

// Primary keyword: affordable seo services. SaaSly USA does not sell SEO.
// Independent counted-scope guide. Prices are named vendor figures checked
// December 23 to 30, 2026, never from a search summary.
const faqs = [
  { question: "How much should SEO services cost?", answer: "Affordable published plans checked in December 2026 start at $99 a month for Ranked AI and $299 a month for counted starter tiers, with fuller affordable plans at $599 to $999. In the Ahrefs survey of 439 providers, the most common monthly fee was $501 to $1,000, agencies averaged $3,209 and freelancers $1,348. That survey is global, so use it as context, not a US quote." },
  { question: "What do affordable SEO services include?", answer: "A real affordable plan names counted monthly work: audit and fixes, pages optimized, keywords tracked, content pieces, links earned and reporting. The $299 starter tier from The Affordable SEO Services covers an audit, 5 to 8 keywords and on-page work on up to 5 pages, checked December 30, 2026. Vague ongoing optimization with no counts is not a plan." },
  { question: "Is it worth paying for SEO services?", answer: "Yes if customers search for what you sell, one customer is worth real money, and you can wait months for compounding results. It is a poor fit if you need customers next week, or if the plan promises guaranteed rankings. Judge renewal on delivered work and inquiries, not ranking screenshots." },
  { question: "Can I do SEO on my own for free?", answer: "Yes. Google Search Console is free, and a small local business can fix its Google Business Profile, earn reviews, improve page titles and copy, and check Search Console monthly. Under about $300 a month, that do-it-yourself routine plus a one-off audit often beats a thin retainer." },
  { question: "Can ChatGPT do my SEO?", answer: "ChatGPT can help with keyword ideas, outlines and first drafts. It cannot own your accounts, check facts about your business, publish fixes, earn links or take responsibility for strategy. Ask any provider what is automated, who reviews it, and what a human checks before it goes live." },
  { question: "Why is SEO so expensive?", answer: "Because real work takes skilled hours every month: strategy, technical fixes, pages, content, links and reporting. In the Ahrefs survey of 439 providers, agencies averaged $3,209 a month. Affordable plans cut scope to counted pages and keywords. Very cheap plans cut corners, automate heavily, or both." },
  { question: "Is SEO still a thing in 2027?", answer: "Yes. Search is splitting across Google, Maps, AI assistants and marketplaces, which makes accurate pages, reviews and local proof more valuable. The obsolete part is trick based SEO: bought reviews, spam links, spun pages and guaranteed rankings." },
  { question: "What has replaced SEO?", answer: "Nothing has replaced being findable and trustworthy where buyers look. AI answers changed the surface, so clear pages, real proof and accurate business data matter more. A provider selling a secret replacement for SEO is selling a story." },
  { question: "Is SEO going away with AI?", answer: "AI is replacing thin SEO, not real proof. It can draft and summarize, but it cannot earn reviews, fix your site, build trust or measure calls. Affordable plans should show exactly where AI helps and where a human is accountable." },
  { question: "What is the 80/20 rule in SEO?", answer: "A small share of work usually drives most results: the right service pages, clear titles, technical fixes that unblock crawling, reviews, and a few quality links. Affordable SEO works when the budget goes to that vital share first, not to long reports." },
  { question: "What is the golden rule of SEO?", answer: "Make pages that genuinely help the searcher, and make them easy for search engines to understand. Google says there are no secrets that automatically rank a site first, and no one can guarantee a number one ranking. Helpful pages plus honest promotion is the rule." },
  { question: "What are the top 5 SEO strategies?", answer: "Match each page to one search intent, fix technical blocks, publish useful service and guide pages, earn quality links and mentions, and keep local profile and reviews accurate. Measure inquiries in Search Console and Analytics, then repeat what works." },
  { question: "Is SEO difficult to learn?", answer: "The basics are learnable: intent, titles, headings, internal links, profile and reviews, and reading Search Console. Affordable help makes sense when competition, technical problems or your time outgrow that routine." },
  { question: "How long do affordable SEO services take?", answer: "Title and profile fixes can show early signals in weeks. Content, links and local proof usually need three to six months to judge. Any provider promising fast guaranteed rankings is a red flag, whatever the price." },
  { question: "Are affordable SEO services worth it for small businesses?", answer: "They can be, if the tier matches the bottleneck and the work is counted: $99 to test demand, $299 for starter pages and keywords, $599 to $999 when content and links must be included. Keep ownership of your domain, site, Analytics, Search Console and Business Profile." },
];

export const Route = createFileRoute("/affordable-seo-services")({
  head: () => ({
    ...pageHead(
      "Affordable SEO Services Compared 2027",
      "Compare affordable SEO services by published monthly price, counted pages and keywords, first year total, contract terms and red flags.",
      "/affordable-seo-services",
    ),
    scripts: [
      jsonLdScript(breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "SEO Services", path: "/category/seo-services" },
        { name: "Affordable SEO Services", path: "/affordable-seo-services" },
      ])),
      jsonLdScript(faqSchema(faqs)),
      jsonLdScript({
        "@context": "https://schema.org", "@type": "ItemList",
        name: "Affordable SEO services compared by published monthly price",
        itemListElement: [
          "Ranked AI from $99 a month",
          "SEOValley from $250 a month",
          "The Affordable SEO Services Starter $299 a month",
          "W3era from $499 a month",
          "The Affordable SEO Services Standard $599 a month",
          "Momentum by Morningscore $699 a month",
          "The Affordable SEO Services Premium $999 a month",
          "The HOTH managed SEO from $1,000 a month",
        ].map((name, i) => ({ "@type": "ListItem", position: i + 1, name })),
      }),
    ],
  }),
  component: AffordableSeoServices,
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
  { name: "Ranked AI", price: 99 },
  { name: "SEOValley from", price: 250 },
  { name: "Affordable SEO Starter", price: 299 },
  { name: "W3era from", price: 499 },
  { name: "Affordable SEO Standard", price: 599 },
  { name: "Momentum by Morningscore", price: 699 },
  { name: "Affordable SEO Premium", price: 999 },
  { name: "The HOTH managed from", price: 1000 },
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
      <h3 className="copy-widget-title">Affordable SEO Services Budget Helper</h3>
      <p>Enter your monthly budget and what one new customer is worth. The helper shows each published tier, its first year total, and how many extra customers a month would cover it. Prices checked December 23 to 30, 2026; confirm scope and current price with each provider.</p>
      <label>Monthly budget in dollars
        <input {...numericFieldProps(budgetText, setBudgetText)} /><NumericFieldNote text={budgetText} min={0} max={10000} />
      </label>
      <label>Value of one new customer in dollars
        <input {...numericFieldProps(valueText, setValueText)} /><NumericFieldNote text={valueText} min={1} max={100000} />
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
      <p className="tool-note">Worked check: at $150 per customer, a $300 budget needs 2 extra customers a month to break even. A $299 plan is $3,588 in a year and a $599 plan is $7,188, before setup fees and add-ons.</p>
    </div>
  );
}

function AffordableSeoServices() {
  return (
    <main className="page-vivid">
      <SampleHero
        breadcrumb={<nav className="hub-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><ArrowRight size={12} aria-hidden="true" /><Link to="/category/seo-services">SEO Services</Link><ArrowRight size={12} aria-hidden="true" /><span aria-current="page">Affordable SEO Services</span></nav>}
        eyebrow="Service Guide · 2027"
        title="Affordable SEO Services"
        subcopy="Affordable SEO compared by counted scope, so you can see what $99, $299, $599 and $999 a month actually buy in pages, keywords, content and links."
        primary={{ label: "Compare Published Tiers", href: "#best" }}
        secondary={{ label: "Check Your Budget", href: "#budget" }}
        trust={["Independent guide", "SaaSly USA does not sell SEO", "No affiliate links on this page"]}
        caption="Affordable means counted scope, not vague promises."
        chip={{ label: "Prices checked", detail: "Named vendors, December 2026" }}
      />
      <PageTools title="Affordable SEO Services" summary="Affordable SEO services compared by published monthly price, counted pages and keywords, first year total, contract terms and red flags, with a budget helper." pdfHref="/pdf/affordable-seo-services-guide.pdf" pdfLabel="Free PDF: Affordable SEO Guide" />

      <section className="container section" aria-label="The short answer">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE SHORT ANSWER</span>
          <h2>What Are <span>Affordable SEO Services?</span></h2>
          <p className="hub-direct-answer">
            Affordable SEO services are right sized monthly plans that fix
            pages, publish content and earn links at a published price.
            Plans checked in December 2026 run from $99 a month to test
            demand, through $299 counted starter tiers, to $999 fuller
            plans. SaaSly USA does not sell SEO; this guide helps you
            choose well.
          </p>
        </div></div>
        <ImageBand
          src="/pages/affordable-seo-services.webp"
          alt="Small American storefronts at twilight with glowing windows and rising search light trails"
          title="Buy counted work, not a ranking promise"
          text="Pages optimized, keywords tracked, articles published, links earned. If a plan will not count the monthly work, the low price tells you nothing."
          chips={["Counted monthly work", "Month to month first", "Accounts you own"]}
        />
        <nav className="hub-toc" aria-label="On this page">
          <a href="#best">Tiers Compared</a><a href="#cost">Cost</a>
          <a href="#packages">Packages</a><a href="#small-business">Small Business</a>
          <a href="#usa">USA Providers</a><a href="#choose">How to Choose</a>
          <a href="#budget">Budget Helper</a><a href="#related">Related Guides</a>
          <a href="#faq">FAQ</a>
        </nav>
        <div className="hub-problem-strip glass">
          <div><Wallet size={22} /><strong>Quotes from $99 to $3,000</strong><span>Compare counted scope, not the promise.</span></div>
          <div><TriangleAlert size={22} /><strong>Guaranteed ranking offers</strong><span>Google warns no one can guarantee number one.</span></div>
          <div><FileText size={22} /><strong>Reports with no work</strong><span>Ask which pages changed this month.</span></div>
          <div><Compass size={22} /><strong>Accounts you do not own</strong><span>Keep site, data and profile in your name.</span></div>
        </div>
      </section>

      <section className="container section hv-light hv-light-cream" id="best">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">COMPARE BEFORE YOU HIRE</span>
          <h2>Best <span>Affordable SEO Services</span> Compared</h2>
          <p>
            Best affordable depends on your bottleneck. A $99 plan tests
            demand. A $299 starter fixes a few key pages. Content and links
            usually need $599 and up. SaaSly USA has not bought these
            services and takes no affiliate fee on this page.
          </p>
        </div></div>
        <VividCarousel
          title="Affordable tiers on this page"
          caption="Published figures checked December 23 to 30, 2026. Confirm current price, scope, contract and cancellation with each provider before you pay."
          items={[
            { name: "Ranked AI", tag: "$99 a month", text: "Lowest published entry: 25 focus keywords, one article a week, on-page work and about four backlinks a month. Ask to see recent articles and links first." },
            { name: "SEOValley", tag: "From $250 a month", text: "Local plan for one location or a few services: 25 keywords, Business Profile, conversion tracking. Prices come by quote, so get yours in writing." },
            { name: "Affordable SEO Starter", tag: "$299 a month", text: "Audit, 5 to 8 keywords, on-page work on up to 5 pages, month to month with 30 days notice. No new content listed at this tier." },
            { name: "W3era", tag: "From $499 a month", text: "Detailed package list for up to 10 pages with audit, on-page work and link building. Ask about the 100 submission links before you sign." },
            { name: "Affordable SEO Standard", tag: "$599 a month", text: "Up to 10 pages, two content pieces, local SEO, 2 to 4 backlinks a month and a strategy call. The first tier where content and links are counted." },
            { name: "Momentum by Morningscore", tag: "$699 a month", text: "Flat done-for-you fixes, up to 10 articles a month and AI search tracking, cancel anytime. Link building is not included. It is the comparison site own service." },
            { name: "Affordable SEO Premium", tag: "$999 a month", text: "20 to 30 keywords, on-page work on up to 20 pages and 8 to 10 backlinks a month, month to month. For competitive or multi-location firms." },
            { name: "The HOTH", tag: "From $1,000 a month", text: "Managed campaign with a dedicated manager planning content, links and technical work. Ask for a written first three months plan at this price." },
          ]}
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">Affordable SEO services by published tier, counted work and watch outs</caption>
            <thead><tr><th>Published tier</th><th>Monthly figure</th><th>Counted work</th><th>Watch out</th><th>Source and date</th></tr></thead>
            <tbody>
              <tr><td>Ranked AI</td><td>$99 per website</td><td>25 keywords, 1 article a week, on-page work, about 4 backlinks</td><td>$99 must cover articles, links and optimization; inspect samples</td><td><a href="https://morningscore.io/best-affordable-seo-services-for-small-businesses/" rel="nofollow noopener" target="_blank">Morningscore comparison</a>, prices checked Dec 23, 2026</td></tr>
              <tr><td>SEOValley</td><td>From $250</td><td>25 keywords, Business Profile, conversion tracking, AI visibility</td><td>Quote based pricing; confirm contact and working hours</td><td>Morningscore comparison, checked Dec 23, 2026</td></tr>
              <tr><td>The Affordable SEO Services Starter</td><td>$299, month to month</td><td>Audit, 5 to 8 keywords, on-page work on up to 5 pages</td><td>No new content listed; 30 days notice to cancel</td><td><a href="https://theaffordableseoservices.com/on-page-seo-services/" rel="nofollow noopener" target="_blank">Vendor on-page page</a>, checked Dec 30, 2026</td></tr>
              <tr><td>W3era</td><td>From $499</td><td>Up to 10 pages, audit, on-page work, link building</td><td>100 submission links need explaining before you sign</td><td>Morningscore comparison, checked Dec 23, 2026</td></tr>
              <tr><td>The Affordable SEO Services Standard</td><td>$599, month to month</td><td>Up to 10 pages, 2 content pieces, local SEO, 2 to 4 backlinks, strategy call</td><td>Confirm link quality and who writes the content</td><td>Vendor pricing, checked Dec 30, 2026</td></tr>
              <tr><td>Momentum by Morningscore</td><td>$699 flat, cancel anytime</td><td>Technical fixes, up to 10 articles, content improvements, AI tracking</td><td>No link building; it is the comparison site own service</td><td>Morningscore comparison, checked Dec 23, 2026</td></tr>
              <tr><td>The Affordable SEO Services Premium</td><td>$999, month to month</td><td>20 to 30 keywords, up to 20 pages, 8 to 10 backlinks</td><td>At this level expect named pages and link examples</td><td>Vendor pricing, checked Dec 30, 2026</td></tr>
              <tr><td>The HOTH managed</td><td>From $1,000</td><td>Dedicated manager across content, links and technical work</td><td>Exact monthly output not published; get it in writing</td><td>Morningscore comparison, checked Dec 23, 2026</td></tr>
            </tbody>
          </table>
        </div>
        <InlineQuestions items={[
          { question: "How much should SEO services cost?", answer: "Affordable published plans run $99 to $999 a month, checked December 2026. The Ahrefs survey most common fee was $501 to $1,000." },
          { question: "Is it worth paying for SEO services?", answer: "Yes if buyers search for what you sell and you can wait months. Judge renewal on delivered work and inquiries." },
          { question: "Why is SEO so expensive?", answer: "Skilled monthly hours. Affordable plans cut scope to counted pages and keywords; very cheap plans cut corners." },
        ]} />
      </section>

      <section className="container section" id="cost">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">SOURCED COSTS</span>
          <h2>How Much Do <span>Affordable SEO Services</span> Cost?</h2>
          <p>
            Affordable tiers are published, which is their strength: you can
            compare before a sales call. The chart uses vendor figures
            checked December 23 to 30, 2026. A quote far above these tiers
            must name the extra work it buys.
          </p>
        </div></div>
        <BarChart
          title="Published affordable SEO tiers"
          note="Monthly, checked December 2026"
          rows={[
            { label: "Ranked AI", value: 99, display: "$99" },
            { label: "SEOValley from", value: 250, display: "$250" },
            { label: "Affordable SEO Starter", value: 299, display: "$299" },
            { label: "W3era from", value: 499, display: "$499" },
            { label: "Affordable SEO Standard", value: 599, display: "$599" },
            { label: "Momentum flat", value: 699, display: "$699" },
            { label: "Affordable SEO Premium", value: 999, display: "$999" },
            { label: "The HOTH managed from", value: 1000, display: "$1,000" },
          ]}
          caption="Vendor figures checked December 23 to 30, 2026. First year totals are 12 times the monthly figure before setup fees."
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">What published sources say, with disagreement shown</caption>
            <thead><tr><th>Source</th><th>Figure</th><th>What it means</th></tr></thead>
            <tbody>
              <tr><td>Morningscore comparison, prices checked Dec 23, 2026</td><td>Affordable services $99 to $1,000 a month</td><td>Seven published plans for small businesses, including its own $699 service</td></tr>
              <tr><td>Ahrefs survey of 439 SEO providers</td><td>Most common $501 to $1,000; agencies average $3,209; freelancers $1,348</td><td>Global survey, not a US quote; fuller scope than starter tiers</td></tr>
              <tr><td>The Affordable SEO Services vendor page, Dec 30, 2026</td><td>$299, $599 and $999, month to month, 30 days notice</td><td>One vendor rate card with counted pages, keywords and links</td></tr>
            </tbody>
          </table>
        </div>
        <p className="copy-body">
          Published sources differ because they measure different things. A $99
          test plan and a $3,209 average agency retainer are not the same
          product. Compare exact monthly deliverables, contract length,
          setup fees, cancellation notice and what you keep if you leave,
          then compare price.
        </p>
        <InlineQuestions items={[
          { question: "Can I do SEO on my own for free?", answer: "Yes. Search Console is free. Profile, reviews, titles and copy fixes often beat a thin retainer under $300 a month." },
          { question: "Can ChatGPT do my SEO?", answer: "It can draft and outline. It cannot own accounts, check facts, publish fixes or earn links. Ask who reviews its work." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="packages">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">PACKAGES, COUNTED</span>
          <h2>Affordable SEO Services <span>Packages</span></h2>
          <p>
            A package should read like a receipt before you pay: pages,
            keywords, content pieces, links and reports, counted every
            month. The tiers below show how scope grows with price.
          </p>
        </div></div>
        <GradientCards cols={4} items={[
          [Wallet, "Under $100 a month", "Test demand or do the basics yourself with free Google tools. Inspect every article and link a $99 plan makes."],
          [Search, "$100 to $300 a month", "Starter fixes: audit, a few key pages, tracked keywords, profile basics. New content is usually excluded."],
          [FileText, "$300 to $700 a month", "More pages and keywords, first counted content and links. Check who writes and where links come from."],
          [BadgeCheck, "$700 to $1,000 a month", "Ongoing fixes, regular content and clear reporting. Expect a written monthly plan at this level."],
        ]} />
        <SplitPanel
          goodTitle="Affordable and useful signs"
          good={["Published price and counted monthly deliverables", "Month to month or short notice to cancel", "Work reported from accounts you own", "Recent articles and links you can inspect", "Inquiries and calls in the report"]}
          badTitle="Cheap and harmful signs"
          bad={["Guaranteed number one rankings or secret methods", "Hundreds of submission links with no explanation", "Unlimited keywords with no page or link counts", "Long contract with vague monthly activity", "Your site, data or profile held hostage"]}
        />
        <p className="copy-body">
          Google is plain about guarantees: no one can guarantee a number
          one ranking, and you are responsible for the actions of companies
          you hire. A cheap link or review scheme can cost far more than
          it saves, so read guarantee fine print before the price.
        </p>
      </section>

      <section className="container section" id="small-business">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">SMALL BUSINESS ROUTE</span>
          <h2>Affordable SEO Services <span>for Small Businesses</span></h2>
          <p>
            A small business usually needs the vital share first: service
            pages that match search intent, technical fixes, reviews and a
            few quality links. Affordable work buys that share in counted
            monthly pieces.
          </p>
        </div></div>
        <div className="hub-two-cards copy-gap">
          <article className="glass hub-check-card">
            <h3>Worked Example: Starter Year</h3>
            <p>Example only. A $299 starter plan is $3,588 in a year. At $150 value per customer, it needs about 24 extra customers in a year, roughly 2 a month, to cover itself before setup fees.</p>
          </article>
          <article className="glass hub-check-card">
            <h3>Worked Example: Standard Year</h3>
            <p>Example only. A $599 standard plan is $7,188 in a year. At $150 per customer it needs 4 extra customers a month. Content and links must be visible every month at that price.</p>
          </article>
        </div>
        <InlineQuestions items={[
          { question: "What is the 80/20 rule in SEO?", answer: "Right pages, clear titles, technical unblocks, reviews and a few quality links drive most results. Spend there first." },
          { question: "Is SEO difficult to learn?", answer: "Basics are learnable. Hire affordable help when competition, technical problems or your time outgrow the routine." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-cream" id="usa">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">USA OR REMOTE</span>
          <h2>Affordable SEO Services <span>in the USA</span></h2>
          <p>
            A US provider may know your market and hours. A remote published
            tier may be cheaper and clearer on scope. Either way, verify
            examples, exact monthly work and ownership. Location is not
            proof, and distance is not a defect.
          </p>
        </div></div>
        <FlowSteps
          title="A safe affordable test"
          note="Ninety days, judged on inquiries"
          steps={[
            [ClipboardList, "Name the bottleneck", "Pages, content, links, profile or reporting"],
            [Wallet, "Pick the tier", "Match budget to counted scope, not the promise"],
            [Search, "Baseline first", "Inquiries, calls, Search Console and Analytics"],
            [BadgeCheck, "Check monthly work", "Pages, articles and links actually delivered"],
            [Compass, "Renew or stop", "Compare inquiries with cost before month four"],
          ]}
          caption="Affordable help earns renewal with delivered work and inquiries, not with ranking screenshots alone."
        />
        <GradientCards cols={3} items={[
          [ShieldCheck, "Best Affordable SEO Services", "Best is the tier that fixes your bottleneck with counted deliverables and a short exit."],
          [Building2, "Affordable SEO Company", "A company adds team depth. Verify recent work instead of trusting office count alone."],
          [MapPin, "Affordable SEO Near Me", "Nearby help can know your streets. Remote tiers can be clearer. Verify either the same way."],
        ]} />
      </section>

      <section className="container section" id="choose">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">CHOOSE WELL</span>
          <h2>How to Choose <span>Affordable SEO Services</span></h2>
          <p>
            Ask every provider the same questions and compare written
            answers. Walk away from guaranteed rankings, secret methods and
            any plan that will not count monthly work.
          </p>
        </div></div>
        <ChecklistPanel title="Questions to ask before you hire" items={[
          "What exact work happens each month, counted in pages, articles, links or fixes?",
          "Who writes the content, who reviews it, and what is automated?",
          "Can I see recent articles and links made for a business like mine?",
          "What is the minimum term, cancellation notice and every setup or add-on fee?",
          "Do I own the domain, website, Analytics, Search Console and Business Profile?",
          "How will inquiries, calls and bookings be reported?",
          "What do I keep if I cancel, including pages, content and reports?",
          "What will you not do at this price?",
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="budget">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">FREE WORKING HELPER</span>
          <h2>Affordable SEO Services <span>Budget Helper</span></h2>
          <p>Match your budget and customer value to each published tier before you talk to a provider.</p>
        </div></div>
        <BudgetHelper />
      </section>

      <section className="container section" id="related" aria-label="Related guides">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">KEEP READING</span>
          <h2>Related <span>SEO Services Guides</span></h2>
          <p>Start with the hub, then compare cheapest plans and affordable local tiers.</p>
        </div></div>
        <div className="tool-related-grid">
          <Link to="/category/seo-services" className="glass hub-related-card"><Scale size={24} /><h3>SEO Services Hub</h3><p>Service types compared, sourced costs, red flags and questions to ask before you hire.</p><span className="text-link">Read the hub <ArrowRight size={15} /></span></Link>
          <Link to="/cheapest-seo-services" className="glass hub-related-card"><Wallet size={24} /><h3>Cheapest SEO Services</h3><p>Lowest published plans compared by exact monthly work, contract terms and red flags.</p><span className="text-link">Compare cheapest plans <ArrowRight size={15} /></span></Link>
          <Link to="/affordable-local-seo-services" className="glass hub-related-card"><MapPin size={24} /><h3>Affordable Local SEO Services</h3><p>Local budget tiers compared by published cost, exact work included and contract terms.</p><span className="text-link">Compare local tiers <ArrowRight size={15} /></span></Link>
          <Link to="/seo-services-near-me" className="glass hub-related-card"><Building2 size={24} /><h3>SEO Services Near Me</h3><p>Nearby providers compared by type, published cost and exact monthly work.</p><span className="text-link">Compare nearby providers <ArrowRight size={15} /></span></Link>
        </div>
      </section>

      <section className="container section hv-light hv-light-sky" id="faq" aria-label="Frequently asked questions">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">QUESTIONS, ANSWERED</span>
          <h2>Affordable SEO Services <span>FAQ</span></h2>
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
          <h2>Affordable SEO Services<br /><span>Tier and Cost Comparison</span></h2>
          <p>Name your bottleneck, pick the tier that fixes it, and judge renewal on delivered work and inquiries.</p>
          <a href="#budget" className="button primary">Check Your Budget <ArrowRight size={18} /></a>
          <div className="cta-orbit" aria-hidden="true" />
        </div>
        <DisclosureNote />
      </section>
      <section className="container section"><div className="hub-section-head"><div><span className="section-eyebrow">HOW THIS GUIDE DIFFERS</span><h2>Affordable SEO Services: Price Bands First</h2><p>This guide compares the cheapest published bands and what narrow scope they buy. If you run a small business and need a buying order, use the small business guide linked below; here the job is judging whether a low price still includes real monthly work.</p></div></div></section>
      <MascotChat pageTitle="Affordable SEO Services" summary="Affordable SEO services compared by published monthly price, counted pages and keywords, first year total, contract terms and red flags, with a budget helper." faqs={faqs} />
    </main>
  );
}
