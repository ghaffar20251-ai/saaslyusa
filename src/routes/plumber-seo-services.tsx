import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  ArrowRight, BadgeCheck, Building2, ClipboardList, Compass, FileText,
  MapPin, PhoneCall, Scale, Search, ShieldCheck, Star, TriangleAlert, Wallet, Wrench,
} from "lucide-react";
import { SampleHero } from "@/components/saasly/hero";
import { ImageBand } from "@/components/saasly/home-visuals";
import {
  BarChart, ChecklistPanel, FlowSteps, GradientCards, SplitPanel, VividCarousel,
} from "@/components/saasly/page-visuals";
import { MascotChat, PageTools } from "@/components/saasly/value-stack";
import { DisclosureNote } from "@/components/saasly/site";
import { breadcrumbSchema, faqSchema, jsonLdScript, pageHead } from "@/lib/catalog";

// Primary keyword: plumber seo services. SaaSly USA does not sell plumbing
// SEO. Independent comparison guide. Every price is a named published figure
// read in December 2026, never a quote and never from a search summary.
const faqs = [
  { question: "How much do plumber SEO services cost?", answer: "Published prices read in December 2026 run from $249 a month at Footbridge Media with a website included and no contract, to $2,495 a month plus $5,000 setup at Plumbing and HVAC SEO, and $3,750 a month at Hook Agency. Guides put most plumbing companies at $500 to $3,000 a month. Compare first year totals, not headlines." },
  { question: "What do plumber SEO services include?", answer: "Real plumber SEO services include Google Business Profile work, categories and services, reviews routine, one page per job such as drain cleaning and water heater repair, service area pages with local proof, citations, technical fixes and call reporting. Ask for exact monthly counts in writing." },
  { question: "Are plumber SEO services worth it?", answer: "They can be when emergency and planned plumbing searches in your towns bring profitable jobs. A $450 monthly plan at $250 profit per job needs about two extra jobs a month to cover itself. It is not worth it if reporting shows rankings only and never calls or booked jobs." },
  { question: "How long do plumber SEO services take to work?", answer: "Profile, category and citation fixes can show early signals in weeks. Service pages, reviews and local proof usually need three to six months to judge, longer in large metros. Any provider guaranteeing fast map pack rankings is a red flag; Google says no one can guarantee a number one ranking." },
  { question: "What are the best plumber SEO services?", answer: "Best depends on your starting point. A small shop needing a website can compare the $249 Footbridge bundle. A shop with a good site can compare MarketKeep from $450 month to month. An established firm can compare Plumbing and HVAC SEO at $2,495 plus setup. SaaSly USA has not bought these services." },
  { question: "Are there free plumber SEO services?", answer: "The highest value start is free: complete your Google Business Profile, add categories, services, hours and job photos, ask every happy customer for a review, and publish one clear page per job. No honest agency works free; free audits are sales routes, so compare the paid scope after." },
  { question: "How do I choose plumber SEO services?", answer: "Compare published price, setup fee, minimum term, cancellation notice, exact monthly deliverables, locations covered, who owns the website and profile, and how calls are counted. Walk away from guaranteed rankings, bought reviews, fake locations and secret methods." },
  { question: "What is plumbing and HVAC SEO?", answer: "Plumbing and HVAC SEO is one provider serving both trades, often with shared local systems for profile, reviews and service pages. It can suit a combined shop. A plumbing only shop should confirm the fee buys plumbing pages and towns, not generic home services content." },
  { question: "Do plumber SEO services help with Google Maps?", answer: "Yes, that is the core job. Google ranks local results on relevance, distance and prominence. Profile categories, services, reviews, photos, citations and matching service pages improve relevance and prominence. Distance depends on the searcher, so no provider controls it." },
  { question: "Should a small plumbing business hire SEO help?", answer: "Start free with profile, reviews and job pages. Hire affordable help when competitors outrank you in the map pack, your towns need more pages than you can write, or reporting and citations take owner time. Month to month terms keep the test honest." },
  { question: "What results should plumber SEO report?", answer: "Calls, booked jobs, profile actions, direction requests, service page enquiries and the work delivered each month. Rankings and traffic are supporting signals. If a report never connects work to calls, renewal is a guess." },
  { question: "Can AI replace plumber SEO services?", answer: "AI can draft pages and summarise reviews. It cannot own your profile, earn real reviews, take job photos, fix citations or answer emergency calls. Ask any provider what is automated and who checks local facts before publishing." },
  { question: "Why do plumber SEO prices differ so much?", answer: "Scope differs: a $249 bundle with a website, a $450 local plan with pages, and a $2,495 core program with setup are different products. Towns, locations, content counts, links and contract length move the price. Compare exact work and first year total." },
  { question: "What should I own if I cancel plumber SEO?", answer: "Your domain, website, Google Business Profile, Analytics, Search Console, call tracking numbers, pages, citations and reports. Confirm in writing before signing, especially where a bundle includes the website or releases it only after a term." },
  { question: "How many extra jobs must plumber SEO win?", answer: "Divide the monthly fee by profit per job. At $250 profit, $249 needs about one extra job a month, $450 needs about two, and $2,495 needs about ten. Add setup fees across the first year before judging any quote." },
];

export const Route = createFileRoute("/plumber-seo-services")({
  head: () => ({
    ...pageHead(
      "Plumber SEO Services Compared by Cost 2027",
      "Compare plumber SEO services by published monthly cost, setup fees, contract terms, exact work included and jobs needed to break even.",
      "/plumber-seo-services",
    ),
    scripts: [
      jsonLdScript(breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "SEO Services", path: "/category/seo-services" },
        { name: "Plumber SEO Services", path: "/plumber-seo-services" },
      ])),
      jsonLdScript(faqSchema(faqs)),
      jsonLdScript({
        "@context": "https://schema.org", "@type": "ItemList",
        name: "Plumber SEO services compared by published monthly price",
        itemListElement: [
          "Footbridge Media $249 a month, website included, no contract",
          "MarketKeep from $450 a month, month to month",
          "CI Web Group from $600 a month per market",
          "Plumbing and HVAC SEO $2,495 a month plus $5,000 setup",
          "Hook Agency $3,750 a month local SEO and AI search",
        ].map((name, i) => ({ "@type": "ListItem", position: i + 1, name })),
      }),
    ],
  }),
  component: PlumberSeoServices,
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

const plans = [
  { name: "Footbridge Media bundle", price: 249, setup: 0 },
  { name: "MarketKeep from", price: 450, setup: 0 },
  { name: "CI Web Group from, per market", price: 600, setup: 0 },
  { name: "Plumbing and HVAC SEO core", price: 2495, setup: 5000 },
  { name: "Hook Agency local and AI search", price: 3750, setup: 0 },
];

function JobsHelper() {
  const [profit, setProfit] = useState(250);
  const rows = useMemo(() => plans.map((p) => ({
    ...p,
    year: p.price * 12 + p.setup,
    jobs: Math.max(1, Math.ceil(p.price / Math.max(1, profit))),
  })), [profit]);
  return (
    <div className="glass copy-widget">
      <h3 className="copy-widget-title">Plumber SEO Services Jobs Helper</h3>
      <p>Enter profit per booked job. The helper shows each published plan, its first year total including stated setup, and extra jobs a month needed to cover the monthly fee. Prices read in December 2026; confirm scope, setup and current price with each provider.</p>
      <label>Profit per booked job in dollars
        <input type="number" min={1} max={100000} value={profit}
          onChange={(e) => setProfit(Math.min(100000, Math.max(1, Number(e.target.value) || 1)))} />
      </label>
      <div className="hub-table-wrap">
        <table className="hub-table">
          <caption className="hub-table-caption">Published plans against your profit per job</caption>
          <thead><tr><th>Published plan</th><th>Monthly</th><th>First year</th><th>Extra jobs to cover it</th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.name}><td>{r.name}</td><td>${r.price.toLocaleString("en-US")}</td>
              <td>${r.year.toLocaleString("en-US")}</td><td>{r.jobs} a month</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="tool-note">Worked check: at $250 profit per job, $249 needs about 1 extra job a month, $450 needs 2, and $2,495 needs 10. The $2,495 plan with $5,000 setup totals $34,940 in year one.</p>
    </div>
  );
}

function PlumberSeoServices() {
  return (
    <main className="page-vivid">
      <SampleHero
        breadcrumb={<nav className="hub-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><ArrowRight size={12} aria-hidden="true" /><Link to="/category/seo-services">SEO Services</Link><ArrowRight size={12} aria-hidden="true" /><span aria-current="page">Plumber SEO Services</span></nav>}
        eyebrow="Service Guide · 2027"
        title="Plumber SEO Services"
        subcopy="Plumber SEO compared by published price, setup fee, contract term and exact monthly work, so you can judge any quote by the extra jobs it must win."
        primary={{ label: "Compare Providers", href: "#best" }}
        secondary={{ label: "Jobs Helper", href: "#jobs" }}
        trust={["Independent guide", "SaaSly USA does not sell plumbing SEO", "No affiliate links on this page"]}
        caption="Emergency callers choose from the map. Be the plumber they can find and trust."
        chip={{ label: "Prices read", detail: "Named providers, December 2026" }}
      />
      <PageTools title="Plumber SEO Services" summary="Plumber SEO services compared by published monthly cost, setup fees, contract terms, exact work included and jobs needed to break even." pdfHref="/pdf/plumber-seo-services-guide.pdf" pdfLabel="Free PDF: Plumber SEO Guide" />

      <section className="container section" aria-label="The short answer">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE SHORT ANSWER</span>
          <h2>What Are <span>Plumber SEO Services?</span></h2>
          <p className="hub-direct-answer">
            Plumber SEO services help a plumbing company appear in Google
            Search and Maps when nearby homeowners need a plumber, through
            profile work, reviews, job pages and local proof. Published
            prices read in December 2026 start at $249 a month. SaaSly USA
            does not sell these services; this guide helps you choose well.
          </p>
        </div></div>
        <ImageBand
          src="/pages/plumber-seo-services.webp"
          alt="Plumber fixing pipes under a sink at twilight with a glowing map pin"
          title="Win the call, not only the ranking"
          text="A burst pipe is searched from a phone within a few miles of your van. Profile, reviews and job pages decide who gets that call."
          chips={["Map pack first", "Reviews every week", "Calls in the report"]}
        />
        <nav className="hub-toc" aria-label="On this page">
          <a href="#best">Providers Compared</a><a href="#cost">Cost</a>
          <a href="#small-business">Small Business</a><a href="#professional">Professional</a>
          <a href="#reviews">Reviews</a><a href="#choose">How to Choose</a>
          <a href="#jobs">Jobs Helper</a><a href="#related">Related Guides</a>
          <a href="#faq">FAQ</a>
        </nav>
        <div className="hub-problem-strip glass">
          <div><Wallet size={22} /><strong>Quotes from $249 to $3,750</strong><span>Compare first year totals and exact work.</span></div>
          <div><TriangleAlert size={22} /><strong>Guaranteed ranking offers</strong><span>Google warns no one can guarantee number one.</span></div>
          <div><MapPin size={22} /><strong>Profile you do not own</strong><span>Keep domain, profile and data in your name.</span></div>
          <div><PhoneCall size={22} /><strong>Reports with no calls</strong><span>Judge renewal on booked jobs delivered.</span></div>
        </div>
      </section>

      <section className="container section hv-light hv-light-cream" id="best">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">COMPARE BEFORE YOU HIRE</span>
          <h2>Best <span>Plumber SEO Services</span> Compared</h2>
          <p>
            Best depends on your starting point: no website, a good site
            with a weak map presence, or an established firm buying depth.
            SaaSly USA has not bought these services and takes no affiliate
            fee on this page. Confirm every figure before you pay.
          </p>
        </div></div>
        <VividCarousel
          title="Published plumber SEO plans on this page"
          caption="Published figures read in December 2026. Confirm current price, scope, setup, contract and cancellation with each provider."
          items={[
            { name: "Footbridge Media", tag: "$249 a month, no contract", text: "Website, local SEO, profile management and review tools in one flat fee, $0 setup stated. Confirm what you keep on exit." },
            { name: "MarketKeep", tag: "From $450 a month", text: "Month to month local plan with pages and posts at entry tiers and a short out clause. Confirm towns and counts in writing." },
            { name: "CI Web Group", tag: "From $600 per market", text: "Home services specialist pricing per market, month to month with notice. Confirm what one market covers for your towns." },
            { name: "Plumbing and HVAC SEO", tag: "$2,495 plus $5,000 setup", text: "Core program for one trade and location with surrounding cities, twelve month first term. Model the $34,940 first year." },
            { name: "Hook Agency", tag: "$3,750 a month", text: "Local SEO plus AI search work at the top published level. Expect named pages, links, reviews and call reporting." },
            { name: "Thrive Agency", tag: "Estimate $500 to $1,500", text: "No printed price on its plumber page; the range is labelled an estimate. Ask for a written scope before comparing." },
          ]}
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">Plumber SEO services by published price, term and watch outs</caption>
            <thead><tr><th>Provider</th><th>Published figure</th><th>What it can buy</th><th>Watch out</th><th>Source and date</th></tr></thead>
            <tbody>
              <tr><td>Footbridge Media</td><td>$249 a month, $0 setup, no contract</td><td>Website, local SEO, profile and review tools in one bill</td><td>Bundle depth; confirm exit ownership of site and profile</td><td>Pricing guides Skill Mammoth, SapphireKit and Velavix, read December 2026; confirm on vendor site</td></tr>
              <tr><td>MarketKeep</td><td>From $450 a month, month to month</td><td>Profile, map pack work, new pages and posts at entry tier</td><td>Entry scope varies by market; confirm counts</td><td>Vendor pricing reads, December 2026</td></tr>
              <tr><td>CI Web Group</td><td>From $600 a month per market</td><td>Home services local program per market</td><td>Per market pricing multiplies across towns</td><td>Vendor pricing read, 9 Dec 2026</td></tr>
              <tr><td>Plumbing and HVAC SEO</td><td>$2,495 a month plus $5,000 setup, 12 month term</td><td>Core program, one trade, one location, surrounding cities</td><td>First year $34,940; site release terms on exit</td><td>Vendor pricing reads, December 2026</td></tr>
              <tr><td>Hook Agency</td><td>$3,750 a month</td><td>Local SEO plus AI search depth for larger firms</td><td>An October 2026 guide cited from $2,800; confirm current</td><td>Vendor pricing read, 9 Dec 2026</td></tr>
            </tbody>
          </table>
        </div>
        <InlineQuestions items={[
          { question: "How much do plumber SEO services cost?", answer: "Published December 2026 figures run $249 to $3,750 a month, with most shops guided at $500 to $3,000. Compare first year totals." },
          { question: "Are plumber SEO services worth it?", answer: "At $250 profit per job, a $450 plan needs about two extra jobs a month. Judge on calls and booked jobs, not rankings alone." },
          { question: "Are there free plumber SEO services?", answer: "Profile, categories, reviews and job pages are free to start yourself. Free audits are sales routes; compare the paid scope after." },
        ]} />
      </section>

      <section className="container section" id="cost">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">SOURCED COSTS</span>
          <h2>Plumber SEO Services <span>Cost</span> Compared</h2>
          <p>
            Published prices are the honest starting point. The chart uses
            vendor figures read in December 2026. A quote far above these
            tiers must name the extra towns, pages, links and reporting it
            buys, in writing.
          </p>
        </div></div>
        <BarChart
          title="Published plumber SEO monthly prices"
          note="Monthly, read December 2026, setup excluded"
          rows={[
            { label: "Footbridge Media bundle", value: 249, display: "$249" },
            { label: "MarketKeep from", value: 450, display: "$450" },
            { label: "CI Web Group from per market", value: 600, display: "$600" },
            { label: "Plumbing and HVAC SEO core", value: 2495, display: "$2,495" },
            { label: "Hook Agency local and AI search", value: 3750, display: "$3,750" },
          ]}
          caption="Vendor figures read in December 2026. Plumbing and HVAC SEO also states $5,000 setup; confirm current price and scope with each provider."
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">What published guides say, with disagreement shown</caption>
            <thead><tr><th>Source</th><th>Figure</th><th>What it means</th></tr></thead>
            <tbody>
              <tr><td>PlumberEngine cost guide, 4 Oct 2026</td><td>Basic $300 to $800, mid $800 to $2,500, full $2,500 and up</td><td>Tier map from agencies that publish; Hook cited from $2,800 then</td></tr>
              <tr><td>December 2026 price reviews</td><td>Most plumbing companies $500 to $3,000 a month</td><td>Asking prices from sellers, not an independent index</td></tr>
              <tr><td>Vendor rate cards, December 2026</td><td>$249 bundle to $3,750 top published plan</td><td>Different scope at each level; compare exact work</td></tr>
            </tbody>
          </table>
        </div>
        <p className="copy-body">
          Sources disagree because scope differs and prices move. Hook
          Agency was cited from $2,800 in October 2026 and read at $3,750
          in December 2026. Treat every figure here as a dated asking
          price, then confirm current price, setup, term and deliverables
          on a written proposal.
        </p>
        <InlineQuestions items={[
          { question: "Why do plumber SEO prices differ so much?", answer: "A website bundle, a local pages plan and a core program are different products. Towns, locations and contract length move price." },
          { question: "How many extra jobs must plumber SEO win?", answer: "Monthly fee divided by profit per job. At $250 profit: $249 needs about 1 job, $450 needs 2, $2,495 needs 10." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="small-business">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">SMALL BUSINESS ROUTE</span>
          <h2>Plumber SEO Services <span>for Small Businesses</span></h2>
          <p>
            A small plumbing shop wins on local proof. Google names three
            local ranking factors: relevance, distance and prominence. You
            cannot move the searcher, but profile, reviews and job pages
            improve the other two every month.
          </p>
        </div></div>
        <GradientCards cols={4} items={[
          [MapPin, "Profile and categories", "Plumber plus drain, water heater and emergency categories, services, hours, areas and real job photos."],
          [Star, "Reviews every week", "Text the review link before the van leaves. Reply to every review. Never buy or filter reviews."],
          [FileText, "One page per job", "Drain cleaning, water heater, leak repair and sewer pages with prices, areas and local proof."],
          [PhoneCall, "Calls counted", "Track calls and booked jobs by page and profile, including customers who found you through AI answers."],
        ]} />
        <SplitPanel
          goodTitle="Useful plumber SEO signs"
          good={["Published price and exact monthly deliverables", "Month to month or short notice to cancel", "Work reported from accounts you own", "Plumbing examples you can verify yourself", "Calls and booked jobs in the report"]}
          badTitle="Harmful plumber SEO signs"
          bad={["Guaranteed number one or map pack rankings", "Bought reviews, fake locations or spam links", "Secret methods and vague monthly activity", "Long contract with no written deliverables", "Your website, profile or data held hostage"]}
        />
        <p className="copy-body">
          Google is plain about local ranking: there is no way to request
          or pay for a better local ranking, and no one can guarantee a
          number one ranking. You are responsible for the actions of
          companies you hire, so a cheap review scheme can cost far more
          than it saves.
        </p>
      </section>

      <section className="container section" id="professional">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">PROFESSIONAL STANDARD</span>
          <h2>Professional Plumber SEO <span>Services</span></h2>
          <p>
            Professional work is a system: audit, profile and citation
            fixes, job and town pages with real local proof, review
            routine, technical repairs and honest call reporting. Ask who
            does each part and what happens in month one, two and three.
          </p>
        </div></div>
        <div className="hub-two-cards copy-gap">
          <article className="glass hub-check-card">
            <h3>Worked Example: Entry Plan Year</h3>
            <p>Example only. MarketKeep from $450 a month is $5,400 in a year if entry scope holds. At $250 profit per job, it needs about 22 extra jobs in a year, roughly 2 a month, before add-ons.</p>
          </article>
          <article className="glass hub-check-card">
            <h3>Worked Example: Core Program Year</h3>
            <p>Example only. Plumbing and HVAC SEO at $2,495 a month plus $5,000 setup is $34,940 in year one. At $250 profit per job, the monthly fee alone needs about 10 extra jobs a month.</p>
          </article>
        </div>
        <InlineQuestions items={[
          { question: "What is plumbing and HVAC SEO?", answer: "One provider for both trades with shared local systems. A plumbing only shop should confirm the fee buys plumbing pages and towns." },
          { question: "Can AI replace plumber SEO services?", answer: "AI can draft and summarise. It cannot own your profile, earn reviews, take job photos or answer emergency calls." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-cream" id="reviews">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">REVIEWS AND PROOF</span>
          <h2>Plumber SEO Services <span>Reviews</span> and Local Proof</h2>
          <p>
            Reviews settle the choice once you appear in the map pack.
            Recent, detailed and replied to beats a large old pile. A
            website that only proves you are a plumber is not enough for
            local search; show jobs, towns, prices and people.
          </p>
        </div></div>
        <FlowSteps
          title="A safe ninety day test"
          note="Judged on booked jobs"
          steps={[
            [ClipboardList, "Baseline first", "Calls, booked jobs, profile actions and Search Console"],
            [Wallet, "Pick the tier", "Match budget to bottleneck, not to the promise"],
            [Search, "Check monthly work", "Pages, fixes, citations and reviews actually delivered"],
            [BadgeCheck, "Count the calls", "Which pages and profile actions produced jobs"],
            [Compass, "Renew or stop", "Compare booked job profit with total cost"],
          ]}
          caption="Plumber SEO earns renewal with delivered work and booked jobs, not with ranking screenshots alone."
        />
        <GradientCards cols={3} items={[
          [ShieldCheck, "Affordable Plumber SEO Services", "Affordable means right sized: bundle, entry local plan or core program matched to your towns and job profit."],
          [Building2, "Plumber Marketing Firm", "A firm adds team depth across site, ads and SEO. Verify plumbing proof instead of trusting size alone."],
          [Wrench, "Free Plumber SEO Start", "Profile, categories, reviews and job pages cost your time only and come before any paid plan."],
        ]} />
      </section>

      <section className="container section" id="choose">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">CHOOSE WELL</span>
          <h2>How to Choose <span>Plumber SEO Services</span></h2>
          <p>
            Ask every provider the same questions and compare written
            answers. Walk away from guaranteed rankings, secret methods
            and any plan that will not name monthly work.
          </p>
        </div></div>
        <ChecklistPanel title="Questions to ask before you hire" items={[
          "What exact work happens each month, counted in pages, fixes, citations or reviews?",
          "Which towns, locations and profiles are covered at this price?",
          "Can I see recent plumbing examples I can verify myself?",
          "What is the minimum term, cancellation notice and every setup or add-on fee?",
          "Do I own the domain, website, Business Profile, Analytics and Search Console?",
          "How will calls and booked jobs be counted, including AI answer referrals?",
          "What do I keep if I cancel, including pages, citations and reports?",
          "What will you not do at this price?",
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="jobs">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">FREE WORKING HELPER</span>
          <h2>Plumber SEO Services <span>Jobs Helper</span></h2>
          <p>Match your profit per job to each published plan before you talk to a provider.</p>
        </div></div>
        <JobsHelper />
      </section>

      <section className="container section" id="related" aria-label="Related guides">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">KEEP READING</span>
          <h2>Related <span>SEO Services Guides</span></h2>
          <p>Start with the hub, then compare local and affordable plans.</p>
        </div></div>
        <div className="tool-related-grid">
          <Link to="/category/seo-services" className="glass hub-related-card"><Scale size={24} /><h3>SEO Services Hub</h3><p>Service types compared, sourced costs, red flags and questions to ask before you hire.</p><span className="text-link">Read the hub <ArrowRight size={15} /></span></Link>
          <Link to="/local-seo-services-near-me" className="glass hub-related-card"><MapPin size={24} /><h3>Local SEO Services Near Me</h3><p>Map pack work, published per location cost, reviews, citations and red flags compared.</p><span className="text-link">Compare local providers <ArrowRight size={15} /></span></Link>
          <Link to="/affordable-local-seo-services" className="glass hub-related-card"><Wallet size={24} /><h3>Affordable Local SEO Services</h3><p>Budget tiers compared by published monthly cost, exact work and contract terms.</p><span className="text-link">Compare budget tiers <ArrowRight size={15} /></span></Link>
          <Link to="/cheapest-seo-services" className="glass hub-related-card"><Building2 size={24} /><h3>Cheapest SEO Services</h3><p>Lowest published plans compared by exact monthly work, contract terms and red flags.</p><span className="text-link">Compare cheapest plans <ArrowRight size={15} /></span></Link>
        </div>
      </section>

      <section className="container section hv-light hv-light-sky" id="faq" aria-label="Frequently asked questions">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">QUESTIONS, ANSWERED</span>
          <h2>Plumber SEO Services <span>FAQ</span></h2>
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
          <span className="eyebrow">START LOCAL, MEASURE JOBS</span>
          <h2>Plumber SEO Services<br /><span>Cost and Provider Comparison</span></h2>
          <p>Name your bottleneck, pick the tier that fixes it, and judge renewal on booked jobs.</p>
          <a href="#jobs" className="button primary">Check Jobs Needed <ArrowRight size={18} /></a>
          <div className="cta-orbit" aria-hidden="true" />
        </div>
        <DisclosureNote />
      </section>
      <MascotChat pageTitle="Plumber SEO Services" summary="Plumber SEO services compared by published monthly cost, setup fees, contract terms, exact work included and jobs needed to break even." faqs={faqs} />
    </main>
  );
}
