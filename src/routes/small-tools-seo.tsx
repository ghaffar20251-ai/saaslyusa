import { createFileRoute, Link } from "@tanstack/react-router";
import { numericFieldProps, parseNumericField } from "@/lib/numeric-field";
import { NumericFieldNote } from "@/components/saasly/numeric-note";
import { useMemo, useState } from "react";
import { ArrowRight, BadgeCheck, ClipboardList, FileText, Image as ImageIcon, Link2, Scale, Search, ShieldCheck, TriangleAlert, Wallet, Wrench } from "lucide-react";
import { SampleHero } from "@/components/saasly/hero";
import { ImageBand } from "@/components/saasly/home-visuals";
import { BarChart, ChecklistPanel, FlowSteps, GradientCards, SplitPanel, VividCarousel } from "@/components/saasly/page-visuals";
import { MascotChat, PageTools } from "@/components/saasly/value-stack";
import { DisclosureNote } from "@/components/saasly/site";
import { breadcrumbSchema, faqSchema, jsonLdScript, pageHead } from "@/lib/catalog";

// Primary keyword: small tools seo. Branded intent for SmallSEOTools.com.
// SaaSly USA is independent, not affiliated, no affiliate links on this page.
// Prices read on the vendor site Dec 30, 2026, never a quote.
const faqs = [
  { question: "What is Small Tools SEO?", answer: "Small Tools SEO usually means SmallSEOTools.com, a browser suite of single purpose utilities for plagiarism checks, paraphrasing, grammar, keyword density, backlink and domain checks, image compression and basic site audits. Most tools open free with fair usage caps and ads. Paid plans mainly raise word and URL allowances." },
  { question: "Is SmallSEOTools free?", answer: "Most tools can be used without paying, inside fair usage limits. The plagiarism checker allows up to 1,000 words per free scan on the vendor page read December 30, 2026. Paid All in One plans were listed at $11.99 a week, $9.99 a month and $119.88 a year. Confirm current pricing before you buy." },
  { question: "Is SmallSEOTools plagiarism checker accurate?", answer: "It is a useful first pass for exact copying from public web pages, not final proof. In competitor published tests in October 2026 it found 2 of 3 planted sources, and a Scribbr test cited there detected 44 percent of inserted plagiarism. Reworded, paywalled and academic sources can be missed." },
  { question: "Is SmallSEOTools safe to use?", answer: "For text you plan to publish anyway, the risk is low. The vendor states submitted content is used to generate the report and handled confidentially. Keep confidential, client, legal or unpublished research documents out of any free checker, because you cannot verify deletion yourself." },
  { question: "What is the SmallSEOTools word limit?", answer: "The free plagiarism checker supports up to 1,000 words per scan, with fair usage, on the vendor page read December 30, 2026. Paid plans raise per search limits up to 30,000 words depending on plan, and word allowances expire with the plan instead of carrying forward." },
  { question: "Does SmallSEOTools need sign up?", answer: "Free tools generally open without an account, which is the main appeal. Paid plans need an account so word and URL allowances can be tracked. Expect captchas and ads on free pages, and prompts to turn off an ad blocker." },
  { question: "What are the best small tools SEO utilities?", answer: "The strongest jobs are contained ones with verifiable answers: plagiarism first pass, keyword density, word count, case conversion, image compression, meta tag generation, sitemap and robots generators. Keyword volume, backlink totals and authority scores are estimates, so treat them as rough signals only." },
  { question: "Can small SEO tools replace Ahrefs or Semrush?", answer: "No. Small utility sites have no saved projects, no ongoing rank tracking and far smaller link and keyword indexes. Use them for one off checks. For competitor backlinks, keyword research at scale and scheduled audits, a real suite or its free tier is the right tool." },
  { question: "What is the best free alternative to SmallSEOTools?", answer: "Start with Google Search Console, which is free and reports your own queries, clicks and indexing from Google data. Add Ahrefs free tools for verified sites, Mangools free keyword lookups, and Screaming Frog free up to 500 URLs for technical crawls. Each covers one job properly." },
  { question: "Is the SmallSEOTools DA checker reliable?", answer: "Domain Authority is a third party proxy metric, not a Google ranking factor. A DA or spam score from any small checker is only a rough comparison between similar sites. Never buy links, drop pages or judge a site by that single number." },
  { question: "Why do backlink counts differ between tools?", answer: "Each tool crawls a different share of the web at a different freshness, so totals disagree. A small free checker samples a limited index and can miss most links. Compare trends inside one tool, and verify important links by opening the linking page." },
  { question: "Does SmallSEOTools have an app?", answer: "The service is mainly web based in your browser. App store listings exist under the Small SEO Tools name, but the full tool set and paid allowances live on the website. Check the publisher name before installing anything, and never enter payment details in an unverified app." },
  { question: "Can I check plagiarism in other languages?", answer: "The vendor states the plagiarism checker supports more than 25 languages with a language selector, and the site itself offers Spanish and Portuguese versions. Accuracy still depends on how much of that language web the index covers, so spot check matched sources yourself." },
  { question: "Is the AI detector or humanizer reliable?", answer: "AI detection scores are probabilities, not proof, and every detector produces false positives on human writing. Never accuse a student or writer from one score. Humanizer output also needs a human edit for meaning, facts and tone before publishing." },
  { question: "Should I pay for SmallSEOTools in 2027?", answer: "Pay only when free caps block real weekly work, mainly plagiarism or paraphraser word volume, and the allowance math beats alternatives. A weekly plan at $11.99 costs more than the $9.99 monthly plan listed in December 2026, so monthly or yearly is usually the sane billing choice." },
];

export const Route = createFileRoute("/small-tools-seo")({
  head: () => ({
    ...pageHead(
      "Small Tools SEO: Free Limits and Prices 2027",
      "Small Tools SEO explained: SmallSEOTools free limits, published prices, plagiarism accuracy, safety, best utilities and free alternatives compared.",
      "/small-tools-seo",
    ),
    scripts: [
      jsonLdScript(breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "SEO Tools", path: "/seo-ppc-tools" },
        { name: "Small Tools SEO", path: "/small-tools-seo" },
      ])),
      jsonLdScript(faqSchema(faqs)),
      jsonLdScript({
        "@context": "https://schema.org", "@type": "ItemList",
        name: "Small Tools SEO published plan prices",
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
  component: SmallToolsSeo,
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
  const [docsText, setDocsText] = useState("5"); const docs = parseNumericField(docsText, 1, 10000, { integer: true });
  const [wordsText, setWordsText] = useState("1800"); const words = parseNumericField(wordsText, 1, 1000000, { integer: true });
  const result = useMemo(() => {
    const total = docs * words;
    const freeScans = docs * Math.max(1, Math.ceil(words / 1000));
    const monthlyAllowance = 48000;
    return { total, freeScans, cover: total > 0 ? monthlyAllowance / total : 0, fits: total <= monthlyAllowance };
  }, [docs, words]);
  return (
    <div className="glass copy-widget">
      <h3 className="copy-widget-title">Plagiarism Word Budget Helper</h3>
      <p>Enter how many documents you check each month and the average words in each. The helper shows total words, how many free 1,000 word scans splitting would take, and whether the listed monthly allowance covers you.</p>
      <label>Documents per month
        <input {...numericFieldProps(docsText, setDocsText, { integer: true })} /><NumericFieldNote text={docsText} min={1} max={10000} integer />
      </label>
      <label>Average words per document
        <input {...numericFieldProps(wordsText, setWordsText, { integer: true })} /><NumericFieldNote text={wordsText} min={1} max={1000000} integer />
      </label>
      <div className="hub-table-wrap">
        <table className="hub-table">
          <caption className="hub-table-caption">Your word budget at these inputs</caption>
          <thead><tr><th>Total words a month</th><th>Free scans if split</th><th>Monthly allowance cover</th></tr></thead>
          <tbody>
            <tr><td>{result.total.toLocaleString("en-US")}</td><td>{result.freeScans.toLocaleString("en-US")}</td><td>{result.fits ? `${result.cover.toFixed(1)}x your volume` : "Over 48,000 words"}</td></tr>
          </tbody>
        </table>
      </div>
      <p className="tool-note">Worked check: 5 documents at 1,800 words is 9,000 words. Split into free scans that is 2 scans per document, 10 in total. The listed monthly plagiarism allowance of 40,000 plus 8,000 bonus words is 48,000, about 5.3 times that volume. Copying that straddles a split can be missed.</p>
    </div>
  );
}

function SmallToolsSeo() {
  return (
    <main className="page-vivid">
      <SampleHero
        breadcrumb={<nav className="hub-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><ArrowRight size={12} aria-hidden="true" /><Link to="/seo-ppc-tools">SEO Tools</Link><ArrowRight size={12} aria-hidden="true" /><span aria-current="page">Small Tools SEO</span></nav>}
        eyebrow="Tool Guide · 2027"
        title="Small Tools SEO"
        subcopy="SmallSEOTools free limits, published prices, plagiarism accuracy and safety, plus which small utilities help and which numbers to ignore."
        primary={{ label: "Compare Plans", href: "#best" }}
        secondary={{ label: "Word Budget Helper", href: "#budget" }}
        trust={["Independent guide", "Not affiliated with SmallSEOTools", "No affiliate links on this page"]}
        caption="One off checks in the browser, honest limits before you trust a score."
        chip={{ label: "Prices read", detail: "Vendor site, Dec 30, 2026" }}
      />
      <PageTools title="Small Tools SEO" summary="SmallSEOTools free limits, published prices, plagiarism accuracy, safety, best utilities and free alternatives compared." pdfHref="/pdf/small-tools-seo-guide.pdf" pdfLabel="Free PDF: Small Tools SEO Guide" />

      <section className="container section" aria-label="The short answer">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE SHORT ANSWER</span>
          <h2>What Is <span>Small Tools SEO?</span></h2>
          <p className="hub-direct-answer">
            Small Tools SEO usually means SmallSEOTools.com, a browser
            suite of single purpose utilities for plagiarism checks,
            paraphrasing, grammar, keyword density, backlink and domain
            checks, image compression and basic site audits. Most tools
            open free with fair usage caps and ads, and paid plans mainly
            raise word and URL allowances. It suits quick first pass
            checks, not rank tracking or competitor research at scale.
          </p>
        </div></div>
        <ImageBand
          src="/pages/small-tools-seo.webp"
          alt="Glowing browser tool cards for plagiarism, keyword, image and backlink checks arranged on a twilight glass shelf with a magnifying glass"
          title="Quick checks, honest limits"
          text="Use small utilities for contained questions with verifiable answers, and real data tools for competitive decisions."
          chips={["Free first pass", "1,000 word free scans", "Scores are estimates"]}
        />
        <nav className="hub-toc" aria-label="On this page">
          <a href="#best">Tools by Job</a><a href="#cost">Prices</a>
          <a href="#accuracy">Accuracy</a><a href="#included">What Helps</a>
          <a href="#alternatives">Free Alternatives</a><a href="#safety">Safety</a>
          <a href="#budget">Word Helper</a><a href="#related">Related Guides</a>
          <a href="#faq">FAQ</a>
        </nav>
        <div className="hub-problem-strip glass">
          <div><Wallet size={22} /><strong>Weekly costs more</strong><span>$11.99 a week versus $9.99 a month listed.</span></div>
          <div><TriangleAlert size={22} /><strong>0 percent is not proof</strong><span>Missed sources stay invisible.</span></div>
          <div><ShieldCheck size={22} /><strong>Confidential text</strong><span>Keep it out of free checkers.</span></div>
          <div><Scale size={22} /><strong>DA is not Google</strong><span>Authority scores are third party proxies.</span></div>
        </div>
      </section>

      <section className="container section hv-light hv-light-cream" id="best">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">BEST BY JOB</span>
          <h2>Best <span>Small Tools SEO</span> Utilities by Job</h2>
          <p>
            Best depends on the job. Contained utilities with verifiable
            answers earn their place. Anything that estimates keyword
            volume, backlinks or authority is a rough signal, because a
            small index cannot match dedicated crawlers.
          </p>
        </div></div>
        <VividCarousel
          title="Small SEO utilities by job"
          caption="Tool categories as listed on SmallSEOTools.com, read December 30, 2026. SaaSly USA is not affiliated and takes no fee."
          items={[
            { name: "Plagiarism checker", tag: "Free to 1,000 words a scan", text: "Exact and partial match panels with source links and PDF or Word reports. A first pass for public web copying, not academic proof." },
            { name: "Paraphraser and rewriter", tag: "Paid allowances raise caps", text: "Sentence rewrites with tone modes. Always edit for meaning and facts, because fluent output can still be wrong or copied in structure." },
            { name: "AI detector and humanizer", tag: "Probability, not proof", text: "Scores flag patterns, with false positives on human writing. Never judge a person from one percentage." },
            { name: "Keyword density and position", tag: "Counts yes, volume no", text: "Density math is exact because it counts your text. Search volume and difficulty figures are estimates from limited data." },
            { name: "Backlink and DA checkers", tag: "Spot checks only", text: "Useful to confirm a known link exists. Totals miss much of the web, and authority scores are not Google metrics." },
            { name: "Image, PDF and meta tools", tag: "Contained and verifiable", text: "Compression, conversion, sitemap, robots and meta tag generators do one clear job you can inspect before publishing." },
          ]}
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">Small tools SEO jobs, trust level and better source</caption>
            <thead><tr><th>Job</th><th>Trust the result?</th><th>Why</th><th>Better source</th><th>Source and date</th></tr></thead>
            <tbody>
              <tr><td>Word count, density, case</td><td>Yes</td><td>Math on your own text</td><td>Any editor</td><td>Vendor tool list, Dec 30, 2026</td></tr>
              <tr><td>Plagiarism first pass</td><td>Partly</td><td>Public web index only</td><td>Turnitin or Copyscape for stakes</td><td>Vendor page and Oct 2026 tests</td></tr>
              <tr><td>Keyword volume</td><td>Rough only</td><td>Limited keyword data</td><td>Ahrefs, Semrush, Mangools</td><td>Guides checked Dec 2026</td></tr>
              <tr><td>Backlink totals</td><td>Rough only</td><td>Small crawl index</td><td>Ahrefs free for verified sites</td><td>Guides checked Dec 2026</td></tr>
              <tr><td>Your own rankings</td><td>No</td><td>Third party estimate</td><td>Google Search Console, free</td><td>Google, checked Dec 2026</td></tr>
              <tr><td>Alexa rank checker</td><td>Skip it</td><td>Alexa retired in May 2022, so any Alexa rank shown now is stale</td><td>Search Console and Bing Webmaster Tools for your own traffic</td><td>DigitalVidya guide read Dec 30, 2026</td></tr>
            </tbody>
          </table>
        </div>
        <InlineQuestions items={[
          { question: "What is Small Tools SEO?", answer: "Usually SmallSEOTools.com, a browser suite of single purpose utilities, free with caps and ads, paid for higher allowances." },
          { question: "What are the best small tools SEO utilities?", answer: "Plagiarism first pass, keyword density, image compression, meta, sitemap and robots generators. Estimates stay rough signals." },
          { question: "Does SmallSEOTools need sign up?", answer: "Free tools generally open without an account. Paid allowances need an account. Expect captchas and ads free." },
        ]} />
      </section>

      <section className="container section" id="cost">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">SOURCED PRICES</span>
          <h2>Small Tools SEO <span>Prices</span> Compared</h2>
          <p>
            Paid plans sell allowances, not SEO data: words for writing
            tools, URLs for domain checks. The vendor page checked December 30, 2026,
            shows different figures in places, so both
            figures are shown. Confirm before you buy.
          </p>
        </div></div>
        <BarChart
          title="Published SmallSEOTools plan prices"
          note="Headline All in One prices, vendor site Dec 30, 2026. Weekly and monthly are different billing periods, do not add them."
          rows={[
            { label: "All in One monthly", value: 9.99, display: "$9.99/mo" },
            { label: "All in One weekly", value: 11.99, display: "$11.99/wk" },
            { label: "Plagiarism single monthly section", value: 14.8, display: "$14.80/mo" },
            { label: "Image search monthly", value: 19.49, display: "$19.49/mo" },
          ]}
          caption="A week costs more than a month at headline prices. Yearly All in One was listed at $119.88, which is $9.99 times 12 with no saving shown."
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">Published prices with disagreement shown</caption>
            <thead><tr><th>Plan</th><th>Published figure</th><th>What it buys</th><th>Watch out</th><th>Source and date</th></tr></thead>
            <tbody>
              <tr><td>Free</td><td>$0, fair usage</td><td>Most tools, plagiarism to 1,000 words a scan</td><td>Ads, captchas, caps</td><td>Vendor pages, Dec 30, 2026</td></tr>
              <tr><td>All in One monthly</td><td>$9.99 a month</td><td>Bundle allowances across writing tools</td><td>Allowances expire, no carry forward</td><td>Vendor pricing, Dec 30, 2026</td></tr>
              <tr><td>All in One weekly</td><td>$11.99 a week</td><td>Short burst of allowances</td><td>More than monthly for a quarter of the time</td><td>Vendor pricing, Dec 30, 2026</td></tr>
              <tr><td>All in One yearly</td><td>$119.88 a year</td><td>Year of bundle allowances</td><td>Equals 12 monthly payments at headline</td><td>Vendor pricing, Dec 30, 2026</td></tr>
              <tr><td>Plagiarism single tool</td><td>$14.80 a month section</td><td>Plagiarism words only</td><td>Disagrees with $9.99 bundle headline</td><td>Vendor pricing, Dec 30, 2026</td></tr>
              <tr><td>Enterprise and LMS</td><td>Custom</td><td>API, LMS integrations, permissions</td><td>Sales only, no published price</td><td>Vendor pricing, Dec 30, 2026</td></tr>
            </tbody>
          </table>
        </div>
        <p className="copy-body">
          The pricing page also notes 25 percent extra on auto renewal
          and no free trial. Turn auto renewal off if you only need one
          month, and screenshot the allowance you bought, because bundle
          and single tool sections list different numbers.
        </p>
        <InlineQuestions items={[
          { question: "Is SmallSEOTools free?", answer: "Most tools open free with fair usage caps. Plagiarism is up to 1,000 words a scan free. Paid raises allowances." },
          { question: "Should I pay for SmallSEOTools in 2027?", answer: "Only when caps block weekly work and allowance math wins. Weekly at $11.99 versus monthly $9.99 rarely makes sense." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="accuracy">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">ACCURACY, HONESTLY</span>
          <h2>Small Tools SEO <span>Plagiarism Accuracy</span></h2>
          <p>
            A checker can only match against sources in its index.
            Public web pages yes, paywalled journals, books and other
            students work no. Published tests by competing checker
            companies, labeled as such, show the ceiling clearly.
          </p>
        </div></div>
        <GradientCards cols={4} items={[
          [FileText, "Exact copying", "Word for word matches from indexed pages are the strong case, with source links to verify yourself."],
          [Search, "Reworded copying", "Changed wording and sentence structure are often missed, whatever the marketing claim says."],
          [TriangleAlert, "False positives", "Common phrases and properly cited quotes can flag. Read every matched source before accusing anyone."],
          [ShieldCheck, "Split documents", "Free 1,000 word scans force splits, and copying across the split boundary can pass unseen."],
        ]} />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">Published accuracy tests, with publisher interest stated</caption>
            <thead><tr><th>Test</th><th>Result</th><th>Limit</th><th>Source and date</th></tr></thead>
            <tbody>
              <tr><td>Scribbr inserted plagiarism test</td><td>44 percent detected, 1.8 of 5</td><td>Cited by a competing checker</td><td>Phrasly review, Oct 2026 tests</td></tr>
              <tr><td>Three planted sources test</td><td>2 of 3 sources found</td><td>One test, four samples, competitor run</td><td>Phrasly Reddit tools test, Oct 2026</td></tr>
              <tr><td>Vendor claim</td><td>Billions of sources, exact and partial match</td><td>Vendor claim, no published method</td><td>Vendor checker page, Dec 30, 2026</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="container section" id="included">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">USE IT WELL</span>
          <h2>What Small Tools SEO <span>Helps With</span></h2>
          <p>
            Small utilities work best on binary questions: is this text
            copied from a public page, is the keyword stuffed, is the
            image under the size limit. They fail on competitive
            questions where wrong data causes wrong spending.
          </p>
        </div></div>
        <SplitPanel
          goodTitle="Good uses"
          good={["Plagiarism first pass before publishing", "Keyword density and word count checks", "Image compression and format conversion", "Meta tag, sitemap and robots generation", "Confirming a known backlink exists"]}
          badTitle="Bad uses"
          bad={["Clearing a thesis or client deliverable", "Keyword volume for content planning", "Backlink totals for competitor decisions", "DA or spam score as a ranking verdict", "AI detector score as proof of cheating"]}
        />
        <FlowSteps
          title="A clean small tools workflow"
          note="Free checks first, real data for decisions"
          steps={[
            [Search, "Search Console first", "Your own queries, clicks and indexing, free from Google"],
            [FileText, "First pass checks", "Plagiarism, density and grammar on drafts"],
            [ImageIcon, "Fix the assets", "Compress images, generate meta and sitemap files"],
            [Link2, "Verify links manually", "Open linking pages instead of trusting totals"],
            [BadgeCheck, "Decide with real data", "Suites or free tiers for keyword and link research"],
          ]}
          caption="Ten minutes across five free tools is fine for one page. A hundred pages needs batch tools, not more tabs."
        />
        <InlineQuestions items={[
          { question: "Can small SEO tools replace Ahrefs or Semrush?", answer: "No. No saved projects, no rank tracking, far smaller indexes. One off checks yes, research at scale no." },
          { question: "Why do backlink counts differ between tools?", answer: "Different crawl coverage and freshness. Verify important links by opening the linking page." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-cream" id="alternatives">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">FREE ALTERNATIVES</span>
          <h2>Free <span>Small Tools SEO</span> Alternatives</h2>
          <p>
            The best free stack is first party and verified site data,
            not another utility shelf. Prices below were checked in
            December 2026 guides against vendor pages. Confirm current
            pricing with each vendor.
          </p>
        </div></div>
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">Free alternatives by job, with paid entry prices</caption>
            <thead><tr><th>Tool</th><th>Free option</th><th>Paid entry</th><th>Best job</th><th>Source and date</th></tr></thead>
            <tbody>
              <tr><td>Google Search Console</td><td>Fully free</td><td>No paid tier</td><td>Your queries, clicks, indexing</td><td>Google, checked Dec 2026</td></tr>
              <tr><td>Google PageSpeed Insights</td><td>Fully free</td><td>No paid tier</td><td>Field and lab speed data for any page</td><td>Google, checked Dec 2026</td></tr>
              <tr><td>Bing Webmaster Tools</td><td>Fully free</td><td>No paid tier</td><td>Bing queries, indexing and site checks</td><td>Microsoft, checked Dec 2026</td></tr>
              <tr><td>Ahrefs free tools</td><td>Verified sites</td><td>Starter $29 a month</td><td>Backlinks and audit for your site</td><td>Guides checked Dec 2026</td></tr>
              <tr><td>Mangools</td><td>5 lookups a day</td><td>Basic $37.70 a month annual</td><td>Keyword research, simple interface</td><td>Guides checked Dec 2026</td></tr>
              <tr><td>Screaming Frog</td><td>500 URLs</td><td>License per user, check vendor</td><td>Technical crawl of your site</td><td>Guides checked Dec 2026</td></tr>
              <tr><td>SmallSEOTools</td><td>Fair usage caps</td><td>All in One $9.99 a month</td><td>Plagiarism and text utilities</td><td>Vendor pricing, Dec 30, 2026</td></tr>
            </tbody>
          </table>
        </div>
        <div className="hub-two-cards copy-gap">
          <article className="glass hub-check-card">
            <h3>Worked Example: Student</h3>
            <p>Example only. A 3,000 word essay needs 3 free scans split at 1,000 words, and a clean result still misses paywalled and student sources. Use it to catch forgotten citations, not as clearance.</p>
          </article>
          <article className="glass hub-check-card">
            <h3>Worked Example: Blogger</h3>
            <p>Example only. Twenty posts a month at 1,500 words is 30,000 words, inside the listed 48,000 monthly plagiarism allowance, with density and image tools free alongside.</p>
          </article>
        </div>
      </section>

      <section className="container section" id="safety">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">SAFETY AND PRIVACY</span>
          <h2>Is Small Tools SEO <span>Safe?</span></h2>
          <p>
            The vendor states submitted content is used only to generate
            the report and handled confidentially, with secure
            connection. You cannot verify deletion yourself, so the
            safe rule is simple: publishable text yes, secrets no.
          </p>
        </div></div>
        <ChecklistPanel title="Before you paste or pay" items={[
          "Is this text safe if it were stored or seen by a third party?",
          "Have I read matched sources instead of trusting the percentage?",
          "Am I splitting documents, and could copying straddle the split?",
          "Does the plan allowance cover my real monthly word volume?",
          "Is weekly billing really cheaper than monthly for my burst?",
          "Have I turned off auto renewal if I need one month only?",
          "Am I treating DA, spam and AI scores as estimates, not verdicts?",
          "Would Search Console or a free suite tier answer this better?",
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="budget">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">FREE WORKING HELPER</span>
          <h2>Plagiarism Word <span>Budget Helper</span></h2>
          <p>Match document volume to free scans and paid allowances before you pay.</p>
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
          <Link to="/seo-ppc-tools" className="glass hub-related-card"><Wrench size={24} /><h3>SEO PPC Tools</h3><p>Platforms compared by job with a budget split calculator and free options.</p><span className="text-link">Compare platforms <ArrowRight size={15} /></span></Link>
          <Link to="/cheapest-seo-services" className="glass hub-related-card"><Wallet size={24} /><h3>Cheapest SEO Services</h3><p>Low cost services compared by published price, scope and guarantee terms.</p><span className="text-link">Compare budget services <ArrowRight size={15} /></span></Link>
          <Link to="/affordable-local-seo-services" className="glass hub-related-card"><ClipboardList size={24} /><h3>Affordable Local SEO Services</h3><p>Budget local tiers compared by published monthly cost and exact work.</p><span className="text-link">Compare local tiers <ArrowRight size={15} /></span></Link>
          <Link to="/category/seo-services" className="glass hub-related-card"><Scale size={24} /><h3>SEO Services Hub</h3><p>Service types compared, sourced costs, red flags and questions to ask.</p><span className="text-link">Read the hub <ArrowRight size={15} /></span></Link>
        </div>
      </section>

      <section className="container section hv-light hv-light-sky" id="faq" aria-label="Frequently asked questions">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">QUESTIONS, ANSWERED</span>
          <h2>Small Tools SEO <span>FAQ</span></h2>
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
          <h2>Small Tools SEO<br /><span>Free Limits and Price Comparison</span></h2>
          <p>Use the free utilities for first pass checks, then decide with real data.</p>
          <a href="#budget" className="button primary">Check Your Word Budget <ArrowRight size={18} /></a>
          <div className="cta-orbit" aria-hidden="true" />
        </div>
        <DisclosureNote />
      </section>
      <section className="container section"><div className="hub-section-head"><div><span className="section-eyebrow">COMPLETE GUIDE</span><h2>Small SEO Tools: When the Free Shelf Is Enough</h2><p>Small SEO tools are enough for contained checks with verifiable answers: word count, case conversion, image compression, meta tags, sitemap and robots files. They are not a replacement for keyword, backlink or rank tracking suites, where index size and saved projects decide quality.</p></div></div></section>
      <MascotChat pageTitle="Small Tools SEO" summary="SmallSEOTools free limits, published prices, plagiarism accuracy, safety, best utilities and free alternatives compared." faqs={faqs} />
    </main>
  );
}
