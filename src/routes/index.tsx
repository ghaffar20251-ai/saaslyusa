import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Play,
  ShieldCheck,
  BadgeCheck,
  Compass,
  Flag,
  Check,
  Sparkles,
  Search,
  Bot,
  Code2,
  TrendingUp,
  Wrench,
  Calculator,
  Briefcase,
  BookOpen,
} from "lucide-react";
import { SampleHero } from "@/components/saasly/hero";
import { MascotChat, PageTools } from "@/components/saasly/value-stack";
import { BenefitsSplit, BuildRoadmap, CardVisual, ChooseChecklist, ChooseDecision, CloudStack, ContractPanel, HowItWorksFlow, ImageBand, ImportanceBand, IncomeChart, IncomeInfographic, LifecycleInfographic, MetricsDashboard, MetricsInfographic, MistakeCards, PricingBars, PricingInfographic, ProductCarousel, RenewalPanel, RentVsOwn, TypesDonut } from "@/components/saasly/home-visuals";
import { PreviewNote, SearchBar } from "@/components/saasly/site";
import { faqSchema, jsonLdScript, pageHead, siteUrl } from "@/lib/catalog";

// Home primary keyword: saas (Sayyed decision 26 Dec 2026).
// Evidence: serp/serp-saas-home-capture.md. Internal counts never in copy.
const categories = [
  {
    icon: Search,
    tone: "violet",
    name: "SEO Services",
    href: "/category/seo-services", action: "Explore SEO services types, cost and AI search",
    text: "Local, technical and industry SEO services, with United States cost ranges, AI search visibility and what to check before you hire.",
  },
  {
    icon: Bot,
    tone: "lavender",
    name: "AI Tools & Services",
    action: "Match the tool to one clear job first",
    text: "AI tools and automation services for business teams, with plain notes on use cases, limits and pricing checks.",
  },
  {
    icon: Code2,
    tone: "blue",
    name: "Software Development Services",
    action: "Judge scope, ownership and support",
    text: "Custom software, SaaS product and CRM implementation services, and how to judge a development partner.",
  },
  {
    icon: TrendingUp,
    tone: "amber",
    name: "SaaS Revenue & Metrics",
    href: "/marginal-revenue-formula", action: "Start with the marginal revenue formula",
    text: "ARR, deferred revenue and marginal revenue, defined with formulas and worked examples you can check.",
  },
  {
    icon: Wrench,
    tone: "pink",
    name: "SEO Tools",
    href: "/seo-ppc-tools", action: "Start with SEO PPC tools compared",
    text: "SEO tools by job: audits, rank tracking, keyword research and reporting, with free and paid options compared.",
  },
  {
    icon: Calculator,
    tone: "mint",
    name: "Calculators & Templates",
    action: "Check the formula behind every result",
    text: "Free calculators and templates, including CPM, eBay fee and PC bottleneck calculators and a one pager template.",
  },
];

const faqs = [
  { question: "What is a SaaS in simple terms?", answer: "SaaS is software you rent over the internet. Instead of installing a program and owning a copy, you sign in through a browser or app while the provider runs the servers, updates and backups. You pay a subscription, usually monthly or yearly, and stop paying when you stop using it." },
  { question: "What are examples of SaaS?", answer: "Google Workspace and Microsoft 365 for email and documents, Slack and Microsoft Teams for team chat, Zoom for meetings, Salesforce and HubSpot for customer records and sales, Zendesk for support tickets, and Dropbox for file storage. Each runs on the provider cloud and is sold by subscription." },
  { question: "Is Netflix a SaaS?", answer: "Netflix is usually described as a streaming service built on cloud software rather than business SaaS. It delivers video over the internet by subscription, which is the same delivery idea, but it sells entertainment to consumers, not software tools to teams. The label depends on whether you mean the model or the business category." },
  { question: "Is ChatGPT considered SaaS?", answer: "ChatGPT is delivered like SaaS: you access it over the internet, the provider runs the models and servers, and paid plans are subscriptions. It is also an AI product, so many lists file it under AI tools first. Both labels can be true at once." },
  { question: "What is the most used SaaS?", answer: "There is no single verified winner across every category. Microsoft 365 and Google Workspace are among the most widely used for work, while Salesforce leads customer relationship management software. Judge most used by category, because email, meetings, sales and support each have different leaders." },
  { question: "Who is the biggest SaaS company?", answer: "By business software focus, Salesforce is the name most often cited as the largest pure SaaS company. Microsoft and Google are larger companies overall, with SaaS products such as Microsoft 365 and Google Workspace inside much wider businesses. The answer depends on pure SaaS revenue versus total company size." },
  { question: "Is Gmail a PaaS or SaaS?", answer: "Gmail is SaaS. It is a finished email application you use over the internet, hosted and maintained by Google. PaaS is different: it gives developers a platform to build and deploy their own applications, such as Google App Engine." },
  { question: "Is Google a SaaS or PaaS?", answer: "Google offers both. Google Workspace, Gmail and Google Drive are SaaS products. Google Cloud services such as App Engine are PaaS, because developers build on them. The company is not one model; each product fits a different layer." },
  { question: "Is YouTube a SaaS or PaaS?", answer: "YouTube is a consumer video platform delivered over the internet, closer to a streaming service than business SaaS, and it is not PaaS because you do not build applications on it. Creators upload content, viewers watch, and Google runs the platform." },
  { question: "Is Spotify a SaaS?", answer: "Spotify uses the subscription delivery model, with music streamed from provider servers to your devices. Like Netflix, it is consumer entertainment rather than business software, so SaaS lists for companies usually leave it out even though the delivery idea matches." },
  { question: "What are SaaS used for?", answer: "Businesses use SaaS for email and documents, team chat and meetings, customer records, marketing, support tickets, accounting, payroll, project work and file storage. The point is the same each time: ready software, no servers to run, updates handled by the provider." },
  { question: "What are the top 10 SaaS products?", answer: "A practical top ten by job: Microsoft 365, Google Workspace, Slack, Zoom, Salesforce, HubSpot, Zendesk, Dropbox, Shopify and QuickBooks Online. That is a coverage list, not a rating. The right product depends on the job, team size, integrations and total cost at your usage level." },
  { question: "Does SaaS need coding?", answer: "Using SaaS needs no coding. Building a SaaS product does, unless you assemble it from no-code tools, and even then payments, accounts, security and support need care. Most small businesses should buy proven SaaS first and build only what makes them different." },
  { question: "Do I need an LLC for a SaaS?", answer: "You can start selling software as a sole proprietor in many US states, but an LLC can separate business and personal liability and makes banking, contracts and taxes cleaner. Rules vary by state and situation, so check with a local accountant or attorney before you take paying customers." },
  { question: "What skills are needed for SaaS?", answer: "For buyers, the skills are choosing well: naming the job, comparing scope and total cost, checking data export and security, and managing renewals. For builders, product, engineering, support, sales and retention matter most, because subscription revenue only continues while customers stay." },
  { question: "What is replacing SaaS?", answer: "Nothing has replaced SaaS outright. AI agents and AI features inside existing products are changing how software is used and priced, and some work is shifting from seats to usage. The subscription cloud model itself remains the default way business software is delivered." },
  { question: "Why is SaaS declining?", answer: "Headlines about decline usually mean slower growth, tighter budgets and AI pressure on seat-based pricing, not disappearance. Businesses are cutting overlapping tools and questioning renewals. Useful SaaS with clear value keeps customers; shelfware gets cancelled first." },
  { question: "Does SaaSly USA sell software or services?", answer: "No. SaaSly USA publishes independent guides to SaaS, AI tools, SEO services, software development and SaaS metrics. Where a page links to a vendor or provider, the relationship is disclosed on that page, and sponsored content is labelled." },
];

export const Route = createFileRoute("/")({
  head: () => ({
    ...pageHead(
      "SaaS: Examples, Pricing and Top Products 2027",
      "What SaaS means, how it works, real examples, pricing models, benefits, SaaS vs PaaS vs IaaS and top products, explained for US businesses in 2027.",
      "/",
    ),
    scripts: [
      jsonLdScript({ "@context": "https://schema.org", "@type": "Organization", name: "SaaSly USA", url: siteUrl, logo: `${siteUrl}/favicon.svg` }),
      jsonLdScript({ "@context": "https://schema.org", "@type": "WebSite", name: "SaaSly USA", url: siteUrl }),
      jsonLdScript(faqSchema(faqs)),
      jsonLdScript({
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "SaaSly USA categories",
        itemListElement: categories.map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: c.name,
        })),
      }),
    ],
  }),
  component: Index,
});
function Index() {
  return (
    <main className="home-vivid">
      <SampleHero
        eyebrow="Software as a Service, Explained Plainly"
        title={<>SaaS</>}
        subcopy={<>Software as a service means renting ready software over the internet.<br className="desktop-break" /> Examples, pricing, benefits and top products for US businesses.</>}
        primary={{ label: "What Is SaaS?", href: "#what-is-saas" }}
        secondary={{ label: "How We Review", href: "/how-we-review", icon: <Play size={15} /> }}
        trust={["Independent insights", "US business focused", "Disclosure before affiliate links"]}
        caption="Rent the software. Skip the servers."
        chip={{ label: "SaaS meaning", detail: "Software as a service, hosted for you" }}
      />
      <PageTools title="SaaS" summary="SaaS is software you rent over the internet instead of installing and owning it. The provider hosts the application, maintains the servers, ships updates and keeps your data available in a browser or app, usually for a monthly or yearly subscription." pdfHref="/pdf/saas-guide.pdf" pdfLabel="Free PDF: SaaS Guide" />
      <div className="container search-wrap">
        <SearchBar />
        <div className="search-suggestions">
          <span>Popular searches:</span>
          <Link to="/category/seo-services">SEO services</Link>
          <Link to="/seo-ppc-tools">SEO PPC tools</Link>
          <Link to="/marginal-revenue-formula">
            Marginal revenue formula <ArrowRight size={12} />
          </Link>
        </div>
      </div>

      <section className="container section" id="what-is-saas" aria-label="What is SaaS">
        <div className="section-heading"><div>
          <span className="section-eyebrow">THE SHORT ANSWER</span>
          <h2>What is SaaS? <span>SaaS meaning in business.</span></h2>
          <p>SaaS, short for software as a service, is software you rent over the internet instead of installing and owning it. The provider hosts the application, maintains the servers, ships updates and keeps your data available in a browser or app, usually for a monthly or yearly subscription. Google Workspace, Microsoft 365, Slack, Salesforce and Zoom are SaaS.</p>
          <p>The meaning in business is a shift in who carries the work. With installed software, your company bought licences, ran servers and paid someone to patch, back up and upgrade everything. With SaaS, that burden moves to the provider, and your cost moves from a large upfront purchase to a predictable operating expense. That is why finance teams like it: the bill is monthly, the software is always the current version, and a new hire can be working in the same tools on day one, from any location.</p>
          <p>The model grew out of the early application service providers of the late 1990s, then took off as broadband, browsers and cloud infrastructure matured. Salesforce showed that serious business software, customer records, could live entirely on the web. Google Apps and later Microsoft 365 moved email and documents the same way. Today the pattern covers almost every office job, and the question for a US business is rarely whether to use SaaS, but which products, at what total cost, with what exit plan if a vendor changes terms.</p>
        </div></div>
        <ImageBand src="/home/team-dashboards.webp" alt="Business team using SaaS dashboards on laptops in a twilight office" title="Ready software, working on day one" text="Email, documents, sales and support run in the browser while the provider handles servers, updates and backups." chips={["No servers to run", "Updates handled", "Work anywhere"]} />
        <RentVsOwn />
        <div className="hub-inline-questions">
          {[
            ["What is a SaaS in simple terms?", "Think of it like renting a furnished office instead of building one. You sign in, do your work and pay monthly, while the provider handles the building, repairs and upgrades behind the scenes."],
            ["What are SaaS used for?", "Email and documents, team chat, meetings, customer records, marketing, support, accounting, payroll, projects and file storage. If a team job runs in a browser by subscription, it is probably SaaS."],
            ["Is Gmail a PaaS or SaaS?", "Gmail is SaaS, a finished application hosted by Google. PaaS gives developers a platform to build their own applications. Different layer, different job."],
          ].map(([q, a]) => (
            <details className="glass hub-inline-question" key={q}><summary>{q}</summary><p>{a}</p></details>
          ))}
        </div>
      </section>
      <section className="container section" aria-label="How SaaS works">
        <div className="section-heading"><div>
          <span className="section-eyebrow">HOW SAAS WORKS</span>
          <h2>How SaaS works: <span>cloud hosting and multi-tenancy.</span></h2>
          <p>The provider runs one application on its cloud servers and serves many customers from it. That shared model is called multi-tenancy: your team signs in to its own workspace, your data stays separate from other customers, and everyone gets the same updates at the same time. You need a browser or app and an internet connection, not a server room.</p>
          <p>Ongoing management sits with the provider: security patches, backups, uptime and new features arrive without an upgrade project on your side. Your job shifts to choosing well, setting permissions, connecting tools and reviewing renewals.</p>
          <p>In practice it runs in five steps. First, you create an account and a workspace for your company. Second, you invite users and set roles, so an owner, an admin and a normal user each see only what they should. Third, you connect the tools you already use, such as email, payments or your customer list, through built-in integrations. Fourth, your team works in the browser or mobile app while the provider stores the data, runs backups and watches uptime. Fifth, you review usage before each renewal, remove seats nobody opens, and export your data regularly so leaving stays possible.</p>
          <p>Multi-tenancy is what makes the price work. One application serves thousands of companies at once, with each company data kept logically separate. The provider spreads server, security and development costs across all of them, which is why a small business can rent software that once needed an IT department. The trade-off is shared limits: you configure the product, you do not rewrite it.</p>
        </div></div>
        <HowItWorksFlow />
        <ImageBand flip src="/home/remote-collaboration.webp" alt="Remote team meeting, chat and calendar tools on one screen" title="One workspace, every location" text="Chat, meetings, files and calendars stay in sync because everyone signs in to the same hosted application." chips={["Multi-tenancy", "Roles and permissions", "Same live version"]} />
        <LifecycleInfographic />
      </section>
      <section className="container section hv-light hv-light-lavender" aria-label="SaaS examples">
        <div className="section-heading"><div>
          <span className="section-eyebrow">SAAS EXAMPLES</span>
          <h2>SaaS examples <span>by job.</span></h2>
          <p>Real products, grouped by the job they do. No ratings and no invented prices: check the vendor site for current plans before you buy.</p>
        </div></div>
        <TypesDonut />
        <ImageBand src="/home/crm-support.webp" alt="Sales pipeline and customer support team using SaaS screens" title="Sales, support and revenue in one flow" text="Customer records, tickets and revenue charts update together when the tools share one hosted system." chips={["CRM pipeline", "Support tickets", "Live reporting"]} />
        <div className="category-grid hv-example-grid">
          {[
            ["Email and documents", "Google Workspace and Microsoft 365 run email, documents, spreadsheets and storage in the browser, sold per user.", "Google Workspace|Microsoft 365"],
            ["Team chat and meetings", "Slack, Microsoft Teams and Zoom cover channels, calls and video meetings without phone hardware to maintain.", "Slack|Microsoft Teams|Zoom"],
            ["Sales and marketing", "Salesforce and HubSpot hold customer records, pipelines and campaigns, with automation layered on top.", "Salesforce|HubSpot"],
            ["Customer support", "Zendesk turns emails and chats into tracked tickets so nothing from a customer gets lost.", "Zendesk"],
            ["Files and storage", "Dropbox syncs and shares files across devices, with version history when someone overwrites the wrong draft.", "Dropbox|Google Drive"],
            ["Vertical and micro SaaS", "Narrow tools built for one trade or one small job, often by tiny teams. Smaller scope can mean a better fit and a lower bill.", "Trade tools|Micro SaaS"],
            ["Accounting and payments", "QuickBooks Online tracks invoices, expenses and payroll in the browser, so an owner and an accountant can look at the same books at the same time.", "QuickBooks Online"],
            ["Selling online", "Shopify hosts the store, checkout and product pages, so a small shop can sell without running its own web server.", "Shopify"],
            ["Projects and tasks", "Asana and monday.com hold tasks, owners and deadlines in one shared view instead of scattered email threads.", "Asana|monday.com"],
            ["Automation between tools", "Zapier connects apps that do not talk to each other, moving a new lead, invoice or form entry from one tool to the next.", "Zapier"],
            ["Design and content", "Canva lets a non-designer produce social posts, flyers and presentations from templates, saved and shared online.", "Canva"],
            ["Scheduling", "Calendly shares your availability and books meetings without the back-and-forth email chain.", "Calendly"],
          ].map(([name, text, brands], ei) => (
            <article className="glass category-card hv-example-card" key={name}><CardVisual seed={ei} label={name ?? "SaaS"} /><h3>{name}</h3><p>{text}</p><div className="hv-brand-chips">{(brands ?? "").split("|").map((b) => <span key={b}>{b}</span>)}</div></article>
          ))}
        </div>
        <div className="hub-inline-questions">
          {[
            ["Is Netflix a SaaS?", "It uses subscription delivery over the internet, but it sells entertainment to consumers, not software to teams. Same delivery idea, different business category."],
            ["Is ChatGPT considered SaaS?", "It is delivered like SaaS, hosted by the provider with subscription plans, and it is also an AI product. Our AI Tools category covers that side."],
          ].map(([q, a]) => (
            <details className="glass hub-inline-question" key={q}><summary>{q}</summary><p>{a}</p></details>
          ))}
        </div>
      </section>
      <section className="container section" aria-label="SaaS pricing models">
        <div className="section-heading"><div>
          <span className="section-eyebrow">SAAS PRICING</span>
          <h2>SaaS pricing models <span>to check before you subscribe.</span></h2>
          <p>How you are charged matters as much as the headline price. Compare the model against how your team actually grows.</p>
        </div></div>
        <PricingInfographic />
        <PricingBars />
        <div className="table-wrap hub-table-wrap glass">
          <table className="comparison-table hub-table">
            <caption className="hub-table-caption">Common SaaS pricing models. Always confirm current prices, limits and renewal terms on the vendor site.</caption>
            <thead><tr><th>Model</th><th>How it charges</th><th>Watch out for</th></tr></thead>
            <tbody>
              <tr><th>Flat subscription</th><td>One fixed fee per month or year.</td><td>Feature and user limits hidden in higher tiers.</td></tr>
              <tr><th>Per-seat pricing</th><td>Fee for every user account.</td><td>Paying for seats nobody opens. Audit users before renewal.</td></tr>
              <tr><th>Tiered pricing</th><td>Plans step up with features and limits.</td><td>The one feature you need sitting two tiers up.</td></tr>
              <tr><th>Usage-based pricing</th><td>Pay for what you consume, such as messages or storage.</td><td>Busy months costing far more than the estimate.</td></tr>
              <tr><th>Freemium</th><td>Free plan with paid upgrades.</td><td>History, export or support locked behind the upgrade.</td></tr>
            </tbody>
          </table>
        </div>
        <div className="section-heading"><div>
          <p>Choosing between per-seat and usage-based pricing is a forecasting exercise. Per-seat pricing suits steady teams: the bill is predictable, and the risk is paying for accounts nobody opens. Usage-based pricing suits spiky work: a quiet month costs little, but a busy campaign, a data import or a support surge can multiply the bill without warning. If your usage swings, ask for spending alerts, caps or a committed-use discount before you sign, and model your busiest realistic month, not your average one.</p>
          <p>Also price the whole stack, not the headline. Add the tier you actually need, extra storage, premium support, integrations and the cost of migrating data in and out. A cheap plan that forces an upgrade in month three is not cheap. Annual billing usually discounts the fee, but only take it after the tool has survived real work with real users.</p>
        </div></div>
      </section>
      <section className="container section" aria-label="Benefits of SaaS">
        <div className="section-heading"><div>
          <span className="section-eyebrow">BENEFITS AND TRADE-OFFS</span>
          <h2>Benefits of SaaS, <span>and the honest trade-offs.</span></h2>
          <p>Lower upfront cost than buying licences and servers. Fast setup, often the same day. Easy scaling when the team grows. Updates and security patches handled by the provider. Access from anywhere your team works.</p>
          <p>The trade-offs are real. Vendor lock-in makes leaving painful if your data export is weak. No internet means no access. Customization stops where the provider roadmap stops. And subscriptions renew quietly, so unused tools keep billing until someone owns the renewal list.</p>
          <p>Two benefits deserve emphasis. Collaboration improves because everyone works on the same live version of a document, record or report, instead of emailing copies that drift apart. And security can improve too: a serious provider patches faster and backs up more reliably than a small office server under a desk. That does not remove your responsibility. Weak passwords, shared logins and ex-employees who still have access remain your problem, so use two-factor authentication and remove leavers the same day.</p>
          <p>Plan the exit before you enter. Check that you can export customers, invoices, files and history in open formats, and test the export during the trial. Ask what happens to your data if you cancel, how long it is kept, and whether prices can rise at renewal. A vendor that makes leaving hard is telling you something about how it keeps customers.</p>
        </div></div>
        <BenefitsSplit />
      </section>
      <section className="container section" aria-label="SaaS vs PaaS vs IaaS">
        <div className="section-heading"><div>
          <span className="section-eyebrow">SAAS VS PAAS VS IAAS</span>
          <h2>SaaS vs PaaS vs IaaS: <span>who manages what.</span></h2>
        </div></div>
        <CloudStack />
        <div className="table-wrap hub-table-wrap glass">
          <table className="comparison-table hub-table">
            <caption className="hub-table-caption">The three cloud layers compared by what you manage yourself.</caption>
            <thead><tr><th>Layer</th><th>You get</th><th>Provider manages</th><th>You manage</th><th>Examples</th></tr></thead>
            <tbody>
              <tr><th>SaaS</th><td>Finished software, ready to use</td><td>Servers, application, updates, security</td><td>Users, settings, your data</td><td>Gmail, Slack, Salesforce</td></tr>
              <tr><th>PaaS</th><td>A platform to build applications</td><td>Servers, runtime, scaling basics</td><td>Your code and application</td><td>Google App Engine, Heroku</td></tr>
              <tr><th>IaaS</th><td>Raw computing and storage</td><td>Physical hardware and network</td><td>Operating system, software, security setup</td><td>Amazon EC2, Azure Virtual Machines</td></tr>
              <tr><th>On-premise</th><td>Software installed on your own servers</td><td>Almost nothing after the sale</td><td>Hardware, licences, patches, backups, security</td><td>Installed accounting or office suites</td></tr>
            </tbody>
          </table>
        </div>
        <div className="section-heading"><div>
          <p>A simple way to remember the layers: SaaS is a finished meal, PaaS is a kitchen you cook in, IaaS is renting the building and utilities, and on-premise is owning the restaurant. Most small businesses should eat the meal. Build on PaaS or IaaS only when the software itself is your product, or when a rule about data control genuinely forces it. Every layer you manage yourself is a layer you must patch, monitor and pay someone to understand.</p>
        </div></div>
      </section>
      <section className="container section" aria-label="Top SaaS products">
        <div className="section-heading"><div>
          <span className="section-eyebrow">TOP SAAS PRODUCTS</span>
          <h2>Top SaaS products <span>by job, not by hype.</span></h2>
          <p>Microsoft 365 and Google Workspace for office work. Slack and Zoom for communication. Salesforce and HubSpot for sales and marketing. Zendesk for support. Dropbox for files. Shopify for selling online. QuickBooks Online for accounting. Start from the job, then compare scope, limits and total cost.</p>
        </div></div>
        <ProductCarousel />
        <div className="table-wrap hub-table-wrap glass">
          <table className="comparison-table hub-table">
            <caption className="hub-table-caption">Well-known SaaS products by job. A coverage list, not a ranking. Confirm current plans and limits on the vendor site.</caption>
            <thead><tr><th>Job</th><th>Products to compare</th><th>First check</th></tr></thead>
            <tbody>
              <tr><th>Email and documents</th><td>Microsoft 365, Google Workspace</td><td>Storage per user and admin controls</td></tr>
              <tr><th>Chat and meetings</th><td>Slack, Microsoft Teams, Zoom</td><td>Message history and recording limits</td></tr>
              <tr><th>Sales and marketing</th><td>Salesforce, HubSpot</td><td>Contact limits and automation tier</td></tr>
              <tr><th>Customer support</th><td>Zendesk</td><td>Agent seats and reporting depth</td></tr>
              <tr><th>Files</th><td>Dropbox, Google Drive</td><td>Sharing permissions and version history</td></tr>
              <tr><th>Selling online</th><td>Shopify</td><td>Transaction fees on your plan</td></tr>
              <tr><th>Accounting</th><td>QuickBooks Online</td><td>Payroll and user limits</td></tr>
              <tr><th>Projects</th><td>Asana, monday.com</td><td>Guest access and automation limits</td></tr>
            </tbody>
          </table>
        </div>
        <div className="section-heading"><div>
        </div></div>
        <div className="hub-inline-questions">
          {[
            ["What is the most used SaaS?", "It depends on category. Microsoft 365 and Google Workspace lead office work, Salesforce leads customer relationship management. There is no single verified winner across every job."],
            ["Who is the biggest SaaS company?", "Salesforce is most often cited as the largest pure SaaS company. Microsoft and Google are larger overall, with SaaS products inside wider businesses."],
          ].map(([q, a]) => (
            <details className="glass hub-inline-question" key={q}><summary>{q}</summary><p>{a}</p></details>
          ))}
        </div>
      </section>
      <section className="container section hv-light hv-light-cream" aria-label="How to choose SaaS">
        <div className="hv-alt">
          <div>
            <span className="section-eyebrow">HOW TO CHOOSE</span>
            <h2>How to choose SaaS <span>with a checklist.</span></h2>
            <p>Write the job in one sentence before you look at any product page. Then check the same seven things for every candidate: does it do the core job without workarounds, what does the tier you need really cost at your user count, which tools does it connect to, can you export all your data in open formats, what security controls are included, what support answers when something breaks, and what happens at renewal and cancellation. Trial with real work and real users, not demo data, and let the people who will open it daily have the final say.</p>
            <p>Keep one owner for the whole stack. That person holds the subscription list, renewal dates, seat counts and admin access, reviews usage every quarter, and cancels overlaps. Most SaaS waste is not a pricing problem, it is an ownership problem.</p>
          </div>
          <ChooseChecklist />
        </div>
        <ChooseDecision />
      </section>
      <section className="container section" aria-label="SaaS metrics">
        <div className="hv-alt hv-alt-flip">
          <div>
            <span className="section-eyebrow">SAAS METRICS</span>
            <h2>SaaS metrics <span>every owner should know.</span></h2>
            <p>Subscription businesses live on a few numbers. Monthly recurring revenue, or MRR, is the predictable subscription income each month. Annual recurring revenue, or ARR, is that figure expressed yearly. Churn is the share of customers or revenue lost in a period, and it decides whether growth compounds or leaks. Deferred revenue is cash collected for service not yet delivered, a liability until you earn it. Marginal revenue is what one more sale actually adds. Our <a href="/marginal-revenue-formula" className="text-link">marginal revenue formula guide</a> works through the maths with a free calculator, and the SaaS Revenue and Metrics category defines each term with examples you can check.</p>
          </div>
          <MetricsDashboard />
        </div>
        <MetricsInfographic />
      </section>
      <section className="container section" aria-label="Common SaaS mistakes">
        <div className="section-heading"><div>
          <span className="section-eyebrow">COMMON MISTAKES</span>
          <h2>Common SaaS mistakes <span>that cost real money.</span></h2>
          <p>Buying the yearly plan during the first excited week. Letting every team pick its own tool for the same job. Paying per seat for people who left months ago. Storing the only copy of customer data in a tool with no tested export. Skipping two-factor authentication because it feels slow. Judging a product by its feature list instead of the one workflow your team repeats daily. Each mistake is small, quiet and billed monthly, which is exactly why a quarterly subscription review pays for itself.</p>
        </div></div>
        <MistakeCards />
      </section>
      <section className="container section" aria-label="How SaaS is built">
        <div>
          <div>
            <span className="section-eyebrow">HOW SAAS IS BUILT</span>
            <h2>How SaaS is built: <span>idea to launch.</span></h2>
            <p>Every SaaS product starts as a problem, not a feature list. The builders who survive pick one painful, repeated job for one clear type of customer, talk to those customers, and check whether people already pay to solve it. Then comes the MVP, the smallest version that does the core job well enough for a stranger to pay. Everything else, dashboards, integrations, mobile apps, waits until real users prove the core is wanted.</p>
            <p>The typical stack is ordinary on purpose: a web front end, a back end with a database, user accounts with roles and permissions, a payment provider for subscriptions, email delivery, file storage, analytics and error tracking, all hosted on cloud infrastructure such as AWS, Azure or Google Cloud. The defining architecture choice is multi-tenancy: one application serving many companies, with each company data kept separate by account. Done well, that separation is enforced in every query and tested like a security feature, because one customer seeing another customer data can end the business.</p>
            <p>Billing is its own system, not an afterthought: plans, trials, upgrades, failed-card retries, invoices, taxes and cancellation all need handling, usually through a payment provider such as Stripe rather than hand-built card code. Launch is then a sequence, not a day: private beta with a handful of users, fixes, a public launch to one channel where the customers already gather, support answered fast, and a weekly rhythm of shipping, measuring activation and churn, and talking to the customers who cancelled. Legal basics run alongside: terms, privacy policy, data handling and, for many founders, forming a company such as an LLC before taking serious revenue.</p>
          </div>
        </div>
        <ImageBand flip src="/home/build-saas.webp" alt="Developer building a SaaS product with cloud, billing and store tools" title="Idea, MVP, billing, launch" text="Accounts, multi-tenancy, subscriptions and support are the product, not afterthoughts bolted on later." chips={["Multi-tenancy", "Stripe-style billing", "Retention loop"]} />
        <BuildRoadmap />
      </section>
      <section className="container section" aria-label="Importance of SaaS">
        <div className="section-heading"><div>
          <span className="section-eyebrow">WHY SAAS MATTERS</span>
          <h2>The importance of SaaS <span>for modern business.</span></h2>
          <p>SaaS matters because it changed who can afford serious software. A five-person company now rents the same class of tools as a Fortune 500 firm, paying monthly, starting the same day, with updates and security handled by specialists. That levels competition: small US businesses run professional email, accounting, customer records, support and marketing without an IT department or a server closet.</p>
          <p>It also changed how work happens. Teams across cities share one live version of the truth, a document, a pipeline, a support queue, instead of emailing copies. Owners can see sales, cash and customer problems from a phone. And because the provider improves the product continuously, the software a business rents this year is better next year without a new purchase. The cost of that convenience is dependence: on the internet, on the vendor roadmap, and on renewal pricing, which is why choosing well and keeping your data exportable matters as much as the feature list.</p>
          <p>SaaS is also one layer of cloud computing, not a synonym for it. Cloud computing is the whole idea of renting computing over the internet. SaaS is the finished-software layer, PaaS is the build-your-own layer, IaaS is raw infrastructure, and newer labels such as MaaS, models as a service, cover renting AI models the same way. Knowing which layer you are buying tells you what you still have to manage yourself.</p>
        </div></div>
        <ImportanceBand />
      </section>
      <section className="container section" aria-label="How SaaS companies earn">
        <div className="hv-alt">
          <div>
            <span className="section-eyebrow">SAAS INCOME</span>
            <h2>How SaaS companies earn: <span>revenue, honestly.</span></h2>
            <p>SaaS income is subscription income. Customers pay monthly or yearly, per seat, per plan tier or by usage, and the company earns only while customers stay. That is the whole model, and its honesty is its strength: revenue repeats, but so does the test. Every renewal is a customer deciding again that the product is worth it.</p>
            <p>Two numbers describe it. MRR, monthly recurring revenue, is the predictable subscription income in a month. ARR, annual recurring revenue, is the yearly view of the same stream. Growth comes from new customers, existing customers upgrading or adding seats, and prices that match value. It leaks through churn, customers cancelling or downgrading. A SaaS business with strong sales and weak retention is filling a bucket with a hole in it, which is why serious founders watch churn as closely as revenue.</p>
            <p>Realistic expectations matter. Most SaaS products earn slowly at first: a handful of customers, then dozens, with support, hosting and payment fees eating the early income. There is no passive shortcut. The products that become real income solve a specific problem for a specific customer, charge a price tied to the value or the cost saved, keep support human, and improve from cancellation feedback. Anyone promising fast SaaS riches without customers, churn or work is selling a course, not describing the business. Our SaaS Revenue and Metrics guides define MRR, ARR, churn and deferred revenue with worked examples so the numbers stay checkable.</p>
          </div>
          <IncomeChart />
        </div>
        <IncomeInfographic />
        <div className="hub-inline-questions">
          {[
            ["Is AWS or Microsoft Azure an example of SaaS?", "No. AWS and Azure are mainly IaaS and PaaS, infrastructure and platforms other software is built on. Microsoft 365, sold by the same company as Azure, is SaaS. Judge the product, not the company logo."],
            ["What are current SaaS trends?", "AI features inside existing products, AI agents doing multi-step work, pricing shifting from seats toward usage, and buyers consolidating overlapping tools. The subscription cloud model itself is not being replaced; how it is priced and used is changing."],
          ].map(([q, a]) => (
            <details className="glass hub-inline-question" key={q}><summary>{q}</summary><p>{a}</p></details>
          ))}
        </div>
      </section>
      <section className="container section" aria-label="What SaaSly USA covers">
        <div className="hub-section-head">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">SAASLY USA GUIDES</span>
            <h2>
              SaaS tools, services <span>and metrics, guided.</span>
            </h2>
            <p>
              SaaSly USA helps US businesses choose SaaS tools and services
              without guesswork. Start with the job you need done, compare
              options by scope, limits and total cost, and check red flags
              before you sign. Our guides cover SEO services, AI tools,
              software development, SaaS revenue metrics, SEO tools and free
              calculators, in plain language with disclosure before any
              affiliate link.
            </p>
          </div>
        </div>
        </div>
        <div className="hv-fullband hv-fullband-img"><h3>Start with the job, not the logo.</h3><p>Every SaaSly USA guide follows the same order: name the job, compare scope and limits, check total cost and red flags, then trial with real work before you commit.</p></div>
      </section>
      <section className="container section categories-section hv-light hv-light-sky" id="categories">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">FIND YOUR FIT</span>
            <h2>
              Six categories. <span>Start with your problem.</span>
            </h2>
            <p>
              Hiring help, choosing software or learning a metric: each
              category explains scope, cost factors and the checks to make
              before you commit.
            </p>
          </div>
        </div>
        <div className="category-grid">
          {categories.map((c, ci) => (
            <article className="glass category-card hv-cat-card" key={c.name}>
              <CardVisual seed={ci + 4} label={c.name} />
              <span className={`category-icon tone-${c.tone}`}>
                <c.icon size={28} strokeWidth={1.6} />
              </span>
              <h3>{c.name}</h3>
              <p>{c.text}</p>
              <p>
                {"href" in c && c.href ? (
                  <Link to={c.href} className="text-link">
                    {c.action} <ArrowRight size={13} />
                  </Link>
                ) : (
                  <strong>{c.action}</strong>
                )}
              </p>
            </article>
          ))}
        </div>
      </section>
      <div className="container">
        <div className="principles glass">
          {[
            {
              icon: ShieldCheck,
              title: "Independent by design",
              text: "Clarity before commissions",
            },
            { icon: BadgeCheck, title: "A transparent process", text: "Know how we evaluate" },
            {
              icon: Compass,
              title: "Built for your business",
              text: "Practical, not one-size-fits-all",
            },
            { icon: Flag, title: "A US-focused perspective", text: "Your market. Your needs." },
          ].map((item) => (
            <div className="principle" key={item.title}>
              <item.icon size={25} />
              <div>
                <strong>{item.title}</strong>
                <span>{item.text}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <section className="container stats-strip glass" aria-label="How to choose software and services">
        {[
          ["1", "Name the job in one sentence"],
          ["2", "Compare scope, limits and total cost"],
          ["3", "Check red flags and account ownership"],
          ["4", "Trial with real work before yearly plans"],
        ].map(([value, label]) => (
          <div key={label}><strong>{value}</strong><span>{label}</span></div>
        ))}
      </section>
      <p className="container sample-caption">
        The same four checks run through every SaaSly USA guide, whether you
        are hiring a service, choosing a tool or learning a metric.
      </p>
      <section className="container section">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">THREE PAGE TYPES</span>
            <h2>
              Services, tools <span>and guides.</span>
            </h2>
            <p>Each type answers a different question, in the same plain style.</p>
          </div>
        </div>
        <div className="three-grid services-grid">
          <Link to="/services" className="glass service-card">
            <Briefcase size={25} />
            <h3>Service Pages</h3>
            <p>
              What a service includes, what drives the price, and what to check
              before you hire a provider.
            </p>
            <span className="text-link">Browse services <ArrowRight size={15} /></span>
          </Link>
          <Link to="/tools" className="glass service-card">
            <Wrench size={25} />
            <h3>Tool Pages</h3>
            <p>
              Software tools and free calculators compared by job, features,
              limits and the cost to verify.
            </p>
            <span className="text-link">Browse tools <ArrowRight size={15} /></span>
          </Link>
          <Link to="/guides" className="glass service-card">
            <BookOpen size={25} />
            <h3>Info Guides</h3>
            <p>
              SaaS metrics and concepts defined with formulas, worked examples
              and the mistakes to avoid.
            </p>
            <span className="text-link">Read guides <ArrowRight size={15} /></span>
          </Link>
        </div>
      </section>

      <section className="container section" aria-label="Choosing SaaS tools">
        <div className="hv-alt">
          <div>
            <span className="section-eyebrow">BEFORE YOU SUBSCRIBE</span>
            <h2>Choosing SaaS tools <span>without overspending.</span></h2>
            <p>Most waste starts small: a trial converts, two teams buy tools that do one job, and nobody owns the renewal list. These checks come from how small businesses actually get caught out.</p>
          </div>
          <RenewalPanel />
        </div>
        <div className="hub-inline-questions">
          {[
            ["How many SaaS tools does a small business need?", "Fewer than most teams pay for. Cover email and files, accounting, payments and one place for customer records and tasks first. Add a tool only when a real job is going undone, and give every subscription a named owner and renewal date."],
            ["Should I pay monthly or yearly for software?", "Pay monthly until the tool has proved itself with real work and real users. Yearly billing saves money only on tools your team still opens without a reminder. Check cancellation, automatic renewal and notice periods before you type a card number."],
            ["What should I check before a free trial ends?", "Export your data during the trial and open the file. A promise is not a test. Also check the next pricing tier, user limits, history limits and whether the feature you need sits far above the headline price."],
            ["How do I stop paying for tools nobody uses?", "List every subscription from card and bank payments, name who uses each one and for what, then pick one winner per job. Cancel overlaps, take back unused seats, and remove logins for people who have left."],
          ].map(([q, a]) => (
            <details className="glass hub-inline-question" key={q}><summary>{q}</summary><p>{a}</p></details>
          ))}
        </div>
      </section>
      <section className="container section" aria-label="Hiring SEO services">
        <div className="hv-alt hv-alt-flip">
          <div>
            <span className="section-eyebrow">BEFORE YOU HIRE</span>
            <h2>Hiring SEO services <span>without getting burned.</span></h2>
            <p>Owners describe the same pattern: months of fees, glossy dashboards and almost nothing changed on the website. Before you sign, check the quote against typical United States retainers of $1,500 to $5,000 per month and ask how AI answers from ChatGPT and Google AI Overviews factor into the plan. Our <a href="/category/seo-services#cost" className="text-link">SEO services cost and AI search guide</a> has the full ranges and checks.</p>
          </div>
          <ContractPanel />
        </div>
        <div className="hub-inline-questions">
          {[
            ["What should an SEO service deliver each month?", "Itemised work you can see: pages fixed or published, profile and listing updates, content written and links built, with reporting tied to calls, enquiries or sales, not rankings alone. Vague monthly work is a red flag."],
            ["Who should own my Google accounts?", "You should. Your Google Business Profile, Search Console, Analytics, website and domain stay in your name, and the provider gets user access. An agency that owns your accounts can hold your business hostage when you leave."],
            ["How long should an SEO contract be?", "Short enough to leave. Many owners advise month to month terms or a notice period of 30 days or less, written into the contract. Judge the first three to six months by work done and what it changed, not by promises."],
          ].map(([q, a]) => (
            <details className="glass hub-inline-question" key={q}><summary>{q}</summary><p>{a}</p></details>
          ))}
        </div>
      </section>
      <section className="container section hv-light hv-light-lavender" aria-label="Frequently asked questions">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">QUESTIONS, ANSWERED</span>
            <h2>
              SaaS <span>FAQ</span>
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

      <section className="container section" aria-label="Related guides">
        <div className="section-heading"><div>
          <span className="section-eyebrow">RELATED GUIDES</span>
          <h2>Start with <span>these guides.</span></h2>
          <p>One hub, one tool guide, one service guide and one metric guide, each checked against the same standard.</p>
        </div></div>
        
        <div className="hub-related-grid">
          <Link to="/category/seo-services" className="glass hub-related-card"><CardVisual seed={11} label="Guide" /><Search size={25} /><h3>SEO Services Hub</h3><p>Types of SEO services, United States cost ranges, AI search visibility, tools, red flags and questions to ask before you hire.</p><span className="text-link">Explore types, cost and AI search <ArrowRight size={15} /></span></Link>
          <Link to="/seo-ppc-tools" className="glass hub-related-card"><CardVisual seed={12} label="Tool guide" /><Wrench size={25} /><h3>SEO PPC Tools</h3><p>Compare tools for paid and organic search and split your budget with the free calculator.</p><span className="text-link">Compare tools <ArrowRight size={15} /></span></Link>
          <Link to="/seo-copywriting-services" className="glass hub-related-card"><CardVisual seed={13} label="Service guide" /><Briefcase size={25} /><h3>SEO Copywriting Services</h3><p>Deliverables, cost factors, medical checks and questions before you order content.</p><span className="text-link">Choose well <ArrowRight size={15} /></span></Link>
          <Link to="/marginal-revenue-formula" className="glass hub-related-card"><CardVisual seed={14} label="Metric guide" /><TrendingUp size={25} /><h3>Marginal Revenue Formula</h3><p>The formula, a worked example and a free calculator, with the mistakes to avoid.</p><span className="text-link">Learn the formula <ArrowRight size={15} /></span></Link>
        </div>
      </section>
      <section className="container trust-section">
        <div>
          <span className="section-eyebrow">TRUST ISN’T A FEATURE. IT’S THE FOUNDATION.</span>
          <h2>
            Good advice starts
            <br />
            with <span>transparency.</span>
          </h2>
          <p>
            We’re building a clearer way to choose software.
            <br />
            Here’s the standard our pages will follow.
          </p>
          <Link to="/how-we-review" className="text-link">
            Inside our review process <ArrowRight size={16} />
          </Link>
        </div>
        <div className="trust-points">
          {[
            "Practical evaluations around real business needs",
            "Clear pros, limitations, and pricing context",
            "A consistent, transparent review framework",
            "Affiliate and sponsored relationships disclosed",
          ].map((p) => (
            <div key={p}>
              <span className="check-circle">
                <Check size={16} />
              </span>
              {p}
            </div>
          ))}
          <Link to="/legal/$page" params={{ page: "affiliate-disclosure" }}>
            Read our affiliate disclosure <ArrowRight size={13} />
          </Link>
        </div>
      </section>
      <section className="container">
        <div className="final-cta">
          <span className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</span>
          <h2>
            Make a Smarter
            <br />
            <span>Software Choice.</span>
          </h2>
          <p>Start with the category that matches your problem.</p>
          <a href="#categories" className="button primary">
            Explore Categories <ArrowRight size={18} />
          </a>
          <div className="cta-orbit" aria-hidden="true" />
        </div>
        <PreviewNote />
      </section>
      <MascotChat pageTitle="SaaS" summary="SaaS is software you rent over the internet instead of installing and owning it. The provider hosts the application, maintains the servers, ships updates and keeps your data available in a browser or app, usually for a monthly or yearly subscription." faqs={faqs} />
    </main>
  );
}
