import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowRight, BadgeCheck, CalendarClock, ClipboardList, Compass, Eye, FileText, KeyRound, Scale, Search, ShieldCheck, UserCheck, Wallet } from "lucide-react";
import { SampleHero } from "@/components/saasly/hero";
import { ImageBand } from "@/components/saasly/home-visuals";
import { BarChart, ChecklistPanel, FlowSteps, GradientCards, SplitPanel, VividCarousel } from "@/components/saasly/page-visuals";
import { MascotChat, PageTools } from "@/components/saasly/value-stack";
import { DisclosureNote } from "@/components/saasly/site";
import { breadcrumbSchema, faqSchema, jsonLdScript, pageHead } from "@/lib/catalog";

// Primary keyword: seo services consultant. Independent hiring guide.
// Prices named source checked December 2026. No price from AI Overview.
const faqs = [
  { question: "What does an SEO consultant do?", answer: "Audits your site and market, sets the keyword and page plan, fixes or directs technical and local work, briefs content, earns or directs links, and reports against enquiries. A consultant sells senior judgment and a counted number of hours, not a full team." },
  { question: "How much does an SEO consultant cost?", answer: "Survey averages put consultants at $171.18 an hour and $3,250 a month on retainer, while local retainers commonly run $1,000 to $3,000. The most common retainer band across all providers is $501 to $1,000. Experience moves the rate most." },
  { question: "What does seo services consultant include?", answer: "A technical and local audit, keyword and competitor plan, service page fixes, Business Profile work, content briefs, link direction and monthly reporting. Ask how many senior hours the retainer buys and who implements each item, because advice alone changes nothing." },
  { question: "How to choose an seo services consultant?", answer: "Interview two or three, check references, and start with a read-only Search Console audit. Ask who does the work, what changed on past sites, how hours are counted, and what happens in month one. Reject guaranteed rankings and long lock-ins." },
  { question: "How long does seo services consultant take?", answer: "Early movement in three to six months on counted fixes and pages; Google hiring guidance says results typically take four months to a year. Judge monthly on shipped work and enquiries, not on a promised ranking date." },
  { question: "Is seo services consultant worth it?", answer: "Worth it when senior direction is your bottleneck and someone can implement. Twelve hours a month at $150 is $1,800, needing about four customers a month at $500 profit. Without implementation capacity, an agency or freelancer fits better." },
  { question: "What are affordable seo services consultant options?", answer: "A local independent at $1,000 to $3,000 a month, a tiered consultancy plan from $300 to $1,200, or a freelancer near $1,349 average retainer. Affordable means counted senior hours, not the lowest hourly sticker." },
  { question: "What is a professional seo services consultant?", answer: "A named senior person with verifiable past changes, written scope, counted hours, read-only access first, and reporting tied to enquiries. Professional shows in proof and process, not in a certification badge or a traffic screenshot." },
  { question: "Consultant, agency or freelancer: which should I hire?", answer: "Consultant for diagnosis and direction, agency for a team that ships, freelancer for focused execution at lower cost. Survey retainers: consultant $3,250, agency $3,209, freelancer about $1,349, but the hours and seniority bought differ sharply." },
  { question: "Where can I find a good SEO consultant?", answer: "Local map results with recent reviews, referrals from similar businesses, and vetted directories. Owners warn a public request floods your inbox, so shortlist quietly, interview, and test with a paid audit before any retainer." },
  { question: "Do I need an enterprise SEO consultant?", answer: "Only for large sites, migrations, many locations or regulated markets. Enterprise and fractional advisors run $5,000 a month and up. A single-location business usually needs a local independent, not an enterprise name." },
  { question: "Can ChatGPT replace an SEO consultant?", answer: "It can draft and summarise, but it cannot audit your Search Console, own decisions, fix your site safely or be accountable for claims. Consultants increasingly direct AI output; unchecked AI pages remain the risk." },
  { question: "Should a consultant own my accounts?", answer: "Never. Keep domain, site, Business Profile, Search Console and analytics in your name. Start read-only, grant removable access, and keep reports and content files in your own drive." },
  { question: "What contract should a consultant have?", answer: "A paid audit or first month, then month-to-month with 30 days notice is fair for small businesses. Long lock-ins need a clear discount and exit terms in writing before you sign." },
  { question: "Is SEO a high paying job?", answer: "Consultants average the highest hourly rate in provider surveys, about $171 an hour, ahead of agencies and freelancers. For buyers that means you are paying for scarce senior hours, so count them and tie them to shipped changes." },
];

export const Route = createFileRoute("/seo-services-consultant")({
  head: () => ({
    ...pageHead("SEO Services Consultant: Cost and Hiring Guide 2027", "Hire an seo services consultant by hours bought: $171 average hourly, $1,000 to $3,000 local retainers, agency and in-house compared.", "/seo-services-consultant"),
    scripts: [
      jsonLdScript(breadcrumbSchema([{ name: "Home", path: "/" }, { name: "SEO Services", path: "/category/seo-services" }, { name: "SEO Services Consultant", path: "/seo-services-consultant" }])),
      jsonLdScript(faqSchema(faqs)),
      jsonLdScript({ "@context": "https://schema.org", "@type": "ItemList", name: "SEO services consultant routes by published cost", itemListElement: ["Marketplace gigs from $5 plus buyer fee, focused tasks", "Tiered consultancy plans $300 to $1,500 plus a month", "Freelancer average retainer about $1,349 a month", "Independent local consultant $1,000 to $3,000 a month", "Consultant survey average $3,250 a month, about 19 senior hours", "Agency survey average $3,209 a month, about 33 team hours", "Enterprise and fractional advisors from $5,000 a month"].map((name, i) => ({ "@type": "ListItem", position: i + 1, name })) }),
    ],
  }),
  component: SeoServicesConsultant,
});

function InlineQuestions({ items }: { items: { question: string; answer: string }[] }) {
  return <div className="hub-inline-questions">{items.map((item) => <details className="glass hub-inline-question" key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div>;
}

function HoursHelper() {
  const [hours, setHours] = useState(12);
  const [rate, setRate] = useState(150);
  const [profit, setProfit] = useState(500);
  const rows = useMemo(() => { const monthly = hours * rate; return { monthly, yearly: monthly * 12, customers: Math.ceil(monthly / Math.max(1, profit)), exact: monthly / Math.max(1, profit) }; }, [hours, rate, profit]);
  const field = (label: string, value: number, set: (n: number) => void, min: number, max: number) => (
    <label>{label}<input type="number" min={min} max={max} value={value} onChange={(e) => set(Math.min(max, Math.max(min, Number(e.target.value) || min)))} /></label>
  );
  return (
    <div className="glass copy-widget">
      <h3 className="copy-widget-title">Consultant Hours and Break-Even Helper</h3>
      <p>Enter senior hours a month, the hourly rate, and profit per new customer. The helper counts monthly and yearly spend and customers needed. It does not predict rankings or sales.</p>
      {field("Consultant hours a month", hours, setHours, 1, 160)}
      {field("Hourly rate ($)", rate, setRate, 1, 1000)}
      {field("Profit per new customer ($)", profit, setProfit, 1, 100000)}
      <div className="hub-table-wrap"><table className="hub-table"><caption className="hub-table-caption">Your consultant estimate</caption>
        <thead><tr><th>Line</th><th>Estimate</th></tr></thead>
        <tbody>
          <tr><td>Monthly spend</td><td>${rows.monthly.toLocaleString("en-US")}</td></tr>
          <tr><td>Yearly spend</td><td>${rows.yearly.toLocaleString("en-US")}</td></tr>
          <tr><td>New customers needed each month</td><td>{rows.customers.toLocaleString("en-US")} (exact {rows.exact.toFixed(1)})</td></tr>
        </tbody></table></div>
      <p className="tool-note">Worked check: 12 hours at $150 is $1,800 a month and $21,600 a year, needing about 4 customers a month at $500 profit. The $3,250 average retainer is about 19 hours at $171.18, and $39,000 a year.</p>
    </div>
  );
}

function SeoServicesConsultant() {
  return (
    <main className="page-vivid">
      <SampleHero
        breadcrumb={<nav className="hub-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><ArrowRight size={12} aria-hidden="true" /><span aria-current="page">SEO Services Consultant</span></nav>}
        eyebrow="Hiring Guide · 2027" title="SEO Services Consultant"
        subcopy="Hire the person, not the pitch: hours bought, who implements, and what local, agency and enterprise routes really cost."
        primary={{ label: "Compare Routes", href: "#routes" }} secondary={{ label: "Count the Hours", href: "#budget" }}
        trust={["Independent guide", "SaaSly USA does not sell SEO services", "No affiliate links on this page"]}
        caption="Senior hours, counted honestly." chip={{ label: "Rates checked", detail: "Named surveys, Dec 2026" }}
      />
      <PageTools title="SEO Services Consultant" summary="Hire an seo services consultant by hours bought: $171 average hourly, $1,000 to $3,000 local retainers, agency and in-house compared." pdfHref="/pdf/seo-services-consultant-guide.pdf" pdfLabel="Free PDF: SEO Services Consultant Hiring Guide" />

      <section className="container section" aria-label="The short answer">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE SHORT ANSWER</span>
          <h2>What Is an <span>SEO Services Consultant?</span></h2>
          <p className="hub-direct-answer">An seo services consultant is a senior specialist who audits your site, sets the search plan and directs or does the fixes. Survey averages run $171.18 an hour and $3,250 a month, while local independents commonly charge $1,000 to $3,000 monthly.</p>
        </div></div>
        <ImageBand src="/pages/seo-services-consultant.webp" alt="Consultant reviewing a rising search chart with a business owner" title="You are buying senior hours" text="A consultant retainer buys fewer, senior hours. An agency retainer buys more team hours. Count both before you sign." chips={["Consultants $171.18/hr avg", "Local retainers $1,000-$3,000", "Most common band $501-$1,000"]} />
        <nav className="hub-toc" aria-label="On this page"><a href="#routes">Hiring Routes</a><a href="#cost">Cost</a><a href="#included">What They Do</a><a href="#risk">Risk Checks</a><a href="#choose">How to Choose</a><a href="#budget">Hours Helper</a><a href="#related">Related Guides</a><a href="#faq">FAQ</a></nav>
        <div className="hub-problem-strip glass">
          <div><UserCheck size={22} /><strong>Who does the work?</strong><span>Named person or junior handoff.</span></div>
          <div><Eye size={22} /><strong>Proof problem</strong><span>Screenshots are not changes.</span></div>
          <div><ShieldCheck size={22} /><strong>Guarantee claims</strong><span>No one can promise number one.</span></div>
          <div><KeyRound size={22} /><strong>Account ownership</strong><span>Read-only access first.</span></div>
        </div>
      </section>

      <section className="container section hv-light hv-light-cream" id="routes">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">COMPARE BEFORE YOU HIRE</span>
          <h2>Best <span>SEO Services Consultant</span> Routes by Business Size</h2>
          <p>Best seo services consultant lists mix local independents, tiered consultancies, marketplaces and enterprise names as if they were one market. They are four purchases. A professional seo services consultant for small businesses is usually a local independent with recent reviews; enterprise names fit migrations and many locations. SaaSly USA has not hired these providers and earns nothing from naming routes.</p>
        </div></div>
        <VividCarousel title="Consultant hiring routes on this page" caption="Rates checked December 2026 from named surveys and guides. Confirm hours, implementation and notice period before you sign." items={[
          { name: "Marketplace gig", tag: "From $5 a task", text: "Focused fixes only. Vet every deliverable yourself." },
          { name: "Tiered consultancy", tag: "$300-$1,500+/mo", text: "Published plans, counted pages and keywords." },
          { name: "Freelancer", tag: "About $1,349/mo avg", text: "One person executing, narrow skill depth." },
          { name: "Local independent", tag: "$1,000-$3,000/mo", text: "Senior direction for one service area." },
          { name: "Consultant average", tag: "$3,250/mo", text: "About 19 senior hours at survey rate." },
          { name: "Agency average", tag: "$3,209/mo", text: "About 33 team hours, account layer included." },
          { name: "Enterprise advisor", tag: "From $5,000/mo", text: "Migrations, many locations, regulated markets." },
          { name: "In-house hire", tag: "$66,000-$92,000/yr", text: "Salary plus tools, before benefits." },
        ]} />
        <div className="hub-table-wrap"><table className="hub-table"><caption className="hub-table-caption">Routes by published cost, hours and fit</caption>
          <thead><tr><th>Route</th><th>Published cost</th><th>What you buy</th><th>Best fit</th><th>Source and date</th></tr></thead>
          <tbody>
            <tr><td>Marketplace gig</td><td>From $5, buyer fee 5.5%</td><td>One counted task</td><td>Narrow fix, you supervise</td><td>Fiverr reads, Dec 2026</td></tr>
            <tr><td>Tiered consultancy</td><td>$300-$600 / $800-$1,200 / $1,500+</td><td>Plan scope, team delivery</td><td>Small site, counted basics</td><td>SEO Services Consultants plans, Dec 2026</td></tr>
            <tr><td>Freelancer</td><td>$71.59/hr, about $1,349/mo avg</td><td>Execution, one or two skills</td><td>Tight budget, focused work</td><td>Ahrefs survey 439 providers</td></tr>
            <tr><td>Local independent</td><td>$1,000-$3,000/mo retainer</td><td>Senior direction, local knowledge</td><td>One location or service area</td><td>Search Sherpa guide, Dec 2026</td></tr>
            <tr><td>Consultant average</td><td>$171.18/hr, $3,250/mo</td><td>About 19 senior hours</td><td>Diagnosis and direction</td><td>Ahrefs survey via MarketerJob, Apr 2026 update</td></tr>
            <tr><td>Agency average</td><td>$98.90/hr, $3,209/mo</td><td>About 33 team hours</td><td>Work shipped for you</td><td>Ahrefs survey 439 providers</td></tr>
            <tr><td>Enterprise / fractional</td><td>From $5,000/mo</td><td>Senior lead inside your team</td><td>Large or complex sites</td><td>Advisor rate reads, Dec 2026</td></tr>
          </tbody></table></div>
        <InlineQuestions items={[
          { question: "What does an SEO consultant do?", answer: "Audits, plans, directs or does fixes, and reports against enquiries. Senior judgment, counted hours." },
          { question: "Where can I find a good SEO consultant?", answer: "Local reviews, referrals and directories. Shortlist quietly and test with a paid audit first." },
          { question: "Do I need an enterprise SEO consultant?", answer: "Only for large, complex or multi-location sites. Most small businesses need a local independent." },
        ]} />
      </section>

      <section className="container section" id="cost">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">SOURCED RATES</span>
          <h2>How Much Does an <span>SEO Services Consultant</span> Cost?</h2>
          <p>Surveys disagree because they sample different markets. Ahrefs averages consultants highest per hour, Semrush puts US consultants and agencies near equal, and Backlinko typical rates sit lower. The disagreement is shown, not averaged away. Affordable seo services consultant pricing starts where senior hours are counted, not where the sticker is smallest.</p>
        </div></div>
        <BarChart title="Published consultant and provider rates checked December 2026" note="Dollars per month, named survey averages and guide ranges" rows={[
          { label: "Most common retainer band top", value: 1000, display: "$1,000" },
          { label: "Freelancer average retainer", value: 1349, display: "$1,349" },
          { label: "Local consultant retainer top", value: 3000, display: "$3,000" },
          { label: "Agency average retainer", value: 3209, display: "$3,209" },
          { label: "Consultant average retainer", value: 3250, display: "$3,250" },
          { label: "Enterprise advisor entry", value: 5000, display: "$5,000" },
        ]} caption="Averages assume survey bracket tops. Your quote depends on hours, experience and market." />
        <div className="hub-table-wrap"><table className="hub-table"><caption className="hub-table-caption">What published sources say, with disagreement shown</caption>
          <thead><tr><th>Source</th><th>Figure</th><th>What it means</th></tr></thead>
          <tbody>
            <tr><td>Ahrefs survey, 439 providers</td><td>Consultants $171.18/hr, agencies $98.90, freelancers $71.59</td><td>Consultant premium is seniority, not volume</td></tr>
            <tr><td>Semrush, nearly 400 providers</td><td>US consultants $144.68/hr, agencies $147.93</td><td>Disagrees with Ahrefs hourly gap by sample</td></tr>
            <tr><td>Backlinko, 300+ professionals</td><td>Typical $50-$100/hr, senior about $130</td><td>Lower typical band, different respondents</td></tr>
            <tr><td>Search Sherpa guide, Dec 2026</td><td>Local retainer $1,000-$3,000, audit $2,500-$5,000</td><td>One location economics, no own rate card</td></tr>
            <tr><td>Ahrefs experience split</td><td>$73/hr at 0-2 years to $118 at 10+ years</td><td>Experience is the main rate driver</td></tr>
            <tr><td>Tiered consultancy plans</td><td>Basic $300-$600, one own page $300-$700</td><td>Own pages disagree; confirm in writing</td></tr>
          </tbody></table></div>
        <p className="copy-body">An seo services consultant for small businesses should be priced by hours and implementation. Nineteen senior hours deciding the right fixes can beat thirty-three junior hours shipping the wrong ones, but only if someone implements. If nobody on your side can ship, buy the team, not the advice.</p>
        <InlineQuestions items={[
          { question: "How much does an SEO consultant cost?", answer: "Averages: $171.18 an hour, $3,250 a month. Local retainers commonly $1,000 to $3,000." },
          { question: "Is seo services consultant worth it?", answer: "When direction is the bottleneck and implementation exists. Count hours against customer profit." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="included">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE WORK</span>
          <h2>What Does <span>SEO Services Consultant</span> Include?</h2>
          <p>Owners ask what a consultant actually does all day. The honest list is diagnosis, decisions and direction, with implementation either done by the consultant, your team, or a partner. Name the implementer for every item before month one.</p>
        </div></div>
        <GradientCards cols={4} items={[
          [Search, "Audit and Diagnosis", "Technical, local and competitor gaps tied to fixes."],
          [Compass, "Keyword and Page Plan", "Service pages buyers search, in priority order."],
          [ClipboardList, "Content and Link Direction", "Briefs, claims checked, ethical link targets."],
          [BadgeCheck, "Reporting Against Enquiries", "Calls and forms beside rankings, monthly."],
        ]} />
        <SplitPanel goodTitle="Consultant done right" good={["Named senior person, counted hours", "Read-only audit before retainer", "Past changes you can verify", "Implementer named per task", "Month-to-month after first month"]} badTitle="Consultant red flags" bad={["Guaranteed number one rankings", "Famous name, junior delivery", "Traffic screenshots, no changes shown", "Advice nobody implements", "Long lock-in, accounts in their name"]} />
      </section>

      <section className="container section" id="risk">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">RISK AND PROOF</span>
          <h2>Proof, Guarantees and <span>Ownership Checks</span></h2>
          <p>Google hiring guidance is blunt: interview, check references, start with read-only Search Console access, and remember no one can guarantee a number one ranking. You stay responsible for what a hired party does to your site, so proof means specific changes and results, not a growth percentage in a snippet.</p>
        </div></div>
        <div className="hub-two-cards copy-gap">
          <article className="glass hub-check-card"><h3>Start Read-Only</h3><p>Grant view access to Search Console and analytics for the audit. Full access follows a written plan, and every account stays in your name with removable permissions.</p></article>
          <article className="glass hub-check-card"><h3>Test Before Retainer</h3><p>A paid audit or roadmap at $2,500 to $5,000, or a first month with counted deliverables, shows judgment quality before a year of retainer does.</p></article>
        </div>
        <FlowSteps title="A safe consultant hire" note="Audit first, retainer second" steps={[[Search, "Shortlist quietly", "Reviews and referrals"], [UserCheck, "Interview", "Who does the work"], [ClipboardList, "Paid audit", "Read-only access"], [CalendarClock, "First month", "Counted deliverables"], [Scale, "Scale or exit", "Accounts already yours"]]} caption="Give counted work three to six months. Keep exit at thirty days." />
        <InlineQuestions items={[
          { question: "Should a consultant own my accounts?", answer: "Never. Start read-only and keep every account in your name." },
          { question: "Can ChatGPT replace an SEO consultant?", answer: "Drafts yes, accountability no. Someone senior must own decisions and claims." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-cream" id="choose">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">CHOOSE WELL</span>
          <h2>How to Choose an <span>SEO Services Consultant</span></h2>
          <p>Ask every candidate the same questions and compare written answers. Recent local reviews beat certification badges, and a consultant who quantifies the opportunity before quoting is showing the judgment you are paying for.</p>
        </div></div>
        <ChecklistPanel title="Questions to ask before you sign" items={["Who exactly does the work, and how many senior hours a month?", "What specific changes drove results on a similar site?", "Who implements technical, content and local fixes?", "What ships in month one, counted how?", "What is the first-year total and notice period?", "Which accounts do I own, and how is access removed?", "What enquiries and calls appear in the monthly report?", "What do your most recent reviews complain about?"]} />
        <GradientCards cols={3} items={[[Wallet, "Local Independent", "$1,000 to $3,000 for one service area and senior direction."], [Compass, "Agency Team", "About $3,209 average when work must ship for you."], [ShieldCheck, "Enterprise Advisor", "From $5,000 for migrations, scale and regulated markets."]]} />
      </section>

      <section className="container section" id="budget">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">FREE WORKING HELPER</span>
          <h2>Consultant Hours <span>Break-Even Helper</span></h2>
          <p>Match senior hours and rate to customer profit before you sign.</p>
        </div></div>
        <HoursHelper />
      </section>

      <section className="container section" id="related" aria-label="Related guides">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">KEEP READING</span>
          <h2>Related <span>SEO Hiring Guides</span></h2>
          <p>Compare consultancy plans, freelance execution and monthly terms next.</p>
        </div></div>
        <div className="tool-related-grid">
          <Link to="/seo-consultant-services" className="glass hub-related-card"><UserCheck size={24} /><h3>SEO Consultant Services</h3><p>Advisory tiers, fractional leads and who ships code.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
          <Link to="/freelance-seo-services" className="glass hub-related-card"><Wallet size={24} /><h3>Freelance SEO Services</h3><p>Marketplace rates, fees and focused execution.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
          <Link to="/monthly-seo-services" className="glass hub-related-card"><CalendarClock size={24} /><h3>Monthly SEO Services</h3><p>Retainer scope, contract length and cancellation terms.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
          <Link to="/category/seo-services" className="glass hub-related-card"><FileText size={24} /><h3>SEO Services Hub</h3><p>Every SEO service guide in one place.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
        </div>
      </section>

      <section className="container section hv-light hv-light-sky" id="faq" aria-label="Frequently asked questions">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">QUESTIONS, ANSWERED</span>
          <h2>SEO Services Consultant <span>FAQ</span></h2>
        </div></div>
        <div className="faq-list">{faqs.map((f) => <details className="glass faq-item" key={f.question}><summary>{f.question}</summary><p>{f.answer}</p></details>)}</div>
      </section>

      <section className="container">
        <div className="final-cta">
          <span className="eyebrow">SENIOR HOURS, COUNTED</span>
          <h2>SEO Services Consultant<br /><span>Routes, Rates and Hours Compared</span></h2>
          <p>Start with a read-only audit, then count customers.</p>
          <a href="#budget" className="button primary">Count the Hours <ArrowRight size={18} /></a>
          <div className="cta-orbit" aria-hidden="true" />
        </div>
        <DisclosureNote />
      </section>
      <MascotChat pageTitle="SEO Services Consultant" summary="Hire an seo services consultant by hours bought: $171 average hourly, $1,000 to $3,000 local retainers, agency and in-house compared." faqs={faqs} />
    </main>
  );
}
