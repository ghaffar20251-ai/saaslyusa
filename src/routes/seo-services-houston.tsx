import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowRight, BadgeCheck, Building2, CalendarClock, ClipboardList, Compass, Eye, FileText, KeyRound, MapPin, Scale, Search, ShieldCheck, Store, Wallet } from "lucide-react";
import { SampleHero } from "@/components/saasly/hero";
import { ImageBand } from "@/components/saasly/home-visuals";
import { BarChart, ChecklistPanel, FlowSteps, GradientCards, SplitPanel, VividCarousel } from "@/components/saasly/page-visuals";
import { MascotChat, PageTools } from "@/components/saasly/value-stack";
import { DisclosureNote } from "@/components/saasly/site";
import { breadcrumbSchema, faqSchema, jsonLdScript, pageHead } from "@/lib/catalog";

// Primary keyword: seo services houston. Independent buying guide.
// Prices named source checked December 2026. No price from AI Overview.
const faqs = [
  { question: "How much does Houston SEO cost?", answer: "Printed Houston entry prices run from $395 a month at Greener SEO to $2,000 at OuterBox, and a December 2026 census of 126 Houston companies found only 37 showing a price, with a middle price of $1,300. Single-location programs commonly run $800 to $2,000." },
  { question: "Which SEO agency in Houston is considered the best?", answer: "Best depends on your business type. Map results show ASTOUNDZ, OuterBox and Actual SEO Media, but stars do not prove scope. ASTOUNDZ suits B2B and multi-location, OuterBox ecommerce and industrial, and a local specialist suits one location. Interview two or three with counted scope." },
  { question: "What does seo services houston include?", answer: "Counted work: Business Profile and listings, service and suburb pages, technical fixes, content, internal links, review process, ethical links, AI search visibility work and reporting against calls, forms and revenue. Ask for monthly counts before you sign." },
  { question: "How much does seo services houston cost?", answer: "Published starts include Greener SEO from $395, Spade Design $800, ASTOUNDZ Foundation $1,495 for one location, FOG Digital $1,500 and OuterBox Essentials $2,000. Contract length and setup fees change the real total, so count the full commitment." },
  { question: "How to choose seo services houston companies?", answer: "Shortlist by business type first, then compare counted scope, total commitment, ownership and recent reviews. Check whether the firm is truly in Houston, who edits your site and profile, and how enquiries are tracked from month one." },
  { question: "How long does seo services houston take?", answer: "Google says changes take hours to several months to reflect in local results. Judge shipped work monthly and calls and forms over three to six months, especially in competitive Houston categories like law, HVAC and dental." },
  { question: "Is seo services houston worth it?", answer: "Worth it when customer profit covers the commitment. At $1,495 a month and $500 profit per customer you need three customers a month. Below that, fix your profile, reviews and service pages first." },
  { question: "Is SEO worth it for a small business in Houston?", answer: "Yes when one location can win map and service searches at a counted price. A December 2026 Houston guide puts single-location local SEO at $800 to $2,000 a month, with competitive categories at $2,000 to $5,000." },
  { question: "Can I do SEO on my own?", answer: "Yes for the basics: complete Business Profile, real reviews, clear service pages and consistent listings. Google local ranking rests on relevance, distance and prominence, and no one can pay for a better local ranking." },
  { question: "Can ChatGPT do SEO?", answer: "It can draft and summarise, but it cannot own your profile, earn reviews, fix your site or verify Houston competitors. Treat AI output as a draft a person checks, never as the whole program." },
  { question: "Is SEO still a thing in 2027?", answer: "Yes, and Houston agencies now sell AI search visibility beside Maps and organic results. The buying test is unchanged: counted work, tracked calls and forms, and no ranking guarantees." },
  { question: "What are affordable seo services houston options?", answer: "Printed affordable starts include Greener SEO from $395 and Spade Design at $800, both month to month in December 2026 reads. Scope is thinner at those prices, so counts matter more, not less." },
  { question: "Should the agency own my Google profile?", answer: "Never. Keep your Business Profile, domain, site, Search Console and analytics in your name. Give the agency manager access you can remove, and start read-only where possible." },
  { question: "Can a Houston SEO company guarantee rankings?", answer: "No. Google hiring guidance says no one can guarantee a number one ranking and to find someone else if they promise it. Map positions also move with searcher distance across greater Houston." },
  { question: "Why do most Houston SEO companies print no price?", answer: "A December 2026 census of 126 Houston companies found only 37 showing a price. Quote-only pricing is the norm, so ask every candidate for the same counted scope and compare written totals." },
];

export const Route = createFileRoute("/seo-services-houston")({
  head: () => ({
    ...pageHead("SEO Services Houston: Companies and Costs 2027", "Seo services houston compared by business type: Greener from $395, ASTOUNDZ $1,495, OuterBox $2,000, with census prices counted.", "/seo-services-houston"),
    scripts: [
      jsonLdScript(breadcrumbSchema([{ name: "Home", path: "/" }, { name: "SEO Services", path: "/category/seo-services" }, { name: "SEO Services Houston", path: "/seo-services-houston" }])),
      jsonLdScript(faqSchema(faqs)),
      jsonLdScript({ "@context": "https://schema.org", "@type": "ItemList", name: "SEO services Houston by published cost", itemListElement: ["Greener SEO local plans from $395 a month", "Spade Design Houston tiers $800, $1,500 and $2,500 a month", "ASTOUNDZ Foundation $1,495 a month for one location", "FOG Digital Marketing tiers $1,500, $3,000 and $5,000 a month", "OuterBox Essentials from $2,000 a month", "ASTOUNDZ Growth $2,495 a month for up to two locations", "Actual SEO Media local and niche programs, quote only", "Coalition Technologies Houston programs, quote only"].map((name, i) => ({ "@type": "ListItem", position: i + 1, name })) }),
    ],
  }),
  component: SeoServicesHouston,
});

function InlineQuestions({ items }: { items: { question: string; answer: string }[] }) {
  return <div className="hub-inline-questions">{items.map((item) => <details className="glass hub-inline-question" key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div>;
}

function CommitmentHelper() {
  const [monthly, setMonthly] = useState(1495);
  const [months, setMonths] = useState(12);
  const [setup, setSetup] = useState(2500);
  const [profit, setProfit] = useState(500);
  const rows = useMemo(() => { const total = monthly * months + setup; return { total, yearly: monthly * 12 + setup, customers: Math.ceil(monthly / Math.max(1, profit)), exact: monthly / Math.max(1, profit) }; }, [monthly, months, setup, profit]);
  const field = (label: string, value: number, set: (n: number) => void, min: number, max: number) => (
    <label>{label}<input type="number" min={min} max={max} value={value} onChange={(e) => set(Math.min(max, Math.max(min, Number(e.target.value) || min)))} /></label>
  );
  return (
    <div className="glass copy-widget">
      <h3 className="copy-widget-title">Houston SEO Commitment Helper</h3>
      <p>Enter monthly price, commitment months, setup fee and profit per new customer. The helper counts the real commitment and customers needed. It does not predict rankings or sales.</p>
      {field("Monthly price ($)", monthly, setMonthly, 1, 50000)}
      {field("Commitment (months)", months, setMonths, 1, 36)}
      {field("Setup fee ($)", setup, setSetup, 0, 50000)}
      {field("Profit per new customer ($)", profit, setProfit, 1, 100000)}
      <div className="hub-table-wrap"><table className="hub-table"><caption className="hub-table-caption">Your commitment estimate</caption>
        <thead><tr><th>Line</th><th>Estimate</th></tr></thead>
        <tbody>
          <tr><td>Total commitment</td><td>${rows.total.toLocaleString("en-US")}</td></tr>
          <tr><td>First year total</td><td>${rows.yearly.toLocaleString("en-US")}</td></tr>
          <tr><td>New customers needed each month</td><td>{rows.customers.toLocaleString("en-US")} (exact {rows.exact.toFixed(1)})</td></tr>
        </tbody></table></div>
      <p className="tool-note">Worked check: ASTOUNDZ Foundation at $1,495 a month for 12 months is $17,940, and $20,440 in year one with the $2,500 strategy fee, needing 3 customers a month at $500 profit. OuterBox at $2,000 for six months totals $12,000, and Greener from $395 for 12 months totals $4,740.</p>
    </div>
  );
}

function SeoServicesHouston() {
  return (
    <main className="page-vivid">
      <SampleHero
        breadcrumb={<nav className="hub-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><ArrowRight size={12} aria-hidden="true" /><span aria-current="page">SEO Services Houston</span></nav>}
        eyebrow="Buying Guide · 2027" title="SEO Services Houston"
        subcopy="Shortlist Houston companies by business type, printed price and contract total, not star ratings alone."
        primary={{ label: "Compare Companies", href: "#companies" }} secondary={{ label: "Count the Commitment", href: "#budget" }}
        trust={["Independent guide", "SaaSly USA does not sell SEO services", "No affiliate links on this page"]}
        caption="Only 37 of 126 print a price. Ask in writing." chip={{ label: "Prices checked", detail: "Named sources, Dec 2026" }}
      />
      <PageTools title="SEO Services Houston" summary="Seo services houston compared by business type: Greener from $395, ASTOUNDZ $1,495, OuterBox $2,000, with census prices counted." pdfHref="/pdf/seo-services-houston-guide.pdf" pdfLabel="Free PDF: SEO Services Houston Buying Guide" />

      <section className="container section" aria-label="The short answer">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE SHORT ANSWER</span>
          <h2>What Are <span>SEO Services Houston</span> Companies Selling?</h2>
          <p className="hub-direct-answer">Seo services houston companies sell counted local and website work for greater Houston businesses: Business Profile care, listings, service and suburb pages, technical fixes, content, reviews, ethical links, AI search visibility and reporting against calls and forms. Printed entry prices run $395 to $2,000 monthly, single-location programs commonly cost $800 to $2,000, and most Houston firms print no price.</p>
        </div></div>
        <ImageBand src="/pages/seo-services-houston.webp" alt="Houston skyline and map pins for local search results" title="Houston is a map-pack market" text="Local results lead this search, so profile strength, reviews and suburb scope matter before national content." chips={["Printed from $395-$2,000", "Census middle $1,300", "37 of 126 show prices"]} />
        <nav className="hub-toc" aria-label="On this page"><a href="#companies">Companies</a><a href="#cost">Cost</a><a href="#included">What Is Included</a><a href="#risk">Risk Checks</a><a href="#choose">How to Choose</a><a href="#budget">Commitment Helper</a><a href="#related">Related Guides</a><a href="#faq">FAQ</a></nav>
        <div className="hub-problem-strip glass">
          <div><Wallet size={22} /><strong>Unprinted prices</strong><span>Most quote only after a call.</span></div>
          <div><Eye size={22} /><strong>Reports, not changes</strong><span>Graphs with no work list.</span></div>
          <div><ShieldCheck size={22} /><strong>Ranking promises</strong><span>Map spots move with distance.</span></div>
          <div><KeyRound size={22} /><strong>Profile ownership</strong><span>Your name, removable access.</span></div>
        </div>
      </section>

      <section className="container section hv-light hv-light-cream" id="companies">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">COMPARE BEFORE YOU BUY</span>
          <h2>Best <span>SEO Services Houston</span> Companies by Business Type</h2>
          <p>Best seo services houston lists mix map-pack incumbents, directories and agencies ranking themselves. Seo services companies in houston differ by fit: B2B and multi-location, ecommerce and industrial, or one local storefront. SaaSly USA has not hired these companies and earns nothing from naming them.</p>
        </div></div>
        <VividCarousel title="Houston SEO options on this page" caption="Prices checked December 2026 from named vendor pages and a Houston price census. Confirm counted scope and notice period before you sign." items={[
          { name: "Greener SEO", tag: "From $395/mo", text: "Local entry, month to month." },
          { name: "Spade Design", tag: "$800-$2,500/mo", text: "Houston tiers, hosting included." },
          { name: "ASTOUNDZ Foundation", tag: "$1,495/mo", text: "One location, no long contract." },
          { name: "FOG Digital Marketing", tag: "$1,500-$5,000/mo", text: "Three tiers, no long contract." },
          { name: "OuterBox Essentials", tag: "From $2,000/mo", text: "Ecommerce and industrial strength." },
          { name: "ASTOUNDZ Growth", tag: "$2,495/mo", text: "Up to two locations, more content." },
          { name: "Actual SEO Media", tag: "Quote only", text: "Local and niche outreach, dental." },
          { name: "Coalition Technologies", tag: "Quote only", text: "Houston page, custom programs." },
        ]} />
        <div className="hub-table-wrap"><table className="hub-table"><caption className="hub-table-caption">Houston companies by fit, published cost and terms</caption>
          <thead><tr><th>Company</th><th>Published cost</th><th>Terms</th><th>Best fit</th><th>Source and date</th></tr></thead>
          <tbody>
            <tr><td>Greener SEO</td><td>From $395/mo local</td><td>Month to month</td><td>Affordable local entry</td><td>Census and vendor reads, Dec 2026</td></tr>
            <tr><td>Spade Design</td><td>$800 / $1,500 / $2,500</td><td>Confirm live</td><td>Single location, hosting bundled</td><td>Houston cost table, 3 Dec 2026</td></tr>
            <tr><td>ASTOUNDZ</td><td>$1,495-$6,495+/mo</td><td>No long contract</td><td>B2B, multi-location, one to ten sites</td><td>Vendor Houston page, Dec 2026</td></tr>
            <tr><td>FOG Digital Marketing</td><td>$1,500 / $3,000 / $5,000</td><td>No long contract</td><td>Foundation to market leader tiers</td><td>Houston cost table, 3 Dec 2026</td></tr>
            <tr><td>OuterBox</td><td>$2,000 / $3,000 / $7,000</td><td>Reads disagree, confirm</td><td>Ecommerce, industrial, B2B</td><td>Vendor pricing reads, Dec 2026</td></tr>
            <tr><td>Actual SEO Media</td><td>No price printed</td><td>Quote only</td><td>Local, content, dental niche</td><td>Map and census reads, Dec 2026</td></tr>
            <tr><td>TopSpot</td><td>No price printed</td><td>Quote only</td><td>Industrial B2B, now OuterBox</td><td>Vendor reads, Dec 2026</td></tr>
            <tr><td>Coalition Technologies</td><td>No price printed</td><td>Quote only</td><td>Custom Houston programs</td><td>Vendor Houston page, Dec 2026</td></tr>
          </tbody></table></div>
        <InlineQuestions items={[
          { question: "Which SEO agency in Houston is considered the best?", answer: "Best by fit: ASTOUNDZ for B2B and multi-location, OuterBox for ecommerce and industrial, a local specialist for one storefront." },
          { question: "Why do most Houston SEO companies print no price?", answer: "Only 37 of 126 in a December 2026 census showed one. Compare written quotes." },
          { question: "What are affordable seo services houston options?", answer: "Greener from $395 and Spade at $800 print the lowest counted starts. Check scope." },
        ]} />
      </section>

      <section className="container section" id="cost">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">SOURCED PRICES</span>
          <h2>How Much Does <span>SEO Services Houston</span> Cost?</h2>
          <p>Sources disagree because scope, suburb coverage and contract length differ, and some reads conflict on the same company. The disagreement is shown, not averaged away. Affordable seo services houston plans exist, but counted deliverables decide value.</p>
        </div></div>
        <BarChart title="Published Houston SEO entry prices checked December 2026" note="Dollars per month, named vendor prices and Houston census" rows={[
          { label: "Greener SEO local entry", value: 395, display: "$395" },
          { label: "Spade Design entry", value: 800, display: "$800" },
          { label: "Census middle price", value: 1300, display: "$1,300" },
          { label: "ASTOUNDZ Foundation", value: 1495, display: "$1,495" },
          { label: "FOG Digital entry", value: 1500, display: "$1,500" },
          { label: "OuterBox Essentials", value: 2000, display: "$2,000" },
          { label: "ASTOUNDZ Growth", value: 2495, display: "$2,495" },
        ]} caption="Entry prices only. Setup fees, suburb scope and contract length move every total." />
        <div className="hub-table-wrap"><table className="hub-table"><caption className="hub-table-caption">What published sources say, with disagreement shown</caption>
          <thead><tr><th>Source</th><th>Figure</th><th>What it means</th></tr></thead>
          <tbody>
            <tr><td>Houston census, end Dec 2026</td><td>126 companies, 37 show price, middle $1,300</td><td>Quote-only is the Houston norm</td></tr>
            <tr><td>FirstByte Houston cost guide, Dec 2026</td><td>Single location $800-$2,000; competitive $2,000-$5,000</td><td>Law, HVAC, dental and roofing cost more</td></tr>
            <tr><td>ASTOUNDZ vendor page vs census</td><td>Strategy $2,500 optional vs plus $2,500 to start</td><td>Ask whether your quote includes it</td></tr>
            <tr><td>OuterBox term reads, Dec 2026</td><td>Six-month minimum vs month-to-month reads</td><td>Get notice and exit terms in writing</td></tr>
            <tr><td>Guide floors vs census floors</td><td>Real program $800+ vs printed starts $149-$395</td><td>Thin scope hides at the lowest prices</td></tr>
            <tr><td>Multi-location guide bands</td><td>$2,500-$6,000/mo for three to six sites</td><td>Each suburb and profile adds scope</td></tr>
          </tbody></table></div>
        <p className="copy-body">Greater Houston scope matters. Ranking in Katy, The Woodlands, Sugar Land and Pearland at once is a metro program, not a single-location package. Seo services houston tx quotes should name which suburbs, pages and profiles the price covers, because metro-wide promises at budget prices usually mean uncounted work.</p>
        <InlineQuestions items={[
          { question: "How much does Houston SEO cost?", answer: "Printed starts $395 to $2,000, census middle $1,300, single-location programs $800 to $2,000." },
          { question: "Is seo services houston worth it?", answer: "When customer profit covers the commitment. Count customers needed first." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="included">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE WORK</span>
          <h2>What Does <span>SEO Services Houston</span> Include?</h2>
          <p>Ask for exact monthly counts: pages or posts, technical tickets, profile updates and links. Professional Houston work can be counted, reported and judged.</p>
        </div></div>
        <GradientCards cols={4} items={[
          [MapPin, "Profile and Listings", "Business Profile, categories, photos, listings consistency."],
          [Building2, "Suburb and Service Pages", "Pages for areas buyers actually search."],
          [ClipboardList, "Content and Reviews", "Counted pieces, claims checked, review process."],
          [BadgeCheck, "Reporting Against Calls", "Calls, forms and revenue beside rankings."],
        ]} />
        <SplitPanel goodTitle="Houston program done right" good={["Counted deliverables every month", "Profile and accounts in your name", "Call and form tracking from month one", "Suburb scope written down", "Recent reviews you can verify"]} badTitle="Houston red flags" bad={["Guaranteed page one in the map pack", "Reports with graphs, no change list", "Agency owns your profile or site", "Long lock-in, vague deliverables", "Rankings for searches nobody types"]} />
      </section>

      <section className="container section" id="risk">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">RISK AND PROOF</span>
          <h2>Guarantees, Lists and <span>Ownership Checks</span></h2>
          <p>Google says local results rest on relevance, distance and prominence, and there is no way to request or pay for a better local ranking. Houston best-company lists need the same care, because directories and agencies rank themselves and each other.</p>
        </div></div>
        <div className="hub-two-cards copy-gap">
          <article className="glass hub-check-card"><h3>Read the Report</h3><p>Houston owners describe paying thousands monthly for graphs instead of changes. Ask for every change last month with links, plus calls and forms, before you renew.</p></article>
          <article className="glass hub-check-card"><h3>Check the Address</h3><p>Some Houston pages belong to firms with no Houston office. A local page is marketing; a verifiable address, team and recent local reviews are evidence.</p></article>
        </div>
        <FlowSteps title="A safe Houston hire" note="Scope first, contract second" steps={[[Compass, "Pick your scope", "One area or metro"], [Search, "Shortlist three", "By business type"], [ClipboardList, "Count scope", "Written deliverables"], [CalendarClock, "Short start", "Judge shipped work"], [Scale, "Scale or exit", "Accounts already yours"]]} caption="Judge work monthly, enquiries over a quarter. Keep exit short." />
        <InlineQuestions items={[
          { question: "Can a Houston SEO company guarantee rankings?", answer: "No. Google says find someone else if they promise number one." },
          { question: "Should the agency own my Google profile?", answer: "Never. You own it, they get removable manager access." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-cream" id="choose">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">CHOOSE WELL</span>
          <h2>How to Choose <span>SEO Services Houston</span> Companies</h2>
          <p>Ask every candidate the same questions and compare written answers. Seo services houston reviews help only beside counted scope, contract totals and enquiry reporting.</p>
        </div></div>
        <ChecklistPanel title="Questions to ask before you sign" items={["Which suburbs and searches does this price cover?", "What ships each month, counted how?", "Who edits the website and Business Profile?", "What is the total commitment and notice period?", "Which accounts do I own, and how is access removed?", "What calls and forms appear in the monthly report?", "Are you actually based in Houston, and who does the work?", "What do your most recent reviews complain about?"]} />
        <GradientCards cols={3} items={[[Wallet, "Tight Budget", "$395 to $800 starters with counted basics and easy exit."], [MapPin, "One Location", "$1,495 to $2,000 established local programs."], [Store, "Metro or Competitive", "$2,495 and up when locations, content and links grow."]]} />
      </section>

      <section className="container section" id="budget">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">FREE WORKING HELPER</span>
          <h2>Houston SEO <span>Commitment Helper</span></h2>
          <p>Match monthly price, setup fee and commitment length to customer profit before you sign.</p>
        </div></div>
        <CommitmentHelper />
      </section>

      <section className="container section" id="related" aria-label="Related guides">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">KEEP READING</span>
          <h2>Related <span>Houston and Local SEO Guides</span></h2>
          <p>Compare the city guide, near-me scope and monthly terms next.</p>
        </div></div>
        <div className="tool-related-grid">
          <Link to="/houston-seo-services" className="glass hub-related-card"><MapPin size={24} /><h3>Houston SEO Services</h3><p>City costs, contract totals and ownership checks.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
          <Link to="/local-seo-services-near-me" className="glass hub-related-card"><Store size={24} /><h3>Local SEO Services Near Me</h3><p>Map-pack scope, prices and vetting for one location.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
          <Link to="/monthly-seo-services" className="glass hub-related-card"><CalendarClock size={24} /><h3>Monthly SEO Services</h3><p>Retainer scope, contract length and cancellation terms.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
          <Link to="/category/seo-services" className="glass hub-related-card"><FileText size={24} /><h3>SEO Services Hub</h3><p>Every SEO service guide in one place.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
        </div>
      </section>

      <section className="container section hv-light hv-light-sky" id="faq" aria-label="Frequently asked questions">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">QUESTIONS, ANSWERED</span>
          <h2>SEO Services Houston <span>FAQ</span></h2>
        </div></div>
        <div className="faq-list">{faqs.map((f) => <details className="glass faq-item" key={f.question}><summary>{f.question}</summary><p>{f.answer}</p></details>)}</div>
      </section>

      <section className="container">
        <div className="final-cta">
          <span className="eyebrow">COUNTED SCOPE, HOUSTON PRICES</span>
          <h2>SEO Services Houston<br /><span>Companies, Prices and Commitments Compared</span></h2>
          <p>Pick your scope, then count customers.</p>
          <a href="#budget" className="button primary">Count the Commitment <ArrowRight size={18} /></a>
          <div className="cta-orbit" aria-hidden="true" />
        </div>
        <DisclosureNote />
      </section>
      <MascotChat pageTitle="SEO Services Houston" summary="Seo services houston compared by business type: Greener from $395, ASTOUNDZ $1,495, OuterBox $2,000, with census prices counted." faqs={faqs} />
    </main>
  );
}
