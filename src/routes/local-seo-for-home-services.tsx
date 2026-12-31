import { createFileRoute, Link } from "@tanstack/react-router";
import { numericFieldProps, parseNumericField } from "@/lib/numeric-field";
import { NumericFieldNote } from "@/components/saasly/numeric-note";
import { useMemo, useState } from "react";
import { ArrowRight, BadgeCheck, ClipboardList, Compass, FileText, MapPin, PhoneCall, Scale, ShieldCheck, Star, TriangleAlert, Wallet, Wrench } from "lucide-react";
import { SampleHero } from "@/components/saasly/hero";
import { ImageBand } from "@/components/saasly/home-visuals";
import { BarChart, ChecklistPanel, FlowSteps, GradientCards, SplitPanel, VividCarousel } from "@/components/saasly/page-visuals";
import { MascotChat, PageTools } from "@/components/saasly/value-stack";
import { DisclosureNote } from "@/components/saasly/site";
import { breadcrumbSchema, faqSchema, jsonLdScript, pageHead } from "@/lib/catalog";

// Primary keyword: local seo for home services. SaaSly USA does not sell
// SEO services. Independent comparison guide. Prices are named published
// figures read November to December 2026, never a quote.
const faqs = [
  { question: "What does local SEO for home services include?", answer: "A complete program covers your Google Business Profile with the right categories and service area, a steady flow of real reviews with replies, one strong page per core service and town you truly serve, consistent name, address and phone citations, trade schema, and reporting on calls and booked jobs." },
  { question: "How much should I pay for local SEO?", answer: "BizIQ, BrightLocal and WebFX tiers run $399 to $1,299 a month per location, from BizIQ at $399 plus setup through BrightLocal Essentials at $499 and WebFX from $575 to BrightLocal Fully Managed at $1,299. Home services agencies run $499 to $10,000+ a month. Doing it yourself with BrightLocal software runs $41 to $65 a month plus your time. Match price to exact monthly work." },
  { question: "What is the average cost of local SEO?", answer: "There is no single average worth trusting, because floors buy different scope. Managed tiers start at $399 a month per location, while home services agencies run $499 to $10,000+ a month. Compare deliverables, term and ownership, not the headline number." },
  { question: "How much does local SEO for home services cost in 2027?", answer: "Budget from published late 2026 figures: DIY tools $41 to $65 a month; managed local tiers from $399 a month per location; and home services agencies $499 to $10,000+ a month. Confirm current price, setup fees and contract term before you sign." },
  { question: "Can I do local SEO myself?", answer: "Yes, the foundations are owner friendly: complete your Google Business Profile, hide your home address and set your service area, ask every customer for a review, reply to each one, and publish one solid page per core service. Hire help when content, citations and tracking outgrow your week." },
  { question: "Is doing local SEO worth it?", answer: "It is worth it when the math works: at $750 a month and $450 profit per booked job, you need about 1.7 extra jobs a month to break even. Homeowners search on phones for urgent trades, so map pack visibility turns into calls when reviews and pages back it up." },
  { question: "Is it worth paying for SEO services?", answer: "Pay when a provider names exact monthly work, shows trade examples, lets you own your profile and data, and reports calls and booked jobs. Walk away from guaranteed number one rankings; Google says nobody can guarantee that." },
  { question: "Why does local SEO matter in 2027?", answer: "Local results still decide who gets the call for plumbing, HVAC, roofing, electrical and cleaning, and AI answers pull from the same complete profiles, reviews and helpful service pages. Accurate, well reviewed businesses are the ones ranked and cited." },
  { question: "Is SEO still a thing in 2027?", answer: "Yes. Search still starts most home service buying journeys, especially urgent ones. What is fading is thin swapped city pages and fake locations. Real profiles, real reviews and genuinely local service pages are the durable play." },
  { question: "Can I do SEO for free?", answer: "The profile itself is free, and owner work on categories, photos, posts and reviews costs only time. Free stops at scale: citation cleanup, content, tracking and tools are where paid help or software earns its keep." },
  { question: "What is replacing SEO?", answer: "Nothing is replacing it; AI answers and map results are reshaping how it looks. Clear categories, sourced facts, structured service pages and strong reviews help you get ranked, cited and chosen together." },
  { question: "Is AI replacing SEO?", answer: "AI answers change the results page, so complete profiles and helpful pages matter more, not less. Contractors still need to be found in the map pack, cited in AI answers and trusted enough to call." },
  { question: "Is SEO becoming obsolete?", answer: "No. Thin content made only to rank is becoming obsolete. Businesses that answer buyer questions with real local proof, prices where possible and steady reviews keep winning calls." },
  { question: "Can ChatGPT do my SEO?", answer: "AI tools can draft service pages, review replies and checklists, but they cannot verify your categories, earn reviews, fix citations or own strategy. Use drafts with human review and real job details, never invented reviews or locations." },
  { question: "What are the best local SEO tools?", answer: "For owners, BrightLocal software at $41 to $65 a month covers rank tracking, citation monitoring, profile posts and review requests by plan. Google Business Profile and Search Console are free. Tools support the work; they do not replace reviews and service pages." },
];

export const Route = createFileRoute("/local-seo-for-home-services")({
  head: () => ({
    ...pageHead(
      "Local SEO for Home Services Compared 2027",
      "Compare local SEO for home services by published monthly cost, Google Business Profile work, reviews, service pages and booked job math.",
      "/local-seo-for-home-services",
    ),
    scripts: [
      jsonLdScript(breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "SEO Services", path: "/category/seo-services" },
        { name: "Local SEO for Home Services", path: "/local-seo-for-home-services" },
      ])),
      jsonLdScript(faqSchema(faqs)),
      jsonLdScript({
        "@context": "https://schema.org", "@type": "ItemList",
        name: "Local SEO for home services compared by published monthly price",
        itemListElement: [
          "BrightLocal software $41 to $65 a month for owners",
          "BizIQ local SEO from $399 a month plus setup",
          "BrightLocal Essentials $499 per location a month",
          "WebFX local SEO from $575 per location a month",
          "BrightLocal Fully Managed $1,299 per location a month",
          "Home services agencies $499 to $10,000+ a month",
        ].map((name, i) => ({ "@type": "ListItem", position: i + 1, name })),
      }),
    ],
  }),
  component: LocalSeoHomeServices,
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

function JobHelper() {
  const [monthlyText, setMonthlyText] = useState("750"); const monthly = parseNumericField(monthlyText, 1, 100000);
  const [profitText, setProfitText] = useState("450"); const profit = parseNumericField(profitText, 1, 1000000);
  const [closeRateText, setCloseRateText] = useState("25"); const closeRate = parseNumericField(closeRateText, 1, 100);
  const result = useMemo(() => {
    const jobs = profit > 0 ? monthly / profit : 0;
    const leads = closeRate > 0 ? jobs / (closeRate / 100) : 0;
    return { jobs, leads, yearly: monthly * 12 };
  }, [monthly, profit, closeRate]);
  return (
    <div className="glass copy-widget">
      <h3 className="copy-widget-title">Cost per Booked Job Helper</h3>
      <p>Enter the monthly local SEO spend, the profit one booked job brings, and the share of leads you close. The helper shows how many extra jobs and leads must arrive each month to break even.</p>
      <label>Monthly spend in dollars
        <input {...numericFieldProps(monthlyText, setMonthlyText)} /><NumericFieldNote text={monthlyText} min={1} max={100000} />
      </label>
      <label>Profit per booked job in dollars
        <input {...numericFieldProps(profitText, setProfitText)} /><NumericFieldNote text={profitText} min={1} max={1000000} />
      </label>
      <label>Lead close rate in percent
        <input {...numericFieldProps(closeRateText, setCloseRateText)} /><NumericFieldNote text={closeRateText} min={1} max={100} />
      </label>
      <div className="hub-table-wrap">
        <table className="hub-table">
          <caption className="hub-table-caption">Your break even point at these inputs</caption>
          <thead><tr><th>Extra jobs per month</th><th>Extra leads per month</th><th>Spend per year</th></tr></thead>
          <tbody>
            <tr><td>{result.jobs.toFixed(1)}</td><td>{result.leads.toFixed(1)}</td><td>${result.yearly.toLocaleString("en-US")}</td></tr>
          </tbody>
        </table>
      </div>
      <p className="tool-note">Worked check: $750 a month at $450 profit per job needs 1.7 extra jobs a month. At a 25% close rate that is 6.7 extra leads a month, and $9,000 a year.</p>
    </div>
  );
}

function LocalSeoHomeServices() {
  return (
    <main className="page-vivid">
      <SampleHero
        breadcrumb={<nav className="hub-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><ArrowRight size={12} aria-hidden="true" /><Link to="/category/seo-services">SEO Services</Link><ArrowRight size={12} aria-hidden="true" /><span aria-current="page">Local SEO for Home Services</span></nav>}
        eyebrow="Buyer Guide · 2027"
        title="Local SEO for Home Services"
        subcopy="Local SEO for plumbers, HVAC, roofers, electricians and cleaners compared by published monthly cost, map pack work included and booked job math."
        primary={{ label: "Compare Providers", href: "#best" }}
        secondary={{ label: "Booked Job Helper", href: "#budget" }}
        trust={["Independent guide", "SaaSly USA does not sell SEO services", "No affiliate links on this page"]}
        caption="Map pack, reviews and service pages that turn searches into booked jobs."
        chip={{ label: "Prices checked", detail: "Named providers, Nov to Dec 2026" }}
      />
      <PageTools title="Local SEO for Home Services" summary="Compare local SEO for home services by published monthly cost, Google Business Profile work, reviews, service pages and booked job math." pdfHref="/pdf/local-seo-for-home-services-guide.pdf" pdfLabel="Free PDF: Home Services Local SEO Guide" />

      <section className="container section" aria-label="The short answer">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE SHORT ANSWER</span>
          <h2>What Is <span>Local SEO for Home Services?</span></h2>
          <p className="hub-direct-answer">
            Local SEO for home services wins the Google Map Pack and
            town searches for plumbing, HVAC, roofing, electrical and
            cleaning through a complete Google Business Profile, steady
            reviews, strong service pages and consistent citations.
            BizIQ, BrightLocal and WebFX tiers run $399 to $1,299 a
            month per location; home services agencies run $499 to
            $10,000+ a month. SaaSly USA does not sell SEO.
          </p>
        </div></div>
        <ImageBand
          src="/pages/local-seo-for-home-services.webp"
          alt="Home service technicians with a service van on a suburban street at twilight, glowing map pin and light threads connecting neighborhood homes"
          title="Win the map, book the job"
          text="A complete profile, steady real reviews and one strong page per core service, measured in calls and booked jobs rather than impressions."
          chips={["Map pack first", "Real reviews only", "No fake locations"]}
        />
        <nav className="hub-toc" aria-label="On this page">
          <a href="#best">Providers Compared</a><a href="#cost">Cost</a>
          <a href="#included">What Is Included</a><a href="#profile">Google Business Profile</a>
          <a href="#timeline">Timeline</a><a href="#choose">How to Choose</a>
          <a href="#budget">Booked Job Helper</a><a href="#related">Related Guides</a>
          <a href="#faq">FAQ</a>
        </nav>
        <div className="hub-problem-strip glass">
          <div><Wallet size={22} /><strong>Agencies $499 to $10,000+</strong><span>Managed tiers from $399 per location; compare exact monthly work.</span></div>
          <div><TriangleAlert size={22} /><strong>Fake town locations</strong><span>Google can suspend the profile.</span></div>
          <div><ShieldCheck size={22} /><strong>Guaranteed number one</strong><span>Google says nobody can guarantee that.</span></div>
          <div><PhoneCall size={22} /><strong>Impressions, no calls</strong><span>Report booked jobs, not positions alone.</span></div>
        </div>
      </section>

      <section className="container section hv-light hv-light-cream" id="best">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">COMPARE BEFORE YOU SIGN</span>
          <h2>Best <span>Local SEO for Home Services</span> Compared</h2>
          <p>
            Best depends on who does the work: owner software, a managed
            profile service, or a fully managed program that writes your
            pages. SaaSly USA has not bought these services and takes no
            affiliate fee on this page.
          </p>
        </div></div>
        <VividCarousel
          title="Published local SEO options on this page"
          caption="Published figures from November to December 2026, from owner software to full agency programs in the table below. Confirm current price, scope, term and cancellation with each provider."
          items={[
            { name: "BrightLocal software", tag: "$41 to $65 a month, owner run", text: "Rank tracking, citation monitoring, profile posts and review requests by plan on monthly billing. You do the work; the tool keeps it organized." },
            { name: "BizIQ", tag: "From $399 a month plus $999 setup", text: "Month-to-month local package with listings on Google and 100 plus directories, as listed in December 2026. Count the setup fee in year one." },
            { name: "BrightLocal Essentials", tag: "$499 per location a month", text: "Profile management, audit, content plan, schema and listings work, with your own team writing and building pages. No setup fee stated." },
            { name: "WebFX local SEO", tag: "From $575 per location a month", text: "Profile setup, citations on 40 plus sites, keyword research for five services and monthly reporting. One late December guide put the floor at $725." },
            { name: "Whitespark profile plan", tag: "$499 a month, waitlist reported", text: "Profile optimization, weekly posts, review strategy and spam fighting. Website work is a separate $1,999 plan, so budget it apart from profile work." },
            { name: "BrightLocal Fully Managed", tag: "$1,299 per location a month", text: "Everything in Essentials plus pages written and built for you, homepage work, FAQs and local schema. Confirm monthly page count in writing." },
          ]}
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">Local SEO for home services by published price, scope and watch outs</caption>
            <thead><tr><th>Provider</th><th>Published figure</th><th>What it can buy</th><th>Watch out</th><th>Source and date</th></tr></thead>
            <tbody>
              <tr><td>BrightLocal software</td><td>$41 to $65 a month</td><td>Tracking, citations, posts, review requests</td><td>You do all the work</td><td>Provider pricing, Dec 1, 2026</td></tr>
              <tr><td>BizIQ</td><td>$399 a month plus $999 setup</td><td>Listings and local package, month-to-month</td><td>Setup lifts year one to $5,787</td><td>Provider pricing, Dec 15, 2026</td></tr>
              <tr><td>BrightLocal Essentials</td><td>$499 per location a month</td><td>Profile, plan, schema, listings</td><td>Your team builds the pages</td><td>Guides checked Dec 1 to 25, 2026</td></tr>
              <tr><td>WebFX</td><td>From $575 per location a month</td><td>Profile, citations, reporting</td><td>One guide said from $725; confirm</td><td>Guides checked Dec 2026</td></tr>
              <tr><td>BrightLocal Fully Managed</td><td>$1,299 per location a month</td><td>Pages written and built for you</td><td>Page count differs by page; confirm</td><td>Guides checked Dec 1 to 25, 2026</td></tr>
              <tr><td>Built-Right Digital</td><td>Local SEO $499 a month one city; Essentials $1,499; SEO Plus $3,499; full service $1,499 to $4,999</td><td>Home services agency, month to month, ad spend separate</td><td>The $499 floor buys local work in one city, not the full service program; fuller plans start at $1,499</td><td><a href="https://builtrightdigital.com/seo-packages-for-contractors/" rel="nofollow noopener" target="_blank">Built-Right Digital SEO packages</a>, Dec 2026</td></tr>
              <tr><td>Local Legends</td><td>Own plans from $2,500 a month</td><td>Home services plans; the company puts typical home services SEO at $1,000 to $5,000+ a month</td><td>Confirm counted pages, profile work and term at the floor</td><td><a href="https://www.locallegends.marketing/pricing/seo-cost" rel="nofollow noopener" target="_blank">Local Legends SEO pricing</a>, Nov 2026</td></tr>
              <tr><td>Blue Corona</td><td>Audit $2,500 to $3,500; ongoing SEO $2,000 to $10,000+ a month</td><td>Home services agency program</td><td>Full packages start higher than the $2,000 ongoing floor, around $3,500; the brand now sits under RYNO, so confirm which team would run your account</td><td><a href="https://www.bluecorona.com/digital-marketing/seo/contractors/" rel="nofollow noopener" target="_blank">Blue Corona contractor SEO</a>, Dec 2026</td></tr>
              <tr><td>Hook Agency</td><td>Local SEO + AEO $3,750 a month; most clients $5,000 to $8,000 total</td><td>Contractor agency program; website $1,000 a month for 12 months if taken</td><td>12 month start, then month to month; canceling inside 12 months owes the balance; roofing clients can pay up to about $4,800, so confirm your trade figure</td><td><a href="https://hookagency.com/pricing/" rel="nofollow noopener" target="_blank">Hook Agency pricing</a>, Dec 2026</td></tr>
            </tbody>
          </table>
        </div>
        <InlineQuestions items={[
          { question: "How much should I pay for local SEO?", answer: "Owner software runs $41 to $65 a month, managed help sits in the hundreds per location, and full agency programs reach five figures. Match price to exact monthly work, not the headline." },
          { question: "What does local SEO for home services include?", answer: "Profile and categories, service area, reviews with replies, service and town pages, citations, trade schema and booked job reporting." },
          { question: "Can I do local SEO myself?", answer: "Yes, foundations are owner friendly. Hire when content, citations and tracking outgrow your week." },
        ]} />
      </section>

      <section className="container section" id="cost">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">SOURCED COSTS</span>
          <h2>Local SEO for Home Services <span>Cost</span> Compared</h2>
          <p>
            Price follows who writes the pages and how competitive your
            metro is. A floor is an asking price, not proof of scope, so
            compare counted deliverables before you compare totals.
          </p>
        </div></div>
        <BarChart
          title="Published local SEO entry prices per month"
          note="Entry monthly figures per location, Nov to Dec 2026"
          rows={[
            { label: "BrightLocal software from", value: 41, display: "$41" },
            { label: "BizIQ from, plus setup", value: 399, display: "$399" },
            { label: "BrightLocal Essentials", value: 499, display: "$499" },
            { label: "WebFX local from", value: 575, display: "$575" },
            { label: "BrightLocal Fully Managed", value: 1299, display: "$1,299" },
          ]}
          caption="Entry figures only for the managed tiers. Home services agencies run $499 to $10,000+ a month. The WebFX floor differs across December 2026 guides, $575 versus $725, so confirm current price, setup and scope."
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">Annual math, shown with limits</caption>
            <thead><tr><th>Source</th><th>Figure</th><th>What it measures</th><th>Limit</th></tr></thead>
            <tbody>
              <tr><td>BizIQ entry</td><td>$399 a month, $5,787 first year with setup</td><td>Local package floor</td><td>Scope at floor is narrow</td></tr>
              <tr><td>BrightLocal Essentials</td><td>$499 a month, $5,988 a year</td><td>Managed local program</td><td>Your team builds pages</td></tr>
              <tr><td>WebFX local from</td><td>$575 a month, $6,900 a year</td><td>Managed local floor</td><td>One guide said $725 floor</td></tr>
              <tr><td>BrightLocal Fully Managed</td><td>$1,299 a month, $15,588 a year</td><td>Pages written and built</td><td>Confirm page count in writing</td></tr>
              <tr><td>Home services agencies</td><td>$499 to $10,000+ a month</td><td>Agency programs from one-city local work to full service</td><td>The floor and the top buy very different scope</td></tr>
            </tbody>
          </table>
        </div>
        <p className="copy-body">
          Published sources differ because floors buy different work. Get
          deliverables counted in pages, posts, citations and review
          work, plus term, ownership and cancellation, in writing.
        </p>
        <InlineQuestions items={[
          { question: "What is the average cost of local SEO?", answer: "There is no honest single average: a narrow managed tier and a full agency program buy different work. Compare scope, term and ownership, not averages." },
          { question: "Is doing local SEO worth it?", answer: "At $750 a month and $450 profit per job, about 1.7 extra jobs a month break even. Run your numbers in the helper below." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="included">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">WHAT GOOD WORK LOOKS LIKE</span>
          <h2>What Local SEO for Home Services <span>Includes</span></h2>
          <p>
            Five kinds of work, all inspectable: profile accuracy,
            reviews, service pages, citations and booked job tracking.
            Google ranks local results mainly on relevance, distance and
            prominence, so honest signals beat tricks.
          </p>
        </div></div>
        <GradientCards cols={4} items={[
          [MapPin, "Google Business Profile", "Right primary and secondary categories, every service listed, real job and crew photos, posts and accurate hours."],
          [Star, "Reviews and replies", "Ask every customer after the job, reply to each review, never pay for reviews or ask only happy customers."],
          [FileText, "Service and town pages", "One strong page per core service and town you truly serve, with local proof, not thin swapped templates."],
          [PhoneCall, "Booked job tracking", "Profile calls, form fills and cost per booked job reported monthly, separate from paid leads."],
        ]} />
        <FlowSteps
          title="A clean first ninety days"
          note="Work you can inspect each month"
          steps={[
            [ClipboardList, "Audit first", "Profile, categories, reviews, citations and pages baseline"],
            [Compass, "Fix the profile", "Service area, services, photos, hours and attributes"],
            [Star, "Review habit", "Ask after every job, reply to every review"],
            [FileText, "Publish pages", "Core service pages with real local proof"],
            [PhoneCall, "Count jobs", "Calls, leads and booked jobs against break even"],
          ]}
          caption="Map pack progress shows in the work log before it shows in rankings. Ask to see both, every month."
        />
      </section>

      <section className="container section" id="profile">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">SERVICE AREA RULES</span>
          <h2>Google Business Profile for <span>Home Services</span></h2>
          <p>
            Most trades are service-area businesses: you travel to the
            customer, so Google says hide your home address and list the
            areas you serve, up to 20, within about two hours drive of
            your base. One profile covers the whole area.
          </p>
        </div></div>
        <SplitPanel
          goodTitle="Clean profile setup"
          good={["Real business name, no keywords stuffed in", "Primary category matches your core trade", "Address hidden, service areas listed honestly", "Every service, photo and hour kept current", "Reviews asked from every customer, all replied to"]}
          badTitle="Suspension risks"
          bad={["Fake locations or virtual offices in other towns", "P.O. box or mailbox as your address", "Extra profiles to cover more towns", "Paid reviews or asking only happy customers", "Thin swapped city pages with no local proof"]}
        />
        <div className="hub-two-cards copy-gap">
          <article className="glass hub-check-card">
            <h3>Worked Example: Managed Tier</h3>
            <p>Example only. A $499 a month program costs $5,988 a year. At $450 profit per booked job, about 1.1 extra jobs a month break even.</p>
          </article>
          <article className="glass hub-check-card">
            <h3>Worked Example: Fully Managed</h3>
            <p>Example only. A $1,299 a month program costs $15,588 a year. At $900 profit per booked job, about 1.4 extra jobs a month break even.</p>
          </article>
        </div>
        <InlineQuestions items={[
          { question: "Why does local SEO matter in 2027?", answer: "Map results decide who gets the call for urgent trades, and AI answers pull from the same complete profiles and reviews." },
          { question: "What are the best local SEO tools?", answer: "BrightLocal software at $41 to $65 a month for owners, plus free Google Business Profile and Search Console." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-cream" id="timeline">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">TIMELINE AND PROOF</span>
          <h2>Local SEO for Home Services <span>Timeline</span></h2>
          <p>
            Profile fixes and review habits can move calls in weeks.
            Competitive metros usually need three to six months for real
            traction. Judge work monthly and booked jobs quarterly.
          </p>
        </div></div>
        <GradientCards cols={3} items={[
          [BadgeCheck, "Weeks: foundations", "Categories, service area, photos, hours and citation cleanup. Early signals, not proof yet."],
          [Wrench, "Months 3 to 6: traction", "Review velocity, service pages indexed, map pack movement and steadier call volume."],
          [PhoneCall, "Months 6 to 12: authority", "Booked jobs judged against break even, then scale towns, hold or stop."],
        ]} />
        <p className="copy-body">
          Google says no one can guarantee a number one ranking and
          warns against providers who claim a special relationship with
          Google. You stay responsible for the actions of any company
          you hire, so methods belong in writing.
        </p>
      </section>

      <section className="container section" id="choose">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">CHOOSE WELL</span>
          <h2>How to Choose <span>Local SEO for Home Services</span></h2>
          <p>
            Ask every provider the same questions and compare written
            answers. Walk away from guaranteed rankings, fake locations
            and any plan that will not name monthly work.
          </p>
        </div></div>
        <ChecklistPanel title="Questions to ask before you sign" items={[
          "Can I see home service examples with calls and booked jobs, not rank screenshots?",
          "What exact work happens each month, counted in pages, posts and citations?",
          "Who writes service pages, and what local proof goes on each one?",
          "How are reviews requested, inside Google rules with no incentives?",
          "Who owns the profile, website, analytics and call tracking numbers?",
          "What is the minimum term, cancellation notice and exit handover?",
          "How will reporting separate organic calls from paid and Local Services Ads leads?",
          "What happens to pages, citations and data if I cancel?",
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="budget">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">FREE WORKING HELPER</span>
          <h2>Cost per Booked Job <span>Helper</span></h2>
          <p>Match monthly spend, job profit and close rate before you sign.</p>
        </div></div>
        <JobHelper />
      </section>

      <section className="container section" id="related" aria-label="Related guides">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">KEEP READING</span>
          <h2>Related <span>Local SEO Guides</span></h2>
          <p>Compare nearby scope, trade pages and budget tiers before you hire.</p>
        </div></div>
        <div className="tool-related-grid">
          <Link to="/local-seo-services-near-me" className="glass hub-related-card"><MapPin size={24} /><h3>Local SEO Services Near Me</h3><p>Map pack mechanics compared by published cost, profile work and contract terms.</p><span className="text-link">Compare local options <ArrowRight size={15} /></span></Link>
          <Link to="/plumber-seo-services" className="glass hub-related-card"><Wrench size={24} /><h3>Plumber SEO Services</h3><p>Trade specific local SEO compared by published cost, emergency intent and red flags.</p><span className="text-link">Compare plumber options <ArrowRight size={15} /></span></Link>
          <Link to="/affordable-local-seo-services" className="glass hub-related-card"><Wallet size={24} /><h3>Affordable Local SEO Services</h3><p>Budget tiers compared by published monthly cost, exact work and contract terms.</p><span className="text-link">Compare budget tiers <ArrowRight size={15} /></span></Link>
          <Link to="/automotive-seo-services" className="glass hub-related-card"><Scale size={24} /><h3>Automotive SEO Services</h3><p>Dealership and repair shop SEO compared by cost per rooftop and work included.</p><span className="text-link">Compare automotive plans <ArrowRight size={15} /></span></Link>
        </div>
      </section>

      <section className="container section hv-light hv-light-sky" id="faq" aria-label="Frequently asked questions">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">QUESTIONS, ANSWERED</span>
          <h2>Local SEO for Home Services <span>FAQ</span></h2>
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
          <span className="eyebrow">WIN THE MAP, BOOK THE JOB</span>
          <h2>Local SEO for Home Services<br /><span>Cost and Provider Comparison</span></h2>
          <p>Pick the provider whose scope you can inspect, then judge them on booked jobs.</p>
          <a href="#budget" className="button primary">Check Your Break Even <ArrowRight size={18} /></a>
          <div className="cta-orbit" aria-hidden="true" />
        </div>
        <DisclosureNote />
      </section>
      <section className="container section"><div className="hub-section-head"><div><span className="section-eyebrow">COMPLETE GUIDE</span><h2>Home Services SEO and SEO for Home Services</h2><p>Home services SEO covers plumbers, HVAC, roofers, electricians and other trades that win jobs by town and service. The work that matters is one page per job, a complete profile per real location, reviews after every job, citations that match, and reporting on calls and booked jobs. At $450 profit a job, a $1,499 plan needs 4 booked jobs a month, or 16 leads at a 25 percent close rate.</p></div></div></section>
      <MascotChat pageTitle="Local SEO for Home Services" summary="Compare local SEO for home services by published monthly cost, Google Business Profile work, reviews, service pages and booked job math." faqs={faqs} />
    </main>
  );
}
