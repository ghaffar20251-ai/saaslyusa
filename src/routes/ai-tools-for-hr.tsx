import { createFileRoute, Link } from "@tanstack/react-router";
import { numericFieldProps, parseNumericField } from "@/lib/numeric-field";
import { NumericFieldNote } from "@/components/saasly/numeric-note";
import { useMemo, useState } from "react";
import {
  ArrowRight, BadgeCheck, Bot, ClipboardList, Compass, FileText,
  KeyRound, Scale, Search, ShieldCheck, Users, Wallet,
} from "lucide-react";
import { SampleHero } from "@/components/saasly/hero";
import { ImageBand } from "@/components/saasly/home-visuals";
import {
  BarChart, ChecklistPanel, FlowSteps, GradientCards, SplitPanel, VividCarousel,
} from "@/components/saasly/page-visuals";
import { MascotChat, PageTools } from "@/components/saasly/value-stack";
import { DisclosureNote } from "@/components/saasly/site";
import { breadcrumbSchema, faqSchema, jsonLdScript, pageHead } from "@/lib/catalog";

// Primary keyword: ai tools for hr. SaaSly USA does not sell HR
// software. Independent buying guide. Prices are named source
// figures checked December 2026.
const faqs = [
  { question: "What are the best AI tools for HR?", answer: "For most teams the best start is a general assistant such as ChatGPT, Claude, Gemini or Microsoft Copilot for drafting and analysis, plus Perplexity for cited research. Recruiting platforms like Eightfold, Phenom and Fetcher fit high-volume hiring. Employee service agents like Leena AI fit large companies with heavy ticket volume." },
  { question: "Is ChatGPT good for HR?", answer: "Yes for drafting job descriptions, interview questions, policy outlines and summaries. Keep employee names, pay data and disciplinary notes out of consumer chats, check every fact, and treat screening or leveling output as a draft for a human decision." },
  { question: "Is Claude better than ChatGPT for HR?", answer: "Claude often suits long policy documents and careful rewriting, while ChatGPT suits varied drafting and analysis. Both cost $20 a month for the main paid plan, checked December 2026. Pick by the documents your team handles most." },
  { question: "What are some free AI tools for HR professionals?", answer: "ChatGPT, Claude, Gemini, Microsoft Copilot and Perplexity all have free tiers that cover drafting, summaries and research. Free tiers limit usage and may lack enterprise retention controls, so keep personal employee data out." },
  { question: "What AI is used in HR?", answer: "Three kinds: general assistants for writing and analysis, recruiting platforms for sourcing, matching and scheduling, and HR service agents that answer employee questions inside chat tools. Each kind carries different cost and risk." },
  { question: "Which software is best for HR?", answer: "There is no single best. Small teams usually need an assistant subscription, growing teams add sourcing or applicant tracking help, and enterprises buy talent intelligence or service desk platforms. Match the tool to your bottleneck and headcount." },
  { question: "How much do AI tools for HR cost?", answer: "General assistants run about $20 per user a month, team plans $25 a seat. Sourcing tools start near $115 a month. Enterprise platforms quote per employee, with estimates of $7 to $10 per employee a month for Eightfold and about $150 per employee a year reported for Leena AI." },
  { question: "Are AI tools for HR free?", answer: "The assistant layer can start free, and paid plans near $20 a month cover most small teams. Recruiting and service desk platforms are rarely free and usually quote by headcount, so budget before a demo." },
  { question: "Can my boss tell if I use ChatGPT?", answer: "Detectors are unreliable, but generic wording, invented facts and identical phrasing give it away. Use AI for drafts, add your company specifics, check facts, and follow your employer policy on AI use and employee data." },
  { question: "Are HR jobs in danger from AI?", answer: "Routine drafting, scheduling and ticket answers automate first. Judgment work, employee relations, investigations and hiring decisions still need people, and employers stay legally responsible for AI screening outcomes." },
  { question: "What are the best AI solutions for HR recruitment?", answer: "Fetcher and SeekOut cover sourcing from about $115 to $149 a month in published reads. Eightfold and Phenom cover enterprise matching and candidate experience by quote. Any screening tool needs bias testing before use." },
  { question: "What AI tools for HR features matter most?", answer: "Data retention controls, integrations with your HR system, audit trails, bias testing evidence, human approval steps and clear per-employee pricing. Features that touch hiring decisions need the strongest proof." },
  { question: "Are AI tools for HR worth it for small businesses?", answer: "Yes at assistant level: five seats at $20 is $100 a month and saves drafting hours weekly. Enterprise per-employee platforms rarely pay back under a few hundred employees." },
  { question: "Can AI screen resumes safely?", answer: "Only with validation. Under Title VII, a neutral tool that disproportionately excludes a protected group must be job-related and consistent with business necessity, and the employer can be liable even when a vendor built the tool." },
  { question: "How do I choose AI tools for HR professionals?", answer: "Name the bottleneck first, hiring, policy questions, onboarding or reviews. Trial an assistant for drafting, measure hours saved, then buy specialist platforms only when volume proves the per-employee math." },
];

export const Route = createFileRoute("/ai-tools-for-hr")({
  head: () => ({
    ...pageHead(
      "AI Tools for HR: Best Picks and Costs 2027",
      "AI tools for HR compared by job: assistants, recruiting platforms and service agents, with published prices, privacy and bias checks.",
      "/ai-tools-for-hr",
    ),
    scripts: [
      jsonLdScript(breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "AI Tools and Services", path: "/category/seo-services" },
        { name: "AI Tools for HR", path: "/ai-tools-for-hr" },
      ])),
      jsonLdScript(faqSchema(faqs)),
      jsonLdScript({
        "@context": "https://schema.org", "@type": "ItemList",
        name: "AI tools for HR by job and published price",
        itemListElement: [
          "ChatGPT Plus and Claude Pro $20 a month for drafting and analysis",
          "Perplexity Pro $20 a month for cited research",
          "Fetcher sourcing from $115 a month, SeekOut from $149 a month",
          "Eightfold AI quote only, estimates $7 to $10 per employee a month",
          "Phenom quote only, directories from about $10,000 a month",
          "Leena AI quote only, reports about $150 per employee a year",
        ].map((name, i) => ({ "@type": "ListItem", position: i + 1, name })),
      }),
    ],
  }),
  component: AiToolsHr,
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
  const [employeesText, setEmployeesText] = useState("200"); const employees = parseNumericField(employeesText, 1, 1000000, { integer: true });
  const [perEmployeeText, setPerEmployeeText] = useState("8"); const perEmployee = parseNumericField(perEmployeeText, 0, 10000);
  const [hoursSavedText, setHoursSavedText] = useState("40"); const hoursSaved = parseNumericField(hoursSavedText, 0, 100000);
  const [hourlyText, setHourlyText] = useState("50"); const hourly = parseNumericField(hourlyText, 1, 10000);
  const rows = useMemo(() => {
    const monthlyCost = employees * perEmployee;
    const monthlyValue = hoursSaved * hourly;
    return {
      monthlyCost,
      yearlyCost: monthlyCost * 12,
      monthlyValue,
      netYear: (monthlyValue - monthlyCost) * 12,
    };
  }, [employees, perEmployee, hoursSaved, hourly]);
  const money = (n: number) => `${n < 0 ? "-" : ""}$${Math.abs(n).toLocaleString("en-US", { maximumFractionDigits: 0 })}`;
  return (
    <div className="glass copy-widget">
      <h3 className="copy-widget-title">HR AI Cost Helper</h3>
      <p>Enter headcount, price per employee a month, HR hours saved a month and the loaded cost of an HR hour. The helper counts cost against time value. It does not predict hiring quality or legal risk.</p>
      <label>Employees covered
        <input {...numericFieldProps(employeesText, setEmployeesText, { integer: true })} /><NumericFieldNote text={employeesText} min={1} max={1000000} integer />
      </label>
      <label>Price per employee a month ($)
        <input {...numericFieldProps(perEmployeeText, setPerEmployeeText)} /><NumericFieldNote text={perEmployeeText} min={0} max={10000} />
      </label>
      <label>HR hours saved a month
        <input {...numericFieldProps(hoursSavedText, setHoursSavedText)} /><NumericFieldNote text={hoursSavedText} min={0} max={100000} />
      </label>
      <label>Loaded cost per HR hour ($)
        <input {...numericFieldProps(hourlyText, setHourlyText)} /><NumericFieldNote text={hourlyText} min={1} max={10000} />
      </label>
      <div className="hub-table-wrap">
        <table className="hub-table">
          <caption className="hub-table-caption">Your cost estimate</caption>
          <thead><tr><th>Line</th><th>Estimate</th></tr></thead>
          <tbody>
            <tr><td>Monthly license cost</td><td>{money(rows.monthlyCost)}</td></tr>
            <tr><td>Yearly license cost</td><td>{money(rows.yearlyCost)}</td></tr>
            <tr><td>Monthly value of hours saved</td><td>{money(rows.monthlyValue)}</td></tr>
            <tr><td>Net over a year</td><td>{money(rows.netYear)}</td></tr>
          </tbody>
        </table>
      </div>
      <p className="tool-note">Worked check: 200 employees at $8 is $1,600 a month and $19,200 a year. Saving 40 hours at $50 is $2,000 a month, so the net is about $4,800 a year before setup and training.</p>
    </div>
  );
}

function AiToolsHr() {
  return (
    <main className="page-vivid">
      <SampleHero
        breadcrumb={<nav className="hub-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><ArrowRight size={12} aria-hidden="true" /><span aria-current="page">AI Tools for HR</span></nav>}
        eyebrow="Tool Guide · 2027"
        title="AI Tools for HR"
        subcopy="Assistants, recruiting platforms and employee service agents compared by job, published price and the privacy and bias checks to run first."
        primary={{ label: "Compare Tools", href: "#best" }}
        secondary={{ label: "Check Cost", href: "#budget" }}
        trust={["Independent guide", "SaaSly USA does not sell HR software", "No affiliate links on this page"]}
        caption="Start with the job, not the platform."
        chip={{ label: "Prices checked", detail: "Named sources, Dec 2026" }}
      />
      <PageTools title="AI Tools for HR" summary="AI tools for HR compared by job: assistants, recruiting platforms and service agents, with published prices, privacy and bias checks." pdfHref="/pdf/ai-tools-for-hr-guide.pdf" pdfLabel="Free PDF: AI Tools for HR Guide" />

      <section className="container section" aria-label="The short answer">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE SHORT ANSWER</span>
          <h2>What Are <span>AI Tools for HR?</span></h2>
          <p className="hub-direct-answer">
            AI tools for HR fall into three buckets: general
            assistants for drafting and analysis, recruiting
            platforms for sourcing and matching, and employee
            service agents for policy questions and tickets.
            Assistants cost about $20 a user a month. Enterprise
            platforms quote per employee and need volume to pay.
           Sourcing tools start near $115 a month, so headcount and hiring volume decide whether platforms pay.</p>
        </div></div>
        <ImageBand
          src="/pages/ai-tools-for-hr.webp"
          alt="HR team workflow with assistant, recruiting and service desk panels"
          title="Three buckets, three budgets, three risk levels"
          text="Drafting help is cheap and low risk. Screening and employee data tools carry legal weight. Buy in that order."
          chips={["Assistants from $20/user/mo", "Sourcing from $115/mo", "Enterprise: quote per employee"]}
        />
        <nav className="hub-toc" aria-label="On this page">
          <a href="#best">Best Tools</a><a href="#cost">Cost</a>
          <a href="#features">Features</a><a href="#risk">Privacy and Bias</a>
          <a href="#choose">How to Choose</a><a href="#budget">Cost Helper</a>
          <a href="#related">Related Guides</a><a href="#faq">FAQ</a>
        </nav>
        <div className="hub-problem-strip glass">
          <div><Bot size={22} /><strong>Tool overload</strong><span>68-tool lists, no starting point.</span></div>
          <div><KeyRound size={22} /><strong>Employee data in chats</strong><span>Pay and discipline notes leak.</span></div>
          <div><Scale size={22} /><strong>Biased screening</strong><span>Employer carries the liability.</span></div>
          <div><Wallet size={22} /><strong>Per-employee pricing</strong><span>Headcount math surprises.</span></div>
        </div>
      </section>

      <section className="container section hv-light hv-light-cream" id="best">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">COMPARE BY JOB</span>
          <h2>Best <span>AI Tools for HR</span> by Job</h2>
          <p>
            Best ai tools for hr professionals depends on the
            bottleneck. Drafting and research suit general
            assistants. Ai tools for hr recruitment suit sourcing
            and matching platforms. Policy questions at scale suit
            service agents. SaaSly USA has not bought these tools
            and earns nothing from naming them.
          </p>
        </div></div>
        <VividCarousel
          title="AI tools for HR on this page"
          caption="Prices checked December 2026 from named vendor and guide sources. Enterprise tools quote per deal, confirm in writing."
          items={[
            { name: "ChatGPT", tag: "Plus $20/mo, Business $25/seat", text: "Job descriptions, interview questions, summaries and analysis drafts." },
            { name: "Claude", tag: "Pro $20/mo, Team $25/seat", text: "Long policy documents, careful rewriting and document synthesis." },
            { name: "Perplexity", tag: "Pro $20/mo", text: "Cited research on pay, rules and market trends. Check sources." },
            { name: "Microsoft Copilot", tag: "Business $21/user/mo annual", text: "Drafting inside Word, Excel, Outlook and Teams you already license." },
            { name: "Fetcher", tag: "From $115/mo", text: "Automated sourcing with curated candidate batches and outreach." },
            { name: "Eightfold AI", tag: "Quote, est. $7-$10/employee/mo", text: "Skills matching for hiring, mobility and workforce planning." },
            { name: "Phenom", tag: "Quote, dirs from ~$10,000/mo", text: "Candidate experience, career sites and screening agents." },
            { name: "Leena AI", tag: "Quote, reports ~$150/employee/yr", text: "Employee service desk for HR, IT and finance questions." },
          ]}
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">Tools by job, published price and fit</caption>
            <thead><tr><th>Tool</th><th>Job</th><th>Published price</th><th>Fit</th><th>Source and date</th></tr></thead>
            <tbody>
              <tr><td>ChatGPT</td><td>Drafting and analysis</td><td>Plus $20/mo, Business $25/seat</td><td>Any team</td><td>Pricing trackers and vendor pages checked Dec 2026; confirm current seat price</td></tr>
              <tr><td>Claude</td><td>Long documents</td><td>Pro $20/mo, Team $25/seat</td><td>Policy-heavy teams</td><td>Pricing trackers and vendor pages checked Dec 2026; confirm current seat price</td></tr>
              <tr><td>Perplexity</td><td>Cited research</td><td>Pro $20/mo</td><td>Pay and rules research</td><td>Guide reads, Dec 2026</td></tr>
              <tr><td>Microsoft Copilot</td><td>Office drafting</td><td>Business $21/user/mo annual</td><td>Microsoft 365 shops</td><td>Pricing trackers and vendor pages checked Dec 2026; confirm current seat price</td></tr>
              <tr><td>Fetcher</td><td>Sourcing</td><td>From $115/mo</td><td>Lean recruiting teams</td><td>Guide checked Dec 2026</td></tr>
              <tr><td>Eightfold AI</td><td>Talent intelligence</td><td>Quote, est. $7-$10/employee/mo</td><td>Enterprise</td><td>Guide estimates, Dec 2026</td></tr>
              <tr><td>Phenom</td><td>Candidate experience</td><td>Quote, dirs from ~$10,000/mo</td><td>Enterprise</td><td>Directory reads, Dec 2026</td></tr>
              <tr><td>Leena AI</td><td>Employee service desk</td><td>Quote, reports ~$150/employee/yr</td><td>1,000+ employees</td><td>Marketplace reads, Dec 2026</td></tr>
            </tbody>
          </table>
        </div>
        <InlineQuestions items={[
          { question: "Is ChatGPT good for HR?", answer: "Yes for drafting and summaries. Keep employee personal data out of consumer chats and check facts." },
          { question: "Is Claude better than ChatGPT for HR?", answer: "Claude for long policies, ChatGPT for varied drafting. Both main plans are $20 a month." },
          { question: "What are some free AI tools for HR professionals?", answer: "Free tiers of ChatGPT, Claude, Gemini, Copilot and Perplexity cover drafting and research." },
        ]} />
      </section>

      <section className="container section" id="cost">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">SOURCED COSTS</span>
          <h2>How Much Do <span>AI Tools for HR</span> Cost?</h2>
          <p>
            Assistant seats price per user. Platforms price per
            employee covered, so total headcount drives the bill
            even when only HR logs in. Published sources differ on
            enterprise figures because vendors quote per deal, so
            treat estimates as budget bands, not prices.
          </p>
        </div></div>
        <BarChart
          title="Published entry prices checked December 2026"
          note="Dollars per month, named sources"
          rows={[
            { label: "ChatGPT Plus or Claude Pro seat", value: 20, display: "$20" },
            { label: "Microsoft Copilot Business user", value: 21, display: "$21" },
            { label: "ChatGPT Business or Claude Team seat", value: 25, display: "$25" },
            { label: "Fetcher sourcing plan", value: 115, display: "$115" },
            { label: "SeekOut sourcing plan", value: 149, display: "$149" },
            { label: "Paradox reported entry", value: 1000, display: "~$1,000" },
            { label: "Phenom directory entry", value: 10000, display: "~$10,000" },
          ]}
          caption="Entry figures only. Per-employee platforms multiply by headcount, plus setup and implementation."
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">What published sources say, with disagreement shown</caption>
            <thead><tr><th>Source</th><th>Figure</th><th>What it means</th></tr></thead>
            <tbody>
              <tr><td>Pricing trackers and vendor pages checked Dec 2026; confirm current seat price</td><td>Assistants $20/mo, team seats $25</td><td>Small teams start near $100/mo</td></tr>
              <tr><td>Recruitment guide, Dec 2026</td><td>Fetcher $115/mo, SeekOut $149/mo</td><td>Sourcing without enterprise contract</td></tr>
              <tr><td>HR tools guides, Dec 2026</td><td>Eightfold est. $7-$10/employee/mo</td><td>1,000 staff implies $84,000-$120,000/yr</td></tr>
              <tr><td>Buyer data reads, Dec 2026</td><td>Phenom median about $98,313/yr</td><td>Directory entry near $10,000/mo differs</td></tr>
              <tr><td>Marketplace reads, Dec 2026</td><td>Leena about $150/employee/yr</td><td>1,000-seat floor near $150,000/yr</td></tr>
              <tr><td>Marketplace listing, Dec 2026</td><td>Leena enterprise $300,000/yr + $50,000 setup</td><td>List price, negotiated deals differ</td></tr>
            </tbody>
          </table>
        </div>
        <p className="copy-body">
          Ai tools for hr for small businesses usually means five
          assistant seats, not a platform: 5 seats at $20 is $100
          a month. A 200-person company on an $8 per-employee
          platform pays $1,600 a month before setup. Free ai
          tools for hr cover drafting and research, but free tiers
          lack the retention controls employee data needs.
        </p>
        <InlineQuestions items={[
          { question: "Are AI tools for HR free?", answer: "Assistants can start free. Recruiting and service platforms quote by headcount." },
          { question: "Are AI tools for HR worth it for small businesses?", answer: "Yes at seat level. Per-employee platforms need a few hundred staff to pay back." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="features">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE PLAYBOOK</span>
          <h2>Which <span>AI Tools for HR Features</span> Matter?</h2>
          <p>
            Features split by risk. Drafting features save hours.
            Decision features, screening, ranking and leveling,
            need validation, audit trails and a human who can
            overrule the output.
          </p>
        </div></div>
        <GradientCards cols={4} items={[
          [FileText, "Drafting and Summaries", "Job posts, policies, interview guides and meeting notes in minutes."],
          [Search, "Cited Research", "Pay bands and rule changes with sources a human can open."],
          [Users, "Sourcing and Matching", "Candidate batches, skills matching and scheduling automation."],
          [Bot, "Employee Answers", "Policy and leave questions answered inside chat, with handoff."],
        ]} />
        <SplitPanel
          goodTitle="A rollout that earns trust"
          good={["Assistant seats first, hours saved measured", "Employee data rules written before launch", "Screening tools bias-tested on your applicants", "Human approval on hiring and pay decisions", "Per-employee math checked against ticket volume"]}
          badTitle="A rollout that creates risk"
          bad={["Pay files pasted into consumer chats", "Vendor bias claims accepted without data", "AI ranks candidates with no audit trail", "Platform bought for headcount you do not have", "No owner for wrong answers to employees"]}
        />
      </section>

      <section className="container section" id="risk">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">PRIVACY AND BIAS</span>
          <h2>Privacy, Bias and <span>Legal Checks</span></h2>
          <p>
            Under Title VII, a neutral selection tool that
            disproportionately excludes a protected group must be
            job-related and consistent with business necessity.
            The employer can be liable even when a vendor built
            the tool, so vendor assurances alone do not protect
            you. This is general information, not legal advice.
          </p>
        </div></div>
        <div className="hub-two-cards copy-gap">
          <article className="glass hub-check-card">
            <h3>Keep Employee Data Out of Consumer Chats</h3>
            <p>Names, pay, health and disciplinary details belong in systems with enterprise retention controls. Draft with placeholders, then add specifics in your own documents.</p>
          </article>
          <article className="glass hub-check-card">
            <h3>Test Screening Like a Selection Test</h3>
            <p>Ask vendors for adverse impact studies, run selection rates on your own applicants, and document job-relatedness. The four-fifths rule is the classic warning line.</p>
          </article>
        </div>
        <FlowSteps
          title="A safe HR AI rollout"
          note="Low risk first, decisions last"
          steps={[
            [FileText, "Drafting seats", "Measure hours saved"],
            [ClipboardList, "Data rules", "What never enters a chat"],
            [Search, "Research habit", "Cited sources, human check"],
            [Scale, "Bias testing", "Your applicants, your rates"],
            [BadgeCheck, "Scale or stop", "Volume proves the platform"],
          ]}
          caption="Each step earns the next. Screening comes after proof, not before."
        />
        <InlineQuestions items={[
          { question: "Can AI screen resumes safely?", answer: "Only with validation and adverse impact testing. The employer carries Title VII liability." },
          { question: "Can my boss tell if I use ChatGPT?", answer: "Detectors are unreliable. Generic wording and invented facts are the real giveaway." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-cream" id="choose">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">CHOOSE WELL</span>
          <h2>How to Choose <span>AI Tools for HR</span></h2>
          <p>
            Name the bottleneck, trial the cheapest bucket that
            fixes it, and measure. Best ai tools for hr lists are
            marketing. Hours saved, ticket volume and bias
            evidence decide.
          </p>
        </div></div>
        <ChecklistPanel title="Questions to ask before you sign" items={[
          "Which bottleneck does this fix: hiring, questions, onboarding or reviews?",
          "Is pricing per user, per employee covered, or per hire?",
          "What employee data enters the tool, and how long is it retained?",
          "What adverse impact evidence exists for screening features?",
          "Where does a human approve hiring, pay and discipline outputs?",
          "Which HR systems does it integrate with, at what setup cost?",
          "What happens to data and prompts if we cancel?",
          "What hours or tickets must it save to cover the yearly bill?",
        ]} />
        <GradientCards cols={3} items={[
          [Wallet, "Assistant Route", "Seats near $20 for drafting, research and summaries."],
          [Compass, "Specialist Route", "Sourcing or scheduling tools when hiring volume bites."],
          [ShieldCheck, "Platform Route", "Talent intelligence or service desk at enterprise scale."],
        ]} />
      </section>

      <section className="container section" id="budget">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">FREE WORKING HELPER</span>
          <h2>HR AI <span>Cost Helper</span></h2>
          <p>Match headcount pricing to hours saved before a demo.</p>
        </div></div>
        <CostHelper />
      </section>

      <section className="container section" id="related" aria-label="Related guides">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">KEEP READING</span>
          <h2>Related <span>AI Buying Guides</span></h2>
          <p>Compare automation, chatbot and integration routes next.</p>
        </div></div>
        <div className="tool-related-grid">
          <Link to="/ai-automation-services" className="glass hub-related-card"><Bot size={24} /><h3>AI Automation Services</h3><p>Workflow automation scope, cost and vetting checks.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
          <Link to="/ai-chatbot-development-services" className="glass hub-related-card"><ClipboardList size={24} /><h3>AI Chatbot Development Services</h3><p>Platform, retrieval and custom routes compared.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
          <Link to="/ai-integration-services" className="glass hub-related-card"><Compass size={24} /><h3>AI Integration Services</h3><p>Connecting models into existing systems safely.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
          <Link to="/what-are-free-ai-tools-for-students" className="glass hub-related-card"><Wallet size={24} /><h3>Free AI Tools for Students</h3><p>Free tiers, limits and traps by job.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
        </div>
      </section>

      <section className="container section hv-light hv-light-sky" id="faq" aria-label="Frequently asked questions">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">QUESTIONS, ANSWERED</span>
          <h2>AI Tools for HR <span>FAQ</span></h2>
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
          <span className="eyebrow">JOB FIRST, PLATFORM SECOND</span>
          <h2>AI Tools for HR<br /><span>Prices, Jobs and Risk Checks Compared</span></h2>
          <p>Start with seats, prove hours, then scale.</p>
          <a href="#budget" className="button primary">Check Cost <ArrowRight size={18} /></a>
          <div className="cta-orbit" aria-hidden="true" />
        </div>
        <DisclosureNote />
      </section>
      <MascotChat pageTitle="AI Tools for HR" summary="AI tools for HR compared by job: assistants, recruiting platforms and service agents, with published prices, privacy and bias checks." faqs={faqs} />
    </main>
  );
}
