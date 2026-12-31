import { createFileRoute, Link } from "@tanstack/react-router";
import { numericFieldProps, parseNumericField } from "@/lib/numeric-field";
import { NumericFieldNote } from "@/components/saasly/numeric-note";
import { useMemo, useState } from "react";
import {
  ArrowRight, BadgeCheck, Car, ClipboardList, Compass, FileText, MapPin,
  PhoneCall, Scale, Search, ShieldCheck, Star, TriangleAlert, Wallet, Wrench,
} from "lucide-react";
import { SampleHero } from "@/components/saasly/hero";
import { ImageBand } from "@/components/saasly/home-visuals";
import {
  BarChart, ChecklistPanel, FlowSteps, GradientCards, SplitPanel, VividCarousel,
} from "@/components/saasly/page-visuals";
import { MascotChat, PageTools } from "@/components/saasly/value-stack";
import { DisclosureNote } from "@/components/saasly/site";
import { breadcrumbSchema, faqSchema, jsonLdScript, pageHead } from "@/lib/catalog";

// Primary keyword: automotive seo services. SaaSly USA does not sell SEO.
// Independent buying guide. Prices are named vendor and program figures
// checked November to December 2026, never from a search summary.
const faqs = [
  { question: "What do automotive SEO services include?", answer: "For a dealership: Google Business Profile and reviews, make and model pages, vehicle detail page health, sold vehicle handling, service and parts pages, local links, and reporting tied to calls, test drives and service bookings. For a repair shop it is profile, service pages and reviews." },
  { question: "How much do automotive SEO services cost?", answer: "Published figures checked November to December 2026 run from $749 a month on Dealer.com GM program tiers to $4,999 for top agency tiers, per rooftop. Most single store dealerships should expect about $1,400 to $3,500 a month for counted monthly work." },
  { question: "How long do automotive SEO services take?", answer: "Profile, review and inventory page fixes can move calls first. Early ranking traction commonly takes three to six months, and six to twelve months is a fair payback planning range per rooftop. Anyone promising map pack results in days is guessing." },
  { question: "Are automotive SEO services worth it?", answer: "Yes when the retainer is judged on extra sales and service bookings, not vehicle page views. At $1,500 profit per sale, a $1,499 plan needs about one extra sale a month and a $2,499 plan needs about two." },
  { question: "What is the best automotive SEO services company?", answer: "Best depends on rooftop count, brand and website platform. Published price options checked December 2026 include Dealer.com program tiers from $749, Dealer Authority from $1,400 month to month, and A3 Brands from $2,499 with model and city pages. SaaSly USA has not bought these services." },
  { question: "How do I choose automotive SEO services?", answer: "Ask for counted monthly work, model pages they built, how sold vehicles are handled, what your platform allows them to change, where links come from, contract length, and reporting tied to leads. Walk away from guaranteed rankings and thin template retainers." },
  { question: "What are affordable automotive SEO services?", answer: "Affordable means a published tier with counted scope: Dealer.com GM program SEO from $749 a month, or an independent plan near $1,400 month to month. Under that, fix profile, reviews and sold pages yourself before buying blog posts." },
  { question: "What are professional automotive SEO services?", answer: "Professional work covers technical inventory health, model and service pages, profile and review workflows, local links, AI answer visibility and lead attribution, with a named team and a short exit. It is priced per rooftop, not one fee for a whole group." },
  { question: "Does automotive SEO work for small businesses?", answer: "Yes. Independent lots and repair shops win on profile, reviews, service pages and a clean inventory or booking path. A small business should start with local basics before paying dealership tier retainers built for franchise stores." },
  { question: "Why does my car dealership need local SEO?", answer: "Buyers search by model and town, then pick from the map pack and the first model pages. Without local profile strength, reviews and model pages, marketplaces and rival rooftops take the call, the test drive and the service booking." },
  { question: "Can I do automotive SEO on my own?", answer: "Yes for the basics: correct profile categories for sales, service and parts, review asks, model page checks, sold vehicle redirects and Search Console reviews. Hire help when platform limits, rooftops or brands outgrow your time." },
  { question: "Can ChatGPT do SEO for my dealership?", answer: "AI tools can draft model page copy and summarize reports, but they cannot fix platform templates, inventory feeds, profile suspensions or review gaps, and unchecked AI copy repeats the same trim text every rival publishes. Human checking stays essential." },
  { question: "Is SEO still worth it in 2027?", answer: "Yes, because buyers still start on Google and AI answers pull from the same strong model, service and profile pages. What changed is the scoreboard: test drives, calls and service bookings matter more than keyword counts." },
  { question: "Why are my vehicle detail pages not ranking?", answer: "Most vehicle pages are short lived, near duplicates of marketplace listings with stock photos and feed text. Model search pages carry the lasting value. Give key units real photos and unique notes, and hand sold page signals back to the model page." },
  { question: "What should an automotive SEO report show?", answer: "Calls, form leads, test drive requests and service bookings by rooftop, profile actions, review count and rating, model pages and links delivered, and cost per lead. Vehicle page sessions and impressions belong underneath, not as the headline." },
];

export const Route = createFileRoute("/automotive-seo-services")({
  head: () => ({
    ...pageHead(
      "Automotive SEO Services Cost by Rooftop 2027",
      "Automotive SEO services compared by company, cost per rooftop, work included and extra sales needed, for dealerships, repair shops and parts sellers.",
      "/automotive-seo-services",
    ),
    scripts: [
      jsonLdScript(breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "SEO Services", path: "/category/seo-services" },
        { name: "Automotive SEO Services", path: "/automotive-seo-services" },
      ])),
      jsonLdScript(faqSchema(faqs)),
      jsonLdScript({
        "@context": "https://schema.org", "@type": "ItemList",
        name: "Automotive SEO services by published monthly price per rooftop",
        itemListElement: [
          "Dealer.com GM program SEO from $749 a month",
          "VulcanAX Core $1,165 per rooftop a month",
          "Dealer Authority from $1,400 a month",
          "DealerOn Honda program LX SEO $1,499 a month",
          "Dealer.com GM program top tier $1,899 a month",
          "A3 Brands Essentials $2,499 a month",
          "DealerOn Honda program Touring SEO $3,000 a month",
          "A3 Brands top tier $4,999 a month",
        ].map((name, i) => ({ "@type": "ListItem", position: i + 1, name })),
      }),
    ],
  }),
  component: AutomotiveSeoServices,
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
  { name: "Dealer.com GM program from", price: 749 },
  { name: "VulcanAX Core per rooftop", price: 1165 },
  { name: "Dealer Authority from", price: 1400 },
  { name: "DealerOn LX SEO, Honda program", price: 1499 },
  { name: "Dealer.com GM program top tier", price: 1899 },
  { name: "A3 Brands Essentials", price: 2499 },
  { name: "DealerOn Touring SEO, Honda program", price: 3000 },
  { name: "A3 Brands top tier", price: 4999 },
];

function RooftopHelper() {
  const [profitText, setProfitText] = useState("1500"); const profit = parseNumericField(profitText, 1, 100000);
  const [rooftopsText, setRooftopsText] = useState("1"); const rooftops = parseNumericField(rooftopsText, 1, 50, { integer: true });
  const rows = useMemo(() => tiers.map((t) => ({
    ...t,
    monthly: t.price * rooftops,
    year: t.price * rooftops * 12,
    sales: Math.max(1, Math.ceil((t.price * rooftops) / Math.max(1, profit))),
  })), [profit, rooftops]);
  return (
    <div className="glass copy-widget">
      <h3 className="copy-widget-title">Automotive SEO Rooftop Helper</h3>
      <p>Enter profit from one extra sale and your rooftop count. Prices are per rooftop before group discounts, checked November to December 2026. Confirm scope, platform limits and current price with each company.</p>
      <label>Profit from one extra sale in dollars
        <input {...numericFieldProps(profitText, setProfitText)} /><NumericFieldNote text={profitText} min={1} max={100000} />
      </label>
      <label>Rooftops
        <input {...numericFieldProps(rooftopsText, setRooftopsText, { integer: true })} /><NumericFieldNote text={rooftopsText} min={1} max={50} integer />
      </label>
      <div className="hub-table-wrap">
        <table className="hub-table">
          <caption className="hub-table-caption">Published tiers against your sale profit and rooftops</caption>
          <thead><tr><th>Published tier</th><th>Monthly total</th><th>First year</th><th>Extra sales to cover it</th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.name}><td>{r.name}</td><td>${r.monthly.toLocaleString("en-US")}</td>
              <td>${r.year.toLocaleString("en-US")}</td><td>{r.sales} a month</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="tool-note">Worked check: at $1,500 profit per sale and one rooftop, $749 and $1,499 each need 1 extra sale a month, $2,499 needs 2, and $4,999 needs 4. A $2,499 plan is $29,988 in its first year. Three rooftops at $1,165 are $3,495 a month before any group discount.</p>
    </div>
  );
}

function AutomotiveSeoServices() {
  return (
    <main className="page-vivid">
      <SampleHero
        breadcrumb={<nav className="hub-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><ArrowRight size={12} aria-hidden="true" /><Link to="/category/seo-services">SEO Services</Link><ArrowRight size={12} aria-hidden="true" /><span aria-current="page">Automotive SEO Services</span></nav>}
        eyebrow="Service Guide · 2027"
        title="Automotive SEO Services"
        subcopy="Dealerships, repair shops and parts sellers compared by cost per rooftop, counted work and extra sales needed, with platform limits named before you sign."
        primary={{ label: "Compare Companies", href: "#company" }}
        secondary={{ label: "Check Rooftop Math", href: "#budget" }}
        trust={["Independent guide", "SaaSly USA does not sell SEO", "No affiliate links on this page"]}
        caption="Model pages, map pack, reviews, test drives."
        chip={{ label: "Prices checked", detail: "Named vendors, Nov to Dec 2026" }}
      />
      <PageTools title="Automotive SEO Services" summary="Automotive SEO services compared by company, cost per rooftop, work included and extra sales needed, for dealerships, repair shops and parts sellers." pdfHref="/pdf/automotive-seo-services-guide.pdf" pdfLabel="Free PDF: Automotive SEO Services Guide" />

      <section className="container section" aria-label="The short answer">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE SHORT ANSWER</span>
          <h2>What Are <span>Automotive SEO Services?</span></h2>
          <p className="hub-direct-answer">
            Automotive SEO services get dealerships, repair shops and
            parts sellers found in search results, map packs and AI
            answers when buyers look by model, town and service. The
            work is profile and reviews, model and service pages,
            inventory page health and lead attribution per rooftop.
            SaaSly USA does not sell SEO.
          </p>
        </div></div>
        <ImageBand
          src="/pages/automotive-seo-services.webp"
          alt="Car dealership forecourt at twilight with glowing model rows and map pins above the rooftop sign"
          title="Win the model and town search"
          text="Buyers pick from the map pack, model pages and review leaders first. Everything on this page serves that moment."
          chips={["Per rooftop pricing", "Model pages first", "Test drives, not page views"]}
        />
        <nav className="hub-toc" aria-label="On this page">
          <a href="#company">Companies</a><a href="#cost">Cost</a>
          <a href="#included">What Is Included</a><a href="#business">By Business</a>
          <a href="#choose">How to Choose</a><a href="#budget">Rooftop Helper</a>
          <a href="#related">Related Guides</a><a href="#faq">FAQ</a>
        </nav>
        <div className="hub-problem-strip glass">
          <div><Car size={22} /><strong>Marketplaces outrank your stock</strong><span>Same car, same photos, their page wins.</span></div>
          <div><FileText size={22} /><strong>Sold cars leave dead pages</strong><span>Signals lost instead of handed back.</span></div>
          <div><Star size={22} /><strong>Review gap in the map pack</strong><span>Count the top three before you buy.</span></div>
          <div><TriangleAlert size={22} /><strong>Reports full of page views</strong><span>Vehicle views are not test drives.</span></div>
        </div>
      </section>

      <section className="container section hv-light hv-light-cream" id="company">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">COMPARE BEFORE YOU HIRE</span>
          <h2>Automotive SEO Services <span>Companies</span> Compared</h2>
          <p>
            Website providers publish program tiers, independent agencies
            publish rate cards, and several specialists quote on request.
            SaaSly USA has not bought these services and takes no
            affiliate fee here.
          </p>
        </div></div>
        <VividCarousel
          title="Automotive SEO options on this page"
          caption="Published figures checked November to December 2026, per rooftop unless stated. Confirm current price, scope, contract and platform access before you pay."
          items={[
            { name: "Dealer.com GM Program", tag: "$749 to $1,899 a month", text: "OEM program SEO tiers for GM dealers inside the Cox Automotive stack. Contents vary by tier and program." },
            { name: "VulcanAX Core", tag: "$1,165 per rooftop", text: "Month to month rate card with group discounts, onboarding charged once per group, content actions counted." },
            { name: "Dealer Authority", tag: "$1,400 to $2,500 a month", text: "Single rooftop focus on month to month terms, works on your existing website platform." },
            { name: "DealerOn Honda Program", tag: "$1,499 to $3,000 a month", text: "LX to Touring tiers with counted model pages, blogs, comparisons, citations and reputation work." },
            { name: "A3 Brands", tag: "$2,499 to $4,999 a month", text: "Model and city pages plus AI search visibility reporting. Six month start, then month to month." },
            { name: "Dealers United", tag: "SEO $1,000 to $3,000", text: "SEO and separate AI citation tracking on the website you already have, month to month unless ordered otherwise." },
            { name: "C-4 Analytics and Wikimotive", tag: "Quote on request", text: "Automotive specialists bundling SEO with paid search and OEM programs. No public tier to test until a call." },
            { name: "Do It Yourself Basics", tag: "Free tools, your time", text: "Profile categories, reviews, model page checks and sold redirects. Right first step for a small lot or shop." },
          ]}
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">Automotive SEO companies by published price, scope and watch outs</caption>
            <thead><tr><th>Company or route</th><th>Monthly figure</th><th>Counted scope</th><th>Watch out</th><th>Source and date</th></tr></thead>
            <tbody>
              <tr><td>Dealer.com GM program</td><td>$749, $1,099 or $1,899</td><td>OEM program SEO tiers</td><td>Program and platform bound; tier contents differ</td><td>Agency checks Nov 30 to Dec 1, 2026</td></tr>
              <tr><td>Dealer.com Porsche program</td><td>$659, $999 or $1,919</td><td>Standard, Advanced, Premium tiers</td><td>May 2025 rate card; contents not listed</td><td>Rate card collected Nov 2026</td></tr>
              <tr><td>VulcanAX</td><td>$1,165, $1,615 or $2,425 per rooftop</td><td>Technical work, schema, counted content actions, reporting</td><td>Onboarding $1,000 to $2,000 once per group</td><td>Vendor pricing read Dec 30, 2026</td></tr>
              <tr><td>Dealer Authority</td><td>$1,400, $2,000 or $2,500</td><td>Single rooftop SEO, month to month</td><td>Confirm model page and link counts in writing</td><td>Agency check Nov 30, 2026</td></tr>
              <tr><td>DealerOn Honda program</td><td>$1,499, $2,000 or $3,000</td><td>Model pages, blogs, comparisons, citations, reputation</td><td>Program tiers; platform is DealerOn</td><td>Program page collected Nov 2026</td></tr>
              <tr><td>A3 Brands</td><td>$2,499, $3,499 or $4,999</td><td>Model and city pages, AI visibility reporting</td><td>Six month start before month to month</td><td>Agency check Dec 1, 2026</td></tr>
              <tr><td>C-4 Analytics, Wikimotive</td><td>Not printed</td><td>SEO with paid search and OEM programs</td><td>No price to test until a sales call</td><td>Service pages checked Dec 30, 2026</td></tr>
            </tbody>
          </table>
        </div>
        <InlineQuestions items={[
          { question: "How much do automotive SEO services cost?", answer: "Published tiers run $749 program SEO to $4,999 top agency plans per rooftop, checked November to December 2026." },
          { question: "Are automotive SEO services worth it?", answer: "At $1,500 profit per sale, $1,499 needs about one extra sale a month and $2,499 needs about two." },
          { question: "How long do automotive SEO services take?", answer: "Early traction in three to six months is fair, payback in six to twelve per rooftop. Days means gaming." },
        ]} />
      </section>

      <section className="container section" id="cost">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">SOURCED COSTS</span>
          <h2>How Much Do <span>Automotive SEO Services</span> Cost?</h2>
          <p>
            Price is per rooftop, so a group multiplies before discounts.
            Program tiers start lowest, independent rate cards sit in the
            middle, and model page heavy agency plans sit at the top.
          </p>
        </div></div>
        <BarChart
          title="Published automotive SEO tiers per rooftop"
          note="Monthly, checked Nov to Dec 2026"
          rows={[
            { label: "Dealer.com GM program from", value: 749, display: "$749" },
            { label: "VulcanAX Core", value: 1165, display: "$1,165" },
            { label: "Dealer Authority from", value: 1400, display: "$1,400" },
            { label: "DealerOn LX, Honda program", value: 1499, display: "$1,499" },
            { label: "Dealer.com GM top tier", value: 1899, display: "$1,899" },
            { label: "A3 Brands Essentials", value: 2499, display: "$2,499" },
            { label: "DealerOn Touring, Honda program", value: 3000, display: "$3,000" },
            { label: "A3 Brands top tier", value: 4999, display: "$4,999" },
          ]}
          caption="Vendor and program figures checked November to December 2026. First year totals are 12 times the monthly figure before onboarding and ad spend."
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">What published sources say, with disagreement shown</caption>
            <thead><tr><th>Source</th><th>Figure</th><th>What it means</th></tr></thead>
            <tbody>
              <tr><td>Dealer.com GM program sheet, checked Dec 1, 2026</td><td>$749, $1,099, $1,899 a month</td><td>OEM program tiers inside the Cox stack</td></tr>
              <tr><td>Dealer.com Porsche rate card, May 2025</td><td>$659, $999, $1,919 a month</td><td>Same vendor, different OEM program, older card</td></tr>
              <tr><td>DealerOn Honda program, collected Nov 2026</td><td>$1,499, $2,000, $3,000 a month</td><td>Counted model pages, blogs and reputation by tier</td></tr>
              <tr><td>Independent rate cards, Nov to Dec 2026</td><td>Dealer Authority $1,400 to $2,500; A3 Brands $2,499 to $4,999</td><td>Month to month vs six month start; scope differs</td></tr>
              <tr><td>AgencySEO guide, Dec 13, 2026</td><td>Repair shop $800 to $2,000; single store $2,000 to $3,500; group $3,500 to $5,000 plus</td><td>Typical bands labeled as assumptions, not a quote</td></tr>
            </tbody>
          </table>
        </div>
        <p className="copy-body">
          Published sources differ because scope and program differ. A $749 OEM
          program tier, a $1,400 month to month rooftop plan and a $2,499
          model page program are not the same product. Compare counted
          monthly work, platform access, contract length and lead
          reporting first, then compare price.
        </p>
        <InlineQuestions items={[
          { question: "What are affordable automotive SEO services?", answer: "A published tier with counted scope, from $749 program SEO or about $1,400 month to month. Thin templates are not affordable." },
          { question: "Why are my vehicle detail pages not ranking?", answer: "Short lived near duplicates of marketplace listings. Model pages carry lasting value; sold pages must hand signals back." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="included">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE PLAYBOOK</span>
          <h2>What Does <span>Automotive SEO Services</span> Include?</h2>
          <p>
            A dealership site is hundreds of short lived vehicle pages on
            a platform someone else controls. Good work fixes that
            structure first, then builds model, service and local pages
            that last.
          </p>
        </div></div>
        <GradientCards cols={4} items={[
          [MapPin, "Profile and Reviews", "Sales, service and parts categories correct, hours and photos current, review ask on every sale and repair order."],
          [Car, "Model and Inventory Pages", "Make and model pages that last, vehicle pages with real photos, sold units redirected to the model page."],
          [Wrench, "Service and Parts Pages", "Brake service, oil change, tires and parts searches that fill bays between car sales."],
          [PhoneCall, "Lead Attribution", "Calls, forms, test drives and service bookings by rooftop, not vehicle page views as the headline."],
        ]} />
        <SplitPanel
          goodTitle="Automotive SEO that sells cars"
          good={["Model pages with real stock, prices and proof", "Sold vehicles redirected, filter URLs controlled", "Profile and reviews managed per rooftop", "Platform limits named, workarounds in writing", "Month to month or short notice to cancel"]}
          badTitle="Automotive SEO that burns budget"
          bad={["Guaranteed number one or map pack rankings", "Same trim text on every rival rooftop site", "Blog posts as the main traffic strategy", "Vehicle listing schema sold as a rich result", "Reports of page views with no leads counted"]}
        />
        <p className="copy-body">
          One dated pitch to refuse: Google removed vehicle listing
          structured data from Search in September 2025, so that markup
          no longer earns a special result. The inventory feed for
          Vehicle ads is separate and still active, and AutoDealer,
          Organization and breadcrumb markup remain supported. Pay for
          pages buyers and crawlers can read, not retired displays.
        </p>
      </section>

      <section className="container section" id="business">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">BY BUSINESS</span>
          <h2>Automotive SEO Services <span>for Small Businesses</span> and Groups</h2>
          <p>
            A repair shop, an independent lot and a franchise group buy
            three different products under one name. Match the plan to
            how your customers search.
          </p>
        </div></div>
        <div className="hub-two-cards copy-gap">
          <article className="glass hub-check-card">
            <h3>Repair Shops and Independent Lots</h3>
            <p>Map pack, reviews, service pages and a clean booking or inventory path carry the result. Start with local basics and a published small tier before franchise level retainers.</p>
          </article>
          <article className="glass hub-check-card">
            <h3>Franchise Stores and Dealer Groups</h3>
            <p>Model architecture, OEM and DMS compatibility, per rooftop profiles and shared frameworks decide value. Negotiate per store rates and one group report tied to leads.</p>
          </article>
        </div>
        <FlowSteps
          title="A safe ninety day test"
          note="Judged on leads per rooftop"
          steps={[
            [ClipboardList, "Baseline first", "Calls, test drives, service bookings, reviews"],
            [MapPin, "Fix the profile", "Categories, hours, photos, review workflow"],
            [FileText, "Build model pages", "Top models and services, real stock and proof"],
            [Car, "Clean inventory", "Sold redirects, filter control, real photos"],
            [BadgeCheck, "Renew or stop", "Cost per lead before month four"],
          ]}
          caption="Automotive SEO earns renewal with delivered pages, reviews and leads, not ranking screenshots alone."
        />
        <InlineQuestions items={[
          { question: "Why does my car dealership need local SEO?", answer: "Buyers search model plus town and pick from the map pack and first model pages. Rivals and marketplaces take the rest." },
          { question: "Can ChatGPT do SEO for my dealership?", answer: "It can draft copy, not fix platforms, feeds or profiles. Unchecked AI trim text matches every rival. Human checking stays." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-cream" id="choose">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">CHOOSE WELL</span>
          <h2>How to Choose <span>Automotive SEO Services</span></h2>
          <p>
            Ask every company the same questions and compare written
            answers. Walk away from guaranteed rankings, retired schema
            pitches and reports that cannot count leads.
          </p>
        </div></div>
        <ChecklistPanel title="Questions to ask before you hire" items={[
          "What exact work happens each month, counted in model pages, fixes, reviews or links?",
          "What can you change on my platform, and what needs a vendor ticket?",
          "How are sold vehicles, filter URLs and duplicate trim text handled?",
          "Can I see model and service pages you built for a store like mine?",
          "Where do links come from, and can I inspect the last ten?",
          "How are calls, test drives and service bookings tracked per rooftop?",
          "What is the minimum term, cancellation notice and every setup fee?",
          "Do I own the domain, profiles, Analytics and Search Console?",
        ]} />
        <GradientCards cols={3} items={[
          [ShieldCheck, "Professional Automotive SEO", "Counted work, platform honesty, lead reporting and a short exit, priced per rooftop."],
          [Search, "Automotive SEO Companies", "Compare published tiers first, then make quote only specialists beat them in writing."],
          [Compass, "Automotive Digital Marketing", "SEO, paid search and AI answers planned together, with each channel judged on leads."],
        ]} />
      </section>

      <section className="container section" id="budget">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">FREE WORKING HELPER</span>
          <h2>Automotive SEO <span>Rooftop Helper</span></h2>
          <p>Match sale profit and rooftop count to each published tier before you talk to a company.</p>
        </div></div>
        <RooftopHelper />
      </section>

      <section className="container section" id="related" aria-label="Related guides">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">KEEP READING</span>
          <h2>Related <span>SEO Services Guides</span></h2>
          <p>Start with the hub, then the local and trade guides.</p>
        </div></div>
        <div className="tool-related-grid">
          <Link to="/category/seo-services" className="glass hub-related-card"><Scale size={24} /><h3>SEO Services Hub</h3><p>Service types compared, sourced costs, red flags and questions to ask before you hire.</p><span className="text-link">Read the hub <ArrowRight size={15} /></span></Link>
          <Link to="/local-seo-services-near-me" className="glass hub-related-card"><MapPin size={24} /><h3>Local SEO Services Near Me</h3><p>Map pack work compared by published cost, review gaps and booked job math.</p><span className="text-link">Read the local guide <ArrowRight size={15} /></span></Link>
          <Link to="/local-seo-for-home-services" className="glass hub-related-card"><Wrench size={24} /><h3>Home Services SEO</h3><p>Trade SEO compared by company, monthly cost and booked jobs for service businesses.</p><span className="text-link">Compare trade plans <ArrowRight size={15} /></span></Link>
          <Link to="/affordable-seo-services" className="glass hub-related-card"><Wallet size={24} /><h3>Affordable SEO Services</h3><p>Budget tiers compared by counted scope, published cost and contract terms.</p><span className="text-link">Compare budget tiers <ArrowRight size={15} /></span></Link>
        </div>
      </section>

      <section className="container section hv-light hv-light-sky" id="faq" aria-label="Frequently asked questions">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">QUESTIONS, ANSWERED</span>
          <h2>Automotive SEO Services <span>FAQ</span></h2>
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
          <span className="eyebrow">WIN THE MODEL SEARCH, COUNT LEADS</span>
          <h2>Automotive SEO Services<br /><span>Company, Cost and Rooftop Comparison</span></h2>
          <p>Fix the profile, build model pages, clean sold inventory, and judge renewal on test drives and service bookings.</p>
          <a href="#budget" className="button primary">Check Rooftop Math <ArrowRight size={18} /></a>
          <div className="cta-orbit" aria-hidden="true" />
        </div>
        <DisclosureNote />
      </section>
      <MascotChat pageTitle="Automotive SEO Services" summary="Automotive SEO services compared by company, cost per rooftop, work included and extra sales needed, for dealerships, repair shops and parts sellers." faqs={faqs} />
    </main>
  );
}
