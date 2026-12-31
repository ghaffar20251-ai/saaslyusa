import { createFileRoute, Link } from "@tanstack/react-router";
import { numericFieldProps, parseNumericField } from "@/lib/numeric-field";
import { NumericFieldNote } from "@/components/saasly/numeric-note";
import { useMemo, useState } from "react";
import {
  ArrowRight, BadgeCheck, ClipboardList, Compass, FileText, HeartPulse,
  MapPin, MessagesSquare, Scale, Search, ShieldCheck, Stethoscope,
  TriangleAlert, Wallet,
} from "lucide-react";
import { SampleHero } from "@/components/saasly/hero";
import { ImageBand } from "@/components/saasly/home-visuals";
import {
  BarChart, ChecklistPanel, FlowSteps, GradientCards, SplitPanel, VividCarousel,
} from "@/components/saasly/page-visuals";
import { MascotChat, PageTools } from "@/components/saasly/value-stack";
import { DisclosureNote } from "@/components/saasly/site";
import { breadcrumbSchema, faqSchema, jsonLdScript, pageHead } from "@/lib/catalog";

// Primary keyword: medical seo services. SaaSly USA does not sell medical
// SEO. Independent buying guide. Prices are named vendor and guide figures
// checked December 2026. Not legal advice.
const faqs = [
  { question: "What is medical SEO?", answer: "Medical SEO services help a practice appear when nearby patients search for a doctor, specialty, condition or procedure. The work covers Google Business Profile and listings, service and provider pages, medically reviewed content, reviews, technical fixes and measurement that respects patient privacy." },
  { question: "How much do medical SEO services cost?", answer: "Published figures disagree by scope. Intrepy lists starter SEO from $750 a month for solo physicians and $3,000 to $5,000 or more for multi physician practices. Coalition averages $1,000 for neighborhood local and $4,200 for regulated fields. WebFX puts local healthcare SEO at $300 to $2,000 a month." },
  { question: "What do medical SEO services include?", answer: "Local profile and citation cleanup, specialty and procedure pages, clinician bios, schema, fast mobile pages, review workflows, technical fixes, content with named medical review, and reporting on calls and booked patients. Tracking setup must be checked for patient data before launch." },
  { question: "What SEO services are available for the healthcare industry?", answer: "Local SEO for map results, service and condition page SEO, provider profile optimization, reputation and review management, technical SEO, content, digital PR and AI search visibility. Hospitals, groups and solo practices buy different mixes at different prices." },
  { question: "Is it worth paying for SEO services?", answer: "Yes when patients search for your specialty locally, your profiles and pages are weak, and new patient value covers the retainer. Count break even patients first. It is not worth it when capacity is full, tracking leaks patient data, or the seller guarantees rankings." },
  { question: "Can I do SEO on my own?", answer: "Partly. Claim and complete your Google Business Profile, keep name, address and phone consistent, ask every patient for a review the same neutral way, and keep service pages accurate. Technical fixes, content review and privacy safe tracking are where practices usually need help." },
  { question: "What is SEO in healthcare?", answer: "Search optimization held to a higher trust bar. Google weighs experience, expertise, authority and trust on medical pages, so named clinician review, accurate claims and clean listings matter more than volume of pages. Patient privacy rules shape tracking and review replies too." },
  { question: "How long do medical SEO services take?", answer: "Profile and listing fixes can show in weeks. Competitive specialty rankings and content programs usually need several months of steady work. Any seller promising a fixed ranking date is guessing, because Google says no one can guarantee a number one ranking." },
  { question: "How do I choose medical SEO services?", answer: "Ask who medically reviews content, which tracking tools touch patient data and who signs a business associate agreement, how reviews are collected, what monthly deliverables are counted, and whether you own the site, profiles, analytics and content if you leave." },
  { question: "What are the top healthcare SEO agencies in the US?", answer: "Names that recur in December 2026 lists include Intrepy Healthcare Marketing, Target Patients MD, Coalition Technologies, WebFX and SmartSites. Best depends on practice size and specialty. Compare published price, medical review process and ownership terms, not list position." },
  { question: "Can ChatGPT do SEO?", answer: "AI tools can draft outlines and summaries, but unchecked AI condition pages risk wrong medical claims and scaled content problems. A clinician must review patient facing content, and listings, reviews and tracking still need human ownership." },
  { question: "Is AI replacing SEO?", answer: "AI answers change where patients start, not whether accurate pages and profiles matter. Practices now need citable service pages, clean provider entities and strong local profiles so both Google and AI answers can name them correctly." },
  { question: "Can medical SEO violate HIPAA?", answer: "Yes. Tracking pixels on booking, intake or portal pages, forms sending patient details to ad platforms, and review replies confirming someone is a patient can all create risk. HHS guidance expects a business associate agreement when a vendor receives protected health information." },
  { question: "How do medical spa SEO services and medical SEO services compare?", answer: "Medical spa SEO targets elective, cash pay searches with heavy review and before and after content rules. General medical SEO covers insurance and referral driven specialties too. The privacy, review and claims checks apply to both." },
  { question: "What should a medical SEO report show?", answer: "Calls, form inquiries and booked new patients by service and location, profile actions, ranking movement for patient searches, work completed, and next month plan. Traffic and impressions alone do not prove the retainer paid." },
];

export const Route = createFileRoute("/medical-seo-services")({
  head: () => ({
    ...pageHead(
      "Medical SEO Services Cost and Companies 2027",
      "Medical SEO services compared by company and published cost, with HIPAA tracking, medical review, review and ownership checks before you hire.",
      "/medical-seo-services",
    ),
    scripts: [
      jsonLdScript(breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "SEO Services", path: "/category/seo-services" },
        { name: "Medical SEO Services", path: "/medical-seo-services" },
      ])),
      jsonLdScript(faqSchema(faqs)),
      jsonLdScript({
        "@context": "https://schema.org", "@type": "ItemList",
        name: "Medical SEO options by published price",
        itemListElement: [
          "Intrepy starter SEO from $750 a month for solo physicians, $3,000 to $5,000 or more multi physician",
          "Coalition Technologies averages $1,000 neighborhood local, $2,000 metro, $4,200 regulated fields",
          "WebFX local healthcare SEO $300 to $2,000 a month, retainers $1,500 to $5,000",
          "Target Patients MD healthcare only SEO, price on request",
          "Ahrefs survey agency average about $3,209 a month, local about $1,557",
        ].map((name, i) => ({ "@type": "ListItem", position: i + 1, name })),
      }),
    ],
  }),
  component: MedicalSeo,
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

function CostHelper() {
  const [retainerText, setRetainerText] = useState("1500"); const retainer = parseNumericField(retainerText, 100, 100000);
  const [profitText, setProfitText] = useState("300"); const profit = parseNumericField(profitText, 10, 100000);
  const [locationsText, setLocationsText] = useState("1"); const locations = parseNumericField(locationsText, 1, 100, { integer: true });
  const rows = useMemo(() => ({
    patients: Math.ceil(retainer / Math.max(1, profit)),
    yearly: retainer * 12,
    multi: retainer * locations,
  }), [retainer, profit, locations]);
  return (
    <div className="glass copy-widget">
      <h3 className="copy-widget-title">New Patient Break Even Helper</h3>
      <p>Enter a monthly retainer and the profit one new patient brings after care costs. The helper counts patients needed to cover the fee. It does not predict rankings or bookings.</p>
      <label>Monthly retainer ($)
        <input {...numericFieldProps(retainerText, setRetainerText)} /><NumericFieldNote text={retainerText} min={100} max={100000} />
      </label>
      <label>Profit per new patient ($)
        <input {...numericFieldProps(profitText, setProfitText)} /><NumericFieldNote text={profitText} min={10} max={100000} />
      </label>
      <label>Locations at this retainer
        <input {...numericFieldProps(locationsText, setLocationsText, { integer: true })} /><NumericFieldNote text={locationsText} min={1} max={100} integer />
      </label>
      <div className="hub-table-wrap">
        <table className="hub-table">
          <caption className="hub-table-caption">Your break even estimate</caption>
          <thead><tr><th>Line</th><th>Estimate</th></tr></thead>
          <tbody>
            <tr><td>New patients needed each month</td><td>{rows.patients}</td></tr>
            <tr><td>Retainer each year, one location</td><td>${rows.yearly.toLocaleString("en-US")}</td></tr>
            <tr><td>Monthly total across {locations} location{locations > 1 ? "s" : ""}</td><td>${rows.multi.toLocaleString("en-US")}</td></tr>
          </tbody>
        </table>
      </div>
      <p className="tool-note">Worked check: $1,500 a month at $300 profit a patient needs 5 new patients a month and costs $18,000 a year. Intrepy starter $750 needs 3 patients at the same profit. Coalition regulated average $4,200 needs 14.</p>
    </div>
  );
}

function MedicalSeo() {
  return (
    <main className="page-vivid">
      <SampleHero
        breadcrumb={<nav className="hub-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><ArrowRight size={12} aria-hidden="true" /><span aria-current="page">Medical SEO Services</span></nav>}
        eyebrow="Service Guide · 2027"
        title="Medical SEO Services"
        subcopy="Companies, published cost and the HIPAA tracking, medical review and ownership checks that decide whether patient growth is safe."
        primary={{ label: "Compare Companies", href: "#company" }}
        secondary={{ label: "Check Break Even", href: "#budget" }}
        trust={["Independent guide", "SaaSly USA does not sell medical SEO", "No affiliate links on this page"]}
        caption="Patients first, rankings second, privacy always."
        chip={{ label: "Prices checked", detail: "Named sources, Dec 2026" }}
      />
      <PageTools title="Medical SEO Services" summary="Medical SEO services compared by company and published cost, with HIPAA tracking, medical review, review and ownership checks before you hire." pdfHref="/pdf/medical-seo-services-guide.pdf" pdfLabel="Free PDF: Medical SEO Guide" />

      <section className="container section" aria-label="The short answer">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE SHORT ANSWER</span>
          <h2>What Are <span>Medical SEO Services?</span></h2>
          <p className="hub-direct-answer">
            Medical SEO services optimize a practice website, local
            listings and AI search visibility so nearby patients find
            the right doctor, specialty and procedure. Strong work
            pairs accurate profiles and medically reviewed pages with
            privacy safe tracking, lawful reviews and reporting on
            booked patients, not traffic alone.
           Published starters run from $750 a month for solo physicians to $4,200 average for regulated fields.</p>
        </div></div>
        <ImageBand
          src="/pages/medical-seo-services.webp"
          alt="Medical practice search dashboard with map pin, provider profile and patient booking panels"
          title="Found by patients, trusted on inspection"
          text="Map profile, provider pages and reviewed service content decide who gets the call."
          chips={["Accurate local profiles", "Named medical review", "Privacy safe tracking"]}
        />
        <nav className="hub-toc" aria-label="On this page">
          <a href="#company">Companies</a><a href="#cost">Cost</a>
          <a href="#included">What Is Included</a><a href="#privacy">HIPAA and Reviews</a>
          <a href="#choose">How to Choose</a><a href="#budget">Break Even Helper</a>
          <a href="#related">Related Guides</a><a href="#faq">FAQ</a>
        </nav>
        <div className="hub-problem-strip glass">
          <div><TriangleAlert size={22} /><strong>Guaranteed rankings</strong><span>Google says nobody can promise that.</span></div>
          <div><ShieldCheck size={22} /><strong>Pixels on patient pages</strong><span>Booking and intake data can leak.</span></div>
          <div><MessagesSquare size={22} /><strong>Review shortcuts</strong><span>Gating and fake reviews break rules.</span></div>
          <div><Wallet size={22} /><strong>Vendor owns assets</strong><span>Profiles and content held hostage.</span></div>
        </div>
      </section>

      <section className="container section hv-light hv-light-cream" id="company">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">COMPARE BEFORE YOU HIRE</span>
          <h2>Best <span>Medical SEO Services</span> Companies Compared</h2>
          <p>
            Healthcare only agencies sell specialty knowledge and
            compliance process. Larger general agencies sell scale.
            Compare published price, who medically reviews content,
            and ownership terms. SaaSly USA has not bought these
            services and earns nothing from naming them.
          </p>
        </div></div>
        <VividCarousel
          title="Medical SEO options on this page"
          caption="Published prices checked December 2026 from named vendor and guide sources. Confirm deliverables, medical review and tracking duties before you pay."
          items={[
            { name: "Intrepy Healthcare Marketing", tag: "From $750 a month solo", text: "Healthcare only. Multi physician retainers typically $3,000 to $5,000 or more." },
            { name: "Target Patients MD", tag: "Price on request", text: "Healthcare only SEO, provider profiles, directories and AI visibility reporting." },
            { name: "Coalition Technologies", tag: "Regulated average $4,200", text: "Published averages by campaign type, from $1,000 neighborhood local." },
            { name: "WebFX", tag: "Local $300 to $2,000", text: "Healthcare pricing guide ranges. Retainers $1,500 to $5,000 a month." },
            { name: "Weave", tag: "Platform plus SEO", text: "Patient communication platform with medical SEO positioning. Confirm scope split." },
            { name: "Harris Ambulatory Group", tag: "Practice focused", text: "Medical practice SEO pages. Confirm current price and deliverables in writing." },
            { name: "Focus Digital", tag: "Specialist list", text: "December 2026 list of medical SEO specialists. A list is a starting point, not proof." },
            { name: "Clutch Healthcare Directory", tag: "Compare budgets", text: "Directory for verified reviews and starting budgets across national firms." },
          ]}
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">Companies by published price and watch outs</caption>
            <thead><tr><th>Company</th><th>Published price</th><th>Strength</th><th>Watch out</th><th>Source and date</th></tr></thead>
            <tbody>
              <tr><td>Intrepy Healthcare Marketing</td><td>Solo from $750/mo; multi $3,000 to $5,000+/mo</td><td>Healthcare only, price printed</td><td>Directory minimum reads $10,000 a project</td><td>Vendor page reads, Dec 2026</td></tr>
              <tr><td>Coalition Technologies</td><td>Averages $1,000 local; $4,200 regulated</td><td>Scale, web plus SEO</td><td>Averages are not quotes</td><td>Vendor pricing, checked, Dec 2026</td></tr>
              <tr><td>WebFX</td><td>Local $300 to $2,000/mo; retainers $1,500 to $5,000</td><td>Published healthcare ranges</td><td>Guide range, scope decides</td><td>WebFX guide, Dec 2026</td></tr>
              <tr><td>Target Patients MD</td><td>Not printed</td><td>Healthcare only, cost per patient reporting</td><td>No price to test until scoping</td><td>Vendor service page, Dec 2026</td></tr>
              <tr><td>Ahrefs survey benchmark</td><td>Agency average about $3,209/mo</td><td>439 provider survey context</td><td>All industries, self reported</td><td>Ahrefs survey, read Dec 2026</td></tr>
            </tbody>
          </table>
        </div>
        <InlineQuestions items={[
          { question: "How much do medical SEO services cost?", answer: "Solo starter from $750 a month at Intrepy. Regulated average $4,200 at Coalition. Scope decides." },
          { question: "What are the top healthcare SEO agencies in the US?", answer: "Intrepy, Target Patients MD, Coalition and WebFX recur in lists. Fit beats list position." },
          { question: "Is it worth paying for SEO services?", answer: "Yes when break even patients are realistic and privacy checks pass. Count patients first." },
        ]} />
      </section>

      <section className="container section" id="cost">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">SOURCED COSTS</span>
          <h2>How Much Do <span>Medical SEO Services</span> Cost?</h2>
          <p>
            Practice size, specialty competition, locations and
            content review decide price. A solo practice buying local
            upkeep and a multi location group buying procedure pages
            are not buying the same service, whatever the label says.
          </p>
        </div></div>
        <BarChart
          title="Published monthly figures checked December 2026"
          note="Monthly dollars, named sources"
          rows={[
            { label: "Intrepy solo starter", value: 750, display: "$750" },
            { label: "Coalition neighborhood local average", value: 1000, display: "$1,000" },
            { label: "Ahrefs local average", value: 1557, display: "$1,557" },
            { label: "Ahrefs agency average", value: 3209, display: "$3,209" },
            { label: "Coalition regulated average", value: 4200, display: "$4,200" },
          ]}
          caption="Vendor and survey figures, not quotes. Published sources differ because scope, specialty, locations and medical review differ."
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">What published sources say, with disagreement shown</caption>
            <thead><tr><th>Source</th><th>Figure</th><th>What it means</th></tr></thead>
            <tbody>
              <tr><td>Intrepy vendor page, Dec 2026</td><td>Solo from $750/mo; multi $3,000 to $5,000+/mo</td><td>Starter floor, larger practices pay more</td></tr>
              <tr><td>Coalition pricing, Dec 2026</td><td>Local $1,000; metro $2,000; regulated $4,200 averages</td><td>Medical sits in regulated pricing</td></tr>
              <tr><td>WebFX healthcare guide, Dec 2026</td><td>Local $300 to $2,000/mo; retainers $1,500 to $5,000</td><td>Hourly $100 to $300, projects $5,000 to $30,000</td></tr>
              <tr><td>Ahrefs survey, 439 providers</td><td>Agency average about $3,209/mo; local $1,557</td><td>All industry benchmark, not medical quote</td></tr>
              <tr><td>Target Patients MD, Dec 2026</td><td>Price not printed</td><td>Judged on cost per new patient instead</td></tr>
            </tbody>
          </table>
        </div>
        <p className="copy-body">
          Affordable medical seo services usually means narrower
          scope: one location, profile and listing upkeep, core
          service pages, review workflow. Medical industry seo
          services for hospitals and groups add service line pages,
          provider mapping and governance. Cheap quotes with no
          medical review and no tracking audit are not cheaper.
          They are unfinished.
        </p>
        <InlineQuestions items={[
          { question: "What do medical SEO services include?", answer: "Profiles, listings, service pages, clinician bios, schema, reviews, technical fixes and patient reporting." },
          { question: "Can I do SEO on my own?", answer: "Profiles, consistency and neutral review asks, yes. Technical and privacy work usually needs help." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="included">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE PLAYBOOK</span>
          <h2>What Do <span>Medical SEO Services</span> Include?</h2>
          <p>
            Google local results rest on relevance, distance and
            prominence, and there is no way to pay for a better local
            ranking. Medical practice local seo services therefore
            earn relevance with accurate profiles and pages, and
            prominence with honest reviews and listings.
          </p>
        </div></div>
        <GradientCards cols={4} items={[
          [MapPin, "Local Profiles and Listings", "Google Business Profile, Zocdoc, Healthgrades and citations with one accurate name, address and phone."],
          [Stethoscope, "Service and Provider Pages", "One page per specialty, procedure and clinician, with credentials patients can verify."],
          [FileText, "Medically Reviewed Content", "Condition and treatment pages checked by a named clinician before they go live."],
          [ClipboardList, "Reviews and Reporting", "Neutral review asks, safe replies, and monthly calls and booked patients by service."],
        ]} />
        <SplitPanel
          goodTitle="Medical SEO that can launch"
          good={["Real practice name, no keyword stuffing", "Solo profile shared, group profiles per rules", "Clinician reviews patient content", "Tracking audited before tags go live", "You own site, profiles and analytics"]}
          badTitle="Medical SEO that creates risk"
          bad={["Guaranteed number one rankings", "Fake, gated or paid positive reviews", "Pixels on booking and portal pages", "Mass AI pages with no medical review", "Vendor owns domain and profiles"]}
        />
      </section>

      <section className="container section" id="privacy">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">PRIVACY AND TRUST</span>
          <h2>HIPAA Tracking, Reviews and <span>Medical Accuracy</span></h2>
          <p>
            This is general information, not legal advice. HHS
            guidance treats tracking vendors that receive protected
            health information as business associates who generally
            need a signed agreement. Authenticated portal pages carry
            the highest risk. Review replies must never confirm
            someone is a patient or mention treatment.
          </p>
        </div></div>
        <div className="hub-two-cards copy-gap">
          <article className="glass hub-check-card">
            <h3>Tracking Needs a Named Owner</h3>
            <p>List every script on booking, intake, chat and portal pages, what it receives, and which vendor signs a business associate agreement. A cookie banner is not patient authorization. When in doubt, keep ad pixels off patient pages.</p>
          </article>
          <article className="glass hub-check-card">
            <h3>Reviews Have Three Rule Sets</h3>
            <p>Google bans selective solicitation and incentives. The FTC review rule bans fake and AI generated reviews and sentiment conditioned pay. HIPAA limits what replies may reveal. Ask every patient the same neutral way.</p>
          </article>
        </div>
        <FlowSteps
          title="A safe first ninety days"
          note="Accuracy and privacy before scale"
          steps={[
            [Search, "Audit", "Profiles, pages, tracking, reviews"],
            [MapPin, "Local foundation", "Categories, listings, provider data"],
            [HeartPulse, "Reviewed pages", "Services and conditions checked"],
            [MessagesSquare, "Review workflow", "Neutral asks, safe replies"],
            [BadgeCheck, "Patient reporting", "Calls and bookings by service"],
          ]}
          caption="A practice earns more pages and locations with accurate, reviewed, privacy safe results."
        />
        <InlineQuestions items={[
          { question: "Can medical SEO violate HIPAA?", answer: "Yes, through tracking, forms and review replies. Audit tools and agreements before launch." },
          { question: "Is AI replacing SEO?", answer: "No. AI answers raise the value of accurate profiles and citable reviewed pages." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-cream" id="choose">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">CHOOSE WELL</span>
          <h2>How to Choose <span>Medical SEO Services</span></h2>
          <p>
            Ask every healthcare SEO agency the same questions and
            compare written answers. Medical spa seo services need
            the same checks, plus elective claims discipline. Walk
            away from guarantees and screenshot only reporting.
          </p>
        </div></div>
        <ChecklistPanel title="Questions to ask before you hire" items={[
          "Who medically reviews condition and procedure content, by name and credential?",
          "Which tracking tools touch patient data, and who signs a business associate agreement?",
          "How are reviews collected, and may I see the exact ask patients receive?",
          "What monthly deliverables are counted: pages, listings, links, fixes?",
          "Do I own the domain, website, profiles, analytics and content at exit?",
          "How do you report calls and booked new patients by service and location?",
          "What is the written price, minimum term and cancellation route?",
          "Which similar specialty practices may I speak to as references?",
        ]} />
        <GradientCards cols={3} items={[
          [Compass, "Healthcare SEO Agency", "Compare medical review and privacy process first, published price second, list rank last."],
          [Scale, "Medical Industry SEO", "Groups and hospitals need service line governance, provider mapping and location rules."],
          [Wallet, "Medical Spa SEO", "Elective searches reward reviews and clear pricing, with strict claims and photo consent."],
        ]} />
      </section>

      <section className="container section" id="budget">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">FREE WORKING HELPER</span>
          <h2>Medical SEO <span>Break Even Helper</span></h2>
          <p>Match the retainer to new patient profit before you talk to a company.</p>
        </div></div>
        <CostHelper />
      </section>

      <section className="container section" id="related" aria-label="Related guides">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">KEEP READING</span>
          <h2>Related <span>SEO Service Guides</span></h2>
          <p>Compare local, affordable and consultant routes next.</p>
        </div></div>
        <div className="tool-related-grid">
          <Link to="/local-seo-services-near-me" className="glass hub-related-card"><MapPin size={24} /><h3>Local SEO Services Near Me</h3><p>Map pack services compared by cost, scope and ownership.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
          <Link to="/affordable-seo-services-for-small-business" className="glass hub-related-card"><Wallet size={24} /><h3>Affordable SEO for Small Business</h3><p>Small budget routes with break even math and red flags.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
          <Link to="/seo-consultant-services" className="glass hub-related-card"><Compass size={24} /><h3>SEO Consultant Services</h3><p>Consultant, agency and fractional routes compared by cost.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
          <Link to="/healthcare-software-development-services" className="glass hub-related-card"><HeartPulse size={24} /><h3>Healthcare Software Development</h3><p>HIPAA, FHIR and FDA checks for healthcare builds.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
        </div>
      </section>

      <section className="container section hv-light hv-light-sky" id="faq" aria-label="Frequently asked questions">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">QUESTIONS, ANSWERED</span>
          <h2>Medical SEO Services <span>FAQ</span></h2>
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
          <span className="eyebrow">FOUND, TRUSTED, BOOKED</span>
          <h2>Medical SEO Services<br /><span>Company, Cost and Safety Comparison</span></h2>
          <p>Start with accurate profiles and reviewed pages, audit tracking, and count booked patients.</p>
          <a href="#budget" className="button primary">Check Break Even <ArrowRight size={18} /></a>
          <div className="cta-orbit" aria-hidden="true" />
        </div>
        <DisclosureNote />
      </section>
      <MascotChat pageTitle="Medical SEO Services" summary="Medical SEO services compared by company and published cost, with HIPAA tracking, medical review, review and ownership checks before you hire." faqs={faqs} />
    </main>
  );
}
