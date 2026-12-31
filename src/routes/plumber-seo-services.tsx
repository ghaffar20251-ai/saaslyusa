import { createFileRoute, Link } from "@tanstack/react-router";
import { numericFieldProps, parseNumericField } from "@/lib/numeric-field";
import { NumericFieldNote } from "@/components/saasly/numeric-note";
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
  { question: "How much do plumber SEO services cost?", answer: "December 2026 rate cards span a wide ladder: Footbridge Media at $249 monthly with a website bundled and no contract, Plumbing and HVAC SEO at $2,495 plus $5,000 setup, Hook Agency at $3,750. Most plumbing firms are guided to $500 to $3,000 monthly. Judge year-one totals, never the headline figure." },
  { question: "What do plumber SEO services include?", answer: "Expect Business Profile management with correct categories and services, a review routine, a page for each job type from drain cleaning to water heater repair, town pages carrying local proof, citations, technical repairs and call reporting. Insist on counted monthly items in writing." },
  { question: "Are plumber SEO services worth it?", answer: "Yes, when emergency and planned searches across your towns turn into profitable work. At $250 profit per job, a $450 plan covers itself with roughly two extra jobs monthly. Reporting that shows rankings but never calls or bookings means it is not paying." },
  { question: "How long do plumber SEO services take to work?", answer: "Early movement can follow profile, category and citation repairs within weeks. Job pages, reviews and local proof need three to six months before judgment, longer in big metros. Fast map pack guarantees are a warning sign; Google says the top spot cannot be guaranteed." },
  { question: "What are the best plumber SEO services?", answer: "Starting point decides. A small shop without a website should weigh the $249 Footbridge bundle; a shop with a sound site can weigh MarketKeep from $450 rolling monthly; an established firm can weigh Plumbing and HVAC SEO at $2,495 plus setup. SaaSly USA has bought none of them." },
  { question: "Are there free plumber SEO services?", answer: "The strongest start costs nothing: finish the Business Profile with categories, services, hours and job photos, request a review from every happy customer, and give each job its own clear page. No honest agency works free, and free audits are sales routes, so compare paid scope afterwards." },
  { question: "How do I choose plumber SEO services?", answer: "Line up published price, setup fee, minimum term, notice period, counted monthly deliverables, locations covered, ownership of site and profile, and the method for counting calls. Guaranteed rankings, bought reviews, fake locations and secret methods end the talks." },
  { question: "What is plumbing and HVAC SEO?", answer: "One provider covering both trades, usually sharing local systems for profile, reviews and service pages. Combined shops may suit it; plumbing-only shops should confirm the fee buys plumbing pages and towns rather than generic home services content." },
  { question: "Do plumber SEO services help with Google Maps?", answer: "That is the central task. Relevance, distance and prominence order local results, and categories, services, reviews, photos, citations and matching job pages lift relevance and prominence. Distance rests with the searcher, outside any provider's control." },
  { question: "Should a small plumbing business hire SEO help?", answer: "Begin free with profile, reviews and job pages. Hire budget help when rivals hold the map pack, your towns need more pages than you can write, or citations and reporting eat owner time. Rolling monthly terms keep the test honest." },
  { question: "What results should plumber SEO report?", answer: "Calls, booked jobs, profile actions, direction requests, inquiries per service page and the items delivered that month. Rankings and traffic only support the story; a report that never links work to calls makes renewal guesswork." },
  { question: "Can AI replace plumber SEO services?", answer: "AI drafts pages and summarizes reviews well enough. It cannot own the profile, earn genuine reviews, photograph jobs, repair citations or answer emergency calls. Ask what is automated and who verifies local facts before publishing." },
  { question: "Why do plumber SEO prices differ so much?", answer: "Scope explains the spread: a $249 website bundle, a $450 local plan with pages and a $2,495 core program with setup are different products. Towns, locations, content volume, links and term length move price, so compare exact work and year-one total." },
  { question: "What should I own if I cancel plumber SEO?", answer: "Domain, website, Business Profile, Analytics, Search Console, call tracking numbers, pages, citations and reports should all remain yours. Confirm that in writing before signing, above all where a bundle includes the site or releases it only after a term." },
  { question: "How many extra jobs must plumber SEO win?", answer: "Monthly fee divided by profit per job gives the answer. At $250 profit, $249 needs roughly one extra job monthly, $450 about two and $2,495 about ten. Spread setup fees across year one before judging any quote." },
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
  const [profitText, setProfitText] = useState("250"); const profit = parseNumericField(profitText, 1, 100000);
  const rows = useMemo(() => plans.map((p) => ({
    ...p,
    year: p.price * 12 + p.setup,
    jobs: Math.max(1, Math.ceil(p.price / Math.max(1, profit))),
  })), [profit]);
  return (
    <div className="glass copy-widget">
      <h3 className="copy-widget-title">Plumber SEO Services Jobs Helper</h3>
      <p>Enter what one booked job earns you. Each published plan then shows its year-one total with stated setup included and the extra monthly jobs needed to cover the fee. Prices were checked in December 2026; reconfirm scope, setup and today's figure.</p>
      <label>Profit per booked job in dollars
        <input {...numericFieldProps(profitText, setProfitText)} /><NumericFieldNote text={profitText} min={1} max={100000} />
      </label>
      <div className="hub-table-wrap">
        <table className="hub-table">
          <caption className="hub-table-caption">Each published plan weighed against your job profit</caption>
          <thead><tr><th>Published plan</th><th>Monthly</th><th>First year</th><th>Extra jobs to cover it</th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.name}><td>{r.name}</td><td>${r.price.toLocaleString("en-US")}</td>
              <td>${r.year.toLocaleString("en-US")}</td><td>{r.jobs} a month</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="tool-note">Check it: at $250 profit per job, $249 needs about 1 extra job monthly, $450 needs 2 and $2,495 needs 10. With its $5,000 setup, the $2,495 plan totals $34,940 across year one.</p>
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
        subcopy="Published price, setup fee, contract term and counted monthly work side by side, so every quote is judged by the extra jobs it must win."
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
            prices checked in December 2026 start at $249 a month. SaaSly USA
            does not sell these services; this guide helps you choose well.
          </p>
        </div></div>
        <ImageBand
          src="/pages/plumber-seo-services.webp"
          alt="Plumber fixing pipes under a sink at twilight with a glowing map pin"
          title="Win the call, not only the ranking"
          text="Burst pipe searches happen on phones a few miles from your van. Profile strength, reviews and job pages decide who receives that call."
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
          <div><Wallet size={22} /><strong>Quotes from $249 to $3,750</strong><span>Weigh year-one totals against counted work.</span></div>
          <div><TriangleAlert size={22} /><strong>Guaranteed ranking offers</strong><span>Google says nobody can guarantee the top spot.</span></div>
          <div><MapPin size={22} /><strong>Profile you do not own</strong><span>Domain, profile and data belong in your name.</span></div>
          <div><PhoneCall size={22} /><strong>Reports with no calls</strong><span>Let booked jobs decide renewal.</span></div>
        </div>
      </section>

      <section className="container section hv-light hv-light-cream" id="best">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">COMPARE BEFORE YOU HIRE</span>
          <h2>Best <span>Plumber SEO Services</span> Compared</h2>
          <p>
            Your starting point sets the shortlist: no website at all, a sound site with weak map presence, or an established firm buying depth. SaaSly USA has bought none of these services and earns no affiliate fee here. Reconfirm every figure before paying.
          </p>
        </div></div>
        <VividCarousel
          title="Published plumber SEO plans on this page"
          caption="Figures below were checked in December 2026. Reconfirm today's price, scope, setup, term and cancellation route with each provider."
          items={[
            { name: "Footbridge Media", tag: "$249 a month, no contract", text: "Site, local SEO, profile management and review tools inside one flat fee with $0 setup stated. Confirm what stays yours on exit." },
            { name: "MarketKeep", tag: "From $450 a month", text: "Rolling monthly local plan; entry tiers carry pages and posts with a short exit clause. Pin towns and counts down in writing." },
            { name: "CI Web Group", tag: "From $600 per market", text: "Home services specialist charging per market, rolling monthly with notice. Confirm exactly which of your towns one market covers." },
            { name: "Plumbing and HVAC SEO", tag: "$2,495 plus $5,000 setup", text: "Core program covering one trade, one location and surrounding cities on a twelve month first term. Model the $34,940 first year." },
            { name: "Hook Agency", tag: "$3,750 a month", text: "Local SEO with AI search work at the highest published level. Expect named pages, links, reviews and call reporting." },
            { name: "Thrive Agency", tag: "Estimate $500 to $1,500", text: "Its plumber page prints no price and labels this range an estimate. Demand a written scope before comparing it with rate cards." },
          ]}
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">Plumber plans by published price, term and the catches</caption>
            <thead><tr><th>Provider</th><th>Published figure</th><th>What it can buy</th><th>Watch out</th><th>Source and date</th></tr></thead>
            <tbody>
              <tr><td>Footbridge Media</td><td>$249 a month, $0 setup, no contract</td><td>Site, local SEO, profile and review tools on one bill</td><td>Bundle depth; confirm site and profile ownership on exit</td><td><a href="https://www.footbridgemedia.com/contractor-marketing/right-marketing-team-contractors" className="text-link">Footbridge Media own program page</a>, checked Dec 30, 2026; confirms $249 a month and $0 setup</td></tr>
              <tr><td>MarketKeep</td><td>From $450 a month, month to month</td><td>Profile, map pack work, fresh pages and posts at entry level</td><td>Entry scope shifts by market; confirm the counts</td><td>Vendor pricing, checked, December 2026</td></tr>
              <tr><td>CI Web Group</td><td>From $600 a month per market</td><td>Local home services program charged per market</td><td>Per market charges multiply across towns</td><td>Vendor pricing read, Dec 9, 2026</td></tr>
              <tr><td>Plumbing and HVAC SEO</td><td>$2,495 a month plus $5,000 setup, 12 month term</td><td>Core program: single trade, single location, surrounding cities</td><td>Year one $34,940; check site release terms on exit</td><td>Vendor pricing, checked, December 2026</td></tr>
              <tr><td>Hook Agency</td><td>$3,750 a month</td><td>Local SEO with AI search depth aimed at larger firms</td><td>October 2026 guide cited from $2,800; reconfirm today</td><td>Vendor pricing read, Dec 9, 2026</td></tr>
            </tbody>
          </table>
        </div>
        <InlineQuestions items={[
          { question: "How much do plumber SEO services cost?", answer: "December 2026 published figures run $249 to $3,750 monthly, with most shops guided to $500 to $3,000. Compare year-one totals." },
          { question: "Are plumber SEO services worth it?", answer: "With $250 profit per job, a $450 plan needs roughly two extra jobs monthly. Judge calls and bookings, never rankings alone." },
          { question: "Are there free plumber SEO services?", answer: "Profile, categories, reviews and job pages cost only your time to start. Free audits are sales routes; compare paid scope afterwards." },
        ]} />
      </section>

      <section className="container section" id="cost">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">SOURCED COSTS</span>
          <h2>Plumber SEO Services <span>Cost</span> Compared</h2>
          <p>
            Published prices make the honest baseline. This chart plots vendor figures checked in December 2026, and any quote far above these tiers must name the extra towns, pages, links and reporting it buys, in writing.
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
          caption="Vendor figures read December 2026. Plumbing and HVAC SEO also states $5,000 setup; reconfirm price and scope with each provider."
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">Published guidance side by side, disagreements visible</caption>
            <thead><tr><th>Source</th><th>Figure</th><th>What it means</th></tr></thead>
            <tbody>
              <tr><td>PlumberEngine cost guide, Oct 4, 2026</td><td>Basic $300 to $800, mid tier $800 to $2,500, full $2,500 plus</td><td>Tier map from publishing agencies; Hook then cited from $2,800</td></tr>
              <tr><td>December 2026 price reviews</td><td>Most plumbing firms at $500 to $3,000 monthly</td><td>Seller asking prices, not an independent index</td></tr>
              <tr><td>Vendor rate cards, December 2026</td><td>From the $249 bundle to the $3,750 top published plan</td><td>Scope shifts at every level; compare counted work</td></tr>
            </tbody>
          </table>
        </div>
        <p className="copy-body">
          Disagreement comes from differing scope and moving prices. Hook Agency was cited from $2,800 in October 2026, then read at $3,750 in December 2026. Treat each figure as a dated asking price and confirm today's price, setup, term and deliverables on a written proposal.
        </p>
        <InlineQuestions items={[
          { question: "Why do plumber SEO prices differ so much?", answer: "A website bundle, a local pages plan and a core program are separate products; towns, locations and term length move the price." },
          { question: "How many extra jobs must plumber SEO win?", answer: "Divide the monthly fee by job profit. At $250: $249 needs about 1 job, $450 needs 2, $2,495 needs 10." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="small-business">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">SMALL BUSINESS ROUTE</span>
          <h2>Plumber SEO Services <span>for Small Businesses</span></h2>
          <p>
            Local proof is how a small plumbing shop wins. Of the three factors Google names, relevance, distance and prominence, only distance is fixed; profile, reviews and job pages improve the other two month after month.
          </p>
        </div></div>
        <GradientCards cols={4} items={[
          [MapPin, "Profile and categories", "Plumber, drain, water heater and emergency categories with services, hours, areas and real job photos."],
          [Star, "Reviews every week", "Send the review link before the van leaves, answer every review, never buy or filter them."],
          [FileText, "One page per job", "Drain, water heater, leak and sewer pages carrying prices, areas and local proof."],
          [PhoneCall, "Calls counted", "Count calls and booked jobs by page and profile, including customers arriving via AI answers."],
        ]} />
        <SplitPanel
          goodTitle="Useful plumber SEO signs"
          good={["Published price and exact monthly deliverables", "Month to month or short notice to cancel", "Work reported from accounts you own", "Plumbing examples you can verify yourself", "Calls and booked jobs in the report"]}
          badTitle="Harmful plumber SEO signs"
          bad={["Guaranteed number one or map pack rankings", "Bought reviews, fake locations or spam links", "Secret methods and vague monthly activity", "Long contract with no written deliverables", "Your website, profile or data held hostage"]}
        />
        <p className="copy-body">
          Google leaves no ambiguity on local ranking: it cannot be requested or bought, and the top spot cannot be guaranteed. You carry responsibility for companies you hire, so a cheap review scheme can cost far more than it saves.
        </p>
      </section>

      <section className="container section" id="professional">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">PROFESSIONAL STANDARD</span>
          <h2>Professional Plumber SEO <span>Services</span></h2>
          <p>
            Professional work runs as a system: audit, profile and citation repairs, job and town pages with genuine local proof, a review routine, technical fixes and straight call reporting. Ask who owns each part and what lands in months one, two and three.
          </p>
        </div></div>
        <div className="hub-two-cards copy-gap">
          <article className="glass hub-check-card">
            <h3>Worked Example: Entry Plan Year</h3>
            <p>Illustration only: MarketKeep from $450 monthly totals $5,400 across a year if entry scope holds. At $250 profit per job that needs about 22 extra jobs yearly, roughly 2 monthly, before extras.</p>
          </article>
          <article className="glass hub-check-card">
            <h3>Worked Example: Core Program Year</h3>
            <p>Illustration only: Plumbing and HVAC SEO at $2,495 monthly plus $5,000 setup reaches $34,940 in year one. At $250 profit per job, the monthly fee alone needs about 10 extra jobs each month.</p>
          </article>
        </div>
        <InlineQuestions items={[
          { question: "What is plumbing and HVAC SEO?", answer: "A single provider for both trades sharing local systems; plumbing-only shops should confirm the fee buys plumbing pages and towns." },
          { question: "Can AI replace plumber SEO services?", answer: "Drafting and summarizing, yes. Owning the profile, earning reviews, photographing jobs or answering emergency calls, no." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-cream" id="reviews">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">REVIEWS AND PROOF</span>
          <h2>Plumber SEO Services <span>Reviews</span> and Local Proof</h2>
          <p>
            Once you reach the map pack, reviews settle the choice. Recent, detailed and answered beats a large aging pile, and a site that merely proves you are a plumber falls short locally; show jobs, towns, prices and people.
          </p>
        </div></div>
        <FlowSteps
          title="A safe ninety day test"
          note="Judged on booked jobs"
          steps={[
            [ClipboardList, "Baseline first", "Calls, booked jobs, profile actions and Search Console"],
            [Wallet, "Pick the tier", "Fit budget to the bottleneck, not the promise"],
            [Search, "Check monthly work", "Pages, fixes, citations and reviews actually delivered"],
            [BadgeCheck, "Count the calls", "Which pages and profile actions produced jobs"],
            [Compass, "Renew or stop", "Compare booked job profit with total cost"],
          ]}
          caption="Renewal follows delivered work and booked jobs, never ranking screenshots alone."
        />
        <GradientCards cols={3} items={[
          [ShieldCheck, "Affordable Plumber SEO Services", "Affordable means right-sized: bundle, entry local plan or core program matched to towns and job profit."],
          [Building2, "Plumber Marketing Firm", "Team depth across site, ads and SEO comes with a firm; verify plumbing proof rather than trusting size."],
          [Wrench, "Free Plumber SEO Start", "Profile, categories, reviews and job pages cost only your time and precede any paid plan."],
        ]} />
      </section>

      <section className="container section" id="choose">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">CHOOSE WELL</span>
          <h2>How to Choose <span>Plumber SEO Services</span></h2>
          <p>
            Put identical questions to every provider and compare written replies. Guaranteed rankings, secret methods and plans that refuse to name monthly work all end the conversation.
          </p>
        </div></div>
        <ChecklistPanel title="Questions to ask before you hire" items={[
          "Which counted items land monthly: pages, fixes, citations, reviews?",
          "At this price, which towns, locations and profiles are covered?",
          "Show recent plumbing examples I can verify myself.",
          "State the minimum term, notice period and every setup or add-on charge.",
          "Will domain, website, Business Profile, Analytics and Search Console sit in my name?",
          "How are calls and booked jobs counted, including AI answer referrals?",
          "On cancellation, which pages, citations and reports remain mine?",
          "What will you not do at this price?",
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="jobs">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">FREE WORKING HELPER</span>
          <h2>Plumber SEO Services <span>Jobs Helper</span></h2>
          <p>Weigh job profit against every published plan before speaking to a provider.</p>
        </div></div>
        <JobsHelper />
      </section>

      <section className="container section" id="related" aria-label="Related guides">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">KEEP READING</span>
          <h2>Related <span>SEO Services Guides</span></h2>
          <p>Start with the hub, then compare local and Houston plans.</p>
        </div></div>
        <div className="tool-related-grid">
          <Link to="/category/seo-services" className="glass hub-related-card"><Scale size={24} /><h3>SEO Services Hub</h3><p>Every service type with sourced costs, red flags and pre-hire questions.</p><span className="text-link">Read the hub <ArrowRight size={15} /></span></Link>
          <Link to="/local-seo-services-near-me" className="glass hub-related-card"><MapPin size={24} /><h3>Local SEO Services Near Me</h3><p>Map pack work, per location prices, reviews, citations and red flags weighed.</p><span className="text-link">Compare local providers <ArrowRight size={15} /></span></Link>
          <Link to="/affordable-local-seo-services" className="glass hub-related-card"><Wallet size={24} /><h3>Affordable Local SEO Services</h3><p>Budget tiers judged on published monthly cost, counted work and terms.</p><span className="text-link">Compare budget tiers <ArrowRight size={15} /></span></Link>
          <Link to="/houston-seo-services" className="glass hub-related-card"><Building2 size={24} /><h3>Houston SEO Services</h3><p>Houston providers compared by published monthly cost, contract terms and break even jobs.</p><span className="text-link">Compare Houston providers <ArrowRight size={15} /></span></Link>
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
          <p>Pin down the bottleneck, choose the tier that fixes it, and let booked jobs decide renewal.</p>
          <a href="#jobs" className="button primary">Check Jobs Needed <ArrowRight size={18} /></a>
          <div className="cta-orbit" aria-hidden="true" />
        </div>
        <DisclosureNote />
      </section>
      <MascotChat pageTitle="Plumber SEO Services" summary="Plumber SEO services compared by published monthly cost, setup fees, contract terms, exact work included and jobs needed to break even." faqs={faqs} />
    </main>
  );
}
