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
import { MascotChat, PageTools } from "@/components/saasly/value-stack";
import { PreviewNote } from "@/components/saasly/site";
import {
  breadcrumbSchema,
  faqSchema,
  jsonLdScript,
  pageHead,
} from "@/lib/catalog";

// Category hub sample, local only. Navigational and list intent: this page maps
// the types of SEO services and how to choose between them. It is not the
// future "seo services" keyword page and SaaSly USA does not sell SEO services.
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
      "United States ranges captured from the Google AI Overview on 26 December 2026 put ongoing monthly retainers at about $1,500 to $5,000 per month, hourly consulting at about $75 to $300 per hour, larger projects at about $5,000 to $30,000 and smaller audits or fixes at about $500 to $5,000. Smaller local campaigns can cost less and enterprise work much more. Compare written proposals on scope and deliverables, not price alone.",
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
      "They can be, if customers already search for what you offer and one new sale has real value. Start with the service closest to revenue, such as local search for a service area business, track calls and enquiries, and increase the budget only when the numbers make sense.",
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
    question: "Do I need a new website before starting SEO?",
    answer:
      "Usually not. Many websites can be improved as they are. A rebuild makes sense when the platform is insecure, very slow or too difficult to edit. If you do redesign, involve SEO help early, because a redesign is an easy time to break rankings that already work.",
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
    question: "Is SEO dead or evolving in 2026?",
    answer:
      "Evolving, not dead. Searchers still use Google and Bing, and they now also ask ChatGPT, Perplexity and Gemini and read Google AI Overviews. The work that is dying is low effort generic content, bulk link packages and judging success by one ranking alone when an AI summary may answer first. Useful pages, clear entities, real authority and being cited by AI answers matter more.",
  },
  {
    question: "Can ChatGPT do SEO?",
    answer:
      "ChatGPT can help draft outlines, summarise research, suggest page improvements and explain technical terms. It cannot know your live rankings, crawl your whole website, fix code, earn links or take responsibility for claims it invents. Use it as an assistant, then check every fact, number and recommendation against Search Console, your analytics and primary sources.",
  },
  {
    question: "Is AI replacing SEO?",
    answer:
      "AI is replacing some repetitive SEO tasks, such as first drafts, clustering keywords and summarising reports. It is not replacing the need to be found, understood and trusted in search. If anything, AI answers raise the bar: your business information, pages and reviews must be clear and consistent enough for Google AI Overviews, ChatGPT, Perplexity and Gemini to cite you correctly.",
  },
  {
    question: "What is replacing SEO?",
    answer:
      "Nothing has replaced SEO outright. The label is widening. Alongside classic Google and Bing rankings, providers now talk about GEO, short for generative engine optimization, and AEO, short for answer engine optimization. In plain terms, that means earning visibility and citations inside AI generated answers as well as in the traditional list of links.",
  },
  {
    question: "What's better than SEO?",
    answer:
      "It depends on the job. Google Ads is faster when you need leads this week. A strong Google Business Profile and reviews can matter more than blog posts for a local trade. Email, referrals and partnerships can beat search for repeat business. SEO is usually the long term compounding channel, not the only channel a business should rely on.",
  },
  {
    question: "Should you pay for SEO services?",
    answer:
      "Pay when customers search for what you sell, one new customer is worth real money, and you lack the time or skill to do the work well yourself. Do not pay for guaranteed rankings, secret methods or link packages sold by count. A sensible first step is often a fixed fee audit with priorities, then only the work that audit proves you need.",
  },
  {
    question: "Can I learn SEO in 3 months?",
    answer:
      "Yes, you can learn the working basics in three months: keyword research, page titles and headings, internal links, Google Business Profile, Search Console, basic technical checks and how to read a report. Three months will not make you an expert in migrations, large ecommerce sites or competitive national markets, but it is enough to improve a small website and judge a provider.",
  },
  {
    question: "Can I learn SEO in 1 week?",
    answer:
      "In one week you can learn the vocabulary and complete a starter checklist: claim your Google Business Profile, check indexing in Search Console, improve your main service page titles and answer real customer questions on those pages. You cannot master technical SEO, link earning or AI search visibility in a week, and any course promising that is overselling.",
  },
  {
    question: "What are the top 5 SEO tools?",
    answer:
      "The five tools named in the Google AI Overview captured on 26 December 2026 were Semrush, Ahrefs, Screaming Frog SEO Spider, Surfer and SE Ranking. Semrush and Ahrefs cover keyword, competitor and backlink research, Screaming Frog crawls a site for technical problems, Surfer helps optimise page content, and SE Ranking covers rank tracking and audits. Google Search Console and Google Analytics 4 remain the free essentials underneath all of them.",
  },
  {
    question: "How much do freelancers charge for SEO?",
    answer:
      "Freelancers and consultants commonly charge by the hour or by a defined project. The United States hourly range captured on 26 December 2026 was about $75 to $300 per hour, with experience, specialism and market competition driving where a quote lands. Ask for a fixed scope, named deliverables and a cap or estimate in writing before work starts.",
  },
  {
    question: "Why is SEO so expensive?",
    answer:
      "Because good SEO is skilled labour across several jobs at once: research, technical fixes, writing, design changes, local listings, digital PR and reporting, sustained over months against competitors doing the same. Cheap packages cut those corners with automation and bought links, which can cost more to clean up. Judge price against itemised work, not against a promise.",
  },
];


export const Route = createFileRoute("/category/seo-services")({
  head: () => ({
    ...pageHead(
      "SEO Services: Types, Cost, How to Choose 2026",
      "Compare SEO services by type, United States cost ranges, AI search and tools, with red flags and questions to ask before you hire.",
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
        eyebrow="Category Hub · Updated December 2026"
        title="SEO Services"
        subcopy="SEO services for your website, explained by type with United States cost ranges, AI search visibility and tools, so you can compare providers on scope, not sales talk."
        primary={{ label: "See Cost Ranges", href: "#cost" }}
        secondary={{ label: "How to Choose", href: "#choose" }}
        trust={["Independent guide", "SaaSly USA does not sell SEO services", "No guaranteed rankings, ever"]}
        caption="Choose the work before you choose the provider."
        chip={{ label: "Match the service", detail: "Local, technical, content or audit first" }}
      />
      <PageTools title="SEO Services" summary="SEO services help a business earn visibility in Google and AI search. This guide explains types, United States cost ranges, what is included, and what to check before you hire." pdfHref="/pdf/seo-services-guide.pdf" pdfLabel="Free PDF: SEO Services Guide" />

      <section className="container section" aria-label="What SEO services are">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">THE SHORT ANSWER</span>
            <h2>
              What SEO services are, <span>and how to use this hub.</span>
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
            <strong>Traffic arrives but enquiries do not</strong>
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
            { name: "Small Business SEO Services", tag: "Limited budget", text: "Focused work on your most valuable services, with itemised monthly tasks.", href: "#small-business" },
            { name: "SEO Copywriting Services", tag: "Pages that sell", text: "Service and landing pages matched to buyer searches and real customer questions.", href: "/seo-copywriting-services/" },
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
          text="Nearby customers, missing pages, weak enquiries or no diagnosis yet. Each problem points to a different type of SEO service, and choosing the type first stops you buying work you do not need."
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
              paying monthly and never seeing itemised work, so insist on seeing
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
                "You should receive a list of completed tasks, the pages changed and why, and Search Console numbers for your key pages, tied to calls or enquiries where you track them. If a report cannot itemise the work, treat that as the answer.",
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
          <a href="/seo-copywriting-services/" className="glass hub-type-card hub-type-link">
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
            <p className="hub-ask"><strong>Ask for:</strong> prioritised fixes and who implements them.</p>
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
              organisations, trade publications, suppliers and useful resources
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
              fixed project fee. The ranges below come from the Google AI
              Overview for this topic captured on 26 December 2026, which cited
              pricing sources including Ahrefs and WebFX. As a vendor check,
              Network Solutions published matching ranges on its SEO services
              page when checked the same day: basic work at $500 to $1,500 per
              month, comprehensive programs at $1,500 to $5,000 or more per
              month, project work at $2,500 to $30,000 or more, and consultants
              at $100 to $300 per hour. Treat every range as a yardstick for
              comparing quotes, not as a price promise for your market.
            </p>
          </div>
        </div>
        <div className="hub-problem-strip glass">
          <div>
            <Wallet size={22} />
            <strong>$1,500 to $5,000 per month</strong>
            <span>Typical ongoing monthly retainer for a small or midsize business.</span>
          </div>
          <div>
            <Wallet size={22} />
            <strong>$75 to $300 per hour</strong>
            <span>Hourly consulting and freelance specialist time.</span>
          </div>
          <div>
            <Wallet size={22} />
            <strong>$5,000 to $30,000 per project</strong>
            <span>Larger projects such as migrations and full website overhauls.</span>
          </div>
          <div>
            <Wallet size={22} />
            <strong>$500 to $5,000 per audit</strong>
            <span>Smaller audits and one off fixes, depending on website size.</span>
          </div>
        </div>
        <BarChart
          title="United States SEO cost ranges by pricing model"
          note="Captured 26 December 2026"
          rows={[
            { label: "Basic or local plan, per month", value: 1500, display: "$500 to $1,500" },
            { label: "Monthly retainer, per month", value: 5000, display: "$1,500 to $5,000" },
            { label: "SEO audit, one off", value: 5000, display: "$500 to $5,000" },
            { label: "Larger project, one off", value: 30000, display: "$5,000 to $30,000" },
          ]}
          caption="Bars are scaled to the top of each range shown on this page. Hourly consulting at $75 to $300 per hour is left off the chart because an hourly rate is not comparable with monthly and project totals. Use the table below to compare quotes."
        />
        <div className="table-wrap hub-table-wrap glass">
          <table className="comparison-table hub-table">
            <caption className="hub-table-caption">
              United States SEO services cost ranges by pricing model, captured 26 December 2026
            </caption>
            <thead>
              <tr>
                <th scope="col">Pricing model</th>
                <th scope="col">Typical range</th>
                <th scope="col">Best for</th>
                <th scope="col">Check before you sign</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Monthly retainer", "$1,500 to $5,000 per month", "Steady content, technical and local work", "Itemised monthly deliverables and notice period"],
                ["Basic or local plan", "$500 to $1,500 per month", "One location, focused scope", "Exactly which tasks happen each month"],
                ["Hourly consulting", "$75 to $300 per hour", "Advice, audits and defined fixes", "Estimate or cap agreed in writing first"],
                ["Project fee", "$5,000 to $30,000", "Migrations, redesigns and overhauls", "Fixed scope, milestones and redirect plan"],
                ["SEO audit", "$500 to $5,000", "Finding out what is wrong first", "Priorities ranked by impact, not a raw export"],
              ].map((row) => (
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
        <p>
          Smaller local campaigns can sit below these ranges and enterprise
          programs far above them. What drives your quote is competition in
          your market, website size, how much the provider implements for you,
          and whether content and digital PR are included. SaaSly USA does not
          sell SEO services, so these ranges are here to help you judge quotes,
          not to sell you a package.
        </p>
      </section>

      <section className="container section" id="ai-search">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">SEARCH IN 2026</span>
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
              The five tools named in the Google AI Overview captured on
              26 December 2026 were Semrush, Ahrefs, Screaming Frog, Surfer and
              SE Ranking. A provider does not need all five, but should be able
              to name the tools behind your audit and reports. Tool prices
              below are the starting figures shown in that capture, so verify
              current pricing on the vendor site before you buy anything.
            </p>
          </div>
        </div>
        <div className="three-grid hub-card-grid">
          {[
            ["Semrush", "Keyword research, competitor analysis and rank tracking in one platform. Shown from about $117 per month in the capture."],
            ["Ahrefs", "Backlink analysis, competitor research and content gap finding. Plans shown from $29 per month in the capture."],
            ["Screaming Frog", "Technical crawls that find broken links, redirect chains and indexing problems. Free up to 500 URLs, paid from $279 per year in the capture."],
            ["Surfer", "Content optimisation that compares your page against pages already ranking for the same search."],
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
          <a href="/seo-ppc-tools/" className="text-link">SEO PPC tools guide</a>{" "}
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
              Compare SEO Service Types <span>Before You Hire</span>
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
                ["Small business SEO services", "Limited budget, clear goals", "Key service pages, local presence, content, reporting", "Itemised monthly task list", "Vague reports with rankings only"],
                ["SEO copywriting services", "Traffic without enquiries", "Service and landing pages matched to buyer searches", "Pages delivered with target searches named", "Generic text with no customer questions"],
                ["Technical SEO services", "Slow, missing or redesigned pages", "Crawl, indexing, redirects, speed and structure fixes", "Prioritised fix list with owners", "Raw tool exports with no priorities"],
                ["Ecommerce SEO services", "Online stores", "Category pages, product copy, duplicate control", "Category plan and redirect map", "Thousands of thin filter pages"],
                ["Enterprise SEO services", "Many pages, teams or markets", "Templates, testing, automation, market reporting", "Change logs and rollback plan", "Releases with no testing"],
                ["Off page and link building services", "Good pages that nobody cites", "Digital PR, earned links, link audit and outreach", "Live links earned, with the pages they point to", "Links sold by count or private blog networks"],
                ["AI SEO and GEO services", "Buyers who ask AI tools first", "Entity clarity, citable pages, reviews and AI visibility checks", "AI citation and referral reporting by platform", "Guaranteed ChatGPT or AI Overview placement"],
                ["SEO audit services", "You do not know what is wrong", "Technical, content and local checks ranked by impact", "Prioritised fix list with owners and effort", "Raw tool exports with no explanation"],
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
              How to Choose SEO Services <span>Without Getting Burned</span>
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
            "Guaranteed first place or a special relationship with Google",
            "Secret methods, or refusing to explain site changes",
            "Link packages sold by count or private blog networks",
            "Fake reviews or mass produced pages with no real value",
            "Long lock in contracts with no exit terms",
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
            <h3>Red Flags in SEO Services</h3>
            <ul className="check-list negative">
              {[
                "Guaranteed first place, guaranteed traffic or a special relationship with Google.",
                "Secret methods, or a refusal to explain what will change on your site.",
                "Link packages sold by count, bought links or private blog networks.",
                "Fake reviews, fake posts or mass produced pages with no real value.",
                "Unsolicited offers that pressure you to sign before comparing.",
                "Long lock in contracts with no named deliverables or exit terms.",
                "Reports full of charts that never mention calls, bookings or sales.",
                "Your domain, profile or analytics set up in the provider name.",
              ].map((item) => (
                <li key={item}><X size={15} />{item}</li>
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
          <a href="/seo-copywriting-services/" className="glass hub-related-card">
            <PenLine size={24} />
            <h3>SEO Copywriting Services</h3>
            <p>What copywriting services include, how to choose a provider and what to check before you hire.</p>
            <span className="text-link">Read the guide <ArrowRight size={15} /></span>
          </a>
          <Link to="/services" className="glass hub-related-card">
            <Compass size={24} />
            <h3>All Service Guides</h3>
            <p>Browse the service guides on SaaSly USA, from SEO services to software development services.</p>
            <span className="text-link">Browse services <ArrowRight size={15} /></span>
          </Link>
          <Link to="/how-we-review" className="glass hub-related-card">
            <ShieldCheck size={24} />
            <h3>How We Review</h3>
            <p>The standard behind these guides: sources named, limits stated and relationships disclosed.</p>
            <span className="text-link">Inside our process <ArrowRight size={15} /></span>
          </Link>
          <a href="/seo-ppc-tools/" className="glass hub-related-card">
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
            Pick the Service Type.
            <br />
            <span>Then Pick the Provider.</span>
          </h2>
          <p>Compare types above, ask every provider the same questions, and keep ownership of your accounts.</p>
          <a href="#compare" className="button primary">
            Compare Service Types <ArrowRight size={18} />
          </a>
          <div className="cta-orbit" aria-hidden="true" />
        </div>
        <PreviewNote />
      </section>
      <MascotChat pageTitle="SEO Services" summary="SEO services help a business earn visibility in Google and AI search. This guide explains types, United States cost ranges, what is included, and what to check before you hire." faqs={faqs} />
    </main>
  );
}
