import { createFileRoute, Link } from "@tanstack/react-router";
import { numericFieldProps, parseNumericField } from "@/lib/numeric-field";
import { NumericFieldNote } from "@/components/saasly/numeric-note";
import { useMemo, useState } from "react";
import {
  ArrowRight, BadgeCheck, Bot, ClipboardList, Compass, FileText, Globe2,
  Landmark, Scale, ShieldCheck, TriangleAlert, UserCheck, Wallet,
} from "lucide-react";
import { SampleHero } from "@/components/saasly/hero";
import { ImageBand } from "@/components/saasly/home-visuals";
import {
  BarChart, ChecklistPanel, FlowSteps, GradientCards, SplitPanel, VividCarousel,
} from "@/components/saasly/page-visuals";
import { MascotChat, PageTools } from "@/components/saasly/value-stack";
import { DisclosureNote } from "@/components/saasly/site";
import { breadcrumbSchema, faqSchema, jsonLdScript, pageHead } from "@/lib/catalog";

// Primary keyword: swiss fadp vs eu gdpr ai services comparison.
// Independent comparison, not legal advice. Figures checked against the
// statute summaries named on the page, December 30, 2026, never from a
// search summary alone.
const faqs = [
  { question: "What is the Swiss equivalent of GDPR?", answer: "The revised Federal Act on Data Protection, the FADP, in force since September 1, 2023. It follows GDPR principles closely, but fines fall on responsible individuals, breach notice has no fixed hour count, and a data protection adviser is optional for private companies." },
  { question: "Does EU GDPR apply to Switzerland?", answer: "Switzerland is outside the EU, so GDPR does not apply automatically. It applies to a Swiss company that offers goods or services to people in the EU or monitors their behavior there, under Article 3. A website merely reachable from the EU is not enough on its own." },
  { question: "Who needs to comply with the FADP?", answer: "Any private controller or processor whose processing has an effect in Switzerland, under Article 3, including foreign AI services serving Swiss users. There is no headcount or turnover threshold, and sole traders are covered like large groups." },
  { question: "Do American companies need to comply with GDPR and FADP?", answer: "Yes when they target the markets. A US AI service offering subscriptions to people in the EU falls under GDPR Article 3, and serving users in Switzerland brings the FADP with it. Each market can also require its own representative." },
  { question: "Can GDPR data be stored in the US?", answer: "Yes with a lawful transfer route, such as EU-US Data Privacy Framework certification for the receiving organization, standard contractual clauses, or another Chapter V mechanism. Switzerland lists certified US organizations in its ordinance annex too. Audit every model API that receives prompts or logs." },
  { question: "What are the FADP fines compared with GDPR fines?", answer: "FADP fines reach CHF 250,000 and target the responsible individual for willful breaches of specified duties, Articles 60 to 63. GDPR fines reach EUR 20 million or 4 percent of worldwide annual turnover and target the organization, Article 83." },
  { question: "How fast must an AI service report a data breach?", answer: "Under GDPR Article 33, notify the supervisory authority without undue delay and where feasible within 72 hours unless risk is unlikely. Under FADP Article 24, notify the FDPIC as quickly as possible when a breach is likely to cause high risk. Run one 72 hour clock and apply both tests." },
  { question: "Are automated AI decisions allowed under FADP and GDPR?", answer: "Under FADP Article 21 they are allowed with duties: inform the person, let them express their view, and provide human review on request. GDPR Article 22 gives a right not to be subject to a solely automated decision with legal or similar significant effect, unless an exception applies." },
  { question: "Does Switzerland have an AI act like the EU?", answer: "No standalone Swiss AI act was in force in December 2026. AI is governed through the FADP and sector rules, with a draft federal act in preparation and consultation expected in 2027. The EU AI Act already bans some practices and phases in transparency and high-risk duties." },
  { question: "When do EU AI Act high-risk duties apply?", answer: "After the Digital Omnibus Regulation (EU) 2026/1744, Annex III high-risk duties apply from December 2, 2027 and Annex I product duties from August 2, 2028. Prohibited practices and Article 50 transparency duties already apply, so older pages saying high-risk started in August 2026 are stale." },
  { question: "Do I need a representative in both Switzerland and the EU?", answer: "Often yes. FADP Article 14 requires a Swiss representative when four cumulative conditions are met, and GDPR Article 27 requires an EU representative for most non-EU controllers in scope. An EU representative does not satisfy the Swiss duty, and the reverse is also true." },
  { question: "Is a data protection officer mandatory under FADP?", answer: "No. Private controllers may appoint a data protection adviser under FADP Article 10, and a qualifying adviser can replace FDPIC consultation after an impact assessment. Under GDPR Article 37 a DPO is mandatory for large-scale regular monitoring or large-scale sensitive data processing." },
  { question: "Does GDPR compliance cover FADP compliance?", answer: "Mostly, not completely. One vendor estimate puts GDPR operations at about 85 percent of FADP requirements, and that figure is a vendor claim, not a legal test. The gaps are the Swiss annex: representative, breach test, automated decision notice, and personal fine exposure." },
  { question: "What does dual FADP and GDPR compliance include?", answer: "One data map and impact assessment core, privacy notices with Swiss and EU annexes, representative appointments where triggered, a breach playbook with both tests, automated decision notices with human review, transfer checks for US model providers, and records matched to each law." },
  { question: "How much does FADP and GDPR compliance cost for an AI service?", answer: "There is no published rate card for the laws themselves. Cost sits in legal review, representative services, impact assessments and engineering time. Representative services are commonly priced in the hundreds of euros a year, while the fine ceilings in the helper below show the exposure being managed." },
];

export const Route = createFileRoute("/swiss-fadp-vs-eu-gdpr-ai-services-comparison")({
  head: () => ({
    ...pageHead(
      "Swiss FADP vs EU GDPR for AI Services 2027",
      "Swiss FADP vs EU GDPR for AI services compared: fines, breach clocks, automated decisions, representatives, transfers and the EU AI Act layer.",
      "/swiss-fadp-vs-eu-gdpr-ai-services-comparison",
    ),
    scripts: [
      jsonLdScript(breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "AI Automation Services", path: "/ai-automation-services" },
        { name: "Swiss FADP vs EU GDPR AI Services Comparison", path: "/swiss-fadp-vs-eu-gdpr-ai-services-comparison" },
      ])),
      jsonLdScript(faqSchema(faqs)),
      jsonLdScript({
        "@context": "https://schema.org", "@type": "ItemList",
        name: "Swiss FADP vs EU GDPR fine ceilings for AI services",
        itemListElement: [
          "FADP criminal fine up to CHF 250,000 on the responsible individual",
          "GDPR lower tier up to EUR 10 million or 2 percent of worldwide turnover",
          "GDPR upper tier up to EUR 20 million or 4 percent of worldwide turnover",
          "EU AI Act prohibited practices up to EUR 35 million or 7 percent of worldwide turnover",
        ].map((name, i) => ({ "@type": "ListItem", position: i + 1, name })),
      }),
    ],
  }),
  component: SwissFadpVsEuGdpr,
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

function FineHelper() {
  const [turnoverText, setTurnoverText] = useState("100"); const turnover = parseNumericField(turnoverText, 0, 1000000);
  const rows = useMemo(() => {
    const t = Math.max(0, turnover) * 1_000_000;
    const eur = (v: number) => "EUR " + Math.round(v).toLocaleString("en-US");
    return [
      { law: "GDPR upper tier, Article 83", rule: "EUR 20m or 4% of turnover, higher wins", ceiling: eur(Math.max(20_000_000, t * 0.04)) },
      { law: "GDPR lower tier, Article 83", rule: "EUR 10m or 2% of turnover, higher wins", ceiling: eur(Math.max(10_000_000, t * 0.02)) },
      { law: "EU AI Act prohibitions", rule: "EUR 35m or 7% of turnover, higher wins", ceiling: eur(Math.max(35_000_000, t * 0.07)) },
      { law: "FADP, Articles 60 to 63", rule: "Personal criminal fine, turnover does not scale it", ceiling: "CHF 250,000 on the individual" },
    ];
  }, [turnover]);
  return (
    <div className="glass copy-widget">
      <h3 className="copy-widget-title">Fine Ceiling Helper</h3>
      <p>Enter worldwide annual turnover in millions of euros. The helper shows the statutory ceiling under each regime. Ceilings are maximums, not predictions, and this page is not legal advice.</p>
      <label>Worldwide annual turnover in EUR millions
        <input {...numericFieldProps(turnoverText, setTurnoverText)} /><NumericFieldNote text={turnoverText} min={0} max={1000000} />
      </label>
      <div className="hub-table-wrap">
        <table className="hub-table">
          <caption className="hub-table-caption">Statutory fine ceilings at your turnover</caption>
          <thead><tr><th>Regime</th><th>Rule</th><th>Ceiling</th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.law}><td>{r.law}</td><td>{r.rule}</td><td>{r.ceiling}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="tool-note">Worked check: at EUR 100 million turnover, 4 percent is EUR 4 million, so the EUR 20 million GDPR ceiling wins. At EUR 600 million, 4 percent is EUR 24 million and becomes the ceiling. The FADP ceiling stays CHF 250,000 and lands on a person, not the company.</p>
    </div>
  );
}

function SwissFadpVsEuGdpr() {
  return (
    <main className="page-vivid">
      <SampleHero
        breadcrumb={<nav className="hub-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><ArrowRight size={12} aria-hidden="true" /><Link to="/ai-automation-services">AI Automation Services</Link><ArrowRight size={12} aria-hidden="true" /><span aria-current="page">Swiss FADP vs EU GDPR</span></nav>}
        eyebrow="AI Compliance Guide · 2027"
        title="Swiss FADP vs EU GDPR AI Services Comparison"
        subcopy="Two privacy laws, one AI product. Who gets fined, which breach clock runs, what automated decisions demand, and where the EU AI Act adds a third layer Switzerland does not have yet."
        primary={{ label: "Compare the Laws", href: "#compare" }}
        secondary={{ label: "Check Fine Ceilings", href: "#budget" }}
        trust={["Independent comparison", "Not legal advice", "No affiliate links on this page"]}
        caption="One baseline, two annexes, both breach tests."
        chip={{ label: "Rules checked", detail: "Statute summaries, Dec 30, 2026" }}
      />
      <PageTools title="Swiss FADP vs EU GDPR AI Services Comparison" summary="Swiss FADP vs EU GDPR for AI services compared: fines, breach clocks, automated decisions, representatives, transfers and the EU AI Act layer." pdfHref="/pdf/swiss-fadp-vs-eu-gdpr-ai-services-comparison-guide.pdf" pdfLabel="Free PDF: FADP vs GDPR AI Guide" />

      <section className="container section" aria-label="The short answer">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE SHORT ANSWER</span>
          <h2>Swiss FADP vs EU GDPR <span>for AI Services</span></h2>
          <p className="hub-direct-answer">
            The Swiss FADP and EU GDPR share privacy principles, so one
            compliance core serves both markets. They diverge on who is
            fined, breach timing, automated decisions, representatives
            and AI-specific duties. An AI service with users in
            Switzerland and the EU usually answers to both laws at once,
            plus the EU AI Act on the European side.
          </p>
        </div></div>
        <ImageBand
          src="/pages/swiss-fadp-vs-eu-gdpr-ai-services-comparison.webp"
          alt="Red Swiss shield with white cross and blue European shield with gold stars balanced under a gold beam at twilight"
          title="Same principles, different teeth"
          text="GDPR fines the company by turnover. FADP fines the responsible person. That single difference changes who signs off an AI launch."
          chips={["Fines on people vs companies", "72 hour clock vs as quickly as possible", "EU AI Act layer, no Swiss twin yet"]}
        />
        <nav className="hub-toc" aria-label="On this page">
          <a href="#compare">Side by Side</a><a href="#fines">Fines</a>
          <a href="#decisions">Automated Decisions</a><a href="#breach">Breach Clocks</a>
          <a href="#ai-act">AI Act Layer</a><a href="#budget">Fine Helper</a>
          <a href="#related">Related Guides</a><a href="#faq">FAQ</a>
        </nav>
        <div className="hub-problem-strip glass">
          <div><Globe2 size={22} /><strong>Swiss company, only FADP</strong><span>Targeting EU users adds GDPR.</span></div>
          <div><UserCheck size={22} /><strong>Director carries the fine</strong><span>FADP exposure is personal.</span></div>
          <div><TriangleAlert size={22} /><strong>One breach clock, one authority</strong><span>The Swiss test never gets run.</span></div>
          <div><Bot size={22} /><strong>US model API in the middle</strong><span>Transfer and vendor risk twice.</span></div>
        </div>
      </section>

      <section className="container section hv-light hv-light-cream" id="compare">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">SIDE BY SIDE</span>
          <h2>Swiss Data Protection Law vs GDPR: <span>Key Differences</span></h2>
          <p>
            The FADP has applied since September 1, 2023 and the GDPR
            since May 25, 2018. Both reach AI training data, prompts,
            logs and outputs whenever personal data is involved. The
            table uses the statute articles named in each row.
          </p>
        </div></div>
        <VividCarousel
          title="Where the two laws pull apart for AI teams"
          caption="Checked December 30, 2026 against FADP SR 235.1, GDPR Regulation (EU) 2016/679 and EU AI Act Regulation (EU) 2024/1689 summaries."
          items={[
            { name: "Who Is Fined", tag: "Person vs company", text: "FADP up to CHF 250,000 on the responsible individual. GDPR up to EUR 20 million or 4 percent of worldwide turnover on the organization." },
            { name: "Legal Basis", tag: "Principles vs basis", text: "GDPR Article 6 needs a legal basis for every processing operation. FADP lets private companies process while principles hold, with justification where personality rights are breached." },
            { name: "Automated Decisions", tag: "Inform vs right to refuse", text: "FADP Article 21: inform, hear the person, human review on request. GDPR Article 22: right not to be subject, unless an exception applies." },
            { name: "Breach Notice", tag: "Two clocks", text: "GDPR 72 hours where feasible unless risk is unlikely. FADP as quickly as possible to the FDPIC when high risk is likely, with no fixed hour count." },
            { name: "Data Protection Officer", tag: "Optional vs mandatory", text: "A Swiss adviser is voluntary for private controllers. A GDPR DPO is mandatory for large-scale monitoring or sensitive data." },
            { name: "Representatives", tag: "One per market", text: "FADP Article 14 and GDPR Article 27 each demand a local representative in defined cases. Neither appointment covers the other market." },
            { name: "Impact Assessment", tag: "Both demand it", text: "High-risk AI processing needs an assessment under FADP Article 22 and GDPR Article 35. New technology is named in both." },
            { name: "AI-Specific Law", tag: "EU only, for now", text: "The EU AI Act bans some practices and phases in transparency and high-risk duties. Switzerland governs AI through the FADP and sector rules." },
          ]}
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">Swiss FADP vs EU GDPR for AI services, article by article</caption>
            <thead><tr><th>Area</th><th>Swiss FADP</th><th>EU GDPR</th></tr></thead>
            <tbody>
              <tr><td>Scope</td><td>Processing with an effect in Switzerland, even if started abroad (Art 3)</td><td>EU establishment, or offering services to or monitoring people in the EU (Art 3)</td></tr>
              <tr><td>Legal basis</td><td>Private processing allowed while principles hold; justification where personality rights are breached (Art 30 to 31)</td><td>A legal basis for every processing operation (Art 6)</td></tr>
              <tr><td>Fines</td><td>Up to CHF 250,000 on responsible individuals, willful breaches (Art 60 to 63)</td><td>Up to EUR 20m or 4% of worldwide turnover on the organization (Art 83)</td></tr>
              <tr><td>Enforcer</td><td>FDPIC investigates and orders, cannot fine; cantons prosecute (Art 49 to 51, 65)</td><td>Supervisory authorities investigate, order and fine (Art 58)</td></tr>
              <tr><td>Breach notice</td><td>As quickly as possible to the FDPIC when high risk is likely (Art 24)</td><td>Within 72 hours where feasible unless risk is unlikely (Art 33)</td></tr>
              <tr><td>Automated decisions</td><td>Inform, express view, human review on request (Art 21)</td><td>Right not to be subject, with exceptions (Art 22)</td></tr>
              <tr><td>Impact assessment</td><td>High risk including new technology (Art 22); FDPIC consultation (Art 23)</td><td>High risk including new technology (Art 35); prior consultation (Art 36)</td></tr>
              <tr><td>Officer</td><td>Adviser optional for private controllers (Art 10)</td><td>DPO mandatory in Article 37 cases</td></tr>
              <tr><td>Representative</td><td>Swiss representative when four cumulative conditions meet (Art 14)</td><td>EU representative for most non-EU controllers in scope (Art 27)</td></tr>
              <tr><td>Transfers</td><td>Federal Council adequacy list; EU and EEA listed, certified US organizations listed</td><td>Commission adequacy, Switzerland listed; SCCs and BCRs otherwise</td></tr>
            </tbody>
          </table>
        </div>
        <InlineQuestions items={[
          { question: "What is the Swiss equivalent of GDPR?", answer: "The revised FADP, in force since September 1, 2023, close in principles but different on fines, breach timing and officers." },
          { question: "Does EU GDPR apply to Switzerland?", answer: "Not automatically. It applies when a Swiss company offers services to or monitors people in the EU under Article 3." },
          { question: "Who needs to comply with the FADP?", answer: "Any controller or processor whose processing has an effect in Switzerland, with no size threshold." },
        ]} />
      </section>

      <section className="container section" id="fines">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">WHO PAYS</span>
          <h2>FADP Fines vs GDPR Fines: <span>Person or Company</span></h2>
          <p>
            This is the difference legal teams feel first. GDPR scales
            with turnover and lands on the organization. FADP caps at
            CHF 250,000 and lands on the individual who made the call,
            which is why Swiss directors ask different questions before
            an AI launch.
          </p>
        </div></div>
        <BarChart
          title="Statutory fine ceilings compared"
          note="Maximums, checked Dec 30, 2026"
          rows={[
            { label: "FADP personal fine ceiling", value: 250000, display: "CHF 250,000" },
            { label: "GDPR lower tier ceiling", value: 10000000, display: "EUR 10m or 2%" },
            { label: "GDPR upper tier ceiling", value: 20000000, display: "EUR 20m or 4%" },
            { label: "EU AI Act prohibitions ceiling", value: 35000000, display: "EUR 35m or 7%" },
          ]}
          caption="Fixed ceilings before the turnover percentage is compared. The FADP bar is in Swiss francs and targets a person; the EU bars target the organization and grow with turnover."
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">Enforcement compared, with source disagreement shown</caption>
            <thead><tr><th>Source</th><th>What it says</th><th>How this page uses it</th></tr></thead>
            <tbody>
              <tr><td>FADP Articles 60 to 65, summaries checked Dec 30, 2026</td><td>Criminal fines to CHF 250,000 on individuals; FDPIC orders but cannot fine; business fined only up to CHF 50,000 where identifying the person is disproportionate</td><td>Statutory position used in the table and helper</td></tr>
              <tr><td>GDPR Articles 58 and 83</td><td>Authorities fine organizations to EUR 20m or 4% of worldwide turnover, lower tier EUR 10m or 2%</td><td>Statutory position used in the table and helper</td></tr>
              <tr><td>Teamazing guide, Apr 2026</td><td>GDPR-compliant operations cover roughly 85% of revFADP requirements</td><td>Shown as a vendor estimate, not a legal test</td></tr>
              <tr><td>AI Act timeline pages, Dec 2026</td><td>One page still says high-risk duties started Aug 2, 2026; Omnibus pages say Annex III moved to Dec 2, 2027</td><td>Omnibus dates used; the stale date is flagged, not repeated as fact</td></tr>
            </tbody>
          </table>
        </div>
        <InlineQuestions items={[
          { question: "What are the FADP fines compared with GDPR fines?", answer: "CHF 250,000 on the individual under FADP; EUR 20 million or 4 percent of turnover on the company under GDPR." },
          { question: "Does GDPR compliance cover FADP compliance?", answer: "Mostly. The Swiss annex still needs its representative, breach test, decision notice and personal exposure mapped." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="decisions">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">WHEN THE AI DECIDES</span>
          <h2>Automated Decisions and <span>Impact Assessments</span></h2>
          <p>
            A lead score that tells sales whom to call is profiling. A
            model that rejects a loan, a candidate or a claim on its own
            is an automated individual decision, and both laws attach
            duties at that point, in different shapes.
          </p>
        </div></div>
        <GradientCards cols={4} items={[
          [Bot, "FADP Article 21 Notice", "Inform the person about a solely automated decision with legal or considerable adverse effect, hear their view, human review on request."],
          [Scale, "GDPR Article 22 Right", "Right not to be subject to a solely automated decision with legal or similar significant effect, unless contract, law or explicit consent applies."],
          [ClipboardList, "One DPIA, Two Annexes", "High-risk AI needs an assessment under both laws. Build one core for model and agent risk, annex notices and representatives per market."],
          [ShieldCheck, "Human Who Can Say No", "A confidence score in a log is not a review. The reviewer must be able to overturn the model and show their working."],
        ]} />
        <SplitPanel
          goodTitle="Dual compliance that holds up"
          good={["One data map, Swiss and EU annexes", "72 hour breach clock with both risk tests", "Automated decision notice plus human review route", "Representative appointed per market where triggered", "US model transfers audited under both laws"]}
          badTitle="Shortcuts that surface in an incident"
          bad={["GDPR privacy notice copied to the Swiss entity unchanged", "EU representative assumed to cover Switzerland", "Breach playbook with one authority and one test", "Directors unaware the FADP fine is personal", "Prompt logs sent to a US API with no transfer route"]}
        />
        <p className="copy-body">
          High-risk profiling gets explicit consent treatment under the
          FADP where consent is the justification, and sensitive data
          at scale pushes both laws toward an impact assessment before
          launch, not after the first complaint. Consult the FDPIC
          where high risk remains, unless a qualifying Swiss adviser
          was consulted instead.
        </p>
      </section>

      <section className="container section" id="breach">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">TWO CLOCKS</span>
          <h2>Breach Notification: <span>72 Hours vs As Quickly As Possible</span></h2>
          <p>
            Design for the stricter operational clock. The GDPR gives a
            72 hour target with a risk threshold; the FADP gives no hour
            count but a higher risk bar and a different authority. One
            incident can owe both notices.
          </p>
        </div></div>
        <div className="hub-two-cards copy-gap">
          <article className="glass hub-check-card">
            <h3>GDPR Articles 33 and 34</h3>
            <p>Notify the supervisory authority without undue delay and where feasible within 72 hours of becoming aware, unless the breach is unlikely to risk people. Tell affected people directly where the risk is high.</p>
          </article>
          <article className="glass hub-check-card">
            <h3>FADP Article 24</h3>
            <p>Notify the FDPIC as quickly as possible where a breach is likely to lead to high risk to personality or fundamental rights, stating the nature, consequences and measures. Tell affected people where needed for their protection or the FDPIC asks.</p>
          </article>
        </div>
        <FlowSteps
          title="A breach playbook for both markets"
          note="One incident, two tests"
          steps={[
            [TriangleAlert, "Contain and log", "Stop the leak, keep the timeline"],
            [Scale, "Run both risk tests", "GDPR risk and FADP high risk"],
            [Landmark, "Notify both authorities", "EU authority in 72 hours, FDPIC as quickly as possible"],
            [UserCheck, "Tell affected people", "Where each law requires it"],
            [BadgeCheck, "Fix and evidence", "Measures taken, lessons recorded"],
          ]}
          caption="Assign the Swiss high-risk test to a named owner before an incident, not during one."
        />
        <InlineQuestions items={[
          { question: "How fast must an AI service report a data breach?", answer: "72 hours where feasible under GDPR; as quickly as possible at high risk to the FDPIC under FADP. Run both." },
          { question: "Can GDPR data be stored in the US?", answer: "Yes with a Chapter V route such as Data Privacy Framework certification or SCCs. Audit model APIs and logs." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-cream" id="ai-act">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE THIRD LAYER</span>
          <h2>EU AI Act vs the <span>Swiss Approach</span></h2>
          <p>
            The EU adds a horizontal AI law on top of GDPR. Switzerland
            has no standalone AI act in force in December 2026: the
            FADP and sector supervisors such as FINMA and Swissmedic
            carry the load, with a draft federal act in preparation.
          </p>
        </div></div>
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">EU AI Act dates that matter, after the Digital Omnibus</caption>
            <thead><tr><th>Date</th><th>What applies</th><th>Who feels it</th></tr></thead>
            <tbody>
              <tr><td>Feb 2, 2025</td><td>Prohibited practices and AI literacy duties</td><td>Every provider and deployer</td></tr>
              <tr><td>Aug 2, 2025</td><td>General-purpose AI model duties and governance</td><td>Foundation model providers</td></tr>
              <tr><td>Aug 2, 2026</td><td>Article 50 transparency for chatbots and generated content</td><td>Chatbot and generative AI providers and deployers</td></tr>
              <tr><td>Dec 2, 2027</td><td>Annex III high-risk duties, moved by the Digital Omnibus</td><td>Recruitment, credit, education and similar systems</td></tr>
              <tr><td>Aug 2, 2028</td><td>Annex I product-embedded high-risk duties</td><td>Product manufacturers</td></tr>
              <tr><td>2027, expected</td><td>Swiss draft AI act consultation; sources differ on the exact season</td><td>Swiss AI providers watching the FADP meanwhile</td></tr>
            </tbody>
          </table>
        </div>
        <GradientCards cols={3} items={[
          [Compass, "Which Law Applies to You", "Users in Switzerland bring the FADP. Offering or monitoring in the EU adds GDPR. EU output adds the AI Act."],
          [Globe2, "Transfers Between the Two", "Mutual adequacy lets personal data move between Swiss and EU entities without transfer clauses. US routing breaks that comfort."],
          [FileText, "What Dual Compliance Includes", "Data map, impact assessment, annexed notices, representatives, breach playbook, decision notices, transfer checks."],
        ]} />
        <ChecklistPanel title="Questions to settle before launch in both markets" items={[
          "Where are the users: Switzerland, the EU, or both, and is targeting intentional?",
          "Who is controller and who is processor for training data, prompts, logs and outputs?",
          "Does any solely automated decision carry legal or considerable adverse effect?",
          "Has one impact assessment covered model risk with Swiss and EU annexes?",
          "Are representatives appointed in each market where the triggers are met?",
          "Which US or third-country model APIs receive personal data, under what transfer route?",
          "Who owns the Swiss high-risk breach test next to the 72 hour GDPR clock?",
          "Who carries personal FADP exposure, and have they seen the assessment?",
        ]} />
      </section>

      <section className="container section" id="budget">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">FREE WORKING HELPER</span>
          <h2>Fine Ceiling <span>Helper</span></h2>
          <p>See how the ceilings scale with turnover, and where the Swiss ceiling refuses to scale at all.</p>
        </div></div>
        <FineHelper />
      </section>

      <section className="container section" id="related" aria-label="Related guides">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">KEEP READING</span>
          <h2>Related <span>AI Services Guides</span></h2>
          <p>Compliance sits next to buying and building the service itself.</p>
        </div></div>
        <div className="tool-related-grid">
          <Link to="/ai-automation-services" className="glass hub-related-card"><Bot size={24} /><h3>AI Automation Services</h3><p>Providers compared by pilot cost, retainer, platforms and questions to ask before you sign.</p><span className="text-link">Compare providers <ArrowRight size={15} /></span></Link>
          <Link to="/tool-discovery-for-ai-agents" className="glass hub-related-card"><Compass size={24} /><h3>Tool Discovery for AI Agents</h3><p>How agents find and call tools, with registries, protocols and vendor lock-in checks.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
          <Link to="/ai-invoice-generator" className="glass hub-related-card"><Wallet size={24} /><h3>AI Invoice Generator</h3><p>Free and paid generators compared, with the record rules an AI draft must not invent.</p><span className="text-link">Compare generators <ArrowRight size={15} /></span></Link>
          <Link to="/international-seo-services" className="glass hub-related-card"><Globe2 size={24} /><h3>International SEO Services</h3><p>Multi-market structure, hreflang and localization compared by published cost.</p><span className="text-link">Compare markets <ArrowRight size={15} /></span></Link>
        </div>
      </section>

      <section className="container section hv-light hv-light-sky" id="faq" aria-label="Frequently asked questions">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">QUESTIONS, ANSWERED</span>
          <h2>Swiss FADP vs EU GDPR <span>FAQ</span></h2>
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
          <span className="eyebrow">ONE BASELINE, TWO ANNEXES</span>
          <h2>Swiss FADP vs EU GDPR<br /><span>AI Services Comparison</span></h2>
          <p>Build one privacy core, annex the Swiss and EU differences, run both breach tests, and name who carries the personal fine before launch.</p>
          <a href="#budget" className="button primary">Check Fine Ceilings <ArrowRight size={18} /></a>
          <div className="cta-orbit" aria-hidden="true" />
        </div>
        <DisclosureNote />
      </section>
      <MascotChat pageTitle="Swiss FADP vs EU GDPR AI Services Comparison" summary="Swiss FADP vs EU GDPR for AI services compared: fines, breach clocks, automated decisions, representatives, transfers and the EU AI Act layer." faqs={faqs} />
    </main>
  );
}
