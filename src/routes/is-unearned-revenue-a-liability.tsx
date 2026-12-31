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

// Primary keyword: is unearned revenue a liability. Rules checked against
// ASC 606-10-45-2 and IFRS 15 paragraph 106 on Dec 30, 2026. Every worked
// number is an example only, recomputed by hand.
const faqs = [
  { question: "What type of account is unearned revenue?", answer: "A balance sheet liability account with a normal credit balance. It is not a revenue account, even though revenue is in the name. The earned part moves to a revenue account only as you deliver." },
  { question: "What is accrued revenue vs unearned revenue?", answer: "They are mirror images. Unearned revenue is payment received before delivery, so it is a liability. Accrued revenue is delivery done before billing or payment, so it is an asset, often called a contract asset or unbilled receivable." },
  { question: "Is deferred revenue a liability?", answer: "Yes, and it is the same balance. Deferred revenue, unearned revenue and contract liability are three labels for money received, or due, before the goods or services are delivered." },
  { question: "Why is unearned revenue under liabilities?", answer: "Because the business owes the customer delivery, or a refund if it cannot deliver. A liability is an obligation to give up resources in the future, and prepaid work fits that exactly until it is earned." },
  { question: "What are common mistakes with unearned revenue?", answer: "Booking the advance as revenue on day one, leaving earned amounts sitting in the liability, putting multi year balances all in current liabilities, ignoring the refund obligation, and mixing it up with accrued liabilities." },
  { question: "What is another name for unearned revenue?", answer: "Deferred revenue is the common other name. The accounting standards, ASC 606 in the United States and IFRS 15 internationally, call the same balance a contract liability." },
  { question: "What is the double entry for unearned revenue?", answer: "On payment: debit Cash, credit Unearned Revenue. As you deliver: debit Unearned Revenue, credit Revenue. Example: $6,000 for 20 sessions is $300 a session, so each delivered session debits Unearned Revenue $300 and credits Revenue $300." },
  { question: "How do you account for accrued revenue?", answer: "The opposite way round. When you deliver before billing, debit Accrued Revenue or a contract asset and credit Revenue. When you later bill, debit Accounts Receivable and credit the accrued asset. No new revenue at billing." },
  { question: "Is unearned revenue a credit or a debit?", answer: "It normally carries a credit balance. A credit increases unearned revenue when the customer pays in advance. A debit reduces it as you earn the revenue or refund the customer." },
  { question: "Is unearned revenue the same as deferred revenue?", answer: "Yes, in substance they are the same liability and the accounting treatment is identical. Some writers use unearned for services and deferred for subscriptions, but that is naming habit, not a different rule." },
  { question: "What are the four current liabilities?", answer: "Common examples are accounts payable, accrued expenses such as wages owed, unearned revenue to be delivered within 12 months, and the current portion of long term debt. The exact list depends on the business." },
  { question: "Does unearned revenue count as a liability?", answer: "Yes, it counts in total liabilities until it is earned. Lenders and analysts read it differently from bank debt because it is settled by delivery, not by cash repayment, unless a refund is triggered." },
  { question: "Is unearned revenue considered an asset or a liability?", answer: "A liability. The cash you received, or the receivable when payment is due, is the asset. Unearned revenue is the delivery you still owe on the other side of that entry." },
  { question: "Where do you put unearned revenue on a balance sheet?", answer: "Under liabilities. The part to be delivered within 12 months goes in current liabilities. Any part beyond 12 months goes in noncurrent or long term liabilities." },
  { question: "Is unearned revenue a current liability?", answer: "Usually yes, because most prepayments are delivered within a year. Only the portion scheduled beyond 12 months is noncurrent, and that portion moves into current as the delivery date approaches." },
];

export const Route = createFileRoute("/is-unearned-revenue-a-liability")({
  head: () => ({
    ...pageHead(
      "Is Unearned Revenue a Liability? Yes 2027",
      "Is unearned revenue a liability? Yes. Account type, debit or credit, journal entries, vs deferred and accrued, and a free helper.",
      "/is-unearned-revenue-a-liability",
    ),
    scripts: [
      jsonLdScript(breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Is Deferred Revenue a Liability", path: "/is-deferred-revenue-a-liability" },
        { name: "Is Unearned Revenue a Liability", path: "/is-unearned-revenue-a-liability" },
      ])),
      jsonLdScript(faqSchema(faqs)),
    ],
  }),
  component: IsUnearnedRevenueALiability,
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

function UnearnedHelper() {
  const [amountText, setAmountText] = useState("6000"); const amount = parseNumericField(amountText, 0, 100000000);
  const [unitsText, setUnitsText] = useState("20"); const units = parseNumericField(unitsText, 0, 100000, { integer: true });
  const [doneText, setDoneText] = useState("5"); const done = parseNumericField(doneText, 0, 100000, { integer: true });
  const r = useMemo(() => {
    const total = Math.max(1, units);
    const delivered = Math.min(total, Math.max(0, done));
    const perUnit = amount / total;
    const earned = perUnit * delivered;
    const remaining = amount - earned;
    return { perUnit, earned, remaining };
  }, [amount, units, done]);
  const field = (label: string, value: string, set: (s: string) => void, min: number, max: number, integer = false) => (
    <label>{label}<input {...numericFieldProps(value, set, { integer })} /><NumericFieldNote text={value} min={min} max={max} integer={integer} /></label>
  );
  return (
    <div className="glass copy-widget">
      <h3 className="copy-widget-title">Unearned Service Revenue Helper</h3>
      <p>Enter the amount paid in advance, the total sessions, lessons or units sold, and how many you have already delivered. The helper assumes each unit is worth the same and shows what is earned, what is still unearned, and the refund if the customer cancels now.</p>
      {field("Amount paid in advance, in dollars", amountText, setAmountText, 0, 100000000)}
      {field("Total sessions or units sold", unitsText, setUnitsText, 0, 100000, true)}
      {field("Sessions or units already delivered", doneText, setDoneText, 0, 100000, true)}
      <div className="hub-table-wrap">
        <table className="hub-table">
          <caption className="hub-table-caption">Your unearned revenue position</caption>
          <tbody>
            <tr><td>Revenue earned per session or unit</td><td>{money(r.perUnit)}</td></tr>
            <tr><td>Already earned and moved to revenue</td><td>{money(r.earned)}</td></tr>
            <tr><td>Still unearned, owed as delivery</td><td>{money(r.remaining)}</td></tr>
            <tr><td>Refund owed if the customer cancels now</td><td>{money(r.remaining)}</td></tr>
          </tbody>
        </table>
      </div>
      {done > units ? <p className="numeric-note numeric-note-block" role="alert">Sessions or units already delivered are more than the total sold, so nothing should remain unearned. Check both counts.</p> : null}
      <p className="tool-note">Worked check: $6,000 for 20 sessions is $300 a session. After 5 sessions, $1,500 is earned and $4,500 stays unearned as a liability. If delivery is by time instead of units, the same math runs by month: $1,200 over 12 months earns $100 a month.</p>
    </div>
  );
}

function IsUnearnedRevenueALiability() {
  return (
    <main className="page-vivid">
      <SampleHero
        breadcrumb={<nav className="hub-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><ArrowRight size={12} aria-hidden="true" /><Link to="/is-deferred-revenue-a-liability">Is Deferred Revenue a Liability</Link><ArrowRight size={12} aria-hidden="true" /><span aria-current="page">Is Unearned Revenue a Liability</span></nav>}
        eyebrow="Accounting, Plain Words · 2027"
        title="Is Unearned Revenue a Liability"
        subcopy="Yes. Money collected before delivery is work you still owe. Here is the account type, debit or credit, the entries, and how it differs from accrued revenue."
        primary={{ label: "See Why", href: "#why" }}
        secondary={{ label: "Use the Helper", href: "#calculator" }}
        trust={["ASC 606 and IFRS 15 checked", "Worked examples, recomputed", "No sign up"]}
        caption="Paid in advance, not yet earned."
        chip={{ label: "Short answer", detail: "Yes, a liability until delivered" }}
      />
      <PageTools title="Is Unearned Revenue a Liability" summary="Is unearned revenue a liability? Yes, until delivery. Account type, debit or credit, journal entries, vs deferred and accrued, and a free helper." pdfHref="/pdf/is-unearned-revenue-a-liability-guide.pdf" pdfLabel="Free PDF: Unearned Revenue Guide" />

      <section className="container section" aria-label="The short answer">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE SHORT ANSWER</span>
          <h2>Is Unearned Revenue <span>a Liability?</span></h2>
          <p className="hub-direct-answer">
            Yes, unearned revenue is a liability on the balance sheet
            because the company has collected cash upfront and still owes
            the customer a good, a service, or a refund. It is also called
            deferred revenue, and the standards call it a contract
            liability. It becomes revenue only as delivery happens.
          </p>
        </div></div>
        <ImageBand
          src="/pages/is-unearned-revenue-a-liability.webp"
          alt="Glowing steps rising at twilight, each step a session delivered and revenue earned"
          title="Each delivery earns one slice"
          text="Until a slice is delivered, its value stays in unearned revenue, a liability owed to the customer."
          chips={["Normal credit balance", "Unearned service revenue", "Vs deferred revenue", "Journal entries"]}
        />
        <nav className="hub-toc" aria-label="On this page">
          <a href="#why">Why a Liability</a><a href="#account">Account Type</a>
          <a href="#entry">Journal Entry</a><a href="#deferred">Vs Deferred</a>
          <a href="#accrued">Vs Accrued</a><a href="#mistakes">Common Mistakes</a>
          <a href="#calculator">Helper</a><a href="#related">Related Guides</a>
          <a href="#faq">FAQ</a>
        </nav>
        <div className="hub-problem-strip glass">
          <div><Wallet size={22} /><strong>Cash already banked?</strong><span>Cash is the asset. Delivery owed is the liability.</span></div>
          <div><Scale size={22} /><strong>Debit or credit?</strong><span>Normal credit balance, debit as you earn.</span></div>
          <div><Table2 size={22} /><strong>Current or long term?</strong><span>Split by delivery within 12 months.</span></div>
          <div><TriangleAlert size={22} /><strong>Booked it as income?</strong><span>Revenue is overstated until delivery.</span></div>
        </div>
      </section>

      <section className="container section hv-light hv-light-cream" id="why">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE REASON</span>
          <h2>Why Is Unearned Revenue <span>a Liability?</span></h2>
          <p>
            The word revenue in the name causes the confusion. Nothing has
            been earned yet, so accounting refuses to call it income. You
            hold the customer money and owe future delivery, which is the
            definition of a liability, however healthy the prepayment is
            for cash flow.
          </p>
        </div></div>
        <FlowSteps
          title="How unearned revenue becomes earned"
          note="Example numbers only"
          steps={[
            [Wallet, "Customer prepays", "Cash arrives before delivery"],
            [ClipboardList, "Liability recorded", "Credit unearned revenue"],
            [Table2, "Sessions delivered", "Work performed unit by unit"],
            [Sigma, "Revenue recognized", "Debit unearned, credit revenue"],
            [Scale, "Balance reaches zero", "Nothing left owed"],
          ]}
          caption="Example only: a customer pays $6,000 upfront for 20 sessions at $300 each. Every delivered session moves $300 from unearned revenue into revenue, and the liability falls to $0 after session 20."
        />
        <VividCarousel
          title="Where unearned revenue shows up"
          caption="Any business paid before it performs carries this liability, whatever the account is named."
          items={[
            { name: "Lessons and coaching packages", tag: "Unearned service revenue", text: "Paid for ten lessons, taught three. Seven lessons of value still sit in the liability." },
            { name: "Subscriptions and memberships", tag: "Recurring access", text: "Annual plans and memberships collected first, delivered month by month." },
            { name: "Retainers and deposits", tag: "Professional services", text: "Client money held against work not yet done stays unearned until the work happens." },
            { name: "Tickets and events", tag: "Point in time", text: "The full amount stays a liability until the event, then it is earned at once." },
            { name: "Gift cards", tag: "Stored value", text: "Cash today, goods later. The liability waits until redemption or breakage rules apply." },
            { name: "Rent and insurance prepaid", tag: "Time based", text: "Collected for future months and earned evenly as each month passes." },
          ]}
        />
        <InlineQuestions items={[
          { question: "Why is unearned revenue under liabilities?", answer: "Because delivery, or a refund, is still owed. That obligation is a liability until the work is done." },
          { question: "Does unearned revenue count as a liability?", answer: "Yes, in total liabilities until earned, though it is settled by delivery rather than cash repayment." },
          { question: "Where do you put unearned revenue on a balance sheet?", answer: "Under liabilities: current within 12 months of delivery, noncurrent beyond that." },
        ]} />
      </section>

      <section className="container section" id="account">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">ACCOUNT TYPE, SETTLED</span>
          <h2>What Type of Account Is <span>Unearned Revenue?</span></h2>
          <p>
            A balance sheet liability account with a normal credit
            balance. It is not an asset, not a contra asset, not an
            expense and not equity. Both sides of the first entry exist
            at once: cash or a receivable on the asset side, unearned
            revenue facing it as the liability.
          </p>
        </div></div>
        <SplitPanel
          goodTitle="Credit side: unearned revenue grows"
          good={["Customer pays in advance", "Payment becomes due before delivery", "Normal credit balance, CR", "Shown under liabilities"]}
          badTitle="Debit side: unearned revenue shrinks"
          bad={["Session, month or goods delivered", "Customer cancels and is refunded", "Debit reduces the liability", "Credit moves to revenue or cash out"]}
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">Unearned revenue against the accounts it gets confused with</caption>
            <thead><tr><th>Account</th><th>Type</th><th>Normal balance</th></tr></thead>
            <tbody>
              <tr><td>Unearned revenue</td><td>Liability</td><td>Credit</td></tr>
              <tr><td>Cash received</td><td>Asset</td><td>Debit</td></tr>
              <tr><td>Accounts receivable</td><td>Asset</td><td>Debit</td></tr>
              <tr><td>Earned revenue</td><td>Income statement revenue</td><td>Credit</td></tr>
              <tr><td>Accrued revenue, contract asset</td><td>Asset</td><td>Debit</td></tr>
            </tbody>
          </table>
        </div>
        <p className="copy-body">
          Is unearned service revenue a liability too? Yes, it is the same
          account named for services: unearned lesson revenue, unearned
          ticket revenue, unearned subscription revenue. The name should
          describe what is owed, and every version stays a liability
          until performance. Cash basis businesses are the exception,
          booking income on receipt with no unearned balance at all.
        </p>
        <InlineQuestions items={[
          { question: "Is unearned revenue a credit or a debit?", answer: "Normal credit balance. Credit on prepayment, debit as you earn it or refund it." },
          { question: "Is unearned revenue considered an asset or a liability?", answer: "A liability. The cash or receivable is the asset on the other side of the entry." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="entry">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE BOOKKEEPING</span>
          <h2>Unearned Revenue <span>Journal Entry</span></h2>
          <p>
            Two entries run the whole life of a prepayment, plus a third
            for refunds. Example only: $6,000 paid upfront for 20
            sessions, $300 a session, delivered one by one.
          </p>
        </div></div>
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">Journal entries for a $6,000 service package, example only</caption>
            <thead><tr><th>When</th><th>Debit</th><th>Credit</th><th>Amount</th></tr></thead>
            <tbody>
              <tr><td>Customer pays upfront</td><td>Cash</td><td>Unearned Revenue</td><td>$6,000</td></tr>
              <tr><td>Each session delivered</td><td>Unearned Revenue</td><td>Service Revenue</td><td>$300</td></tr>
              <tr><td>After 5 sessions</td><td colSpan={2}>Earned $1,500, still unearned $4,500</td><td>$4,500</td></tr>
              <tr><td>Cancel after 5, refund rest</td><td>Unearned Revenue</td><td>Cash</td><td>$4,500</td></tr>
            </tbody>
          </table>
        </div>
        <ColumnChart
          title="Unearned balance as sessions are delivered"
          note="Example above, dollars still owed"
          cols={[
            { label: "Day one", value: 6000, display: "$6,000" },
            { label: "After 5 sessions", value: 4500, display: "$4,500" },
            { label: "After 10 sessions", value: 3000, display: "$3,000" },
            { label: "After 20 sessions", value: 0, display: "$0" },
          ]}
          caption="The liability drains by $300 with every delivered session. Time based plans drain the same way by month: $1,200 over 12 months earns $100 a month."
        />
        <GradientCards cols={3} items={[
          [Wallet, "Billed but Not Paid Yet", "If payment is due under an unconditional right before delivery, record a receivable and the unearned liability together. Cash is not required."],
          [ClipboardList, "Delivered All at Once", "Tickets and shipped goods stay fully unearned, then move to revenue in one step on delivery."],
          [Landmark, "The Rule Behind It", "ASC 606-10-45-2 and IFRS 15 paragraph 106: payment made or due, whichever is earlier, before transfer means a contract liability."],
        ]} />
      </section>

      <section className="container section" id="deferred">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">SAME OR DIFFERENT</span>
          <h2>Unearned Revenue vs <span>Deferred Revenue</span></h2>
          <p>
            Same balance, same entries, same balance sheet home. The
            standards allow either label, so one company reports unearned
            revenue and another reports deferred revenue for identical
            prepayments. Contract liability is the formal name in ASC 606
            and IFRS 15.
          </p>
        </div></div>
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">Three names, one balance, checked December 30, 2026</caption>
            <thead><tr><th>Label</th><th>Where you see it</th><th>Treatment</th></tr></thead>
            <tbody>
              <tr><td>Unearned revenue</td><td>Textbooks, services, older statements</td><td>Liability until delivered</td></tr>
              <tr><td>Deferred revenue</td><td>Software reports, subscriptions, board decks</td><td>Liability until delivered</td></tr>
              <tr><td>Contract liability</td><td>ASC 606 and IFRS 15, footnote disclosures</td><td>Liability until delivered</td></tr>
            </tbody>
          </table>
        </div>
        <p className="copy-body">
          Some guides split hairs and reserve unearned for services and
          deferred for subscriptions or goods. That is naming habit, not
          a different accounting rule, and no source checked for this
          page treats the entries differently. Pick one label, use it
          consistently, and disclose the policy.
        </p>
        <InlineQuestions items={[
          { question: "Is unearned revenue the same as deferred revenue?", answer: "Yes, same liability and same entries. Contract liability is the standards name for both." },
          { question: "What is another name for unearned revenue?", answer: "Deferred revenue, or contract liability under ASC 606 and IFRS 15." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-cream" id="accrued">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE MIRROR IMAGE</span>
          <h2>Accrued Revenue vs <span>Unearned Revenue</span></h2>
          <p>
            One test sorts them: what came first, cash or delivery? Cash
            first is unearned revenue, a liability. Delivery first is
            accrued revenue, an asset. Accrued liability is a different
            animal again: an expense incurred but not yet paid.
          </p>
        </div></div>
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">Unearned revenue against its neighbors</caption>
            <thead><tr><th>Term</th><th>What happened first</th><th>Balance sheet side</th></tr></thead>
            <tbody>
              <tr><td>Unearned revenue</td><td>Customer paid, delivery later</td><td>Liability</td></tr>
              <tr><td>Accrued revenue, contract asset</td><td>Delivered, billing or payment later</td><td>Asset</td></tr>
              <tr><td>Accrued liability</td><td>Expense incurred, payment later</td><td>Liability</td></tr>
              <tr><td>Accounts receivable</td><td>Delivered and billed, cash later</td><td>Asset</td></tr>
            </tbody>
          </table>
        </div>
        <div className="hub-two-cards copy-gap">
          <article className="glass hub-check-card">
            <h3>Current Liability, Mostly</h3>
            <p>Delivery within 12 months makes unearned revenue a current liability, alongside accounts payable, accrued expenses and the current portion of long term debt.</p>
          </article>
          <article className="glass hub-check-card">
            <h3>Long Term Portion</h3>
            <p>Multi year prepayments split: next 12 months current, the rest noncurrent, reclassified every year as delivery gets closer.</p>
          </article>
        </div>
      </section>

      <section className="container section" id="mistakes">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">WHERE IT GOES WRONG</span>
          <h2>Common Mistakes with <span>Unearned Revenue</span></h2>
          <p>
            Every mistake below either overstates revenue, hides what is
            owed, or leaves earned money stranded in the liability. All
            of them are schedule discipline, not hard accounting.
          </p>
        </div></div>
        <ChecklistPanel title="Unearned revenue mistakes to avoid" items={[
          "Booking the full advance as revenue on the day cash arrives",
          "Calling it an asset or equity because the cash feels like yours",
          "Leaving delivered sessions sitting in the unearned balance",
          "Putting multi year prepayments all in current liabilities",
          "Forgetting the receivable and liability pair when payment is due before delivery",
          "Spending prepaid cash with no plan for delivery costs or refunds",
          "Treating the book balance as the tax answer without checking advance payment tax rules",
        ]} />
        <p className="copy-body">
          One honest limit: this page explains the general accounting
          mechanics, it is not accounting or tax advice for a specific
          contract. Tax treatment of advance payments can differ from
          the books, and contract terms decide the entries, so a
          qualified accountant should confirm anything material.
        </p>
      </section>

      <section className="container section hv-light hv-light-sky" id="calculator">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">FREE WORKING HELPER</span>
          <h2>Unearned Service Revenue <span>Helper</span></h2>
          <p>Enter a prepaid package and see the value per session, what is earned, and what is still unearned.</p>
        </div></div>
        <UnearnedHelper />
      </section>

      <section className="container section" id="related" aria-label="Related guides">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">KEEP READING</span>
          <h2>Related <span>Revenue Guides</span></h2>
          <p>The deferred revenue twin, its current liability test, plus revenue math and invoicing.</p>
        </div></div>
        <div className="tool-related-grid">
          <Link to="/is-deferred-revenue-a-liability" className="glass hub-related-card"><Scale size={24} /><h3>Is Deferred Revenue a Liability</h3><p>The same balance under its other name, with the current and noncurrent split helper.</p><span className="text-link">Read the deferred guide <ArrowRight size={15} /></span></Link>
          <Link to="/is-deferred-revenue-a-current-liability" className="glass hub-related-card"><Sigma size={24} /><h3>Is Deferred Revenue a Current Liability?</h3><p>The 12 month test, current vs noncurrent split and reclassification, with a helper.</p><span className="text-link">Run the 12 month test <ArrowRight size={15} /></span></Link>
          <Link to="/how-to-calculate-marginal-revenue" className="glass hub-related-card"><Calculator size={24} /><h3>How to Calculate Marginal Revenue</h3><p>Step by step from two periods, a table, a demand function and Excel, with examples.</p><span className="text-link">Read the steps <ArrowRight size={15} /></span></Link>
          <Link to="/ai-invoice-generator" className="glass hub-related-card"><FileText size={24} /><h3>AI Invoice Generator</h3><p>Invoice tools compared, with totals worked out and the traps in fluent but wrong drafts.</p><span className="text-link">Compare invoice tools <ArrowRight size={15} /></span></Link>
        </div>
      </section>

      <section className="container section hv-light hv-light-sky" id="faq" aria-label="Frequently asked questions">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">QUESTIONS, ANSWERED</span>
          <h2>Is Unearned Revenue a Liability <span>FAQ</span></h2>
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
          <span className="eyebrow">PAID IN ADVANCE, NOT YET EARNED</span>
          <h2>Is Unearned Revenue a Liability<br /><span>Yes, Until You Deliver</span></h2>
          <p>Credit the liability on prepayment, debit it as you deliver, and keep the schedule honest every period.</p>
          <a href="#calculator" className="button primary">Use the Helper <ArrowRight size={18} /></a>
          <div className="cta-orbit" aria-hidden="true" />
        </div>
        <DisclosureNote />
      </section>
      <MascotChat pageTitle="Is Unearned Revenue a Liability" summary="Is unearned revenue a liability? Yes, until delivery. Account type, debit or credit, journal entries, vs deferred and accrued, and a free helper." faqs={faqs} />
    </main>
  );
}
