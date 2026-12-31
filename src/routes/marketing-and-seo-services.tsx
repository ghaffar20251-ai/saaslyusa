import { createFileRoute, Link } from "@tanstack/react-router";
import { numericFieldProps, parseNumericField } from "@/lib/numeric-field";
import { NumericFieldNote } from "@/components/saasly/numeric-note";
import { useMemo, useState } from "react";
import { ArrowRight, BadgeCheck, Bot, ClipboardList, Coins, FileText, Megaphone, MousePointerClick, Scale, Search, ShieldCheck, Star, Target, TriangleAlert, Wallet, Zap } from "lucide-react";
import { SampleHero } from "@/components/saasly/hero";
import { ImageBand } from "@/components/saasly/home-visuals";
import { BarChart, ChecklistPanel, FlowSteps, GradientCards, SplitPanel, VividCarousel } from "@/components/saasly/page-visuals";
import { MascotChat, PageTools } from "@/components/saasly/value-stack";
import { DisclosureNote } from "@/components/saasly/site";
import { breadcrumbSchema, faqSchema, jsonLdScript, pageHead } from "@/lib/catalog";

// Primary keyword: marketing and seo services. Independent guide.
// Prices from named sources checked December 2026, none from AI Overview.
const faqs = [
  { question: "What are marketing and SEO services?", answer: "Marketing and SEO services combine search engine optimization with wider digital marketing such as paid ads, social media, email and content under one provider. The promise is one team and one report. The risk is thin work in every channel, so each channel needs counted monthly deliverables, not a bundle label." },
  { question: "How much do marketing and SEO services cost?", answer: "Published late 2026 prices run from LYFE Marketing SEO at $600 to $2,400 a month and Coalition Technologies local SEO averages of $1,000, to Spork Marketing multi channel bundles at $2,999 to $7,999 a month. Ad spend paid to Google or Meta sits on top of every fee." },
  { question: "Is a full service bundle better than separate specialists?", answer: "A bundle wins on coordination and one accountable team, especially when web development, ads and SEO must ship together. Specialists win on depth in one channel. Many small businesses do best with one strong channel first, then add the next when the first pays for itself." },
  { question: "What should marketing and SEO services include?", answer: "Counted scope per channel: SEO pages, technical fixes and links; ad campaigns with budgets and conversion tracking; social posts counted by platform; email sends counted; and reporting by channel on leads and revenue. If a quote cannot count the work, it is not a plan." },
  { question: "Is ad spend included in the agency fee?", answer: "Almost never. The retainer pays the agency, and media money goes to Google, Meta or LinkedIn on top. A $2,999 bundle with $3,000 of ad spend is $5,999 a month out of the door. Get fee, setup and ad spend as three separate lines in writing." },
  { question: "What is a percentage of ad spend fee?", answer: "Some agencies charge 10 to 20 percent of media spend instead of, or on top of, a flat fee, often with a minimum floor. At 15 percent, $10,000 of spend means a $1,500 management fee. The model rewards higher spend, so agree efficiency targets alongside it." },
  { question: "How long do marketing and SEO services take to work?", answer: "Paid ads can produce leads in days once tracking is right. SEO pages and authority build over months. Social and email compound with list and audience growth. Judge ads monthly, SEO quarterly, and never accept a guaranteed number one ranking by a date." },
  { question: "Can I do marketing and SEO on my own?", answer: "Yes, starting with your Google Business Profile, service pages, reviews and one ad campaign you can measure. Hire help when a channel needs depth you cannot staff, when technical fixes stall, or when your time selling earns more than the retainer costs." },
  { question: "Is it worth paying for marketing and SEO services?", answer: "It is worth it when the math clears: divide fee plus ad spend by profit per customer to get customers needed a month. A $2,999 bundle plus $3,000 spend at $500 profit a customer needs about 12 customers a month before it pays." },
  { question: "What are the best marketing and SEO services?", answer: "The best fit matches your bottleneck. Local firms need profile, reviews and local pages. Ecommerce needs product SEO, feeds and paid search. B2B needs content and LinkedIn. Coalition publishes campaign averages from $1,000 local to $3,800 ecommerce, which shows how scope moves price." },
  { question: "Should one agency own my ad accounts and analytics?", answer: "No. Ad accounts, analytics, domain, website, profiles and tracking numbers belong in your business name, with the agency granted access. If the agency owns the accounts, leaving means losing campaign history, audiences and data you paid to build." },
  { question: "Why do bundle reports look good while sales stay flat?", answer: "Blended reporting hides weak channels behind strong ones: impressions, reach and rankings rise while calls and orders do not. Demand per channel reporting on leads, cost per lead and revenue, with ad spend shown separately from fees every month." },
  { question: "What contract length is normal for marketing and SEO services?", answer: "Month to month, three month starts and six or twelve month commitments all exist among published plans. Multiply the fee by the contract months before signing: six months at $2,900 is a $17,400 decision before ad spend. Shorter terms cost more per month but limit the risk." },
  { question: "Can ChatGPT or AI tools replace marketing and SEO services?", answer: "AI tools speed up drafts, research and reporting, but they do not own strategy, tracking, budgets or accountability, and unchecked output invents facts and prices. Use AI inside a measured plan, with a human reviewing anything customer facing." },
  { question: "How do I choose a marketing and SEO services company?", answer: "Ask for counted scope per channel, published or written pricing, contract term and exit terms, account ownership, per channel lead reporting, and references in your type of business. Walk away from guaranteed rankings, blended reports and fees that hide ad spend." },
];

export const Route = createFileRoute("/marketing-and-seo-services")({
  head: () => ({
    ...pageHead("Marketing and SEO Services 2027", "Marketing and SEO services compared: full service bundle vs specialist, real agency prices, fee vs ad spend math and ownership checks.", "/marketing-and-seo-services"),
    scripts: [
      jsonLdScript(breadcrumbSchema([{ name: "Home", path: "/" }, { name: "SEO Services", path: "/category/seo-services" }, { name: "Marketing and SEO Services", path: "/marketing-and-seo-services" }])),
      jsonLdScript(faqSchema(faqs)),
      jsonLdScript({ "@context": "https://schema.org", "@type": "ItemList", name: "Marketing and SEO services channels", itemListElement: ["SEO with counted pages, technical fixes and links", "Paid search and paid social with budgets in your own ad accounts", "Social media counted by posts and platforms", "Email marketing counted by sends and list growth", "Per channel reporting on leads, cost per lead and revenue"].map((name, i) => ({ "@type": "ListItem", position: i + 1, name })) }),
    ],
  }),
  component: Page,
});

function InlineQuestions({ items }: { items: { question: string; answer: string }[] }) {
  return <div className="hub-inline-questions">{items.map((item) => <details className="glass hub-inline-question" key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div>;
}

function BudgetHelper() {
  const [feeText, setFeeText] = useState("2999"); const fee = parseNumericField(feeText, 0, 100000);
  const [spendText, setSpendText] = useState("3000"); const spend = parseNumericField(spendText, 0, 100000);
  const [profitText, setProfitText] = useState("500"); const profit = parseNumericField(profitText, 1, 100000);
  const [monthsText, setMonthsText] = useState("12"); const months = parseNumericField(monthsText, 1, 60, { integer: true });
  const r = useMemo(() => {
    const f = Math.max(0, fee), s = Math.max(0, spend), m = Math.max(0, months);
    const total = f + s;
    return {
      total,
      feeCustomers: profit > 0 ? Math.ceil(f / profit) : 0,
      allCustomers: profit > 0 ? Math.ceil(total / profit) : 0,
      contract: total * m,
    };
  }, [fee, spend, profit, months]);
  const money = (n: number) => "$" + n.toLocaleString();
  return (
    <div className="glass copy-widget">
      <h3 className="copy-widget-title">Bundle Budget Helper</h3>
      <p>Estimate only. Defaults use a $2,999 multi channel bundle, $3,000 of ad spend and $500 profit per customer. Use your own customer profit, not revenue.</p>
      <label>Monthly agency fee in dollars<input {...numericFieldProps(feeText, setFeeText)} /><NumericFieldNote text={feeText} min={0} max={100000} /></label>
      <label>Monthly ad spend in dollars<input {...numericFieldProps(spendText, setSpendText)} /><NumericFieldNote text={spendText} min={0} max={100000} /></label>
      <label>Profit per customer in dollars<input {...numericFieldProps(profitText, setProfitText)} /><NumericFieldNote text={profitText} min={1} max={100000} /></label>
      <label>Contract months<input {...numericFieldProps(monthsText, setMonthsText, { integer: true })} /><NumericFieldNote text={monthsText} min={1} max={60} integer /></label>
      <div className="hub-table-wrap"><table className="hub-table"><caption className="hub-table-caption">Customers needed to cover fee and spend</caption>
        <thead><tr><th>Measure</th><th>Estimate</th></tr></thead>
        <tbody>
          <tr><td>Total monthly outlay, fee plus ad spend</td><td>{money(r.total)}</td></tr>
          <tr><td>Customers a month to cover the fee alone</td><td>{r.feeCustomers}</td></tr>
          <tr><td>Customers a month to cover fee plus spend</td><td>{r.allCustomers}</td></tr>
          <tr><td>Total outlay over the contract</td><td>{money(r.contract)}</td></tr>
        </tbody></table></div>
      <p className="tool-note">Worked check: $2,999 fee plus $3,000 ad spend is $5,999 a month. At $500 profit a customer the fee alone needs about 6 customers, fee plus spend about 12, and 12 months total $71,988.</p>
    </div>
  );
}

function Page() {
  return (
    <main className="page-vivid">
      <SampleHero
        breadcrumb={<nav className="hub-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><ArrowRight size={12} aria-hidden="true" /><Link to="/category/seo-services">SEO Services</Link><ArrowRight size={12} aria-hidden="true" /><span aria-current="page">Marketing and SEO Services</span></nav>}
        eyebrow="SEO Services Guide"
        title="Marketing and SEO Services"
        subcopy="One full service bundle or separate specialists? Real agency prices, fee versus ad spend math, counted scope per channel and ownership checks."
        primary={{ label: "See the Routes", href: "#best" }}
        secondary={{ label: "Run the Budget Math", href: "#helper" }}
        trust={["Independent guide", "Sources named and dated", "No affiliate links on this page"]}
        caption="A bundle is only as good as its weakest channel."
        chip={{ label: "Sources checked", detail: "Agency December 2026 prices" }}
      />
      <PageTools title="Marketing and SEO Services" summary="Marketing and SEO services compared: bundle vs specialist, agency prices, fee vs ad spend math and ownership checks." pdfHref="/pdf/marketing-and-seo-services-guide.pdf" pdfLabel="Free PDF: Marketing and SEO Guide" />

      <section className="container section" aria-label="The short answer">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE SHORT ANSWER</span>
          <h2>Best <span>Marketing and SEO Services</span> Count Every Channel</h2>
          <p className="hub-direct-answer">Marketing and SEO services put search, ads, social, email and content under one provider. That coordination helps when channels must ship together, but only if each channel has counted deliverables and its own lead numbers. Keep ad spend separate from fees, own every account, and judge the bundle channel by channel.</p>
        </div></div>
        <ImageBand src="/pages/marketing-and-seo-services.webp" alt="Glowing channel icons for search, ads, social and email connected over a twilight background" title="One team, counted channels" text="Coordination is the bundle promise. Counted scope and per channel reporting are how you verify it, instead of one blended chart that hides the weak channel." chips={["Scope counted", "Spend separate", "Accounts yours"]} />
        <nav className="hub-toc" aria-label="On this page"><a href="#best">Buying Routes</a><a href="#included">What Is Included</a><a href="#cost">Cost</a><a href="#helper">Budget Helper</a><a href="#risk">Risks</a><a href="#choose">How to Choose</a><a href="#related">Related Guides</a><a href="#faq">FAQ</a></nav>
        <div className="hub-problem-strip glass">
          <div><Coins size={22} /><strong>Fee eats spend</strong><span>Small ad budgets, big retainer.</span></div>
          <div><Megaphone size={22} /><strong>Thin everywhere</strong><span>Five channels, none done well.</span></div>
          <div><ClipboardList size={22} /><strong>Blended reports</strong><span>Reach up, revenue flat.</span></div>
          <div><ShieldCheck size={22} /><strong>Accounts held</strong><span>Agency owns ads and data.</span></div>
        </div>
      </section>

      <section className="container section hv-light hv-light-cream" id="best">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">BUYING ROUTES</span>
          <h2>Marketing and SEO Services <span>Companies</span> by Route</h2>
          <p>SaaSly USA takes no affiliate fee on this page. Pick the route that matches your bottleneck, not the longest service list.</p>
        </div></div>
        <VividCarousel title="Marketing and SEO services by buying route" caption="Routes from December 2026 agency prices and owner discussions. Not ranked or endorsed." items={[
          { name: "Full Service Bundle", tag: "One team, many channels", text: "SEO, ads, social, email and web work under one retainer. Best when channels must ship together and you want one accountable team." },
          { name: "SEO Specialist", tag: "Depth in search", text: "Technical fixes, pages and links from a search only team. Best when organic visibility is the clear bottleneck." },
          { name: "Paid Media Specialist", tag: "Leads this month", text: "Google and Meta ads managed against cost per lead. Best when you need pipeline now and can fund real ad spend." },
          { name: "Local First", tag: "Profile and reviews", text: "Map pack, reviews and local pages before national content. Best for firms that sell within a drive time." },
          { name: "Ecommerce Route", tag: "Products and feeds", text: "Product SEO, shopping feeds and paid search together, because catalog and ads share the same data." },
          { name: "Marketplace Gigs", tag: "Small tasks, low price", text: "Fiverr style gigs for audits, copy or setup tasks. Cheap for defined jobs, risky as a whole strategy." },
          { name: "In-House Hire", tag: "One marketer, your payroll", text: "A generalist marketer plus specialist help for technical SEO or ads. Best when daily marketing work is constant." },
          { name: "DIY Plus Tools", tag: "Owner led start", text: "Profile, service pages, reviews and one measured ad campaign yourself, then buy depth where results stall." },
        ]} />
        <div className="hub-table-wrap"><table className="hub-table"><caption className="hub-table-caption">Which route fits which bottleneck</caption>
          <thead><tr><th>Bottleneck</th><th>Buy first</th><th>Skip for now</th></tr></thead>
          <tbody>
            <tr><td>Nobody finds you locally</td><td>Profile, reviews, local pages</td><td>National blog volume</td></tr>
            <tr><td>Need leads this month</td><td>Paid search with tracking</td><td>Long SEO contracts alone</td></tr>
            <tr><td>Traffic but no orders</td><td>Conversion and product page work</td><td>More channels on top</td></tr>
            <tr><td>Everything, uncoordinated</td><td>Bundle with counted scope</td><td>Blended reporting</td></tr>
          </tbody></table></div>
        <InlineQuestions items={[
          { question: "What are the best marketing and SEO services?", answer: "The route matching your bottleneck: local, ecommerce, B2B or paid leads first, with counted scope per channel." },
          { question: "Is a full service bundle better than separate specialists?", answer: "Bundle for coordination, specialists for depth. One strong channel first beats five thin ones." },
          { question: "Can I do marketing and SEO on my own?", answer: "Start with profile, pages, reviews and one measured campaign. Buy depth where results stall." },
        ]} />
      </section>

      <section className="container section" id="included">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">COUNTED SCOPE</span>
          <h2>What Marketing and SEO Services <span>Include</span></h2>
          <p>Internet marketing and SEO services should read like a work order: pages, campaigns, posts, sends and reports, each with a number and an owner.</p>
        </div></div>
        <SplitPanel goodTitle="Scope worth paying for" good={["SEO pages, technical fixes and links, counted monthly", "Ad campaigns in your accounts with conversion tracking", "Social posts counted by platform, email sends counted", "Per channel leads, cost per lead and revenue reporting", "Fee, setup and ad spend as separate written lines"]} badTitle="Filler to refuse" bad={["A bundle label with no per channel deliverables", "Blended impressions and reach as the headline result", "Percentage fees with no efficiency target", "Agency owned ad accounts, analytics and audiences", "Guaranteed number one rankings by a date"]} />
        <FlowSteps title="A sequence that protects the budget" note="Tracking first, then one channel, then scale" steps={[
          [Target, "Fix tracking", "Calls, forms, orders by source"],
          [Search, "Win one channel", "The bottleneck channel first"],
          [MousePointerClick, "Add paid bridge", "Ads while SEO builds"],
          [Megaphone, "Layer social and email", "Audience you own"],
          [BadgeCheck, "Report per channel", "Leads and revenue monthly"],
        ]} caption="Each new channel earns its place against the last channel numbers, not a sales deck." />
        <InlineQuestions items={[
          { question: "What should marketing and SEO services include?", answer: "Counted deliverables per channel plus per channel lead and revenue reporting. No counts, no plan." },
          { question: "How long do marketing and SEO services take to work?", answer: "Ads in days with tracking, SEO over months, social and email compounding. Judge each on its clock." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="cost">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">PRICED HONESTLY</span>
          <h2>Marketing and SEO Services <span>Cost</span> Compared</h2>
          <p>Prices below come from named agency prices from November and December 2026. Averages, entry plans and guide ranges are labeled as what they are, and ad spend always sits on top.</p>
        </div></div>
        <BarChart title="Published monthly prices by route" note="US dollars a month, route as labeled, ad spend extra" rows={[
          { label: "LYFE Marketing SEO entry", value: 600, display: "$600/mo" },
          { label: "Coalition local SEO average", value: 1000, display: "$1,000/mo" },
          { label: "Coalition metro local average", value: 2000, display: "$2,000/mo" },
          { label: "Ahrefs survey SEO average", value: 2917, display: "$2,917/mo" },
          { label: "Spork bundle entry", value: 2999, display: "$2,999/mo" },
          { label: "Coalition ecommerce average", value: 3800, display: "$3,800/mo" },
          { label: "Spork bundle premier", value: 7999, display: "$7,999/mo" },
        ]} caption="Named Nov-Dec 2026 prices. Averages and survey figures are guides, not quotes. Ad spend extra." />
        <div className="hub-table-wrap"><table className="hub-table"><caption className="hub-table-caption">What named sources say, with price differences shown</caption>
          <thead><tr><th>Provider or source</th><th>Published price</th><th>Terms and limit</th><th>Source and date</th></tr></thead>
          <tbody>
            <tr><td>LYFE Marketing</td><td>SEO $600 to $2,400, social $750 to $1,550, email $500 to $1,400</td><td>Social plus $300 setup; channels priced separately, bundle total is the sum</td><td>Vendor pages via bytown guide, checked Nov 6, 2026</td></tr>
            <tr><td>Coalition Technologies</td><td>SEO averages $1,000 local, $2,000 metro, $2,900 B2B, $3,800 ecommerce, $4,700 restricted</td><td>Averages by campaign type, not fixed packages or quotes; no contract term published</td><td>Vendor pricing page checked Nov 25 to Dec 26, 2026</td></tr>
            <tr><td>Spork Marketing</td><td>Multi channel bundle $2,999 to $7,999/mo</td><td>Sized by managed ad spend, $10,000 to $50,000; spend itself extra</td><td>Vendor pricing via cost guide, checked Oct to Nov 2026</td></tr>
            <tr><td>WebFX</td><td>SEO from $2,900, social from $3,150, content $1,800 to $6,000</td><td>SEO on six month commitment; buying every channel separately passes bundle prices fast</td><td>Vendor November 2026 prices</td></tr>
            <tr><td>Ahrefs survey</td><td>SEO average about $2,917/mo, most common $501 to $1,000</td><td>439 providers, older survey; average pulled up by large retainers</td><td>Ahrefs survey via cost guides, December 2026</td></tr>
            <tr><td>Feedbird guide ranges</td><td>Full service bundle $3,000 to $25,000+/mo, ads management 10 to 20% of spend</td><td>Guide ranges for mid market and enterprise; far above entry bundles, scope explains the gap</td><td>Feedbird pricing guide, checked Dec 2026</td></tr>
            <tr><td>GoDaddy and Fiverr</td><td>Managed SEO quote based; marketplace gigs from a few dollars</td><td>No flat managed price printed; gigs suit defined tasks, not whole strategy</td><td>Provider pages checked, Dec 2026</td></tr>
          </tbody></table></div>
        <InlineQuestions items={[
          { question: "How much do marketing and SEO services cost?", answer: "Entry SEO from $600, local averages near $1,000, bundles $2,999 to $7,999 a month at late 2026 prices, ad spend extra." },
          { question: "Is ad spend included in the agency fee?", answer: "Almost never. Fee pays the agency, media money goes to the platforms. Separate lines, always." },
        ]} />
      </section>

      <section className="container section" id="helper">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">FREE WORKING HELPER</span>
          <h2>Affordable Marketing and SEO Services, <span>Checked by Customers</span></h2>
          <p>Affordable means fee plus ad spend clears your customer profit. Enter both lines before signing, because the fee alone is only half the outlay.</p>
        </div></div>
        <BudgetHelper />
        <div className="hub-two-cards copy-gap">
          <article className="glass hub-check-card"><h3>Worked Example: Local Firm</h3><p>Example only. A Coalition style local average of $1,000 a month is $12,000 a year before any ads. At $500 profit a customer that is 2 extra customers a month, a fair test for a metro firm with reviews and local pages done properly.</p></article>
          <article className="glass hub-check-card"><h3>Worked Example: Percentage Fee</h3><p>Example only. At 15 percent of spend, $10,000 of monthly ad spend means a $1,500 management fee, and $20,000 of spend doubles the fee whether leads improve or not. Pair any percentage model with a cost per lead ceiling in writing.</p></article>
        </div>
      </section>

      <section className="container section hv-light hv-light-cream" id="risk">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">WHERE MONEY LEAKS</span>
          <h2>Professional Marketing and SEO Services, <span>Without the Traps</span></h2>
          <p>Owner discussions repeat the same leaks: tiny budgets spread over five channels, blended reports, and accounts the business does not own.</p>
        </div></div>
        <GradientCards cols={3} items={[
          [ShieldCheck, "Own Every Account", "Domain, website, profiles, analytics, ad accounts and audiences in your name, agency access granted, never the reverse."],
          [ClipboardList, "Per Channel Numbers", "Leads, cost per lead and revenue by channel every month. Blended reach hides the channel that is failing."],
          [Coins, "Fee Versus Spend", "At low ad budgets the retainer eats the return first. Fund one channel properly before buying five thinly."],
        ]} />
        <GradientCards cols={4} items={[
          [TriangleAlert, "Guarantee Pitches", "Nobody can guarantee number one on Google. Guarantees usually hide easy keywords or refund fine print."],
          [Wallet, "Lock-In Math", "Multiply fee plus spend by contract months. Twelve months at $5,999 outlay is a $71,988 decision."],
          [Bot, "Unchecked AI Output", "Generated pages and ads with invented claims damage trust. A human reviews anything customer facing."],
          [Star, "Review Shortcuts", "Bought or gated reviews break platform rules and mislead buyers. Earn reviews and reply to all of them."],
        ]} />
      </section>

      <section className="container section" id="choose">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">CHOOSE WELL</span>
          <h2>How to Choose <span>Marketing and SEO Services</span></h2>
          <p>Choose by counted scope, ownership, per channel reporting and total commitment. The longest service list is a weak signal on its own.</p>
        </div></div>
        <ChecklistPanel title="Questions to ask before you sign" items={[
          "How many pages, campaigns, posts and sends a month, counted per channel?",
          "What are fee, setup and ad spend as three separate lines?",
          "What is the contract length, exit terms and total first year outlay?",
          "Who owns the domain, website, profiles, analytics and ad accounts?",
          "Will reporting show leads and revenue per channel, not blended reach?",
          "If fees are a percentage of spend, what cost per lead ceiling applies?",
          "Which businesses like mine can I call as references?",
          "What happens to content, audiences and data if I leave?",
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="related" aria-label="Related guides">
        <div className="hub-section-head"><div><span className="section-eyebrow">KEEP READING</span><h2>Related <span>Marketing Guides</span></h2><p>Service types, YouTube plans, small business tiers and the SEO services hub.</p></div></div>
        <div className="tool-related-grid">
          <Link to="/services-seo" className="glass hub-related-card"><Search size={24} /><h3>Services SEO</h3><p>Types of SEO services, counted scope and vetting checks.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
          <Link to="/youtube-seo-services" className="glass hub-related-card"><Wallet size={24} /><h3>YouTube SEO Services</h3><p>YouTube plans compared by published price, counted videos, thumbnails and term.</p><span className="text-link">Compare YouTube plans <ArrowRight size={15} /></span></Link>
          <Link to="/seo-services-small-business" className="glass hub-related-card"><Zap size={24} /><h3>SEO Services Small Business</h3><p>Budget tiers by business model with real prices.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
          <Link to="/category/seo-services" className="glass hub-related-card"><Scale size={24} /><h3>SEO Services</h3><p>The hub guide to service types, costs and hiring checks.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
        </div>
      </section>

      <section className="container section" id="faq" aria-label="Frequently asked questions">
        <div className="hub-section-head"><div><span className="section-eyebrow">QUESTIONS, ANSWERED</span><h2>Marketing and SEO Services <span>FAQ</span></h2></div></div>
        <div className="faq-list">{faqs.map((f) => <details className="glass faq-item" key={f.question}><summary>{f.question}</summary><p>{f.answer}</p></details>)}</div>
      </section>

      <section className="container">
        <div className="final-cta"><span className="eyebrow">ONE TEAM, COUNTED CHANNELS</span><h2>Marketing and SEO Services<br /><span>Judged Channel by Channel</span></h2><p>Count the scope, separate fee from spend, own the accounts, and make every report answer one question: what did each channel return?</p><a href="#helper" className="button primary">Run the Budget Math <ArrowRight size={18} /></a><div className="cta-orbit" aria-hidden="true" /></div>
        <DisclosureNote />
      </section>
      <MascotChat pageTitle="Marketing and SEO Services" summary="Marketing and SEO services compared: bundle vs specialist, agency prices, fee vs ad spend math and ownership checks." faqs={faqs} />
    </main>
  );
}
