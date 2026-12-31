import { createFileRoute, Link } from "@tanstack/react-router";
import { numericFieldProps, parseNumericField } from "@/lib/numeric-field";
import { NumericFieldNote } from "@/components/saasly/numeric-note";
import { useMemo, useState } from "react";
import {
  ArrowRight, BadgeCheck, ClipboardList, Compass, FileText, Globe,
  KeyRound, LayoutTemplate, Palette, Scale, Search, ShieldCheck,
  TriangleAlert, Wallet,
} from "lucide-react";
import { SampleHero } from "@/components/saasly/hero";
import { ImageBand } from "@/components/saasly/home-visuals";
import {
  BarChart, ChecklistPanel, FlowSteps, GradientCards, SplitPanel, VividCarousel,
} from "@/components/saasly/page-visuals";
import { MascotChat, PageTools } from "@/components/saasly/value-stack";
import { DisclosureNote } from "@/components/saasly/site";
import { breadcrumbSchema, faqSchema, jsonLdScript, pageHead } from "@/lib/catalog";

// Primary keyword: website design and seo services. SaaSly USA does
// not sell website design or SEO. Independent buying guide. Prices
// are named vendor and guide figures checked December 2026.
const faqs = [
  { question: "How much do website design and SEO services cost together?", answer: "Published small business builds run $499 to $2,997 one time at Sleek Web Designs and Vexel Growth, with SEO at $300 to $1,497 a month. A December 2026 survey of 24 agencies put the middle build near $1,997 plus $39 to $199 a month care. Larger agency guides quote $5,000 to $25,000 builds." },
  { question: "What do website design and SEO services include?", answer: "A designed site on a named platform, page structure built around services and searches, copy or copy editing, titles and headings, speed and mobile checks, Analytics and Search Console setup, local profile links, and monthly SEO work with counted pages, fixes and reporting after launch." },
  { question: "Is it better to hire one company for design and SEO?", answer: "One team avoids the classic handoff where a pretty site launches with no search structure and an SEO later rebuilds it. It only helps when the same contract names migration safety, ownership and monthly SEO scope. One invoice with vague scope is worse than two clear ones." },
  { question: "Do I need SEO for my website?", answer: "If customers search for what you sell, yes, at least the foundation: service pages that match searches, a Google Business Profile, reviews, and titles that say what each page offers. Ongoing SEO earns its fee when search demand and customer value cover the monthly cost." },
  { question: "How long do website design and SEO services take?", answer: "Small template builds publish in days to a few weeks. Custom small business sites commonly take two to eight weeks depending on copy and revisions. SEO movement is judged over a quarter, because Google needs time to crawl, index and test new pages." },
  { question: "WordPress, Shopify or a website builder: which is best for SEO?", answer: "WordPress suits service businesses that will grow pages and want full control. Shopify suits stores. Builders like Squarespace and GoDaddy suit simple sites fast, with less control and a design that does not transfer if you leave. Platform matters less than structure, copy and ownership." },
  { question: "Will a redesign hurt my Google rankings?", answer: "It can. Rankings drop when old URLs break, ranked content is cut, everything redirects to the home page, or a staging noindex reaches the live site. A redirect map, kept content and launch checks usually hold rankings, with some fluctuation while Google recrawls." },
  { question: "Who should own the domain and website?", answer: "You. The domain should be registered in your business name on your email, with hosting, site admin, Analytics, Search Console and Business Profile in your accounts and the agency added as a user. Get a written answer on what you keep if you cancel." },
  { question: "Are website subscription plans worth it?", answer: "A $99 to $249 a month subscription can suit a business that wants one bill and no upfront cost. The catch is exit: many subscription sites do not transfer, so canceling can mean rebuilding. Compare three year cost and ownership against paying once." },
  { question: "What are affordable website design and SEO services for a small business?", answer: "A template or small agency build under about $2,000, local SEO setup, and a modest monthly plan with counted work. Affordable stops being affordable when the domain, files or data are held by the vendor, or monthly reports show no completed work." },
  { question: "Can I design my own website and hire SEO later?", answer: "Yes, with a builder at $9.99 to $19 a month to start. Write service pages around real searches, keep URLs simple, and set up Search Console from day one so a later SEO inherits data instead of guessing." },
  { question: "What should a website design and SEO proposal show?", answer: "Page count, platform, who writes copy, revision rounds, migration and redirect plan, ownership of domain and files, launch checks, monthly SEO deliverables counted, reporting, total first year cost, minimum term and cancellation terms. All in writing before a deposit." },
  { question: "How do I choose website design and SEO services near me?", answer: "Local help suits businesses that want meetings and local knowledge, and map results show nearby firms. Judge any local website design and SEO services company on live client sites, references, ownership terms and counted monthly work, not office distance alone." },
  { question: "Does a new website rank faster with SEO built in?", answer: "A site launched with search based structure, titles, internal links and Search Console data gives Google a clean start and avoids a later rebuild. It does not skip competition. Authority, reviews and content still decide how far pages climb." },
  { question: "What are the red flags in website design and SEO packages?", answer: "Guaranteed rankings, no written scope, the agency registering your domain, unlimited SEO with no counted deliverables, reports with no Search Console data, and a site you cannot take with you. Any one of these deserves a written answer before you pay." },
];

export const Route = createFileRoute("/website-design-and-seo-services")({
  head: () => ({
    ...pageHead(
      "Website Design and SEO Services Cost 2027",
      "Website design and SEO services compared by build cost, monthly packages, ownership and redesign safety, with break even math before you hire.",
      "/website-design-and-seo-services",
    ),
    scripts: [
      jsonLdScript(breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "SEO Services", path: "/category/seo-services" },
        { name: "Website Design and SEO Services", path: "/website-design-and-seo-services" },
      ])),
      jsonLdScript(faqSchema(faqs)),
      jsonLdScript({
        "@context": "https://schema.org", "@type": "ItemList",
        name: "Website design and SEO options by published price",
        itemListElement: [
          "GoDaddy Starter builder $9.99 a month billed annually",
          "Squarespace Basic $19 a month billed annually",
          "Sleek Web Designs builds $499 to $1,399 one time, SEO $300 a month",
          "Vexel Growth builds $697 to $2,997 one time, SEO from $797 a month",
          "Dat Design Lab simple site $1,200 to $2,500, SEO setup from $600",
        ].map((name, i) => ({ "@type": "ListItem", position: i + 1, name })),
      }),
    ],
  }),
  component: WebsiteDesignSeo,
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
  const [buildText, setBuildText] = useState("1500"); const build = parseNumericField(buildText, 0, 500000);
  const [monthlyText, setMonthlyText] = useState("500"); const monthly = parseNumericField(monthlyText, 0, 100000);
  const [profitText, setProfitText] = useState("250"); const profit = parseNumericField(profitText, 1, 100000);
  const rows = useMemo(() => {
    const yearOne = build + monthly * 12;
    return {
      yearOne,
      customersYear: Math.ceil(yearOne / Math.max(1, profit)),
      customersMonth: Math.ceil(yearOne / Math.max(1, profit) / 12),
      threeYear: build + monthly * 36,
    };
  }, [build, monthly, profit]);
  return (
    <div className="glass copy-widget">
      <h3 className="copy-widget-title">Website and SEO Break Even Helper</h3>
      <p>Enter the one time build price, the monthly SEO and care fee, and profit per new customer. The helper counts first year cost and customers needed. It does not predict rankings or sales.</p>
      <label>Build price, one time ($)
        <input {...numericFieldProps(buildText, setBuildText)} /><NumericFieldNote text={buildText} min={0} max={500000} />
      </label>
      <label>SEO and care each month ($)
        <input {...numericFieldProps(monthlyText, setMonthlyText)} /><NumericFieldNote text={monthlyText} min={0} max={100000} />
      </label>
      <label>Profit per new customer ($)
        <input {...numericFieldProps(profitText, setProfitText)} /><NumericFieldNote text={profitText} min={1} max={100000} />
      </label>
      <div className="hub-table-wrap">
        <table className="hub-table">
          <caption className="hub-table-caption">Your break even estimate</caption>
          <thead><tr><th>Line</th><th>Estimate</th></tr></thead>
          <tbody>
            <tr><td>First year total</td><td>${rows.yearOne.toLocaleString("en-US")}</td></tr>
            <tr><td>New customers needed in year one</td><td>{rows.customersYear.toLocaleString("en-US")}</td></tr>
            <tr><td>That is about, each month</td><td>{rows.customersMonth.toLocaleString("en-US")}</td></tr>
            <tr><td>Three year total at same monthly fee</td><td>${rows.threeYear.toLocaleString("en-US")}</td></tr>
          </tbody>
        </table>
      </div>
      <p className="tool-note">Worked check: a $1,500 build plus $500 a month is $7,500 in year one. At $250 profit per customer that needs 30 customers a year, about 3 a month. A $199 a month subscription costs $2,388 a year, and the site may not be yours at exit.</p>
    </div>
  );
}

function WebsiteDesignSeo() {
  return (
    <main className="page-vivid">
      <SampleHero
        breadcrumb={<nav className="hub-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><ArrowRight size={12} aria-hidden="true" /><span aria-current="page">Website Design and SEO Services</span></nav>}
        eyebrow="Service Guide · 2027"
        title="Website Design and SEO Services"
        subcopy="Build cost, monthly packages, ownership and redesign safety compared, so one contract covers design and search without locking you in."
        primary={{ label: "Compare Packages", href: "#company" }}
        secondary={{ label: "Check Break Even", href: "#budget" }}
        trust={["Independent guide", "SaaSly USA does not sell design or SEO", "No affiliate links on this page"]}
        caption="Designed to be found, owned by you, safe to redesign."
        chip={{ label: "Prices checked", detail: "Named sources, Dec 2026" }}
      />
      <PageTools title="Website Design and SEO Services" summary="Website design and SEO services compared by build cost, monthly packages, ownership and redesign safety, with break even math before you hire." pdfHref="/pdf/website-design-and-seo-services-guide.pdf" pdfLabel="Free PDF: Website Design and SEO Guide" />

      <section className="container section" aria-label="The short answer">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE SHORT ANSWER</span>
          <h2>What Are <span>Website Design and SEO Services?</span></h2>
          <p className="hub-direct-answer">
            Website design and SEO services build your site and
            structure it so customers find it on Google. One team
            designs pages around your services and searches, sets
            up titles, speed, Analytics and Search Console, then
            keeps improving rankings and inquiries each month.
           Published small builds run $499 to $2,997, with SEO at $300 to $1,497 a month.</p>
        </div></div>
        <ImageBand
          src="/pages/website-design-and-seo-services.webp"
          alt="Small business website design beside a bar chart of published website build prices"
          title="One build, found on Google, owned by you"
          text="Design without search structure is a brochure nobody sees. Search work on a rented site builds someone else an asset."
          chips={["Build once or subscribe", "Domain in your name", "Redirect map on redesign"]}
        />
        <nav className="hub-toc" aria-label="On this page">
          <a href="#company">Companies</a><a href="#cost">Cost</a>
          <a href="#included">What Is Included</a><a href="#ownership">Ownership and Redesign</a>
          <a href="#choose">How to Choose</a><a href="#budget">Break Even Helper</a>
          <a href="#related">Related Guides</a><a href="#faq">FAQ</a>
        </nav>
        <div className="hub-problem-strip glass">
          <div><KeyRound size={22} /><strong>Agency owns the domain</strong><span>Leaving can mean losing your address.</span></div>
          <div><TriangleAlert size={22} /><strong>Redesign kills rankings</strong><span>Broken URLs and cut content.</span></div>
          <div><Search size={22} /><strong>Pretty, invisible site</strong><span>No service pages for real searches.</span></div>
          <div><Wallet size={22} /><strong>Monthly fee, no counted work</strong><span>Reports instead of deliverables.</span></div>
        </div>
      </section>

      <section className="container section hv-light hv-light-cream" id="company">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">COMPARE BEFORE YOU HIRE</span>
          <h2>Best <span>Website Design and SEO Services</span> Compared</h2>
          <p>
            Buyers meet four routes: do it yourself builders,
            small studios with published packages, local firms in
            the map results, and larger agencies that quote.
            Website design companies in the USA differ most on
            ownership and monthly scope, not on design claims.
            SaaSly USA has not bought these services and earns
            nothing from naming them.
          </p>
        </div></div>
        <VividCarousel
          title="Website design and SEO routes on this page"
          caption="Published prices checked December 2026 from named vendor and guide sources. Confirm ownership, page count and monthly scope before you pay."
          items={[
            { name: "GoDaddy Builder", tag: "From $9.99 a month", text: "Fast AI builder launch. You write and structure the pages yourself." },
            { name: "Squarespace", tag: "From $19 a month", text: "Design led templates for simple sites. The design does not transfer out." },
            { name: "Sleek Web Designs", tag: "Builds $499 to $1,399", text: "Published page based builds, SEO $300 a month, bundles from $59." },
            { name: "Vexel Growth", tag: "Builds $697 to $2,997", text: "One time builds with on page SEO, monthly SEO from $797." },
            { name: "Dat Design Lab", tag: "Sites $1,200 to $3,000", text: "Contractor sites with local SEO setup from $600 and care plans." },
            { name: "Network Solutions", tag: "Design quoted", text: "Custom design with one revision round, hosting and email bundled." },
            { name: "Coalition Technologies", tag: "Local SEO avg $1,000/mo", text: "Design plus search for stores and larger campaigns. Design quoted." },
            { name: "Local Map Firms", tag: "Quote by city", text: "Nearby design and SEO firms. Judge live client sites and ownership." },
          ]}
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">Routes by published price and watch outs</caption>
            <thead><tr><th>Route</th><th>Published price</th><th>Strength</th><th>Watch out</th><th>Source and date</th></tr></thead>
            <tbody>
              <tr><td>GoDaddy / Squarespace</td><td>$9.99 / $19 a month billed annually</td><td>Fastest cheap launch</td><td>You do structure and copy; design stays behind</td><td>Vendor pricing, checked, Dec 2026</td></tr>
              <tr><td>Sleek Web Designs</td><td>Builds $499-$1,399; SEO $300/mo; bundles $59-$1,199/mo</td><td>Every package priced in public</td><td>Check keyword and page counts per tier</td><td>Vendor pricing page, Dec 2026</td></tr>
              <tr><td>Vexel Growth</td><td>Builds $697-$2,997; SEO $797-$1,497/mo</td><td>Fixed tiers, month to month SEO</td><td>Hosting management priced separately; confirm renewal</td><td>Vendor pricing page, Dec 2026</td></tr>
              <tr><td>Dat Design Lab</td><td>Simple site $1,200-$2,500; redesign $1,500-$3,000</td><td>Fixed quote, local SEO setup from $600</td><td>Care plans $39-$199/mo on top</td><td>Vendor pricing, Nov 2026</td></tr>
              <tr><td>Network Solutions</td><td>Design by quote; builder price by term; confirm renewal</td><td>Domain, hosting, email in one place</td><td>One revision round; renewal prices rise</td><td>Vendor pages checked, Dec 2026</td></tr>
              <tr><td>Coalition Technologies</td><td>No design list; local SEO avg $1,000/mo</td><td>Design plus campaign scale</td><td>Averages are not your quote</td><td>Vendor pricing, checked, Dec 2026</td></tr>
            </tbody>
          </table>
        </div>
        <InlineQuestions items={[
          { question: "How much do website design and SEO services cost together?", answer: "Small builds $499 to $2,997 one time, SEO $300 to $1,497 a month at published package firms." },
          { question: "Is it better to hire one company for design and SEO?", answer: "Yes when one contract names structure, migration, ownership and counted monthly work." },
          { question: "WordPress, Shopify or a website builder: which is best for SEO?", answer: "WordPress for growing service sites, Shopify for stores, builders for simple fast sites." },
        ]} />
      </section>

      <section className="container section" id="cost">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">SOURCED COSTS</span>
          <h2>How Much Do <span>Website Design and SEO Services</span> Cost?</h2>
          <p>
            Website design and seo packages split into a one time
            build, a monthly fee, or a subscription that rents
            both. Compare first year and three year totals, then
            ask what you own at the end. Published sources differ because
            a five page template and a custom store are different
            products wearing one label.
          </p>
        </div></div>
        <BarChart
          title="Published one time build prices checked December 2026"
          note="One time dollars, named sources"
          rows={[
            { label: "Sleek Basic, up to 5 pages", value: 499, display: "$499" },
            { label: "Vexel Ready to Launch", value: 697, display: "$697" },
            { label: "Sleek Premium, up to 40 pages", value: 1399, display: "$1,399" },
            { label: "Middle agency build, 24 firm survey", value: 1997, display: "$1,997" },
            { label: "Vexel Ecommerce build", value: 2997, display: "$2,997" },
            { label: "Dat redesign, top", value: 3000, display: "$3,000" },
          ]}
          caption="Vendor and survey figures, not quotes. Monthly SEO, hosting and care sit on top where stated."
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">What published sources say, with disagreement shown</caption>
            <thead><tr><th>Source</th><th>Figure</th><th>What it means</th></tr></thead>
            <tbody>
              <tr><td>Powered Up Web, Dec 2026</td><td>Agency site $499-$5,000, middle about $1,997; care $39-$199/mo</td><td>24 agencies in 15 states, published prices</td></tr>
              <tr><td>ValueStreamAI guide, Oct 2026</td><td>Agency site $5,000-$25,000; SEO $500-$5,000/mo</td><td>Larger agency scope than package studios</td></tr>
              <tr><td>Ahrefs survey via guides</td><td>Most common SEO retainer $501-$1,000/mo, average about $2,917</td><td>Older survey data, treat as floor context</td></tr>
              <tr><td>Sleek and Vexel pricing, Dec 2026</td><td>SEO $300/mo vs $797-$1,497/mo</td><td>Counted scope explains most of the gap</td></tr>
              <tr><td>Subscription guides, Dec 2026</td><td>Website subscriptions $99-$249/mo</td><td>Low start, site may not transfer at exit</td></tr>
              <tr><td>Network Solutions FAQ, Dec 2026</td><td>Professional design market range $500-$5,000 or more</td><td>Its own design service is quote only</td></tr>
            </tbody>
          </table>
        </div>
        <p className="copy-body">
          Affordable website design and seo services for a small
          business usually means a template based build, local SEO
          setup and a modest monthly plan. Professional website
          design and seo services add custom design, copywriting,
          more service and area pages, and campaign reporting.
          Web design seo services and seo web design services are
          the same buying decision under shorter names. Judge the
          counted scope and ownership, not the label.
        </p>
        <InlineQuestions items={[
          { question: "What do website design and SEO services include?", answer: "Design, search based structure, copy, titles, speed, tracking setup and monthly SEO." },
          { question: "Are website subscription plans worth it?", answer: "Only when three year cost and exit terms beat paying once. Ask what transfers." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="included">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE PLAYBOOK</span>
          <h2>What Does <span>Website Design and SEO Services</span> Include?</h2>
          <p>
            Search structure is decided before design, not sprinkled
            on after. Services, areas and questions become pages.
            Design then makes those pages fast, clear and easy to
            act on, and monthly SEO grows the pages that earn
            inquiries.
          </p>
        </div></div>
        <GradientCards cols={4} items={[
          [Search, "Search Based Structure", "Service, area and question pages mapped to real searches before design starts."],
          [Palette, "Design That Converts", "Mobile first pages, tap to call, forms, proof and prices where buyers look."],
          [FileText, "Copy and Titles", "Headings and text that answer the search, written or edited by a named person."],
          [Globe, "Local and Tracking Setup", "Business Profile, reviews route, Analytics and Search Console in your accounts."],
        ]} />
        <SplitPanel
          goodTitle="A bundle that builds your asset"
          good={["Domain and accounts in your name", "Redirect map before any redesign", "Counted monthly pages and fixes", "Search Console data shared raw", "Written exit and file handover"]}
          badTitle="A bundle that rents you a site"
          bad={["Agency registers your domain", "Guaranteed rankings in 30 days", "Unlimited SEO, nothing counted", "Reports with no search data", "Site disappears when you cancel"]}
        />
      </section>

      <section className="container section" id="ownership">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">OWNERSHIP AND REDESIGN</span>
          <h2>Keep Your Domain, Files and <span>Rankings</span></h2>
          <p>
            Website migration seo services exist because redesigns
            lose traffic in predictable ways. Old URLs break,
            ranked content gets cut for a cleaner design, every
            page redirects to the home page, or a staging noindex
            reaches launch. Google treats blanket home redirects
            much like missing pages, and rankings fluctuate while
            it recrawls a moved site.
          </p>
        </div></div>
        <div className="hub-two-cards copy-gap">
          <article className="glass hub-check-card">
            <h3>Own the Four Things</h3>
            <p>Domain registration in your business name, hosting or platform admin, your content and files, and the Google accounts. The agency gets delegate access you can revoke. If a vendor refuses this, you are renting your own business presence.</p>
          </article>
          <article className="glass hub-check-card">
            <h3>Protect What Already Ranks</h3>
            <p>List every URL with traffic, rankings or links. Map each old address to its closest new page with one permanent redirect, keep the content that earned the ranking, and test every redirect on launch day.</p>
          </article>
        </div>
        <FlowSteps
          title="A safe design and SEO launch"
          note="Structure first, migration always"
          steps={[
            [Search, "Search map", "Services, areas, questions"],
            [LayoutTemplate, "Design and build", "Pages on a named platform"],
            [ClipboardList, "Redirect map", "Every old URL accounted for"],
            [BadgeCheck, "Launch checks", "Indexing, speed, forms, tracking"],
            [Compass, "Monthly SEO", "Counted pages, fixes, reports"],
          ]}
          caption="A redesign earns more pages and budget with rankings intact after launch."
        />
        <InlineQuestions items={[
          { question: "Will a redesign hurt my Google rankings?", answer: "Only when URLs, content or indexing are mishandled. A redirect map prevents most loss." },
          { question: "Who should own the domain and website?", answer: "You, in your accounts, with the agency as a removable user. Get exit terms in writing." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-cream" id="choose">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">CHOOSE WELL</span>
          <h2>How to Choose <span>Website Design and SEO Services</span></h2>
          <p>
            Ask every company the same questions and compare written
            answers. A website design and seo services list or a
            directory rank is a shortlist, not proof. Live client
            sites, references and contract terms decide.
          </p>
        </div></div>
        <ChecklistPanel title="Questions to ask before you hire" items={[
          "Which platform, how many pages, and who writes the copy?",
          "Is the domain registered in my name, and which accounts do I own?",
          "What is the redirect and migration plan for my current URLs?",
          "What exactly is counted in the monthly SEO fee each month?",
          "Which Search Console and inquiry numbers appear in reports?",
          "What do I keep if I cancel: files, content, data, redirects?",
          "What is the total first year cost, minimum term and cancellation route?",
          "Which similar businesses may I speak to as references?",
        ]} />
        <GradientCards cols={3} items={[
          [LayoutTemplate, "Builder Route", "GoDaddy or Squarespace for a simple site fast, with your own structure work."],
          [Scale, "Studio Package Route", "Published build plus monthly SEO, judged on ownership and counted scope."],
          [Wallet, "Agency Route", "Custom design and campaigns when customer value covers a larger retainer."],
        ]} />
      </section>

      <section className="container section" id="budget">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">FREE WORKING HELPER</span>
          <h2>Website and SEO <span>Break Even Helper</span></h2>
          <p>Match build plus monthly fee to customer profit before you talk to a company.</p>
        </div></div>
        <CostHelper />
      </section>

      <section className="container section" id="related" aria-label="Related guides">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">KEEP READING</span>
          <h2>Related <span>SEO Buying Guides</span></h2>
          <p>Compare small business budgets, consultant routes and service types next.</p>
        </div></div>
        <div className="tool-related-grid">
          <Link to="/affordable-seo-services-for-small-business" className="glass hub-related-card"><Wallet size={24} /><h3>Affordable SEO for Small Business</h3><p>Small budget routes with break even math and red flags.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
          <Link to="/services-seo" className="glass hub-related-card"><ClipboardList size={24} /><h3>Services SEO</h3><p>Types of SEO services, counted scope and vetting checks.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
          <Link to="/seo-consultant-services" className="glass hub-related-card"><Compass size={24} /><h3>SEO Consultant Services</h3><p>Consultant, agency and fractional routes compared by cost.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
          <Link to="/local-seo-for-home-services" className="glass hub-related-card"><Globe size={24} /><h3>Local SEO for Home Services</h3><p>Map pack, reviews and service area pages that bring calls.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
        </div>
      </section>

      <section className="container section hv-light hv-light-sky" id="faq" aria-label="Frequently asked questions">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">QUESTIONS, ANSWERED</span>
          <h2>Website Design and SEO Services <span>FAQ</span></h2>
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
          <span className="eyebrow">BUILT, FOUND, OWNED</span>
          <h2>Website Design and SEO Services<br /><span>Cost, Packages and Ownership Compared</span></h2>
          <p>Start with structure and ownership in writing, then count customers.</p>
          <a href="#budget" className="button primary">Check Break Even <ArrowRight size={18} /></a>
          <div className="cta-orbit" aria-hidden="true" />
        </div>
        <DisclosureNote />
      </section>
      <MascotChat pageTitle="Website Design and SEO Services" summary="Website design and SEO services compared by build cost, monthly packages, ownership and redesign safety, with break even math before you hire." faqs={faqs} />
    </main>
  );
}
