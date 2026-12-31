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

// Primary keyword: houston seo services. SaaSly USA does not sell Houston
// SEO. Independent comparison guide. Prices are named published figures
// read in December 2026, never a quote and never from a search summary.
const faqs = [
  { question: "How much does Houston SEO cost?", answer: "Published December 2026 figures start at $395 a month at Greener SEO for narrow local work, with Spade Design tiers at $800, $1,500 and $2,500, ASTOUNDZ Foundation at $1,495 for one location, FOG Digital Marketing at $1,500, $3,000 and $5,000, and OuterBox Enterprise starting at $7,000+ a month. Guides put single-location Houston businesses at $800 to $2,000 a month and competitive categories at $2,000 to $5,000." },
  { question: "How much should SEO services cost in Houston?", answer: "Match the fee to locations, competition and work counted each month. A one-location foundation plan near $1,495 can be fair when profile, citations, technical fixes and reporting are named. A $395 entry range only helps if the written scope covers your bottleneck. Compare first year totals and exact deliverables, not headlines." },
  { question: "Which SEO agency in Houston is considered the best?", answer: "There is no single best for every business. ASTOUNDZ suits a one-location firm wanting published pricing and no long-term contract. TopSpot, acquired by OuterBox in June 2024, suits B2B and industrial firms wanting a Houston team and quote-based scope; it is not independent of OuterBox. Greener SEO suits a lower entry local test. SaaSly USA has not bought these services; verify examples yourself." },
  { question: "Is SEO still a thing in 2027?", answer: "Yes. Houston buyers still search Google, Maps and AI answers before calling. The work now covers profile, reviews, service pages, technical health and being named in AI answers. Any provider guaranteeing a number one ranking is a red flag; Google says no one can guarantee that." },
  { question: "What do Houston SEO services include?", answer: "Real Houston SEO services include Google Business Profile work, categories and services, reviews routine, service and suburb pages with local proof, citations, technical fixes, content and call reporting. Ask for exact monthly counts, locations covered and who owns every account." },
  { question: "Are Houston SEO services worth it?", answer: "They can be when Houston searches bring profitable customers. At $500 profit per customer, a $1,495 monthly plan needs about three extra customers a month to cover itself. It is not worth it if reports show rankings only and never calls, inquiries or booked work." },
  { question: "How long do Houston SEO services take to work?", answer: "Profile, category and citation fixes can show early signals in weeks. Service pages, reviews and local proof usually need three to six months to judge in a metro this large, longer against law, dental, HVAC and roofing competitors." },
  { question: "What are affordable Houston SEO services?", answer: "Affordable means right sized. Greener SEO local work starts at $395 a month within a wide range, and Spade Design starts at $800. Confirm what the entry tier actually does each month, because a cheap plan that only sends a report is expensive." },
  { question: "Do Houston SEO services help with Google Maps?", answer: "Yes, that is core work for local firms. Google ranks local results on relevance, distance and prominence. Profile categories, services, reviews, photos, citations and matching service pages improve relevance and prominence. Distance depends on the searcher." },
  { question: "Should a small Houston business hire SEO help?", answer: "Start free with profile, reviews and service pages. Hire help when map pack competitors outrank you, suburbs need more pages than you can write, or citations and reporting take owner time. Month to month terms keep the test honest." },
  { question: "What results should Houston SEO report?", answer: "Calls, booked work, profile actions, direction requests, service page inquiries and work delivered each month. Rankings and traffic are supporting signals. If a report never connects work to customers, renewal is a guess." },
  { question: "Can AI replace Houston SEO services?", answer: "AI can draft pages and summarize reviews. It cannot own your profile, earn real reviews, take job photos, fix citations or answer calls. Ask any provider what is automated and who checks Houston facts before publishing." },
  { question: "Why do Houston SEO prices differ so much?", answer: "Scope differs: a $395 entry range, an $800 website care tier, a $1,495 one-location foundation, a $5,000 market leader tier and an OuterBox Enterprise tier starting at $7,000+ are different products. Locations, suburbs, content counts, links and contract length move the price." },
  { question: "What should I own if I cancel Houston SEO?", answer: "Your domain, website, Google Business Profile, Analytics, Search Console, call tracking numbers, pages, citations and reports. Confirm in writing before signing, especially where hosting or the website is bundled." },
  { question: "How many extra customers must Houston SEO win?", answer: "Divide the monthly fee by profit per customer. At $500 profit, $395 needs about one extra customer a month, $800 needs two, and $1,495 needs three. Add setup and strategy fees across the first year before judging." },
];

export const Route = createFileRoute("/houston-seo-services")({
  head: () => ({
    ...pageHead(
      "Houston SEO Services Compared by Cost 2027",
      "Compare Houston SEO services by published monthly cost, contract terms, exact work included and customers needed to break even.",
      "/houston-seo-services",
    ),
    scripts: [
      jsonLdScript(breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "SEO Services", path: "/category/seo-services" },
        { name: "Houston SEO Services", path: "/houston-seo-services" },
      ])),
      jsonLdScript(faqSchema(faqs)),
      jsonLdScript({
        "@context": "https://schema.org", "@type": "ItemList",
        name: "Houston SEO services compared by published monthly price",
        itemListElement: [
          "Greener SEO local from $395 a month",
          "Spade Design from $800 a month",
          "ASTOUNDZ Foundation $1,495 a month, one location",
          "FOG Digital Marketing from $1,500 a month",
          "ASTOUNDZ Growth $2,495 a month, up to two locations",
          "OuterBox Enterprise starts at $7,000+ a month",
        ].map((name, i) => ({ "@type": "ListItem", position: i + 1, name })),
      }),
    ],
  }),
  component: HoustonSeoServices,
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
  { name: "Greener SEO local from", price: 395 },
  { name: "Spade Design foundation", price: 800 },
  { name: "ASTOUNDZ Foundation, one location", price: 1495 },
  { name: "FOG Digital Marketing foundation", price: 1500 },
  { name: "ASTOUNDZ Growth, up to two locations", price: 2495 },
  { name: "OuterBox Enterprise (starting price)", price: 7000 },
];

function CustomersHelper() {
  const [profitText, setProfitText] = useState("500"); const profit = parseNumericField(profitText, 1, 100000);
  const rows = useMemo(() => plans.map((p) => ({
    ...p,
    year: p.price * 12,
    customers: Math.max(1, Math.ceil(p.price / Math.max(1, profit))),
  })), [profit]);
  return (
    <div className="glass copy-widget">
      <h3 className="copy-widget-title">Houston SEO Services Customers Helper</h3>
      <p>Enter profit per new customer. The helper shows each published plan, its twelve month total before any setup or strategy fee, and extra customers a month needed to cover the monthly fee. Published December 2026 prices, with OuterBox Enterprise starting at $7,000+ a month; the helper uses that $7,000 starting figure, so its twelve month total is a floor. Confirm scope and current price with each provider.</p>
      <label>Profit per new customer in dollars
        <input {...numericFieldProps(profitText, setProfitText)} /><NumericFieldNote text={profitText} min={1} max={100000} />
      </label>
      <div className="hub-table-wrap">
        <table className="hub-table">
          <caption className="hub-table-caption">Published plans against your profit per customer</caption>
          <thead><tr><th>Published plan</th><th>Monthly</th><th>Twelve months</th><th>Extra customers to cover it</th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.name}><td>{r.name}</td><td>${r.price.toLocaleString("en-US")}</td>
              <td>${r.year.toLocaleString("en-US")}</td><td>{r.customers} a month</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="tool-note">Worked check: at $500 profit per customer, $395 needs about 1 extra customer a month, $800 needs 2, and $1,495 needs 3. Twelve months at $1,495 is $17,940 before any strategy fee.</p>
    </div>
  );
}

function HoustonSeoServices() {
  return (
    <main className="page-vivid">
      <SampleHero
        breadcrumb={<nav className="hub-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><ArrowRight size={12} aria-hidden="true" /><Link to="/category/seo-services">SEO Services</Link><ArrowRight size={12} aria-hidden="true" /><span aria-current="page">Houston SEO Services</span></nav>}
        eyebrow="Service Guide · 2027"
        title="Houston SEO Services"
        subcopy="Houston SEO compared by published price, contract term and exact monthly work, from Katy to The Woodlands, so you can judge any quote by the customers it must win."
        primary={{ label: "Compare Providers", href: "#best" }}
        secondary={{ label: "Customers Helper", href: "#customers" }}
        trust={["Independent guide", "SaaSly USA does not sell Houston SEO", "No affiliate links on this page"]}
        caption="Houston buyers choose from the map and the first page. Be the firm they can find and trust."
        chip={{ label: "Prices checked", detail: "Named providers, December 2026" }}
      />
      <PageTools title="Houston SEO Services" summary="Houston SEO services compared by published monthly cost, contract terms, exact work included and customers needed to break even." pdfHref="/pdf/houston-seo-services-guide.pdf" pdfLabel="Free PDF: Houston SEO Guide" />

      <section className="container section" aria-label="The short answer">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE SHORT ANSWER</span>
          <h2>What Are <span>Houston SEO Services?</span></h2>
          <p className="hub-direct-answer">
            Houston SEO services help a Houston business appear in Google
            Search, Maps and AI answers when nearby customers search, through
            profile work, reviews, service pages and local proof. Published
            December 2026 prices start at $395 a month, and OuterBox
            Enterprise starts at $7,000+ a month. SaaSly USA does not sell these
            services; this guide helps you choose well.
          </p>
        </div></div>
        <ImageBand
          src="/pages/houston-seo-services.webp"
          alt="Houston skyline at twilight with a glowing map pin over the city"
          title="Win the customer, not only the ranking"
          text="Houston is many markets in one city. Profile, reviews and suburb pages decide who gets the call in each area."
          chips={["Map pack first", "Reviews every week", "Calls in the report"]}
        />
        <nav className="hub-toc" aria-label="On this page">
          <a href="#best">Providers Compared</a><a href="#cost">Cost</a>
          <a href="#small-business">Small Business</a><a href="#professional">Professional</a>
          <a href="#reviews">Reviews</a><a href="#choose">How to Choose</a>
          <a href="#customers">Customers Helper</a><a href="#related">Related Guides</a>
          <a href="#faq">FAQ</a>
        </nav>
        <div className="hub-problem-strip glass">
          <div><Wallet size={22} /><strong>Quotes from $395; OuterBox Enterprise $7,000+</strong><span>That figure is a starting price. Compare twelve month totals and exact work.</span></div>
          <div><TriangleAlert size={22} /><strong>Guaranteed ranking offers</strong><span>Google warns no one can guarantee number one.</span></div>
          <div><MapPin size={22} /><strong>Duplicate suburb pages</strong><span>Same text with city names swapped can harm you.</span></div>
          <div><PhoneCall size={22} /><strong>Reports with no calls</strong><span>Judge renewal on booked work delivered.</span></div>
        </div>
      </section>

      <section className="container section hv-light hv-light-cream" id="best">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">COMPARE BEFORE YOU HIRE</span>
          <h2>Best <span>Houston SEO Services</span> Compared</h2>
          <p>
            Best depends on your starting point: one location, several
            suburbs, a B2B sales cycle, or a competitive trade. SaaSly USA
            has not bought these services and takes no affiliate fee on
            this page. Confirm every figure before you pay.
          </p>
        </div></div>
        <VividCarousel
          title="Published Houston SEO plans on this page"
          caption="Published December 2026 figures from $395 a month, with OuterBox Enterprise starting at $7,000+ a month. Confirm current price, scope, setup, contract and cancellation with each provider."
          items={[
            { name: "Greener SEO", tag: "Local from $395 a month", text: "Houston local range $395 to $3,000 and up for map pack work, profile setup from $295 one time. The wide range means scope decides your quote." },
            { name: "Spade Design", tag: "$800, $1,500, $2,500 tiers", text: "Hosting and profile at foundation, content, citations and map pack work higher up. Confirm what each tier counts monthly." },
            { name: "ASTOUNDZ", tag: "Foundation $1,495 a month", text: "One location, technical fixes, profile setup and optimization, citations and monthly local visibility review. No long-term contract stated." },
            { name: "FOG Digital Marketing", tag: "$1,500, $3,000, $5,000 tiers", text: "Foundation, growth and market leader tiers with no long-term contract stated. Built for firms that judge SEO by calls." },
            { name: "TopSpot", tag: "Custom quote, Houston team", text: "Houston based since 2003, acquired by OuterBox in June 2024, strong B2B and industrial angle. No published starting price, so budget starts with a proposal." },
            { name: "Coalition Technologies", tag: "Metro local average $2,000", text: "Custom retainer model. A December 2026 guide puts metropolitan local SEO at an average of $2,000 a month; confirm your written scope." },
          ]}
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">Houston SEO services by published price, term and watch outs</caption>
            <thead><tr><th>Provider</th><th>Published figure</th><th>What it can buy</th><th>Watch out</th><th>Source and date</th></tr></thead>
            <tbody>
              <tr><td>Greener SEO</td><td>Local $395 to $3,000+ a month</td><td>Profile, citations, reviews, content, local links</td><td>Wide range; entry scope must be written</td><td>Vendor pricing page, December 2026</td></tr>
              <tr><td>Spade Design</td><td>$800 / $1,500 / $2,500 a month</td><td>Hosting, profile, content and map pack tiers</td><td>Confirm exit ownership of site and hosting</td><td>Houston cost guide checked Dec 3, 2026</td></tr>
              <tr><td>ASTOUNDZ</td><td>Foundation $1,495, Growth $2,495</td><td>One then two locations, technical, profile, citations, reporting</td><td>Confirm any strategy fee before budgeting</td><td>Vendor Houston page, December 2026</td></tr>
              <tr><td>FOG Digital Marketing</td><td>$1,500 / $3,000 / $5,000 a month</td><td>Foundation to market leader local programs</td><td>Top tier needs call volume to justify</td><td>Houston cost guide checked Dec 3, 2026</td></tr>
              <tr><td>OuterBox</td><td>Essentials $2,000, Pro $3,000, Enterprise starts at $7,000+ a month</td><td>Houston office, integrated SEO, paid media and reporting for commercial and industrial firms</td><td>No long-term contract stated on its SEO packages page; get your term and cancellation notice in writing before you sign</td><td><a href="https://www.outerboxdesign.com/digital-marketing-services/search-marketing/search-engine-optimization/seo-packages" rel="nofollow noopener" target="_blank">OuterBox SEO packages</a>, Dec 2026</td></tr>
              <tr><td>TopSpot</td><td>Custom quote, no starting price</td><td>B2B and industrial SEO with work journal</td><td>Total cost unknown until proposal</td><td>Vendor Houston page, December 2026; OuterBox acquisition announced June 2024</td></tr>
            </tbody>
          </table>
        </div>
        <InlineQuestions items={[
          { question: "How much does Houston SEO cost?", answer: "Published December 2026 figures start at $395 a month, with OuterBox Enterprise starting at $7,000+ a month and single-location guides at $800 to $2,000. Compare twelve month totals." },
          { question: "Which SEO agency in Houston is considered the best?", answer: "ASTOUNDZ for published one-location pricing, TopSpot, now part of OuterBox, for B2B quote-based work, Greener SEO for a lower entry local test. Verify examples yourself." },
          { question: "Are Houston SEO services worth it?", answer: "At $500 profit per customer, a $1,495 plan needs about three extra customers a month. Judge on calls and booked work, not rankings alone." },
        ]} />
      </section>

      <section className="container section" id="cost">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">SOURCED COSTS</span>
          <h2>Houston SEO Services <span>Cost</span> Compared</h2>
          <p>
            Published prices are the honest starting point. The chart uses
            vendor and guide figures from December 2026, with OuterBox Enterprise starting at $7,000+ a month. A quote far
            above these tiers must name the extra locations, suburbs,
            pages, links and reporting it buys, in writing.
          </p>
        </div></div>
        <BarChart
          title="Published Houston SEO monthly prices"
          note="Monthly, December 2026, setup excluded"
          rows={[
            { label: "Greener SEO local from", value: 395, display: "$395" },
            { label: "Spade Design foundation", value: 800, display: "$800" },
            { label: "ASTOUNDZ Foundation one location", value: 1495, display: "$1,495" },
            { label: "FOG Digital Marketing foundation", value: 1500, display: "$1,500" },
            { label: "ASTOUNDZ Growth two locations", value: 2495, display: "$2,495" },
            { label: "OuterBox Enterprise, starting", value: 7000, display: "$7,000+" },
          ]}
          caption="December 2026 figures. Greener SEO local work can run to $3,000 and up, and OuterBox Enterprise starts at $7,000+ a month and scales with complexity; confirm current price and scope with each provider."
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">What published guides say, with disagreement shown</caption>
            <thead><tr><th>Source</th><th>Figure</th><th>What it means</th></tr></thead>
            <tbody>
              <tr><td>Houston cost guide, prices checked Dec 3, 2026</td><td>Single location $800 to $2,000, competitive $2,000 to $5,000</td><td>Law, dental, HVAC, roofing and med spa need more</td></tr>
              <tr><td>Vendor rate cards, December 2026</td><td>$395 entry range; OuterBox Enterprise starts at $7,000+ a month</td><td>Different scope at each level; compare exact work</td></tr>
              <tr><td>Coalition Technologies guide, December 2026</td><td>Metropolitan local average $2,000 a month</td><td>An average, not a package price for your firm</td></tr>
              <tr><td>SEOchat Houston census, end Dec 2026</td><td>126 Houston companies listed, 37 show a price, middle price $1,300 a month</td><td>Most Houston firms quote privately; printed floors in the census ran from Greener SEO at $395 to EWR at $4,000</td></tr>
            </tbody>
          </table>
        </div>
        <p className="copy-body">
          Published sources differ because scope differs and Houston is not one
          market. A calm category in Spring and a roofing firm fighting
          across Greater Houston are different jobs. Treat every figure
          here as a dated asking price, then confirm current price,
          setup, term and deliverables on a written proposal.
        </p>
        <InlineQuestions items={[
          { question: "Why do Houston SEO prices differ so much?", answer: "An entry range, a website care tier, a one-location foundation and a market leader tier are different products. Locations and suburbs move price." },
          { question: "How many extra customers must Houston SEO win?", answer: "Monthly fee divided by profit per customer. At $500 profit: $395 needs about 1 customer, $800 needs 2, $1,495 needs 3." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="small-business">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">SMALL BUSINESS ROUTE</span>
          <h2>Houston SEO Services <span>for Small Businesses</span></h2>
          <p>
            A small Houston firm wins on local proof. Google names three
            local ranking factors: relevance, distance and prominence. You
            cannot move the searcher, but profile, reviews and service
            pages improve the other two every month.
          </p>
        </div></div>
        <GradientCards cols={4} items={[
          [MapPin, "Profile and categories", "Primary category, services, hours, areas and real job photos for your Houston location."],
          [Star, "Reviews every week", "Ask every happy customer, reply to every review. Never buy or filter reviews."],
          [FileText, "Service and suburb pages", "One strong page per service and area with local proof, not duplicate city text."],
          [PhoneCall, "Calls counted", "Track calls and booked work by page and profile, including AI answer referrals."],
        ]} />
        <SplitPanel
          goodTitle="Useful Houston SEO signs"
          good={["Published price and exact monthly deliverables", "Month to month or short notice to cancel", "Work reported from accounts you own", "Houston examples you can verify yourself", "Calls and booked work in the report"]}
          badTitle="Harmful Houston SEO signs"
          bad={["Guaranteed number one or map pack rankings", "Duplicate suburb pages with swapped city names", "Bought reviews, fake locations or spam links", "Long contract with no written deliverables", "Your website, profile or data held hostage"]}
        />
        <p className="copy-body">
          Google is plain about local ranking: there is no way to request
          or pay for a better local ranking, and no one can guarantee a
          number one ranking. You are responsible for the actions of
          companies you hire, so a cheap review or link scheme can cost
          far more than it saves.
        </p>
      </section>

      <section className="container section" id="professional">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">PROFESSIONAL STANDARD</span>
          <h2>Professional Houston SEO <span>Services</span></h2>
          <p>
            Professional work is a system: audit, profile and citation
            fixes, service and suburb pages with real local proof, review
            routine, technical repairs and honest call reporting. Ask who
            does each part and what happens in month one, two and three.
          </p>
        </div></div>
        <div className="hub-two-cards copy-gap">
          <article className="glass hub-check-card">
            <h3>Worked Example: Entry Plan Year</h3>
            <p>Example only. Greener SEO local from $395 a month is $4,740 in twelve months if your quote lands at the floor. At $500 profit per customer, it needs about one extra customer a month before add-ons.</p>
          </article>
          <article className="glass hub-check-card">
            <h3>Worked Example: Foundation Year</h3>
            <p>Example only. ASTOUNDZ Foundation at $1,495 a month is $17,940 in twelve months before any strategy fee. At $500 profit per customer, it needs about three extra customers a month.</p>
          </article>
        </div>
        <InlineQuestions items={[
          { question: "What do Houston SEO services include?", answer: "Profile work, reviews, service and suburb pages, citations, technical fixes, content and call reporting, with exact monthly counts in writing." },
          { question: "Can AI replace Houston SEO services?", answer: "AI can draft and summarize. It cannot own your profile, earn reviews, take job photos or answer calls." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-cream" id="reviews">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">REVIEWS AND PROOF</span>
          <h2>Houston SEO Services <span>Reviews</span> and Local Proof</h2>
          <p>
            Reviews settle the choice once you appear in the map pack.
            Recent, detailed and replied to beats a large old pile. Show
            real Houston jobs, areas, prices and people, not only claims.
          </p>
        </div></div>
        <FlowSteps
          title="A safe ninety day test"
          note="Judged on booked work"
          steps={[
            [ClipboardList, "Baseline first", "Calls, booked work, profile actions and Search Console"],
            [Wallet, "Pick the tier", "Match budget to bottleneck, not to the promise"],
            [Search, "Check monthly work", "Pages, fixes, citations and reviews actually delivered"],
            [BadgeCheck, "Count the calls", "Which pages and profile actions produced customers"],
            [Compass, "Renew or stop", "Compare customer profit with total cost"],
          ]}
          caption="Houston SEO earns renewal with delivered work and booked customers, not with ranking screenshots alone."
        />
        <GradientCards cols={3} items={[
          [ShieldCheck, "Affordable Houston SEO Services", "Affordable means right sized: entry local range, foundation tier or market leader program matched to your areas and customer profit."],
          [Building2, "Houston SEO Company", "A company adds team depth across site, ads and SEO. Verify Houston proof instead of trusting size alone."],
          [FileText, "Free Houston SEO Start", "Profile, categories, reviews and service pages cost your time only and come before any paid plan."],
        ]} />
      </section>

      <section className="container section" id="choose">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">CHOOSE WELL</span>
          <h2>How to Choose <span>Houston SEO Services</span></h2>
          <p>
            Ask every provider the same questions and compare written
            answers. Walk away from guaranteed rankings, secret methods
            and any plan that will not name monthly work.
          </p>
        </div></div>
        <ChecklistPanel title="Questions to ask before you hire" items={[
          "What exact work happens each month, counted in pages, fixes, citations or reviews?",
          "Which Houston locations, suburbs and profiles are covered at this price?",
          "Can I see recent Houston examples I can verify myself?",
          "What is the minimum term, cancellation notice and every setup or add-on fee?",
          "Do I own the domain, website, Business Profile, Analytics and Search Console?",
          "How will calls and booked work be counted, including AI answer referrals?",
          "What do I keep if I cancel, including pages, citations and reports?",
          "What will you not do at this price?",
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="customers">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">FREE WORKING HELPER</span>
          <h2>Houston SEO Services <span>Customers Helper</span></h2>
          <p>Match your profit per customer to each published plan before you talk to a provider.</p>
        </div></div>
        <CustomersHelper />
      </section>

      <section className="container section" id="related" aria-label="Related guides">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">KEEP READING</span>
          <h2>Related <span>SEO Services Guides</span></h2>
          <p>Start with the hub, then compare local and Denver plans.</p>
        </div></div>
        <div className="tool-related-grid">
          <Link to="/category/seo-services" className="glass hub-related-card"><Scale size={24} /><h3>SEO Services Hub</h3><p>Service types compared, sourced costs, red flags and questions to ask before you hire.</p><span className="text-link">Read the hub <ArrowRight size={15} /></span></Link>
          <Link to="/local-seo-services-near-me" className="glass hub-related-card"><MapPin size={24} /><h3>Local SEO Services Near Me</h3><p>Map pack work, published per location cost, reviews, citations and red flags compared.</p><span className="text-link">Compare local providers <ArrowRight size={15} /></span></Link>
          <Link to="/denver-seo-services" className="glass hub-related-card"><Wallet size={24} /><h3>Denver SEO Services</h3><p>Denver providers compared by entry tier, contract totals and exact monthly work.</p><span className="text-link">Compare Denver providers <ArrowRight size={15} /></span></Link>
          <Link to="/plumber-seo-services" className="glass hub-related-card"><Building2 size={24} /><h3>Plumber SEO Services</h3><p>Trade SEO compared by published cost, setup fees, contract terms and jobs needed.</p><span className="text-link">Compare trade plans <ArrowRight size={15} /></span></Link>
        </div>
      </section>

      <section className="container section hv-light hv-light-sky" id="faq" aria-label="Frequently asked questions">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">QUESTIONS, ANSWERED</span>
          <h2>Houston SEO Services <span>FAQ</span></h2>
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
          <span className="eyebrow">START LOCAL, MEASURE CUSTOMERS</span>
          <h2>Houston SEO Services<br /><span>Cost and Provider Comparison</span></h2>
          <p>Name your bottleneck, pick the tier that fixes it, and judge renewal on booked work.</p>
          <a href="#customers" className="button primary">Check Customers Needed <ArrowRight size={18} /></a>
          <div className="cta-orbit" aria-hidden="true" />
        </div>
        <DisclosureNote />
      </section>
      <section className="container section"><div className="hub-section-head"><div><span className="section-eyebrow">COMPLETE GUIDE</span><h2>Houston SEO Services by Business Type</h2><p>Industrial and B2B firms should judge Houston providers on technical depth, case proof and proposal scope. One-location local firms should judge map pack work, reviews and published starting price first. TopSpot is part of OuterBox since June 2024, so compare it as one group, not two independent choices.</p></div></div></section>
      <MascotChat pageTitle="Houston SEO Services" summary="Houston SEO services compared by published monthly cost, contract terms, exact work included and customers needed to break even." faqs={faqs} />
    </main>
  );
}
