import { createFileRoute, Link } from "@tanstack/react-router";
import { numericFieldProps, parseNumericField } from "@/lib/numeric-field";
import { NumericFieldNote } from "@/components/saasly/numeric-note";
import { useMemo, useState } from "react";
import { ArrowRight, BadgeCheck, Building2, ClipboardList, Compass, FileText, Globe2, Languages, MapPin, PhoneCall, Scale, Search, ShieldCheck, Star, TriangleAlert, Wallet } from "lucide-react";
import { SampleHero } from "@/components/saasly/hero";
import { ImageBand } from "@/components/saasly/home-visuals";
import { BarChart, ChecklistPanel, FlowSteps, GradientCards, SplitPanel, VividCarousel } from "@/components/saasly/page-visuals";
import { MascotChat, PageTools } from "@/components/saasly/value-stack";
import { DisclosureNote } from "@/components/saasly/site";
import { breadcrumbSchema, faqSchema, jsonLdScript, pageHead } from "@/lib/catalog";

// Primary keyword: international seo services. SaaSly USA does not sell SEO
// services. Independent comparison guide. Prices are named published
// figures read November to December 2026, never a quote.
const faqs = [
  { question: "What are international SEO services?", answer: "International SEO services help your site rank in more than one country or language. The work covers URL structure, hreflang, native keyword research, localized content, country-level links and reporting split by market, beyond simple translation." },
  { question: "What do international SEO services include?", answer: "A complete program includes market and language research, a structure decision (country domains, subfolders or subdomains), hreflang and canonical setup, localized pages, technical fixes, regional link earning, non-Google engine coverage where needed, and reporting by country and language." },
  { question: "How much do international SEO services cost?", answer: "Published figures read in late 2026 run from a $3,783 one-time setup package at Day Translations to SeoProfy international programs from $4,000 a month, most $8,000 to $10,000. Guides put one to three markets at $1,500 to $10,000 a month plus setup. Markets and languages drive the price." },
  { question: "How much do SEO services usually cost?", answer: "In the Ahrefs survey of 439 providers worldwide, the most common retainer band was $501 to $1,000 a month and the average was $2,917. International programs usually sit above that because research, content and links repeat per market." },
  { question: "What is the difference between international SEO and translation?", answer: "Translation converts words. Localization adapts keywords, currency, units, payment cues, examples and tone to how each market actually searches and buys, for example sneakers in the US and trainers in the UK. International SEO needs localization, not word-for-word translation." },
  { question: "Should I use country domains, subfolders or subdomains?", answer: "Google guidance: country domains give the clearest country signal but cost most to run; subfolders on one domain are low maintenance and share authority; subdomains allow separate hosting; URL parameters are not recommended. Most expanding businesses start with subfolders." },
  { question: "What is hreflang and why does it break?", answer: "Hreflang tags tell Google which language or regional version to show each searcher. It fails silently when return tags are missing, codes are invalid such as en-UK instead of en-GB, canonicals point to another locale, or URLs are relative. Every version must list itself and all alternates." },
  { question: "How long do international SEO services take to show results?", answer: "Structure and hreflang fixes can correct wrong-country rankings in weeks. New markets usually need three to six months for traction and six to twelve months or more for authority, per market. Judge each country separately, not blended global traffic." },
  { question: "Is international SEO worth it for a small business?", answer: "Only if buyers in other countries can actually purchase, pay and be served profitably. Three markets at $2,000 a month plus $9,000 setup cost $81,000 in year one; at $1,500 profit per customer that needs 54 customers. Start with one proven market." },
  { question: "What are affordable international SEO services?", answer: "Affordable usually means one market, subfolder structure, a counted page set and native review rather than full localization everywhere. Published entry points read in late 2026 include Day Translations setup at $3,783 one-time and general packages from $2,500 a month. Count exact scope before comparing." },
  { question: "Do international SEO services cover Baidu, Naver and Yandex?", answer: "Some do. Google is not the main engine everywhere: Baidu in China, Naver in South Korea and Yandex in some markets need their own setup. Ask which engines are included in writing; many quotes cover Google only." },
  { question: "Can ChatGPT do international SEO?", answer: "AI tools can draft translations and spot patterns, but they cannot validate native search intent, own hreflang implementation or earn regional trust. Machine translation without native review is a common cause of pages that read fine and rank nowhere." },
  { question: "Is AI replacing SEO internationally?", answer: "AI answers are changing results in every market, so clear entities, sourced facts and genuinely localized pages matter more. Businesses still need to be found, cited and chosen country by country, in classic rankings and AI answers together." },
  { question: "Can a beginner do international SEO on their own?", answer: "A beginner can pick subfolders, publish one localized market properly and check hreflang basics. Multi-market research, native content and regional links usually need specialists. Keep ownership of domains, analytics and Search Console either way." },
  { question: "How do I choose an international SEO provider?", answer: "Ask how they validate native search intent per country, who implements hreflang and redirects, whether localization and regional links are inside the fee, which engines are covered, and whether reporting is split by country and language. Compare written answers, not best-agency lists." },
];

export const Route = createFileRoute("/international-seo-services")({
  head: () => ({
    ...pageHead(
      "International SEO Services Compared 2027",
      "Compare international SEO services by published cost per market, hreflang and structure work, localization depth and reporting.",
      "/international-seo-services",
    ),
    scripts: [
      jsonLdScript(breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "SEO Services", path: "/category/seo-services" },
        { name: "International SEO Services", path: "/international-seo-services" },
      ])),
      jsonLdScript(faqSchema(faqs)),
      jsonLdScript({
        "@context": "https://schema.org", "@type": "ItemList",
        name: "International SEO services compared by published price",
        itemListElement: [
          "Day Translations SEO setup package $3,783 one-time",
          "The SEO Works general packages from $2,500 a month",
          "TripleDart from about $3,500 to $5,000 a month by guide",
          "NinjaPromo Starter subscription $4,000 a month",
          "SeoProfy international programs from $4,000 a month",
        ].map((name, i) => ({ "@type": "ListItem", position: i + 1, name })),
      }),
    ],
  }),
  component: InternationalSeoServices,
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

function MarketHelper() {
  const [marketsText, setMarketsText] = useState("3"); const markets = parseNumericField(marketsText, 1, 50, { integer: true });
  const [monthlyText, setMonthlyText] = useState("2000"); const monthly = parseNumericField(monthlyText, 1, 100000);
  const [setupText, setSetupText] = useState("9000"); const setup = parseNumericField(setupText, 0, 500000);
  const [profitText, setProfitText] = useState("1500"); const profit = parseNumericField(profitText, 1, 1000000);
  const result = useMemo(() => {
    const perMonth = markets * monthly;
    const yearOne = perMonth * 12 + setup;
    const customersYear = profit > 0 ? yearOne / profit : 0;
    const customersMonth = customersYear / 12;
    return { perMonth, yearOne, customersYear, customersMonth };
  }, [markets, monthly, setup, profit]);
  return (
    <div className="glass copy-widget">
      <h3 className="copy-widget-title">International SEO Market Helper</h3>
      <p>Enter how many markets you will enter, the monthly cost per market, one-time setup, and profit per new customer. The helper shows year-one spend and how many extra customers must arrive to break even.</p>
      <label>Markets you will enter
        <input {...numericFieldProps(marketsText, setMarketsText, { integer: true })} /><NumericFieldNote text={marketsText} min={1} max={50} integer />
      </label>
      <label>Monthly cost per market in dollars
        <input {...numericFieldProps(monthlyText, setMonthlyText)} /><NumericFieldNote text={monthlyText} min={1} max={100000} />
      </label>
      <label>One-time setup in dollars
        <input {...numericFieldProps(setupText, setSetupText)} /><NumericFieldNote text={setupText} min={0} max={500000} />
      </label>
      <label>Profit per new customer in dollars
        <input {...numericFieldProps(profitText, setProfitText)} /><NumericFieldNote text={profitText} min={1} max={1000000} />
      </label>
      <div className="hub-table-wrap">
        <table className="hub-table">
          <caption className="hub-table-caption">Your break even point at these inputs</caption>
          <thead><tr><th>Monthly total</th><th>Year-one spend</th><th>Customers per month</th><th>Customers in year one</th></tr></thead>
          <tbody>
            <tr><td>${result.perMonth.toLocaleString("en-US")}</td><td>${result.yearOne.toLocaleString("en-US")}</td><td>{result.customersMonth.toFixed(1)}</td><td>{result.customersYear.toFixed(1)}</td></tr>
          </tbody>
        </table>
      </div>
      <p className="tool-note">Worked check: 3 markets at $2,000 a month is $6,000 a month, $72,000 a year, plus $9,000 setup is $81,000. At $1,500 profit per customer you need 54 customers in year one, 4.5 a month.</p>
    </div>
  );
}

function InternationalSeoServices() {
  return (
    <main className="page-vivid">
      <SampleHero
        breadcrumb={<nav className="hub-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><ArrowRight size={12} aria-hidden="true" /><Link to="/category/seo-services">SEO Services</Link><ArrowRight size={12} aria-hidden="true" /><span aria-current="page">International SEO Services</span></nav>}
        eyebrow="Buyer Guide · 2027"
        title="International SEO Services"
        subcopy="International SEO compared by published cost per market, structure and hreflang work, localization depth and country-level reporting, so expansion does not multiply mistakes."
        primary={{ label: "Compare Providers", href: "#best" }}
        secondary={{ label: "Market Helper", href: "#budget" }}
        trust={["Independent guide", "SaaSly USA does not sell SEO services", "No affiliate links on this page"]}
        caption="Native research per market, correct structure, reporting split by country. No ranking guarantees."
        chip={{ label: "Prices read", detail: "Named providers, Nov to Dec 2026" }}
      />
      <PageTools title="International SEO Services" summary="Compare international SEO services by published cost per market, hreflang and structure work, localization depth and reporting." pdfHref="/pdf/international-seo-services-guide.pdf" pdfLabel="Free PDF: International SEO Guide" />

      <section className="container section" aria-label="The short answer">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE SHORT ANSWER</span>
          <h2>What Are <span>International SEO Services?</span></h2>
          <p className="hub-direct-answer">
            International SEO services rank your site across countries,
            languages and search engines through URL structure, hreflang,
            native keyword research, localized content and regional
            links. Published late 2026 figures run from a $3,783 setup
            package to programs from $4,000 a month. SaaSly USA does not
            sell SEO.
           Most SeoProfy programs run $8,000 to $10,000, and each added market repeats research, content and links.</p>
        </div></div>
        <ImageBand
          src="/pages/international-seo-services.webp"
          alt="Glowing world map at twilight with light threads connecting city skylines across continents above a rising website dashboard"
          title="Every market searches differently"
          text="Structure first, native intent per country, localized pages and reporting split by market, not one translated site sprayed worldwide."
          chips={["Localization, not translation", "Hreflang done right", "Reporting by country"]}
        />
        <nav className="hub-toc" aria-label="On this page">
          <a href="#best">Providers Compared</a><a href="#cost">Cost</a>
          <a href="#included">What Is Included</a><a href="#structure">Structure Choice</a>
          <a href="#timeline">Timeline</a><a href="#choose">How to Choose</a>
          <a href="#budget">Market Helper</a><a href="#related">Related Guides</a>
          <a href="#faq">FAQ</a>
        </nav>
        <div className="hub-problem-strip glass">
          <div><Wallet size={22} /><strong>Cost repeats per market</strong><span>Research, content and links multiply by country.</span></div>
          <div><TriangleAlert size={22} /><strong>Translated keyword lists</strong><span>US terms translated miss native search intent.</span></div>
          <div><Languages size={22} /><strong>Hreflang fails silently</strong><span>Wrong-country pages rank, no error message.</span></div>
          <div><PhoneCall size={22} /><strong>Blended global reporting</strong><span>Insist on country and language split numbers.</span></div>
        </div>
      </section>

      <section className="container section hv-light hv-light-cream" id="best">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">COMPARE BEFORE YOU SIGN</span>
          <h2>Best <span>International SEO Services</span> Compared</h2>
          <p>
            Best depends on the model you need: translation-led,
            full-service multi-market, subscription hours, or a web team
            rebuilding structure first. SaaSly USA has not bought these
            services and takes no affiliate fee on this page. Note that
            agencies publishing best lists often rank themselves first.
          </p>
        </div></div>
        <VividCarousel
          title="Published international SEO plans on this page"
          caption="Published figures read November to December 2026. Confirm current price, markets included, term and cancellation with each provider."
          items={[
            { name: "Day Translations", tag: "Setup package $3,783 one-time", text: "Translation-led global SEO. Vendor page lists content plus SEO from $1,500 and a setup package covering 35 pages. No monthly figure was published in the page text read." },
            { name: "The SEO Works", tag: "General packages from $2,500 a month", text: "UK agency with international coverage. The published floor is for general SEO packages, not an international program, so confirm market scope in writing." },
            { name: "TripleDart", tag: "About $3,500 to $5,000 a month", text: "B2B SaaS focus with subfolder and hreflang guidance. Guides disagree on the floor, about $3,500 versus from $5,000 checked in November 2026." },
            { name: "NinjaPromo", tag: "Starter $4,000 a month, 40 hours", text: "Subscription specialist hours with a three-month minimum. Define how hours split across hreflang, content, links and reporting per market before signing." },
            { name: "SeoProfy", tag: "International from $4,000 a month", text: "45 or more countries, 15 or more languages, most projects $8,000 to $10,000. It publishes its own starting price, unusual in this market." },
            { name: "Orbit Media, RWS, Single Grain", tag: "Price not published", text: "All appear for this search. Orbit rebuilds structure and states it does not offer translation. RWS pairs localization with SEO and GEO. Get scope and term in writing." },
          ]}
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">International SEO services by published price, model and watch outs</caption>
            <thead><tr><th>Provider</th><th>Published figure</th><th>Model</th><th>Watch out</th><th>Source and date</th></tr></thead>
            <tbody>
              <tr><td>Day Translations</td><td>Setup $3,783 one-time; content plus SEO from $1,500</td><td>Translation-led, 35-page setup</td><td>Monthly retainer figure not published on page read</td><td>Vendor page read Dec 30, 2026</td></tr>
              <tr><td>The SEO Works</td><td>From $2,500 a month</td><td>General SEO packages</td><td>Floor is not international-specific</td><td>SeoProfy comparison, Nov 2026</td></tr>
              <tr><td>TripleDart</td><td>About $3,500 to $5,000 a month</td><td>B2B SaaS multi-locale</td><td>Guides disagree on floor; confirm</td><td>Guides checked Nov to Dec 2026</td></tr>
              <tr><td>NinjaPromo</td><td>Starter $4,000 a month</td><td>40 subscription hours, 3-month minimum</td><td>Hours split across markets dilutes fast</td><td>Guides checked Dec 2026</td></tr>
              <tr><td>SeoProfy</td><td>From $4,000, most $8,000 to $10,000</td><td>Multi-market program, 45+ countries</td><td>Typical spend is double the floor</td><td>Vendor comparison, Nov 2026</td></tr>
            </tbody>
          </table>
        </div>
        <InlineQuestions items={[
          { question: "How much do international SEO services cost?", answer: "Published late 2026 figures run $3,783 one-time setup to programs from $4,000 a month, most $8,000 to $10,000 at SeoProfy. Markets and languages drive price." },
          { question: "What do international SEO services include?", answer: "Native research, structure and hreflang, localized content, technical fixes, regional links, engine coverage and reporting split by country and language." },
          { question: "How long do international SEO services take?", answer: "Fixes can correct wrong-country rankings in weeks; new markets need three to six months for traction, six to twelve for authority, per market." },
        ]} />
      </section>

      <section className="container section" id="cost">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">SOURCED COSTS</span>
          <h2>International SEO Services <span>Cost</span> Compared</h2>
          <p>
            Price follows markets times languages: research, content and
            link earning repeat in each country. The chart uses published
            monthly entry figures read in late 2026. A floor is an asking
            price, not proof of scope.
          </p>
        </div></div>
        <BarChart
          title="Published international SEO entry prices per month"
          note="Entry monthly figures, read Nov to Dec 2026"
          rows={[
            { label: "The SEO Works general from", value: 2500, display: "$2,500" },
            { label: "TripleDart low guide", value: 3500, display: "$3,500" },
            { label: "NinjaPromo Starter", value: 4000, display: "$4,000" },
            { label: "SeoProfy international from", value: 4000, display: "$4,000" },
            { label: "TripleDart high guide", value: 5000, display: "$5,000" },
          ]}
          caption="Entry figures only; typical multi-market spend is higher. TripleDart floor disagrees across guides. Day Translations setup is one-time and excluded from this monthly chart."
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">Range guides and annual math, shown with limits</caption>
            <thead><tr><th>Source</th><th>Figure</th><th>What it measures</th><th>Limit</th></tr></thead>
            <tbody>
              <tr><td>Upraise guide, Nov 2026</td><td>1 to 3 markets $1,500 to $10,000 a month, setup $5,000 to $25,000</td><td>Agency retainer ranges by market count</td><td>Guide ranges, not a quote</td></tr>
              <tr><td>DesignRush, Dec 2026</td><td>$500 to $2,000 a month, $75 to $100 an hour</td><td>Directory rate bands</td><td>Far below program floors above; scope differs</td></tr>
              <tr><td>SeoProfy typical</td><td>$8,000 to $10,000 a month, $96,000 to $120,000 a year</td><td>Most international projects at one vendor</td><td>Vendor-reported typical spend</td></tr>
              <tr><td>Ahrefs survey, 439 providers</td><td>Most common $501 to $1,000, average $2,917</td><td>Provider-reported retainers, all scopes</td><td>Global survey, not international only</td></tr>
            </tbody>
          </table>
        </div>
        <p className="copy-body">
          Published sources differ because floors buy different market counts.
          Get markets, languages, pages and links counted in writing,
          plus who implements hreflang, before you sign.
        </p>
        <InlineQuestions items={[
          { question: "What are affordable international SEO services?", answer: "One market, subfolders, counted pages and native review. Entry points read late 2026: $3,783 setup one-time, general packages from $2,500 a month." },
          { question: "Is international SEO worth it for a small business?", answer: "Three markets at $2,000 a month plus $9,000 setup is $81,000 year one. At $1,500 profit per customer, 54 customers break even. Run your numbers below." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="included">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">WHAT GOOD WORK LOOKS LIKE</span>
          <h2>What International SEO Services <span>Include</span></h2>
          <p>
            Five kinds of work, all inspectable per market: native
            research, structure and hreflang, localization, regional
            authority and engine coverage beyond Google where needed.
          </p>
        </div></div>
        <GradientCards cols={4} items={[
          [Search, "Native market research", "Keyword and intent research in each country, not translated US lists. Sneakers versus trainers is the classic tell."],
          [Globe2, "Structure and hreflang", "Country domains, subfolders or subdomains chosen deliberately, reciprocal hreflang, self-canonicals, clean sitemaps."],
          [Languages, "Localization", "Currency, units, payment cues, examples and tone adapted per market, with native review of money pages."],
          [Star, "Regional authority", "Country-level links and citations, plus Baidu, Naver or Yandex setup where Google is not the main engine."],
        ]} />
        <FlowSteps
          title="A clean first market launch"
          note="One market proven before you multiply"
          steps={[
            [ClipboardList, "Pick one market", "Demand, competition and ability to serve checked first"],
            [Compass, "Native intent map", "Local buyer questions matched to pages you will localize"],
            [FileText, "Structure and pages", "Subfolder or domain, hreflang, localized money pages live"],
            [Star, "Earn regional trust", "Local links, reviews and citations in that market"],
            [PhoneCall, "Count by country", "Pipeline split by market before adding the next one"],
          ]}
          caption="Expansion multiplies whatever you already have, including mistakes. Prove one market, then repeat the system."
        />
      </section>

      <section className="container section" id="structure">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">STRUCTURE FIRST</span>
          <h2>Country Domains vs <span>Subfolders vs Subdomains</span></h2>
          <p>
            Google does not name one best structure; each trades country
            signal against cost and maintenance. URL parameters are not
            recommended. Decide before content exists, because changing
            later means migrations in every market at once.
          </p>
        </div></div>
        <SplitPanel
          goodTitle="Subfolders fit when"
          good={["You are entering your first few markets", "One team runs one site and one deployment", "Shared domain authority should help new markets", "Low maintenance matters more than local branding", "Hreflang will carry the country signal"]}
          badTitle="Country domains fit when"
          bad={["Each country is a real separate business", "Local legal, logistics and editorial teams exist", "The clearest country signal is worth the cost", "Separate link profiles per country are planned", "You can fund infrastructure per domain"]}
        />
        <div className="hub-two-cards copy-gap">
          <article className="glass hub-check-card">
            <h3>Worked Example: Three Markets</h3>
            <p>Example only. Three markets at $2,000 a month plus $9,000 setup cost $81,000 in year one. At $1,500 profit per customer, 54 customers break even.</p>
          </article>
          <article className="glass hub-check-card">
            <h3>Worked Example: One Market Test</h3>
            <p>Example only. One market at $2,500 a month for 12 months costs $30,000 before setup. At $1,500 profit per customer, 20 customers break even.</p>
          </article>
        </div>
        <InlineQuestions items={[
          { question: "Should I use country domains, subfolders or subdomains?", answer: "Country domains signal clearest but cost most; subfolders are low maintenance and share authority; subdomains allow separate hosting. Most start with subfolders." },
          { question: "What is hreflang and why does it break?", answer: "It tells Google which version to show each searcher. Missing return tags, invalid codes like en-UK, wrong canonicals and relative URLs break it silently." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-cream" id="timeline">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">TIMELINE AND PROOF</span>
          <h2>International SEO <span>Results Timeline</span></h2>
          <p>
            Owners ask whether SEO is still worth paying for when AI
            answers absorb clicks. The honest answer: structure fixes
            show early, authority compounds per market, and localized
            sourced pages are what get ranked and cited. Judge work
            monthly, customers quarterly, always split by country.
          </p>
        </div></div>
        <GradientCards cols={3} items={[
          [BadgeCheck, "Weeks: foundations", "Structure, hreflang and canonical fixes. Wrong-country rankings start correcting."],
          [Building2, "Months 3 to 6: traction", "Localized hubs indexed, regional links earned, qualified traffic per market."],
          [PhoneCall, "Months 6 to 12: authority", "Each market judged against break even customers, then scale, hold or exit."],
        ]} />
        <p className="copy-body">
          Google says no one can guarantee a number one ranking in any
          country and warns against providers who claim a special
          relationship with Google. You stay responsible for the actions
          of any company you hire, so methods belong in writing.
        </p>
      </section>

      <section className="container section" id="choose">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">CHOOSE WELL</span>
          <h2>How to Choose <span>International SEO Services</span></h2>
          <p>
            Ask every provider the same questions and compare written
            answers. Walk away from guaranteed rankings, translated
            keyword lists and blended global reporting.
          </p>
        </div></div>
        <ChecklistPanel title="Questions to ask before you sign" items={[
          "How do you validate search intent natively in each country?",
          "Who implements hreflang, redirects and canonicals, you or my developers?",
          "Are localization and native review inside the fee, counted how?",
          "How are regional links earned, with anonymized examples per market?",
          "Which search engines are covered: Google only, or Baidu, Naver, Yandex too?",
          "Is reporting split by country and language, tied to pipeline?",
          "Who owns domains, analytics, Search Console and localized content?",
          "What is the minimum term, cancellation notice and exit handover?",
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="budget">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">FREE WORKING HELPER</span>
          <h2>International SEO <span>Market Helper</span></h2>
          <p>Match markets, monthly cost, setup and customer profit before you sign.</p>
        </div></div>
        <MarketHelper />
      </section>

      <section className="container section" id="related" aria-label="Related guides">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">KEEP READING</span>
          <h2>Related <span>SEO Services Guides</span></h2>
          <p>Compare the hub, national scope and budget tiers before you hire.</p>
        </div></div>
        <div className="tool-related-grid">
          <Link to="/category/seo-services" className="glass hub-related-card"><Scale size={24} /><h3>SEO Services Hub</h3><p>Service types compared, sourced costs, red flags and questions to ask before you hire.</p><span className="text-link">Read the hub <ArrowRight size={15} /></span></Link>
          <Link to="/national-seo-services" className="glass hub-related-card"><MapPin size={24} /><h3>National SEO Services</h3><p>Country-wide scope compared by published monthly cost, scope and contract terms.</p><span className="text-link">Compare national options <ArrowRight size={15} /></span></Link>
          <Link to="/affordable-seo-services" className="glass hub-related-card"><Wallet size={24} /><h3>Affordable SEO Services</h3><p>Budget tiers compared by counted scope, published monthly cost and contract terms.</p><span className="text-link">Compare budget tiers <ArrowRight size={15} /></span></Link>
          <Link to="/white-hat-seo-services" className="glass hub-related-card"><ShieldCheck size={24} /><h3>White Hat SEO Services</h3><p>Clean techniques compared by published cost, contract terms and red flags.</p><span className="text-link">Compare clean methods <ArrowRight size={15} /></span></Link>
        </div>
      </section>

      <section className="container section hv-light hv-light-sky" id="faq" aria-label="Frequently asked questions">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">QUESTIONS, ANSWERED</span>
          <h2>International SEO Services <span>FAQ</span></h2>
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
          <span className="eyebrow">EXPAND MARKET BY MARKET</span>
          <h2>International SEO Services<br /><span>Cost and Provider Comparison</span></h2>
          <p>Pick the provider whose per-market scope you can inspect, then judge each country on pipeline.</p>
          <a href="#budget" className="button primary">Check Your Markets <ArrowRight size={18} /></a>
          <div className="cta-orbit" aria-hidden="true" />
        </div>
        <DisclosureNote />
      </section>
      <MascotChat pageTitle="International SEO Services" summary="Compare international SEO services by published cost per market, hreflang and structure work, localization depth and reporting." faqs={faqs} />
    </main>
  );
}
