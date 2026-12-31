import { createFileRoute, Link } from "@tanstack/react-router";
import { numericFieldProps, parseNumericField } from "@/lib/numeric-field";
import { NumericFieldNote } from "@/components/saasly/numeric-note";
import { useMemo, useState } from "react";
import { ArrowRight, BadgeCheck, Building2, ClipboardList, Compass, FileText, MapPin, PhoneCall, Scale, Search, ShieldCheck, Star, TriangleAlert, Wallet } from "lucide-react";
import { SampleHero } from "@/components/saasly/hero";
import { ImageBand } from "@/components/saasly/home-visuals";
import { BarChart, ChecklistPanel, FlowSteps, GradientCards, SplitPanel, VividCarousel } from "@/components/saasly/page-visuals";
import { MascotChat, PageTools } from "@/components/saasly/value-stack";
import { DisclosureNote } from "@/components/saasly/site";
import { breadcrumbSchema, faqSchema, jsonLdScript, pageHead } from "@/lib/catalog";

// Primary keyword: white label local seo services. SaaSly USA does not sell
// white label fulfillment. Independent comparison guide for agencies.
// Prices are named published figures checked in December 2026, never a quote.
const faqs = [
  { question: "What are white label local SEO services?", answer: "White label local SEO services are local search work done by a specialist provider and resold by your agency under your own brand. The provider runs Google Business Profile work, citations, reviews and reporting behind the scenes. You own the client relationship, set the retail price and present every report as yours." },
  { question: "How much do white label local SEO services cost?", answer: "Published December 2026 prices start at $178 a month per client at AgencyPlatform with a $50 membership, $299 at Map Ranking and DashClicks, $399 per location at Local Owl and $499 for SEOReseller local. Confirm scope, setup fees and current price before you build a proposal on any figure." },
  { question: "What should agencies charge for white label local SEO?", answer: "Published resale guidance from December 2026 ranges from 1.7 to 3 times wholesale in one guide and 2 to 4 times in another. At $299 wholesale and $799 retail you keep $500 per client before your own account management time. Price for the work and support you add, not only the markup." },
  { question: "What do white label local SEO services include?", answer: "A complete service covers Google Business Profile optimization, citation building and cleanup, review requests and replies, local content or location pages, map rank tracking and a monthly report under your brand. Entry tiers are narrower, so ask for exact monthly counts in writing." },
  { question: "Which white label local SEO provider is best for agencies?", answer: "There is no single best. Map Ranking suits agencies wanting done-for-you Maps work with branded reports from $299. SEOReseller suits simple per-client packages at $499 local. Local Owl suits per-location work from $399 with no client minimum. SaaSly USA has not bought these services; test one client first." },
  { question: "Are white label local SEO services worth it?", answer: "They can be when you can sell local SEO but cannot hire fulfillment yet. At $299 wholesale, $799 retail and ten clients, gross margin is $5,000 a month before your time. It is not worth it if reports are templated, work needs rewriting or the provider ever contacts your client." },
  { question: "Do white label reports carry my agency brand?", answer: "They should. Check that reports, dashboards, client logins, review request emails and report links all carry your logo, colors and domain, not only a logo swapped on a PDF. Some software only white labels on pricier plans, so confirm the exact plan." },
  { question: "Will the provider contact my client directly?", answer: "A true white label partner never contacts your end client without your written approval. Put it in the agreement, including review replies, profile edits and any client-facing app or email. Every number in the report must make sense when you relay it." },
  { question: "Who owns the Google Business Profile in white label local SEO?", answer: "Your client must keep ownership or co-ownership at all times. Google third-party policy says agencies should be invited as manager, not owner, and must return exclusive control within seven business days of notice. Never hand a fulfillment partner primary ownership." },
  { question: "What is the difference between white label software and fulfillment?", answer: "Software gives you tracking, grids and branded reports while your team does the work. Fulfillment means the provider team does profile, citation, review and content work for you. Software is cheaper per client; fulfillment buys back your delivery time." },
  { question: "How long do white label local SEO services take to show results?", answer: "Profile, category and citation fixes can show early signals in weeks. Reviews, location pages and map visibility usually need three to six months to judge, longer in competitive trades and metros. Any provider guaranteeing rankings is a red flag." },
  { question: "What are premium white label SEO services?", answer: "Premium tiers add website alignment, schema, citations, content, link work and AI search optimization on top of profile and Maps work. Map Ranking December 2026 tiers run $699, $899 and $1,099 per account above its $299 entry plan." },
  { question: "Can I resell local SEO without hiring a team?", answer: "Yes, that is the model. You sell, manage the client and present reports; the partner fulfills. Keep pricing, contracts, strategy and quality checks in your agency, and test one real client before moving your whole book." },
  { question: "What should a white label local SEO report show?", answer: "Calls, direction requests and profile actions first, then map visibility across the service area, review movement and exact work done that month. A single ranking position from one point cannot describe a service area." },
  { question: "What happens if I cancel a white label local SEO provider?", answer: "Month to month plans let you cancel an account without a long contract; some providers ask thirty days notice. Confirm you keep reports, citations, pages, profile access and client data, and that the provider removes its access promptly." },
];

export const Route = createFileRoute("/white-label-local-seo-services")({
  head: () => ({
    ...pageHead(
      "White Label Local SEO Services Compared 2027",
      "Compare white label local SEO services by published per client cost, margin, reports, contract terms and exact work included for agencies.",
      "/white-label-local-seo-services",
    ),
    scripts: [
      jsonLdScript(breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "SEO Services", path: "/category/seo-services" },
        { name: "White Label Local SEO Services", path: "/white-label-local-seo-services" },
      ])),
      jsonLdScript(faqSchema(faqs)),
      jsonLdScript({
        "@context": "https://schema.org", "@type": "ItemList",
        name: "White label local SEO services compared by published monthly price",
        itemListElement: [
          "AgencyPlatform local from $178 a month plus membership",
          "Map Ranking from $299 per client account a month",
          "DashClicks SEO Pro $299 a month plus setup",
          "Local Owl from $399 per location a month",
          "SEOReseller local $499 per client a month",
        ].map((name, i) => ({ "@type": "ListItem", position: i + 1, name })),
      }),
    ],
  }),
  component: WhiteLabelLocalSeoServices,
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

function MarginHelper() {
  const [wholesaleText, setWholesaleText] = useState("299"); const wholesale = parseNumericField(wholesaleText, 1, 100000);
  const [retailText, setRetailText] = useState("799"); const retail = parseNumericField(retailText, 1, 100000);
  const [clientsText, setClientsText] = useState("10"); const clients = parseNumericField(clientsText, 1, 10000, { integer: true });
  const result = useMemo(() => {
    const cost = wholesale * clients;
    const revenue = retail * clients;
    const gross = revenue - cost;
    const margin = revenue > 0 ? (gross / revenue) * 100 : 0;
    return { cost, revenue, gross, margin };
  }, [wholesale, retail, clients]);
  return (
    <div className="glass copy-widget">
      <h3 className="copy-widget-title">White Label Local SEO Margin Helper</h3>
      <p>Enter the wholesale price you pay per client, the retail price you charge and how many clients you place. The helper shows monthly cost, revenue, gross margin and margin percent before your own account management time and software.</p>
      <label>Wholesale cost per client in dollars
        <input {...numericFieldProps(wholesaleText, setWholesaleText)} /><NumericFieldNote text={wholesaleText} min={1} max={100000} />
      </label>
      <label>Retail price per client in dollars
        <input {...numericFieldProps(retailText, setRetailText)} /><NumericFieldNote text={retailText} min={1} max={100000} />
      </label>
      <label>Clients placed
        <input {...numericFieldProps(clientsText, setClientsText, { integer: true })} /><NumericFieldNote text={clientsText} min={1} max={10000} integer />
      </label>
      <div className="hub-table-wrap">
        <table className="hub-table">
          <caption className="hub-table-caption">Your white label margin at these inputs</caption>
          <thead><tr><th>Monthly cost</th><th>Monthly revenue</th><th>Gross margin</th><th>Margin percent</th></tr></thead>
          <tbody>
            <tr><td>${result.cost.toLocaleString("en-US")}</td><td>${result.revenue.toLocaleString("en-US")}</td>
            <td>${result.gross.toLocaleString("en-US")}</td><td>{result.margin.toFixed(1)}%</td></tr>
          </tbody>
        </table>
      </div>
      {retail < wholesale ? <p className="numeric-note numeric-note-block" role="alert">Retail price is below wholesale price, so the margin above is negative: you would lose money on every client. Raise retail or lower wholesale.</p> : null}
      <p className="tool-note">Worked check: buy at $299, sell at $799, ten clients. Cost $2,990, revenue $7,990, gross margin $5,000 a month, which is 62.6% before your time.</p>
    </div>
  );
}

function WhiteLabelLocalSeoServices() {
  return (
    <main className="page-vivid">
      <SampleHero
        breadcrumb={<nav className="hub-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><ArrowRight size={12} aria-hidden="true" /><Link to="/category/seo-services">SEO Services</Link><ArrowRight size={12} aria-hidden="true" /><span aria-current="page">White Label Local SEO Services</span></nav>}
        eyebrow="Agency Guide · 2027"
        title="White Label Local SEO Services"
        subcopy="White label local SEO compared by published per client cost, margin, branded reports and exact monthly work, so your agency can resell local SEO without hiring a fulfillment team first."
        primary={{ label: "Compare Providers", href: "#best" }}
        secondary={{ label: "Margin Helper", href: "#margin" }}
        trust={["Independent guide", "SaaSly USA does not sell fulfillment", "No affiliate links on this page"]}
        caption="Your brand on every report. Their team behind the work. Your client, your margin."
        chip={{ label: "Prices checked", detail: "Named providers, December 2026" }}
      />
      <PageTools title="White Label Local SEO Services" summary="White label local SEO services compared by published per client cost, margin, reports, contract terms and exact work included for agencies." pdfHref="/pdf/white-label-local-seo-services-guide.pdf" pdfLabel="Free PDF: White Label Local SEO Guide" />

      <section className="container section" aria-label="The short answer">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE SHORT ANSWER</span>
          <h2>What Are <span>White Label Local SEO Services?</span></h2>
          <p className="hub-direct-answer">
            White label local SEO services are local search work done by a
            specialist provider and resold by your agency under your own
            brand. Published December 2026 prices start at $299 a
            month per client for done-for-you plans. SaaSly USA does not
            sell fulfillment; this guide helps agencies choose well.
            Reports, dashboards and client communication should always
            carry your agency name, never the provider name.
          </p>
        </div></div>
        <ImageBand
          src="/pages/white-label-local-seo-services.webp"
          alt="Glowing city map with local business pins and a branded reporting dashboard at twilight"
          title="Sell local SEO before you hire for it"
          text="Profile work, citations, reviews and branded reports delivered behind your agency name, priced per client so margin stays visible."
          chips={["Your brand everywhere", "Per client pricing", "Month to month plans"]}
        />
        <nav className="hub-toc" aria-label="On this page">
          <a href="#best">Providers Compared</a><a href="#cost">Cost</a>
          <a href="#agencies">For Agencies</a><a href="#reports">Reports</a>
          <a href="#reviews">Reviews</a><a href="#choose">How to Choose</a>
          <a href="#margin">Margin Helper</a><a href="#related">Related Guides</a>
          <a href="#faq">FAQ</a>
        </nav>
        <div className="hub-problem-strip glass">
          <div><Wallet size={22} /><strong>Wholesale from $178 to $499</strong><span>Compare scope, setup and membership fees.</span></div>
          <div><TriangleAlert size={22} /><strong>Templated reports</strong><span>Your name is on work you did not do.</span></div>
          <div><MapPin size={22} /><strong>Software or fulfillment</strong><span>Know who actually does the monthly work.</span></div>
          <div><PhoneCall size={22} /><strong>Provider contacts client</strong><span>Ban it in writing before you share a client.</span></div>
        </div>
      </section>

      <section className="container section hv-light hv-light-cream" id="best">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">COMPARE BEFORE YOU RESELL</span>
          <h2>Best <span>White Label Local SEO Services</span> Compared</h2>
          <p>
            Best depends on your book: many similar local clients, a few
            locations each, or premium work with content and links.
            SaaSly USA has not bought these services and takes no
            affiliate fee on this page. Test one real client first.
          </p>
        </div></div>
        <VividCarousel
          title="Published white label local SEO plans on this page"
          caption="Published December 2026 prices. Confirm current price, scope, setup, contract and cancellation with each provider."
          items={[
            { name: "Map Ranking", tag: "From $299 per account", text: "Done-for-you Maps work: profile audit and optimization, geogrid tracking, review management, monthly content and white label reports on your domain. Month to month, no setup stated." },
            { name: "SEOReseller", tag: "Local $499 per client", text: "Simple per-client packages: profile only $299, local $499, national $699. No client contracts stated, thirty days notice to leave." },
            { name: "Local Owl", tag: "From $399 per location", text: "Profile, listings, reviews and location pages under your brand, branded reports and client logins, no client minimum, volume pricing at ten locations." },
            { name: "DashClicks", tag: "$299 to $499 plus setup", text: "Per-client tiers at $299, $399 and $499 with a $199 setup fee each in a November 2026 comparison. Confirm what each tier counts monthly." },
            { name: "AgencyPlatform", tag: "Local from $178 plus membership", text: "Lowest published entry at Gold member rates, with membership billed separately. One client costs more than the headline once membership is added." },
            { name: "Boostability", tag: "Published prices differ", text: "One December 2026 listing showed a $299 local starter; another showed $480 entry local. Different plans and dates, so confirm the exact plan in writing." },
          ]}
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">White label local SEO services by published price, term and watch outs</caption>
            <thead><tr><th>Provider</th><th>Published figure</th><th>What it can buy</th><th>Watch out</th><th>Source and date</th></tr></thead>
            <tbody>
              <tr><td>AgencyPlatform</td><td>Local $178 a month, Gold rate</td><td>Per-client local plan at member pricing</td><td>$50 membership billed separately</td><td>Pricing guide checked Dec 28, 2026</td></tr>
              <tr><td>Map Ranking</td><td>$299 / $699 / $899 / $1,099 per account</td><td>Profile, geogrid, reviews, content, branded reports</td><td>Higher tiers needed for website and citation depth</td><td>Vendor pricing page, December 2026</td></tr>
              <tr><td>DashClicks</td><td>$299 / $399 / $499 plus $199 setup</td><td>Tiered per-client fulfillment packages</td><td>Setup fee on every client account</td><td>Comparison checked Nov 21, 2026</td></tr>
              <tr><td>Local Owl</td><td>From $399 per location</td><td>Profile, listings, reviews, location pages, portal</td><td>Exact price agreed on a call</td><td>Vendor agency page, December 2026</td></tr>
              <tr><td>SEOReseller</td><td>Profile $299, local $499, national $699</td><td>Packaged per-client local and national plans</td><td>Deliverables must be listed in writing</td><td>Guides checked Nov 18 to 21 and Dec 2026</td></tr>
            </tbody>
          </table>
        </div>
        <InlineQuestions items={[
          { question: "How much do white label local SEO services cost?", answer: "Published December 2026 figures run $178 plus membership to $499 per client for local plans, with premium tiers above $699. Compare exact scope." },
          { question: "Which white label local SEO provider is best for agencies?", answer: "Map Ranking for done-for-you Maps work, SEOReseller for packaged plans, Local Owl for per-location work. Test one client before moving your book." },
          { question: "Are white label local SEO services worth it?", answer: "At $299 wholesale, $799 retail and ten clients, gross margin is $5,000 a month before your time. Judge report quality on a live test client." },
        ]} />
      </section>

      <section className="container section" id="cost">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">SOURCED COSTS</span>
          <h2>White Label Local SEO Services <span>Cost</span> Compared</h2>
          <p>
            Wholesale price sets your margin, so compare like with like:
            per client or per location, setup fees, memberships and exact
            monthly deliverables. The chart uses published December 2026 prices.
          </p>
        </div></div>
        <BarChart
          title="Published white label local SEO monthly prices"
          note="Monthly per client or location, checked December 2026, setup excluded"
          rows={[
            { label: "AgencyPlatform local, Gold rate", value: 178, display: "$178" },
            { label: "Map Ranking entry account", value: 299, display: "$299" },
            { label: "DashClicks entry tier", value: 299, display: "$299" },
            { label: "Local Owl per location from", value: 399, display: "$399" },
            { label: "SEOReseller local per client", value: 499, display: "$499" },
          ]}
          caption="December 2026 published prices. AgencyPlatform membership and DashClicks setup are extra; confirm current price and scope with each provider."
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">Where published prices differ, shown plainly</caption>
            <thead><tr><th>Provider</th><th>Figure A</th><th>Figure B</th><th>What it means</th></tr></thead>
            <tbody>
              <tr><td>Boostability local</td><td>$299 starter, Sep 2026 audit</td><td>$480 entry, checked Nov 20, 2026</td><td>Different plans or dates; get the plan named</td></tr>
              <tr><td>51Blocks</td><td>From $325, reseller page</td><td>$429 all-inclusive, homepage</td><td>Ask which figure your clients are billed at</td></tr>
              <tr><td>Resale markup guidance</td><td>1.7 to 3 times wholesale</td><td>2 to 4 times wholesale</td><td>Guidance only; your support level sets price</td></tr>
            </tbody>
          </table>
        </div>
        <p className="copy-body">
          Published prices differ because entry tiers buy different work. A
          narrow plan may cover profile maintenance and a handful of
          citations, while a premium tier adds content, links and AI
          search work. Treat every figure here as a dated asking price,
          then confirm deliverables, term and cancellation in writing.
        </p>
        <InlineQuestions items={[
          { question: "What should agencies charge for white label local SEO?", answer: "December 2026 guidance spans 1.7 to 4 times wholesale. At $299 wholesale and $799 retail you keep $500 per client before your time." },
          { question: "What are premium white label SEO services?", answer: "Premium tiers add website, schema, citation, content, link and AI search work above profile and Maps basics, from $699 per account in one ladder." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="agencies">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">AGENCY ROUTE</span>
          <h2>White Label Local SEO Services <span>for Agencies</span></h2>
          <p>
            Keep sales, pricing, contracts and quality checks in your
            agency. Outsource the repeatable delivery: profile work,
            citations, reviews, tracking and reporting. Your name is on
            every report, so quality control is not optional.
          </p>
        </div></div>
        <GradientCards cols={4} items={[
          [MapPin, "Profile and categories", "Categories, services, hours, photos and edit monitoring for every client location."],
          [Star, "Reviews routine", "Review requests after each job and replies approved under your brand rules."],
          [FileText, "Citations and pages", "Consistent name, address and phone listings plus location and service pages."],
          [PhoneCall, "Calls in the report", "Profile calls, direction requests and booked work, not rankings alone."],
        ]} />
        <SplitPanel
          goodTitle="Useful white label partner signs"
          good={["Published per client price and exact monthly deliverables", "Reports, logins and emails fully under your brand", "Month to month terms with clear cancellation", "Provider never contacts your client without approval", "Client keeps profile ownership, partner is manager"]}
          badTitle="Harmful white label partner signs"
          bad={["Guaranteed rankings or map pack positions", "Templated reports you must rewrite before sending", "Bought reviews, fake locations or spam links", "Provider demands profile ownership or client contact", "White label only after a pricier plan upgrade"]}
        />
        <p className="copy-body">
          Google third-party policy is plain: the business keeps
          ownership or co-ownership of its profile, agencies are invited
          as manager not owner, and control must be returned within
          seven business days of notice. Build that into every client
          and partner agreement from day one.
        </p>
      </section>

      <section className="container section" id="reports">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">REPORTS AND DASHBOARD</span>
          <h2>White Label Local SEO <span>Reports</span> and Dashboard</h2>
          <p>
            A report your client opens beats a data dump. Show calls,
            direction requests and bookings first, then map visibility
            across the service area, review movement and exact work done.
          </p>
        </div></div>
        <div className="hub-two-cards copy-gap">
          <article className="glass hub-check-card">
            <h3>Worked Example: Ten Clients</h3>
            <p>Example only. Buy at $299, sell at $799, place ten clients: cost $2,990, revenue $7,990, gross margin $5,000 a month before your account management time.</p>
          </article>
          <article className="glass hub-check-card">
            <h3>Worked Example: Five Clients</h3>
            <p>Example only. Buy at $499, sell at $999, place five clients: cost $2,495, revenue $4,995, gross margin $2,500 a month before setup fees and your time.</p>
          </article>
        </div>
        <InlineQuestions items={[
          { question: "Do white label reports carry my agency brand?", answer: "They should, including dashboards, logins, review emails and report links on your domain. Confirm the exact plan, not only the headline." },
          { question: "What should a white label local SEO report show?", answer: "Calls and profile actions first, map visibility across the area, reviews and work done. One ranking point cannot describe a service area." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-cream" id="reviews">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">REVIEWS AND PROOF</span>
          <h2>White Label Local SEO Services <span>Reviews</span></h2>
          <p>
            Agency owners ask the same question in forums: who do you
            use, and do they produce real results? Answer it with a paid
            test on one real client, judged on work quality and calls.
          </p>
        </div></div>
        <FlowSteps
          title="A safe partner test"
          note="One client before your whole book"
          steps={[
            [ClipboardList, "Baseline first", "Calls, profile actions, reviews and map visibility"],
            [Wallet, "Place one client", "Month to month plan, exact deliverables in writing"],
            [Search, "Check the work", "Profile edits, citations, replies and report quality"],
            [BadgeCheck, "Count the calls", "Which actions produced inquiries and booked work"],
            [Compass, "Scale or stop", "Compare margin and quality with doing it in house"],
          ]}
          caption="A white label partner earns your book with client-ready work and booked customers, not with ranking screenshots alone."
        />
        <GradientCards cols={3} items={[
          [ShieldCheck, "Local SEO White Label Services", "The same model with words swapped: specialist delivery, your brand, your client, your price. Judge the work, not the label."],
          [Building2, "Private White Label SEO Services", "Private means the provider stays invisible in reports, logins, emails and calls. Confirm every client touchpoint."],
          [FileText, "White Label SEO Tools", "Tools give tracking and branded reports while your team works. Fulfillment buys back delivery time at a higher per client cost."],
        ]} />
      </section>

      <section className="container section" id="choose">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">CHOOSE WELL</span>
          <h2>How to Choose <span>White Label Local SEO Services</span></h2>
          <p>
            Ask every provider the same questions and compare written
            answers. Walk away from guaranteed rankings, secret methods
            and any plan that will not name monthly work.
          </p>
        </div></div>
        <ChecklistPanel title="Questions to ask before you resell" items={[
          "What exact work happens each month, counted in posts, citations, pages or replies?",
          "Is pricing per client, per location or per account, and what setup or membership fees apply?",
          "Do reports, dashboards, logins and review emails all carry my brand and domain?",
          "Will you ever contact my client, and is that banned in the agreement?",
          "Who owns the Google Business Profile, and what access do you need?",
          "What is the minimum term, cancellation notice and exit handover?",
          "Can I test one real client month to month before scaling?",
          "What will you not do at this price?",
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="margin">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">FREE WORKING HELPER</span>
          <h2>White Label Local SEO <span>Margin Helper</span></h2>
          <p>Match wholesale cost, retail price and client count before you sign a partner.</p>
        </div></div>
        <MarginHelper />
      </section>

      <section className="container section" id="related" aria-label="Related guides">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">KEEP READING</span>
          <h2>Related <span>SEO Services Guides</span></h2>
          <p>Start with the hub, then compare local and automotive plans your clients may buy direct.</p>
        </div></div>
        <div className="tool-related-grid">
          <Link to="/category/seo-services" className="glass hub-related-card"><Scale size={24} /><h3>SEO Services Hub</h3><p>Service types compared, sourced costs, red flags and questions to ask before you hire.</p><span className="text-link">Read the hub <ArrowRight size={15} /></span></Link>
          <Link to="/local-seo-services-near-me" className="glass hub-related-card"><MapPin size={24} /><h3>Local SEO Services Near Me</h3><p>Map pack work, published per location cost, reviews, citations and red flags compared.</p><span className="text-link">Compare local providers <ArrowRight size={15} /></span></Link>
          <Link to="/automotive-seo-services" className="glass hub-related-card"><Wallet size={24} /><h3>Automotive SEO Services</h3><p>Dealership and repair shop SEO compared by cost per rooftop and work included.</p><span className="text-link">Compare automotive plans <ArrowRight size={15} /></span></Link>
          <Link to="/seo-services-near-me" className="glass hub-related-card"><Building2 size={24} /><h3>SEO Services Near Me</h3><p>Local providers compared by published cost, contract terms and customers needed.</p><span className="text-link">Compare nearby providers <ArrowRight size={15} /></span></Link>
        </div>
      </section>

      <section className="container section hv-light hv-light-sky" id="faq" aria-label="Frequently asked questions">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">QUESTIONS, ANSWERED</span>
          <h2>White Label Local SEO Services <span>FAQ</span></h2>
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
          <span className="eyebrow">TEST ONE CLIENT FIRST</span>
          <h2>White Label Local SEO Services<br /><span>Cost and Margin Comparison</span></h2>
          <p>Pick the partner whose work you can put your name on, then scale client by client.</p>
          <a href="#margin" className="button primary">Check Your Margin <ArrowRight size={18} /></a>
          <div className="cta-orbit" aria-hidden="true" />
        </div>
        <DisclosureNote />
      </section>
      <MascotChat pageTitle="White Label Local SEO Services" summary="White label local SEO services compared by published per client cost, margin, reports, contract terms and exact work included for agencies." faqs={faqs} />
    </main>
  );
}
