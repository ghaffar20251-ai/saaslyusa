import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { numericFieldProps, parseNumericField } from "@/lib/numeric-field";
import { NumericFieldNote } from "@/components/saasly/numeric-note";
import {
  ArrowRight, Calculator, CalendarClock, ClipboardList, FileText,
  Landmark, Scale, Sigma, Table2, TriangleAlert, Wallet,
} from "lucide-react";
import { SampleHero } from "@/components/saasly/hero";
import { ImageBand } from "@/components/saasly/home-visuals";
import {
  ChecklistPanel, ColumnChart, FlowSteps, GradientCards, SplitPanel, VividCarousel,
} from "@/components/saasly/page-visuals";
import { MascotChat, PageTools } from "@/components/saasly/value-stack";
import { DisclosureNote } from "@/components/saasly/site";
import { breadcrumbSchema, faqSchema, jsonLdScript, pageHead } from "@/lib/catalog";

// Primary keyword: is deferred revenue a current liability. Rules checked
// against ASC 606-10-45-2, IFRS 15 paragraph 106 and ASC 210-10-45 on
// Dec 30, 2026. Every worked number is an example only, recomputed by hand.
const faqs = [
  { question: "Where does deferred revenue go on a balance sheet?", answer: "Under liabilities. The part you expect to earn within the next 12 months, or one operating cycle if that is longer, goes in current liabilities. Any part to be earned after that goes in noncurrent liabilities, often on its own deferred revenue line." },
  { question: "How do I record deferred revenue?", answer: "When the customer pays in advance, debit Cash and credit Deferred Revenue. If payment is due before delivery under an unconditional right, debit Accounts Receivable and credit Deferred Revenue instead. As you deliver, debit Deferred Revenue and credit Revenue for the part earned." },
  { question: "How is deferred revenue treated in accounting?", answer: "Under accrual accounting it is a contract liability under ASC 606 in the United States and IFRS 15 internationally. It stays on the balance sheet until the goods or services are delivered, then moves to the income statement as recognized revenue." },
  { question: "What type of account is deferred revenue?", answer: "A balance sheet liability account with a normal credit balance. Most of it is usually current, because most prepayments run a year or less. Multi year prepayments split between current and noncurrent." },
  { question: "Is deferred revenue a liability or an asset?", answer: "A liability. The cash, or the receivable when payment is due, is the asset. Deferred revenue is the delivery you still owe against that cash, so it sits on the liability side until earned." },
  { question: "What is the double entry for deferred revenue?", answer: "Two entries. On prepayment: debit Cash, credit Deferred Revenue. On delivery each period: debit Deferred Revenue, credit Revenue. Example only: $24,000 for 24 months is $1,000 a month, so $1,000 moves from liability to revenue every month." },
  { question: "What is the adjusting entry for deferred revenue?", answer: "At period end, debit Deferred Revenue and credit Revenue for the amount earned in the period. A second adjusting step reclassifies the next 12 months of a multi year balance from noncurrent to current as delivery gets closer." },
  { question: "Does deferred revenue show up on a cash flow statement?", answer: "Yes, inside operating activities. An increase in deferred revenue is added back to net income because cash arrived before revenue was recognized. A decrease is subtracted, because revenue was recognized without new cash." },
  { question: "How to pass entry for deferred revenue?", answer: "Same two entries: debit Cash and credit Deferred Revenue when paid in advance, then debit Deferred Revenue and credit Revenue as you deliver. If the customer cancels, debit Deferred Revenue and credit Cash for the refunded unearned part." },
  { question: "Does deferred revenue get amortized?", answer: "People say amortized, but strictly it is recognized as revenue over the delivery period. A two year prepayment delivered evenly is recognized in 24 equal monthly slices, and the liability drains to zero." },
  { question: "What is the difference between revenue and deferred revenue?", answer: "Revenue is earned and sits on the income statement. Deferred revenue is not yet earned and sits on the balance sheet as a liability. The same dollars move from deferred revenue to revenue as delivery happens." },
  { question: "Is deferred revenue expenditure an asset or liability?", answer: "A liability, not an asset and not expenditure. The cash received is the asset. Deferred revenue is the obligation to deliver, or to refund if you cannot deliver." },
  { question: "When should you record deferred revenue?", answer: "When the customer pays, or when payment becomes due under an unconditional right, whichever is earlier, if that is before you transfer the goods or services. That is ASC 606-10-45-2 and IFRS 15 paragraph 106." },
  { question: "What is deferred revenue in simple terms?", answer: "Money a customer paid you for work you have not done yet. You hold the cash, you owe the delivery, so accounting calls it a liability until you earn it." },
  { question: "What are deferred revenues classified as?", answer: "Current liability for the part expected to be earned within 12 months or one operating cycle, and noncurrent liability for the part beyond that. The split is reviewed and reclassified every reporting period." },
];

export const Route = createFileRoute("/is-deferred-revenue-a-current-liability")({
  head: () => ({
    ...pageHead(
      "Is Deferred Revenue a Current Liability? 2027",
      "Is deferred revenue a current liability? Usually yes. The 12 month test, current vs noncurrent split, reclassification and a free helper.",
      "/is-deferred-revenue-a-current-liability",
    ),
    scripts: [
      jsonLdScript(breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Is Deferred Revenue a Liability", path: "/is-deferred-revenue-a-liability" },
        { name: "Is Deferred Revenue a Current Liability", path: "/is-deferred-revenue-a-current-liability" },
      ])),
      jsonLdScript(faqSchema(faqs)),
    ],
  }),
  component: IsDeferredRevenueACurrentLiability,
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

function CurrentSplitHelper() {
  const [amountText, setAmountText] = useState("24000"); const amount = parseNumericField(amountText, 0, 100000000);
  const [termText, setTermText] = useState("24"); const term = parseNumericField(termText, 0, 120, { integer: true });
  const [doneText, setDoneText] = useState("6"); const done = parseNumericField(doneText, 0, 120, { integer: true });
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
      <h3 className="copy-widget-title">Current vs Noncurrent Split Helper</h3>
      <p>Enter the amount paid in advance, the full term in months, and how many months you have already delivered. The helper assumes even delivery each month. Current is the next 12 months of delivery, noncurrent is everything after that.</p>
      {field("Amount paid in advance, in dollars", amountText, setAmountText, 0, 100000000)}
      {field("Full term, in months", termText, setTermText, 0, 120, true)}
      {field("Months already delivered", doneText, setDoneText, 0, 120, true)}
      <div className="hub-table-wrap">
        <table className="hub-table">
          <caption className="hub-table-caption">Your current and noncurrent split</caption>
          <tbody>
            <tr><td>Revenue recognized per month</td><td>{money(r.monthly)}</td></tr>
            <tr><td>Already earned and moved to revenue</td><td>{money(r.recognized)}</td></tr>
            <tr><td>Total deferred revenue remaining</td><td>{money(r.remaining)}</td></tr>
            <tr><td>Current liability, next 12 months</td><td>{money(r.current)}</td></tr>
            <tr><td>Noncurrent liability, beyond 12 months</td><td>{money(r.noncurrent)}</td></tr>
          </tbody>
        </table>
      </div>
      {done > term ? <p className="numeric-note numeric-note-block" role="alert">Months already delivered are more than the full term, so nothing should remain deferred. Check both month counts.</p> : null}
      <p className="tool-note">Worked check: $24,000 over 24 months is $1,000 a month. After 6 months, $6,000 is earned, $18,000 remains, split $12,000 current and $6,000 noncurrent. Try $2,400 over 24 months with 3 delivered: $2,100 remains, $1,200 current and $900 noncurrent.</p>
    </div>
  );
}

function IsDeferredRevenueACurrentLiability() {
  return (
    <main className="page-vivid">
      <SampleHero
        breadcrumb={<nav className="hub-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><ArrowRight size={12} aria-hidden="true" /><Link to="/is-deferred-revenue-a-liability">Is Deferred Revenue a Liability</Link><ArrowRight size={12} aria-hidden="true" /><span aria-current="page">Is Deferred Revenue a Current Liability</span></nav>}
        eyebrow="Accounting, Plain Words · 2027"
        title="Is Deferred Revenue a Current Liability"
        subcopy="Usually yes. The part you will earn in the next 12 months is current, the rest is noncurrent. Here is the test, the split and the reclassification."
        primary={{ label: "See the Test", href: "#test" }}
        secondary={{ label: "Use the Helper", href: "#calculator" }}
        trust={["ASC 606, IFRS 15 and ASC 210 checked", "Worked examples, recomputed", "No sign up"]}
        caption="Twelve months decides the line it sits on."
        chip={{ label: "Short answer", detail: "Current for the next 12 months of delivery" }}
      />
      <PageTools title="Is Deferred Revenue a Current Liability" summary="Is deferred revenue a current liability? Usually yes. The 12 month test, current vs noncurrent split, reclassification and a free helper." pdfHref="/pdf/is-deferred-revenue-a-current-liability-guide.pdf" pdfLabel="Free PDF: Current Liability Guide" />

      <section className="container section" aria-label="The short answer">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE SHORT ANSWER</span>
          <h2>Is Deferred Revenue a <span>Current Liability?</span></h2>
          <p className="hub-direct-answer">
            Usually yes. Deferred revenue is a current liability for the
            part you expect to earn within the next 12 months, or one
            operating cycle if that runs longer. Any part to be delivered
            after that is a noncurrent liability. Annual plans are
            therefore all current, while multi year prepayments split
            across both lines.
          </p>
        </div></div>
        <ImageBand
          src="/pages/is-deferred-revenue-a-current-liability.webp"
          alt="Glowing twelve month timeline at twilight splitting a prepaid balance into current and noncurrent parts"
          title="One balance, two balance sheet lines"
          text="The delivery calendar decides the split. Next 12 months current, everything after that noncurrent."
          chips={["12 month test", "Operating cycle", "Current portion", "Reclassification"]}
        />
        <nav className="hub-toc" aria-label="On this page">
          <a href="#test">The 12 Month Test</a><a href="#split">Current or Noncurrent</a>
          <a href="#balance">Balance Sheet</a><a href="#reclassify">Reclassification</a>
          <a href="#working">Working Capital</a><a href="#mistakes">Mistakes</a>
          <a href="#calculator">Helper</a><a href="#related">Related Guides</a>
          <a href="#faq">FAQ</a>
        </nav>
        <div className="hub-problem-strip glass">
          <div><CalendarClock size={22} /><strong>Annual plan prepaid?</strong><span>All current, earned within 12 months.</span></div>
          <div><Table2 size={22} /><strong>Multi year prepayment?</strong><span>Split current and noncurrent.</span></div>
          <div><Landmark size={22} /><strong>Which rule decides?</strong><span>ASC 210, one year or operating cycle.</span></div>
          <div><TriangleAlert size={22} /><strong>All left in current?</strong><span>Working capital looks worse than it is.</span></div>
        </div>
      </section>

      <section className="container section hv-light hv-light-cream" id="test">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE CLASSIFICATION TEST</span>
          <h2>The 12 Month and <span>Operating Cycle Test</span></h2>
          <p>
            Current means settled within one year, or within the normal
            operating cycle if that cycle is longer than a year. That is
            the ASC 210 balance sheet rule. For deferred revenue,
            settled means delivered and recognized as revenue, not paid
            back in cash.
          </p>
        </div></div>
        <FlowSteps
          title="How the current portion is decided"
          note="Example numbers only"
          steps={[
            [Wallet, "Customer prepays", "Cash or amount due recorded"],
            [ClipboardList, "Liability recorded", "Contract liability under ASC 606"],
            [CalendarClock, "Delivery calendar set", "When each slice is earned"],
            [Scale, "Next 12 months current", "The rest stays noncurrent"],
            [Table2, "Reclassified each period", "Slices move as time passes"],
          ]}
          caption="Example only: $24,000 prepaid for 24 months of access, delivered evenly at $1,000 a month. On day one, $12,000 is current and $12,000 is noncurrent."
        />
        <VividCarousel
          title="Current, noncurrent, or both"
          caption="The contract length and delivery date decide, whatever label the balance sheet uses."
          items={[
            { name: "Annual software plan", tag: "All current", text: "A year paid upfront is earned within 12 months, so the whole balance is a current liability." },
            { name: "Monthly billing", tag: "All current, small", text: "Only the unused part of the current month sits deferred, and it clears within weeks." },
            { name: "Two or three year prepayment", tag: "Split balance", text: "Next 12 months current, the remaining years noncurrent, reclassified every period." },
            { name: "Event tickets next season", tag: "Depends on date", text: "Current if the event falls within 12 months, noncurrent if it is further away." },
            { name: "Gift cards", tag: "Usually current", text: "Expected redemption inside a year keeps most gift card balances in current liabilities." },
            { name: "Long operating cycle", tag: "Cycle wins", text: "Where the operating cycle runs past a year, that longer cycle sets the current boundary." },
          ]}
        />
        <InlineQuestions items={[
          { question: "Is deferred revenue always a current liability?", answer: "No. Only the part to be earned within 12 months, or one operating cycle, is current. Multi year prepayments carry a noncurrent part too." },
          { question: "What are deferred revenues classified as?", answer: "Current liability for the next 12 months of delivery, noncurrent liability for anything beyond that." },
          { question: "What type of account is deferred revenue?", answer: "A balance sheet liability with a normal credit balance, also called unearned revenue or a contract liability." },
        ]} />
      </section>

      <section className="container section" id="split">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE SPLIT, WORKED</span>
          <h2>Deferred Revenue Current <span>or Noncurrent?</span></h2>
          <p>
            It can be both at once. The current portion is simply the
            next 12 months of scheduled recognition. Everything after
            that stays noncurrent until time brings it inside the
            12 month window.
          </p>
        </div></div>
        <SplitPanel
          goodTitle="Current portion"
          good={["Earned within the next 12 months", "Or within one operating cycle if longer", "Counts in working capital and current ratio", "Annual plans sit here in full"]}
          badTitle="Noncurrent portion"
          bad={["Earned more than 12 months from now", "Year two and beyond of multi year deals", "Outside working capital until reclassified", "Moves to current as delivery approaches"]}
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">Example only: $24,000 prepaid for two years, $1,000 recognized a month</caption>
            <thead><tr><th>Date</th><th>Total deferred</th><th>Current, next 12 months</th><th>Noncurrent</th></tr></thead>
            <tbody>
              <tr><td>Day one</td><td>$24,000</td><td>$12,000</td><td>$12,000</td></tr>
              <tr><td>After 6 months</td><td>$18,000</td><td>$12,000</td><td>$6,000</td></tr>
              <tr><td>After 12 months</td><td>$12,000</td><td>$12,000</td><td>$0</td></tr>
              <tr><td>After 24 months</td><td>$0</td><td>$0</td><td>$0</td></tr>
            </tbody>
          </table>
        </div>
        <ColumnChart
          title="Current portion as delivery happens"
          note="Example above, dollars classified current"
          cols={[
            { label: "Day one", value: 12000, display: "$12,000" },
            { label: "After 6 months", value: 12000, display: "$12,000" },
            { label: "After 12 months", value: 12000, display: "$12,000" },
            { label: "After 24 months", value: 0, display: "$0" },
          ]}
          caption="The current portion stays at the next 12 months of delivery while the noncurrent tail drains into it, then the whole balance runs down to zero."
        />
        <InlineQuestions items={[
          { question: "Is deferred revenue a noncurrent liability?", answer: "Partly, on multi year prepayments. The slice to be earned after 12 months is noncurrent until reclassified." },
          { question: "How is deferred revenue treated in accounting?", answer: "Contract liability first under ASC 606 and IFRS 15, then revenue as delivery happens, split current and noncurrent by timing." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="balance">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">WHERE IT SITS</span>
          <h2>Deferred Revenue on the <span>Balance Sheet</span></h2>
          <p>
            Public companies often show two lines, deferred revenue
            current and deferred revenue noncurrent, sometimes labeled
            contract liabilities. Smaller businesses usually show one
            current line, because annual terms dominate and the whole
            balance clears inside a year.
          </p>
        </div></div>
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">Balance sheet classification at a glance, checked December 30, 2026</caption>
            <thead><tr><th>Balance</th><th>Classification</th><th>Why</th></tr></thead>
            <tbody>
              <tr><td>Deferred revenue, next 12 months</td><td>Current liability</td><td>Delivery and recognition inside one year</td></tr>
              <tr><td>Deferred revenue, beyond 12 months</td><td>Noncurrent liability</td><td>Multi year prepayment not yet due for delivery</td></tr>
              <tr><td>Cash received from customer</td><td>Current asset</td><td>The asset side of the same prepayment</td></tr>
              <tr><td>Accrued revenue, contract asset</td><td>Asset, current or split</td><td>Delivered first, billing or payment later</td></tr>
            </tbody>
          </table>
        </div>
        <GradientCards cols={3} items={[
          [Wallet, "Settled by Service, Not Cash", "Unlike a loan or a payable, current deferred revenue is normally cleared by delivering, not by writing a check. Lenders who miss that misread the balance sheet."],
          [ClipboardList, "Billed but Not Paid Yet", "If payment is due before delivery, a receivable and the contract liability are recorded together, and the same current split applies."],
          [TriangleAlert, "Refundable Changes the Story", "If customers can cancel for cash refunds, part of the balance may really be repaid in cash. Contract terms decide, so read them before classifying."],
        ]} />
      </section>

      <section className="container section" id="reclassify">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">KEEPING IT CURRENT</span>
          <h2>Reclassifying the <span>Current Portion</span></h2>
          <p>
            The split is not set once and forgotten. Every reporting
            period, another slice of a multi year balance crosses into
            the next 12 months and moves from noncurrent to current,
            while the earned slice leaves deferred revenue entirely.
          </p>
        </div></div>
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">Example only: $2,400 paid October 1 for 24 months, $100 a month, at December 31</caption>
            <thead><tr><th>Item</th><th>Amount</th><th>Working</th></tr></thead>
            <tbody>
              <tr><td>Cash received</td><td>$2,400</td><td>24 months at $100</td></tr>
              <tr><td>Earned by December 31</td><td>$300</td><td>3 months delivered</td></tr>
              <tr><td>Deferred revenue remaining</td><td>$2,100</td><td>$2,400 minus $300</td></tr>
              <tr><td>Current portion</td><td>$1,200</td><td>Next 12 months at $100</td></tr>
              <tr><td>Noncurrent portion</td><td>$900</td><td>Last 9 months at $100</td></tr>
            </tbody>
          </table>
        </div>
        <p className="copy-body">
          Year end cut-off is where this bites. A contract signed in
          October does not reset the clock in January. The current
          portion is always measured from the balance sheet date, so
          the schedule behind the balance has to track every contract
          start date, term, cancellation and upgrade.
        </p>
        <InlineQuestions items={[
          { question: "What is the adjusting entry for deferred revenue?", answer: "Debit Deferred Revenue, credit Revenue for the earned part, and reclassify the next 12 months from noncurrent to current." },
          { question: "Does deferred revenue get amortized?", answer: "Strictly it is recognized as revenue over the delivery period, in monthly slices when delivery is even." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-cream" id="working">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">WHY THE LABEL MATTERS</span>
          <h2>Working Capital and the <span>Current Ratio</span></h2>
          <p>
            Current deferred revenue sits inside working capital, so
            healthy annual prepayments can make a growing software
            business look weaker than it is. Cash rises and the current
            liability rises by the same amount, pulling the current
            ratio toward 1.0 even though the balance is settled by
            service.
          </p>
        </div></div>
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">Example only: working capital with current deferred revenue</caption>
            <thead><tr><th>Item</th><th>Amount</th></tr></thead>
            <tbody>
              <tr><td>Current assets</td><td>$500,000</td></tr>
              <tr><td>Other current liabilities</td><td>$100,000</td></tr>
              <tr><td>Current deferred revenue</td><td>$180,000</td></tr>
              <tr><td>Total current liabilities</td><td>$280,000</td></tr>
              <tr><td>Working capital</td><td>$220,000</td></tr>
              <tr><td>Current ratio</td><td>1.79</td></tr>
            </tbody>
          </table>
        </div>
        <div className="hub-two-cards copy-gap">
          <article className="glass hub-check-card">
            <h3>Read It With the Cash</h3>
            <p>Prepayments add cash and liability together. Judge the ratio alongside the bank balance and the cost of delivering what was sold, not on the ratio alone.</p>
          </article>
          <article className="glass hub-check-card">
            <h3>When It Really Is a Warning</h3>
            <p>The prepaid cash is spent, delivery costs more than the price charged, or refunds are likely. Then current deferred revenue is a real claim on future cash.</p>
          </article>
        </div>
      </section>

      <section className="container section" id="mistakes">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">CLASSIFICATION ERRORS</span>
          <h2>Current Liability <span>Mistakes to Avoid</span></h2>
          <p>
            Most errors are timing errors, not concept errors. The
            balance is right, the line it sits on is wrong, and working
            capital, covenants and buyer diligence all read it wrong.
          </p>
        </div></div>
        <ChecklistPanel title="Deferred revenue classification checklist" items={[
          "Leaving a multi year prepayment entirely in current liabilities",
          "Never reclassifying noncurrent slices as they enter the next 12 months",
          "Measuring the current portion from contract start instead of the balance sheet date",
          "Calling the whole balance noncurrent because the contract is long",
          "Forgetting cancellations, credits and upgrades in the schedule",
          "Treating refundable balances as settled by service only",
          "Booking annual prepayments as revenue so no liability ever appears",
        ]} />
        <p className="copy-body">
          One honest limit: this page explains the general classification
          mechanics, it is not accounting or tax advice for a specific
          contract. Operating cycle length, refund terms and tax rules
          for advance payments can change the answer, so a qualified
          accountant should confirm anything material.
        </p>
      </section>

      <section className="container section hv-light hv-light-sky" id="calculator">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">FREE WORKING HELPER</span>
          <h2>Current vs Noncurrent <span>Split Helper</span></h2>
          <p>Enter a prepayment and see how much is current, how much is noncurrent, and what is already earned.</p>
        </div></div>
        <CurrentSplitHelper />
      </section>

      <section className="container section" id="related" aria-label="Related guides">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">KEEP READING</span>
          <h2>Related <span>Revenue Guides</span></h2>
          <p>The liability question itself, its unearned twin, and the revenue math next to them.</p>
        </div></div>
        <div className="tool-related-grid">
          <Link to="/is-deferred-revenue-a-liability" className="glass hub-related-card"><Scale size={24} /><h3>Is Deferred Revenue a Liability</h3><p>Why prepaid cash is owed delivery, the journal entries and the asset or liability answer.</p><span className="text-link">Read the liability guide <ArrowRight size={15} /></span></Link>
          <Link to="/is-unearned-revenue-a-liability" className="glass hub-related-card"><ClipboardList size={24} /><h3>Is Unearned Revenue a Liability</h3><p>The same balance under its other name, account type, entries and common mistakes.</p><span className="text-link">Read the unearned guide <ArrowRight size={15} /></span></Link>
          <Link to="/how-to-calculate-marginal-revenue" className="glass hub-related-card"><Calculator size={24} /><h3>How to Calculate Marginal Revenue</h3><p>Step by step from two periods, a table, a demand function and Excel, with examples.</p><span className="text-link">Read the steps <ArrowRight size={15} /></span></Link>
          <Link to="/marginal-revenue-formula" className="glass hub-related-card"><Sigma size={24} /><h3>Marginal Revenue Formula</h3><p>The formula explained with elasticity, marginal revenue product and a working calculator.</p><span className="text-link">Read the formula guide <ArrowRight size={15} /></span></Link>
        </div>
      </section>

      <section className="container section hv-light hv-light-sky" id="faq" aria-label="Frequently asked questions">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">QUESTIONS, ANSWERED</span>
          <h2>Is Deferred Revenue a Current Liability <span>FAQ</span></h2>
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
          <span className="eyebrow">NEXT 12 MONTHS DECIDES IT</span>
          <h2>Is Deferred Revenue a Current Liability<br /><span>Usually Yes, Split the Rest</span></h2>
          <p>Classify the next 12 months of delivery as current, keep the tail noncurrent, and reclassify every period.</p>
          <a href="#calculator" className="button primary">Use the Helper <ArrowRight size={18} /></a>
          <div className="cta-orbit" aria-hidden="true" />
        </div>
        <DisclosureNote />
      </section>
      <MascotChat pageTitle="Is Deferred Revenue a Current Liability" summary="Is deferred revenue a current liability? Usually yes. The 12 month test, current vs noncurrent split, reclassification and a free helper." faqs={faqs} />
    </main>
  );
}
