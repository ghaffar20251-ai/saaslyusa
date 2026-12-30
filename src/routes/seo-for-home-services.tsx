import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowRight, BadgeCheck, Bot, ClipboardList, Coins, FileText, Hammer, Home, MapPin, Phone, Scale, ShieldCheck, Star, TriangleAlert, Wallet, Wrench, Zap } from "lucide-react";
import { SampleHero } from "@/components/saasly/hero";
import { ImageBand } from "@/components/saasly/home-visuals";
import { BarChart, ChecklistPanel, FlowSteps, GradientCards, SplitPanel, VividCarousel } from "@/components/saasly/page-visuals";
import { MascotChat, PageTools } from "@/components/saasly/value-stack";
import { DisclosureNote } from "@/components/saasly/site";
import { breadcrumbSchema, faqSchema, jsonLdScript, pageHead } from "@/lib/catalog";

// Primary keyword: seo for home services. Independent guide.
// Prices from named sources checked December 2026, none from AI Overview.
const faqs = [
  { question: "What is SEO for home services?", answer: "SEO for home services is local search work that turns high intent searches such as emergency AC repair or plumber near me into booked calls. It combines a complete Google Business Profile, service and location pages, steady reviews, fast mobile pages and call tracking measured in booked jobs, not impressions." },
  { question: "How much does SEO for home services cost?", answer: "Published entry prices in December 2026 reads run from Footbridge Media at $249 a month and Built-Right Digital Local SEO at $499 to Hook Agency Local SEO plus AEO at $3,750 and Blue Corona ongoing SEO from $2,000 after a $2,500 to $3,500 audit. Scope and contract term explain most of the gap." },
  { question: "What does SEO for home services include?", answer: "A complete plan counts its scope: profile categories, services, photos and posts, service pages per trade, location coverage you can genuinely dispatch to, review requests and replies, citations with consistent name, address and phone, technical fixes, links, and reporting on calls and booked jobs." },
  { question: "How long does SEO for home services take?", answer: "Profile fixes and review flow can move calls in weeks in a small market. Service pages and authority build over months, and competitive trades such as HVAC, plumbing and roofing in a big metro take longer. Anyone promising page one by a date is selling, because Google does not take ranking requests." },
  { question: "Is SEO for home services worth it?", answer: "It is worth it when the maths works: divide the monthly fee by profit per booked job to get jobs needed, then divide by your close rate to get leads needed. A $1,499 plan at $450 profit a job needs about 4 booked jobs a month, or 14 leads at a 25 percent close rate." },
  { question: "What is the best SEO for home services?", answer: "The best fit depends on crew size. A one truck shop needs profile, reviews and a few strong service pages. A multi crew firm needs location coverage, content and links. A franchise or multi location brand needs per location profiles, reporting and governance. Match scope to dispatch capacity." },
  { question: "Should a home service company do SEO itself or hire an agency?", answer: "Do the profile, photos, review asks and service list yourself first, because no agency knows your jobs better. Hire help for technical fixes, page building, links and tracking when your time on tools earns more than the fee, or when competitors publish faster than you can." },
  { question: "What is ZIP code exclusivity in home service SEO?", answer: "Some specialist agencies work with only one contractor per trade per ZIP code while you are a client. SEO For Home Service lists 5 protected ZIP codes on Starter, 10 on Growth and 20 on Pro, with extra trades at $100 per ZIP code a month. Exclusivity ends when the contract ends." },
  { question: "Why do rankings rise but calls stay flat?", answer: "The report may count searches buyers do not type, blog traffic instead of service pages, or impressions instead of calls. Other leaks are a weak profile, few recent reviews, slow mobile pages, no click to call, and missed calls nobody returns. Measure calls and booked jobs by source." },
  { question: "How many location pages does a home service business need?", answer: "One strong page per service and per area you genuinely dispatch to, written with real local detail. Thin doorway pages for every ZIP code with swapped city names risk looking like spam and rarely convert. Google service area guidance allows up to 20 service areas per profile." },
  { question: "Do reviews really affect home service rankings?", answer: "Yes. Local results rest on relevance, distance and prominence, and review count, rating and recency feed prominence and the click decision. Ask every happy customer, reply to every review, and never gate or buy reviews, which breaks platform rules." },
  { question: "Should home services run Google Ads while SEO builds?", answer: "Often yes as a bridge. Ads and Local Services Ads can fill the schedule while organic pages mature, then taper as booked calls from search grow. Keep ad spend separate from the SEO fee in every quote so you can see what each channel returns." },
  { question: "What should a home service SEO contract say?", answer: "Counted monthly deliverables, contract length and exit terms, who owns the domain, website, profile, analytics and call tracking numbers, what happens to pages and content if you leave, and reporting on calls and booked jobs. Get ownership in writing before work starts." },
  { question: "Which trades benefit most from SEO for home services?", answer: "Emergency and high ticket trades: HVAC, plumbing, electrical, roofing, garage doors and pest control, where one booked job can cover a month of fees. Planned work such as remodeling benefits from portfolio pages and reviews that build trust over a longer decision." },
  { question: "How do I choose an SEO company for home services?", answer: "Ask for trade proof, published or written pricing, counted scope, contract term, ownership terms, call tracking, and references in your trade outside your market. Walk away from guaranteed number one rankings, shared lead resale dressed as SEO, and reports that never mention calls." },
];

export const Route = createFileRoute("/seo-for-home-services")({
  head: () => ({
    ...pageHead("SEO for Home Services That Books Calls", "SEO for home services by crew size and trade: map pack, service pages, reviews, real agency prices, ZIP exclusivity and booked job maths.", "/seo-for-home-services"),
    scripts: [
      jsonLdScript(breadcrumbSchema([{ name: "Home", path: "/" }, { name: "SEO Services", path: "/category/seo-services" }, { name: "SEO for Home Services", path: "/seo-for-home-services" }])),
      jsonLdScript(faqSchema(faqs)),
      jsonLdScript({ "@context": "https://schema.org", "@type": "ItemList", name: "SEO for home services pillars", itemListElement: ["Google Business Profile with exact categories, services and job photos", "Service pages per trade and location coverage you can dispatch to", "Steady reviews with replies on every review", "Fast mobile pages with click to call", "Call tracking reported as booked jobs and cost per job"].map((name, i) => ({ "@type": "ListItem", position: i + 1, name })) }),
    ],
  }),
  component: Page,
});

function InlineQuestions({ items }: { items: { question: string; answer: string }[] }) {
  return <div className="hub-inline-questions">{items.map((item) => <details className="glass hub-inline-question" key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div>;
}

function BudgetHelper() {
  const [budget, setBudget] = useState(1499);
  const [profit, setProfit] = useState(450);
  const [close, setClose] = useState(25);
  const [months, setMonths] = useState(12);
  const r = useMemo(() => {
    const jobsExact = profit > 0 ? Math.max(0, budget) / profit : 0;
    const jobs = Math.ceil(jobsExact);
    const leads = close > 0 ? Math.ceil(jobsExact / (close / 100)) : 0;
    return { jobs, leads, total: Math.max(0, budget) * Math.max(0, months) };
  }, [budget, profit, close, months]);
  const money = (n: number) => "$" + n.toLocaleString();
  return (
    <div className="glass copy-widget">
      <h3 className="copy-widget-title">Booked Job Budget Helper</h3>
      <p>Estimate only. Defaults use a $1,499 monthly plan, $450 profit per booked job and a 25 percent close rate. Use your own job profit, not ticket price.</p>
      <label>Monthly SEO budget in dollars<input type="number" min={0} max={100000} value={budget} onChange={(e) => setBudget(Math.min(100000, Math.max(0, Number(e.target.value) || 0)))} /></label>
      <label>Profit per booked job in dollars<input type="number" min={1} max={100000} value={profit} onChange={(e) => setProfit(Math.min(100000, Math.max(1, Number(e.target.value) || 1)))} /></label>
      <label>Lead close rate in percent<input type="number" min={1} max={100} value={close} onChange={(e) => setClose(Math.min(100, Math.max(1, Number(e.target.value) || 1)))} /></label>
      <label>Contract months<input type="number" min={1} max={60} value={months} onChange={(e) => setMonths(Math.min(60, Math.max(1, Number(e.target.value) || 1)))} /></label>
      <div className="hub-table-wrap"><table className="hub-table"><caption className="hub-table-caption">Jobs and leads needed to cover the fee</caption>
        <thead><tr><th>Measure</th><th>Estimate</th></tr></thead>
        <tbody>
          <tr><td>Booked jobs needed a month</td><td>{r.jobs}</td></tr>
          <tr><td>Leads needed a month at your close rate</td><td>{r.leads}</td></tr>
          <tr><td>Total fees over the contract</td><td>{money(r.total)}</td></tr>
        </tbody></table></div>
      <p className="tool-note">Worked check: $1,499 at $450 profit a job is 3.33 jobs, so 4 booked jobs a month. At a 25 percent close rate that is 14 leads, and 12 months of fees total $17,988 before any ad spend.</p>
    </div>
  );
}

function Page() {
  return (
    <main className="page-vivid">
      <SampleHero
        breadcrumb={<nav className="hub-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><ArrowRight size={12} aria-hidden="true" /><Link to="/category/seo-services">SEO Services</Link><ArrowRight size={12} aria-hidden="true" /><span aria-current="page">SEO for Home Services</span></nav>}
        eyebrow="SEO Services Guide"
        title="SEO for Home Services"
        subcopy="A crew size playbook for HVAC, plumbing, roofing and electrical firms: map pack, service pages, reviews, real agency prices and booked job maths."
        primary={{ label: "See the Playbook", href: "#best" }}
        secondary={{ label: "Run the Budget Maths", href: "#helper" }}
        trust={["Independent guide", "Sources named and dated", "No affiliate links on this page"]}
        caption="Rankings do not pay bills. Booked jobs do."
        chip={{ label: "Sources checked", detail: "Agency pricing reads, December 2026" }}
      />
      <PageTools title="SEO for Home Services" summary="SEO for home services by crew size and trade, with agency prices, ZIP exclusivity and a booked job budget helper." pdfHref="/pdf/seo-for-home-services-guide.pdf" pdfLabel="Free PDF: Home Services SEO Guide" />

      <section className="container section" aria-label="The short answer">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE SHORT ANSWER</span>
          <h2>Best <span>SEO for Home Services</span> Starts With Calls</h2>
          <p className="hub-direct-answer">SEO for home services wins the Google Map Pack and turns high intent local searches into booked calls. The pillars are an exact Google Business Profile, service and location pages, steady reviews, fast mobile pages with click to call, and call tracking. Budget by crew size, and judge every plan on booked jobs.</p>
        </div></div>
        <ImageBand src="/pages/seo-for-home-services.webp" alt="Row of glowing houses with a map pin and phone call icon over a twilight background" title="Found, picked, booked" text="Visibility is step one. Reviews and a fast mobile page get you picked, and answered calls get you booked. A plan that only reports rankings skips two of the three steps." chips={["Map pack first", "Reviews weekly", "Calls tracked"]} />
        <nav className="hub-toc" aria-label="On this page"><a href="#best">Playbook by Crew</a><a href="#included">What Is Included</a><a href="#cost">Cost</a><a href="#helper">Budget Helper</a><a href="#risk">Risks</a><a href="#choose">How to Choose</a><a href="#related">Related Guides</a><a href="#faq">FAQ</a></nav>
        <div className="hub-problem-strip glass">
          <div><Phone size={22} /><strong>Missed calls</strong><span>Leads leak after the click.</span></div>
          <div><Star size={22} /><strong>Review gap</strong><span>Rivals look safer at a glance.</span></div>
          <div><MapPin size={22} /><strong>Wrong service area</strong><span>Profile points where you do not dispatch.</span></div>
          <div><Coins size={22} /><strong>Vanity reports</strong><span>Impressions up, phone flat.</span></div>
        </div>
      </section>

      <section className="container section hv-light hv-light-cream" id="best">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">PLAYBOOK BY CREW SIZE</span>
          <h2>SEO for Home Service <span>Companies</span> by Stage</h2>
          <p>SaaSly USA takes no affiliate fee on this page. Match scope to dispatch capacity: pages for areas you cannot serve waste money and disappoint callers.</p>
        </div></div>
        <VividCarousel title="SEO for home services by stage" caption="Stages from current agency plans and operator discussions. Not ranked or endorsed." items={[
          { name: "One Truck", tag: "Profile and reviews", text: "Exact categories and services, real job photos, review ask after every job, one page per core service, click to call everywhere." },
          { name: "Small Crew", tag: "Service plus town pages", text: "Add location pages for towns you truly dispatch to, citations, and call tracking so you know which page rings." },
          { name: "Multi Crew", tag: "Content and links", text: "Trade guides, seasonal pages, local sponsorships and links, plus review velocity that keeps pace with bigger rivals." },
          { name: "Multi Location", tag: "Per location profiles", text: "One profile per real location, consistent data, per market reporting and governance so locations do not cannibalise each other." },
          { name: "Emergency Trades", tag: "Speed wins", text: "HVAC, plumbing and electrical buyers call the first credible result. Map pack position, rating and answered phones decide." },
          { name: "Planned Work", tag: "Trust wins", text: "Roofing and remodeling buyers compare portfolios and reviews over days. Project pages and proof carry the sale." },
          { name: "Seasonal Firms", tag: "Publish ahead", text: "Build heating pages before winter and cooling pages before summer so pages age before demand peaks." },
          { name: "Franchise Brands", tag: "Local plus national", text: "National authority with local profiles and pages per territory, and clear rules on who owns what if a franchise changes hands." },
        ]} />
        <div className="hub-table-wrap"><table className="hub-table"><caption className="hub-table-caption">What each stage should buy first</caption>
          <thead><tr><th>Stage</th><th>Buy first</th><th>Skip for now</th></tr></thead>
          <tbody>
            <tr><td>One truck</td><td>Profile, reviews, core service pages</td><td>Blog volume, ZIP page farms</td></tr>
            <tr><td>Small crew</td><td>Town pages, citations, call tracking</td><td>National content, broad keywords</td></tr>
            <tr><td>Multi crew</td><td>Guides, links, seasonal pages</td><td>Pages for areas outside dispatch</td></tr>
            <tr><td>Multi location</td><td>Per location profiles and reporting</td><td>One shared profile for every branch</td></tr>
          </tbody></table></div>
        <InlineQuestions items={[
          { question: "What is the best SEO for home services?", answer: "Profile, reviews and service pages first, scaled to crew size and dispatch area, judged on booked jobs." },
          { question: "Which trades benefit most from SEO for home services?", answer: "Emergency and high ticket trades first: HVAC, plumbing, electrical, roofing, garage doors, pest control." },
          { question: "How many location pages does a home service business need?", answer: "One strong page per service and genuine dispatch area. Thin ZIP doorway pages risk spam signals." },
        ]} />
      </section>

      <section className="container section" id="included">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">COUNTED SCOPE</span>
          <h2>What SEO for Home Services <span>Includes</span></h2>
          <p>If a quote cannot count monthly deliverables, it is not a plan. Profile work, pages, reviews, links and call reporting should each have a number.</p>
        </div></div>
        <SplitPanel goodTitle="Scope worth paying for" good={["Profile categories, services, photos and posts kept current", "Service pages per trade with pricing guidance and proof", "Review requests after jobs and replies to every review", "Citations with consistent name, address and phone", "Call tracking reported as booked jobs and cost per job"]} badTitle="Filler to refuse" bad={["Monthly blog posts nobody in your town reads", "ZIP code doorway pages with swapped city names", "Ranking reports with no call or booking numbers", "Guaranteed number one promises", "Agency owned domain, profile and tracking numbers"]} />
        <FlowSteps title="A 90 day sequence that respects the tools" note="Foundation first, then pages, then authority" steps={[
          [MapPin, "Fix the profile", "Categories, services, areas, photos"],
          [Wrench, "Build service pages", "One per trade, click to call"],
          [Star, "Start review flow", "Ask, reply, never gate"],
          [FileText, "Add town coverage", "Only where you dispatch"],
          [Phone, "Track booked jobs", "Calls by source, monthly"],
        ]} caption="Ads can bridge the schedule while organic pages mature, with spend kept separate from fees." />
        <InlineQuestions items={[
          { question: "What does SEO for home services include?", answer: "Profile work, service and location pages, reviews, citations, technical fixes, links and booked job reporting, each counted." },
          { question: "How long does SEO for home services take?", answer: "Profile and review gains can show in weeks locally. Pages and authority build over months in competitive trades." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="cost">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">PRICED HONESTLY</span>
          <h2>SEO for Home Services <span>Cost</span> Compared</h2>
          <p>Prices below come from named agency pricing reads in December 2026. Contract length, audit fees and ad spend decide the real first year total.</p>
        </div></div>
        <BarChart title="Published monthly entry prices" note="US dollars a month, entry route as labelled" rows={[
          { label: "Footbridge Media entry", value: 249, display: "$249/mo" },
          { label: "Built-Right Local SEO", value: 499, display: "$499/mo" },
          { label: "KeyGrow median entry plan", value: 750, display: "$750/mo" },
          { label: "Built-Right Essentials", value: 1499, display: "$1,499/mo" },
          { label: "Blue Corona SEO floor", value: 2000, display: "$2,000/mo" },
          { label: "Built-Right SEO Plus", value: 3499, display: "$3,499/mo" },
          { label: "Hook Local SEO plus AEO", value: 3750, display: "$3,750/mo" },
        ]} caption="Named pricing reads Dec 2026. Audit fees, contract terms and ad spend sit on top, see table." />
        <div className="hub-table-wrap"><table className="hub-table"><caption className="hub-table-caption">What named sources say, with disagreement shown</caption>
          <thead><tr><th>Provider</th><th>Published price</th><th>Terms and limit</th><th>Source and date</th></tr></thead>
          <tbody>
            <tr><td>Footbridge Media</td><td>Entry $249/mo</td><td>Lowest published entry in the comparison; confirm counted scope</td><td>SapphireKit vendor read, 28 Dec 2026</td></tr>
            <tr><td>Built-Right Digital</td><td>Local $499, Essentials $1,499, SEO Plus $3,499</td><td>Month to month, ad spend separate, full service to $4,999</td><td>Vendor pricing reads, 7 to 16 Dec 2026</td></tr>
            <tr><td>KeyGrow study</td><td>Median entry plan $750/mo</td><td>Study median across home service plans, not a quote</td><td>KeyGrow 2026 via BacklinkPrice, Dec 2026</td></tr>
            <tr><td>Blue Corona</td><td>Audit $2,500 to $3,500, SEO $2,000 to $10,000+/mo</td><td>Full packages listed from $3,500 in one read, so the $2,000 floor is SEO only; now under RYNO brand</td><td>Vendor page reads, Dec 2026</td></tr>
            <tr><td>Hook Agency</td><td>Local SEO plus AEO $3,750/mo</td><td>12 month start, most clients $5,000 to $8,000 total; roofing page range to $4,800 shown</td><td>Vendor pricing reads, Dec 2026</td></tr>
            <tr><td>SEO For Home Service</td><td>SEO price not printed in reads</td><td>ZIP exclusivity 5, 10 or 20 codes by plan; extra trade $100 per ZIP a month; social $299 to $899 is not SEO</td><td>Vendor pages read, Dec 2026</td></tr>
          </tbody></table></div>
        <InlineQuestions items={[
          { question: "How much does SEO for home services cost?", answer: "Published entries from $249 to $3,750 a month in Dec 2026 reads, plus audits, terms and ad spend." },
          { question: "What is ZIP code exclusivity in home service SEO?", answer: "One contractor per trade per ZIP while you are a client, 5 to 20 codes by plan in one specialist read." },
        ]} />
      </section>

      <section className="container section" id="helper">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">FREE WORKING HELPER</span>
          <h2>Affordable SEO for Home Services, <span>Checked by Jobs</span></h2>
          <p>Affordable means the fee clears your job profit, not that the sticker is small. Enter budget, profit per booked job and close rate before signing anything.</p>
        </div></div>
        <BudgetHelper />
        <div className="hub-two-cards copy-gap">
          <article className="glass hub-check-card"><h3>Worked Example: Small Crew</h3><p>Example only. A $499 local plan at $450 profit a job needs about 2 booked jobs a month, or 5 leads at a 25 percent close rate. If your profile and reviews already bring those calls, spend on answering speed before a bigger retainer.</p></article>
          <article className="glass hub-check-card"><h3>Worked Example: Established Firm</h3><p>Example only. Hook Agency at $3,750 a month is $45,000 over the 12 month start before ads or website fees. At $1,500 profit a system replacement that is about 3 extra jobs a month, which an established HVAC firm can judge honestly.</p></article>
        </div>
      </section>

      <section className="container section hv-light hv-light-cream" id="risk">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">WHERE MONEY LEAKS</span>
          <h2>Professional SEO for Home Services, <span>Without the Traps</span></h2>
          <p>Operator discussions repeat the same leaks: reports without calls, ownership held hostage, and leads that ring out. Fix the joints in order.</p>
        </div></div>
        <GradientCards cols={3} items={[
          [Phone, "Answered Beats Ranked", "A first place listing with unanswered calls books nothing. Text back missed calls and staff peak hours before buying more traffic."],
          [ShieldCheck, "Own Every Account", "Domain, website, profile, analytics, ads and tracking numbers in your name, with agency access granted, never the reverse."],
          [Star, "Reviews Without Gating", "Ask every customer the same way and reply to all reviews. Filtering unhappy customers or buying reviews breaks platform rules."],
        ]} />
        <GradientCards cols={4} items={[
          [TriangleAlert, "Guarantee Pitches", "Nobody can guarantee number one on Google. A guarantee usually hides easy keywords or refund fine print."],
          [MapPin, "Doorway ZIP Pages", "Swapped city name pages look like spam and convert poorly. Write real local proof or skip the page."],
          [Wallet, "Lock-In Maths", "Multiply the fee by the contract months before signing. Twelve months at $3,750 is a $45,000 decision."],
          [Bot, "Unchecked AI Pages", "Generated trade pages with wrong prices, codes or service claims damage trust. A tradesperson reviews every page."],
        ]} />
      </section>

      <section className="container section" id="choose">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">CHOOSE WELL</span>
          <h2>How to Choose <span>SEO for Home Services</span></h2>
          <p>Choose by trade proof, counted scope, ownership and booked job reporting. The cheapest sticker and the biggest promise are both weak signals.</p>
        </div></div>
        <ChecklistPanel title="Questions to ask before you sign" items={[
          "How many profile updates, pages, links and reports a month, counted?",
          "What is the contract length, exit terms and total first year cost?",
          "Who owns the domain, website, profile, analytics and tracking numbers?",
          "Will reporting show calls, booked jobs and cost per job by source?",
          "Do you work with my direct competitor in my ZIP codes?",
          "Which trades and crew sizes do your case studies actually cover?",
          "Is ad spend separate from the fee, in my own ad account?",
          "What happens to pages, content and reviews if I leave?",
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="related" aria-label="Related guides">
        <div className="hub-section-head"><div><span className="section-eyebrow">KEEP READING</span><h2>Related <span>Home Services Guides</span></h2><p>Local map pack detail, the agency buying guide, plumber pricing and the SEO services hub.</p></div></div>
        <div className="tool-related-grid">
          <Link to="/local-seo-for-home-services" className="glass hub-related-card"><MapPin size={24} /><h3>Local SEO for Home Services</h3><p>Map pack pillars, service area rules and cost per booked job.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
          <Link to="/home-services-seo" className="glass hub-related-card"><Home size={24} /><h3>Home Services SEO</h3><p>Agency buying guide by trade, with prices and choose checks.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
          <Link to="/plumber-seo-services" className="glass hub-related-card"><Wrench size={24} /><h3>Plumber SEO Services</h3><p>Trade specific pricing, scope and emergency search intent.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
          <Link to="/category/seo-services" className="glass hub-related-card"><Scale size={24} /><h3>SEO Services</h3><p>The hub guide to service types, costs and hiring checks.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
        </div>
      </section>

      <section className="container section" id="faq" aria-label="Frequently asked questions">
        <div className="hub-section-head"><div><span className="section-eyebrow">QUESTIONS, ANSWERED</span><h2>SEO for Home Services <span>FAQ</span></h2></div></div>
        <div className="faq-list">{faqs.map((f) => <details className="glass faq-item" key={f.question}><summary>{f.question}</summary><p>{f.answer}</p></details>)}</div>
      </section>

      <section className="container">
        <div className="final-cta"><span className="eyebrow">FOUND, PICKED, BOOKED</span><h2>SEO for Home Services<br /><span>Judged on Booked Jobs</span></h2><p>Fix the profile, earn reviews, build service pages, and make every report answer one question: how many jobs did search book?</p><a href="#helper" className="button primary">Run the Budget Maths <ArrowRight size={18} /></a><div className="cta-orbit" aria-hidden="true" /></div>
        <DisclosureNote />
      </section>
      <MascotChat pageTitle="SEO for Home Services" summary="SEO for home services by crew size and trade, with agency prices, ZIP exclusivity and a booked job budget helper." faqs={faqs} />
    </main>
  );
}
