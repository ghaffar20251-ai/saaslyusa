import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  Check,
  ClipboardList,
  Compass,
  FileText,
  HeartPulse,
  Megaphone,
  PenLine,
  Scale,
  Search,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  TriangleAlert,
  Wallet,
  Wrench,
  X,
} from "lucide-react";
import { SampleHero } from "@/components/saasly/hero";
import { ImageBand } from "@/components/saasly/home-visuals";
import {
  BarChart,
  ChecklistPanel,
  FlowSteps,
  GradientCards,
  SplitPanel,
  VividCarousel,
} from "@/components/saasly/page-visuals";
import { MascotChat, PageTools } from "@/components/saasly/value-stack";
import { PreviewNote } from "@/components/saasly/site";
import {
  breadcrumbSchema,
  faqSchema,
  jsonLdScript,
  pageHead,
} from "@/lib/catalog";

// Service sample, local only. Primary keyword: seo copywriting services.
// SaaSly USA does not sell SEO copywriting services. This is an independent
// guide to choosing and comparing providers. Provider names appear only as
// examples from competitor research, prices are attributed published claims
// with source and date, and there are no affiliate links on this page.
const faqs = [
  {
    question: "What does SEO copywriting services include?",
    answer:
      "A complete service should name its parts in writing: keyword and intent research, a brief you approve, writing in your voice, editing and fact checking, title and meta description, internal link suggestions, and an agreed number of revision rounds. Some providers sell writing only, so check whether research, briefs and publishing are included or charged as extras.",
  },
  {
    question: "How much does SEO copywriting services cost?",
    answer:
      "Published claims checked by comparison sources in November and December 2026 put per word services at about $0.04 to $0.30 a word, fixed price posts at $50 to $110 a post, pages at $99 to $550 a page, and managed programs from $640 to $10,000 a month depending on scope. Sources disagree on the same vendors, so treat these as market signals, not quotes, and confirm current pricing and scope with each vendor.",
  },
  {
    question: "How to choose SEO copywriting services?",
    answer:
      "Start from the page job, not the price. Ask for samples in your industry, who writes and edits, how keywords and intent are researched, whether a brief is approved before drafting, how AI is used, how many revisions are included, and what you keep if you leave. Order one sample page before you commit to a website or a monthly program.",
  },
  {
    question: "How long does SEO copywriting services take?",
    answer:
      "Draft turnaround is often days, and comparison sources in December 2026 reported vendor claims of one to four days for a typical post. Ranking and enquiries take longer, usually months, and depend on competition and your site authority. Be wary of any provider that guarantees rankings or a traffic timeline.",
  },
  {
    question: "Is SEO copywriting services worth it?",
    answer:
      "It can be, if buyers already search for what you sell and one new customer has real value. It is rarely worth it if nobody owns keyword choices, proof and prices, because the result is generic copy. Test with one important service page, measure enquiries, then decide on a bigger program.",
  },
  {
    question: "How much do SEO services usually cost?",
    answer:
      "Copywriting is only one part of SEO pricing. Search results captured on 26 December 2026 summarised ongoing SEO at about $1,500 to $5,000 a month for most businesses, retainers at about $1,000 to $5,000 a month, hourly consulting at about $75 to $200 an hour with some specialists to $300, one time projects at about $1,000 to $10,000 or more, and audits at $500 to $5,000 or more. Check each vendor for current pricing and scope.",
  },
  {
    question: "What does an SEO copywriter do?",
    answer:
      "An SEO copywriter researches search intent and keywords, checks the pages already ranking, avoids overlap with your existing pages, then writes and structures service pages, landing pages, guides, product descriptions, FAQs and comparison pages in your brand voice. The job is to rank, to be citable in AI answers, and to persuade a human reader to act.",
  },
  {
    question: "What is the difference between SEO copywriting and content writing?",
    answer:
      "SEO copywriting writes pages that rank and convert, such as service, landing and product pages. SEO content writing writes pages that rank and inform, such as guides and articles. Many providers do both, so tell them which job you are ordering. Asking a blog writer for a sales page is a common cause of disappointment.",
  },
  {
    question: "Do SEO copywriting agencies use AI?",
    answer:
      "Many do, in different ways. Some say people write and AI only helps research, some sell a clearly labelled AI plus human tier, and some use AI for analysis with senior editors responsible for quality. Ask for the AI policy in writing, who fact checks, and whether you approve every page before it is published.",
  },
  {
    question: "Should I hire a freelancer or an agency?",
    answer:
      "Hire a freelancer for a few key pages when you can supply keywords, proof and feedback. Hire an agency or managed service when you need research, briefs, writing, editing, publishing and reporting handled together, or steady volume. In both cases ask who actually does the work on your account.",
  },
  {
    question: "What is an SEO copywriting service?",
    answer:
      "It is a service that writes website pages meant to rank in search and persuade the reader to act, such as calling, booking or buying. Strong services combine keyword research, search intent, your proof and prices, and clear writing. Weak ones sell words by count with no research or editing layer.",
  },
  {
    question: "How much does SEO copywriting cost per word?",
    answer:
      "Comparison sources checked in December 2026 reported published rates from about $0.04 a word for blog posts to a flat $0.30 a word across formats, with human only and expert tiers in between. Specialist writers in law, medicine or software can cost more. Always add platform fees, research, editing and revisions before you compare totals.",
  },
  {
    question: "Can ChatGPT do SEO?",
    answer:
      "ChatGPT can help with research, outlines, drafts and checks, but it cannot own your keyword choices, proof, prices, publishing, internal links or measurement, and its output still needs fact checking. Treat it as an assistant inside a human process. Ask any provider how AI is used, who verifies claims, and who approves each page before publishing.",
  },
  {
    question: "Is SEO still a thing in 2026?",
    answer:
      "Yes, but the goal has widened. Pages still need to rank in organic results, and they also need to be clear, sourced and structured enough to be cited in AI answers. That shift is often called GEO or AEO, meaning generative or answer engine optimization. Buyer intent pages matter more as basic informational questions are answered without a click.",
  },
  {
    question: "Is it worth paying for SEO services?",
    answer:
      "It can be worth it when buyers search for what you sell, one customer has real value, and the work is measured in enquiries, bookings or sales, not only traffic. It is hard to justify when nobody owns keyword choices, proof and prices, or when a retainer has no named deliverables. Start with an audit, a refresh or one sample page, then decide.",
  },
  {
    question: "What is replacing SEO?",
    answer:
      "Nothing has replaced SEO outright. AI search and answer engines sit on top of the same foundations: crawlable pages, clear intent, helpful content, proof, internal links and authority. GEO and AEO describe structuring that content so AI systems can extract, verify and cite it. A provider who sells GEO as magic with no SEO basics is a warning sign.",
  },
  {
    question: "Is AI going to replace copywriters?",
    answer:
      "AI has replaced some undifferentiated drafting, especially generic posts written only to fill a calendar. It has not replaced research, positioning, proof, regulated judgement, customer language or accountability for facts. Buyers should pay for those human layers and ask providers to state plainly where AI helps and where a named person is responsible.",
  },
  {
    question: "Is copywriting still worth it in 2026?",
    answer:
      "Yes, where the page carries revenue: service, landing, comparison, alternatives and location pages that buyers read before they enquire. Generic volume is worth less than it was. Judge worth by whether a page can rank, be cited, answer objections with your proof and prices, and produce measurable enquiries.",
  },
];

export const Route = createFileRoute("/seo-copywriting-services")({
  head: () => ({
    ...pageHead(
      "SEO Copywriting Services: Choose Well 2027",
      "Compare SEO copywriting services by deliverables, sourced cost ranges, medical checks and tools, with questions and red flags before you hire.",
      "/seo-copywriting-services",
    ),
    scripts: [
      jsonLdScript(
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "SEO Services", path: "/category/seo-services" },
          { name: "SEO Copywriting Services", path: "/seo-copywriting-services" },
        ]),
      ),
      jsonLdScript(faqSchema(faqs)),
      jsonLdScript({
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Named SEO copywriting service models compared",
        itemListElement: [
          "Get A Copywriter on demand production",
          "Toptal vetted freelance SEO copywriters",
          "uSERP managed SEO and content program",
          "Salted Pages boutique website copywriting",
          "Nathan Ojaokomo B2B SaaS SEO copywriting",
          "OrynVision SEO copywriting guide and list",
        ].map((name, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name,
        })),
      }),
    ],
  }),
  component: SeoCopywritingServices,
});

function InlineQuestions({
  items,
}: {
  items: { question: string; answer: string }[];
}) {
  return (
    <div className="hub-inline-questions">
      {items.map((item) => (
        <details className="glass hub-inline-question" key={item.question}>
          <summary>{item.question}</summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </div>
  );
}

const briefChecks = [
  { id: "keyword", label: "Main search term and the exact service it describes" },
  { id: "questions", label: "Three real customer questions from calls or emails" },
  { id: "proof", label: "Proof you may publish: licences, numbers, named reviews" },
  { id: "prices", label: "Prices or price ranges you are willing to publish" },
  { id: "voice", label: "One page whose tone you like, plus phrases to avoid" },
  { id: "sources", label: "Sources for every claim that needs checking" },
  { id: "links", label: "Internal pages this page should link to and from" },
  { id: "cta", label: "One next step the reader should take" },
];

function BriefBuilder() {
  const [service, setService] = useState("Emergency plumber in Austin");
  const [audience, setAudience] = useState("Homeowners with a burst pipe");
  const [keyword, setKeyword] = useState("emergency plumber austin");
  const [cta, setCta] = useState("Call for same day help");
  const [done, setDone] = useState<string[]>(["keyword", "cta"]);

  const percent = Math.round((done.length / briefChecks.length) * 100);
  const brief = useMemo(
    () =>
      [
        `Page job: ${service || "(name the service)"}`,
        `Reader: ${audience || "(name the buyer)"}`,
        `Main search: ${keyword || "(one main search term)"}`,
        `Next step: ${cta || "(one clear action)"}`,
        `Brief inputs ready: ${done.length} of ${briefChecks.length}`,
        done.length === briefChecks.length
          ? "Status: ready to send to a provider. Ask for the brief back for approval before drafting."
          : `Still missing: ${briefChecks
              .filter((c) => !done.includes(c.id))
              .map((c) => c.label.toLowerCase())
              .join("; ")}.`,
      ].join("\n"),
    [service, audience, keyword, cta, done],
  );

  function toggle(id: string) {
    setDone((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  }

  return (
    <div className="copy-widget glass">
      <div className="copy-widget-grid">
        <form
          className="tool-form"
          onSubmit={(e) => e.preventDefault()}
          aria-label="SEO copywriting brief builder"
        >
          <label>
            Service or page job
            <input value={service} onChange={(e) => setService(e.target.value)} />
            <span>One page, one job. Split different services onto different pages.</span>
          </label>
          <label>
            Who reads this page
            <input value={audience} onChange={(e) => setAudience(e.target.value)} />
            <span>Name the buyer and the problem they typed into Google.</span>
          </label>
          <label>
            Main search term
            <input value={keyword} onChange={(e) => setKeyword(e.target.value)} />
            <span>One main term per page. Related terms support it, they do not compete.</span>
          </label>
          <label>
            Next step for the reader
            <input value={cta} onChange={(e) => setCta(e.target.value)} />
            <span>Call, book, buy or request a quote. Pick one primary action.</span>
          </label>
        </form>
        <div>
          <h3 className="copy-widget-title">Brief inputs checklist</h3>
          <div className="copy-progress" aria-hidden="true">
            <span style={{ width: `${percent}%` }} />
          </div>
          <p className="copy-progress-label" aria-live="polite">
            {percent}% ready.{" "}
            {percent === 100
              ? "Send it, and ask for the written brief back before drafting starts."
              : "Missing inputs are where generic copy comes from. Add them before you order."}
          </p>
          <ul className="copy-checks">
            {briefChecks.map((item) => (
              <li key={item.id}>
                <label>
                  <input
                    type="checkbox"
                    checked={done.includes(item.id)}
                    onChange={() => toggle(item.id)}
                  />
                  <span>{item.label}</span>
                </label>
              </li>
            ))}
          </ul>
          <label className="copy-brief-label">
            Your brief summary, ready to copy
            <textarea value={brief} readOnly rows={7} aria-label="Brief summary" />
          </label>
        </div>
      </div>
    </div>
  );
}

const providerRows = [
  ["Freelance SEO copywriter", "A few key pages, one voice", "Writing, sometimes research and briefs", "Samples in your industry and who edits", "Availability, no backup writer, research may be extra"],
  ["Per word writing platform", "Steady blog volume with your own briefs", "Writers by tier, outline approval on some plans", "Total cost with platform fees and revision count", "Keyword research often excluded, quality varies by tier"],
  ["Fixed price post and page service", "Predictable budget, hands off ordering", "Posts or pages at a set price, sometimes publishing", "Word count, writer tier and what approval steps exist", "General writer pool, thin briefs, upsells for expertise"],
  ["Managed content agency", "Ongoing publishing with strategy included", "Research, briefs, writing, editing, reporting", "Named editor, sample report and contract notice period", "Monthly minimum, long lock in, results tied to traffic only"],
  ["Full service SEO agency", "Copy plus technical, local and link work", "Copy inside a wider SEO program", "Who writes, who edits and how pages are measured", "Copy becomes an add on, vague deliverables, account ownership"],
];

const costRows = [
  ["Per word", "About $0.04 to $0.06 a word at the low published end", "Human only and expert tiers in the middle, flat $0.30 a word at the top published end", "Tekenza, AEOLists, BacklinkPrice, Dec 2026; Embarque, Nov 2026"],
  ["Per post or page", "$50 a post at the low published end", "$99 to $110 a post, $300 to $550 a page for expert copy", "AEOLists, Dec 2026; Embarque, Nov 2026"],
  ["Managed monthly program", "From about $640 to $900 a month at entry", "Up to $2,500 or more, and $10,000 a month at the top counted end", "Embarque, Nov 2026; AEOLists, Dec 2026"],
  ["Basic blog post", "About $100 a post at the low typical end", "About $100 to $300 for a basic post", "AI Overview summary in search capture, 26 Dec 2026. Check vendor"],
  ["Research article or landing page", "About $400 at the low typical end", "$400 to $1,000 or more depending on scope", "AI Overview summary in search capture, 26 Dec 2026. Check vendor"],
  ["Per deliverable menu", "SEO briefs $130 in the named example", "Keyword research $520, strategy $390, copywriting $148 per 1,000 word page, links $295 or more each", "Get A Copywriter menu in search capture, 26 Dec 2026. Check vendor"],
  ["Boutique website package", "$365 critique in the named example", "$4,900 for 3 pages with messaging guide and revisions in the named example", "Salted Pages in search capture, 26 Dec 2026. Check vendor"],
  ["Hourly SEO consulting", "About $75 an hour at the low end", "About $75 to $200 an hour, some specialists and agencies to $300", "People also ask summary in search capture, 26 Dec 2026. Check vendor"],
  ["SEO services retainer context", "About $1,000 to $1,500 a month at entry", "Most businesses about $1,500 to $5,000 a month, averages near $2,500 to $3,000, enterprise $10,000 or more", "People also ask summary in search capture, 26 Dec 2026. Check vendor"],
  ["Audit or one time project", "Audits from about $500", "Audits $500 to $5,000 or more, one time projects about $1,000 to $10,000 or more", "People also ask summary in search capture, 26 Dec 2026. Check vendor"],
];

const toolRows = [
  ["Surfer", "Scores drafts against ranking pages, AI drafts in the same editor", "Document caps, score chasing can make copy read like keyword soup", "Paid, check vendor"],
  ["Clearscope", "Grades drafts and lists terms ranking pages cover", "Highest entry cost in comparisons, AI drafts capped", "Paid, check vendor"],
  ["Frase", "Builds briefs from ranking pages and their questions", "Article caps on entry plans, drafts need heavy editing", "Paid, check vendor"],
  ["NeuronWriter", "Budget scoring editor with term and question suggestions", "Smaller review base, writing features on higher plans", "Paid, check vendor"],
  ["Google Search Console", "Your real queries, clicks and pages Google already shows", "Only your own site, no competitor data", "Free"],
  ["Google Keyword Planner", "Demand and bid estimates for topic and page ideas", "Competition figure is advertiser competition, not ranking difficulty", "Free"],
  ["Ahrefs", "Keyword, competitor, backlink and content gap research a provider should explain", "Data estimates need checking against your Search Console and sales reality", "Paid, check vendor"],
  ["Semrush", "Keyword, competitor, position and content research, often named as expected provider proficiency", "Volume and difficulty figures are estimates, not ranking promises", "Paid, check vendor"],
  ["Google Analytics", "Whether readers engage, move to money pages and enquire after reading", "Needs correct events and consent setup before numbers can be trusted", "Free core product, check vendor for paid tiers"],
  ["Your CMS", "Publishing, headings, internal links, schema fields and page updates without breaking templates", "Ask who publishes, who checks the live page and who owns admin access", "Varies, check vendor"],
];

const namedModelRows = [
  ["Get A Copywriter", "On demand and white label production", "Keyword research $520, content strategy $390, SEO briefs $130, copywriting $148 per 1,000 word page, link building $295 or more per link", "Briefs already done and steady volume needed, including agency white label work", "Check whether research, briefs and publishing are in your order or extras"],
  ["Toptal", "Vetted freelance marketplace", "No per page price named in the capture. Toptal FAQ cited Glassdoor US average total pay of $68,000 for an SEO copywriter as of March 2025", "A named freelancer hourly, part time or full time, matched for refreshes, local pages or link worthy assets", "Ask the hourly rate, marketplace terms, trial terms and who edits"],
  ["uSERP", "Managed SEO, content and link program", "Managed program from $10,000 a month on a six month term, link building from $5,000 a month, fractional SEO leadership from $6,500 a month, not sold per word or per article", "B2B and SaaS brands buying content, authority and pipeline reporting together", "A high monthly floor. Confirm fit, term and deliverables before a call"],
  ["Salted Pages", "Boutique website copywriting studio", "Example package $4,900 for 3 pages with messaging guide, on page elements and revisions. A $365 website critique was also shown", "A small website where positioning and page copy matter more than volume", "Check page count, messaging scope, design scope and revision rounds"],
  ["Nathan Ojaokomo", "B2B SaaS specialist copywriter", "No price named in the capture, check the vendor", "Comparison and alternatives pages, and rewrites of pages that rank but do not bring demos", "Ask for SaaS samples, demo focused proof and who owns keyword research"],
  ["OrynVision", "Guide and list publisher on this search", "No provider price named in the capture, check the vendor", "A starting list of companies to research, not proof of quality by itself", "Treat any best list as a shortlist. Verify samples, scope and prices yourself"],
];

const measureRows = [
  ["Found and indexed", "Is the page crawled, indexed and internally linked?", "Google Search Console"],
  ["Seen", "Impressions, position and whether AI answers cite the page", "Search Console and manual AI answer checks"],
  ["Clicked and read", "Clicks, engaged visits and movement to money pages", "Google Analytics and Search Console"],
  ["Enquiries", "Calls, bookings, demo requests and form submissions from the page", "Analytics, call tracking and your customer records"],
  ["Revenue versus cost", "Closed value compared with copy, editing and program cost", "Your sales records, reviewed by page and topic"],
];

function SeoCopywritingServices() {
  return (
    <main className="page-vivid">
      <SampleHero
        breadcrumb={<nav className="hub-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><ArrowRight size={12} aria-hidden="true" /><Link to="/category/seo-services">SEO Services</Link><ArrowRight size={12} aria-hidden="true" /><span aria-current="page">SEO Copywriting Services</span></nav>}
        eyebrow="Service Guide · 2027"
        title="SEO Copywriting Services"
        subcopy="SEO copywriting services compared by named provider models, attributed prices, deliverables and proof, including AI search, local and B2B SaaS copy, so you can hire well."
        primary={{ label: "Compare Provider Types", href: "#best" }}
        secondary={{ label: "Build a Brief", href: "#brief" }}
        trust={["Independent guide", "SaaSly USA does not sell this service", "No affiliate links on this page"]}
        caption="Judge the brief and the edit, not only the word rate."
        chip={{ label: "Brief first", detail: "Deliverables, process and proof in writing" }}
      />
      <PageTools title="SEO Copywriting Services" summary="SEO copywriting services write pages that rank and convert. This guide shows published cost ranges, provider models, what a brief must include, and how to judge quality before you hire." pdfHref="/pdf/seo-copywriting-services-guide.pdf" pdfLabel="Free PDF: Copywriting Guide" />

      <section className="container section" aria-label="The short answer">
        <div className="hub-section-head">
          <div>
            <span className="section-eyebrow">THE SHORT ANSWER</span>
            <h2>
              Pages that rank, <span>and persuade.</span>
            </h2>
            <p className="hub-direct-answer">
              SEO copywriting services pair keyword and intent research with
              conversion focused writing, so a page can rank, be cited in AI
              answers and turn visitors into enquiries. A good provider maps
              topics, agrees a brief, writes with your proof and prices,
              refreshes pages that already rank, and names revisions and
              ownership in writing. SaaSly USA does not sell this service.
            </p>
          </div>
        </div>
        <ImageBand
          src="/pages/seo-copywriting.webp"
          alt="SEO copywriter planning a service page with keyword research, an approved brief and an edited draft"
          title="Judge the brief and the edit"
          text="Keyword research, your proof and prices, and a named editor matter more than the headline word rate."
          chips={["Brief approved first", "Proof and prices in", "Revisions in writing"]}
        />
        <nav className="hub-toc" aria-label="On this page">
          <a href="#best">Best Services</a>
          <a href="#refresh">Refresh First</a>
          <a href="#ai-search">AI Search and GEO</a>
          <a href="#medical">Medical Copywriting</a>
          <a href="#tools">Copywriting Tools</a>
          <a href="#choose">How to Choose</a>
          <a href="#local">Local and Near Me</a>
          <a href="#b2b-saas">B2B SaaS</a>
          <a href="#measure">Measurement</a>
          <a href="#brief">Brief Builder</a>
          <a href="#related">Related Guides</a>
          <a href="#faq">FAQ</a>
        </nav>
        <div className="hub-problem-strip glass">
          <div>
            <FileText size={22} />
            <strong>Copy sounds like everyone else</strong>
            <span>Demand your proof, prices and customer questions in the brief.</span>
          </div>
          <div>
            <Wallet size={22} />
            <strong>Quotes you cannot compare</strong>
            <span>Price research, brief, editing and revisions, not only words.</span>
          </div>
          <div>
            <TriangleAlert size={22} />
            <strong>AI drafting you never agreed</strong>
            <span>Get the AI policy and fact checking step in writing.</span>
          </div>
          <div>
            <Compass size={22} />
            <strong>Reports that never mention enquiries</strong>
            <span>Tie pages to calls, bookings and sales from the start.</span>
          </div>
        </div>
      </section>

      <section className="container section hv-light hv-light-cream" id="best">
        <div className="hub-section-head">
          <div>
            <span className="section-eyebrow">COMPARE BEFORE YOU HIRE</span>
            <h2>
              Best SEO Copywriting Services, <span>Judged by Deliverables</span>
            </h2>
            <p>
              Comparison lists call different providers the best because they
              measure different things, and most state plainly that they
              researched prices without buying the service. So judge best for
              your job: a sales page, steady blog posts, regulated topics or a
              managed program. The table compares provider types on fit,
              included work and the deliverable to ask for. The named models
              below are the providers search results and the AI Overview
              surfaced for this exact query on 26 December 2026. SaaSly USA
              has not bought from them, takes no affiliate fee on this page
              and does not recommend one for every business.
            </p>
          </div>
        </div>
        <VividCarousel
          title="Named provider models on this page"
          caption="Models surfaced for this exact query on 26 December 2026. SaaSly USA has not bought from them and takes no affiliate fee on this page. Check each vendor for current pricing and scope."
          items={[
            { name: "Get A Copywriter", tag: "On demand production", text: "Briefs already done and steady volume needed, including agency white label work. Check whether research, briefs and publishing are in your order or extras." },
            { name: "Toptal", tag: "Vetted freelance marketplace", text: "A named freelancer hourly, part time or full time, matched for refreshes, local pages or link worthy assets. Ask the hourly rate and who edits." },
            { name: "uSERP", tag: "Managed program", text: "B2B and SaaS brands buying content, authority and pipeline reporting together, not sold per word or per article. Confirm fit, term and deliverables." },
            { name: "Salted Pages", tag: "Boutique studio", text: "A small website where positioning and page copy matter more than volume. Check page count, messaging scope and revision rounds." },
            { name: "Nathan Ojaokomo", tag: "B2B SaaS specialist", text: "Comparison and alternatives pages, and rewrites of pages that rank but do not bring demos. Ask for SaaS samples and demo focused proof." },
            { name: "OrynVision", tag: "Guide and list publisher", text: "A starting list of companies to research, not proof of quality by itself. Verify samples, scope and prices yourself." },
          ]}
        />
        <h3 className="tool-subhead copy-subhead">Named SEO Copywriting Service Models, With Attributed Prices</h3>
        <p className="copy-body">
          Prices below are attributed published or search captured claims,
          not quotes. Several were shown in the AI Overview or provider
          pages captured on 26 December 2026 and they can change. Check the
          vendor for current pricing, scope, term and what is excluded
          before you compare totals. Match the model to your bottleneck:
          production when briefs are done and volume is the problem, a
          specialist or agency when positioning, authority and pipeline are
          the problem.
        </p>
        <div className="table-wrap hub-table-wrap glass">
          <table className="comparison-table hub-table">
            <caption className="hub-table-caption">
              Named SEO copywriting models compared by model, attributed price, best fit and check to make. Check each vendor for current pricing.
            </caption>
            <thead>
              <tr>
                <th scope="col">Named model</th>
                <th scope="col">Model</th>
                <th scope="col">Attributed price, check vendor</th>
                <th scope="col">Best fit</th>
                <th scope="col">Check before hiring</th>
              </tr>
            </thead>
            <tbody>
              {namedModelRows.map((row) => (
                <tr key={row[0]}>
                  <th scope="row">{row[0]}</th>
                  <td>{row[1]}</td>
                  <td>{row[2]}</td>
                  <td>{row[3]}</td>
                  <td>{row[4]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <h3 className="tool-subhead copy-subhead">Provider Types Behind Those Names</h3>
        <div className="table-wrap hub-table-wrap glass">
          <table className="comparison-table hub-table">
            <caption className="hub-table-caption">
              SEO copywriting provider types compared by best fit, included work, deliverable to ask for and warning signs
            </caption>
            <thead>
              <tr>
                <th scope="col">Provider type</th>
                <th scope="col">Best for</th>
                <th scope="col">Usually includes</th>
                <th scope="col">Deliverable to ask for</th>
                <th scope="col">Watch out for</th>
              </tr>
            </thead>
            <tbody>
              {providerRows.map((row) => (
                <tr key={row[0]}>
                  <th scope="row">{row[0]}</th>
                  <td>{row[1]}</td>
                  <td>{row[2]}</td>
                  <td>{row[3]}</td>
                  <td>{row[4]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3 className="tool-subhead copy-subhead">How Much Does SEO Copywriting Services Cost?</h3>
        <p className="copy-body">
          Pricing varies by scope, and published sources disagree, so this
          guide shows the disagreement instead of one clean range. Figures
          below combine published claims reported by comparison sources in
          November and December 2026 with the typical ranges and retainer
          context shown in search results captured on 26 December 2026.
          Copywriting alone is cheaper than a full SEO retainer, which is
          why the ladder runs from per word rates to monthly programs.
          None of these figures is a quote. Confirm current pricing,
          platform fees, term and scope with each vendor before you buy.
        </p>
        <BarChart
          title="Per word price ladder, published floors and top end"
          note="Published claims, Nov to Dec 2026"
          rows={[
            { label: "Tekenza blog post floor", value: 4, display: "$0.04 a word" },
            { label: "AEOLists and BacklinkPrice floor", value: 5, display: "$0.05 a word" },
            { label: "Embarque low end", value: 6, display: "$0.06 a word" },
            { label: "Flat rate top published end", value: 30, display: "$0.30 a word" },
          ]}
          caption="Sources disagree on the same market: Tekenza vendor pages read 20 December 2026, AEOLists and BacklinkPrice December 2026, Embarque November 2026. These are market signals, not quotes. Check each vendor for current pricing, platform fees and scope."
        />
        <div className="table-wrap hub-table-wrap glass">
          <table className="comparison-table hub-table">
            <caption className="hub-table-caption">
              Published SEO copywriting cost ranges by pricing model, with source and date. Check the vendor for current pricing.
            </caption>
            <thead>
              <tr>
                <th scope="col">Pricing model</th>
                <th scope="col">Low published end</th>
                <th scope="col">Typical to high published end</th>
                <th scope="col">Source and date</th>
              </tr>
            </thead>
            <tbody>
              {costRows.map((row) => (
                <tr key={row[0]}>
                  <th scope="row">{row[0]}</th>
                  <td>{row[1]}</td>
                  <td>{row[2]}</td>
                  <td>{row[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="copy-body">
          Where sources conflict, believe the conflict. The low per word floor
          is reported as $0.04 for blog posts by Tekenza (vendor pages read
          20 December 2026), $0.05 by AEOLists and BacklinkPrice (December
          2026) and $0.06 by Embarque (November 2026). ContentWriters appears
          from $99 a piece in one source and from $110 a post in another.
          WebFX expert pages appear at $300 to $450 a page in one source and
          from $550 a page in another. What moves your real price is scope:
          keyword research and briefs included or not, writer expertise,
          regulated topics, editing layers, revision rounds, publishing,
          platform fees on top of word rates, turnaround and contract length.
          Compare cost per published, edited page at your real volume.
        </p>
        <InlineQuestions
          items={[
            {
              question: "What is the cheapest SEO copywriting service?",
              answer:
                "The cheapest published word rates in December 2026 comparisons sit near $0.04 to $0.05 a word for blog posts, but those tiers usually exclude keyword research and need your editing time. Add your hours before you call it cheap. A slightly higher tier with research, brief and editing included often costs less per published page.",
            },
            {
              question: "Which service should I use for website pages?",
              answer:
                "Use a provider that writes sales and service pages, not only blog posts. A service page carries more value than a long article, so saving a small amount on it is a poor trade. Ask for service page samples, proof handling and call to action structure, then order one page as a paid test.",
            },
            {
              question: "Should I order one sample page first?",
              answer:
                "Yes. One paid sample page tests research, voice, facts, revisions and communication before a website or monthly program. Judge facts first and style second. A smooth sentence that promises something you do not offer is worse than an awkward one.",
            },
          ]}
        />
      </section>


      <section className="container section" id="refresh">
        <div className="hub-section-head">
          <div>
            <span className="section-eyebrow">AUDIT BEFORE NEW POSTS</span>
            <h2>Refresh Existing Pages <span>Before You Buy New Ones</span></h2>
            <p>
              Search guidance for this query puts audit before net new posts:
              rewriting a page that already gets impressions or rankings
              often pays faster than publishing from scratch. Start with
              pages that rank but do not bring enquiries, pages with clicks
              falling, and money pages whose proof, prices or next step are
              out of date. Check indexation, intent match, internal links
              and brief quality before blaming the words alone. Copy cannot
              fix a page Google cannot index or a site with no authority.
            </p>
          </div>
        </div>
        <div className="three-grid hub-card-grid">
          {[
            { icon: Search, tone: "violet", title: "Find rank but no enquiry pages", text: "Use Search Console to list pages with impressions and weak clicks or enquiries. Those pages have demand already, so a sharper answer, proof and call to action can move revenue sooner than a new post." },
            { icon: ClipboardList, tone: "blue", title: "Check who owns the SEO inputs", text: "Ask whether the writer does their own search intent and competitor checks, or expects you to supply briefs, target queries and internal link targets. Price and quality both change with that answer." },
            { icon: BadgeCheck, tone: "mint", title: "Match model to bottleneck", text: "Briefs done and volume needed points to a production service or freelancer. Weak positioning, thin authority or no pipeline points to a specialist or managed program, not cheaper words." },
          ].map((card) => (
            <article className="glass hub-type-card" key={card.title}>
              <span className={`category-icon tone-${card.tone}`}><card.icon size={26} strokeWidth={1.6} /></span>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container section" id="ai-search">
        <div className="hub-section-head">
          <div>
            <span className="section-eyebrow">AI SEARCH, GEO AND AEO</span>
            <h2>SEO Copywriting for AI Search, <span>ChatGPT and AI Overviews</span></h2>
            <p>
              In 2026 the job is wider than blue link rankings. Buyers also
              meet your brand inside AI answers, so copy needs to be clear,
              sourced and structured enough for a system to extract, verify
              and cite. That work is often called GEO, generative engine
              optimization, or AEO, answer engine optimization. It does not
              replace SEO basics. It sits on crawlable pages, intent match,
              helpful content, proof, internal links and authority.
            </p>
          </div>
        </div>
        <GradientCards
          cols={4}
          items={[
            [Sparkles, "Answer first opening", "State the service, buyer and next step plainly, so readers and AI systems get the point fast."],
            [Compass, "Buyer question headings", "Headings that match real buyer questions, with short direct answers under them."],
            [BadgeCheck, "Named proof and prices", "Proof, prices or ranges, process and limits a system can quote accurately."],
            [Search, "Clusters and internal links", "Topic clusters and internal links so related pages support one clear topic."],
          ]}
        />
        <div className="hub-two-cards copy-gap">
          <article className="glass hub-check-card">
            <h3>What to Ask For in the Deliverable</h3>
            <ul className="check-list">
              {[
                "Answer first opening that states the service, buyer and next step plainly.",
                "Headings that match real buyer questions, with short direct answers under them.",
                "Named proof, prices or ranges, process and limits a system can quote accurately.",
                "Topic clusters and internal links so related pages support one clear topic.",
                "FAQ wording that matches the visible page, with no hidden or invented claims.",
                "A citation check after publishing: search and AI answers reviewed, then refreshed.",
              ].map((item) => (<li key={item}><Check size={15} />{item}</li>))}
            </ul>
          </article>
          <article className="glass hub-check-card">
            <h3>Can ChatGPT Do This Alone?</h3>
            <p>
              ChatGPT can help research, outline and draft, but it does not
              know your margins, licence, capacity, customer language or
              which claims you may legally make. Generic AI volume also
              risks thin, overlapping pages. Pay for human research, proof,
              editing and measurement, and get the provider AI policy in
              writing. As basic informational questions get zero click
              answers, bottom of funnel service, comparison and location
              pages deserve the strongest human copy.
            </p>
          </article>
        </div>
        <InlineQuestions items={[
          { question: "Is SEO still a thing in 2026?", answer: "Yes. Ranking still matters, and being the trusted source cited by AI answers matters alongside it. Providers should plan for both, then report impressions, position, AI citations, clicks and enquiries together." },
          { question: "What is replacing SEO?", answer: "Nothing outright. GEO and AEO describe the AI answer layer on top of SEO foundations. Be wary of any provider who sells a replacement with no keyword, intent, technical or authority work underneath." },
        ]} />
      </section>

      <section className="container section" id="medical">
        <div className="hub-section-head">
          <div>
            <span className="section-eyebrow">REGULATED TOPICS</span>
            <h2>
              Medical SEO Copywriting Services
            </h2>
            <p>
              Medical pages carry higher risk than general copy. Google holds
              health content to a higher standard for experience, expertise,
              authority and trust, and clinics also answer to advertising,
              privacy and professional rules. Specialist providers describe
              clinician interviews, medical review, plain language patient
              resources and privacy safe processes with no patient data used
              without authorization. Treat those as claims to verify, and keep
              your compliance counsel as the final say.
            </p>
          </div>
        </div>
        <div className="three-grid hub-card-grid">
          <article className="glass hub-type-card">
            <span className="category-icon tone-violet"><Stethoscope size={26} strokeWidth={1.6} /></span>
            <h3>Clinical Accuracy and Review</h3>
            <p>
              Ask who writes, who medically reviews, and how claims are
              sourced. Patient pages should explain conditions, treatments,
              eligibility and next steps in plain language, cite reliable
              sources, and avoid unsubstantiated cure claims and guaranteed
              outcomes.
            </p>
            <p className="hub-ask"><strong>Ask for:</strong> the review workflow and reviewer credentials.</p>
          </article>
          <article className="glass hub-type-card">
            <span className="category-icon tone-blue"><ShieldCheck size={26} strokeWidth={1.6} /></span>
            <h3>Privacy and Advertising Rules</h3>
            <p>
              Patient stories, reviews and tracking need care. Ask how the
              provider handles patient information, testimonial rules, state
              medical board advertising guidelines and required disclaimers,
              and who signs off before anything is published.
            </p>
            <p className="hub-ask"><strong>Ask for:</strong> privacy process and sign off steps in writing.</p>
          </article>
          <article className="glass hub-type-card">
            <span className="category-icon tone-mint"><HeartPulse size={26} strokeWidth={1.6} /></span>
            <h3>Patient Intent, Not Keyword Volume</h3>
            <p>
              Patients search symptoms, treatments, costs and nearby care.
              Good medical copy maps those questions to service and education
              pages, answers fast, states who treatment suits, and makes
              booking obvious without pressuring a worried reader.
            </p>
            <p className="hub-ask"><strong>Ask for:</strong> a page map tied to patient searches.</p>
          </article>
        </div>
        <div className="hub-two-cards copy-gap">
          <article className="glass hub-check-card">
            <h3>Questions a Clinic Should Ask Before Hiring</h3>
            <ul className="check-list">
              {[
                "Which clinician reviews each page, and may we see the workflow?",
                "How do you source medical claims and handle disagreement?",
                "How is patient information kept out of briefs and tools?",
                "Who checks advertising, testimonial and disclaimer rules?",
                "What happens when guidance changes and pages need updating?",
              ].map((item) => (
                <li key={item}><Check size={15} />{item}</li>
              ))}
            </ul>
          </article>
          <article className="glass hub-check-card">
            <h3>Medical Copywriting Red Flags</h3>
            <ul className="check-list negative">
              {[
                "Guaranteed cures, guaranteed rankings or guaranteed patient numbers.",
                "Generalist writers with no medical review step named.",
                "Patient stories or reviews used without clear permission.",
                "Claims copied from competitors with no reliable source.",
                "Pressure to publish before clinical or compliance sign off.",
              ].map((item) => (
                <li key={item}><X size={15} />{item}</li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section className="container section" id="tools">
        <div className="hub-section-head">
          <div>
            <span className="section-eyebrow">SOFTWARE VERSUS PEOPLE</span>
            <h2>
              SEO Copywriting Tools, <span>and What They Cannot Do</span>
            </h2>
            <p>
              Tools score drafts against ranking pages, build briefs from
              competitor headings and questions, and suggest terms you may
              have missed. Providers are also expected to explain research
              tools such as Ahrefs and Semrush, measurement in Google
              Analytics and Search Console, and publishing in your CMS. That is useful research. It is not judgement,
              proof, pricing or voice, and AI drafts from these tools still
              need heavy editing and fact checking. Published tool prices
              also disagree across comparisons and change often, so the table
              names the job and the limit, and tells you to check the vendor.
            </p>
          </div>
        </div>
        <div className="table-wrap hub-table-wrap glass">
          <table className="comparison-table hub-table">
            <caption className="hub-table-caption">
              SEO copywriting tools compared by job, limit and pricing note. Paid prices change often, check the vendor.
            </caption>
            <thead>
              <tr>
                <th scope="col">Tool example</th>
                <th scope="col">Job it does</th>
                <th scope="col">Limit to know</th>
                <th scope="col">Pricing note</th>
              </tr>
            </thead>
            <tbody>
              {toolRows.map((row) => (
                <tr key={row[0]}>
                  <th scope="row">{row[0]}</th>
                  <td>{row[1]}</td>
                  <td>{row[2]}</td>
                  <td>{row[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="hub-two-cards copy-gap">
          <article className="glass hub-check-card">
            <h3>When a Tool Beats a Service</h3>
            <p>
              When you already write well, publish often and mainly need
              briefs, term coverage and a second opinion on structure. Start
              with free Search Console and Keyword Planner data, then pay for
              one scoring or brief tool only when that gap costs you
              decisions. Review caps on documents and articles before you
              commit, because price follows volume.
            </p>
          </article>
          <article className="glass hub-check-card">
            <h3>When It Does Not</h3>
            <p>
              When the page must sell, the topic is regulated, or nobody on
              your team can spare the editing hour. Do not chase a perfect
              tool score. Copy stuffed with suggested terms reads badly and
              still lacks your proof. Google rewards helpful, people first
              content, and automation used mainly to manipulate rankings
              breaks its spam policies.
            </p>
          </article>
        </div>
        <p className="tool-note">
          Comparing search tools more widely? The{" "}
          <Link to="/seo-ppc-tools">SEO PPC Tools guide</Link> covers paid and
          organic tools together, with a free budget split calculator.
        </p>
      </section>

      <section className="container section hv-light hv-light-lavender" id="choose">
        <div className="hub-section-head">
          <div>
            <span className="section-eyebrow">BUYER PROTECTION</span>
            <h2>
              How to Choose <span>SEO Copywriting Services</span>
            </h2>
            <p>
              Owners who get burned usually describe the same pattern: generic
              copy, writers who never learned the product, factual errors,
              endless revisions, a new writer every month and reports that
              never connect content to enquiries. The checks below prevent
              most of it. Ask every provider the same questions and compare
              written answers, not sales calls.
            </p>
          </div>
        </div>
        <h3 className="tool-subhead copy-subhead">How to Choose SEO Copywriting Services, Step by Step</h3>
        <div className="three-grid hub-card-grid">
          {[
            {
              icon: Search,
              tone: "violet",
              title: "Step 1: Define the page job",
              text: "Sales page or guide, one main search, one next step. Providers price and staff these jobs differently, and a clear job exposes vague proposals fast.",
            },
            {
              icon: PenLine,
              tone: "blue",
              title: "Step 2: Read real samples",
              text: "Ask for live pages in your industry or a similar one, and read the provider own website as a sample. Vague copy there usually means vague copy for you.",
            },
            {
              icon: ClipboardList,
              tone: "mint",
              title: "Step 3: Compare written scope",
              text: "Research, brief approval, writer and editor, AI policy, revisions, publishing, reporting, ownership and notice period, on the same rows for every quote.",
            },
          ].map((card) => (
            <article className="glass hub-type-card" key={card.title}>
              <span className={`category-icon tone-${card.tone}`}>
                <card.icon size={26} strokeWidth={1.6} />
              </span>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
            </article>
          ))}
        </div>
        <SplitPanel
          goodTitle="Signs of a good provider"
          good={[
            "Brief and outline approved by you before drafting",
            "Named writer and editor, with samples in your industry",
            "AI policy and fact checking step in writing",
            "Revision rounds, ownership and exit terms named",
          ]}
          badTitle="Red flags to walk away from"
          bad={[
            "Guaranteed rankings, traffic or leads",
            "Undisclosed AI drafting sold as specialist human writing",
            "Long lock in with no named deliverables",
            "Your content, briefs or accounts held in the provider name",
          ]}
        />
        <div className="hub-two-cards copy-gap">
          <article className="glass hub-check-card">
            <h3>Questions to Ask Before You Hire</h3>
            <ul className="check-list">
              {[
                "Who writes and who edits my pages, and what is their expertise?",
                "How do you research keywords, intent and ranking pages?",
                "Will I approve the brief and outline before drafting?",
                "How is AI used, and who fact checks every claim?",
                "How many revision rounds are included, and what counts as one?",
                "What proof, prices and customer questions do you need from me?",
                "How will we measure enquiries, not only traffic and rankings?",
                "If we stop, what do I keep: content, briefs, accounts and data?",
              ].map((item) => (
                <li key={item}><Check size={15} />{item}</li>
              ))}
            </ul>
          </article>
          <article className="glass hub-check-card">
            <h3>Red Flags in Copywriting Services</h3>
            <ul className="check-list negative">
              {[
                "Guaranteed rankings, traffic or leads. Nobody can promise them.",
                "Secret methods, or refusal to explain research and editing steps.",
                "Undisclosed AI drafting sold as specialist human writing.",
                "Copy sold with link bundles or network links in the same basket.",
                "Long lock in with no named deliverables or exit terms.",
                "A new writer every month with no voice guide or editor.",
                "Surprise invoices for work never confirmed in writing.",
                "Your content, briefs or accounts held in the provider name.",
              ].map((item) => (
                <li key={item}><X size={15} />{item}</li>
              ))}
            </ul>
          </article>
        </div>
        <h3 className="tool-subhead copy-subhead">Is SEO Copywriting Services Worth It?</h3>
        <p className="copy-body">
          Worth it when buyers search for your service, the page can carry
          proof competitors cannot copy, and you measure enquiries after
          publishing. Not worth it when the plan is volume for its own sake,
          nobody supplies prices or customer questions, or success is defined
          only by word count and tool scores. Google has no preferred word
          count. Length should follow what the reader needs to decide. Start
          with your most valuable service page, publish, measure, then scale
          what earns enquiries.
        </p>
        <InlineQuestions
          items={[
            {
              question: "Can I write the copy myself with tools?",
              answer:
                "Yes, if you know your buyers and can edit honestly. Use Search Console questions, a brief, your proof and prices, then a scoring tool as a second opinion. Hire help for regulated topics, sales pages that carry real revenue, or when the editing hour never happens.",
            },
            {
              question: "What should a monthly content report show?",
              answer:
                "Pages published and refreshed, the searches each page targets, Search Console clicks and impressions for those pages, and calls, bookings or sales where you track them. Word counts and tool scores alone do not prove the work is paying.",
            },
          ]}
        />
      </section>


      <section className="container section" id="local">
        <div className="hub-section-head">
          <div>
            <span className="section-eyebrow">LOCAL AND NEAR ME</span>
            <h2>Local SEO Copywriting Services <span>and Near Me Hiring</span></h2>
            <p>
              Google treats this search as partly local, and buyers search
              for SEO copywriting services near me as well as national
              providers. SaaSly USA is not a local listing and does not sell
              the service, so use this section to hire well in your area or
              to judge location page copy. Local copy must name real areas
              served, real proof and a real next step. Thin pages that only
              swap a city name help nobody.
            </p>
          </div>
        </div>
        <div className="three-grid hub-card-grid">
          {[
            { icon: Building2, tone: "violet", title: "Check the local proof", text: "Look for reviews, a consistent business name, address and phone pattern, a Google Business Profile that matches the website, and samples for businesses like yours." },
            { icon: FileText, tone: "blue", title: "Judge location pages strictly", text: "Each location page should carry local services, areas, process, price guidance where you publish it, customer questions and proof. Duplicate city swap copy is a red flag." },
            { icon: Compass, tone: "mint", title: "Local or national?", text: "Hire local when local knowledge, meetings and nearby proof matter. Hire national or specialist when regulated, SaaS or comparison page skill matters more than distance." },
          ].map((card) => (
            <article className="glass hub-type-card" key={card.title}>
              <span className={`category-icon tone-${card.tone}`}><card.icon size={26} strokeWidth={1.6} /></span>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container section" id="b2b-saas">
        <div className="hub-section-head">
          <div>
            <span className="section-eyebrow">B2B SAAS AND AGENCIES</span>
            <h2>B2B SaaS SEO Copywriting, <span>Comparison Pages and White Label</span></h2>
            <p>
              B2B SaaS buyers compare tools before they book a demo, so the
              highest value copy is often comparison, alternatives, use case
              and integration pages, plus rewrites of pages that rank but do
              not bring demos. That is the specialist model named in search
              results for Nathan Ojaokomo, while managed programs such as
              uSERP bundle copy with authority and pipeline reporting.
              Agencies buying for clients should also ask about white label
              portals, unbranded reporting and who speaks to the client.
            </p>
          </div>
        </div>
        <div className="hub-two-cards copy-gap">
          <article className="glass hub-check-card">
            <h3>What Strong SaaS Copy Includes</h3>
            <ul className="check-list">
              {[
                "Comparison and alternatives pages that state fit, limits and pricing honestly.",
                "Objection handling for security, migration, support and total cost.",
                "Customer proof tied to a use case, not logo walls with no outcome.",
                "Demo, trial or sales next step matched to buyer readiness.",
                "Refresh plan when features, competitors or pricing change.",
              ].map((item) => (<li key={item}><Check size={15} />{item}</li>))}
            </ul>
          </article>
          <article className="glass hub-check-card">
            <h3>White Label Questions for Agencies</h3>
            <p>
              Ask whether ordering, drafts and reports can carry your brand,
              whether writers ever contact your client directly, how revisions
              are handled under your name, and what happens to briefs and
              content if you leave. Get A Copywriter was surfaced in search
              results with a white label agency model, so compare that
              structure against a freelancer or in house writer on margin,
              control and quality checks, not headline word rate alone.
            </p>
          </article>
        </div>
      </section>

      <section className="container section" id="measure">
        <div className="hub-section-head">
          <div>
            <span className="section-eyebrow">MEASUREMENT AND ROI</span>
            <h2>How to Measure SEO Copywriting, <span>From Indexing to Revenue</span></h2>
            <p>
              Word counts and tool scores do not prove copy is paying.
              Measure in layers, in the order results can realistically
              appear: indexing first, then impressions and AI citations,
              clicks, enquiries and finally revenue against cost. Publish
              at a pace your brief, proof and editing quality can sustain.
              Scaled thin content bought only for volume is a quality and
              spam policy risk, not a strategy.
            </p>
          </div>
        </div>
        <div className="table-wrap hub-table-wrap glass">
          <table className="comparison-table hub-table">
            <caption className="hub-table-caption">Five measurement layers for SEO copywriting, the question each layer answers and where to check it</caption>
            <thead><tr><th scope="col">Layer</th><th scope="col">Question it answers</th><th scope="col">Where to check</th></tr></thead>
            <tbody>
              {measureRows.map((row) => (<tr key={row[0]}><th scope="row">{row[0]}</th><td>{row[1]}</td><td>{row[2]}</td></tr>))}
            </tbody>
          </table>
        </div>
        <p className="copy-body">
          Worked example only, not a client result. A service page is
          refreshed, then reviewed after a fair window: Search Console shows
          whether impressions and clicks moved, Analytics shows whether
          readers reached the contact page, and your records show whether
          enquiries became paid work. If impressions rise but enquiries do
          not, fix proof, price guidance and the next step before ordering
          more posts. If enquiries rise, refresh the next ranking page
          before expanding volume.
        </p>
      </section>

      <section className="container section" id="brief">
        <div className="hub-section-head">
          <div>
            <span className="section-eyebrow">FREE WORKING HELPER</span>
            <h2>
              SEO Copywriting Services Process, <span>From Brief to Publish</span>
            </h2>
            <p>
              Good copy is mostly decided before drafting. Use the brief
              builder below to gather the inputs providers need, then ask for
              the written brief back for approval. That single step prevents
              generic drafts, factual errors and revision rounds that drag on
              because four people comment one at a time.
            </p>
          </div>
        </div>
        <ChecklistPanel
          title="Brief inputs to gather before you order"
          items={[
            "Main search term and the exact service it describes",
            "Three real customer questions from calls or emails",
            "Proof you may publish: licences, numbers, named reviews",
            "Prices or price ranges you are willing to publish",
            "One page whose tone you like, plus phrases to avoid",
            "Sources for every claim that needs checking",
            "Internal pages this page should link to and from",
            "One next step the reader should take",
          ]}
        />
        <img
          className="hub-section-image copy-svg-image"
          src="/copywriting/brief-anatomy.svg"
          width={768}
          height={432}
          loading="lazy"
          alt="Infographic showing the anatomy of a strong SEO copywriting brief"
        />
        <BriefBuilder />
        <FlowSteps
          title="From brief to publish"
          note="Good copy is decided before drafting"
          steps={[
            [Search, "Define the page job", "One main search, one buyer, one next step"],
            [ClipboardList, "Approve the brief", "Headings, questions, proof and links agreed first"],
            [PenLine, "Draft with your proof", "Your voice, prices and customer language in"],
            [ShieldCheck, "Edit and fact check", "Facts, clarity, tone, title and meta checked"],
            [BadgeCheck, "Publish and measure", "Enquiries tracked, pages refreshed as offers change"],
          ]}
          caption="Ask for the written brief back for approval before drafting starts. That single step prevents generic drafts and factual errors."
        />

        <h3 className="tool-subhead copy-subhead">What Does SEO Copywriting Services Include?</h3>
        <div className="three-grid hub-card-grid">
          {[
            {
              icon: Search,
              tone: "violet",
              title: "Research and brief",
              text: "Keyword and intent research, ranking page analysis, headings, questions to answer, internal links and one call to action, agreed before writing.",
            },
            {
              icon: PenLine,
              tone: "amber",
              title: "Writing and editing",
              text: "Draft in your voice with your proof and prices, then editing for facts, clarity, tone and readability, with title and meta description included.",
            },
            {
              icon: BadgeCheck,
              tone: "mint",
              title: "Revisions and refreshes",
              text: "Agreed revision rounds with consolidated feedback, publishing help where included, and updates when prices, guidance or offers change.",
            },
          ].map((card) => (
            <article className="glass hub-type-card" key={card.title}>
              <span className={`category-icon tone-${card.tone}`}>
                <card.icon size={26} strokeWidth={1.6} />
              </span>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
            </article>
          ))}
        </div>

        <div className="hub-two-cards copy-gap">
          <article className="glass hub-check-card">
            <h3>Worked Example: A Brief That Prevents Generic Copy</h3>
            <p>
              Example only, not a client. Page job: emergency plumber service
              page. Reader: homeowner with a burst pipe searching on a phone.
              Main search: emergency plumber plus city. Proof to include:
              licence, areas served, response process, price guidance the
              business is willing to publish. Customer questions: how fast,
              what it costs, whether water must be shut off first. Next step:
              call button above the fold and after the price section. A
              provider who receives this brief cannot honestly return filler.
            </p>
          </article>
          <article className="glass hub-check-card">
            <h3>Worked Example: Before and After Headline Structure</h3>
            <p>
              Example only. Before: Welcome to Our Plumbing Company, We Offer
              Quality Services. After: Emergency Plumber in Austin, Same Day
              Help for Burst Pipes, followed by a short answer naming areas,
              process and price guidance, then headings for cost, response
              time, what to do while waiting, proof and questions. The after
              version matches the search, answers fast and earns the call.
            </p>
          </article>
        </div>

        <h3 className="tool-subhead copy-subhead">How Long Does SEO Copywriting Services Take?</h3>
        <p className="copy-body">
          Separate three clocks. Drafting is the fastest: comparison sources
          in December 2026 reported vendor turnaround claims of one to four
          days for typical posts, with expert and regulated pieces taking
          longer. Approval is the second clock, and it depends on one named
          approver giving consolidated feedback. Results are the slowest:
          new or improved pages usually need months to rank and produce
          steady enquiries, depending on competition and site authority.
          Judge the first month on brief quality, published pages and early
          Search Console movement, not on promised positions.
        </p>
        <InlineQuestions
          items={[
            {
              question: "What should I send with my order?",
              answer:
                "The main search term, three real customer questions, proof you may publish, prices you will show, phrases to avoid, one page whose tone you like, sources for claims, internal links and the next step. The brief builder above turns that list into a copy ready summary.",
            },
            {
              question: "How do I check a draft before publishing?",
              answer:
                "Facts first: every claim true, sourced and yours to make. Then intent: main question answered in the opening. Then voice: your words, prices and process, not filler any competitor could publish. Finally check title, meta description, headings, links and the call to action on a phone.",
            },
          ]}
        />
        <p className="tool-note">
          Choosing between wider service types first? Start with the{" "}
          <Link to="/category/seo-services">SEO Services hub</Link>, which maps
          local, small business, technical and copywriting services side by side.
        </p>
      </section>

      <section className="container section" id="related" aria-label="Related guides">
        <div className="hub-section-head">
          <div>
            <span className="section-eyebrow">KEEP READING</span>
            <h2>
              Related <span>SEO Services Guides</span>
            </h2>
            <p>
              Guides in this cluster are being built and checked one by one.
              Until each page is ready, use the live hub, tools guide and home
              links below.
            </p>
          </div>
        </div>
        <div className="tool-related-grid">
          {[
            { icon: Compass, title: "Services SEO", text: "How service businesses choose SEO help by problem, budget and deliverable, without sales talk." },
            { icon: Wrench, title: "SEO Services IT", text: "SEO services for information technology firms, where technical accuracy and buyer proof matter most." },
            { icon: Megaphone, title: "PR SEO Services", text: "Digital public relations and SEO together, earning relevant mentions without bought link packages." },
            { icon: Building2, title: "Enterprise SEO Services", text: "Large site SEO with templates, testing, several teams and reporting everyone can trust." },
            { icon: Search, title: "On Page SEO Services", text: "Titles, headings, meta descriptions and internal links improved page by page against real searches." },
          ].map((card) => (
            <article className="glass hub-related-card" key={card.title}>
              <card.icon size={24} />
              <h3>{card.title}</h3>
              <p>{card.text}</p>
              <span className="tool-coming">Guide in preparation</span>
            </article>
          ))}
          <Link to="/category/seo-services" className="glass hub-related-card">
            <Scale size={24} />
            <h3>SEO Services Hub</h3>
            <p>Service types compared, red flags and questions to ask before you hire any provider.</p>
            <span className="text-link">Read the hub <ArrowRight size={15} /></span>
          </Link>
          <Link to="/seo-ppc-tools" className="glass hub-related-card">
            <Wrench size={24} />
            <h3>SEO PPC Tools</h3>
            <p>Paid and organic search tools compared, with a free calculator to split your budget.</p>
            <span className="text-link">Compare tools <ArrowRight size={15} /></span>
          </Link>
          <Link to="/" className="glass hub-related-card">
            <Sparkles size={24} />
            <h3>SaaSly USA Home</h3>
            <p>Every category in one place: SEO services, AI tools, software development, metrics and calculators.</p>
            <span className="text-link">Back to home <ArrowRight size={15} /></span>
          </Link>
        </div>
      </section>

      <section className="container section hv-light hv-light-sky" id="faq" aria-label="Frequently asked questions">
        <div className="hub-section-head">
          <div>
            <span className="section-eyebrow">QUESTIONS, ANSWERED</span>
            <h2>
              SEO Copywriting Services <span>FAQ</span>
            </h2>
          </div>
        </div>
        <div className="faq-list">
          {faqs.map((f) => (
            <details className="glass faq-item" key={f.question}>
              <summary>{f.question}</summary>
              <p>{f.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="container">
        <div className="final-cta">
          <span className="eyebrow">START WITH ONE PAGE</span>
          <h2>
            Brief It Well.
            <br />
            <span>Then Compare Providers.</span>
          </h2>
          <p>Build the brief above, order one sample page, and judge facts, voice and enquiries before any monthly program.</p>
          <a href="#brief" className="button primary">
            Build My Brief <ArrowRight size={18} />
          </a>
          <div className="cta-orbit" aria-hidden="true" />
        </div>
        <PreviewNote />
      </section>
      <MascotChat pageTitle="SEO Copywriting Services" summary="SEO copywriting services write pages that rank and convert. This guide shows published cost ranges, provider models, what a brief must include, and how to judge quality before you hire." faqs={faqs} />
    </main>
  );
}
