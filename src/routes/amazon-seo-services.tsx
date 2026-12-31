import { createFileRoute, Link } from "@tanstack/react-router";
import { numericFieldProps, parseNumericField } from "@/lib/numeric-field";
import { NumericFieldNote } from "@/components/saasly/numeric-note";
import { useMemo, useState } from "react";
import {
  ArrowRight, BadgeCheck, ClipboardList, Compass, FileText, Package,
  Scale, Search, ShieldCheck, ShoppingCart, Store, TriangleAlert, Wallet,
} from "lucide-react";
import { SampleHero } from "@/components/saasly/hero";
import { ImageBand } from "@/components/saasly/home-visuals";
import {
  BarChart, ChecklistPanel, FlowSteps, GradientCards, SplitPanel, VividCarousel,
} from "@/components/saasly/page-visuals";
import { MascotChat, PageTools } from "@/components/saasly/value-stack";
import { DisclosureNote } from "@/components/saasly/site";
import { breadcrumbSchema, faqSchema, jsonLdScript, pageHead } from "@/lib/catalog";

// Primary keyword: amazon seo services. SaaSly USA does not sell Amazon
// SEO. Independent buying guide. Prices are named vendor and guide
// figures checked December 2026.
const faqs = [
  { question: "How much does Amazon SEO cost?", answer: "Published prices split by model. Listing copy runs $99 per product at eStore Factory and $50 to $200 freelance. WebFX monthly plans run $1,350 for up to 15 child ASINs to $4,775 for up to 50, plus an initial fee. Olifant Digital full service starts at $2,000 a month." },
  { question: "What do Amazon SEO services include?", answer: "Keyword research, title and Item Highlights within Amazon limits, bullet points, description or A+ Content, backend search terms, image and Brand Store checks, indexing validation, Search Query Performance reporting, and a handoff between PPC search terms and organic terms." },
  { question: "Does Amazon use SEO?", answer: "Yes. Amazon search matches listing text and attributes to shopper queries, then weighs how well the offer converts. Relevant keywords get a product considered. Price, reviews, stock, delivery and conversion decide whether it holds a strong position." },
  { question: "Is it worth paying for SEO services?", answer: "Yes when listings get impressions but weak clicks or conversion, the catalog is large enough to spread the fee, and break even units are realistic. It is not worth it when the product, price or reviews are the real problem." },
  { question: "How to do Amazon SEO?", answer: "Mine shopper queries from Brand Analytics and ads, place the main phrase in a 75 character title, use Item Highlights for detail, write five factual bullets, fill backend search terms under 250 bytes with synonyms, fix images and attributes, then measure indexing and conversion." },
  { question: "Can I run my own SEO?", answer: "Yes for a small catalog. Amazon gives sellers Search Query Performance and Product Opportunity Explorer data. You still need time for keyword research, compliant copy, image briefs and weekly checks. Agencies earn their fee on scale and testing discipline." },
  { question: "How long do Amazon SEO services take?", answer: "Indexing and listing fixes can show within days to weeks. Rank and conversion movement needs sales data on the new version, so judge a provider over a quarter, not a week. Guaranteed page one dates are a red flag." },
  { question: "How do I choose Amazon SEO services?", answer: "Ask how they validate indexing, which Search Query Performance numbers they report, how PPC terms feed backend terms, who writes copy, what is counted each month, and whether you keep Seller Central control and raw exports at exit." },
  { question: "What is the best SEO tool for Amazon?", answer: "Start with Amazon Brand Analytics, because Search Query Performance is Amazon own query data. Third party tools add reverse ASIN and rank tracking. A tool without execution time only produces reports, so budget the work, not just the subscription." },
  { question: "What are the most searched keywords on Amazon?", answer: "They change by category and season, so a generic list is useless. Use Search Query Performance for your ASINs and Product Opportunity Explorer for category demand, then target queries where your product can convert, not only the biggest terms." },
  { question: "Is AI replacing SEO?", answer: "AI shopping assistants change how shoppers ask, not whether listings must be accurate. Structured attributes, clear bullets and A+ Content help both Amazon search and AI answers describe your product correctly." },
  { question: "Can ChatGPT do my SEO?", answer: "AI can draft copy, but unchecked drafts stuff keywords, invent claims and break title and bullet rules. A human must check every field against Amazon limits, your product facts and prohibited claims before publishing." },
  { question: "How much does Amazon take from a $100 sale?", answer: "It depends on category referral fee, FBA fulfillment, storage and advertising. There is no single percentage. Model your own ASIN in Seller Central revenue calculator before judging whether an SEO retainer can pay." },
  { question: "How do affordable Amazon SEO services and professional Amazon SEO services compare?", answer: "Affordable usually means per product copy for a few ASINs. Professional retainers add keyword tracking, testing, PPC handoff and catalog monitoring. Compare cost per ASIN per month and counted deliverables, not the label." },
  { question: "What should an Amazon SEO report show?", answer: "Impressions, clicks, cart adds and purchases by query from Search Query Performance, organic rank for target terms, conversion by ASIN, indexing fixes, work completed and next tests. Screenshots of rank alone prove very little." },
];

export const Route = createFileRoute("/amazon-seo-services")({
  head: () => ({
    ...pageHead(
      "Amazon SEO Services Cost and Companies 2027",
      "Amazon SEO services compared by company, per ASIN cost and monthly plans, with indexing, conversion and ownership checks before you hire.",
      "/amazon-seo-services",
    ),
    scripts: [
      jsonLdScript(breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "SEO Services", path: "/category/seo-services" },
        { name: "Amazon SEO Services", path: "/amazon-seo-services" },
      ])),
      jsonLdScript(faqSchema(faqs)),
      jsonLdScript({
        "@context": "https://schema.org", "@type": "ItemList",
        name: "Amazon SEO options by published price",
        itemListElement: [
          "eStore Factory listing copy $99 per product",
          "WebFX Bronze $1,875 initial then $1,350 a month up to 15 child ASINs",
          "Olifant Digital full service from $2,000 a month, consulting $250 an hour",
          "WebFX Silver $3,875 initial then $2,825 a month up to 30 child ASINs",
          "WebFX Gold $6,025 initial then $4,775 a month up to 50 child ASINs",
        ].map((name, i) => ({ "@type": "ListItem", position: i + 1, name })),
      }),
    ],
  }),
  component: AmazonSeo,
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

function CostHelper() {
  const [retainerText, setRetainerText] = useState("1350"); const retainer = parseNumericField(retainerText, 50, 100000);
  const [asinsText, setAsinsText] = useState("15"); const asins = parseNumericField(asinsText, 1, 10000, { integer: true });
  const [profitText, setProfitText] = useState("15"); const profit = parseNumericField(profitText, 1, 100000);
  const rows = useMemo(() => ({
    perAsin: Math.round(retainer / Math.max(1, asins)),
    units: Math.ceil(retainer / Math.max(1, profit)),
    yearly: retainer * 12,
  }), [retainer, asins, profit]);
  return (
    <div className="glass copy-widget">
      <h3 className="copy-widget-title">Amazon SEO Break Even Helper</h3>
      <p>Enter a monthly fee, how many ASINs it covers and profit per unit after Amazon fees and ads. The helper counts cost per ASIN and extra units needed. It does not predict rank or sales.</p>
      <label>Monthly fee ($)
        <input {...numericFieldProps(retainerText, setRetainerText)} /><NumericFieldNote text={retainerText} min={50} max={100000} />
      </label>
      <label>ASINs covered
        <input {...numericFieldProps(asinsText, setAsinsText, { integer: true })} /><NumericFieldNote text={asinsText} min={1} max={10000} integer />
      </label>
      <label>Profit per unit ($)
        <input {...numericFieldProps(profitText, setProfitText)} /><NumericFieldNote text={profitText} min={1} max={100000} />
      </label>
      <div className="hub-table-wrap">
        <table className="hub-table">
          <caption className="hub-table-caption">Your break even estimate</caption>
          <thead><tr><th>Line</th><th>Estimate</th></tr></thead>
          <tbody>
            <tr><td>Cost per ASIN each month</td><td>${rows.perAsin.toLocaleString("en-US")}</td></tr>
            <tr><td>Extra units needed each month</td><td>{rows.units.toLocaleString("en-US")}</td></tr>
            <tr><td>Fee each year before initial charges</td><td>${rows.yearly.toLocaleString("en-US")}</td></tr>
          </tbody>
        </table>
      </div>
      <p className="tool-note">Worked check: $1,350 a month across 15 ASINs is $90 per ASIN each month. At $15 profit a unit it needs 90 extra units a month and costs $16,200 a year before the initial fee. Ten ASINs at $99 copy each cost $990 once.</p>
    </div>
  );
}

function AmazonSeo() {
  return (
    <main className="page-vivid">
      <SampleHero
        breadcrumb={<nav className="hub-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><ArrowRight size={12} aria-hidden="true" /><span aria-current="page">Amazon SEO Services</span></nav>}
        eyebrow="Service Guide · 2027"
        title="Amazon SEO Services"
        subcopy="Companies, per ASIN cost and the indexing, conversion and ownership checks that decide whether listings earn their fee."
        primary={{ label: "Compare Companies", href: "#company" }}
        secondary={{ label: "Check Break Even", href: "#budget" }}
        trust={["Independent guide", "SaaSly USA does not sell Amazon SEO", "No affiliate links on this page"]}
        caption="Found in search, chosen on the page, measured in Seller Central."
        chip={{ label: "Prices checked", detail: "Named sources, Dec 2026" }}
      />
      <PageTools title="Amazon SEO Services" summary="Amazon SEO services compared by company, per ASIN cost and monthly plans, with indexing, conversion and ownership checks before you hire." pdfHref="/pdf/amazon-seo-services-guide.pdf" pdfLabel="Free PDF: Amazon SEO Guide" />

      <section className="container section" aria-label="The short answer">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE SHORT ANSWER</span>
          <h2>What Are <span>Amazon SEO Services?</span></h2>
          <p className="hub-direct-answer">
            Amazon SEO services improve how product listings rank in
            Amazon search and how well they convert shoppers.
            Providers research keywords, rewrite titles, bullets,
            A+ Content and backend search terms, fix indexing and
            catalog errors, and report query level impressions,
            clicks and purchases from Seller Central data.
           Listing copy starts at $99 a product, while full-service monthly management starts at $2,000 at Olifant Digital.</p>
        </div></div>
        <ImageBand
          src="/pages/amazon-seo-services.webp"
          alt="Amazon product listing card beside a bar chart of monthly Amazon SEO plan prices"
          title="Rank is rented until conversion holds it"
          text="Keywords get the click considered. Offer, reviews and stock keep the position."
          chips={["75 character titles", "Backend terms under 250 bytes", "Query level reporting"]}
        />
        <nav className="hub-toc" aria-label="On this page">
          <a href="#company">Companies</a><a href="#cost">Cost</a>
          <a href="#included">What Is Included</a><a href="#rules">Listing Rules</a>
          <a href="#choose">How to Choose</a><a href="#budget">Break Even Helper</a>
          <a href="#related">Related Guides</a><a href="#faq">FAQ</a>
        </nav>
        <div className="hub-problem-strip glass">
          <div><TriangleAlert size={22} /><strong>Guaranteed page one</strong><span>Nobody controls Amazon search.</span></div>
          <div><ShieldCheck size={22} /><strong>Review tactics</strong><span>Manipulation risks the account.</span></div>
          <div><Search size={22} /><strong>Keywords, no conversion</strong><span>Clicks without sales decay.</span></div>
          <div><Wallet size={22} /><strong>Agency owns access</strong><span>Exports and data held hostage.</span></div>
        </div>
      </section>

      <section className="container section hv-light hv-light-cream" id="company">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">COMPARE BEFORE YOU HIRE</span>
          <h2>Best <span>Amazon SEO Services</span> Companies Compared</h2>
          <p>
            Amazon only agencies bundle SEO with PPC and catalog
            work. General agencies publish tiered plans by ASIN
            count. Per product copy suits a few hero listings.
            SaaSly USA has not bought these services and earns
            nothing from naming them.
          </p>
        </div></div>
        <VividCarousel
          title="Amazon SEO options on this page"
          caption="Published prices checked December 2026 from named vendor and guide sources. Confirm ASIN count, initial fees and reporting before you pay."
          items={[
            { name: "WebFX", tag: "From $1,350 a month", text: "Tiered plans for 15, 30 or 50 child ASINs, plus an initial investment." },
            { name: "Olifant Digital", tag: "From $2,000 a month", text: "Amazon only full service, month to month, no percent of ad spend." },
            { name: "Thrive Agency", tag: "Projects from $1,000", text: "Amazon listing work inside a wider digital program. Confirm Amazon scope." },
            { name: "Growisto", tag: "Price on request", text: "Multi marketplace catalog optimization, A+ Content and AI readiness." },
            { name: "eStore Factory", tag: "$99 per product", text: "Per product listing copy. Check research depth and revision terms." },
            { name: "Freelance Listing Writers", tag: "$50 to $200 a listing", text: "Fast copy for hero ASINs. Quality and follow up measurement vary." },
            { name: "Clutch Amazon Directory", tag: "Compare minimums", text: "Directory for verified reviews, budgets and Amazon SEO rankings." },
            { name: "50Pros Agency List", tag: "Shortlist only", text: "Top agency list with minimums. A list position is not proof of results." },
          ]}
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">Companies by published price and watch outs</caption>
            <thead><tr><th>Company</th><th>Published price</th><th>Strength</th><th>Watch out</th><th>Source and date</th></tr></thead>
            <tbody>
              <tr><td>WebFX</td><td>$1,350 to $4,775/mo plus $1,875 to $6,025 initial</td><td>Full tier table by ASIN count</td><td>General agency, ask for Amazon cases</td><td><a href="https://www.webfx.com/amazon/services/amazon-seo-listing-optimization-service/" className="text-link">WebFX Amazon SEO service page</a>, checked Dec 30, 2026</td></tr>
              <tr><td>Olifant Digital</td><td>Full service from $2,000/mo; consulting $250/hr</td><td>Amazon only, month to month</td><td>SEO bundled, no cheap SEO only plan</td><td>Vendor pricing, Nov 2026</td></tr>
              <tr><td>Thrive Agency</td><td>Projects from $1,000; hourly $100 to $149</td><td>Amazon plus web program</td><td>$500/mo figure is general SEO, not Amazon</td><td>Directory reads, Dec 2026</td></tr>
              <tr><td>eStore Factory</td><td>$99 per product</td><td>Clear per product copy price</td><td>Research and testing depth unclear</td><td>Guide reads, Sep to Dec 2026</td></tr>
              <tr><td>SupplyKick ranges</td><td>Agencies $3,000 to $15,000+/mo</td><td>Market range context</td><td>Range, not a quote for your catalog</td><td>595 Agency summary, Dec 2026</td></tr>
            </tbody>
          </table>
        </div>
        <InlineQuestions items={[
          { question: "How much does Amazon SEO cost?", answer: "Copy from $99 a product. Monthly plans $1,350 to $4,775 at WebFX. Full service from $2,000 at Olifant." },
          { question: "Is it worth paying for SEO services?", answer: "Yes when break even units are realistic and conversion is part of the scope. Count units first." },
          { question: "What is the best SEO tool for Amazon?", answer: "Brand Analytics Search Query Performance first. Third party tools add tracking, not execution." },
        ]} />
      </section>

      <section className="container section" id="cost">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">SOURCED COSTS</span>
          <h2>How Much Do <span>Amazon SEO Services</span> Cost?</h2>
          <p>
            Catalog size, category competition, creative scope and
            whether PPC is bundled decide price. Compare cost per
            ASIN per month. A retainer that looks large can be cheap
            per listing, and a cheap rewrite can be dear if nobody
            measures whether it worked.
          </p>
        </div></div>
        <BarChart
          title="Published monthly figures checked December 2026"
          note="Monthly dollars, named sources"
          rows={[
            { label: "WebFX Bronze, 15 ASINs", value: 1350, display: "$1,350" },
            { label: "Olifant full service from", value: 2000, display: "$2,000" },
            { label: "WebFX Silver, 30 ASINs", value: 2825, display: "$2,825" },
            { label: "SupplyKick agency range starts", value: 3000, display: "$3,000" },
            { label: "WebFX Gold, 50 ASINs", value: 4775, display: "$4,775" },
          ]}
          caption="Vendor and guide figures, not quotes. Initial fees, creative and ad spend sit on top where stated."
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">What published sources say, with disagreement shown</caption>
            <thead><tr><th>Source</th><th>Figure</th><th>What it means</th></tr></thead>
            <tbody>
              <tr><td><a href="https://www.webfx.com/amazon/services/amazon-seo-listing-optimization-service/" className="text-link">WebFX Amazon SEO pricing</a>, checked Dec 30, 2026</td><td>Bronze $1,875 initial then $1,350/mo; Gold $6,025 then $4,775/mo</td><td>One guide lists Silver at $2,925 and Gold initial at $8,025</td></tr>
              <tr><td>Olifant Digital pricing, Nov 2026</td><td>From $2,000/mo; consulting $250/hr</td><td>Month to month, no percent of ad spend</td></tr>
              <tr><td>Per product guides, Dec 2026</td><td>Copy $99 to $500; full package $1,000 to $3,000</td><td>Images and A+ Content move the price</td></tr>
              <tr><td>SupplyKick via 595 Agency, Dec 2026</td><td>Freelancers $2,000 to $8,000/mo; agencies $3,000 to $15,000+</td><td>Hourly consultants $75 to $200, audits $500 to $5,000</td></tr>
              <tr><td>DesignRush guide, Dec 2026</td><td>Small catalogs $1,500 to $3,000/mo</td><td>Catalog work priced by ASIN count; confirm in writing</td></tr>
            </tbody>
          </table>
        </div>
        <p className="copy-body">
          Affordable Amazon SEO services for small businesses
          usually means per product copy on hero ASINs plus your
          own weekly checks. Professional Amazon SEO services add
          tracking, testing and PPC handoff across the catalog.
          Cheap copy that breaks title rules or invents claims is
          not affordable. It is a suppression waiting to happen.
        </p>
        <InlineQuestions items={[
          { question: "What do Amazon SEO services include?", answer: "Keyword research, compliant listing copy, backend terms, indexing checks and query reporting." },
          { question: "Can I run my own SEO?", answer: "Yes for a small catalog with Brand Analytics data and weekly time. Scale is the agency case." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="included">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE PLAYBOOK</span>
          <h2>What Do <span>Amazon SEO Services</span> Include?</h2>
          <p>
            Amazon search rewards relevance and conversion together.
            Strong work therefore pairs keyword placement with
            images, price, reviews, stock and delivery checks, then
            proves movement in Search Query Performance rather than
            rank screenshots alone.
          </p>
        </div></div>
        <GradientCards cols={4} items={[
          [Search, "Keyword Research", "Shopper queries from Brand Analytics, ads and competitor ASINs, mapped per listing."],
          [FileText, "Listing Copy", "Title, Item Highlights, bullets, description and A+ Content inside Amazon limits."],
          [Package, "Catalog and Indexing", "Attributes, variations, suppressed listings and backend search terms cleaned up."],
          [ShoppingCart, "Conversion and Reporting", "Impressions, clicks, cart adds and purchases by query, with next tests named."],
        ]} />
        <SplitPanel
          goodTitle="Amazon SEO that can launch"
          good={["Title 75 characters or fewer", "Backend terms under 250 bytes, no brands", "PPC terms harvested into organic fields", "Conversion checked beside rank", "You keep Seller Central and exports"]}
          badTitle="Amazon SEO that creates risk"
          bad={["Guaranteed page one in 30 days", "Keyword stuffed titles and bullets", "Review manipulation offers", "Reports with no Seller Central proof", "Agency controls the account"]}
        />
      </section>

      <section className="container section" id="rules">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">AMAZON RULES</span>
          <h2>Listing Limits Every <span>Amazon SEO</span> Provider Must Know</h2>
          <p>
            Since July 27, 2026 titles outside media categories are
            capped at 75 characters including spaces, with a
            separate 125 character Item Highlights field. Older
            guides still quoting 200 character titles are stale.
            Ask any provider which limit they write to.
          </p>
        </div></div>
        <div className="hub-two-cards copy-gap">
          <article className="glass hub-check-card">
            <h3>Fields Have Hard Limits</h3>
            <p>Bullets run at least three and up to five, with length set by product type. Backend search terms must stay under 250 bytes with no brand names, ASINs or subjective words, or Amazon ignores the whole field.</p>
          </article>
          <article className="glass hub-check-card">
            <h3>Images and Offer Decide Clicks</h3>
            <p>The main image sits on pure white with the product filling at least 85 percent of the frame. Price, coupon, delivery promise, rating and stock sit beside your title in results and shape conversion.</p>
          </article>
        </div>
        <FlowSteps
          title="A safe first quarter"
          note="Indexing and conversion before scale"
          steps={[
            [Search, "Query audit", "Search Query Performance by ASIN"],
            [FileText, "Listing rewrite", "Title, highlights, bullets, terms"],
            [Package, "Catalog fixes", "Attributes, variations, suppression"],
            [Store, "Store and A+ Content", "Brand pages that answer shoppers"],
            [BadgeCheck, "Query reporting", "Clicks, carts and purchases"],
          ]}
          caption="A catalog earns more ASINs and marketplaces with indexed, converting listings."
        />
        <InlineQuestions items={[
          { question: "How to do Amazon SEO?", answer: "Mine queries, write inside field limits, fill backend synonyms, fix images, measure conversion." },
          { question: "Is AI replacing SEO?", answer: "No. AI assistants raise the value of accurate attributes, bullets and A+ Content." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-cream" id="choose">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">CHOOSE WELL</span>
          <h2>How to Choose <span>Amazon SEO Services</span></h2>
          <p>
            Ask every Amazon seller consulting service the same
            questions and compare written answers. Amazon Ads
            services and PPC agency work should feed organic terms,
            not run as a separate silo with its own report.
          </p>
        </div></div>
        <ChecklistPanel title="Questions to ask before you hire" items={[
          "How do you validate that each ASIN is indexed for its target queries?",
          "Which Search Query Performance numbers appear in the monthly report?",
          "How do PPC search terms feed backend terms, and the other way round?",
          "Who writes copy, and how is it checked against title and bullet rules?",
          "What is counted each month: ASINs, rewrites, tests, catalog fixes?",
          "Do I keep Seller Central control, Brand Registry and raw exports at exit?",
          "What is the written price, initial fee, minimum term and cancellation route?",
          "Which similar category sellers may I speak to as references?",
        ]} />
        <GradientCards cols={3} items={[
          [Compass, "Amazon SEO Agency", "Compare per ASIN math, indexing proof and conversion scope before list rank."],
          [Scale, "Amazon Seller Consultant", "Hourly advice suits teams that can execute. Name who does the work."],
          [Wallet, "Small Business Route", "Per product copy on hero ASINs, then retainer only when units cover it."],
        ]} />
      </section>

      <section className="container section" id="budget">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">FREE WORKING HELPER</span>
          <h2>Amazon SEO <span>Break Even Helper</span></h2>
          <p>Match the fee to ASIN count and unit profit before you talk to a company.</p>
        </div></div>
        <CostHelper />
      </section>

      <section className="container section" id="related" aria-label="Related guides">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">KEEP READING</span>
          <h2>Related <span>SEO and Seller Guides</span></h2>
          <p>Compare seller fees, small business budgets and consultant routes next.</p>
        </div></div>
        <div className="tool-related-grid">
          <Link to="/ebay-fee-calculator" className="glass hub-related-card"><ShoppingCart size={24} /><h3>eBay Fee Calculator</h3><p>Seller fees by category with payout and profit math.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
          <Link to="/affordable-seo-services-for-small-business" className="glass hub-related-card"><Wallet size={24} /><h3>Affordable SEO for Small Business</h3><p>Small budget routes with break even math and red flags.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
          <Link to="/seo-consultant-services" className="glass hub-related-card"><Compass size={24} /><h3>SEO Consultant Services</h3><p>Consultant, agency and fractional routes compared by cost.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
          <Link to="/services-seo" className="glass hub-related-card"><ClipboardList size={24} /><h3>Services SEO</h3><p>Types of SEO services, counted scope and vetting checks.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
        </div>
      </section>

      <section className="container section hv-light hv-light-sky" id="faq" aria-label="Frequently asked questions">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">QUESTIONS, ANSWERED</span>
          <h2>Amazon SEO Services <span>FAQ</span></h2>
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
          <span className="eyebrow">FOUND, CLICKED, BOUGHT</span>
          <h2>Amazon SEO Services<br /><span>Company, Cost and Safety Comparison</span></h2>
          <p>Start with indexed listings and compliant copy, then count extra units.</p>
          <a href="#budget" className="button primary">Check Break Even <ArrowRight size={18} /></a>
          <div className="cta-orbit" aria-hidden="true" />
        </div>
        <DisclosureNote />
      </section>
      <MascotChat pageTitle="Amazon SEO Services" summary="Amazon SEO services compared by company, per ASIN cost and monthly plans, with indexing, conversion and ownership checks before you hire." faqs={faqs} />
    </main>
  );
}
