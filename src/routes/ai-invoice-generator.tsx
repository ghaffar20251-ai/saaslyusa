import { createFileRoute, Link } from "@tanstack/react-router";
import { numericFieldProps, parseNumericField } from "@/lib/numeric-field";
import { NumericFieldNote } from "@/components/saasly/numeric-note";
import { useMemo, useState } from "react";
import { ArrowRight, BadgeCheck, Calculator, ClipboardList, FileText, Landmark, MessageSquareText, ReceiptText, Scale, ShieldCheck, Sparkles, TriangleAlert, Wallet } from "lucide-react";
import { SampleHero } from "@/components/saasly/hero";
import { ImageBand } from "@/components/saasly/home-visuals";
import { BarChart, ChecklistPanel, FlowSteps, GradientCards, SplitPanel, VividCarousel } from "@/components/saasly/page-visuals";
import { MascotChat, PageTools } from "@/components/saasly/value-stack";
import { DisclosureNote } from "@/components/saasly/site";
import { breadcrumbSchema, faqSchema, jsonLdScript, pageHead } from "@/lib/catalog";

// Primary keyword: ai invoice generator. SaaSly USA does not sell
// invoicing software. Independent comparison guide. Prices are named
// published figures read December 2026, never a quote.
const faqs = [
  { question: "What is an AI invoice generator?", answer: "An AI invoice generator turns plain language, pasted notes or a voice prompt into a structured invoice draft with client details, line items, tax and due date filled in. You review every number, then export a PDF or send it through an account." },
  { question: "What is the best AI invoice generator?", answer: "Best depends on the job. Invoice-Generator.com and Template.net suit free no-signup PDFs, QuickBooks suits branding plus accounting records, Portant suits plain language input with browser-calculated totals, and Canva suits design-led invoices. Compare sending and tracking, not looks alone." },
  { question: "Is there a free AI invoice generator with no signup?", answer: "Yes. Invoice-Generator.com, Template.net and Portant all let you create and download invoices free without an account, based on vendor pages checked in December 2026. Sending online, payment links and tracking usually need a free or paid account." },
  { question: "How do I use an AI invoice generator?", answer: "Describe the client, work, quantity or hours, rate, currency and due date in one prompt, or paste the email thread where you agreed the job. Then check the invoice number, tax line, totals and payment details yourself before you export or send." },
  { question: "Can ChatGPT make an invoice for me?", answer: "ChatGPT and similar assistants can draft invoice text, and tools like the HubSpot AI Invoice Generator GPT or Invoice-Generator.com prefilled links turn that draft into a finished document. The numbering, sums and follow-up are still yours to check." },
  { question: "What should every US invoice include?", answer: "A unique invoice number, invoice date, your legal business name and address, the client name and address, each item with quantity and rate, subtotal, sales tax if it applies, total due, due date and payment terms, and how to pay. Add a purchase order number if the client gave one." },
  { question: "Does the IRS require a specific invoice format?", answer: "No federal format is prescribed. IRS Publication 583 treats invoices as supporting records for your income, so keep copies that show who paid you, for what, and how much. Sales tax lines depend on your state and what you sell." },
  { question: "Should I put my Social Security number on an invoice?", answer: "No. Leave your Social Security number off the invoice. If a business client needs your taxpayer ID, they will ask for a Form W-9 through their own secure process." },
  { question: "How should invoice numbers work?", answer: "Use one running sequence for the whole business, such as 2027-001, 2027-002, and never reuse a number. Give the AI your next number in the prompt, because a chat assistant has no memory of what you sent last month." },
  { question: "Can AI calculate invoice tax correctly?", answer: "Treat any AI tax line as a guess until you verify it. Sales tax depends on your state, the client location and whether the service is taxable. Set the rate yourself, or delete the line if you do not charge tax." },
  { question: "What payment terms should I put on an invoice?", answer: "Agree terms before work starts, then repeat them on the invoice: due on receipt, Net 15 or Net 30, with the actual calendar due date written out. Only add a late fee if the client already agreed to it." },
  { question: "PDF or Word: which format should I send?", answer: "Send a PDF for final billing so line items cannot be altered accidentally, and keep an editable copy for yourself. Template.net also exports Word, Excel, PNG, SVG and HTML if your client needs another format." },
  { question: "When do I need paid invoicing software instead of a free generator?", answer: "When you bill every week and need records: who has paid, automatic reminders, payment links, recurring invoices and tax reports. QuickBooks Simple Start was $38 a month in December 2026; design tools like Canva Pro were $12 a month billed yearly." },
  { question: "Is my client data safe in a free AI invoice tool?", answer: "Check what the tool stores before you paste client details. Invoice-Generator.com downloads stay in your browser unless you use an account, while prompt-based tools send your text to an AI provider to extract fields. Never paste bank logins or card numbers." },
  { question: "Why do AI invoice drafts go wrong?", answer: "The common failures are invented invoice numbers, guessed tax rates, wrong quantities, stale rates, currency confusion and the wrong client record. Read numbers first, wording second, and recompute the total before anything leaves your outbox." },
];

export const Route = createFileRoute("/ai-invoice-generator")({
  head: () => ({
    ...pageHead(
      "AI Invoice Generator: Best Free Tools 2027",
      "Compare AI invoice generator tools by free limits, export formats, sending and tracking, with a prompt template and invoice total helper.",
      "/ai-invoice-generator",
    ),
    scripts: [
      jsonLdScript(breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "AI Tools and Services", path: "/" },
        { name: "AI Invoice Generator", path: "/ai-invoice-generator" },
      ])),
      jsonLdScript(faqSchema(faqs)),
      jsonLdScript({
        "@context": "https://schema.org", "@type": "ItemList",
        name: "AI invoice generator tools compared by free option and paid step up",
        itemListElement: [
          "Invoice-Generator.com free unlimited PDF, no signup",
          "Template.net free AI invoice generator, no signup",
          "Portant free AI invoice generator, no signup",
          "QuickBooks free invoice generator, account plans from $38 a month",
          "Canva Free invoice templates, Pro $12 a month billed yearly",
          "Venngage Free 5 designs, Premium $10 a month billed yearly",
        ].map((name, i) => ({ "@type": "ListItem", position: i + 1, name })),
      }),
    ],
  }),
  component: AiInvoiceGenerator,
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

function InvoiceHelper() {
  const [hoursText, setHoursText] = useState("12"); const hours = parseNumericField(hoursText, 0, 100000);
  const [rateText, setRateText] = useState("75"); const rate = parseNumericField(rateText, 0, 1000000);
  const [discountText, setDiscountText] = useState("10"); const discount = parseNumericField(discountText, 0, 100);
  const [taxText, setTaxText] = useState("8.25"); const tax = parseNumericField(taxText, 0, 30);
  const result = useMemo(() => {
    const subtotal = hours * rate;
    const discountAmount = subtotal * (discount / 100);
    const taxable = subtotal - discountAmount;
    const taxAmount = taxable * (tax / 100);
    return { subtotal, discountAmount, taxable, taxAmount, total: taxable + taxAmount };
  }, [hours, rate, discount, tax]);
  const money = (n: number) => `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  return (
    <div className="glass copy-widget">
      <h3 className="copy-widget-title">Invoice Total Helper</h3>
      <p>Enter quantity or hours, your rate, any discount percent and the sales tax rate that actually applies to this client. The helper shows each line so you can check an AI draft against your own math.</p>
      <label>Quantity or hours
        <input {...numericFieldProps(hoursText, setHoursText)} /><NumericFieldNote text={hoursText} min={0} max={100000} />
      </label>
      <label>Rate in dollars
        <input {...numericFieldProps(rateText, setRateText)} /><NumericFieldNote text={rateText} min={0} max={1000000} />
      </label>
      <label>Discount percent
        <input {...numericFieldProps(discountText, setDiscountText)} /><NumericFieldNote text={discountText} min={0} max={100} />
      </label>
      <label>Sales tax percent
        <input {...numericFieldProps(taxText, setTaxText)} /><NumericFieldNote text={taxText} min={0} max={30} />
      </label>
      <div className="hub-table-wrap">
        <table className="hub-table">
          <caption className="hub-table-caption">Your invoice lines at these inputs</caption>
          <thead><tr><th>Subtotal</th><th>Discount</th><th>Tax</th><th>Total due</th></tr></thead>
          <tbody>
            <tr><td>{money(result.subtotal)}</td><td>-{money(result.discountAmount)}</td><td>{money(result.taxAmount)}</td><td>{money(result.total)}</td></tr>
          </tbody>
        </table>
      </div>
      <p className="tool-note">Worked check: 12 hours at $75 is $900. A 10 percent discount removes $90, leaving $810. Tax at 8.25 percent on $810 is $66.83, so the total due is $876.83.</p>
    </div>
  );
}

function AiInvoiceGenerator() {
  return (
    <main className="page-vivid">
      <SampleHero
        breadcrumb={<nav className="hub-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><ArrowRight size={12} aria-hidden="true" /><span aria-current="page">AI Invoice Generator</span></nav>}
        eyebrow="Tool Guide · 2027"
        title="AI Invoice Generator"
        subcopy="AI invoice generator tools compared by free limits, export formats, sending and tracking, with a reusable prompt and the checks that stop a fluent draft billing the wrong amount."
        primary={{ label: "Compare Free Tools", href: "#best" }}
        secondary={{ label: "Invoice Total Helper", href: "#helper" }}
        trust={["Independent guide", "SaaSly USA does not sell invoicing software", "No affiliate links on this page"]}
        caption="Describe the job, review every number, send a PDF. The draft is fast; the responsibility stays yours."
        chip={{ label: "Prices read", detail: "Named vendors, December 2026" }}
      />
      <PageTools title="AI Invoice Generator" summary="Compare AI invoice generator tools by free limits, export formats, sending and tracking, with a prompt template and invoice total helper." pdfHref="/pdf/ai-invoice-generator-guide.pdf" pdfLabel="Free PDF: AI Invoice Guide" />

      <section className="container section" aria-label="The short answer">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE SHORT ANSWER</span>
          <h2>What Is an <span>AI Invoice Generator?</span></h2>
          <p className="hub-direct-answer">
            An AI invoice generator turns plain language, pasted notes or
            a voice prompt into a structured invoice draft with client
            details, line items, tax and due date filled in. Free
            no-signup tools cover most one-off invoices for freelancers
            and small businesses. You still check the invoice number,
            tax line, payment details and total yourself before sending
            anything to a client.
          </p>
        </div></div>
        <ImageBand
          src="/pages/ai-invoice-generator.webp"
          alt="Glowing glass invoice document with line items and a total panel floating above a small business desk at twilight"
          title="From rough notes to a sendable invoice"
          text="Prompt first, numbers checked by you, PDF out. Free tools draft the document; accounts add sending, payment links and records."
          chips={["Free no-signup options", "PDF, Word and Excel export", "Check tax and totals yourself"]}
        />
        <nav className="hub-toc" aria-label="On this page">
          <a href="#best">Tools Compared</a><a href="#free">Free Options</a>
          <a href="#how">How to Use</a><a href="#prompt">Prompt Template</a>
          <a href="#number">Invoice Numbers</a><a href="#cost">Cost</a>
          <a href="#helper">Total Helper</a><a href="#related">Related Guides</a>
          <a href="#faq">FAQ</a>
        </nav>
        <div className="hub-problem-strip glass">
          <div><Sparkles size={22} /><strong>Invented invoice number</strong><span>Give the AI your next number every time.</span></div>
          <div><TriangleAlert size={22} /><strong>Guessed tax rate</strong><span>Set the rate yourself or delete the line.</span></div>
          <div><Wallet size={22} /><strong>Free, but no records</strong><span>Downloads alone do not track who paid.</span></div>
          <div><ShieldCheck size={22} /><strong>Client data in prompts</strong><span>Check what the tool stores before pasting.</span></div>
        </div>
      </section>

      <section className="container section hv-light hv-light-cream" id="best">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">COMPARE BEFORE YOU BILL</span>
          <h2>Best <span>AI Invoice Generator</span> Tools Compared</h2>
          <p>
            Best depends on the job: a free PDF now, a designed invoice
            that matches your brand, an assistant handoff, or real
            accounting records. SaaSly USA has not bought these tools
            and takes no affiliate fee on this page.
          </p>
        </div></div>
        <VividCarousel
          title="AI invoice tools on this page"
          caption="Vendor facts read December 2026. Confirm current free limits, export formats and prices before you rely on a tool."
          items={[
            { name: "Invoice-Generator.com", tag: "Free unlimited PDF, no signup", text: "Your own AI assistant builds a prefilled invoice link, or use the editor directly. Free account adds email, payments, tracking and reminders. API free to 100 invoices a month." },
            { name: "Template.net", tag: "Free, no signup, many formats", text: "Text or voice prompt, multi-currency and multi-language, exports PDF, Word, Excel, PNG, SVG and HTML with share link or QR code." },
            { name: "Portant", tag: "Free, no signup, plain language", text: "Describe the job, paste an email, record a voice note or attach a photo. AI extracts fields; totals are calculated in your browser. Word and PDF download." },
            { name: "QuickBooks", tag: "Free generator, plans from $38", text: "Paste notes or an estimate, add logo and brand colors, download PDF, Word or Excel. Sending, payment links and tracking need a QuickBooks account." },
            { name: "HubSpot GPT", tag: "Free inside ChatGPT", text: "Conversational invoice structure and payment terms inside the GPT Store. Output is a document, not a billing ledger, so numbering and follow-up stay yours." },
            { name: "Canva and Venngage", tag: "Design-led invoice templates", text: "Canva Free templates with Pro at $12 a month billed yearly. Venngage Free covers 5 designs; Premium is $10 a month billed yearly. Neither tracks payment." },
          ]}
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">AI invoice generator tools by free option, export and watch outs</caption>
            <thead><tr><th>Tool</th><th>Free option</th><th>Exports</th><th>Watch out</th><th>Source and date</th></tr></thead>
            <tbody>
              <tr><td>Invoice-Generator.com</td><td>Unlimited invoices, no signup</td><td>PDF, UBL e-invoice via API</td><td>Browser history lost if cleared; sending needs account</td><td>Vendor pages checked Dec 2026</td></tr>
              <tr><td>Template.net</td><td>Unlimited, no login</td><td>PDF, Word, Excel, PNG, SVG, HTML</td><td>Prompt text goes to an AI provider</td><td>Vendor page read Dec 30, 2026</td></tr>
              <tr><td>Portant</td><td>Unlimited, no signup</td><td>Word, PDF</td><td>Automation is the paid upsell</td><td>Vendor page read Dec 30, 2026</td></tr>
              <tr><td>QuickBooks generator</td><td>Free unlimited downloads</td><td>PDF, Word, Excel</td><td>No sending, payment link or tracking in generator</td><td>Vendor and pricing checks Dec 2026</td></tr>
              <tr><td>Canva</td><td>Free templates</td><td>PDF</td><td>Does not calculate, number or track invoices</td><td>Pricing checked Dec 21 to 24, 2026</td></tr>
              <tr><td>Venngage</td><td>Free, 5 designs</td><td>PNG on Premium, PDF on Business</td><td>Design tool, not a billing ledger</td><td>Pricing checked Dec 19 to 20, 2026</td></tr>
            </tbody>
          </table>
        </div>
        <InlineQuestions items={[
          { question: "What is the best AI invoice generator?", answer: "Free PDF now: Invoice-Generator.com, Template.net or Portant. Records and payments: QuickBooks. Design first: Canva. Match the tool to the job." },
          { question: "Is there a free AI invoice generator with no signup?", answer: "Yes, several. Downloads are free; sending online, payment links and tracking usually need an account." },
          { question: "Can ChatGPT make an invoice for me?", answer: "Yes, as a draft or through a GPT or prefilled link. You still own the number, sums and follow-up." },
        ]} />
      </section>

      <section className="container section" id="free">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">FREE MEANS FREE TO DOWNLOAD</span>
          <h2>Free <span>AI Invoice Generator</span> Options</h2>
          <p>
            The free invoice online generator route is genuinely free
            for making documents. The paid step is everything after the
            download: sending, card payments, reminders, recurring
            billing and a record of who paid. Know which half you need.
          </p>
        </div></div>
        <SplitPanel
          goodTitle="A free generator is enough when"
          good={["You send a few invoices a month", "Clients pay by bank transfer or check", "You keep your own numbering and records", "One currency and simple line items cover the job", "A clean PDF is the whole requirement"]}
          badTitle="You need an account or paid plan when"
          bad={["You bill weekly and chase late payers", "Clients expect a card payment link", "Recurring invoices and reminders matter", "Tax reports must come from the same system", "A team needs shared client records"]}
        />
        <div className="hub-two-cards copy-gap">
          <article className="glass hub-check-card">
            <h3>Worked Example: One-Off Freelance Invoice</h3>
            <p>Example only. Twelve hours at $75 with a 10 percent discount and 8.25 percent tax totals $876.83. A free generator plus the helper below checks that draft in a minute.</p>
          </article>
          <article className="glass hub-check-card">
            <h3>Worked Example: Weekly Billing</h3>
            <p>Example only. QuickBooks Simple Start at $38 a month is $456 a year. If reminders and payment links save one late payment a quarter, the record system earns its place.</p>
          </article>
        </div>
        <InlineQuestions items={[
          { question: "When do I need paid invoicing software?", answer: "When records matter: who paid, reminders, payment links, recurring billing and tax reports in one place." },
          { question: "PDF or Word: which format should I send?", answer: "PDF for final billing so amounts cannot change accidentally. Keep an editable copy for yourself." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="how">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">HOW TO USE IT WELL</span>
          <h2>How to Use an <span>AI Invoice Generator</span></h2>
          <p>
            Feed the tool facts, not hopes: the agreed scope, your next
            invoice number, the rate you quoted and the terms the client
            accepted. Then review numbers first and wording second.
          </p>
        </div></div>
        <FlowSteps
          title="From notes to sent invoice"
          note="Five steps, review built in"
          steps={[
            [MessageSquareText, "Describe the job", "Client, work, quantity, rate, currency, due date"],
            [Sparkles, "Draft with AI", "Prompt, pasted email, voice note or photo of notes"],
            [Calculator, "Check the math", "Recompute subtotal, discount, tax and total yourself"],
            [ClipboardList, "Check the fields", "Number, dates, legal names, terms, how to pay"],
            [ReceiptText, "Send and record", "PDF out, copy kept, due date in your tracker"],
          ]}
          caption="AI is a fast first draft. You are the approver, and the invoice is a business and tax record."
        />
        <GradientCards cols={4} items={[
          [FileText, "What every invoice shows", "Unique number, date, legal names and addresses, line items with quantity and rate, total, due date and how to pay."],
          [Landmark, "US records, plainly", "No federal invoice format exists. Invoices support your income records, so keep copies with the payment trail."],
          [ShieldCheck, "Tax line discipline", "Sales tax depends on state and service. Set the rate yourself; never accept a guessed percentage."],
          [BadgeCheck, "Terms agreed first", "Due on receipt, Net 15 or Net 30 with the calendar date written out. Late fees only if already agreed."],
        ]} />
      </section>

      <section className="container section" id="prompt">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">COPY, FILL, CHECK</span>
          <h2>AI Invoice Generator <span>Prompt Template</span></h2>
          <p>
            A good prompt stops the tool inventing the parts it has no
            business inventing. Fill every bracket, keep the rules at
            the end, and paste the result into your chosen generator.
          </p>
        </div></div>
        <div className="glass copy-widget">
          <h3 className="copy-widget-title">Reusable Invoice Prompt</h3>
          <p>Create an invoice from these details. From: [your legal business name, address, email]. Bill to: [client legal name, company, address]. Invoice number: [your next number, for example 2027-014]. Invoice date: [today]. Due date: [calendar date, for example Net 14]. Line items: [quantity or hours] of [service or item] at $[rate] each. Currency: USD. Payment methods: [bank transfer, check or payment link]. Notes: [purchase order number if given]. Rules: use my exact invoice number, do not invent work, hours or rates, leave tax as a placeholder unless I state the rate, and show subtotal, discount, tax and total as separate lines.</p>
          <p className="tool-note">Then recompute the total with the helper below before you export. Fluent wording is not proof the numbers are right.</p>
        </div>
        <InlineQuestions items={[
          { question: "How do I use an AI invoice generator?", answer: "One prompt with client, work, quantity, rate, currency and due date, then your own check of number, tax, totals and payment details." },
          { question: "Can AI calculate invoice tax correctly?", answer: "Treat the tax line as a guess. Set the rate that applies to this client and state, or delete the line." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-cream" id="number">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">NUMBERING AND RECORDS</span>
          <h2>Invoice Number Generator <span>Tips That Hold Up</span></h2>
          <p>
            An invoice number generator is only useful inside your own
            sequence. A duplicated or out-of-sequence number breaks the
            paper trail you need if a payment is ever disputed, and a
            chat assistant cannot remember last month for you.
          </p>
        </div></div>
        <ChecklistPanel title="Pre-send checklist for every AI draft" items={[
          "Client legal name and address match the entity that will pay",
          "Invoice number is your next in sequence, never reused",
          "Invoice date, work period and due date match the agreement",
          "Each line shows description, quantity, unit and rate you quoted",
          "Subtotal, discount, tax and total recomputed by you",
          "Currency is correct and consistent on every line",
          "Payment instructions are yours, current and complete",
          "No Social Security number anywhere on the document",
          "PDF sent, editable copy and source notes kept for records",
        ]} />
      </section>

      <section className="container section" id="cost">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">SOURCED COSTS</span>
          <h2>AI Invoice Generator <span>Cost</span> Compared</h2>
          <p>
            Most generators are free to download from. Paid step-ups buy
            design libraries or real billing records. Figures below are
            published prices checked in December 2026; confirm current
            pricing with each vendor.
          </p>
        </div></div>
        <BarChart
          title="Published paid step-up prices per month"
          note="Entry paid plans, read December 2026"
          rows={[
            { label: "Venngage Premium, yearly billing", value: 10, display: "$10" },
            { label: "Template.net Starter, yearly billing", value: 11, display: "$11" },
            { label: "Canva Pro, yearly billing", value: 12, display: "$12" },
            { label: "QuickBooks Simple Start", value: 38, display: "$38" },
          ]}
          caption="Design step-ups sit near $10 to $12 a month billed yearly. QuickBooks at $38 buys invoicing records, payments and reminders, a different job."
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">Annual math and source disagreement, shown with limits</caption>
            <thead><tr><th>Source</th><th>Figure</th><th>What it buys</th><th>Limit</th></tr></thead>
            <tbody>
              <tr><td>Venngage Premium</td><td>$10 a month yearly, $120 a year</td><td>Unlimited designs, PNG export</td><td>PDF export sits on Business tier</td></tr>
              <tr><td>Template.net Starter</td><td>$11 a month yearly</td><td>Wider template library and credits</td><td>One review lists Plus at $12; confirm</td></tr>
              <tr><td>Canva Pro</td><td>$12 a month yearly, $144 a year</td><td>Premium templates and Brand Kits</td><td>No calculation, numbering or tracking</td></tr>
              <tr><td>QuickBooks Simple Start</td><td>$38 a month, $456 a year</td><td>Unlimited invoicing, payments, reminders</td><td>Card and ACH fees apply per payment</td></tr>
              <tr><td>Invoice-Generator.com API</td><td>Free to 100 invoices a month</td><td>Programmatic PDF and UBL e-invoices</td><td>Paid API price not published</td></tr>
            </tbody>
          </table>
        </div>
        <p className="copy-body">
          Published sources differ on small design-plan figures because billing
          period and region change the number. The decision that
          matters is document versus record system, not a dollar or two
          on a template plan.
        </p>
      </section>

      <section className="container section hv-light hv-light-sky" id="helper">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">FREE WORKING HELPER</span>
          <h2>Invoice <span>Total Helper</span></h2>
          <p>Check any AI draft against your own math before it leaves your outbox.</p>
        </div></div>
        <InvoiceHelper />
      </section>

      <section className="container section" id="related" aria-label="Related guides">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">KEEP READING</span>
          <h2>Related <span>AI Tools Guides</span></h2>
          <p>More tool comparisons built the same way: free limits first, watch outs named.</p>
        </div></div>
        <div className="tool-related-grid">
          <Link to="/ai-automation-services" className="glass hub-related-card"><Sparkles size={24} /><h3>AI Automation Services</h3><p>Workflow automation compared by published cost, scope and payback math.</p><span className="text-link">Compare automation <ArrowRight size={15} /></span></Link>
          <Link to="/tool-discovery-for-ai-agents" className="glass hub-related-card"><Scale size={24} /><h3>Tool Discovery for AI Agents</h3><p>How agents find tools without blowing the context window, with a cost estimator.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
          <Link to="/best-ai-video-generator-tools" className="glass hub-related-card"><FileText size={24} /><h3>Best AI Video Generator Tools</h3><p>Video generators compared by job, credit math and published plan prices.</p><span className="text-link">Compare video tools <ArrowRight size={15} /></span></Link>
          <Link to="/one-pager-template" className="glass hub-related-card"><Calculator size={24} /><h3>One Pager Template</h3><p>Free outline and builder for business, sales, startup and project one pagers.</p><span className="text-link">Use the template <ArrowRight size={15} /></span></Link>
        </div>
      </section>

      <section className="container section hv-light hv-light-sky" id="faq" aria-label="Frequently asked questions">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">QUESTIONS, ANSWERED</span>
          <h2>AI Invoice Generator <span>FAQ</span></h2>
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
          <span className="eyebrow">DRAFT FAST, CHECK THE NUMBERS</span>
          <h2>AI Invoice Generator<br /><span>Free Tools and Prompt Guide</span></h2>
          <p>Pick the free tool that fits the job, then run the pre-send checklist every time.</p>
          <a href="#helper" className="button primary">Check Your Total <ArrowRight size={18} /></a>
          <div className="cta-orbit" aria-hidden="true" />
        </div>
        <DisclosureNote />
      </section>
      <MascotChat pageTitle="AI Invoice Generator" summary="Compare AI invoice generator tools by free limits, export formats, sending and tracking, with a prompt template and invoice total helper." faqs={faqs} />
    </main>
  );
}
