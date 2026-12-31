import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { numericFieldProps, parseNumericField } from "@/lib/numeric-field";
import { NumericFieldNote } from "@/components/saasly/numeric-note";
import { ArrowRight, BadgeCheck, CalendarClock, ClipboardList, Compass, Eye, FileText, KeyRound, Play, Scale, Search, ShieldCheck, Wallet } from "lucide-react";
import { SampleHero } from "@/components/saasly/hero";
import { ImageBand } from "@/components/saasly/home-visuals";
import { BarChart, ChecklistPanel, FlowSteps, GradientCards, SplitPanel, VividCarousel } from "@/components/saasly/page-visuals";
import { MascotChat, PageTools } from "@/components/saasly/value-stack";
import { DisclosureNote } from "@/components/saasly/site";
import { breadcrumbSchema, faqSchema, jsonLdScript, pageHead } from "@/lib/catalog";

// Primary keyword: youtube seo services. Independent buying guide.
// Prices named source checked December 2026. No price from AI Overview.
const faqs = [
  { question: "How much do YouTube SEO services cost?", answer: "Published retainers start at $529 a month for metadata on 10 videos, channel management starts at $1,490 a month paid quarterly, and full agency management starts at $2,900. One-off audits and freelancer optimization sit below retainers." },
  { question: "What do YouTube SEO services include?", answer: "Topic and keyword research, titles, thumbnails, descriptions, chapters, captions checks, playlists, end screens and reporting. Stronger plans add scripting, editing and lead tracking. Tags alone are the weakest part, because YouTube says tags play a minimal role." },
  { question: "How long do YouTube SEO services take to show results?", answer: "Judge over a publishing run, not one upload. Search relevance can improve at once, but engagement and channel quality build over months of videos viewers choose and keep watching. Any fixed ranking date is a red flag." },
  { question: "Are YouTube SEO services worth it?", answer: "Worth it when you publish regularly, a lead or sale is worth real money, and the provider reports inquiries beside views. It is not worth it for a channel that uploads twice a year or cannot keep viewers past the opening." },
  { question: "What are affordable YouTube SEO services?", answer: "A counted metadata plan near $529 a month, a one-off audit, or a freelancer per video. Affordable only works when scope counts videos, thumbnails and reporting, not when the deliverable is a tag list." },
  { question: "What are professional YouTube SEO services?", answer: "A team covering topic strategy, packaging, publishing operations, analytics and conversion tracking, with channel access through YouTube Studio permissions, never your password. Professional plans publish scope, term and reporting before you sign." },
  { question: "How do I choose YouTube SEO services?", answer: "Compare counted videos per month, who makes thumbnails, whether editing is included, minimum term, and how views become leads. Ask for a sample report and refuse guaranteed rankings, views or subscribers." },
  { question: "Can anyone guarantee a number one YouTube ranking?", answer: "No. YouTube says it does not accept payment for better placement in organic search results, and results vary by viewer. A guarantee of position, views or subscribers is a reason to walk away." },
  { question: "Do tags still matter for YouTube SEO?", answer: "Only a little. YouTube says title, thumbnail and description are more important for discovery, and tags play a minimal role, mainly for commonly misspelled words. A package built on tags is selling the weakest lever." },
  { question: "What are the best YouTube SEO tools?", answer: "Start free inside YouTube Studio Analytics and Search terms, then add a keyword and thumbnail tool such as vidIQ if you publish often. Tools suggest topics; they cannot fix a video viewers leave early." },
  { question: "Should a YouTube SEO agency get my password?", answer: "Never. Use YouTube Studio channel permissions so access can be removed. A password request, or bought views and subscribers, puts the whole channel at risk under fake engagement policy." },
  { question: "What should a YouTube SEO report show?", answer: "Search terms bringing views, click-through rate, average view duration, watch time, subscribers from search, and clicks, calls or sales from descriptions and pinned links. Views alone do not prove the retainer earns." },
  { question: "Is YouTube SEO different from website SEO?", answer: "Yes. YouTube search weighs relevance, engagement such as watch time for the query, and channel quality. Packaging and retention matter as much as keywords, so metadata cannot rescue a weak opening." },
  { question: "Can I do YouTube SEO myself?", answer: "Yes, with one clear search topic per video, an accurate title, an honest thumbnail, chapters, captions and a fast opening. Hire help when publishing volume or lead value makes specialist time pay." },
  { question: "What contract length should YouTube SEO have?", answer: "Month-to-month or a short 3-month start protects you while a publishing run proves out. Six-month commitments need counted scope. Always price the full minimum term before signing." },
];

export const Route = createFileRoute("/youtube-seo-services")({
  head: () => ({
    ...pageHead("YouTube SEO Services Cost and Plans 2027", "YouTube SEO services compared by published price, counted videos, thumbnails, term and lead reporting, with commitment math before you sign.", "/youtube-seo-services"),
    scripts: [
      jsonLdScript(breadcrumbSchema([{ name: "Home", path: "/" }, { name: "SEO Services", path: "/category/seo-services" }, { name: "YouTube SEO Services", path: "/youtube-seo-services" }])),
      jsonLdScript(faqSchema(faqs)),
      jsonLdScript({ "@context": "https://schema.org", "@type": "ItemList", name: "YouTube SEO services by published price", itemListElement: ["SEOSmooth Starter $529 a month, 10 videos, 3-month initial term", "Tasty Edits Starter $1,490 a month paid quarterly, editing separate", "HawkSEM YouTube SEO from $1,500 a month, month to month reported", "SellOnTube from $2,500 a month reported November 2026", "WebFX YouTube SEO management from $2,900 a month, 6-month commitment"].map((name, i) => ({ "@type": "ListItem", position: i + 1, name })) }),
    ],
  }),
  component: YoutubeSeo,
});

function InlineQuestions({ items }: { items: { question: string; answer: string }[] }) {
  return <div className="hub-inline-questions">{items.map((item) => <details className="glass hub-inline-question" key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div>;
}

function CostHelper() {
  const [monthlyText, setMonthlyText] = useState("1490"); const monthly = parseNumericField(monthlyText, 0, 100000);
  const [monthsText, setMonthsText] = useState("3"); const months = parseNumericField(monthsText, 1, 60, { integer: true });
  const [videosText, setVideosText] = useState("10"); const videos = parseNumericField(videosText, 1, 500, { integer: true });
  const [profitText, setProfitText] = useState("250"); const profit = parseNumericField(profitText, 1, 100000);
  const rows = useMemo(() => ({ commitment: monthly * months, perVideo: monthly / Math.max(1, videos), customers: Math.ceil(monthly / Math.max(1, profit)) }), [monthly, months, videos, profit]);
  const field = (label: string, value: string, set: (s: string) => void, min: number, max: number, integer = false) => (
    <label>{label}<input {...numericFieldProps(value, set, { integer })} /><NumericFieldNote text={value} min={min} max={max} integer={integer} /></label>
  );
  return (
    <div className="glass copy-widget">
      <h3 className="copy-widget-title">YouTube SEO Commitment Helper</h3>
      <p>Enter monthly price, minimum term, videos covered each month and profit per new customer. The helper counts commitment and cost per video. It does not predict views or sales.</p>
      {field("Monthly price ($)", monthlyText, setMonthlyText, 0, 100000)}
      {field("Minimum term (months)", monthsText, setMonthsText, 1, 60, true)}
      {field("Videos covered per month", videosText, setVideosText, 1, 500, true)}
      {field("Profit per new customer ($)", profitText, setProfitText, 1, 100000)}
      <div className="hub-table-wrap"><table className="hub-table"><caption className="hub-table-caption">Your commitment estimate</caption>
        <thead><tr><th>Line</th><th>Estimate</th></tr></thead>
        <tbody>
          <tr><td>Minimum commitment total</td><td>${rows.commitment.toLocaleString("en-US")}</td></tr>
          <tr><td>Cost per covered video</td><td>${rows.perVideo.toLocaleString("en-US", { maximumFractionDigits: 2 })}</td></tr>
          <tr><td>New customers needed each month</td><td>{rows.customers.toLocaleString("en-US")}</td></tr>
        </tbody></table></div>
      <p className="tool-note">Worked check: $1,490 a month for 3 months is $4,470, and at $250 profit per customer needs about 6 customers a month. A $529 plan covering 10 videos is $52.90 per video. A $2,900 plan locked for 6 months is $17,400.</p>
    </div>
  );
}

function YoutubeSeo() {
  return (
    <main className="page-vivid">
      <SampleHero
        breadcrumb={<nav className="hub-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><ArrowRight size={12} aria-hidden="true" /><span aria-current="page">YouTube SEO Services</span></nav>}
        eyebrow="Service Guide · 2027" title="YouTube SEO Services"
        subcopy="Published prices, counted videos and contract terms compared, so you buy discovery and leads, not a tag list."
        primary={{ label: "Compare Plans", href: "#company" }} secondary={{ label: "Check Commitment", href: "#budget" }}
        trust={["Independent guide", "SaaSly USA does not sell YouTube SEO", "No affiliate links on this page"]}
        caption="Topics, packaging, retention, leads." chip={{ label: "Prices checked", detail: "Named sources, Dec 2026" }}
      />
      <PageTools title="YouTube SEO Services" summary="YouTube SEO services compared by published price, counted videos, thumbnails, term and lead reporting, with commitment math before you sign." pdfHref="/pdf/youtube-seo-services-guide.pdf" pdfLabel="Free PDF: YouTube SEO Services Guide" />

      <section className="container section" aria-label="The short answer">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE SHORT ANSWER</span>
          <h2>What Are <span>YouTube SEO Services?</span></h2>
          <p className="hub-direct-answer">YouTube SEO services help videos get found in YouTube search, suggested videos and Google: topic research, titles, thumbnails, descriptions, chapters and reporting. Published retainers run from $529 metadata plans to $2,900 agency management and up, depending on videos covered and production. Channel management starts near $1,490 a month, so videos covered each month decide value.</p>
        </div></div>
        <ImageBand src="/pages/youtube-seo-services.webp" alt="Video play button over search charts and thumbnail frames" title="Metadata gets you considered. Watch time keeps you there" text="YouTube search weighs relevance, engagement and channel quality. Buy the whole chain, not tags alone." chips={["Metadata plans from $529/mo", "Channel management from $1,490/mo", "Agency plans from $2,900/mo"]} />
        <nav className="hub-toc" aria-label="On this page"><a href="#company">Compare Plans</a><a href="#cost">Cost</a><a href="#included">What Is Included</a><a href="#risk">Risk and Ownership</a><a href="#choose">How to Choose</a><a href="#budget">Commitment Helper</a><a href="#related">Related Guides</a><a href="#faq">FAQ</a></nav>
        <div className="hub-problem-strip glass">
          <div><Eye size={22} /><strong>Views, no leads</strong><span>Reports stop at watch time.</span></div>
          <div><ClipboardList size={22} /><strong>Tag packages</strong><span>The weakest lever sold as core.</span></div>
          <div><CalendarClock size={22} /><strong>Long lock-in</strong><span>Months paid before proof.</span></div>
          <div><KeyRound size={22} /><strong>Password requests</strong><span>Channel access done wrong.</span></div>
        </div>
      </section>

      <section className="container section hv-light hv-light-cream" id="company">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">COMPARE BEFORE YOU SIGN</span>
          <h2>Best <span>YouTube SEO Services</span> Compared</h2>
          <p>YouTube seo packages split four ways: freelancer optimization per video, counted metadata retainers, channel management, and full agency or production teams. A youtube seo company is only comparable when videos per month, thumbnails, editing and term are counted. SaaSly USA has not bought these services and earns nothing from naming them.</p>
        </div></div>
        <VividCarousel title="YouTube SEO plans on this page" caption="Prices and terms checked December 2026 from named provider and guide sources. Confirm scope, term and editing before you sign." items={[
          { name: "SEOSmooth Starter", tag: "$529 a month", text: "10 videos, 20 keywords tracked, 3-month initial term then monthly." },
          { name: "SEOSmooth Professional", tag: "$949 a month", text: "25 videos, 50 keywords tracked, same 3-month initial term." },
          { name: "Tasty Edits Starter", tag: "$1,490/mo quarterly", text: "Channel manager, uploads, SEO and community. Editing charged apart." },
          { name: "Tasty Edits Pro", tag: "$2,370/mo quarterly", text: "Strategy layer added. Yearly billing lowers both tiers." },
          { name: "HawkSEM", tag: "From $1,500 a month", text: "Month-to-month terms reported, no setup fee reported." },
          { name: "SellOnTube", tag: "From $2,500 a month", text: "Business channels built on buyer intent, reported Nov 2026." },
          { name: "WebFX", tag: "From $2,900 a month", text: "Agency management with website SEO work, 6-month commitment." },
          { name: "Vireo Video", tag: "From $4,000 a month", text: "Strategy, production, optimization and ads for brands." },
        ]} />
        <div className="hub-table-wrap"><table className="hub-table"><caption className="hub-table-caption">Plans by published price, scope and term</caption>
          <thead><tr><th>Provider</th><th>Published price</th><th>Counted scope</th><th>Term</th><th>Source and date</th></tr></thead>
          <tbody>
            <tr><td>SEOSmooth</td><td>$529 / $649 / $949/mo</td><td>10 / 15 / 25 videos, keywords tracked</td><td>3 months, then monthly</td><td>Agency page read Nov 19, 2026</td></tr>
            <tr><td>Tasty Edits</td><td>$1,490 or $2,370/mo quarterly</td><td>Channel management, editing separate</td><td>Quarterly or yearly billing</td><td>Own pricing page, Dec 2026</td></tr>
            <tr><td>HawkSEM</td><td>From $1,500/mo</td><td>YouTube SEO scope by quote</td><td>Month to month reported</td><td>Breaking B2B comparison, Nov 2026</td></tr>
            <tr><td>SellOnTube</td><td>From $2,500/mo</td><td>Buyer-intent channel work</td><td>Confirm before signing</td><td>Breaking B2B comparison, Nov 2026</td></tr>
            <tr><td>WebFX</td><td>From $2,900/mo</td><td>Management plus website SEO tiers</td><td>6-month commitment</td><td>WebFX page, Dec 2026</td></tr>
            <tr><td>Vireo Video</td><td>From $4,000/mo; upper price by quote</td><td>Strategy, production, ads</td><td>Starter projects from $2,500</td><td>Agency comparisons, Dec 2026</td></tr>
          </tbody></table></div>
        <InlineQuestions items={[
          { question: "How much do YouTube SEO services cost?", answer: "From $529 metadata retainers to $2,900 agency management, with channel management near $1,490 a month." },
          { question: "What contract length should YouTube SEO have?", answer: "Month-to-month or a 3-month start. Price any 6-month lock in full before signing." },
          { question: "Can anyone guarantee a number one YouTube ranking?", answer: "No. YouTube does not sell organic placement, and results vary by viewer." },
        ]} />
      </section>

      <section className="container section" id="cost">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">SOURCED COSTS</span>
          <h2>How Much Do <span>YouTube SEO Services</span> Cost?</h2>
          <p>Price follows videos covered and who does production. Metadata-only retainers are the cheap end, channel management adds operations and strategy, and full-funnel agencies add scripting, filming, editing and ads. Published sources differ where guides round or lag price lists, so the disagreement is shown.</p>
        </div></div>
        <BarChart title="Published YouTube SEO prices checked December 2026" note="Dollars per month, named sources" rows={[
          { label: "SEOSmooth Starter, 10 videos", value: 529, display: "$529" },
          { label: "SEOSmooth Professional, 25 videos", value: 949, display: "$949" },
          { label: "Tasty Edits Starter, yearly billing", value: 1266, display: "$1,266" },
          { label: "Tasty Edits Starter, quarterly", value: 1490, display: "$1,490" },
          { label: "HawkSEM entry", value: 1500, display: "$1,500" },
          { label: "SellOnTube entry", value: 2500, display: "$2,500" },
          { label: "WebFX management entry", value: 2900, display: "$2,900" },
        ]} caption="Published prices, not quotes. Editing, ads and production sit on top where stated." />
        <div className="hub-table-wrap"><table className="hub-table"><caption className="hub-table-caption">What published sources say, with disagreement shown</caption>
          <thead><tr><th>Source</th><th>Figure</th><th>What it means</th></tr></thead>
          <tbody>
            <tr><td>SEOSmooth page read Nov 19, 2026</td><td>$529-$949/mo by video count</td><td>Metadata retainer, 3-month initial term</td></tr>
            <tr><td>Tasty Edits pricing, Dec 2026</td><td>$1,490 quarterly, $1,266 yearly billing</td><td>Management only; editing from $278 a video in packages</td></tr>
            <tr><td>NAUMOV guide, Dec 27, 2026</td><td>Tasty support from about $1,300/mo</td><td>Guide rounding lags the own price list; use $1,266-$1,490</td></tr>
            <tr><td>Breaking B2B, Nov 2026</td><td>HawkSEM $1,500, SellOnTube $2,500, Vireo $4,000</td><td>Agency entry prices from own websites</td></tr>
            <tr><td>WebFX page, Dec 2026</td><td>From $2,900/mo, 6-month commitment</td><td>$17,400 minimum before exit</td></tr>
            <tr><td>SellOnTube guide via NAUMOV</td><td>Freelancer $500-$1,500, agency $2,000-$5,000+/mo</td><td>Planning ranges, not quotes</td></tr>
          </tbody></table></div>
        <p className="copy-body">Affordable youtube seo services means a counted scope you can test: a one-off audit, a freelancer per video, or a $529 metadata plan on a 3-month start risking $1,587. Professional youtube seo services cost more because a team owns topics, packaging, publishing and lead tracking. Compare cost per covered video and the full minimum term, never the monthly sticker alone.</p>
        <InlineQuestions items={[
          { question: "Are YouTube SEO services worth it?", answer: "When publishing is regular and lead value covers the fee, judged on inquiries beside views." },
          { question: "What are affordable YouTube SEO services?", answer: "Counted metadata plans, audits or per-video freelancers, with thumbnails and reporting included." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="included">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE PLAYBOOK</span>
          <h2>What Does <span>YouTube SEO Services</span> Include?</h2>
          <p>YouTube search weighs relevance, engagement and quality. A solid service works all three: searchable topics, packaging viewers click, and openings that keep them watching, then reports search terms and inquiries monthly.</p>
        </div></div>
        <GradientCards cols={4} items={[
          [Search, "Topics With Demand", "Search terms buyers type, one clear topic per video."],
          [Eye, "Packaging That Earns Clicks", "Accurate titles and honest thumbnails, tested where possible."],
          [Play, "Retention First", "Fast opening, chapters, captions and a promise kept."],
          [ClipboardList, "Reporting That Counts", "Search terms, watch time, clicks and inquiries monthly."],
        ]} />
        <SplitPanel goodTitle="A service that builds your channel" good={["Counted videos, thumbnails and reports", "Topic choices tied to buyer searches", "Studio permissions, never your password", "Short start, then month to month", "Leads reported beside views"]} badTitle="A service that rents you numbers" bad={["Guaranteed rankings, views or subscribers", "Tag lists and SEO scores as deliverables", "Bought engagement of any kind", "Long lock-in, vague scope", "Password or full account handover"]} />
      </section>

      <section className="container section" id="risk">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">RISK AND OWNERSHIP</span>
          <h2>Access, Fake Engagement and <span>Attribution Checks</span></h2>
          <p>YouTube does not accept payment for better organic placement, forbids misleading titles and thumbnails, and bans artificially increasing views, likes or comments. Your provider choices can put the channel itself at risk, so access and tactics belong in the contract.</p>
        </div></div>
        <div className="hub-two-cards copy-gap">
          <article className="glass hub-check-card"><h3>Own the Channel, Lend Access</h3><p>Keep the Google account and channel in your name. Grant YouTube Studio permissions that can be removed, and keep scripts, thumbnails and analytics exports in your drive.</p></article>
          <article className="glass hub-check-card"><h3>Separate Views From Revenue</h3><p>Ask how search views become calls, demos or sales: description links, pinned comments, tracked pages and inquiry counts. A view report without attribution cannot prove value.</p></article>
        </div>
        <FlowSteps title="A safe YouTube SEO start" note="Short term first, scale second" steps={[[Search, "Audit and baseline", "Search terms and retention"], [ClipboardList, "Counted scope", "Videos and thumbnails"], [CalendarClock, "Short start", "Monthly or 3-month term"], [BadgeCheck, "Monthly review", "Inquiries, not views only"], [Scale, "Scale or exit", "Access already yours"]]} caption="Discovery takes a publishing run. Your exit should not." />
        <InlineQuestions items={[
          { question: "Should a YouTube SEO agency get my password?", answer: "Never. Use removable YouTube Studio permissions instead." },
          { question: "Do tags still matter for YouTube SEO?", answer: "Minimal role, says YouTube. Title, thumbnail and description matter more." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-cream" id="choose">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">CHOOSE WELL</span>
          <h2>How to Choose <span>YouTube SEO Services</span></h2>
          <p>Ask every provider the same questions and compare written answers. Best youtube seo services lists are marketing. Counted videos, thumbnails, term and attribution decide. Best youtube seo tools help in-house teams, but tools do not replace topic and retention judgment.</p>
        </div></div>
        <ChecklistPanel title="Questions to ask before you sign" items={["How many videos a month, and who writes titles and thumbnails?", "Is editing, scripting or filming included or charged apart?", "What is the minimum term and full commitment total?", "Which search terms, retention and inquiry numbers appear in reports?", "How is channel access granted, and can I remove it at once?", "Which tactics do you refuse: bought views, misleading packaging?", "Who does the work, and is any of it subcontracted?", "What files and data stay mine if I cancel?"]} />
        <GradientCards cols={3} items={[[Wallet, "Lean Route", "Audit, freelancer or metadata plan when packaging is the gap."], [Compass, "Channel Management", "Operations, uploads and strategy while you film."], [ShieldCheck, "Full Agency Route", "Production and ads when commitment math works."]]} />
      </section>

      <section className="container section" id="budget">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">FREE WORKING HELPER</span>
          <h2>YouTube SEO <span>Commitment Helper</span></h2>
          <p>Match monthly price, minimum term and videos covered to customer profit before you sign.</p>
        </div></div>
        <CostHelper />
      </section>

      <section className="container section" id="related" aria-label="Related guides">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">KEEP READING</span>
          <h2>Related <span>SEO Buying Guides</span></h2>
          <p>Compare monthly, freelance and AI video creation routes next.</p>
        </div></div>
        <div className="tool-related-grid">
          <Link to="/monthly-seo-services" className="glass hub-related-card"><CalendarClock size={24} /><h3>Monthly SEO Services</h3><p>Retainer scope, contract length and cancellation terms.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
          <Link to="/freelance-seo-services" className="glass hub-related-card"><Compass size={24} /><h3>Freelance SEO Services</h3><p>One specialist, marketplace fees and vetting checks.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
          <Link to="/services-seo" className="glass hub-related-card"><ClipboardList size={24} /><h3>Services SEO</h3><p>Types of SEO services, counted scope and vetting.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
          <Link to="/ai-video-creation-tools" className="glass hub-related-card"><FileText size={24} /><h3>AI Video Creation Tools 2027</h3><p>Veo, Runway, Synthesia, HeyGen and editors compared by job, free tier and credits.</p><span className="text-link">Compare video tools <ArrowRight size={15} /></span></Link>
        </div>
      </section>

      <section className="container section hv-light hv-light-sky" id="faq" aria-label="Frequently asked questions">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">QUESTIONS, ANSWERED</span>
          <h2>YouTube SEO Services <span>FAQ</span></h2>
        </div></div>
        <div className="faq-list">{faqs.map((f) => <details className="glass faq-item" key={f.question}><summary>{f.question}</summary><p>{f.answer}</p></details>)}</div>
      </section>

      <section className="container">
        <div className="final-cta">
          <span className="eyebrow">COUNTED VIDEOS, CLEAR TERM</span>
          <h2>YouTube SEO Services<br /><span>Prices, Scope and Terms Compared</span></h2>
          <p>Start short, own your channel, then count customers.</p>
          <a href="#budget" className="button primary">Check Commitment <ArrowRight size={18} /></a>
          <div className="cta-orbit" aria-hidden="true" />
        </div>
        <DisclosureNote />
      </section>
      <MascotChat pageTitle="YouTube SEO Services" summary="YouTube SEO services compared by published price, counted videos, thumbnails, term and lead reporting, with commitment math before you sign." faqs={faqs} />
    </main>
  );
}
