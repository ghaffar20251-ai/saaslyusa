import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { numericFieldProps, parseNumericField } from "@/lib/numeric-field";
import { NumericFieldNote } from "@/components/saasly/numeric-note";
import {
  ArrowRight, Calculator, ClipboardList, FileText, Landmark,
  Scale, Sigma, Table2, TriangleAlert, Wallet,
} from "lucide-react";
import { SampleHero } from "@/components/saasly/hero";
import { ImageBand } from "@/components/saasly/home-visuals";
import {
  ChecklistPanel, ColumnChart, FlowSteps, GradientCards, SplitPanel, VividCarousel,
} from "@/components/saasly/page-visuals";
import { MascotChat, PageTools } from "@/components/saasly/value-stack";
import { DisclosureNote } from "@/components/saasly/site";
import { breadcrumbSchema, faqSchema, jsonLdScript, pageHead } from "@/lib/catalog";

// Primary keyword: is deferred revenue a liability. Rules checked against
// ASC 606-10-45-2 and IFRS 15 paragraph 106 on Dec 30, 2026. Every worked
// number is an example only, recomputed by hand.
const faqs = [
  { question: "What is the entry for deferred revenue?", answer: "When the customer pays in advance, debit Cash and credit Deferred Revenue for the full amount. As you deliver each period, debit Deferred Revenue and credit Revenue for the part earned. Example: $12,000 for 12 months is $1,000 a month, so each month debit Deferred Revenue $1,000 and credit Revenue $1,000." },
  { question: "Is deferred revenue expenditure an asset or liability?", answer: "It is a liability, not an asset and not expenditure. The cash you received is the asset. Deferred revenue is what you still owe the customer: the product, the service, or a refund if you do not deliver." },
  { question: "What is the difference between accrued liability and deferred revenue?", answer: "An accrued liability is an expense you have already incurred but not yet paid, such as wages owed. Deferred revenue is cash, or an amount due, received before you deliver. One is cost first and cash later, the other is cash first and delivery later." },
  { question: "How is deferred revenue treated in accounting?", answer: "Under accrual accounting it sits on the balance sheet as a liability, formally a contract liability under ASC 606 in the United States and IFRS 15 internationally. It moves to the income statement as revenue only as the promised goods or services are delivered." },
  { question: "Is deferred revenue liability or asset?", answer: "Liability. It has a normal credit balance and represents an obligation to deliver, not something the business owns. The related cash or receivable is the asset on the other side of the entry." },
  { question: "When should you record deferred revenue?", answer: "When the customer pays, or when payment becomes due under an unconditional right, whichever is earlier, if that happens before you transfer the goods or services. That timing rule is ASC 606-10-45-2 and IFRS 15 paragraph 106." },
  { question: "What type of account is deferred revenue?", answer: "A balance sheet liability account, usually current liabilities, with a normal credit balance. It is also called unearned revenue or, in the standards, a contract liability. All three names describe the same balance." },
  { question: "What are deferred revenues classified as?", answer: "Current liability for the part expected to be earned within 12 months, and noncurrent or long term liability for the part beyond 12 months. A multi year prepayment is split between the two and reclassified as time passes." },
  { question: "Is deferred revenue a good or bad thing?", answer: "Usually a healthy sign, because customers paid in advance and future revenue is already sold. It turns bad only if delivery costs more than expected, refunds pile up, or the cash was spent and the work still has to be done." },
  { question: "What exactly is deferred revenue?", answer: "Money received, or due, from a customer for goods or services not yet delivered. Because the business still owes delivery, accounting treats it as a liability until it is earned, then recognizes it as revenue." },
  { question: "What is the opposite of deferred revenue?", answer: "Accrued revenue, also called a contract asset in the standards: you delivered first and bill or collect later. Deferred revenue is paid before delivery, accrued revenue is delivered before payment." },
  { question: "Is deferred revenue DR or CR?", answer: "It normally carries a credit balance, CR. A credit increases deferred revenue when the customer pays in advance. A debit, DR, reduces it as you earn the revenue or refund the customer." },
  { question: "What is a journal entry for deferred revenue?", answer: "Two entries. On payment: debit Cash, credit Deferred Revenue. On delivery each period: debit Deferred Revenue, credit Revenue. If the customer cancels and you refund the unearned part: debit Deferred Revenue, credit Cash." },
  { question: "Does deferred revenue get amortized?", answer: "People use that word loosely. Strictly, deferred revenue is recognized as revenue over the delivery period, not amortized like an intangible asset. A 12 month plan paid upfront is recognized in 12 equal monthly slices if access is even." },
  { question: "Where to show deferred revenue in balance sheet?", answer: "Under liabilities. The part to be earned within 12 months goes in current liabilities, often labeled deferred revenue, unearned revenue or contract liabilities. Any part beyond 12 months goes in noncurrent liabilities." },
];

export const Route = createFileRoute("/is-deferred-revenue-a-liability")({
  head: () => ({
    ...pageHead(
      "Is Deferred Revenue a Liability? 2027",
      "Is deferred revenue a liability? Yes. Why prepaid cash is owed delivery, the journal entries, current vs noncurrent split and a free helper.",
      "/is-deferred-revenue-a-liability",
    ),
    scripts: [
      jsonLdScript(breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Marginal Revenue Formula", path: "/marginal-revenue-formula" },
        { name: "Is Deferred Revenue a Liability", path: "/is-deferred-revenue-a-liability" },
      ])),
      jsonLdScript(faqSchema(faqs)),
    ],
  }),
  component: IsDeferredRevenueALiability,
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

const money = (n: number) =>
  "$" + n.toLocaleString("en-US", { maximumFractionDigits: 2 });

function DeferredHelper() {
  const [amountText, setAmountText] = useState("12000"); const amount = parseNumericField(amountText, 0, 100000000);
  const [termText, setTermText] = useState("12"); const term = parseNumericField(termText, 0, 120, { integer: true });
  const [doneText, setDoneText] = useState("3"); const done = parseNumericField(doneText, 0, 120, { integer: true });
  const r = useMemo(() => {
    const months = Math.max(1, term);
    const delivered = Math.min(months, Math.max(0, done));
    const monthly = amount / months;
    const recognized = monthly * delivered;
    const remaining = amount - recognized;
    const current = Math.min(remaining, monthly * 12);
    const noncurrent = remaining - current;
    return { monthly, recognized, remaining, current, noncurrent };
  }, [amount, term, done]);
  const field = (label: string, value: string, set: (s: string) => void, min: number, max: number, integer = false) => (
    <label>{label}<input {...numericFieldProps(value, set, { integer })} /><NumericFieldNote text={value} min={min} max={max} integer={integer} /></label>
  );
  return (
    <div className="glass copy-widget">
      <h3 className="copy-widget-title">Deferred Revenue Split Helper</h3>
      <p>Enter the amount paid in advance, the full term in months, and how many months you have already delivered. The helper assumes even delivery each month and shows what is earned, what is still owed, and the current and noncurrent split.</p>
      {field("Amount paid in advance, in dollars", amountText, setAmountText, 0, 100000000)}
      {field("Full term, in months", termText, setTermText, 0, 120, true)}
      {field("Months already delivered", doneText, setDoneText, 0, 120, true)}
      <div className="hub-table-wrap">
        <table className="hub-table">
          <caption className="hub-table-caption">Your deferred revenue position</caption>
          <tbody>
            <tr><td>Revenue recognized per month</td><td>{money(r.monthly)}</td></tr>
            <tr><td>Already earned and moved to revenue</td><td>{money(r.recognized)}</td></tr>
            <tr><td>Still deferred, owed as delivery</td><td>{money(r.remaining)}</td></tr>
            <tr><td>Current liability, next 12 months</td><td>{money(r.current)}</td></tr>
            <tr><td>Noncurrent liability, beyond 12 months</td><td>{money(r.noncurrent)}</td></tr>
          </tbody>
        </table>
      </div>
      {done > term ? <p className="numeric-note numeric-note-block" role="alert">Months already delivered are more than the full term, so nothing should remain deferred. Check both month counts.</p> : null}
      <p className="tool-note">Worked check: $12,000 over 12 months is $1,000 a month. After 3 months, $3,000 is earned and $9,000 stays deferred, all of it current because the rest is delivered within 12 months. Try $36,000 over 36 months with 0 delivered: $12,000 current and $24,000 noncurrent.</p>
    </div>
  );
}

function IsDeferredRevenueALiability() {
  return (
    <main className="page-vivid">
      <SampleHero
        breadcrumb={<nav className="hub-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><ArrowRight size={12} aria-hidden="true" /><Link to="/marginal-revenue-formula">Marginal Revenue Formula</Link><ArrowRight size={12} aria-hidden="true" /><span aria-current="page">Is Deferred Revenue a Liability</span></nav>}
        eyebrow="Accounting, Plain Words · 2027"
        title="Is Deferred Revenue a Liability"
        subcopy="Yes. Prepaid cash is delivery you still owe. Here is why, the two journal entries, and how the current and noncurrent split works."
        primary={{ label: "See Why", href: "#why" }}
        secondary={{ label: "Use the Helper", href: "#calculator" }}
        trust={["ASC 606 and IFRS 15 checked", "Worked examples, recomputed", "No sign up"]}
        caption="Cash in the bank, work still owed."
        chip={{ label: "Short answer", detail: "Yes, a contract liability until delivered" }}
      />
      <PageTools title="Is Deferred Revenue a Liability" summary="Is deferred revenue a liability? Yes, it is a contract liability until delivery. Journal entries, current vs noncurrent split and a free helper." pdfHref="/pdf/is-deferred-revenue-a-liability-guide.pdf" pdfLabel="Free PDF: Deferred Revenue Guide" />

      <section className="container section" aria-label="The short answer">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE SHORT ANSWER</span>
          <h2>Is Deferred Revenue <span>a Liability?</span></h2>
          <p className="hub-direct-answer">
            Yes, deferred revenue is a liability on the balance sheet until
            you deliver the goods or services the customer paid for in
            advance. The standards call it a contract liability, and many
            businesses label it unearned revenue. As you deliver, the
            liability shrinks and the same amount becomes recognized
            revenue on the income statement.
          </p>
        </div></div>
        <ImageBand
          src="/pages/is-deferred-revenue-a-liability.webp"
          alt="Glowing balance sheet steps at twilight, cash received on one side and delivery owed on the other"
          title="You hold the cash, you owe the delivery"
          text="That owed delivery is exactly what makes prepaid revenue a liability, not income you have earned yet."
          chips={["Contract liability", "Unearned revenue", "Current vs noncurrent", "Journal entries"]}
        />
        <nav className="hub-toc" aria-label="On this page">
          <a href="#why">Why a Liability</a><a href="#asset">Asset or Liability</a>
          <a href="#entry">Journal Entry</a><a href="#current">Current Liability</a>
          <a href="#accrued">Accrued vs Deferred</a><a href="#good">Good or Bad</a>
          <a href="#calculator">Helper</a><a href="#related">Related Guides</a>
          <a href="#faq">FAQ</a>
        </nav>
        <div className="hub-problem-strip glass">
          <div><Wallet size={22} /><strong>Cash is in the bank?</strong><span>Cash is the asset. Delivery owed is the liability.</span></div>
          <div><Landmark size={22} /><strong>Which rule says so?</strong><span>ASC 606 and IFRS 15, contract liability.</span></div>
          <div><Table2 size={22} /><strong>Current or long term?</strong><span>Split by the next 12 months.</span></div>
          <div><TriangleAlert size={22} /><strong>Booked it all as revenue?</strong><span>Month one looks great, the rest looks empty.</span></div>
        </div>
      </section>

      <section className="container section hv-light hv-light-cream" id="why">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE REASON</span>
          <h2>Why Is Deferred Revenue <span>a Liability?</span></h2>
          <p>
            A liability is an obligation to give up resources in the
            future. When a customer prepays, you must spend staff time,
            server capacity, inventory or cash refunds to deliver what was
            sold. Until then the money is not earned, however real the
            cash in the bank feels.
          </p>
        </div></div>
        <FlowSteps
          title="How a prepayment becomes revenue"
          note="Example numbers only"
          steps={[
            [Wallet, "Customer pays", "Cash arrives before delivery"],
            [ClipboardList, "Liability recorded", "Credit deferred revenue"],
            [Table2, "You deliver", "Access, goods or service provided"],
            [Sigma, "Revenue recognized", "Debit deferred, credit revenue"],
            [Scale, "Balance reaches zero", "Nothing left owed"],
          ]}
          caption="Example only: a customer pays $12,000 upfront for a 12 month plan. You recognize $1,000 of revenue each month and the deferred revenue liability falls from $12,000 to $0 over the year."
        />
        <VividCarousel
          title="Where deferred revenue shows up"
          caption="Any business that collects before it delivers carries this liability, whatever label the balance sheet uses."
          items={[
            { name: "Annual software plans", tag: "Software as a service", text: "A year paid upfront, access delivered month by month. The classic deferred revenue balance." },
            { name: "Subscriptions and memberships", tag: "Recurring access", text: "Magazines, gyms and clubs collect first and deliver over the membership period." },
            { name: "Gift cards", tag: "Stored value", text: "Cash today, goods later. The liability stays until the card is redeemed or breakage rules apply." },
            { name: "Retainers and deposits", tag: "Services", text: "Agencies and consultants hold client money against work not yet done." },
            { name: "Prepaid tickets and events", tag: "Point in time", text: "The whole amount stays deferred until the event happens, then it is earned at once." },
            { name: "Multi year contracts", tag: "Split balance", text: "Part current, part noncurrent, reclassified every year as delivery gets closer." },
          ]}
        />
        <InlineQuestions items={[
          { question: "What exactly is deferred revenue?", answer: "Money received, or due, before delivery. It stays a liability until the goods or services are provided." },
          { question: "How is deferred revenue treated in accounting?", answer: "Balance sheet liability first, income statement revenue only as you deliver. That is accrual accounting." },
          { question: "When should you record deferred revenue?", answer: "When payment is made or becomes due, whichever is earlier, before transfer. ASC 606-10-45-2 and IFRS 15 paragraph 106." },
        ]} />
      </section>

      <section className="container section" id="asset">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE CONFUSION, SETTLED</span>
          <h2>Is Deferred Revenue an <span>Asset or Liability?</span></h2>
          <p>
            Both sides of the entry exist at once, which is where the
            confusion starts. The cash, or the receivable if payment is
            due but not yet collected, is the asset. Deferred revenue is
            the liability facing it. It is not a contra asset, not an
            expense, and not equity.
          </p>
        </div></div>
        <SplitPanel
          goodTitle="The asset side"
          good={["Cash received from the customer", "Or a receivable when payment is due", "Something the business owns or is owed", "Debit balance, increases with a debit"]}
          badTitle="The liability side: deferred revenue"
          bad={["Delivery still owed to the customer", "Or a refund if you cannot deliver", "Normal credit balance, CR", "Falls as revenue is recognized"]}
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">Three names, one balance, checked December 30, 2026</caption>
            <thead><tr><th>Label you may see</th><th>Where it is used</th><th>Same balance?</th></tr></thead>
            <tbody>
              <tr><td>Deferred revenue</td><td>Most balance sheets, software reports, board decks</td><td>Yes</td></tr>
              <tr><td>Unearned revenue</td><td>Textbooks, older statements, some public companies</td><td>Yes</td></tr>
              <tr><td>Contract liability</td><td>ASC 606 and IFRS 15 wording, footnote disclosures</td><td>Yes</td></tr>
            </tbody>
          </table>
        </div>
        <p className="copy-body">
          The standards allow the older labels on the face of the balance
          sheet, so a company can keep saying deferred revenue while
          following contract liability rules underneath. What matters is
          the obligation, not the name. Cash basis businesses are the
          exception: they book income when cash arrives and carry no
          deferred revenue at all.
        </p>
        <InlineQuestions items={[
          { question: "Is deferred revenue DR or CR?", answer: "Normal credit balance. Credit increases it on prepayment, debit reduces it as you earn or refund." },
          { question: "What type of account is deferred revenue?", answer: "A balance sheet liability account, usually in current liabilities, also called unearned revenue or contract liability." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="entry">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE BOOKKEEPING</span>
          <h2>Deferred Revenue <span>Journal Entry</span></h2>
          <p>
            Two entries run the whole life of a prepayment. A third entry
            covers cancellations and refunds. Example only: a $12,000
            annual plan, delivered evenly over 12 months.
          </p>
        </div></div>
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">Journal entries for a $12,000 annual prepayment, example only</caption>
            <thead><tr><th>When</th><th>Debit</th><th>Credit</th><th>Amount</th></tr></thead>
            <tbody>
              <tr><td>Customer pays upfront</td><td>Cash</td><td>Deferred Revenue</td><td>$12,000</td></tr>
              <tr><td>Each month delivered</td><td>Deferred Revenue</td><td>Revenue</td><td>$1,000</td></tr>
              <tr><td>After 12 months</td><td colSpan={2}>Deferred balance is $0, revenue recognized in full</td><td>$12,000</td></tr>
              <tr><td>Cancel after 4 months, refund rest</td><td>Deferred Revenue</td><td>Cash</td><td>$8,000</td></tr>
            </tbody>
          </table>
        </div>
        <GradientCards cols={3} items={[
          [Wallet, "Billed but Not Paid Yet", "If payment is due under an unconditional right before delivery, record a receivable and the contract liability together. Cash is not required."],
          [ClipboardList, "Delivered All at Once", "Tickets, shipped goods and one off projects stay fully deferred, then move to revenue in one step on delivery."],
          [TriangleAlert, "The Common Mistake", "Booking the full annual payment as revenue in month one. Profit looks huge once, then empty, and the owed delivery is hidden."],
        ]} />
      </section>

      <section className="container section" id="current">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">BALANCE SHEET PLACEMENT</span>
          <h2>Is Deferred Revenue a <span>Current Liability?</span></h2>
          <p>
            Mostly yes, because most prepayments run a year or less. The
            part you expect to earn within 12 months is a current
            liability. Anything beyond 12 months is noncurrent, and each
            year another slice moves into current as delivery approaches.
          </p>
        </div></div>
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">Example only: $36,000 prepaid for three years, $1,000 recognized a month</caption>
            <thead><tr><th>Date</th><th>Total deferred</th><th>Current, next 12 months</th><th>Noncurrent</th></tr></thead>
            <tbody>
              <tr><td>Day one</td><td>$36,000</td><td>$12,000</td><td>$24,000</td></tr>
              <tr><td>After 12 months</td><td>$24,000</td><td>$12,000</td><td>$12,000</td></tr>
              <tr><td>After 24 months</td><td>$12,000</td><td>$12,000</td><td>$0</td></tr>
              <tr><td>After 36 months</td><td>$0</td><td>$0</td><td>$0</td></tr>
            </tbody>
          </table>
        </div>
        <ColumnChart
          title="Deferred balance as delivery happens"
          note="Example above, dollars still owed"
          cols={[
            { label: "Day one", value: 36000, display: "$36,000" },
            { label: "After 12 months", value: 24000, display: "$24,000" },
            { label: "After 24 months", value: 12000, display: "$12,000" },
            { label: "After 36 months", value: 0, display: "$0" },
          ]}
          caption="The liability drains evenly as the service is delivered. The current portion is always the next 12 months of that drain."
        />
        <InlineQuestions items={[
          { question: "Where to show deferred revenue in balance sheet?", answer: "Under liabilities: current for the next 12 months of delivery, noncurrent for anything beyond." },
          { question: "Does deferred revenue get amortized?", answer: "Strictly it is recognized as revenue over the delivery period. People say amortized, the mechanics are the same monthly slices." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-cream" id="accrued">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">NEARBY TERMS</span>
          <h2>Accrued Liability vs <span>Deferred Revenue</span></h2>
          <p>
            These three get mixed up constantly. The test is simple: who
            moved first, cash or delivery, and is it revenue or expense?
          </p>
        </div></div>
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">Deferred revenue against its neighbors</caption>
            <thead><tr><th>Term</th><th>What happened first</th><th>Balance sheet side</th></tr></thead>
            <tbody>
              <tr><td>Deferred revenue</td><td>Customer paid, delivery later</td><td>Liability</td></tr>
              <tr><td>Accrued revenue, contract asset</td><td>Delivered, billing or payment later</td><td>Asset</td></tr>
              <tr><td>Accrued liability</td><td>Expense incurred, payment later</td><td>Liability</td></tr>
              <tr><td>Accounts receivable</td><td>Delivered and billed, cash later</td><td>Asset</td></tr>
            </tbody>
          </table>
        </div>
        <ChecklistPanel title="Deferred revenue mistakes to avoid" items={[
          "Recording annual prepayments as revenue on the day cash arrives",
          "Calling it an asset because the cash feels like yours",
          "Leaving multi year balances all in current liabilities",
          "Forgetting the receivable and liability pair when payment is due before delivery",
          "Spending prepaid cash with no plan for delivery costs",
          "Mixing deferred revenue up with accrued liabilities",
          "Treating the book balance as the tax answer without checking advance payment tax rules",
        ]} />
      </section>

      <section className="container section" id="good">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">READING THE SIGNAL</span>
          <h2>Is Deferred Revenue a <span>Good or Bad Thing?</span></h2>
          <p>
            For most subscription businesses it is a good sign wearing a
            scary label. Customers trusted you with money in advance,
            future revenue is already sold, and cash arrived before the
            delivery costs. It is not bank debt and nobody charges
            interest on it.
          </p>
        </div></div>
        <div className="hub-two-cards copy-gap">
          <article className="glass hub-check-card">
            <h3>Healthy Deferred Revenue</h3>
            <p>Growing prepayments, delivery costs well below the amount collected, low refunds, and a current portion that converts to revenue on schedule every month.</p>
          </article>
          <article className="glass hub-check-card">
            <h3>When It Turns Bad</h3>
            <p>The cash is spent, delivery costs more than the price charged, customers cancel for refunds, or old balances sit unrecognized because nobody tracked the schedule.</p>
          </article>
        </div>
        <p className="copy-body">
          One honest limit: this page explains the general accounting
          mechanics, it is not accounting or tax advice for a specific
          contract. Tax treatment of advance payments can differ from the
          books, and contract terms decide the entries, so a qualified
          accountant should confirm anything material.
        </p>
      </section>

      <section className="container section hv-light hv-light-sky" id="calculator">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">FREE WORKING HELPER</span>
          <h2>Deferred Revenue <span>Split Helper</span></h2>
          <p>Enter a prepayment and see the monthly revenue, what is still owed, and the current and noncurrent split.</p>
        </div></div>
        <DeferredHelper />
      </section>

      <section className="container section" id="related" aria-label="Related guides">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">KEEP READING</span>
          <h2>Related <span>Revenue Guides</span></h2>
          <p>The current liability test, unearned revenue, revenue math and invoicing guides next to this one.</p>
        </div></div>
        <div className="tool-related-grid">
          <Link to="/is-deferred-revenue-a-current-liability" className="glass hub-related-card"><Sigma size={24} /><h3>Is Deferred Revenue a Current Liability?</h3><p>The 12 month test, current vs noncurrent split and reclassification, with a helper.</p><span className="text-link">Run the 12 month test <ArrowRight size={15} /></span></Link>
          <Link to="/how-to-calculate-marginal-revenue" className="glass hub-related-card"><Calculator size={24} /><h3>How to Calculate Marginal Revenue</h3><p>Step by step from two periods, a table, a demand function and Excel, with examples.</p><span className="text-link">Read the steps <ArrowRight size={15} /></span></Link>
          <Link to="/ai-invoice-generator" className="glass hub-related-card"><FileText size={24} /><h3>AI Invoice Generator</h3><p>Invoice tools compared, with totals worked out and the traps in fluent but wrong drafts.</p><span className="text-link">Compare invoice tools <ArrowRight size={15} /></span></Link>
          <Link to="/is-unearned-revenue-a-liability" className="glass hub-related-card"><Wallet size={24} /><h3>Is Unearned Revenue a Liability?</h3><p>Why cash taken before delivery is a liability, with journal entries and a recognition helper.</p><span className="text-link">Read the unearned guide <ArrowRight size={15} /></span></Link>
        </div>
      </section>

      <section className="container section hv-light hv-light-sky" id="faq" aria-label="Frequently asked questions">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">QUESTIONS, ANSWERED</span>
          <h2>Is Deferred Revenue a Liability <span>FAQ</span></h2>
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
          <span className="eyebrow">OWED DELIVERY, NOT EARNED INCOME</span>
          <h2>Is Deferred Revenue a Liability<br /><span>Yes, Until You Deliver</span></h2>
          <p>Record the liability on prepayment, recognize revenue as you deliver, and split current from noncurrent every period.</p>
          <a href="#calculator" className="button primary">Use the Helper <ArrowRight size={18} /></a>
          <div className="cta-orbit" aria-hidden="true" />
        </div>
        <DisclosureNote />
      </section>
      <MascotChat pageTitle="Is Deferred Revenue a Liability" summary="Is deferred revenue a liability? Yes, it is a contract liability until delivery. Journal entries, current vs noncurrent split and a free helper." faqs={faqs} />
    </main>
  );
}
