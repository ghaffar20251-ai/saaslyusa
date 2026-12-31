import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowRight, BadgeCheck, Briefcase, Calculator, ClipboardList, Coins, FileText, Gauge, GraduationCap, LayoutTemplate, MousePointerClick, Scale, ShieldCheck, TriangleAlert, Users } from "lucide-react";
import { SampleHero } from "@/components/saasly/hero";
import { ImageBand } from "@/components/saasly/home-visuals";
import { BarChart, ChecklistPanel, FlowSteps, GradientCards, SplitPanel, VividCarousel } from "@/components/saasly/page-visuals";
import { MascotChat, PageTools } from "@/components/saasly/value-stack";
import { DisclosureNote } from "@/components/saasly/site";
import { breadcrumbSchema, faqSchema, jsonLdScript, pageHead } from "@/lib/catalog";

// Primary keyword: one pager template. HubSpot and Visme pages opened,
// prices from named December 2026 sources with price differences shown,
// checked Dec 30, 2026. No figure taken from a search summary.
const faqs = [
  { question: "What is a one pager template?", answer: "A one pager template is a ready made single page layout that summarizes a business, product, project or topic so a busy reader gets the point without a presenter. The usual spine is a headline, a short overview, the problem, the solution, three to five benefits, proof, and one call to action with contact details. You replace the placeholder text, keep the structure, and export it as a PDF." },
  { question: "Is a one pager template free?", answer: "Yes, genuinely free options exist. HubSpot offers its nine section business one pager in Google Docs, Word and PDF at no cost, and Canva, Visme and Figma all have free plans with one page templates. The catch is limits: some free plans watermark exports, block downloads or lock the best designs behind a paid plan, so test the export before you build your page." },
  { question: "What should a business one pager include?", answer: "HubSpot nine section version covers company overview, product or service, target market, value proposition, business model, key team members, achievements, financial summary and contact information. Visme business version is shorter: headline, mission, problem, solution, value proposition, social proof, call to action and contact. Pick the shorter spine for sales, the nine sections for investors." },
  { question: "How many words fit on a one pager?", answer: "For a business or startup one pager, about 300 to 450 words plus one small chart or proof strip is the practical target. That keeps body text near 10 to 11 point with generous margins. Near 900 words forces tiny type that readers abandon on a phone. Use the builder above: it counts your words and flags when the page is over budget." },
  { question: "What size is a one pager template?", answer: "In the United States use US Letter, 8.5 by 11 inches, which is 93.5 square inches. In most other regions use A4, 210 by 297 millimeters. If you sell in both, make one version per size rather than stretching one file, because margins and line breaks shift. Keep at least 0.75 inch margins if the page will be printed." },
  { question: "One pager template Word, PDF or PowerPoint: which format?", answer: "Edit in Word, Google Docs or Slides, then send a PDF so layout, fonts and page breaks cannot move. Word suits text heavy business pages, PowerPoint or Google Slides suit visual sales sheets, and Canva or Figma suit designed pages. The file you send should almost always be the PDF, never the editable original." },
  { question: "How do I make a one pager in Canva?", answer: "Search Canva one page templates, pick a free layout that matches your job, replace the headline, problem, solution, benefits and proof with your own words, set your brand colors and one or two fonts, then download as PDF. Watch for Pro marked elements: they need a paid plan or they export with a watermark." },
  { question: "What is a one pager template for students?", answer: "A student one pager summarizes a book, topic or project on one page: title, key ideas or quotations, analysis, visuals and a conclusion, often with a decorative border. It is a school assignment format, not a business pitch, so the sections differ. Search results mix both intents, which is why this page separates them." },
  { question: "What is a one pager template for a project?", answer: "A project one pager gives stakeholders the snapshot: project title and goal, scope, timeline and milestones, team roles, budget summary and success metrics. Visme lists exactly those elements for project pages. It replaces status meetings when it is dated, owned by one person and refreshed when milestones move." },
  { question: "How is a one pager different from a pitch deck or business plan?", answer: "Length and job. A one pager is one page and about two minutes of reading, used for forwards, cold outreach and leave behinds. A pitch deck is a presented story of ten or more slides. A business plan is the full operating document. The one pager earns the meeting; the other two support it." },
  { question: "Why does my one pager look crowded?", answer: "Too many words, too many font sizes and margins squeezed to fit. The fix is editorial, not cosmetic: cut to one ask, three to five benefits, one proof strip, one typeface in about three sizes, and white space between sections. If content only fits at 8 point, the content is too long, not the page too small." },
  { question: "What makes a good one pager headline?", answer: "A headline that states the outcome for a named reader, not a clever theme or your company name alone. Name who it helps and what changes for them in one line, then let the overview sentence explain how. Readers decide in seconds whether the page is for them, and the headline makes that decision." },
  { question: "Should a one pager include pricing?", answer: "For a sales one pager, yes if you share pricing publicly: a small packages strip saves a round of emails. For an investor one pager, show business model and traction instead of price lists. For a company overview, pricing usually stays out. Whatever you print, date the page so old prices do not circulate." },
  { question: "Can I use a one pager template for a startup pitch?", answer: "Yes, it is a standard early stage document: one line pitch, problem, solution, market, business model, traction, team and the ask, in 300 to 450 words. Put traction high on the page, state the exact amount you are raising and what it buys, and refresh the numbers before every send." },
  { question: "Is this one pager template builder free?", answer: "Yes. The builder on this page is free, needs no signup and runs in your browser. Fill the six sections, watch the word count and fit verdict, then copy the outline into Word, Google Docs, Canva or Slides and export a PDF. The free PDF guide carries the same outline and checklist." },
];

export const Route = createFileRoute("/one-pager-template")({
  head: () => ({
    ...pageHead(
      "One Pager Template: Free Outline 2027",
      "Use this free one pager template outline and builder for business, sales, startup, project and student pages, with formats and word budget.",
      "/one-pager-template",
    ),
    scripts: [
      jsonLdScript(breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Calculators and Templates", path: "/" },
        { name: "One Pager Template", path: "/one-pager-template" },
      ])),
      jsonLdScript(faqSchema(faqs)),
      jsonLdScript({
        "@context": "https://schema.org", "@type": "WebApplication",
        name: "One Pager Template Builder",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Any",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        description: "Free one pager template builder with section outline, word count and fit verdict for business, sales, startup and project pages.",
      }),
    ],
  }),
  component: OnePagerTemplate,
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

function words(s: string) { return s.trim() ? s.trim().split(/\s+/).length : 0; }

function Builder() {
  const [f, setF] = useState({
    headline: "Reporting software for small agencies that saves 5 hours a week",
    problem: "Agency owners rebuild client reports by hand every month. The work eats billable time and errors slip into numbers clients trust.",
    solution: "One dashboard pulls ads, analytics and calls into a client ready report. Connect accounts once, schedule the send, review in minutes.",
    benefits: "Saves 5 hours per client each month\nNo spreadsheet copy and paste errors\nWhite label PDF clients actually open",
    proof: "42 agencies use it weekly. Average report time fell from 3 hours to 20 minutes in the first month.",
    cta: "Book a 15 minute demo: hello@example.com",
  });
  const [copied, setCopied] = useState<"idle" | "done" | "failed">("idle");
  const total = useMemo(() => Object.values(f).reduce((a, v) => a + words(v), 0), [f]);
  const verdict = total === 0 ? "Nothing written yet: add the sections above" : total <= 250 ? "Room to add proof or a small chart" : total <= 450 ? "Fits one page comfortably" : total <= 600 ? "Tight: cut before you shrink fonts" : "Over budget: this will not fit one readable page";
  const outline = `ONE PAGER\nHeadline: ${f.headline}\nProblem: ${f.problem}\nSolution: ${f.solution}\nKey benefits:\n${f.benefits.split("\n").map((b) => b.trim()).filter(Boolean).map((b) => "- " + b).join("\n")}\nProof: ${f.proof}\nCall to action: ${f.cta}`;
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => { setF({ ...f, [k]: e.target.value }); setCopied("idle"); };
  return (
    <div className="glass copy-widget">
      <h3 className="copy-widget-title">One Pager Template Builder</h3>
      <p>Write plain text first, design second. Target 300 to 450 words total. The example below is 97 words, so it leaves room for a chart and contact block.</p>
      <label>Headline, outcome for a named reader<input value={f.headline} onChange={set("headline")} maxLength={200} /></label>
      <label>Problem, two or three sentences<textarea rows={3} value={f.problem} onChange={set("problem")} maxLength={2000} /></label>
      <label>Solution, how it works<textarea rows={3} value={f.solution} onChange={set("solution")} maxLength={2000} /></label>
      <label>Key benefits, one per line, three to five<textarea rows={3} value={f.benefits} onChange={set("benefits")} maxLength={2000} /></label>
      <label>Proof, numbers, logos or a short quote<textarea rows={2} value={f.proof} onChange={set("proof")} maxLength={2000} /></label>
      <label>Call to action and contact<input value={f.cta} onChange={set("cta")} maxLength={200} /></label>
      <div className="hub-table-wrap">
        <table className="hub-table">
          <caption className="hub-table-caption">Your one pager fit check</caption>
          <thead><tr><th>Words</th><th>Target</th><th>Reading time</th><th>Verdict</th></tr></thead>
          <tbody><tr><td>{total}</td><td>300 to 450</td><td>{total === 0 ? "0 seconds" : `About ${Math.max(1, Math.round(total / 200 * 60))} seconds`}</td><td>{verdict}</td></tr></tbody>
        </table>
      </div>
      <button type="button" className="button primary" onClick={async () => { try { await navigator.clipboard.writeText(outline); setCopied("done"); } catch { setCopied("failed"); } }}>
        {copied === "done" ? "Outline Copied" : "Copy the Outline"}
      </button>
      {copied === "failed" ? <p className="numeric-note numeric-note-block" role="alert">Copying was blocked by the browser. Select the sections above and copy them manually.</p> : null}
      <p className="tool-note">Worked check: the example sections count 11 + 21 + 21 + 19 + 19 + 6 = 97 words before edits, and the builder recounts live as you type. Paste the outline into Word, Google Docs, Canva or Slides, then export PDF.</p>
    </div>
  );
}

function OnePagerTemplate() {
  return (
    <main className="page-vivid">
      <SampleHero
        breadcrumb={<nav className="hub-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><ArrowRight size={12} aria-hidden="true" /><span aria-current="page">One Pager Template</span></nav>}
        eyebrow="Template Guide · 2027"
        title="One Pager Template"
        subcopy="A free one pager template outline and builder for business, sales, startup, project and student pages, with the word budget, formats and free versus paid tools compared honestly."
        primary={{ label: "Build My One Pager", href: "#builder" }}
        secondary={{ label: "Compare Free Tools", href: "#tools" }}
        trust={["Free, no signup", "Copy paste outline", "Word budget checked"]}
        caption="One page, one reader, one next step. Everything else is a follow up document."
        chip={{ label: "Templates checked", detail: "HubSpot and Visme, Dec 30, 2026" }}
      />
      <PageTools title="One Pager Template" summary="Use this free one pager template outline and builder for business, sales, startup, project and student pages, with formats and word budget." pdfHref="/pdf/one-pager-template-guide.pdf" pdfLabel="Free PDF: One Pager Guide" />

      <section className="container section" aria-label="The short answer">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE SHORT ANSWER</span>
          <h2>What Is a <span>One Pager Template?</span></h2>
          <p className="hub-direct-answer">
            A one pager template is a ready made single page layout
            that summarizes a business, product, project or topic
            for a busy reader. The spine is a headline, short
            overview, problem, solution, three to five benefits,
            proof, and one call to action with contact details.
            Free versions exist in Word, Google Docs, PDF,
            PowerPoint and Canva. Keep it near 300 to 450 words
            and send it as a PDF.
          </p>
        </div></div>
        <ImageBand
          src="/pages/one-pager-template.webp"
          alt="Single page document with colored sections and a call to action button in twilight light"
          title="One page that earns the meeting"
          text="Headline, problem, solution, benefits, proof, next step. If a section does not serve the one ask, it belongs in a follow up document."
          chips={["300 to 450 words", "US Letter or A4", "Send PDF, edit anywhere"]}
        />
        <nav className="hub-toc" aria-label="On this page">
          <a href="#builder">Builder</a><a href="#sections">Sections</a>
          <a href="#types">Types</a><a href="#examples">Examples</a>
          <a href="#formats">Formats</a><a href="#tools">Free Tools</a>
          <a href="#design">Design Rules</a><a href="#students">Students</a>
          <a href="#mistakes">Mistakes</a><a href="#related">Related Guides</a>
          <a href="#faq">FAQ</a>
        </nav>
        <div className="hub-problem-strip glass">
          <div><FileText size={22} /><strong>Too much text</strong><span>900 words at 8 point gets closed, not read.</span></div>
          <div><MousePointerClick size={22} /><strong>Multiple asks</strong><span>One page, one next step, or no step taken.</span></div>
          <div><TriangleAlert size={22} /><strong>Free plan traps</strong><span>Watermarks and blocked downloads hide in free tiers.</span></div>
          <div><Users size={22} /><strong>Wrong reader</strong><span>Student, sales and investor pages are different jobs.</span></div>
        </div>
      </section>

      <section className="container section hv-light hv-light-cream" id="builder">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">FREE WORKING BUILDER</span>
          <h2>Free <span>One Pager Template</span> Builder</h2>
          <p>
            Draft the words before touching a design tool. Weak
            logic is easier to see in plain text, and a layout
            cannot rescue a page with three asks and no proof.
            When the verdict says it fits, copy the outline into
            your editor of choice.
          </p>
        </div></div>
        <Builder />
        <InlineQuestions items={[
          { question: "Is a one pager template free?", answer: "Yes. HubSpot nine section template is free in Google Docs, Word and PDF, and Canva, Visme and Figma have free plans. Test the export for watermarks first." },
          { question: "How many words fit on a one pager?", answer: "About 300 to 450 words plus one small chart. Near 900 words forces tiny type readers abandon on phones." },
          { question: "What size is a one pager template?", answer: "US Letter 8.5 by 11 inches in the United States, A4 210 by 297 millimeters elsewhere. Make one version per size." },
        ]} />
      </section>

      <section className="container section" id="sections">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE SPINE, SECTION BY SECTION</span>
          <h2>Business One Pager Template <span>Sections</span></h2>
          <p>
            HubSpot investor version has nine sections: company
            overview, product or service, target market, value
            proposition, business model, key team members,
            achievements, financial summary and contact. Visme
            sales version is shorter: headline, mission, problem,
            solution, value proposition, social proof, call to
            action and contact. Both agree on the order: reader
            problem before your features.
          </p>
        </div></div>
        <GradientCards cols={4} items={[
          [LayoutTemplate, "Headline and overview", "Name, logo and a one line outcome for a named reader, then two or three sentences on what you do and why it exists."],
          [TriangleAlert, "Problem", "The specific pain, quantified where you can. Readers cannot judge a solution until they believe the problem is expensive."],
          [BadgeCheck, "Solution and benefits", "How it works in two sentences, then three to five benefits tied to results, not a feature laundry list."],
          [MousePointerClick, "Proof and call to action", "One to three numbers, logos or a short quote high on the page, then one next step with a name and contact details."],
        ]} />
        <div className="hub-two-cards copy-gap">
          <article className="glass hub-check-card">
            <h3>Word Budget That Fits</h3>
            <p>Header and one liner 15 to 25 words, problem 40 to 60, solution 40 to 60, benefits 45 to 75, proof 40 to 60, market and model 50 to 70 where needed, call to action under 15. The parts sum to roughly 245 to 365 words before headings, leaving room for one chart inside the 300 to 450 target.</p>
          </article>
          <article className="glass hub-check-card">
            <h3>Copy Paste Outline</h3>
            <p>Headline. Overview. Problem. Solution. Key benefits, three to five bullets. Target market and business model. Traction or proof. Team, if investors read it. Call to action and contact. Delete any section your reader does not need; a sales sheet rarely needs team bios.</p>
          </article>
        </div>
      </section>

      <section className="container section hv-light hv-light-sky" id="types">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">PICK BY JOB, NOT BY LOOKS</span>
          <h2>One Pager Template <span>for Small Business, Startup and Project</span></h2>
          <p>
            The same spine bends by audience. A small business
            sales sheet leads with outcome and price. A startup
            page leads with traction and the ask. A project page
            leads with goal, timeline and owner. A student page
            is a different assignment entirely.
          </p>
        </div></div>
        <VividCarousel
          title="One pager types by job"
          caption="Section lists follow HubSpot and Visme templates checked Dec 30, 2026."
          items={[
            { name: "Business one pager", tag: "9 sections", text: "Overview, product, target market, value proposition, business model, team, achievements, financials, contact. HubSpot free template." },
            { name: "Sales one pager", tag: "Leave behind", text: "Outcome headline, buyer problem, solution, three benefits, proof strip, pricing if public, one next step with contact." },
            { name: "Startup one pager", tag: "300 to 450 words", text: "One line pitch, problem, solution, market, business model, traction high on the page, team, exact fundraising ask." },
            { name: "Product one pager", tag: "Sell sheet", text: "Product name and image, key features, target audience, problem and solution, pricing and packaging, call to action." },
            { name: "Project one pager", tag: "Stakeholder snapshot", text: "Title and goal, scope, timeline and milestones, team roles, budget summary, success metrics. Date it and own it." },
            { name: "Student one pager", tag: "School format", text: "Title, key ideas or quotations, analysis, visuals and conclusion, often with a border. Not a business pitch." },
          ]}
        />
        <InlineQuestions items={[
          { question: "What should a business one pager include?", answer: "HubSpot nine sections for investors, or the shorter Visme spine for sales: headline, mission, problem, solution, value, proof, call to action, contact." },
          { question: "Can I use a one pager template for a startup pitch?", answer: "Yes. One line pitch, problem, solution, market, model, traction, team and the exact ask, in 300 to 450 words." },
        ]} />
      </section>

      <section className="container section" id="examples">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">SEE THE SHAPE WORKING</span>
          <h2>One Pager Template <span>Examples</span></h2>
          <p>
            Zapier collects 18 one pager examples and templates,
            Visme shows 18 designed templates, and Canva and
            Figma galleries show hundreds. Study the order, not
            the decoration: every strong example puts the reader
            outcome first and proof before the ask.
          </p>
        </div></div>
        <BarChart
          title="Where the words go on a 350 word one pager"
          note="Example word budget, words per section"
          rows={[
            { label: "Headline and overview", value: 40, display: "40" },
            { label: "Problem", value: 55, display: "55" },
            { label: "Solution", value: 55, display: "55" },
            { label: "Benefits", value: 70, display: "70" },
            { label: "Proof and traction", value: 60, display: "60" },
            { label: "Market and model", value: 55, display: "55" },
            { label: "Call to action", value: 15, display: "15" },
          ]}
          caption="Example only: 40 + 55 + 55 + 70 + 60 + 55 + 15 = 350 words, inside the 300 to 450 target with room for headings and one chart."
        />
      </section>

      <section className="container section hv-light hv-light-cream" id="formats">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">EDIT ANYWHERE, SEND PDF</span>
          <h2>One Pager Template <span>Word, PDF, PowerPoint and Google Docs</span></h2>
          <p>
            Format follows the job. Word and Google Docs handle
            text heavy business pages and easy team edits.
            PowerPoint and Google Slides handle visual sales
            sheets. Canva and Figma handle designed pages.
            Template.net lists Word, PDF, PSD, Apple Pages,
            Publisher and Illustrator versions. Whatever you edit
            in, export and send the PDF.
          </p>
        </div></div>
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">Format chooser, based on HubSpot, Visme, Canva, Figma and Template.net offerings checked Dec 30, 2026</caption>
            <thead><tr><th>Format</th><th>Best for</th><th>Watch out</th></tr></thead>
            <tbody>
              <tr><td>Word or Google Docs</td><td>Business and investor pages, team editing</td><td>Layout drifts between machines; send PDF</td></tr>
              <tr><td>PowerPoint or Slides</td><td>Visual sales sheets, one slide leave behind</td><td>Text boxes overflow quietly; proof at 100 percent</td></tr>
              <tr><td>Canva</td><td>Designed pages without a designer</td><td>Pro elements watermark on free exports</td></tr>
              <tr><td>Figma</td><td>Teams already designing in Figma</td><td>Design system tool, not template first</td></tr>
              <tr><td>PDF</td><td>Sending, printing, attaching to email</td><td>Not editable; keep the source file dated</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="container section" id="tools">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">SOURCED, WITH PRICE DIFFERENCES SHOWN</span>
          <h2>Best One Pager Template <span>Tools, Free and Paid</span></h2>
          <p>
            Every major tool has a free route, so paid plans buy
            brand kits, premium templates and clean exports, not
            the page itself. Prices below are December 2026 vendor prices, and
            published prices differ on Canva, so both figures are
            printed. Check the vendor
            page on the day you subscribe.
          </p>
        </div></div>
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">Free and paid one pager routes, named sources checked Dec 30, 2026. Prices change; vendor page wins.</caption>
            <thead><tr><th>Tool</th><th>Free route</th><th>Cheapest paid step</th><th>Source and date</th></tr></thead>
            <tbody>
              <tr><td>HubSpot template</td><td>Free, Google Docs, Word, PDF</td><td>None needed</td><td>HubSpot template page, Dec 30, 2026</td></tr>
              <tr><td>Canva</td><td>Free plan, many one page layouts</td><td>Pro $15/mo or $120/yr; other published prices $18/mo or $144/yr</td><td>kikomono Dec 4, 2026; mostly.so Dec 1, 2026</td></tr>
              <tr><td>Visme</td><td>Basic free, branding and export limits reported</td><td>Starter $12.25/mo billed yearly, $147/yr</td><td>December 2026 published prices</td></tr>
              <tr><td>Figma</td><td>Starter free, community templates</td><td>Professional Full seat $16/mo</td><td>December 2026 published prices</td></tr>
            </tbody>
          </table>
        </div>
        <SplitPanel
          goodTitle="Free is enough when"
          good={["One page, edited once or twice a year", "Plain business layout in Word or Docs", "Free Canva layout with no Pro elements", "PDF export tested before you design", "No brand kit or team permissions needed"]}
          badTitle="Pay or switch when"
          bad={["Watermark appears on the export", "Downloads blocked on the free plan", "Brand kit and locked team template needed", "Premium template is the one you want", "Monthly pages for sales or investors"]}
        />
        <InlineQuestions items={[
          { question: "How do I make a one pager in Canva?", answer: "Pick a free one page layout, replace headline, problem, solution, benefits and proof, set brand colors and fonts, download PDF. Avoid Pro marked elements on free." },
          { question: "One pager template Word, PDF or PowerPoint: which format?", answer: "Edit in Word, Docs or Slides for the job, then send PDF so layout cannot move. Visual sheets suit Slides, text pages suit Docs." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="design">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">POLISH RULES THAT MATTER</span>
          <h2>One Pager Template <span>Design Rules</span></h2>
          <p>
            White space is confidence. A packed page signals you
            could not prioritize; a page with margins and
            breathing room signals you know what matters. One
            typeface, about three sizes, one or two fonts at
            most, and a single accent color used sparingly.
          </p>
        </div></div>
        <FlowSteps
          title="From outline to sent PDF in five steps"
          note="About 30 minutes once the words exist"
          steps={[
            [ClipboardList, "Write plain text", "Six sections, word budget checked"],
            [LayoutTemplate, "Pick the layout", "Free template matched to the job"],
            [FileText, "Pour and trim", "Cut words, never shrink margins"],
            [ShieldCheck, "Proof three ways", "Phone, print, ten second stranger test"],
            [MousePointerClick, "Export and date", "PDF named for the reader, footer dated"],
          ]}
          caption="Refresh traction and pricing before every send; a stale one pager quietly undermines the pitch."
        />
      </section>

      <section className="container section" id="students">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE OTHER INTENT</span>
          <h2>One Pager Template <span>for Students</span></h2>
          <p>
            School one pagers summarize a book or topic: title,
            key ideas or quotations around a border, analysis in
            the middle, visuals that earn their space, and a
            conclusion in your own words. Teachers grade
            understanding, not decoration, so every image should
            point at an idea from the text. Business templates
            will not fit this assignment, and student templates
            will not pitch a company.
          </p>
        </div></div>
        <GradientCards cols={3} items={[
          [GraduationCap, "Book report one pager", "Title and author, three key quotations with page references, theme analysis, one visual that represents the conflict, closing judgment."],
          [Briefcase, "Business one pager", "Outcome headline, problem, solution, benefits, proof and one ask. No border art, no quotations, contact details mandatory."],
          [Scale, "Same discipline", "Both fail the same way: cramming. One page forces selection, and selection is the skill being judged in both rooms."],
        ]} />
      </section>

      <section className="container section hv-light hv-light-cream" id="mistakes">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">WHERE PAGES DIE</span>
          <h2>One Pager <span>Mistakes to Avoid</span></h2>
          <p>
            Most failed one pagers are not ugly, they are
            undecided: three audiences, three asks and every
            feature the team could name.
          </p>
        </div></div>
        <GradientCards cols={3} items={[
          [TriangleAlert, "Cramming 900 words", "Tiny type on a phone gets closed. Cut adjectives, keep numbers, aim 300 to 450 words with white space."],
          [Users, "Features before pain", "Readers judge the solution only after believing the problem costs money, time or risk."],
          [Gauge, "Proof buried at the bottom", "Paying customers or strong numbers belong in a callout in the upper half, not a footnote."],
          [MousePointerClick, "Multiple asks", "Demo, investment and partnership on one page means none of them happens. Pick one next step."],
          [Coins, "Vague money ask", "State the exact amount, what it buys and the milestone it earns. Vague asks read as unplanned."],
          [FileText, "Stale file, old numbers", "Date the footer and refresh traction and pricing monthly. Last quarter page, this quarter problem."],
        ]} />
        <ChecklistPanel title="Before you send the PDF" items={[
          "One reader and one next step named",
          "Headline states outcome, not just company name",
          "300 to 450 words, builder verdict fits",
          "Problem before features, proof above the fold",
          "One typeface, about three sizes, white space kept",
          "US Letter or A4 matched to the reader region",
          "Free export tested for watermark or blocked download",
          "Opened on a phone and printed once",
          "Footer dated, pricing and traction current",
        ]} />
      </section>

      <section className="container section" id="related" aria-label="Related guides">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">KEEP READING</span>
          <h2>Related <span>Template and Calculator Guides</span></h2>
          <p>More guides built the same way: outline shown, sources named, watch outs printed.</p>
        </div></div>
        <div className="tool-related-grid">
          <Link to="/cpm-calculator" className="glass hub-related-card"><Coins size={24} /><h3>CPM Calculator</h3><p>Cost per 1,000 impressions with benchmarks.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
          <Link to="/ebay-fee-calculator" className="glass hub-related-card"><Calculator size={24} /><h3>eBay Fee Calculator</h3><p>Category fees, payout and profit before you list.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
          <Link to="/ai-invoice-generator" className="glass hub-related-card"><FileText size={24} /><h3>AI Invoice Generator</h3><p>Invoice tools compared with free limits shown.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
          <Link to="/bottleneck-calculator" className="glass hub-related-card"><Gauge size={24} /><h3>Bottleneck Calculator</h3><p>CPU and GPU balance with transparent math.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
        </div>
      </section>

      <section className="container section hv-light hv-light-sky" id="faq" aria-label="Frequently asked questions">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">QUESTIONS, ANSWERED</span>
          <h2>One Pager Template <span>FAQ</span></h2>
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
          <span className="eyebrow">ONE PAGE, ONE ASK</span>
          <h2>One Pager Template<br /><span>Write It, Fit It, Send It</span></h2>
          <p>Draft the six sections, check the word budget, then pour the outline into a free template and export PDF.</p>
          <a href="#builder" className="button primary">Build My One Pager <ArrowRight size={18} /></a>
          <div className="cta-orbit" aria-hidden="true" />
        </div>
        <DisclosureNote />
      </section>
      <MascotChat pageTitle="One Pager Template" summary="Use this free one pager template outline and builder for business, sales, startup, project and student pages, with formats and word budget." faqs={faqs} />
    </main>
  );
}
