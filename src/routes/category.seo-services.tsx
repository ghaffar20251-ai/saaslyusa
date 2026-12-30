import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  Check,
  Compass,
  FileText,
  MapPin,
  PenLine,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Store,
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
  FormulaBand,
  GradientCards,
  SplitPanel,
  VividCarousel,
} from "@/components/saasly/page-visuals";
import { AllGuides, MascotChat, PageTools } from "@/components/saasly/value-stack";
import { DisclosureNote } from "@/components/saasly/site";
import {
  breadcrumbSchema,
  faqSchema,
  jsonLdScript,
  pageHead,
} from "@/lib/catalog";

// Category hub. Navigational and list intent: this page maps the types of
// SEO services and how to choose between them. Decision Dec 29, 2026: this
// hub IS the row 96 "seo services" page. No duplicate future page for that
// term will be built. SaaSly USA does not sell SEO services.
const serviceTypes = [
  "Local SEO Services",
  "SEO Services Near Me",
  "Small Business SEO Services",
  "Affordable SEO Services",
  "SEO Copywriting Services",
  "Technical SEO Services",
  "Ecommerce SEO Services",
  "Enterprise SEO Services",
  "Off Page SEO and Link Building Services",
  "AI SEO and GEO Services",
  "SEO Audit Services",
];

const faqs = [
  {
    question: "What are SEO services?",
    answer:
      "SEO services are the work a specialist, freelancer or agency does to help a website appear in unpaid search results when customers search. The work usually combines technical fixes, page improvements, helpful content, local listings and earning mentions and links from relevant websites, with reporting that shows what was done.",
  },
  {
    question: "What does an SEO service include?",
    answer:
      "A complete service should name its parts in writing: an audit with priorities, keyword research mapped to your pages, technical fixes, on page improvements, content, local profile work where relevant, and a monthly report. If a proposal only says full SEO optimization with no named deliverables, ask for the list before you sign.",
  },
  {
    question: "How much should I pay for SEO services?",
    answer:
      "Two sources, kept separate. WebFX lists SEO retainers at $1,000 to $5,000 per month, small business SEO at $1,500 to $3,500 per month, hourly SEO at $75 to $200 and project SEO at $500 to $5,000, checked December 29, 2026 at webfx.com/seo/pricing. Separately, the Ahrefs global survey of 439 SEO providers, published December 17, 2023 and checked December 29, 2026 at ahrefs.com/blog/seo-pricing, found an average of $2,917 per month, a most common retainer of $501 to $1,000, 63 percent of businesses paying $500 to $5,000 per month, an average hourly rate of $111, with $75 to $100 at 24 percent of respondents and $100 to $150 at 25 percent, and a most popular project fee band of $2,501 to $5,000 while 50.6 percent charge $2,000 or less per project. Compare written proposals on scope and deliverables, not price alone.",
  },
  {
    question: "How long do SEO services take to work?",
    answer:
      "Plan in months, not days. Fixing pages that Google cannot index and improving a Google Business Profile can show early change in the first weeks. Providers commonly quote four to six months for early ranking movement and six to twelve months for fuller payoff, and competitive markets can take longer. Ask any provider what results they expect, in what timeframe, and how they will measure them.",
  },
  {
    question: "Can an SEO company guarantee first place on Google?",
    answer:
      "No. Google states plainly that no one can guarantee a number one ranking on Google. A provider can promise a clear process, named deliverables and honest reporting. Guaranteed positions, guaranteed traffic and a claimed special relationship with Google are reasons to walk away.",
  },
  {
    question: "What is the difference between SEO services and Google Ads?",
    answer:
      "Google Ads buys visibility and stops when you stop paying. SEO services earn unpaid visibility that can continue, although it still needs regular care. Advertising with Google does not change your unpaid search presence. Many businesses use ads for immediate leads while SEO builds.",
  },
  {
    question: "Are SEO services worth it for a small business?",
    answer:
      "They can be, if customers already search for what you offer and one new sale has real value. Start with the service closest to revenue, such as local search for a service area business, track calls and inquiries, and increase the budget only when the numbers make sense.",
  },
  {
    question: "Should I search for SEO services near me?",
    answer:
      "A nearby provider helps if you want face to face meetings or local market knowledge. For most projects, skill, clear communication and named deliverables matter more than distance, because the work and reporting happen online. Judge a nearby agency by the same checklist as any other provider.",
  },
  {
    question: "Can affordable SEO services still be good?",
    answer:
      "Yes, if the scope is honest. An affordable plan should do fewer things well, such as improving your key service pages and local profile. Very cheap packages that promise hundreds of links are risky, and cleaning up spam tactics can cost more than doing the work properly.",
  },
  {
    question: "Can I do SEO myself?",
    answer:
      "Yes. You can complete your Google Business Profile, improve page titles, answer customer questions on your service pages and check Google Search Console yourself. Bring in a specialist for migrations, code problems, a redesign or tough competition, and keep ownership of your accounts either way.",
  },
  {
    question: "What should a monthly SEO report show?",
    answer:
      "It should list the work completed that month, the pages changed and why, and the numbers that connect search to revenue: impressions, click through rate, organic sessions, calls, bookings, conversion rate and sales where you track them, plus branded search and AI citation or referral traffic where available. Rankings for hand picked keywords on their own do not prove the work is paying.",
  },
  {
    question: "Who should own my website and Google accounts?",
    answer:
      "You should. Your domain, website, Google Business Profile, Search Console and analytics should stay in your name, with the provider given access to do the work. For an audit, Google advises granting read only Search Console access at that stage, not write access.",
  },
  {
    question: "Does SaaSly USA sell SEO services?",
    answer:
      "No. SaaSly USA publishes independent guides that explain service types, what each should include and how to compare providers. Where a page links to a vendor or provider, the relationship is disclosed on that page. This hub helps you choose, it does not close a sale.",
  },
  {
    question: "Is SEO dead or evolving in 2027?",
    answer:
      "Evolving, not dead. Searchers still use Google and Bing, and they now also ask ChatGPT, Perplexity and Gemini and read Google AI Overviews. The work that is dying is low effort generic content, bulk link packages and judging success by one ranking alone when an AI summary may answer first. Useful pages, clear entities, real authority and being cited by AI answers matter more.",
  },
  {
    question: "What are the top 5 SEO tools?",
    answer:
      "Five widely used SEO tools are Semrush, Ahrefs, Screaming Frog SEO Spider, Surfer and SE Ranking. Semrush and Ahrefs cover keyword, competitor and backlink research, Screaming Frog crawls a site for technical problems, Surfer helps optimize page content, and SE Ranking covers rank tracking and audits. Google Search Console and Google Analytics 4 remain the free essentials underneath all of them.",
  },
];


export const Route = createFileRoute("/category/seo-services")({
  head: () => ({
    ...pageHead(
      "SEO Services: Types, Cost, How to Choose 2027",
      "Compare SEO services by type, sourced cost figures, AI search and tools, with red flags and questions to ask before you hire.",
      "/category/seo-services",
    ),
    scripts: [
      jsonLdScript(
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "SEO Services", path: "/category/seo-services" },
        ]),
      ),
      jsonLdScript(faqSchema(faqs)),
      jsonLdScript({
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Types of SEO services",
        itemListElement: serviceTypes.map((name, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name,
        })),
      }),
    ],
  }),
  component: SeoServicesHub,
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

function SeoServicesHub() {
  return (
    <main className="page-vivid">
      <SampleHero
        breadcrumb={<nav className="hub-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><ArrowRight size={12} aria-hidden="true" /><span aria-current="page">SEO Services</span></nav>}
        eyebrow="Category Hub · How to Choose"
        title="SEO Services"
        subcopy="A choosing guide to SEO services for your website: every type explained, sourced cost figures, AI search visibility and tools, so you can compare providers on scope, not sales talk."
        primary={{ label: "See Cost Ranges", href: "#cost" }}
        secondary={{ label: "How to Choose", href: "#choose" }}
        trust={["Independent guide", "SaaSly USA does not sell SEO services", "No guaranteed rankings, ever"]}
        caption="Choose the work before you choose the provider."
        chip={{ label: "Match the service", detail: "Local, technical, content or audit first" }}
      />
      <PageTools title="SEO Services" summary="SEO services help a business earn visibility in Google and AI search. This guide explains types, sourced cost figures, what is included, and what to check before you hire." pdfHref="/pdf/seo-services-guide.pdf" pdfLabel="Free PDF: SEO Services Guide" />

      <section className="container section" aria-label="What SEO services are">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">THE SHORT ANSWER</span>
            <h2>
              What Are <span>SEO Services?</span>
            </h2>
            <p className="hub-direct-answer">
              SEO services are the work a specialist, freelancer or agency does
              to help your website appear when customers search on Google and
              Bing, and increasingly inside AI answers from ChatGPT, Perplexity
              and Gemini. This hub explains SEO services for a website by type,
              what each type should include, what United States providers
              typically charge, and the questions to ask before you hire anyone.
              SaaSly USA does not sell SEO services.
            </p>
          </div>
        </div>
        <nav className="hub-toc" aria-label="On this page">
          <a href="#local">Local and Near Me</a>
          <a href="#small-business">Small Business</a>
          <a href="#copywriting">Copywriting and Content</a>
          <a href="#technical">Technical and Enterprise</a>
          <a href="#cost">Cost</a>
          <a href="#ai-search">AI Search</a>
          <a href="#tools">Tools</a>
          <a href="#process">Process and ROI</a>
          <a href="#compare">Compare Types</a>
          <a href="#choose">How to Choose</a>
          <a href="#faq">FAQ</a>
        </nav>
        <div className="hub-problem-strip glass">
          <div>
            <MapPin size={22} />
            <strong>Customers nearby cannot find you</strong>
            <span>Start with local SEO services and your Google Business Profile.</span>
          </div>
          <div>
            <Wrench size={22} />
            <strong>Pages are slow or missing from Google</strong>
            <span>Start with technical SEO services and an audit with priorities.</span>
          </div>
          <div>
            <PenLine size={22} />
            <strong>Traffic arrives but inquiries do not</strong>
            <span>Start with on page and SEO copywriting services.</span>
          </div>
          <div>
            <Compass size={22} />
            <strong>You do not know what is wrong</strong>
            <span>Start with an audit, then buy only the work it proves you need.</span>
          </div>
        </div>
        <VividCarousel
          title="SEO service types at a glance"
          caption="Each type solves a different problem. Open the section that matches yours, then compare providers on named deliverables."
          items={[
            { name: "Local SEO Services", tag: "Nearby customers", text: "Google Business Profile, listings, service pages and reviews for the local 3-pack.", href: "#local" },
            { name: "Small Business SEO Services", tag: "Limited budget", text: "Focused work on your most valuable services, with itemized monthly tasks.", href: "#small-business" },
            { name: "SEO Copywriting Services", tag: "Pages that sell", text: "Service and landing pages matched to buyer searches and real customer questions.", href: "/seo-copywriting-services" },
            { name: "Technical SEO Services", tag: "Hidden barriers", text: "Indexing, redirects, speed, sitemaps and schema fixes ranked by impact.", href: "#technical" },
            { name: "Off Page and Link Building", tag: "Earned authority", text: "Digital PR and relevant earned links, judged by quality and never by count.", href: "#off-page" },
            { name: "AI SEO and GEO Services", tag: "AI answers", text: "Entity clarity and citable pages so AI tools describe and cite you correctly.", href: "#ai-search" },
            { name: "SEO Audit Services", tag: "Start here if unsure", text: "Find what is wrong first, then buy only the work the audit proves you need.", href: "#cost" },
          ]}
        />
      </section>

      <section className="container section" id="local">
        <div className="hub-section-head">
          <div>
            <span className="section-eyebrow">NEARBY CUSTOMERS</span>
            <h2>
              Local SEO Services <span>and SEO Services Near Me</span>
            </h2>
            <p>
              Local work helps nearby customers find you in Google Maps, the
              local 3-pack at the top of Google results, and Bing local listings.
              It suits trades, clinics, restaurants, law firms and any
              business with a service area. Google ranks local results mainly on
              relevance, distance and prominence, and nobody can pay for a better
              local ranking, whatever a salesperson claims.
            </p>
          </div>
        </div>
        <ImageBand
          src="/pages/seo-services.webp"
          alt="SEO services explained by type, cost and how to choose a provider"
          title="Match the service to the problem first"
          text="Nearby customers, missing pages, weak inquiries or no diagnosis yet. Each problem points to a different type of SEO service, and choosing the type first stops you buying work you do not need."
          chips={["Local and near me", "Technical and audit", "Content and copywriting", "AI search visibility"]}
        />
        <div className="three-grid hub-card-grid">
          <article className="glass hub-type-card">
            <span className="category-icon tone-violet"><MapPin size={26} strokeWidth={1.6} /></span>
            <h3>Local SEO Services</h3>
            <p>
              Google Business Profile and Bing Places setup, consistent name,
              address and phone details, service and location pages for areas you
              really serve, and a review process that asks real customers and
              replies to them, all aimed at earning a place in the local 3-pack.
            </p>
            <p className="hub-ask"><strong>Ask for:</strong> profile updates, listing corrections and review replies, listed each month.</p>
          </article>
          <article className="glass hub-type-card">
            <span className="category-icon tone-blue"><Search size={26} strokeWidth={1.6} /></span>
            <h3>SEO Services Near Me</h3>
            <p>
              A nearby provider can help with local knowledge and face to face
              meetings. The work itself happens online, so judge a nearby agency
              by deliverables, reporting and references, not by distance alone.
            </p>
            <p className="hub-ask"><strong>Ask for:</strong> examples of work for businesses in your city or trade.</p>
          </article>
          <article className="glass hub-type-card">
            <span className="category-icon tone-mint"><Wallet size={26} strokeWidth={1.6} /></span>
            <h3>Affordable Local SEO Services</h3>
            <p>
              A focused local plan does fewer things well: profile, key service
              pages, listings and reviews. That is a fair trade. A cheap package
              promising hundreds of links is not.
            </p>
            <p className="hub-ask"><strong>Ask for:</strong> the exact tasks each month, in writing, before you pay.</p>
          </article>
        </div>
        <InlineQuestions
          items={[
            {
              question: "How does local SEO help a service area business?",
              answer:
                "It makes your Google Business Profile, service pages and listings agree with each other, so Google can match you to nearby searches with confidence. Reviews and clear service pages build the prominence part of local ranking that you can actually influence.",
            },
            {
              question: "Can I improve my Google Business Profile myself?",
              answer:
                "Yes. Claim the profile in your own account, complete every field, keep hours and services current, add real photos and reply to reviews. Hire help when you have several locations, a suspension, or no time to keep it accurate.",
            },
            {
              question: "Should I pay for reviews to rank locally?",
              answer:
                "No. Buying or faking reviews breaks platform rules and United States consumer review rules, and it can get listings removed. Ask real customers, make it easy for them, and reply to what they write.",
            },
          ]}
        />
      </section>

      <section className="container section" id="small-business">
        <div className="hub-section-head">
          <div>
            <span className="section-eyebrow">LIMITED BUDGET, REAL GOALS</span>
            <h2>
              Small Business <span>SEO Services</span>
            </h2>
            <p>
              Small business SEO services should be focused, not watered down.
              With a limited budget, chasing every keyword is a mistake. Choose
              your most valuable services, fix those pages, strengthen your local
              presence and grow from there. The common complaint from owners is
              paying monthly and never seeing itemized work, so insist on seeing
              it from month one.
            </p>
          </div>
        </div>
        <div className="three-grid hub-card-grid">
          <article className="glass hub-type-card">
            <span className="category-icon tone-amber"><Store size={26} strokeWidth={1.6} /></span>
            <h3>Affordable SEO Services</h3>
            <p>
              Affordable should mean a smaller, honest scope, not automated
              tactics. Compare what each proposal actually does each month, who
              does it, and what you keep if you stop.
            </p>
            <p className="hub-ask"><strong>Ask for:</strong> scope, deliverables and notice period in writing.</p>
          </article>
          <article className="glass hub-type-card">
            <span className="category-icon tone-lavender"><BadgeCheck size={26} strokeWidth={1.6} /></span>
            <h3>Monthly SEO Services</h3>
            <p>
              A monthly retainer fits steady work: content, page improvements,
              local updates and reporting. Insist on a monthly list of completed
              tasks, not monitoring alone.
            </p>
            <p className="hub-ask"><strong>Ask for:</strong> a sample report before you sign anything.</p>
          </article>
          <article className="glass hub-type-card">
            <span className="category-icon tone-pink"><Compass size={26} strokeWidth={1.6} /></span>
            <h3>Freelance and SEO Consultant Services</h3>
            <p>
              A freelancer handles a defined slice, such as page updates or a
              migration. A consultant audits, advises and trains your team while
              your people implement. Both can beat a big agency on fit.
            </p>
            <p className="hub-ask"><strong>Ask for:</strong> who does the work, and what access they need.</p>
          </article>
        </div>
        <InlineQuestions
          items={[
            {
              question: "How do I know if a monthly retainer is doing anything?",
              answer:
                "You should receive a list of completed tasks, the pages changed and why, and Search Console numbers for your key pages, tied to calls or inquiries where you track them. If a report cannot itemize the work, treat that as the answer.",
            },
            {
              question: "What should I check myself before hiring anyone?",
              answer:
                "Confirm Google has indexed your key pages, look at clicks and impressions in Google Search Console, and note which competitors appear for your main services. A baseline you recorded yourself is the fairest yardstick for any provider.",
            },
          ]}
        />
      </section>

      <section className="container section" id="copywriting">
        <div className="hub-section-head">
          <div>
            <span className="section-eyebrow">PAGES THAT ANSWER AND SELL</span>
            <h2>
              SEO Copywriting Services <span>and Content Services</span>
            </h2>
            <p>
              Copywriting services focus on pages that sell, such as service,
              product and landing pages. Content writing services create guides
              and resources that attract searchers earlier. Most businesses need
              some of both, written from real customer questions, your own prices,
              process and photos, not generic text anyone could publish.
            </p>
          </div>
        </div>
        <div className="three-grid hub-card-grid">
          <a href="/seo-copywriting-services" className="glass hub-type-card hub-type-link">
            <span className="category-icon tone-violet"><PenLine size={26} strokeWidth={1.6} /></span>
            <h3>SEO Copywriting Services</h3>
            <p>
              Service and landing pages written to match what buyers search, answer
              their questions fast and make the next step obvious. Read the full
              guide to what this service should include.
            </p>
            <span className="text-link">Read the guide <ArrowRight size={15} /></span>
          </a>
          <article className="glass hub-type-card">
            <span className="category-icon tone-blue"><FileText size={26} strokeWidth={1.6} /></span>
            <h3>SEO Content Writing Services</h3>
            <p>
              Guides, comparisons and resources tied to the questions your buyers
              ask, mapped to topics before writing starts. Publishing more pages without a map
              is how budgets disappear.
            </p>
            <p className="hub-ask"><strong>Ask for:</strong> a content plan tied to target searches.</p>
          </article>
          <article className="glass hub-type-card">
            <span className="category-icon tone-mint"><Search size={26} strokeWidth={1.6} /></span>
            <h3>On Page SEO Services</h3>
            <p>
              Titles, headings, meta descriptions, internal links and image alt
              text improved page by page. Each important page targets one main
              topic and answers the searcher quickly.
            </p>
            <p className="hub-ask"><strong>Ask for:</strong> a log of pages changed and the reason.</p>
          </article>
        </div>
      </section>

      <section className="container section" id="technical">
        <div className="hub-section-head">
          <div>
            <span className="section-eyebrow">BIGGER SITES, BIGGER RISKS</span>
            <h2>
              Technical, Ecommerce <span>and Enterprise SEO Services</span>
            </h2>
            <p>
              Technical work removes the hidden barriers between your website and
              Google and Bing: crawl errors, indexing problems, redirects,
              duplicate pages, mobile issues, Core Web Vitals and page speed,
              XML sitemaps, robots.txt, HTTPS and schema markup. Ecommerce and
              enterprise sites add scale,
              where one template error can affect thousands of pages, so testing
              and careful releases matter as much as the fixes.
            </p>
          </div>
        </div>
        <div className="three-grid hub-card-grid">
          <article className="glass hub-type-card">
            <span className="category-icon tone-blue"><Wrench size={26} strokeWidth={1.6} /></span>
            <h3>Technical SEO Services</h3>
            <p>
              Audits that rank issues by impact and effort, covering Core Web
              Vitals, XML sitemap and robots.txt errors, broken schema markup,
              HTTPS and redirect problems, then fix them or hand your developers
              a clear list. A useful audit is never a raw tool export with no
              explanation.
            </p>
            <p className="hub-ask"><strong>Ask for:</strong> prioritized fixes and who implements them.</p>
          </article>
          <article className="glass hub-type-card">
            <span className="category-icon tone-amber"><ShoppingBag size={26} strokeWidth={1.6} /></span>
            <h3>Ecommerce and Shopify SEO Services</h3>
            <p>
              Category pages built around how shoppers search, unique product
              copy, duplicate filter pages controlled, and redirects handled when
              products move. Start with your most profitable categories.
            </p>
            <p className="hub-ask"><strong>Ask for:</strong> a category plan before more product pages.</p>
          </article>
          <article className="glass hub-type-card">
            <span className="category-icon tone-lavender"><Building2 size={26} strokeWidth={1.6} /></span>
            <h3>Enterprise and International SEO Services</h3>
            <p>
              Templates, automation, several teams or several countries, with
              reporting everyone can trust. The provider should explain release
              testing and how changes are rolled back if something breaks.
            </p>
            <p className="hub-ask"><strong>Ask for:</strong> change logs and measurement by market.</p>
          </article>
        </div>
      </section>


      <section className="container section" id="off-page">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">AUTHORITY YOU EARN</span>
            <h2>
              Off Page SEO, Link Building <span>and Digital PR</span>
            </h2>
            <p>
              Off page work is everything that happens away from your website:
              earning backlinks from relevant, trusted sites, digital PR that
              gets your business mentioned, and keeping listings and reviews
              consistent. It is a core type of SEO service, and also the type
              most often sold badly, so judge it by quality and relevance,
              never by link count.
            </p>
          </div>
        </div>
        <div className="three-grid hub-card-grid">
          <article className="glass hub-type-card">
            <span className="category-icon tone-violet"><Sparkles size={26} strokeWidth={1.6} /></span>
            <h3>Link Building Services</h3>
            <p>
              Earned links from sites your customers actually read: local
              organizations, trade publications, suppliers and useful resources
              you publish. A link should make sense to a human reader first.
            </p>
            <p className="hub-ask"><strong>Ask for:</strong> the live links earned each month and the pages they support.</p>
          </article>
          <article className="glass hub-type-card">
            <span className="category-icon tone-blue"><Compass size={26} strokeWidth={1.6} /></span>
            <h3>Digital PR Services</h3>
            <p>
              Stories, data and expert comment that journalists and industry
              sites want to cite. Digital PR builds brand authority that helps
              classic rankings and AI citations at the same time.
            </p>
            <p className="hub-ask"><strong>Ask for:</strong> coverage earned, not pitches sent.</p>
          </article>
          <article className="glass hub-type-card">
            <span className="category-icon tone-mint"><ShieldCheck size={26} strokeWidth={1.6} /></span>
            <h3>Link Audit Services</h3>
            <p>
              A review of who already links to you, which links help, and which
              spammy links from a previous provider may be hurting you, with a
              cleanup plan before new links are chased.
            </p>
            <p className="hub-ask"><strong>Ask for:</strong> the audit findings in plain language, with priorities.</p>
          </article>
        </div>
      </section>

      <section className="container section hv-light hv-light-cream" id="cost">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">REAL NUMBERS, SOURCED</span>
            <h2>
              How Much SEO Services Cost <span>in the United States</span>
            </h2>
            <p>
              Most providers charge a monthly retainer, an hourly rate or a
              fixed project fee. The figures below come from two sources,
              shown separately so each number stays with the source that
              published it.{" "}
              <a href="https://www.webfx.com/seo/pricing/" className="text-link">
                WebFX SEO pricing
              </a>{" "}
              lists retainers at $1,000 to $5,000 per month, small business
              SEO at $1,500 to $3,500 per month, hourly SEO at $75 to $200
              and project SEO at $500 to $5,000, checked December 29, 2026.
              Separately, the{" "}
              <a href="https://ahrefs.com/blog/seo-pricing" className="text-link">
                Ahrefs survey of 439 SEO providers
              </a>{" "}
              is a global survey, published December 17, 2023, page updated
              August 2024, checked December 29, 2026. It found an average
              of $2,917 per month, a most common retainer of $501 to $1,000,
              and 63 percent of businesses paying $500 to $5,000 per month.
              Treat every figure as a yardstick for comparing quotes, not as
              a price promise for your market.
            </p>
          </div>
        </div>
        <div className="hub-problem-strip glass">
          <div>
            <Wallet size={22} />
            <strong>$1,000 to $5,000 per month</strong>
            <span>WebFX SEO retainer range, checked December 29, 2026.</span>
          </div>
          <div>
            <Wallet size={22} />
            <strong>$1,500 to $3,500 per month</strong>
            <span>WebFX small business SEO range, checked December 29, 2026.</span>
          </div>
          <div>
            <Wallet size={22} />
            <strong>$75 to $200 per hour</strong>
            <span>WebFX hourly SEO range, checked December 29, 2026.</span>
          </div>
          <div>
            <Wallet size={22} />
            <strong>$2,917 per month average</strong>
            <span>Ahrefs global survey average. Most common retainer $501 to $1,000.</span>
          </div>
        </div>
        <BarChart
          title="Monthly SEO fees by source, per month"
          note="Monthly fees only. WebFX checked Dec 29, 2026. Ahrefs global survey checked Dec 29, 2026"
          rows={[
            { label: "WebFX retainer, top of range per month", value: 5000, display: "$1,000 to $5,000 / month" },
            { label: "WebFX small business, top of range per month", value: 3500, display: "$1,500 to $3,500 / month" },
            { label: "Ahrefs average per month, global survey", value: 2917, display: "$2,917 average / month" },
            { label: "Ahrefs most common retainer, top of band per month", value: 1000, display: "$501 to $1,000 / month" },
          ]}
          caption="Monthly fees only, bars scaled to the top of each range or the average shown. One-off project fees are charted separately below because a project total is not a monthly cost. Hourly rates are in the table, not charted, for the same reason."
        />
        <BarChart
          title="One-off SEO project fees by source, per project"
          note="Project fees only, not monthly. WebFX checked Dec 29, 2026. Ahrefs global survey checked Dec 29, 2026"
          rows={[
            { label: "WebFX project SEO, top of range per project", value: 5000, display: "$500 to $5,000 / project" },
            { label: "Ahrefs most popular project band, top of band per project", value: 5000, display: "$2,501 to $5,000 / project" },
          ]}
          caption="One-off project fees only. Do not add these to the monthly figures above. In the Ahrefs global survey the $2,501 to $5,000 band was the most popular at 21.2 percent of respondents, while 50.6 percent charge $2,000 or less per project. Use the table below to compare quotes, source by source."
        />
        <div className="table-wrap hub-table-wrap glass">
          <table className="comparison-table hub-table">
            <caption className="hub-table-caption">
              SEO services cost figures by pricing model, each row with its own source and checked date
            </caption>
            <thead>
              <tr>
                <th scope="col">Pricing model</th>
                <th scope="col">Figure</th>
                <th scope="col">Source and date</th>
                <th scope="col">Check before you sign</th>
              </tr>
            </thead>
            <tbody>
              <tr><th scope="row">Monthly retainer</th><td>$1,000 to $5,000 per month</td><td><a href="https://www.webfx.com/seo/pricing/" className="text-link">WebFX SEO pricing</a>, checked December 29, 2026</td><td>Itemized monthly deliverables and notice period</td></tr>
              <tr><th scope="row">Small business SEO</th><td>$1,500 to $3,500 per month</td><td><a href="https://www.webfx.com/seo/pricing/" className="text-link">WebFX SEO pricing</a>, checked December 29, 2026</td><td>Exactly which tasks happen each month</td></tr>
              <tr><th scope="row">Hourly SEO</th><td>$75 to $200 per hour</td><td><a href="https://www.webfx.com/seo/pricing/" className="text-link">WebFX SEO pricing</a>, checked December 29, 2026</td><td>Estimate or cap agreed in writing first</td></tr>
              <tr><th scope="row">Project SEO</th><td>$500 to $5,000 per project</td><td><a href="https://www.webfx.com/seo/pricing/" className="text-link">WebFX SEO pricing</a>, checked December 29, 2026</td><td>Fixed scope, milestones and redirect plan</td></tr>
              <tr><th scope="row">Average monthly spend, global survey</th><td>$2,917 per month average. Most common retainer $501 to $1,000. Most businesses, 63 percent, pay $500 to $5,000 per month</td><td><a href="https://ahrefs.com/blog/seo-pricing" className="text-link">Ahrefs survey of 439 SEO providers</a>, published December 17, 2023, checked December 29, 2026</td><td>Global survey, not a United States price list</td></tr>
              <tr><th scope="row">Hourly rate, global survey</th><td>$111 per hour average. $75 to $100 per hour at 24 percent of respondents, $100 to $150 at 25 percent, two near equal top bands</td><td><a href="https://ahrefs.com/blog/seo-pricing" className="text-link">Ahrefs survey of 439 SEO providers</a>, published December 17, 2023, checked December 29, 2026</td><td>Compare the rate with named deliverables</td></tr>
              <tr><th scope="row">Project fee, global survey</th><td>Most popular project fee band $2,501 to $5,000, at 21.2 percent of respondents. 50.6 percent charge $2,000 or less per project</td><td><a href="https://ahrefs.com/blog/seo-pricing" className="text-link">Ahrefs survey of 439 SEO providers</a>, published December 17, 2023, checked December 29, 2026</td><td>Fixed scope and milestones in writing</td></tr>
              <tr><th scope="row">United States and Canada, global survey</th><td>79.1 percent pay at least $1,001 per month. 66.7 percent pay $75 to $200 per hour</td><td><a href="https://ahrefs.com/blog/seo-pricing" className="text-link">Ahrefs survey of 439 SEO providers</a>, published December 17, 2023, checked December 29, 2026</td><td>Survey share, not a quote for your market</td></tr>
            </tbody>
          </table>
        </div>
        <p>
          What drives your quote is competition in your market, website size,
          how much the provider implements for you, and whether content and
          digital PR are included. SaaSly USA does not sell SEO services, so
          these sourced figures are here to help you judge quotes, not to
          sell you a package.
        </p>
      </section>

      <section className="container section" id="ai-search">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">SEARCH IN 2027</span>
            <h2>
              AI Search, GEO <span>and SEO Services</span>
            </h2>
            <p>
              Buyers no longer only click blue links. They read Google AI
              Overviews, ask ChatGPT, Perplexity and Gemini for recommendations,
              and often decide before visiting any website. GEO, short for
              generative engine optimization, is the work of being cited
              correctly inside those AI answers. It builds on classic SEO
              rather than replacing it: clear business information, helpful
              pages with real evidence, consistent listings and reviews, and
              authority that other sites and AI tools can verify.
            </p>
          </div>
        </div>
        <div className="three-grid hub-card-grid">
          <article className="glass hub-type-card">
            <span className="category-icon tone-violet"><Sparkles size={26} strokeWidth={1.6} /></span>
            <h3>Google AI Overviews</h3>
            <p>
              AI summaries at the top of Google results that cite sources.
              Pages that answer a question directly, with named sources and
              current numbers, are easier for an AI Overview to cite.
            </p>
            <p className="hub-ask"><strong>Ask for:</strong> which of your pages AI Overviews cite, tracked over time.</p>
          </article>
          <article className="glass hub-type-card">
            <span className="category-icon tone-blue"><Search size={26} strokeWidth={1.6} /></span>
            <h3>ChatGPT, Perplexity and Gemini</h3>
            <p>
              AI assistants recommend businesses using web content, listings,
              reviews and brand mentions. If your services, prices and areas
              are unclear or inconsistent online, the assistant may describe
              you wrongly or skip you entirely.
            </p>
            <p className="hub-ask"><strong>Ask for:</strong> AI visibility checks by platform, with screenshots or logs.</p>
          </article>
          <article className="glass hub-type-card">
            <span className="category-icon tone-mint"><BadgeCheck size={26} strokeWidth={1.6} /></span>
            <h3>AI SEO and GEO Services</h3>
            <p>
              Entity clarity, citable guides, structured data, review strength
              and digital PR aimed at AI citations and referral traffic. No
              provider can guarantee a citation, just as none can guarantee a
              number one ranking.
            </p>
            <p className="hub-ask"><strong>Ask for:</strong> the method in plain language, and how citations are measured.</p>
          </article>
        </div>
        <GradientCards
          cols={4}
          items={[
            [BadgeCheck, "Clear business information", "Services, prices and areas stated plainly, so AI tools can describe you correctly."],
            [FileText, "Citable pages", "Direct answers with named sources and current numbers that an AI Overview can cite."],
            [MapPin, "Consistent listings and reviews", "Profile, listings and reviews that agree with each other across the web."],
            [Search, "Measured citations", "AI visibility checked by platform over time, with no guaranteed placement promised."],
          ]}
        />
        <p>
          Doing SEO yourself with AI help is realistic for basics: drafting,
          outlines and checklists. Paying a provider makes sense when the work
          is technical, competitive or simply more than you can sustain every
          month. The FAQ below answers the common AI and do it yourself
          questions directly.
        </p>
      </section>

      <section className="container section" id="tools">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">THE TOOLKIT</span>
            <h2>
              SEO Tools <span>Providers Use</span>
            </h2>
            <p>
              Five widely used tools are Semrush, Ahrefs, Screaming Frog,
              Surfer and SE Ranking. A provider does not need all five, but
              should be able to name the tools behind your audit and reports.
              Starting prices below change often, so verify current pricing
              on the vendor site before you buy anything.
            </p>
          </div>
        </div>
        <div className="three-grid hub-card-grid">
          {[
            ["Semrush", "Keyword research, competitor analysis and rank tracking in one platform. Plans from about $117 per month, check the vendor for current pricing."],
            ["Ahrefs", "Backlink analysis, competitor research and content gap finding. Plans from about $29 per month, check the vendor for current pricing."],
            ["Screaming Frog", "Technical crawls that find broken links, redirect chains and indexing problems. Free up to 500 URLs, paid from $279 per year, check the vendor for current pricing."],
            ["Surfer", "Content optimization that compares your page against pages already ranking for the same search."],
            ["SE Ranking", "Rank tracking, website audits and competitor checks, often used by smaller agencies and freelancers."],
            ["Search Console and GA4", "Google Search Console shows clicks, impressions and indexing. Google Analytics 4 shows what visitors do next. Both are free and should sit in your account."],
          ].map(([name, text]) => (
            <article className="glass hub-type-card" key={name}>
              <span className="category-icon tone-blue"><Wrench size={26} strokeWidth={1.6} /></span>
              <h3>{name}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <p>
          Want the tool side in depth? Read our{" "}
          <a href="/seo-ppc-tools" className="text-link">SEO PPC tools guide</a>{" "}
          for how search tools compare by job.
        </p>
      </section>

      <section className="container section" id="process">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">HOW THE WORK RUNS</span>
            <h2>
              SEO Process, Timeline <span>and ROI</span>
            </h2>
            <p>
              A sound engagement follows a visible sequence. If a proposal jumps
              straight to monthly link building with no audit or strategy, ask
              why. Timelines vary by market, but providers commonly quote early
              change in the first weeks after fixes, early ranking movement in
              four to six months, and fuller payoff over six to twelve months.
            </p>
          </div>
        </div>
        <FlowSteps
          title="How a sound SEO engagement runs"
          note="Early movement in four to six months, fuller payoff in six to twelve"
          steps={[
            [Compass, "Discovery and audit", "Services, margins and areas first, then technical, content, local and link checks ranked by impact."],
            [Search, "Strategy and technical fixes", "Searches mapped to pages, then indexing, speed, sitemap, robots.txt and schema repaired."],
            [PenLine, "Content and authority", "Service pages and guides that answer buyers, plus reviews, listings and earned links."],
            [BadgeCheck, "Reporting and iteration", "Work done and numbers moved every month. Keep what works, fix what does not, repeat."],
          ]}
          caption="If a proposal jumps straight to monthly link building with no audit or strategy, ask why."
        />
        <div className="hub-two-cards">
          <article className="glass hub-check-card">
            <h3>The Process, Step by Step</h3>
            <ul className="check-list">
              {[
                "Discovery: your services, margins, service areas and goals.",
                "Audit: technical, content, local and link checks, ranked by impact.",
                "Keyword strategy: searches mapped to pages you own or need.",
                "Technical fixes: indexing, Core Web Vitals, sitemap, robots.txt and schema.",
                "Content and pages: service pages and guides that answer buyers.",
                "Authority: reviews, listings, digital PR and earned links.",
                "Reporting: work done, numbers moved and next priorities, monthly.",
                "Iteration: keep what works, fix what does not, repeat.",
              ].map((item) => (
                <li key={item}><Check size={15} />{item}</li>
              ))}
            </ul>
          </article>
          <article className="glass hub-check-card">
            <h3>Measuring ROI, Not Just Rankings</h3>
            <p>
              Track impressions, click through rate, organic sessions, calls,
              bookings, conversion rate, revenue, branded search volume and AI
              citations or referral traffic. Rankings support those numbers,
              they do not replace them.
            </p>
            <p>
              <strong>Simple ROI formula:</strong> (incremental gross profit
              from organic search, minus SEO cost) divided by SEO cost,
              multiplied by 100. As an illustration only, $48,000 of extra
              gross profit against $24,000 of SEO cost is a 100 percent return.
              Your result depends on your margins and market, and no provider
              can promise it in advance.
            </p>
            <p className="hub-ask">
              <strong>Ask for:</strong> a baseline recorded before work starts,
              so progress is measured against your numbers, not their slides.
            </p>
          </article>
        </div>
        <FormulaBand
          formula="ROI = (extra gross profit from organic search - SEO cost) / SEO cost x 100"
          parts={[
            ["Extra gross profit", "Incremental profit from organic search, not revenue alone"],
            ["SEO cost", "Everything you pay the provider in the same period"],
            ["Illustration only", "$48,000 extra gross profit against $24,000 of cost is a 100 percent return"],
          ]}
          caption="Your result depends on your margins and market, and no provider can promise it in advance. Record a baseline before work starts."
        />
      </section>

      <section className="container section hv-light hv-light-sky" id="compare">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">SIDE BY SIDE</span>
            <h2>
              Compare SEO <span>Service Types</span>
            </h2>
            <p>
              Honest quotes depend on your market and website, so use the
              sourced cost ranges above as a yardstick, then compare types on
              fit, included work and the deliverable you should receive. Any
              proposal that cannot fill its row is not ready for your money.
            </p>
          </div>
        </div>
        <div className="table-wrap hub-table-wrap glass">
          <table className="comparison-table hub-table">
            <caption className="hub-table-caption">
              SEO service types compared by best fit, included work, deliverable to ask for and warning signs
            </caption>
            <thead>
              <tr>
                <th scope="col">Service type</th>
                <th scope="col">Best for</th>
                <th scope="col">Should include</th>
                <th scope="col">Deliverable to ask for</th>
                <th scope="col">Watch out for</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Local SEO services", "One city or service area", "Google Business Profile, listings, service pages, reviews", "Monthly profile and listing change list", "Paid reviews or paid local ranking claims"],
                ["Small business SEO services", "Limited budget, clear goals", "Key service pages, local presence, content, reporting", "Itemized monthly task list", "Vague reports with rankings only"],
                ["SEO copywriting services", "Traffic without inquiries", "Service and landing pages matched to buyer searches", "Pages delivered with target searches named", "Generic text with no customer questions"],
                ["Technical SEO services", "Slow, missing or redesigned pages", "Crawl, indexing, redirects, speed and structure fixes", "Prioritized fix list with owners", "Raw tool exports with no priorities"],
                ["Ecommerce SEO services", "Online stores", "Category pages, product copy, duplicate control", "Category plan and redirect map", "Thousands of thin filter pages"],
                ["Enterprise SEO services", "Many pages, teams or markets", "Templates, testing, automation, market reporting", "Change logs and rollback plan", "Releases with no testing"],
                ["Off page and link building services", "Good pages that nobody cites", "Digital PR, earned links, link audit and outreach", "Live links earned, with the pages they point to", "Links sold by count or private blog networks"],
                ["AI SEO and GEO services", "Buyers who ask AI tools first", "Entity clarity, citable pages, reviews and AI visibility checks", "AI citation and referral reporting by platform", "Guaranteed ChatGPT or AI Overview placement"],
                ["SEO audit services", "You do not know what is wrong", "Technical, content and local checks ranked by impact", "Prioritized fix list with owners and effort", "Raw tool exports with no explanation"],
              ].map((row) => (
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
        <InlineQuestions
          items={[
            {
              question: "Agency, freelancer or consultant: which should I hire?",
              answer:
                "Hire an agency for several skills under one roof, a freelancer for a defined slice of work, and a consultant when your team can implement but needs direction. In every case ask who will actually do the work on your account.",
            },
            {
              question: "How should I compare two SEO proposals?",
              answer:
                "Put both on the same rows: scope, named deliverables each month, reporting, timeframe, ownership and exit terms. Two proposals at the same fee can contain very different amounts of work, and vague wording hides the gap.",
            },
          ]}
        />
      </section>

      <section className="container section" id="choose">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">BUYER PROTECTION</span>
            <h2>
              How to Choose <span>SEO Services</span>
            </h2>
            <p>
              Google publishes its own advice on hiring an SEO, and it is blunter
              than most sales calls. Use the same questions on every provider,
              write the answers down, and compare like with like.
            </p>
          </div>
        </div>
        <SplitPanel
          goodTitle="Good signs in a provider"
          good={[
            "Named deliverables in writing, every month",
            "A monthly report format you can inspect before signing",
            "References and examples for a business like yours",
            "Honest timelines, with no guaranteed rankings",
            "Your domain, profile and analytics stay in your name",
          ]}
          badTitle="Red flags to walk away from"
          bad={[
            "Guaranteed first place, guaranteed traffic or a special relationship with Google",
            "Secret methods, or a refusal to explain what will change on your site",
            "Link packages sold by count, bought links or private blog networks",
            "Fake reviews, fake posts or mass produced pages with no real value",
            "Unsolicited offers that pressure you to sign before comparing",
            "Long lock in contracts with no named deliverables or exit terms",
            "Reports full of charts that never mention calls, bookings or sales",
            "Your domain, profile or analytics set up in the provider's name",
          ]}
        />
        <div className="hub-two-cards">
          <article className="glass hub-check-card">
            <h3>Questions to Ask Before You Hire</h3>
            <ul className="check-list">
              {[
                "Can you show examples of previous work for a business like mine?",
                "Do you follow the Google Search Essentials?",
                "What results do you expect, in what timeframe, and how will you measure them?",
                "What will you fix first on my website, and why?",
                "Who will do the work, including content and technical changes?",
                "Will you share every change you make to my site?",
                "What does a monthly report look like? May I see a sample?",
                "If we stop, what do I keep: content, accounts, data and access?",
              ].map((item) => (
                <li key={item}><Check size={15} />{item}</li>
              ))}
            </ul>
          </article>
          <article className="glass hub-check-card">
            <h3>Before You Sign Anything</h3>
            <ul className="check-list">
              {[
                "Your domain, website, Google Business Profile, Search Console and Analytics stay in your name.",
                "Deliverables, notice period and what you keep on exit are written into the agreement.",
                "Reporting ties work done to calls, bookings or sales, not rankings alone.",
                "You can leave without losing your content, accounts or data.",
              ].map((item) => (
                <li key={item}><Check size={15} />{item}</li>
              ))}
            </ul>
            <p className="hub-warning">
              <TriangleAlert size={15} />
              Ultimately you are responsible for the actions of any company you
              hire, so secrecy is never a small thing.
            </p>
          </article>
        </div>
        <ChecklistPanel
          title="Hiring checklist: ask every provider the same questions"
          items={[
            "Show examples of previous work for a business like mine",
            "Confirm you follow the Google Search Essentials",
            "State expected results, timeframe and how you will measure them",
            "Name what you will fix first on my website, and why",
            "Say who does the work, including content and technical changes",
            "Share every change you make to my site",
            "Show what a monthly report looks like",
            "Confirm what I keep if we stop: content, accounts, data and access",
          ]}
        />
        <article className="glass hub-check-card" style={{ marginTop: 20 }}>
          <h3>SEO Services Companies and Best Lists: How to Judge Any List</h3>
          <p>
            Searches for SEO services companies, an SEO services list or the
            best SEO services return a mix of agency sales pages, directories
            and paid placements. This hub does not publish a best companies
            ranking, because we have not tested providers with your budget in
            your market, and an invented list would help nobody. Judge any
            company or list by the same evidence: named deliverables, a sample
            report, references you can check, clear ownership of your accounts,
            honest timelines, sourced cost ranges like the ones above, and no
            guaranteed rankings or guaranteed AI citations. A list that cannot
            show how it judged providers is advertising, not advice.
          </p>
        </article>
      </section>

      <section className="container section" aria-label="Related guides">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">KEEP READING</span>
            <h2>
              Related <span>SEO Services Guides</span>
            </h2>
          </div>
        </div>
        <div className="hub-related-grid">
          <a href="/seo-copywriting-services" className="glass hub-related-card">
            <PenLine size={24} />
            <h3>SEO Copywriting Services</h3>
            <p>What copywriting services include, how to choose a provider and what to check before you hire.</p>
            <span className="text-link">Read the guide <ArrowRight size={15} /></span>
          </a>
          <Link to="/marginal-revenue-formula" className="glass hub-related-card">
            <Compass size={24} />
            <h3>Marginal Revenue Formula</h3>
            <p>What one more sale actually adds, with a free calculator and worked examples.</p>
            <span className="text-link">Learn the formula <ArrowRight size={15} /></span>
          </Link>
          <Link to="/how-we-review" className="glass hub-related-card">
            <ShieldCheck size={24} />
            <h3>How We Review</h3>
            <p>The standard behind these guides: sources named, limits stated and relationships disclosed.</p>
            <span className="text-link">Inside our process <ArrowRight size={15} /></span>
          </Link>
          <a href="/seo-ppc-tools" className="glass hub-related-card">
            <Wrench size={24} />
            <h3>SEO PPC Tools</h3>
            <p>The tools behind audits, rank tracking and reporting, compared by job with free and paid options.</p>
            <span className="text-link">Compare tools <ArrowRight size={15} /></span>
          </a>
        </div>
      </section>

      <section className="container section hv-light hv-light-lavender" id="faq" aria-label="Frequently asked questions">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">QUESTIONS, ANSWERED</span>
            <h2>
              SEO Services <span>FAQ</span>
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
          <span className="eyebrow">START WITH THE PROBLEM</span>
          <h2>
            SEO Services Company
            <br />
            <span>Checks</span>
          </h2>
          <p>Compare types above, ask every provider the same questions, and keep ownership of your accounts.</p>
          <a href="#compare" className="button primary">
            Compare Service Types <ArrowRight size={18} />
          </a>
          <div className="cta-orbit" aria-hidden="true" />
        </div>
        <DisclosureNote />
      </section>
      <AllGuides />
      <MascotChat pageTitle="SEO Services" summary="SEO services help a business earn visibility in Google and AI search. This guide explains types, sourced cost figures, what is included, and what to check before you hire." faqs={faqs} />
    </main>
  );
}
