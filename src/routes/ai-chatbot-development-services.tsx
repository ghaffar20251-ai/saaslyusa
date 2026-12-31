import { createFileRoute, Link } from "@tanstack/react-router";
import { numericFieldProps, parseNumericField } from "@/lib/numeric-field";
import { NumericFieldNote } from "@/components/saasly/numeric-note";
import { useMemo, useState } from "react";
import {
  ArrowRight, BadgeCheck, Bot, ClipboardList, Compass, FileText,
  MessagesSquare, Scale, Search, ShieldCheck, TriangleAlert, Wallet,
} from "lucide-react";
import { SampleHero } from "@/components/saasly/hero";
import { ImageBand } from "@/components/saasly/home-visuals";
import {
  BarChart, ChecklistPanel, FlowSteps, GradientCards, SplitPanel, VividCarousel,
} from "@/components/saasly/page-visuals";
import { MascotChat, PageTools } from "@/components/saasly/value-stack";
import { DisclosureNote } from "@/components/saasly/site";
import { breadcrumbSchema, faqSchema, jsonLdScript, pageHead } from "@/lib/catalog";

// Primary keyword: ai chatbot development services. SaaSly USA does not
// build chatbots. Independent buying guide. Rates are named vendor,
// directory and compilation figures checked December 2026.
const faqs = [
  { question: "What do AI chatbot development services include?", answer: "Discovery, conversation design, knowledge base preparation, model and retrieval setup, channel and system integration, guardrails, human handoff, evaluation testing, launch and ongoing tuning. Good scope names data sources, actions the bot may take, fallback behavior and who owns code, prompts and logs." },
  { question: "How much do AI chatbot development services cost?", answer: "Published estimates disagree by route. A scripted bot is commonly put at $5,000 to $15,000, an AI chatbot answering from your own content at $15,000 to $120,000 depending on source, and an enterprise agent that takes actions at $80,000 to $250,000, plus 15 to 20 percent of build cost a year for upkeep." },
  { question: "How long do AI chatbot development services take?", answer: "A focused pilot can take one to a few weeks. A production bot with retrieval, integrations, evaluation and handoff commonly takes 4 to 12 weeks in published timelines, and regulated or multi system work takes longer. Content readiness decides more than coding speed." },
  { question: "Are AI chatbot development services worth it?", answer: "Yes when repeat questions are frequent, answers live in documents you control, and a human handoff protects exceptions. It is not worth it when volume is low, content is stale, or a $33 a month platform bot already answers the same questions well." },
  { question: "What is the best AI chatbot development company?", answer: "Best depends on route. BotsCrew is chatbot focused at a $50 to $99 guide rate, Itransition suits regulated and enterprise work at $25 to $49 with a $25,000 minimum, Cleveroad fits tighter budgets, and Toptal suits high stakes hiring at $100 to $149. SaaSly USA has not bought these services." },
  { question: "How do I choose AI chatbot development services?", answer: "Ask for named chatbot launches, retrieval and citation method, evaluation test set, hallucination and fallback handling, data retention terms, integration proof, rate card and minimum, ownership of code prompts and logs, and monthly token, hosting and tuning cost in writing." },
  { question: "What are custom AI chatbot development services?", answer: "A chatbot built around your content, channels and systems instead of a rented platform widget. Custom buys grounding, actions, data control and ownership, and it also buys hosting, model fees, evaluation and maintenance duty every month after launch." },
  { question: "What are AI chatbot app development services?", answer: "Chatbot development inside a mobile or web app, with app authentication, push and in app actions beside the conversation. The same grounding, guardrail and handoff rules apply, plus app store, accessibility and release testing." },
  { question: "Will an AI chatbot hallucinate wrong answers?", answer: "It can. Grounding in approved sources, live system calls for prices and order status, citations, an allowed I do not know answer and human handoff make wrong answers rarer, never impossible. Test real questions before launch and review conversations after it." },
  { question: "Does my data train the AI model?", answer: "With the OpenAI API, data is not used to train models unless you explicitly opt in, and abuse monitoring logs are kept up to 30 days by default. Zero data retention needs prior approval. Every provider differs, so get retention terms in writing." },
  { question: "Platform chatbot or custom build, which is better?", answer: "Start on a platform for standard website FAQs and lead capture, where entry plans run about $20 to $400 a month. Build custom when you need private data grounding, system actions, strict retention, voice, or volume that makes per conversation fees dwarf build cost." },
  { question: "What is retrieval augmented generation in a chatbot?", answer: "Retrieval augmented generation searches your approved documents first, then the model answers from the passages found, ideally with citations. It grounds answers in your content, but stale documents and weak search still produce wrong answers." },
  { question: "Can an AI chatbot replace customer support staff?", answer: "It can absorb repeat questions and after hours demand, but exceptions, disputes, refunds and distressed customers need people. Plan handoff with full transcript context, and judge success on correct resolution, not deflection alone." },
  { question: "What should an AI chatbot quote include?", answer: "Counted scope, channels, integrations, knowledge preparation, evaluation set, guardrails, handoff, rate card and minimum, hosting, model and channel fees, tuning hours, ownership and exit terms. Missing upkeep lines are where budgets break." },
  { question: "What is an AI voice agent development service?", answer: "A spoken version of the chatbot for phone calls, using speech recognition, a language model and text to speech. Latency, interruption handling, call recording consent and human transfer decide quality beside the same grounding rules." },
];

export const Route = createFileRoute("/ai-chatbot-development-services")({
  head: () => ({
    ...pageHead(
      "AI Chatbot Development Services 2027",
      "AI chatbot development services compared by company, build cost, platform vs custom route, data rules, hallucination checks and hiring questions.",
      "/ai-chatbot-development-services",
    ),
    scripts: [
      jsonLdScript(breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "AI Tools and Services", path: "/category/seo-services" },
        { name: "AI Chatbot Development Services", path: "/ai-chatbot-development-services" },
      ])),
      jsonLdScript(faqSchema(faqs)),
      jsonLdScript({
        "@context": "https://schema.org", "@type": "ItemList",
        name: "AI chatbot development companies by published guide rate",
        itemListElement: [
          "Itransition guide rate $25 to $49 an hour, $25,000 minimum",
          "Cleveroad guide rate $25 to $49 an hour, $10,000 minimum",
          "BotsCrew guide rate $50 to $99 an hour, $10,000 minimum",
          "ScienceSoft guide rate $50 to $99 an hour, $5,000 minimum",
          "Toptal guide rate $100 to $149 an hour",
        ].map((name, i) => ({ "@type": "ListItem", position: i + 1, name })),
      }),
    ],
  }),
  component: AiChatbot,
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

const bands = [
  { name: "Lower guide band (company minimums $10,000 to $25,000 listed separately)", low: 25, high: 49, minimum: 0 },
  { name: "Mid guide band (company minimums $5,000 to $10,000 listed separately)", low: 50, high: 99, minimum: 0 },
  { name: "Premium hiring band", low: 100, high: 149, minimum: 0 },
];

function CostHelper() {
  const [hoursText, setHoursText] = useState("300"); const hours = parseNumericField(hoursText, 10, 100000);
  const [buildText, setBuildText] = useState("50000"); const build = parseNumericField(buildText, 1000, 1000000);
  const rows = useMemo(() => bands.map((b) => ({
    ...b,
    lowTotal: Math.max(b.minimum, b.low * hours),
    highTotal: Math.max(b.minimum, b.high * hours),
  })), [hours]);
  return (
    <div className="glass copy-widget">
      <h3 className="copy-widget-title">Chatbot Build and Upkeep Helper</h3>
      <p>Enter estimated build hours and a build price. Bands are directory guide rates checked December 2026, not quotes, and company minimums are shown per company in the table below, not applied to a whole band. Model, hosting and channel fees sit on top.</p>
      <label>Estimated build hours
        <input {...numericFieldProps(hoursText, setHoursText)} /><NumericFieldNote text={hoursText} min={10} max={100000} />
      </label>
      <label>Build price for upkeep math ($)
        <input {...numericFieldProps(buildText, setBuildText)} /><NumericFieldNote text={buildText} min={1000} max={1000000} />
      </label>
      <div className="hub-table-wrap">
        <table className="hub-table">
          <caption className="hub-table-caption">Guide rate bands against your hours</caption>
          <thead><tr><th>Band</th><th>Hourly guide</th><th>Your hours cost</th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.name}><td>{r.name}</td><td>${r.low} to ${r.high}</td>
              <td>${r.lowTotal.toLocaleString("en-US")} to ${r.highTotal.toLocaleString("en-US")}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="tool-note">Worked check: 300 hours costs $15,000 to $29,700 in the mid band, and the lower band hourly math is $7,500 to $14,700 before any company minimum, such as Cleveroad at $10,000 or Itransition at $25,000. Upkeep at 15 to 20 percent of a ${build.toLocaleString("en-US")} build is ${Math.round(build * 0.15).toLocaleString("en-US")} to ${Math.round(build * 0.2).toLocaleString("en-US")} a year, before model and hosting fees.</p>
    </div>
  );
}

function AiChatbot() {
  return (
    <main className="page-vivid">
      <SampleHero
        breadcrumb={<nav className="hub-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><ArrowRight size={12} aria-hidden="true" /><span aria-current="page">AI Chatbot Development Services</span></nav>}
        eyebrow="Service Guide · 2027"
        title="AI Chatbot Development Services"
        subcopy="Companies, build cost and the platform vs custom decision compared, with grounding, handoff and data rules checked before your bot speaks for you."
        primary={{ label: "Compare Companies", href: "#company" }}
        secondary={{ label: "Check Build Math", href: "#budget" }}
        trust={["Independent guide", "SaaSly USA does not build chatbots", "No affiliate links on this page"]}
        caption="Grounded answers, human handoff, owned logs."
        chip={{ label: "Rates checked", detail: "Named sources, Dec 2026" }}
      />
      <PageTools title="AI Chatbot Development Services" summary="AI chatbot development services compared by company, build cost, platform vs custom route, data rules, hallucination checks and hiring questions." pdfHref="/pdf/ai-chatbot-development-services-guide.pdf" pdfLabel="Free PDF: AI Chatbot Development Guide" />

      <section className="container section" aria-label="The short answer">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE SHORT ANSWER</span>
          <h2>What Are <span>AI Chatbot Development Services?</span></h2>
          <p className="hub-direct-answer">
            AI chatbot development services design, build, integrate and
            maintain conversational assistants for websites, apps,
            messaging and voice. The work covers knowledge grounding,
            model setup, system actions, guardrails, human handoff and
            evaluation, so the bot answers from your approved content
            instead of guessing in your name.
           Published builds run $5,000 to $15,000 scripted and $15,000 to $120,000 for AI answering from your content.</p>
        </div></div>
        <ImageBand
          src="/pages/ai-chatbot-development-services.webp"
          alt="Glowing chat assistant answering from document panels with a human handoff path"
          title="Grounded first, fluent second"
          text="Approved sources, live system facts and a person to hand off to decide whether the bot helps or invents."
          chips={["Answers from your content", "Human handoff built in", "Data retention in writing"]}
        />
        <nav className="hub-toc" aria-label="On this page">
          <a href="#company">Companies</a><a href="#cost">Cost</a>
          <a href="#included">What Is Included</a><a href="#route">Platform or Custom</a>
          <a href="#choose">How to Choose</a><a href="#budget">Cost Helper</a>
          <a href="#related">Related Guides</a><a href="#faq">FAQ</a>
        </nav>
        <div className="hub-problem-strip glass">
          <div><TriangleAlert size={22} /><strong>Invented refund rule</strong><span>A tribunal held an airline to its bot answer.</span></div>
          <div><MessagesSquare size={22} /><strong>No route to a person</strong><span>Exceptions trap customers in loops.</span></div>
          <div><FileText size={22} /><strong>Stale documents</strong><span>Old policy pages teach wrong answers.</span></div>
          <div><Wallet size={22} /><strong>Upkeep unpriced</strong><span>Token, hosting and tuning bills arrive monthly.</span></div>
        </div>
      </section>

      <section className="container section hv-light hv-light-cream" id="company">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">COMPARE BEFORE YOU HIRE</span>
          <h2>AI Chatbot Development <span>Companies</span> Compared</h2>
          <p>
            None of the nine agencies in one December 2026 comparison
            publishes a price list. Compare guide hourly band, minimum
            project, grounding method and evaluation proof, then demand
            a written rate card. SaaSly USA has not bought these services.
          </p>
        </div></div>
        <VividCarousel
          title="Chatbot development options on this page"
          caption="Guide rates checked December 2026 from named directory and vendor sources. Confirm team, rate card, minimum, data terms and upkeep before you pay."
          items={[
            { name: "BotsCrew", tag: "$50 to $99 an hour", text: "Chatbots as core trade since 2016, $10,000 minimum listed. Ask for evaluation results, not demos." },
            { name: "Itransition", tag: "$25 to $49, $25,000 minimum", text: "Regulated and enterprise bots, retrieval, voice and multimodal on Azure OpenAI and Bedrock stacks." },
            { name: "Cleveroad", tag: "$25 to $49 an hour", text: "Tighter budget custom builds, $10,000 minimum listed. Confirm senior AI team assigned to your bot." },
            { name: "ScienceSoft", tag: "$50 to $99, $5,000 minimum", text: "Regulated assistants and enterprise integration. Its simple FAQ bot sample runs $20,000 to $70,000." },
            { name: "Toptal", tag: "$100 to $149 an hour", text: "Vetted senior hiring for high stakes bots. You own architecture, evaluation and product decisions." },
            { name: "EffectiveSoft and Appinventiv", tag: "Quote on request", text: "Custom AI assistants and enterprise workflows. No public rate to test until scoping." },
            { name: "Platform Bot", tag: "About $20 to $400 a month", text: "Right start for website FAQs and lead capture. Tidio Starter reads $33 a month billed annually." },
            { name: "Freelance Builder", tag: "From $80 listings", text: "Marketplace gigs suit a narrow pilot. Ownership, security and upkeep need explicit written terms." },
          ]}
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">Companies by guide rate, minimum and watch outs</caption>
            <thead><tr><th>Company</th><th>Guide rate</th><th>Strength</th><th>Watch out</th><th>Source and date</th></tr></thead>
            <tbody>
              <tr><td>BotsCrew</td><td>$50 to $99 an hour, $10,000 minimum</td><td>Chatbot specialist</td><td>Specialist rate needs counted scope</td><td>DevOpsFirm Clutch check, Dec 25, 2026</td></tr>
              <tr><td>Itransition</td><td>$25 to $49, $25,000 minimum</td><td>Regulated, retrieval, voice, omnichannel</td><td>Minimum overrides cheap hourly math</td><td>Tidio comparison, Nov 2026</td></tr>
              <tr><td>Cleveroad</td><td>$25 to $49, $10,000 minimum</td><td>Budget custom builds</td><td>Prove evaluation and handoff depth</td><td>DevOpsFirm Clutch check, Dec 25, 2026</td></tr>
              <tr><td>ScienceSoft</td><td>$50 to $99, $5,000 minimum</td><td>Enterprise and regulated assistants</td><td>FAQ bot sample $20,000 to $70,000</td><td>DevOpsFirm, Dec 25, 2026</td></tr>
              <tr><td>Toptal</td><td>$100 to $149 an hour</td><td>Senior vetted engineers</td><td>You manage product and quality</td><td>DevOpsFirm platform check, Dec 24, 2026</td></tr>
              <tr><td>EffectiveSoft, Appinventiv, IT Rex</td><td>Not printed</td><td>Custom assistants, agentic workflows</td><td>No price to test until a sales call</td><td>Company service pages, checked Dec 2026; no price printed</td></tr>
            </tbody>
          </table>
        </div>
        <InlineQuestions items={[
          { question: "How much do AI chatbot development services cost?", answer: "Scripted $5,000 to $15,000, AI on your content $15,000 to $120,000 by source, enterprise agent $80,000 to $250,000, plus upkeep." },
          { question: "Are AI chatbot development services worth it?", answer: "Yes with frequent repeat questions and clean content. No when a platform bot already answers well." },
          { question: "How long do AI chatbot development services take?", answer: "Pilot in weeks, production commonly 4 to 12 weeks in published timelines, content readiness permitting." },
        ]} />
      </section>

      <section className="container section" id="cost">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">SOURCED COSTS</span>
          <h2>How Much Do <span>AI Chatbot Development Services</span> Cost?</h2>
          <p>
            Route decides price more than the word chatbot. A scripted
            FAQ bot, a retrieval bot on your documents and an agent
            that refunds, books and updates systems are three different
            products with three different risk bills.
          </p>
        </div></div>
        <BarChart
          title="Published build ranges checked December 2026"
          note="Top of each published range, dollars"
          rows={[
            { label: "Scripted bot top, Tidio compilation", value: 15000, display: "$15,000" },
            { label: "Retrieval bot top, Reverbico guide", value: 50000, display: "$50,000" },
            { label: "AI on your content top, Tidio compilation", value: 120000, display: "$120,000" },
            { label: "Enterprise agent top, Tidio compilation", value: 250000, display: "$250,000" },
          ]}
          caption="Vendor compilations and guides, not quotes. Published sources differ because scope, region and team seniority differ, which is why counted scope matters."
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">What published sources say, with disagreement shown</caption>
            <thead><tr><th>Source</th><th>Figure</th><th>What it means</th></tr></thead>
            <tbody>
              <tr><td>Tidio benchmark, Sep to Nov 2026</td><td>Scripted $5,000 to $15,000; AI on your content $30,000 to $120,000; agent $80,000 to $250,000</td><td>Median of 11 firm estimates, compiled by a platform vendor</td></tr>
              <tr><td>Reverbico guide, Dec 2026</td><td>Rule FAQ $5,000 to $15,000; retrieval bot $15,000 to $50,000</td><td>Lower retrieval range, run cost $400 to $2,000 a month</td></tr>
              <tr><td>ProLaps small business guide, Dec 2026</td><td>Basic $300 to $2,000; integrated $2,000 to $10,000</td><td>Small studio pricing, far below agency medians</td></tr>
              <tr><td>Convocore Clutch read, Nov 4, 2026</td><td>Most firms $50 to $99 an hour, company minimums vary by firm; check the named company row</td><td>Directory bands, final price quoted per project</td></tr>
              <tr><td>Tidio benchmark upkeep, 2026</td><td>15 to 20 percent of build cost a year</td><td>Tuning, monitoring and content updates, before model fees</td></tr>
            </tbody>
          </table>
        </div>
        <p className="copy-body">
          Chatbot development services cost less when the job is narrow:
          one channel, approved documents, no system actions, clear
          handoff. Every added action, language, channel and regulated
          data type buys engineering, evaluation and support. A cheap
          quote with no evaluation set and no upkeep line is not cheaper.
          It is unfinished.
        </p>
        <InlineQuestions items={[
          { question: "What should an AI chatbot quote include?", answer: "Scope, channels, integrations, knowledge prep, evaluation, guardrails, handoff, fees, tuning, ownership and exit terms." },
          { question: "What are custom AI chatbot development services?", answer: "A bot built on your content and systems. Grounding and ownership improve, monthly duty becomes yours." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="included">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE PLAYBOOK</span>
          <h2>What Do <span>AI Chatbot Development Services</span> Include?</h2>
          <p>
            Strong scope starts with questions, approved answers and
            forbidden actions, then earns features. Weak scope starts
            with a demo and discovers stale content at launch.
          </p>
        </div></div>
        <GradientCards cols={4} items={[
          [Bot, "Grounded Answers", "Retrieval over approved documents with citations, live system calls for prices and order status."],
          [MessagesSquare, "Channels and Voice", "Website, app, WhatsApp, Slack and phone voice, each with consent and handoff rules."],
          [ShieldCheck, "Guardrails and Handoff", "Allowed actions, refusal behavior, escalation triggers and transcript context for people."],
          [ClipboardList, "Evaluation and Tuning", "Real question test set, wrong answer tracking, content fixes and model change checks."],
        ]} />
        <SplitPanel
          goodTitle="Chatbot that can launch"
          good={["Approved source list with owners and dates", "I do not know is an allowed answer", "Prices and status come from live systems", "Human handoff carries full context", "Code, prompts, logs and eval set owned by you"]}
          badTitle="Chatbot that invents"
          bad={["Always be helpful prompt with no limits", "Old and new policy pages both indexed", "Refund promises nobody approved", "Resolution rate rewarded, wrong answers uncounted", "No owner for monthly tuning"]}
        />
      </section>

      <section className="container section" id="route">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">ROUTE BEFORE VENDOR</span>
          <h2>Platform, Retrieval Build or <span>Custom AI Development Services?</span></h2>
          <p>
            Three routes cover most buyers. Platform bots rent speed.
            Retrieval builds ground answers in private content. Custom
            and agentic builds take actions across systems under strict
            data and approval rules. Pick the smallest route that does
            the job safely.
          </p>
        </div></div>
        <div className="hub-two-cards copy-gap">
          <article className="glass hub-check-card">
            <h3>Data Rules Before Demo</h3>
            <p>OpenAI states API data is not used to train models unless you opt in, abuse logs run up to 30 days by default, and zero data retention needs prior approval. Ask every vendor the same retention, residency and subcontractor questions.</p>
          </article>
          <article className="glass hub-check-card">
            <h3>Wrong Answers Have a Price</h3>
            <p>In February 2024 a Canadian tribunal held Air Canada to inaccurate bereavement fare information its chatbot gave. Your bot speaks for your business, so policy answers need approved sources and exceptions need people.</p>
          </article>
        </div>
        <FlowSteps
          title="A safe first ninety days"
          note="Content and evaluation before scale"
          steps={[
            [FileText, "Content audit", "Approved answers, owners, expiry dates"],
            [Bot, "Narrow pilot", "One channel, top repeat questions"],
            [ClipboardList, "Evaluation gate", "Real questions, wrong answer rate"],
            [MessagesSquare, "Handoff proof", "Exceptions reach people with context"],
            [BadgeCheck, "Scale gate", "Upkeep budget, tuning owner, rollback"],
          ]}
          caption="A chatbot earns more channels and actions with measured correct answers, not a fluent demo."
        />
        <InlineQuestions items={[
          { question: "Will an AI chatbot hallucinate wrong answers?", answer: "It can. Grounding, citations, live facts, refusal and handoff reduce risk, never to zero." },
          { question: "Does my data train the AI model?", answer: "OpenAI API data does not train models unless you opt in. Retention terms differ by provider, get them in writing." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-cream" id="choose">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">CHOOSE WELL</span>
          <h2>How to Choose <span>AI Chatbot Development Services</span></h2>
          <p>
            Ask every company the same questions and compare written
            answers. Walk away from accuracy claims with no test set,
            and quotes with no monthly cost line.
          </p>
        </div></div>
        <ChecklistPanel title="Questions to ask before you hire" items={[
          "Which named chatbots have you launched, and may I speak to a client?",
          "How are answers grounded, cited and refused when sources conflict?",
          "What evaluation set proves accuracy, and what wrong answer rate did it show?",
          "Which actions may the bot take alone, and which need human approval?",
          "What data is retained, where, for how long, and who are subcontractors?",
          "How does handoff work, and what context reaches the human agent?",
          "What is the written rate card, minimum, team location and named team?",
          "Do I own code, prompts, knowledge base, logs and evaluation set at exit?",
        ]} />
        <GradientCards cols={3} items={[
          [Search, "Chatbot Development Company", "Compare launched bots and evaluation proof first, guide rate second, demo last."],
          [Wallet, "AI Chatbot App Development", "In app bots add authentication, accessibility and release testing to the same rules."],
          [Compass, "Enterprise Software Development", "Multi system agents need approval steps, audit logs and rollback beside the model."],
        ]} />
      </section>

      <section className="container section" id="budget">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">FREE WORKING HELPER</span>
          <h2>AI Chatbot <span>Cost Helper</span></h2>
          <p>Match build hours to each guide band, then price yearly upkeep before you talk to a company.</p>
        </div></div>
        <CostHelper />
      </section>

      <section className="container section" id="related" aria-label="Related guides">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">KEEP READING</span>
          <h2>Related <span>AI and Software Guides</span></h2>
          <p>Compare automation, privacy rules and agent tooling next.</p>
        </div></div>
        <div className="tool-related-grid">
          <Link to="/ai-automation-services" className="glass hub-related-card"><Compass size={24} /><h3>AI Automation Services</h3><p>Automation companies compared by cost, workflow scope and human checking.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
          <Link to="/tool-discovery-for-ai-agents" className="glass hub-related-card"><Bot size={24} /><h3>Tool Discovery for AI Agents</h3><p>How agents find and call tools safely, with limits and checks.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
          <Link to="/healthcare-software-development-services" className="glass hub-related-card"><ShieldCheck size={24} /><h3>Healthcare Software Services</h3><p>Regulated builds compared by rate, HIPAA and FDA checks.</p><span className="text-link">Compare companies <ArrowRight size={15} /></span></Link>
          <Link to="/swiss-fadp-vs-eu-gdpr-ai-services-comparison" className="glass hub-related-card"><Scale size={24} /><h3>Swiss FADP vs EU GDPR</h3><p>Privacy duties compared article by article for AI services.</p><span className="text-link">Compare privacy rules <ArrowRight size={15} /></span></Link>
        </div>
      </section>

      <section className="container section hv-light hv-light-sky" id="faq" aria-label="Frequently asked questions">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">QUESTIONS, ANSWERED</span>
          <h2>AI Chatbot Development Services <span>FAQ</span></h2>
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
          <span className="eyebrow">GROUND IT, TEST IT, HAND OFF WELL</span>
          <h2>AI Chatbot Development Services<br /><span>Company, Cost and Route Comparison</span></h2>
          <p>Start with the smallest safe route, prove correct answers on real questions, and fund upkeep before scale.</p>
          <a href="#budget" className="button primary">Check Build Math <ArrowRight size={18} /></a>
          <div className="cta-orbit" aria-hidden="true" />
        </div>
        <DisclosureNote />
      </section>
      <MascotChat pageTitle="AI Chatbot Development Services" summary="AI chatbot development services compared by company, build cost, platform vs custom route, data rules, hallucination checks and hiring questions." faqs={faqs} />
    </main>
  );
}
