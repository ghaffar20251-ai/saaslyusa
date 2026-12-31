import { createFileRoute, Link } from "@tanstack/react-router";
import { numericFieldProps, parseNumericField } from "@/lib/numeric-field";
import { NumericFieldNote } from "@/components/saasly/numeric-note";
import { useMemo, useState } from "react";
import {
  ArrowRight, BadgeCheck, ClipboardList, Compass, FileSearch, GraduationCap,
  Scale, Search, ShieldCheck, TriangleAlert, UserCheck, Users, Wallet,
} from "lucide-react";
import { SampleHero } from "@/components/saasly/hero";
import { ImageBand } from "@/components/saasly/home-visuals";
import {
  BarChart, ChecklistPanel, FlowSteps, GradientCards, SplitPanel, VividCarousel,
} from "@/components/saasly/page-visuals";
import { MascotChat, PageTools } from "@/components/saasly/value-stack";
import { DisclosureNote } from "@/components/saasly/site";
import { breadcrumbSchema, faqSchema, jsonLdScript, pageHead } from "@/lib/catalog";

// Primary keyword: seo consultant services. SaaSly USA does not sell SEO.
// Independent buying guide. Prices are named vendor and survey figures
// checked December 2026, never from a search summary.
const faqs = [
  { question: "What do SEO consultant services include?", answer: "Senior judgment on your search problem: a technical and content audit, a ranked fix list, keyword and page strategy, migration or recovery guidance, AI answer visibility advice, and coaching for your team. Whether they also ship the work depends on the engagement, so ask who writes, codes and publishes." },
  { question: "How much does an SEO consultant cost?", answer: "Published plans checked December 2026 run from $300 a month basic tiers to $5,000 a month fractional advisors. An Ahrefs survey of 439 providers put consultants at $171.18 an hour and $3,250 a month on average, with the most common retainer across all providers at $501 to $1,000." },
  { question: "How long do SEO consultant services take?", answer: "A focused audit takes days to weeks. Early movement after fixes ship commonly takes three to six months, and Google current hiring guidance gives no fixed timeframe; a 2017 Google video suggested four months to a year as a rough benchmark, not a promise" },
  { question: "Are SEO consultant services worth it?", answer: "Yes when a senior diagnosis stops expensive wrong work and your team can ship the fixes. At $500 profit per customer, a $1,500 plan needs three extra customers a month and a $3,250 retainer needs seven. If nobody can implement, buy execution instead." },
  { question: "What is the best SEO consultant services company?", answer: "Best depends on the problem. Published price options checked December 2026 include SEO Services Consultants tiers from $300, Coalition Technologies averages from $1,000 local to $3,800 ecommerce, and Bruce Clay retainers from $3,000. SaaSly USA has not bought these services." },
  { question: "How do I choose SEO consultant services?", answer: "Match the person to your exact problem, read their public work, ask who ships code and content, demand counted monthly deliverables, check references, and keep the term short. Google advises read-only Search Console access for an audit and warns nobody can guarantee number one." },
  { question: "What are affordable SEO consultant services?", answer: "Affordable means a published tier with counted scope: basic plans from $300 a month, or a fixed audit before any retainer. Cheap advice with no implementation owner is not affordable, it is a report that gathers dust." },
  { question: "What are professional SEO consultant services?", answer: "Professional consulting is a named senior person, a written diagnosis tied to your data, ranked fixes with owners and dates, and reporting on revenue or leads. It is priced for judgment, not for a bundle of blog posts." },
  { question: "Do I need an SEO agency or a consultant?", answer: "Hire a consultant when your team can write, publish and brief developers but needs direction. Hire an agency when nobody has time to act. Hire a fractional lead when SEO must sit inside weekly product and marketing decisions." },
  { question: "Can I do SEO on my own?", answer: "Google says a small local business can probably do much of the work itself, starting with Search Console, a correct business profile, reviews and service pages. Hire a consultant for migrations, traffic losses, penalties or a redesign, where one mistake costs more than the fee." },
  { question: "Can ChatGPT do my SEO?", answer: "AI tools can draft, cluster keywords and summarize audits, but they cannot own your migration, read your Search Console with judgment, or be accountable when traffic falls. Unchecked AI advice repeats generic checklists. A consultant checks the tool, not the other way round." },
  { question: "Is SEO still worth it in 2027?", answer: "Yes. Buyers still search, and AI answers pull from the same strong pages, profiles and reviews. What changed is the scoreboard: leads, revenue and AI citations matter more than keyword position screenshots." },
  { question: "What are the three types of SEO services?", answer: "Advice only consulting, done for you agency execution, and fractional leadership inside your team. Hourly, project and retainer are billing models across all three. Most bad purchases come from buying advice when the real gap was hands." },
  { question: "What is AI SEO called now?", answer: "Answer engine optimization and generative engine optimization are the common labels for visibility in AI answers such as Google AI Overviews and ChatGPT. The underlying work is still crawlable pages, clear answers, entities and proof." },
  { question: "What should an SEO consultant report show?", answer: "Fixes shipped, pages changed, leads or revenue movement, Search Console queries gained, AI citations where tracked, and next ranked actions with owners. Traffic screenshots with no change log prove nothing." },
];

export const Route = createFileRoute("/seo-consultant-services")({
  head: () => ({
    ...pageHead(
      "SEO Consultant Services Cost 2027",
      "SEO consultant services compared by company, hourly and retainer cost, what is included and who ships the work, before you sign.",
      "/seo-consultant-services",
    ),
    scripts: [
      jsonLdScript(breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "SEO Services", path: "/category/seo-services" },
        { name: "SEO Consultant Services", path: "/seo-consultant-services" },
      ])),
      jsonLdScript(faqSchema(faqs)),
      jsonLdScript({
        "@context": "https://schema.org", "@type": "ItemList",
        name: "SEO consultant services by published monthly figure",
        itemListElement: [
          "SEO Services Consultants Basic from $300 a month",
          "SEO Services Consultants Pro from $800 a month",
          "Coalition Technologies neighborhood local average $1,000 a month",
          "SEO Services Consultants Advanced from $1,500 a month",
          "Coalition Technologies metropolitan local average $2,000 a month",
          "Ahrefs survey consultant average retainer $3,250 a month",
          "Coalition Technologies ecommerce average $3,800 a month",
          "Fractional advisor published from $5,000 a month",
        ].map((name, i) => ({ "@type": "ListItem", position: i + 1, name })),
      }),
    ],
  }),
  component: SeoConsultantServices,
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
  { name: "SEO Services Consultants Basic from", price: 300 },
  { name: "SEO Services Consultants Pro from", price: 800 },
  { name: "Coalition neighborhood local average", price: 1000 },
  { name: "SEO Services Consultants Advanced from", price: 1500 },
  { name: "Coalition metropolitan local average", price: 2000 },
  { name: "Ahrefs consultant average retainer", price: 3250 },
  { name: "Coalition ecommerce average", price: 3800 },
  { name: "Fractional advisor from", price: 5000 },
];

function BudgetHelper() {
  const [profitText, setProfitText] = useState("500"); const profit = parseNumericField(profitText, 1, 100000);
  const rows = useMemo(() => tiers.map((t) => ({
    ...t,
    year: t.price * 12,
    customers: Math.max(1, Math.ceil(t.price / Math.max(1, profit))),
  })), [profit]);
  return (
    <div className="glass copy-widget">
      <h3 className="copy-widget-title">SEO Consultant Budget Helper</h3>
      <p>Enter profit from one extra customer. Figures are published tiers, averages and survey means checked December 2026, not quotes for your site. Confirm who ships the work before you compare price.</p>
      <label>Profit from one extra customer in dollars
        <input {...numericFieldProps(profitText, setProfitText)} /><NumericFieldNote text={profitText} min={1} max={100000} />
      </label>
      <div className="hub-table-wrap">
        <table className="hub-table">
          <caption className="hub-table-caption">Published figures against your customer profit</caption>
          <thead><tr><th>Published figure</th><th>Monthly</th><th>First year</th><th>Extra customers to cover it</th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.name}><td>{r.name}</td><td>${r.price.toLocaleString("en-US")}</td>
              <td>${r.year.toLocaleString("en-US")}</td><td>{r.customers} a month</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="tool-note">Worked check: at $500 profit per customer, $800 needs 2 extra customers a month, $1,500 needs 3, $3,250 needs 7 and $5,000 needs 10. A $3,250 retainer is $39,000 in its first year. Ten consultant hours at the Ahrefs average $171.18 are $1,711.80.</p>
    </div>
  );
}

function SeoConsultantServices() {
  return (
    <main className="page-vivid">
      <SampleHero
        breadcrumb={<nav className="hub-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><ArrowRight size={12} aria-hidden="true" /><Link to="/category/seo-services">SEO Services</Link><ArrowRight size={12} aria-hidden="true" /><span aria-current="page">SEO Consultant Services</span></nav>}
        eyebrow="Service Guide · 2027"
        title="SEO Consultant Services"
        subcopy="Advice, execution or fractional leadership compared by published cost and one deciding question: who actually ships the work?"
        primary={{ label: "Compare Companies", href: "#company" }}
        secondary={{ label: "Check Budget Math", href: "#budget" }}
        trust={["Independent guide", "SaaSly USA does not sell SEO", "No affiliate links on this page"]}
        caption="Senior judgment, ranked fixes, shipped work."
        chip={{ label: "Prices checked", detail: "Named vendors and surveys, Dec 2026" }}
      />
      <PageTools title="SEO Consultant Services" summary="SEO consultant services compared by company, hourly and retainer cost, what is included and who ships the work, before you sign." pdfHref="/pdf/seo-consultant-services-guide.pdf" pdfLabel="Free PDF: SEO Consultant Services Guide" />

      <section className="container section" aria-label="The short answer">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE SHORT ANSWER</span>
          <h2>What Are <span>SEO Consultant Services?</span></h2>
          <p className="hub-direct-answer">
            SEO consultant services buy senior judgment on a search
            problem: an audit, a ranked fix list, page and keyword
            strategy, migration or recovery guidance, and coaching for
            your team. Some consultants only advise, some also execute,
            and fractional leads sit inside your weekly decisions.
            SaaSly USA does not sell SEO.
          </p>
        </div></div>
        <ImageBand
          src="/pages/seo-consultant-services.webp"
          alt="Consultant reviewing a ranked search fix list with a small team at twilight"
          title="Buy judgment, then ship the fixes"
          text="A consultant earns the fee by stopping wrong work and ranking right work. The plan only pays when somebody implements it."
          chips={["Advice vs execution", "Who ships code", "Short term first"]}
        />
        <nav className="hub-toc" aria-label="On this page">
          <a href="#company">Companies</a><a href="#cost">Cost</a>
          <a href="#included">What Is Included</a><a href="#model">Which Model</a>
          <a href="#choose">How to Choose</a><a href="#budget">Budget Helper</a>
          <a href="#related">Related Guides</a><a href="#faq">FAQ</a>
        </nav>
        <div className="hub-problem-strip glass">
          <div><TriangleAlert size={22} /><strong>Traffic fell after an update</strong><span>No diagnosis, just panic spending.</span></div>
          <div><ClipboardList size={22} /><strong>Advice nobody implements</strong><span>A report is not a result.</span></div>
          <div><Users size={22} /><strong>Famous name, junior delivery</strong><span>Ask who does your work weekly.</span></div>
          <div><FileSearch size={22} /><strong>Screenshots, no change log</strong><span>Proof ties to specific fixes.</span></div>
        </div>
      </section>

      <section className="container section hv-light hv-light-cream" id="company">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">COMPARE BEFORE YOU HIRE</span>
          <h2>Best <span>SEO Consultant Services</span> Compared</h2>
          <p>
            Tiered consultancies publish plans, full-service agencies
            publish averages, senior names quote on request. SaaSly USA
            has not bought these services and takes no affiliate fee here.
          </p>
        </div></div>
        <VividCarousel
          title="SEO consultant options on this page"
          caption="Published figures checked December 2026. Averages and survey means are budgeting guides, not quotes. Confirm scope, term and who ships work before you pay."
          items={[
            { name: "SEO Services Consultants", tag: "$300 to $1,500+ a month", text: "Tiered Basic, Pro and Advanced plans with AI search work. Confirm senior time inside the tier." },
            { name: "Coalition Technologies", tag: "Averages $1,000 to $3,800", text: "Full-service agency publishing campaign averages, with development in house to ship fixes." },
            { name: "Bruce Clay", tag: "Retainers from $3,000", text: "Senior consulting and training since 1996. Large site audits start far higher, quote led." },
            { name: "Independent Consultant", tag: "Survey average $3,250", text: "One named specialist for your exact problem. Your team writes, publishes and briefs developers." },
            { name: "Fractional SEO Lead", tag: "Published from $5,000", text: "Part-time leadership inside weekly decisions for teams that execute but lack direction." },
            { name: "Fixed Audit First", tag: "Project before retainer", text: "A ranked fix list with owners and dates. The safest first purchase for most buyers." },
            { name: "Eric Schwartzman, Toptal", tag: "Quote or marketplace", text: "No public rate card to test. Judge the written scope against published tiers." },
            { name: "Do It Yourself Basics", tag: "Free tools, your time", text: "Search Console, profile, reviews and service pages. Right first step for a small local site." },
          ]}
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">SEO consultant options by published figure, model and watch outs</caption>
            <thead><tr><th>Company or route</th><th>Monthly figure</th><th>Model</th><th>Watch out</th><th>Source and date</th></tr></thead>
            <tbody>
              <tr><td>SEO Services Consultants</td><td>Basic $300 to $600, Pro $800 to $1,200, Advanced $1,500+</td><td>Tiered consultancy</td><td>One own page lists Basic to $700; confirm senior hours</td><td>Vendor plan pages checked Dec 30, 2026</td></tr>
              <tr><td>Coalition Technologies</td><td>Averages $1,000 local, $2,000 metro, $2,900 B2B, $3,800 ecommerce</td><td>Full-service agency</td><td>Averages are not package prices or quotes</td><td>Vendor pricing page, Dec 2026 checks</td></tr>
              <tr><td>Bruce Clay</td><td>Retainer from $3,000; training $149</td><td>Senior consulting</td><td>Site audit starts $20,000; six-month program $49,000</td><td>Vendor prices page read Dec 30, 2026</td></tr>
              <tr><td>Independent consultants</td><td>Average $3,250; $171.18 an hour</td><td>Advice and direction</td><td>Survey average assumes top of bracket</td><td>Ahrefs survey, 439 providers</td></tr>
              <tr><td>Fractional advisors</td><td>From $5,000; fractional from $10,000</td><td>Part-time leadership</td><td>Enterprise fit, not small business upkeep</td><td>Published offers read Dec 23, 2026</td></tr>
              <tr><td>Eric Schwartzman, Toptal</td><td>Not printed</td><td>Consultant, marketplace</td><td>No price to test until a call or match</td><td>Company service pages, checked Dec 30, 2026; no price printed</td></tr>
            </tbody>
          </table>
        </div>
        <InlineQuestions items={[
          { question: "How much does an SEO consultant cost?", answer: "Published tiers from $300, survey average retainer $3,250, fractional advisors from $5,000 a month, checked December 2026." },
          { question: "Are SEO consultant services worth it?", answer: "At $500 profit per customer, $1,500 needs three extra customers a month. Only if the fixes actually ship." },
          { question: "How long do SEO consultant services take?", answer: "Audit in days to weeks, early movement three to six months after fixes. Google gives no fixed timeframe." },
        ]} />
      </section>

      <section className="container section" id="cost">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">SOURCED COSTS</span>
          <h2>How Much Do <span>SEO Consultant Services</span> Cost?</h2>
          <p>
            Consultants charge more per hour than agencies and
            freelancers because you buy fewer, senior hours. The retainer
            total can still match an agency, so compare shipped work,
            not the label.
          </p>
        </div></div>
        <BarChart
          title="Published SEO consultant figures a month"
          note="Tiers, averages and survey means, Dec 2026"
          rows={[
            { label: "Basic tier from", value: 300, display: "$300" },
            { label: "Pro tier from", value: 800, display: "$800" },
            { label: "Neighborhood local average", value: 1000, display: "$1,000" },
            { label: "Advanced tier from", value: 1500, display: "$1,500" },
            { label: "Metropolitan local average", value: 2000, display: "$2,000" },
            { label: "Consultant average retainer", value: 3250, display: "$3,250" },
            { label: "Ecommerce campaign average", value: 3800, display: "$3,800" },
            { label: "Fractional advisor from", value: 5000, display: "$5,000" },
          ]}
          caption="Vendor tiers and averages plus the Ahrefs 439-provider survey mean, checked December 2026. First year totals are 12 times the monthly figure."
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">What published sources say, with disagreement shown</caption>
            <thead><tr><th>Source</th><th>Figure</th><th>What it means</th></tr></thead>
            <tbody>
              <tr><td>Ahrefs survey, 439 providers</td><td>Consultants $171.18/hr, $3,250/mo; agencies $98.90/hr, $3,209/mo; freelancers $71.59/hr, $1,348/mo</td><td>Senior hours cost more; averages assume top of bracket</td></tr>
              <tr><td>Ahrefs survey, same sample</td><td>Most common hourly $75 to $100; most common retainer $501 to $1,000</td><td>Most of the market is cheaper than the consultant mean</td></tr>
              <tr><td>Semrush survey, nearly 400 respondents</td><td>US consultants $144.68/hr; US agencies $147.93/hr; half require under $3,000/mo</td><td>US hourly rates sit close together here, unlike the Ahrefs consultant and agency gap; sample and method differ</td></tr>
              <tr><td>Backlinko survey, 300+ SEOs</td><td>Senior about $130/hr, expert about $180/hr</td><td>Lower than Ahrefs mean; different sample and method</td></tr>
              <tr><td>Coalition Technologies pricing page</td><td>Averages $1,000 to $4,200 by campaign type</td><td>Budget bands, not fixed packages</td></tr>
              <tr><td>Bruce Clay prices page</td><td>Audit starts $20,000; training $149/mo</td><td>Large site senior work vs self-serve learning</td></tr>
            </tbody>
          </table>
        </div>
        <p className="copy-body">
          Published sources differ because samples and scope differ. A $300 tier,
          a $1,000 local average and a $3,250 senior retainer are not the
          same product. Compare named person, counted deliverables, who
          ships code and content, contract length and lead reporting
          first, then compare price.
        </p>
        <InlineQuestions items={[
          { question: "What are affordable SEO consultant services?", answer: "A published tier with counted scope, or a fixed audit first. Cheap advice nobody implements is not affordable." },
          { question: "Can ChatGPT do my SEO?", answer: "It drafts and summarizes. It cannot own a migration or answer for a traffic loss. Human checking stays." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="included">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE PLAYBOOK</span>
          <h2>What Do <span>SEO Consultant Services</span> Include?</h2>
          <p>
            Good consulting names the problem in your data, ranks the
            fixes by revenue impact, and assigns every fix an owner and
            a date. Everything else is decoration.
          </p>
        </div></div>
        <GradientCards cols={4} items={[
          [FileSearch, "Audit and Diagnosis", "Crawl, indexation, templates, content decay and AI citation gaps, tied to Search Console evidence."],
          [Compass, "Strategy and Roadmap", "Keyword and page plan ranked by customer value, with what to stop doing named plainly."],
          [ShieldCheck, "Migration and Recovery", "Redirect maps, launch checks, penalty and core update diagnosis before money is spent twice."],
          [GraduationCap, "Coaching and Training", "Your writers and developers learn the standard, so knowledge stays when the retainer ends."],
        ]} />
        <SplitPanel
          goodTitle="Consulting that pays"
          good={["Named senior person on your account weekly", "Ranked fixes with owners, dates and proof", "Read-only access first, ownership stays yours", "Reporting on leads, revenue and shipped work", "Short term or clear exit after the audit"]}
          badTitle="Consulting that burns budget"
          bad={["Guaranteed number one rankings", "Generic checklist with your logo added", "Famous pitch, unnamed junior delivery", "Locked 12 to 24 month contract, no exit", "Traffic screenshots with no change log"]}
        />
        <p className="copy-body">
          Google hiring guidance is blunt: interview the SEO, check
          references, grant read-only Search Console access for an
          audit, and remember nobody can guarantee first place and the
          owner stays responsible for a hired company actions. Any
          consultant who argues with that page is telling you who they are.
        </p>
      </section>

      <section className="container section" id="model">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">WHICH MODEL</span>
          <h2>SEO Consultant Services <span>for Small Businesses</span> and Teams</h2>
          <p>
            A small local business, a SaaS team after a core update and
            an enterprise with five departments need three different
            products under one name.
          </p>
        </div></div>
        <div className="hub-two-cards copy-gap">
          <article className="glass hub-check-card">
            <h3>Small Businesses</h3>
            <p>Do the free basics first: profile, reviews, service pages, Search Console. Buy a fixed audit or a basic published tier only when a specific problem blocks calls.</p>
          </article>
          <article className="glass hub-check-card">
            <h3>Teams That Can Execute</h3>
            <p>Buy senior direction: audit, roadmap, weekly review of shipped work. If nobody can ship, switch the same budget to agency execution or a fractional lead.</p>
          </article>
        </div>
        <FlowSteps
          title="A safe first engagement"
          note="Judged on shipped fixes and leads"
          steps={[
            [ClipboardList, "Baseline first", "Leads, revenue, queries, citations"],
            [FileSearch, "Fixed audit", "Ranked fixes, owners, dates"],
            [UserCheck, "Ship top fixes", "Your team or their hands, named"],
            [Search, "Measure movement", "Queries, leads, AI citations"],
            [BadgeCheck, "Renew or stop", "Cost per lead before retainer"],
          ]}
          caption="Consulting earns a retainer with shipped fixes and measured movement, not a thicker report."
        />
        <InlineQuestions items={[
          { question: "Do I need an SEO agency or a consultant?", answer: "Consultant for direction when your team ships. Agency when nobody has time. Fractional when decisions need a lead." },
          { question: "Can I do SEO on my own?", answer: "Small local basics, yes, per Google. Migrations, penalties and traffic losses are where a consultant earns the fee." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-cream" id="choose">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">CHOOSE WELL</span>
          <h2>How to Choose <span>SEO Consultant Services</span></h2>
          <p>
            Ask every candidate the same questions and compare written
            answers. Walk away from guarantees, vague deliverables and
            contracts with no exit ramp.
          </p>
        </div></div>
        <ChecklistPanel title="Questions to ask before you hire" items={[
          "Who exactly works on my account each week, and what have they published on my problem?",
          "Who ships code, content and profile changes: you, my team, or nobody named?",
          "What counted deliverables land each month, with owners and dates?",
          "Can I speak to two past clients with a site like mine?",
          "What access do you need first, and do I keep ownership of every account?",
          "How are leads, revenue and AI citations measured, not just rankings?",
          "What is the minimum term, cancellation notice and every setup fee?",
          "What will you tell me to stop doing?",
        ]} />
        <GradientCards cols={3} items={[
          [ShieldCheck, "Professional SEO Consultant Services", "Named senior, written diagnosis, ranked fixes and lead reporting on a short term."],
          [Search, "SEO Consulting Services", "Audit, strategy, migration and recovery guidance matched to your exact problem."],
          [Compass, "AI SEO, AEO and GEO", "Visibility in AI answers built on crawlable pages, clear answers and proof."],
        ]} />
      </section>

      <section className="container section" id="budget">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">FREE WORKING HELPER</span>
          <h2>SEO Consultant <span>Budget Helper</span></h2>
          <p>Match customer profit to each published figure before you talk to a consultant.</p>
        </div></div>
        <BudgetHelper />
      </section>

      <section className="container section" id="related" aria-label="Related guides">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">KEEP READING</span>
          <h2>Related <span>SEO Services Guides</span></h2>
          <p>Start with the hub, then the budget and local guides.</p>
        </div></div>
        <div className="tool-related-grid">
          <Link to="/category/seo-services" className="glass hub-related-card"><Scale size={24} /><h3>SEO Services Hub</h3><p>Service types compared, sourced costs, red flags and questions to ask before you hire.</p><span className="text-link">Read the hub <ArrowRight size={15} /></span></Link>
          <Link to="/affordable-seo-services" className="glass hub-related-card"><Wallet size={24} /><h3>Affordable SEO Services</h3><p>Budget tiers compared by counted scope, published cost and contract terms.</p><span className="text-link">Compare budget tiers <ArrowRight size={15} /></span></Link>
          <Link to="/affordable-seo-services-for-small-business" className="glass hub-related-card"><Users size={24} /><h3>Affordable SEO for Small Business</h3><p>Small business budget reality, local first steps and break-even customers by job value.</p><span className="text-link">Read the small business guide <ArrowRight size={15} /></span></Link>
          <Link to="/white-hat-seo-services" className="glass hub-related-card"><ShieldCheck size={24} /><h3>White Hat SEO Services</h3><p>Clean methods compared by cost, proof and the guarantees to refuse.</p><span className="text-link">Compare clean methods <ArrowRight size={15} /></span></Link>
        </div>
      </section>

      <section className="container section hv-light hv-light-sky" id="faq" aria-label="Frequently asked questions">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">QUESTIONS, ANSWERED</span>
          <h2>SEO Consultant Services <span>FAQ</span></h2>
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
          <span className="eyebrow">BUY JUDGMENT, SHIP THE FIXES</span>
          <h2>SEO Consultant Services<br /><span>Company, Cost and Model Comparison</span></h2>
          <p>Start with a fixed audit, name who ships every fix, and judge renewal on leads and revenue.</p>
          <a href="#budget" className="button primary">Check Budget Math <ArrowRight size={18} /></a>
          <div className="cta-orbit" aria-hidden="true" />
        </div>
        <DisclosureNote />
      </section>
      <section className="container section"><div className="hub-section-head"><div><span className="section-eyebrow">COMPLETE GUIDE</span><h2>Hiring an SEO Services Consultant</h2><p>A consultant fits when your team can ship fixes and needs direction, prioritization and review. Ask for a written audit scope, implementation list, reporting cadence and what results they expect in what timeframe. Google current guidance gives no fixed timeframe, so treat any date promise with care.</p></div></div></section>
      <MascotChat pageTitle="SEO Consultant Services" summary="SEO consultant services compared by company, hourly and retainer cost, what is included and who ships the work, before you sign." faqs={faqs} />
    </main>
  );
}
