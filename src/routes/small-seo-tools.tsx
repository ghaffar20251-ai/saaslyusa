import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowRight, BadgeCheck, ClipboardList, FileText, Gauge, Link2, Scale, Search, ShieldCheck, TriangleAlert, Wallet, Wrench } from "lucide-react";
import { SampleHero } from "@/components/saasly/hero";
import { ImageBand } from "@/components/saasly/home-visuals";
import { BarChart, ChecklistPanel, FlowSteps, GradientCards, SplitPanel, VividCarousel } from "@/components/saasly/page-visuals";
import { MascotChat, PageTools } from "@/components/saasly/value-stack";
import { DisclosureNote } from "@/components/saasly/site";
import { breadcrumbSchema, faqSchema, jsonLdScript, pageHead } from "@/lib/catalog";

// Primary keyword: small seo tools. Branded intent for SmallSEOTools.com.
// SaaSly USA is independent, not affiliated, no affiliate links on this page.
// Prices read on the vendor pricing page 30 Dec 2026, never a quote.
const faqs = [
  { question: "What are small SEO tools?", answer: "Small SEO tools usually means SmallSEOTools.com, a browser shelf of single purpose utilities for plagiarism checks, paraphrasing, grammar, keyword density, backlink and domain checks, image compression and basic site audits. Most open free with fair usage caps and ads. Paid plans raise word and URL allowances." },
  { question: "Are small SEO tools free?", answer: "Most tools work without paying inside fair usage limits. Free limits read in November and December 2026 include plagiarism up to 1,000 words a scan, paraphrasing up to 2,000 words and grammar up to 5,000 words a check. All in One paid plans were listed at $11.99 a week, $9.99 a month and $119.88 a year on 30 December 2026." },
  { question: "Is SmallSEOTools legit?", answer: "It is a long running utility site, founded in 2010 according to its About page as reported in December 2026 guides. Legit does not mean precise. Use it for quick first pass checks, verify matched sources yourself, and keep confidential text out of free text boxes." },
  { question: "What is the best small SEO tool on the site?", answer: "The plagiarism checker is the best known job, followed by grammar, meta tag analysis, keyword density, redirect and robots checks. These give a yes or no answer or a list to fix. Authority, spam and AI scores are estimates, so they rank last for trust." },
  { question: "Is the small SEO tools plagiarism checker accurate?", answer: "It flags copied passages from indexed public web pages and shows matching sources, which suits outsourced articles and blog drafts. It also flags quotes and common phrases, and it can miss reworded, paywalled and academic sources. Read every match before you decide." },
  { question: "How much does SmallSEOTools cost per 1,000 words?", answer: "At listed December 2026 allowances, weekly $11.99 for 25,000 plagiarism words is about $0.48 per 1,000 words. Monthly $9.99 for 48,000 words is about $0.21 per 1,000. Yearly $119.88 for 576,000 words is also about $0.21 per 1,000. Allowances expire and do not carry forward." },
  { question: "Why does a week cost more than a month?", answer: "The vendor pricing page read on 30 December 2026 lists All in One weekly at $11.99 and monthly at $9.99, with 25 percent extra noted on auto renewal. Unless a weekly allowance is genuinely larger for your job, monthly billing is cheaper even for one deadline week." },
  { question: "Does SmallSEOTools need sign up?", answer: "Free tools generally open without an account, which is the main appeal. Paid allowances need an account so words and URLs can be tracked. Expect ads, captchas and prompts to turn off an ad blocker on free pages." },
  { question: "Is SmallSEOTools safe for client work?", answer: "For text you plan to publish anyway, risk is low. Anything pasted is sent to its servers, and you cannot verify deletion yourself. Keep client drafts, legal text, logins, API keys and unpublished product details out of every free checker." },
  { question: "Can small SEO tools replace Ahrefs or Semrush?", answer: "No. There are no saved projects, no ongoing rank tracking and far smaller link and keyword indexes. Use small utilities for one off checks. For competitor backlinks, keyword research at scale and scheduled audits, a suite or its free tier fits better." },
  { question: "What are the best free alternatives to small SEO tools?", answer: "Start official and free: Google Search Console for queries, clicks and indexing, PageSpeed Insights for speed, Bing Webmaster Tools for Bing, and Rich Results Test for schema. Add Ahrefs free tools for verified sites, Mangools free lookups and Screaming Frog free up to 500 URLs." },
  { question: "Does Google use Domain Authority from small SEO tools?", answer: "No. Domain Authority and Page Authority are Moz scores for comparing link strength between sites. Moz itself states Domain Authority is not a Google ranking factor. Compare similar sites if you must, and judge your own pages in Search Console." },
  { question: "Should I use the article rewriter for SEO?", answer: "Only to rephrase your own sentence when stuck, then edit by hand. Spinning other peoples articles into new pages adds little value and risks Google scaled content abuse policy. Original insight matters more than how many words changed." },
  { question: "Which small SEO tools should I skip?", answer: "Skip retired or misleading jobs: Alexa rank checks after Alexa retired in May 2022, backlink makers, article spinning for publication, and any AI detector score used as proof. Use caution with authority, spam and keyword volume estimates." },
  { question: "Should I pay for small SEO tools in 2027?", answer: "Pay only when free caps block real weekly work and the cost per 1,000 words beats alternatives. Check the allowance, expiry and auto renewal terms on the pricing page first, because bundle and single tool sections list different figures." },
];

export const Route = createFileRoute("/small-seo-tools")({
  head: () => ({
    ...pageHead(
      "Small SEO Tools: Free Limits and Prices 2027",
      "Small SEO tools explained: SmallSEOTools free limits, published prices, best tools to use, tools to skip and the free official stack compared.",
      "/small-seo-tools",
    ),
    scripts: [
      jsonLdScript(breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "SEO Tools", path: "/seo-ppc-tools" },
        { name: "Small SEO Tools", path: "/small-seo-tools" },
      ])),
      jsonLdScript(faqSchema(faqs)),
      jsonLdScript({
        "@context": "https://schema.org", "@type": "ItemList",
        name: "Small SEO Tools published plan prices",
        itemListElement: [
          "Free tools with fair usage caps, plagiarism up to 1,000 words per scan",
          "All in One weekly $11.99",
          "All in One monthly $9.99",
          "All in One yearly $119.88",
          "Enterprise and LMS custom pricing",
        ].map((name, i) => ({ "@type": "ListItem", position: i + 1, name })),
      }),
    ],
  }),
  component: SmallSeoTools,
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

function WordHelper() {
  const [docs, setDocs] = useState(20);
  const [words, setWords] = useState(2000);
  const result = useMemo(() => {
    const total = docs * words;
    const freeScans = docs * Math.max(1, Math.ceil(words / 1000));
    const monthlyAllowance = 48000;
    return { total, freeScans, perDoc: docs > 0 ? 9.99 / docs : 0, fits: total <= monthlyAllowance };
  }, [docs, words]);
  return (
    <div className="glass copy-widget">
      <h3 className="copy-widget-title">Small SEO Tools Word Budget Helper</h3>
      <p>Enter documents checked each month and average words in each. The helper shows total words, free 1,000 word scans needed if you split, and cost per document on the listed $9.99 monthly bundle.</p>
      <label>Documents per month
        <input type="number" min={1} max={10000} value={docs}
          onChange={(e) => setDocs(Math.min(10000, Math.max(1, Number(e.target.value) || 1)))} />
      </label>
      <label>Average words per document
        <input type="number" min={1} max={1000000} value={words}
          onChange={(e) => setWords(Math.min(1000000, Math.max(1, Number(e.target.value) || 1)))} />
      </label>
      <div className="hub-table-wrap">
        <table className="hub-table">
          <caption className="hub-table-caption">Your word budget at these inputs</caption>
          <thead><tr><th>Total words a month</th><th>Free scans if split</th><th>Monthly bundle fit</th><th>Cost per document</th></tr></thead>
          <tbody>
            <tr><td>{result.total.toLocaleString("en-US")}</td><td>{result.freeScans.toLocaleString("en-US")}</td><td>{result.fits ? "Inside 48,000 words" : "Over 48,000 words"}</td><td>${result.perDoc.toFixed(2)}</td></tr>
          </tbody>
        </table>
      </div>
      <p className="tool-note">Worked check: 20 documents at 2,000 words is 40,000 words. Split free that is 2 scans per document, 40 in total. The listed monthly allowance of 48,000 words covers it, and $9.99 divided by 20 documents is $0.50 per document.</p>
    </div>
  );
}

function SmallSeoTools() {
  return (
    <main className="page-vivid">
      <SampleHero
        breadcrumb={<nav className="hub-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><ArrowRight size={12} aria-hidden="true" /><Link to="/seo-ppc-tools">SEO Tools</Link><ArrowRight size={12} aria-hidden="true" /><span aria-current="page">Small SEO Tools</span></nav>}
        eyebrow="Tool Guide · 2027"
        title="Small SEO Tools"
        subcopy="Which SmallSEOTools utilities to use, which to skip, free limits, published prices and the free official stack that beats estimates."
        primary={{ label: "Best Tools by Job", href: "#best" }}
        secondary={{ label: "Word Budget Helper", href: "#budget" }}
        trust={["Independent guide", "Not affiliated with SmallSEOTools", "No affiliate links on this page"]}
        caption="A shelf of one job checkers, useful when the question is contained."
        chip={{ label: "Prices read", detail: "Vendor pricing, 30 Dec 2026" }}
      />
      <PageTools title="Small SEO Tools" summary="SmallSEOTools free limits, published prices, best tools to use, tools to skip and the free official stack compared." pdfHref="/pdf/small-seo-tools-guide.pdf" pdfLabel="Free PDF: Small SEO Tools Guide" />

      <section className="container section" aria-label="The short answer">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE SHORT ANSWER</span>
          <h2>What Are <span>Small SEO Tools?</span></h2>
          <p className="hub-direct-answer">
            Small SEO tools usually means SmallSEOTools.com, a browser
            shelf of single purpose utilities for plagiarism checks,
            paraphrasing, grammar, keyword density, backlink and domain
            checks, image compression and basic site audits. Most open
            free with fair usage caps and ads, and paid plans raise word
            and URL allowances. Use it for quick first pass checks, not
            rank tracking or competitor research at scale.
          </p>
        </div></div>
        <ImageBand
          src="/pages/small-seo-tools.webp"
          alt="Glowing glass browser cards on a twilight shelf showing plagiarism, paraphrase, grammar, keyword search, backlink, image and speed gauge icons"
          title="One job per card"
          text="Contained questions with verifiable answers are the strong case. Estimates need a second source."
          chips={["Free first pass", "1,000 word free scans", "Scores are estimates"]}
        />
        <nav className="hub-toc" aria-label="On this page">
          <a href="#best">Tools by Job</a><a href="#use-skip">Use or Skip</a>
          <a href="#cost">Prices</a><a href="#accuracy">Accuracy</a>
          <a href="#official">Free Official Stack</a><a href="#workflow">15 Minute Check</a>
          <a href="#budget">Word Helper</a><a href="#related">Related Guides</a>
          <a href="#faq">FAQ</a>
        </nav>
        <div className="hub-problem-strip glass">
          <div><Wallet size={22} /><strong>Week costs more</strong><span>$11.99 a week versus $9.99 a month listed.</span></div>
          <div><TriangleAlert size={22} /><strong>Skip spinning</strong><span>Rewritten copies risk spam policy.</span></div>
          <div><ShieldCheck size={22} /><strong>Secrets stay out</strong><span>Never paste client or legal text free.</span></div>
          <div><Scale size={22} /><strong>DA is not Google</strong><span>Authority is a third party proxy.</span></div>
        </div>
      </section>

      <section className="container section hv-light hv-light-cream" id="best">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">BEST BY JOB</span>
          <h2>Best <span>Small SEO Tools</span> by Job</h2>
          <p>
            Best depends on the job. Checkers that count your own text or
            inspect one URL earn their place. Anything estimating volume,
            backlinks or authority is a rough signal from a limited index.
          </p>
        </div></div>
        <VividCarousel
          title="Small SEO tools by job"
          caption="Tool categories as listed by the vendor and December 2026 guides. SaaSly USA is not affiliated and takes no fee."
          items={[
            { name: "Plagiarism checker", tag: "Free to 1,000 words a scan", text: "Matched passages with source links and downloadable reports. A first pass for public web copying, not academic proof." },
            { name: "Grammar and paraphraser", tag: "Free caps apply", text: "Grammar up to 5,000 words and paraphrasing up to 2,000 words in November 2026 reads. Edit every rewrite for meaning and facts." },
            { name: "AI detector and humanizer", tag: "Probability, not proof", text: "Scores flag patterns with false positives on human writing. Never judge a student or writer from one percentage." },
            { name: "Meta, density and redirect checks", tag: "Contained and verifiable", text: "Title and description analysis, keyword density maths, redirect chains and robots generation for one URL at a time." },
            { name: "Backlink and DA checkers", tag: "Spot checks only", text: "Confirm a known link exists. Totals miss much of the web, and authority scores are not Google metrics." },
            { name: "Image, PDF and score tools", tag: "Quick utility wins", text: "Compression, conversion and a website score glance. Inspect the output yourself before publishing anything." },
          ]}
        />
        <InlineQuestions items={[
          { question: "What are small SEO tools?", answer: "Usually SmallSEOTools.com, a browser shelf of one job utilities, free with caps and ads, paid for higher allowances." },
          { question: "What is the best small SEO tool on the site?", answer: "Plagiarism first, then grammar, meta, density, redirect and robots checks. Scores rank last for trust." },
          { question: "Does SmallSEOTools need sign up?", answer: "Free tools generally open without an account. Paid allowances need one. Expect ads and captchas free." },
        ]} />
      </section>

      <section className="container section" id="use-skip">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">USE OR SKIP</span>
          <h2>Small SEO Tools to <span>Use, Caution or Skip</span></h2>
          <p>
            December 2026 guides agree on the split. Binary checkers help.
            Score tools mislead when treated as Google signals, and a few
            leftovers should not be used at all.
          </p>
        </div></div>
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">Use, caution and skip list with reasons</caption>
            <thead><tr><th>Tool</th><th>Verdict</th><th>Why</th><th>Better source</th><th>Source and date</th></tr></thead>
            <tbody>
              <tr><td>Plagiarism, grammar, meta, density</td><td>Use</td><td>Yes or no answer or fix list</td><td>Read matched sources yourself</td><td>DigitalVidya guide, Dec 2026</td></tr>
              <tr><td>Redirect and robots checks</td><td>Use</td><td>One URL, verifiable result</td><td>Search Console for whole site</td><td>DigitalVidya guide, Dec 2026</td></tr>
              <tr><td>DA, PA and spam score</td><td>Caution</td><td>Moz proxy, not a Google factor</td><td>Search Console performance</td><td>Moz via Dec 2026 guides</td></tr>
              <tr><td>AI detector and humanizer</td><td>Caution</td><td>Probability with false positives</td><td>Human edit and source check</td><td>Reviews checked Dec 2026</td></tr>
              <tr><td>Article rewriter for publishing</td><td>Skip</td><td>Spun copies add little value</td><td>Original writing</td><td>Google spam policy, Dec 2026</td></tr>
              <tr><td>Alexa rank and backlink maker</td><td>Skip</td><td>Alexa retired May 2022, makers are spam</td><td>Analytics and real outreach</td><td>DigitalVidya guide, Dec 2026</td></tr>
            </tbody>
          </table>
        </div>
        <SplitPanel
          goodTitle="Good uses"
          good={["Plagiarism first pass on outsourced drafts", "Grammar and density checks before editing", "Meta, redirect and robots spot checks", "Image compression and format conversion", "Confirming a known backlink exists"]}
          badTitle="Bad uses"
          bad={["Clearing a thesis or client deliverable", "Keyword volume for content planning", "Backlink totals for competitor decisions", "DA or spam score as a ranking verdict", "AI detector score as proof of cheating"]}
        />
      </section>

      <section className="container section hv-light hv-light-sky" id="cost">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">SOURCED PRICES</span>
          <h2>Small SEO Tools <span>Prices</span> Compared</h2>
          <p>
            Paid plans sell allowances, not SEO data. The vendor pricing
            page read on 30 December 2026 disagrees with itself in places,
            so both figures are shown. Confirm before you buy.
          </p>
        </div></div>
        <BarChart
          title="Cost per 1,000 plagiarism words at listed allowances"
          note="Computed from vendor allowances read 30 Dec 2026. Weekly 25,000 words, monthly 48,000, yearly 576,000."
          rows={[
            { label: "Weekly $11.99 for 25,000 words", value: 0.48, display: "$0.48" },
            { label: "Monthly $9.99 for 48,000 words", value: 0.21, display: "$0.21" },
            { label: "Yearly $119.88 for 576,000 words", value: 0.21, display: "$0.21" },
          ]}
          caption="Weekly costs about 2.3 times monthly per 1,000 words. Yearly matches monthly per word at headline prices, before any sale or renewal terms."
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">Published prices with disagreement shown</caption>
            <thead><tr><th>Plan</th><th>Published figure</th><th>What it buys</th><th>Watch out</th><th>Source and date</th></tr></thead>
            <tbody>
              <tr><td>Free</td><td>$0, fair usage</td><td>Most tools, plagiarism to 1,000 words a scan</td><td>Ads, captchas, caps</td><td>Vendor and Nov 2026 reads</td></tr>
              <tr><td>All in One monthly</td><td>$9.99 a month</td><td>Bundle word and URL allowances</td><td>Allowances expire, no carry forward</td><td>Vendor pricing, 30 Dec 2026</td></tr>
              <tr><td>All in One weekly</td><td>$11.99 a week</td><td>Short burst of allowances</td><td>More than monthly for a quarter of the time</td><td>Vendor pricing, 30 Dec 2026</td></tr>
              <tr><td>All in One yearly</td><td>$119.88 a year</td><td>Year of bundle allowances</td><td>Equals 12 monthly payments at headline</td><td>Vendor pricing, 30 Dec 2026</td></tr>
              <tr><td>Plagiarism single tool</td><td>$14.80 a month section</td><td>Plagiarism words only</td><td>Disagrees with $9.99 bundle headline</td><td>Vendor pricing, 30 Dec 2026</td></tr>
              <tr><td>Enterprise and LMS</td><td>Custom</td><td>API, LMS integrations, permissions</td><td>Sales only, no published price</td><td>Vendor pricing, 30 Dec 2026</td></tr>
            </tbody>
          </table>
        </div>
        <p className="copy-body">
          The pricing page also notes 25 percent extra on auto renewal
          and no free trial. Screenshot the allowance you bought, turn
          auto renewal off for a single month, and check single tool
          sections such as DA checker $5.99 and spam score $6.99 a month
          before assuming the bundle covers your job.
        </p>
        <InlineQuestions items={[
          { question: "Are small SEO tools free?", answer: "Most open free with caps: plagiarism 1,000 words, paraphrase 2,000, grammar 5,000 in recent reads. Paid raises allowances." },
          { question: "How much does SmallSEOTools cost per 1,000 words?", answer: "About $0.48 weekly, $0.21 monthly and $0.21 yearly at listed December 2026 plagiarism allowances." },
        ]} />
      </section>

      <section className="container section" id="accuracy">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">ACCURACY AND SAFETY</span>
          <h2>Small SEO Tools <span>Accuracy and Safety</span></h2>
          <p>
            A checker only matches sources in its index. Public web pages
            yes, paywalled journals, books and other students work no.
            Community threads asking whether the site is legit land in
            the same place: quick checks yes, decisions no.
          </p>
        </div></div>
        <GradientCards cols={4} items={[
          [FileText, "Exact copying", "Word for word matches from indexed pages are the strong case, with source links to verify yourself."],
          [Search, "Reworded copying", "Changed wording and structure are often missed, whatever the marketing claim says."],
          [TriangleAlert, "False positives", "Quotes, product names and common phrases flag. Read every matched source before accusing anyone."],
          [ShieldCheck, "Pasted text risk", "Text goes to vendor servers. Publishable drafts yes, client, legal and secret text never."],
        ]} />
        <div className="hub-two-cards copy-gap">
          <article className="glass hub-check-card">
            <h3>Worked Example: Blogger</h3>
            <p>Example only. Twenty posts a month at 2,000 words is 40,000 words, inside the listed 48,000 monthly plagiarism allowance at $0.50 per post, with grammar and image tools alongside.</p>
          </article>
          <article className="glass hub-check-card">
            <h3>Worked Example: Student</h3>
            <p>Example only. A 3,000 word essay needs 3 free scans split at 1,000 words, and a clean result still misses paywalled and student sources. Use it to catch forgotten citations, not as clearance.</p>
          </article>
        </div>
      </section>

      <section className="container section hv-light hv-light-cream" id="official">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">FREE OFFICIAL STACK</span>
          <h2>Free <span>Small SEO Tools</span> Alternatives</h2>
          <p>
            For your own site, official search engine data beats every
            estimate shelf. Paid entry prices below were checked in
            December 2026 guides against vendor pages. Confirm current
            pricing with each vendor.
          </p>
        </div></div>
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">Free alternatives by job, with paid entry prices</caption>
            <thead><tr><th>Tool</th><th>Free option</th><th>Paid entry</th><th>Best job</th><th>Source and date</th></tr></thead>
            <tbody>
              <tr><td>Google Search Console</td><td>Fully free, verified site</td><td>No paid tier</td><td>Queries, clicks, indexing</td><td>Google guides, Dec 2026</td></tr>
              <tr><td>PageSpeed Insights</td><td>Free, one URL a test</td><td>No paid tier</td><td>Field and lab speed data</td><td>Google guides, Dec 2026</td></tr>
              <tr><td>Bing Webmaster Tools</td><td>Fully free</td><td>No paid tier</td><td>Bing indexing and queries</td><td>Guides checked Dec 2026</td></tr>
              <tr><td>Ahrefs free tools</td><td>Verified sites</td><td>Starter $29 a month</td><td>Backlinks and audit, own site</td><td>Guides checked Dec 2026</td></tr>
              <tr><td>Mangools</td><td>5 lookups a day</td><td>Basic $37.70 a month annual</td><td>Keyword research, simple interface</td><td>Guides checked Dec 2026</td></tr>
              <tr><td>Screaming Frog</td><td>500 URLs</td><td>Licence, check vendor</td><td>Technical crawl of your site</td><td>Guides checked Dec 2026</td></tr>
            </tbody>
          </table>
        </div>
        <InlineQuestions items={[
          { question: "What are the best free alternatives to small SEO tools?", answer: "Search Console, PageSpeed Insights, Bing Webmaster Tools and Rich Results Test first, then Ahrefs free, Mangools free and Screaming Frog free." },
          { question: "Can small SEO tools replace Ahrefs or Semrush?", answer: "No. No saved projects, no rank tracking, far smaller indexes. One off checks yes, research at scale no." },
        ]} />
      </section>

      <section className="container section" id="workflow">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">MONTHLY ROUTINE</span>
          <h2>A 15 Minute <span>Small SEO Tools</span> Check</h2>
          <p>
            Small utilities fit inside a monthly routine led by official
            data. Five contained checks, then fix what the reports prove.
          </p>
        </div></div>
        <FlowSteps
          title="Monthly small site check"
          note="Official data first, utilities second"
          steps={[
            [Search, "Search Console", "Pages not indexed and queries in positions 8 to 20"],
            [Gauge, "PageSpeed test", "Mobile field and lab data on key pages"],
            [FileText, "Plagiarism pass", "New drafts checked, matched sources read"],
            [Link2, "Meta and redirects", "Titles, descriptions and old URL chains"],
            [BadgeCheck, "Fix and record", "One change list, checked again next month"],
          ]}
          caption="Ten minutes across free tools is fine for one site. A hundred pages needs batch crawls, not more tabs."
        />
        <ChecklistPanel title="Before you paste or pay" items={[
          "Is this text safe if stored or seen by a third party?",
          "Have I read matched sources instead of trusting the percentage?",
          "Am I splitting documents, and could copying straddle the split?",
          "Does the allowance cover my real monthly word volume?",
          "Is weekly billing really cheaper than monthly for my burst?",
          "Have I turned off auto renewal if I need one month only?",
          "Am I treating DA, spam and AI scores as estimates, not verdicts?",
          "Would Search Console or a free suite tier answer this better?",
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="budget">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">FREE WORKING HELPER</span>
          <h2>Word <span>Budget Helper</span></h2>
          <p>Match document volume to free scans and the monthly bundle before you pay.</p>
        </div></div>
        <WordHelper />
      </section>

      <section className="container section" id="related" aria-label="Related guides">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">KEEP READING</span>
          <h2>Related <span>SEO Tool Guides</span></h2>
          <p>Compare tool stacks, budgets and services before you spend.</p>
        </div></div>
        <div className="tool-related-grid">
          <Link to="/small-tools-seo" className="glass hub-related-card"><Wrench size={24} /><h3>Small Tools SEO</h3><p>Free limits, plagiarism accuracy and safety for the same toolkit, in depth.</p><span className="text-link">Read the deep guide <ArrowRight size={15} /></span></Link>
          <Link to="/seo-ppc-tools" className="glass hub-related-card"><Gauge size={24} /><h3>SEO PPC Tools</h3><p>Platforms compared by job with a budget split calculator and free options.</p><span className="text-link">Compare platforms <ArrowRight size={15} /></span></Link>
          <Link to="/cheapest-seo-services" className="glass hub-related-card"><Wallet size={24} /><h3>Cheapest SEO Services</h3><p>Low cost services compared by published price, scope and guarantee terms.</p><span className="text-link">Compare budget services <ArrowRight size={15} /></span></Link>
          <Link to="/category/seo-services" className="glass hub-related-card"><ClipboardList size={24} /><h3>SEO Services Hub</h3><p>Service types compared, sourced costs, red flags and questions to ask.</p><span className="text-link">Read the hub <ArrowRight size={15} /></span></Link>
        </div>
      </section>

      <section className="container section hv-light hv-light-sky" id="faq" aria-label="Frequently asked questions">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">QUESTIONS, ANSWERED</span>
          <h2>Small SEO Tools <span>FAQ</span></h2>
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
          <span className="eyebrow">QUICK CHECKS, HONEST LIMITS</span>
          <h2>Small SEO Tools<br /><span>Free Limits and Price Comparison</span></h2>
          <p>Use the free utilities for first pass checks, then decide with real data.</p>
          <a href="#budget" className="button primary">Check Your Word Budget <ArrowRight size={18} /></a>
          <div className="cta-orbit" aria-hidden="true" />
        </div>
        <DisclosureNote />
      </section>
      <MascotChat pageTitle="Small SEO Tools" summary="SmallSEOTools free limits, published prices, best tools to use, tools to skip and the free official stack compared." faqs={faqs} />
    </main>
  );
}
