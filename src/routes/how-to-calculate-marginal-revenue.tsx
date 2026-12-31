import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { numericFieldProps, parseNumericField } from "@/lib/numeric-field";
import { NumericFieldNote } from "@/components/saasly/numeric-note";
import {
  ArrowRight, Calculator, ClipboardList, Compass, FileText,
  Scale, Sigma, Table2, TriangleAlert, TrendingDown, Wallet,
} from "lucide-react";
import { SampleHero } from "@/components/saasly/hero";
import { ImageBand } from "@/components/saasly/home-visuals";
import {
  ChecklistPanel, ColumnChart, FlowSteps, GradientCards, SplitPanel, VividCarousel,
} from "@/components/saasly/page-visuals";
import { MascotChat, PageTools } from "@/components/saasly/value-stack";
import { DisclosureNote } from "@/components/saasly/site";
import { breadcrumbSchema, faqSchema, jsonLdScript, pageHead } from "@/lib/catalog";

// Primary keyword: how to calculate marginal revenue. Step by step methods
// guide. Every worked number is an example only, recomputed by hand.
const faqs = [
  { question: "How do I calculate marginal revenue?", answer: "Find total revenue before and after the change, subtract to get the change in total revenue, subtract the quantities to get the change in quantity, then divide: marginal revenue equals change in total revenue divided by change in quantity. Example: revenue rises from $50,000 at 1,000 units to $52,800 at 1,100 units, so marginal revenue is $2,800 divided by 100, which is $28 per extra unit." },
  { question: "What is the marginal revenue formula?", answer: "Marginal revenue equals change in total revenue divided by change in quantity sold, written MR = ΔTR ÷ ΔQ. Total revenue itself is price multiplied by quantity. With a demand function, marginal revenue is the derivative of total revenue with respect to quantity." },
  { question: "How to calculate marginal revenue from a table?", answer: "Multiply price by quantity in each row to get total revenue, then for each step divide the change in total revenue by the change in quantity. If quantity rises one unit at a time, the revenue difference alone is the marginal revenue. The first row has no marginal revenue because there is no earlier row to compare with." },
  { question: "How to calculate MR and MC?", answer: "Marginal revenue is change in total revenue divided by change in quantity. Marginal cost is change in total cost divided by change in quantity, using the same quantity step. Compare the two at the same output: sell more while marginal revenue is above marginal cost, stop where they are equal." },
  { question: "How do I calculate MC?", answer: "Marginal cost equals change in total cost divided by change in quantity produced. Example: total cost rises from $30,000 at 1,000 units to $32,000 at 1,100 units, so marginal cost is $2,000 divided by 100, which is $20 per extra unit." },
  { question: "When does MC equal MR?", answer: "At the profit maximizing quantity. While marginal revenue is above marginal cost, extra units add profit. Once marginal cost rises above marginal revenue, extra units cut profit. The crossing point, MR = MC, is where a firm should stop expanding, as OpenStax Principles of Economics explains." },
  { question: "What is marginal revenue (MR)?", answer: "Marginal revenue is the extra revenue from selling additional units: the change in total revenue per extra unit sold. It is not the price. When selling more means cutting price on every unit, marginal revenue comes out below the price, and it can even turn negative." },
  { question: "What is the difference between revenue and marginal revenue?", answer: "Revenue, or total revenue, is all the money from sales: price multiplied by quantity. Marginal revenue is only the change in that total when quantity changes, divided by the quantity change. Average revenue is total revenue divided by quantity, which equals price when one price applies to all units." },
  { question: "What is the formula for calculating revenue?", answer: "Total revenue equals price multiplied by quantity sold. Example: 100 units at $42 gives total revenue of $4,200. Marginal revenue then compares two such totals: change in total revenue divided by change in quantity." },
  { question: "How to find the MR equation?", answer: "Start from the demand equation, multiply price by quantity to get total revenue as a function of quantity, then differentiate. Example: demand P = 100 − 2Q gives total revenue TR = 100Q − 2Q², so marginal revenue MR = 100 − 4Q. Same intercept as demand, twice the slope." },
  { question: "How is MRP calculated?", answer: "Marginal revenue product equals marginal product multiplied by marginal revenue. Example: one more worker adds 12 units a day and each unit adds $85 of marginal revenue, so marginal revenue product is 12 × $85 = $1,020 a day. Hire while that figure is above the wage." },
  { question: "What is the MRP formula?", answer: "MRP = marginal product × marginal revenue. In perfect competition marginal revenue equals price, so MRP is often written as marginal product multiplied by price. With market power, use marginal revenue, not price, because extra output pushes price down." },
  { question: "How to calculate MRP in Excel?", answer: "Put marginal product in one cell and marginal revenue in another, then multiply them. If marginal product is in B2 and marginal revenue in C2, enter =B2*C2. For marginal revenue itself, with quantity in column A and total revenue in column B, enter =(B3-B2)/(A3-A2) in row 3 and copy down." },
  { question: "How do you calculate the marginal revenue product?", answer: "Work out how many extra units the added input produces, that is marginal product, then multiply by the marginal revenue each extra unit brings in. Example: 12 extra units at $85 marginal revenue each gives a marginal revenue product of $1,020." },
  { question: "Can you show me a graph of marginal revenue?", answer: "For a firm that must cut price to sell more, marginal revenue slopes downward and sits below the demand curve, starting at the same intercept with twice the slope for straight line demand. It crosses zero where total revenue is at its maximum. In perfect competition it is flat at the market price." },
];

export const Route = createFileRoute("/how-to-calculate-marginal-revenue")({
  head: () => ({
    ...pageHead(
      "How to Calculate Marginal Revenue 2027",
      "How to calculate marginal revenue step by step: two periods, from a table, demand function, Excel and monopoly, with a free calculator.",
      "/how-to-calculate-marginal-revenue",
    ),
    scripts: [
      jsonLdScript(breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Marginal Revenue Formula", path: "/marginal-revenue-formula" },
        { name: "How to Calculate Marginal Revenue", path: "/how-to-calculate-marginal-revenue" },
      ])),
      jsonLdScript(faqSchema(faqs)),
      jsonLdScript({
        "@context": "https://schema.org", "@type": "HowTo",
        name: "How to calculate marginal revenue",
        step: [
          { "@type": "HowToStep", name: "Find total revenue before and after", text: "Total revenue equals price multiplied by quantity in each situation." },
          { "@type": "HowToStep", name: "Subtract to get the changes", text: "Change in total revenue and change in quantity, new minus old." },
          { "@type": "HowToStep", name: "Divide the changes", text: "Marginal revenue equals change in total revenue divided by change in quantity." },
          { "@type": "HowToStep", name: "Compare with marginal cost", text: "Sell more while marginal revenue is above marginal cost; stop where they are equal." },
        ],
      }),
    ],
  }),
  component: HowToCalculateMarginalRevenue,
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
  (n < 0 ? "-$" : "$") + Math.abs(n).toLocaleString("en-US", { maximumFractionDigits: 2 });

function MrCalculator() {
  const [oldPriceText, setOldPriceText] = useState("50"); const oldPrice = parseNumericField(oldPriceText, 0, 10000000);
  const [oldQtyText, setOldQtyText] = useState("1000"); const oldQty = parseNumericField(oldQtyText, 0, 10000000, { integer: true });
  const [newPriceText, setNewPriceText] = useState("48"); const newPrice = parseNumericField(newPriceText, 0, 10000000);
  const [newQtyText, setNewQtyText] = useState("1100"); const newQty = parseNumericField(newQtyText, 0, 10000000, { integer: true });
  const [mcText, setMcText] = useState("20"); const mc = parseNumericField(mcText, 0, 10000000);
  const r = useMemo(() => {
    const oldTr = oldPrice * oldQty;
    const newTr = newPrice * newQty;
    const dTr = newTr - oldTr;
    const dQ = newQty - oldQty;
    const mr = dQ === 0 ? null : dTr / dQ;
    return { oldTr, newTr, dTr, dQ, mr };
  }, [oldPrice, oldQty, newPrice, newQty]);
  const field = (label: string, value: string, set: (s: string) => void, min: number, max: number, integer = false) => (
    <label>{label}<input {...numericFieldProps(value, set, { integer })} /><NumericFieldNote text={value} min={min} max={max} integer={integer} /></label>
  );
  return (
    <div className="glass copy-widget">
      <h3 className="copy-widget-title">Marginal Revenue Calculator</h3>
      <p>Enter price and quantity before and after the change. The calculator shows both total revenues, the two changes, marginal revenue per extra unit, and how it compares with marginal cost.</p>
      {field("Price before, in dollars", oldPriceText, setOldPriceText, 0, 10000000)}
      {field("Quantity before, in units", oldQtyText, setOldQtyText, 0, 10000000, true)}
      {field("Price after, in dollars", newPriceText, setNewPriceText, 0, 10000000)}
      {field("Quantity after, in units", newQtyText, setNewQtyText, 0, 10000000, true)}
      {field("Marginal cost per extra unit, in dollars", mcText, setMcText, 0, 10000000)}
      <div className="hub-table-wrap">
        <table className="hub-table">
          <caption className="hub-table-caption">Your marginal revenue, step by step</caption>
          <tbody>
            <tr><td>Total revenue before</td><td>{money(r.oldTr)}</td></tr>
            <tr><td>Total revenue after</td><td>{money(r.newTr)}</td></tr>
            <tr><td>Change in total revenue</td><td>{money(r.dTr)}</td></tr>
            <tr><td>Change in quantity</td><td>{r.dQ.toLocaleString("en-US")} units</td></tr>
            <tr><td>Marginal revenue</td><td>{r.mr === null ? "Quantity did not change, so marginal revenue cannot be calculated" : `${money(r.mr)} per extra unit`}</td></tr>
            <tr><td>Against marginal cost</td><td>{r.mr === null ? "Enter two different quantities first" : r.mr > mc ? `Marginal revenue is above marginal cost of ${money(mc)}: extra units add profit` : r.mr === mc ? "Marginal revenue equals marginal cost: this is the stopping point" : `Marginal revenue is below marginal cost of ${money(mc)}: extra units cut profit`}</td></tr>
          </tbody>
        </table>
      </div>
      <p className="tool-note">Worked check: 1,000 units at $50 is $50,000 and 1,100 units at $48 is $52,800. Change in revenue $2,800 divided by 100 extra units gives marginal revenue of $28, below the $48 price because the price cut also applies to the first 1,000 units.</p>
    </div>
  );
}

function HowToCalculateMarginalRevenue() {
  return (
    <main className="page-vivid">
      <SampleHero
        breadcrumb={<nav className="hub-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><ArrowRight size={12} aria-hidden="true" /><Link to="/marginal-revenue-formula">Marginal Revenue Formula</Link><ArrowRight size={12} aria-hidden="true" /><span aria-current="page">How to Calculate Marginal Revenue</span></nav>}
        eyebrow="Step by Step Guide · 2027"
        title="How to Calculate Marginal Revenue"
        subcopy="Four ways to calculate marginal revenue, from two sales periods, a table, a demand function and Excel, each with a worked example you can check."
        primary={{ label: "See the Steps", href: "#example" }}
        secondary={{ label: "Use the Calculator", href: "#calculator" }}
        trust={["Worked examples, recomputed", "Free calculator on this page", "No sign up"]}
        caption="One division, done in the right order."
        chip={{ label: "Formula", detail: "MR = change in revenue ÷ change in quantity" }}
      />
      <PageTools title="How to Calculate Marginal Revenue" summary="How to calculate marginal revenue step by step from two periods, a table, a demand function and Excel, with a free calculator and marginal cost check." pdfHref="/pdf/how-to-calculate-marginal-revenue-guide.pdf" pdfLabel="Free PDF: Marginal Revenue Steps" />

      <section className="container section" aria-label="The short answer">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE SHORT ANSWER</span>
          <h2>How to Calculate <span>Marginal Revenue</span></h2>
          <p className="hub-direct-answer">
            To calculate marginal revenue, find total revenue before and
            after the change, subtract to get the change in total revenue,
            subtract the quantities, then divide the revenue change by the
            quantity change. Example: revenue rises from $50,000 to $52,800
            as sales grow by 100 units, so marginal revenue is $28 per
            extra unit.
          </p>
        </div></div>
        <ImageBand
          src="/pages/how-to-calculate-marginal-revenue.webp"
          alt="Small shop counter at twilight with a glowing calculator and rising step chart of light"
          title="Extra units, extra revenue, one honest division"
          text="Marginal revenue tells you what the next units really add, after any price cut on the units you were already selling."
          chips={["Two periods", "Table rows", "Demand function", "Excel"]}
        />
        <nav className="hub-toc" aria-label="On this page">
          <a href="#example">With Example</a><a href="#table">From a Table</a>
          <a href="#economics">In Economics</a><a href="#excel">In Excel</a>
          <a href="#monopoly">In a Monopoly</a><a href="#mc">MR and MC</a>
          <a href="#mrp">MRP</a><a href="#calculator">Calculator</a>
          <a href="#related">Related Guides</a><a href="#faq">FAQ</a>
        </nav>
        <div className="hub-problem-strip glass">
          <div><Sigma size={22} /><strong>Which numbers go where?</strong><span>Revenue change on top, quantity change below.</span></div>
          <div><TrendingDown size={22} /><strong>MR below the price?</strong><span>The price cut hits earlier units too.</span></div>
          <div><Table2 size={22} /><strong>Table with big steps?</strong><span>Divide by the full quantity change.</span></div>
          <div><TriangleAlert size={22} /><strong>Negative MR?</strong><span>Extra units are shrinking total revenue.</span></div>
        </div>
      </section>

      <section className="container section hv-light hv-light-cream" id="example">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">METHOD 1 · TWO PERIODS</span>
          <h2>How to Calculate Marginal Revenue <span>With Example</span></h2>
          <p>
            Use this when you have before and after sales numbers: last
            month against this month, or one price against another. Five
            steps, in order, every time.
          </p>
        </div></div>
        <FlowSteps
          title="The five steps"
          note="Example numbers only"
          steps={[
            [Calculator, "Total revenue twice", "Price × quantity, before and after"],
            [ClipboardList, "Revenue change", "New total revenue minus old"],
            [Table2, "Quantity change", "New quantity minus old"],
            [Sigma, "Divide", "Revenue change ÷ quantity change"],
            [Scale, "Compare with cost", "Above marginal cost means keep going"],
          ]}
          caption="Worked example: 1,000 units at $50 is $50,000. Then 1,100 units at $48 is $52,800. Marginal revenue is ($52,800 − $50,000) ÷ 100 = $28 per extra unit."
        />
        <VividCarousel
          title="Four ways to calculate marginal revenue"
          caption="Pick the method that matches the numbers you actually have. All four give the same answer on the same data."
          items={[
            { name: "Two sales periods", tag: "Real business data", text: "Total revenue before and after, subtract, divide by the quantity change. Best for pricing tests and monthly sales." },
            { name: "From a table", tag: "Homework and schedules", text: "Total revenue in every row, then divide each revenue step by its quantity step. Watch for steps bigger than one unit." },
            { name: "Demand function", tag: "Economics classes", text: "Multiply demand by quantity to get total revenue, then differentiate. Straight line demand gives MR with twice the slope." },
            { name: "In Excel", tag: "Spreadsheets", text: "Quantity in column A, total revenue in column B, then =(B3-B2)/(A3-A2) copied down every row." },
            { name: "Perfect competition", tag: "Price taker", text: "Price never moves when you sell more, so marginal revenue simply equals the market price." },
            { name: "Monopoly", tag: "Price maker", text: "Selling more means cutting price on every unit, so marginal revenue sits below price and can go negative." },
          ]}
        />
        <InlineQuestions items={[
          { question: "How do I calculate marginal revenue?", answer: "Total revenue before and after, subtract both revenue and quantity, then divide revenue change by quantity change." },
          { question: "What is the marginal revenue formula?", answer: "MR = change in total revenue ÷ change in quantity. Total revenue is price × quantity." },
          { question: "What is the formula for calculating revenue?", answer: "Total revenue = price × quantity sold. Example: 100 units at $42 is $4,200." },
        ]} />
      </section>

      <section className="container section" id="table">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">METHOD 2 · SCHEDULES</span>
          <h2>How to Calculate Marginal Revenue <span>From a Table</span></h2>
          <p>
            First turn every row into total revenue. Then work down the
            rows: each marginal revenue belongs to the step between two
            rows, not to a single row. When quantity jumps by more than
            one, divide by the full jump.
          </p>
        </div></div>
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">Example demand schedule: marginal revenue from each row step</caption>
            <thead><tr><th>Units sold</th><th>Price per unit</th><th>Total revenue</th><th>Marginal revenue from previous row</th></tr></thead>
            <tbody>
              <tr><td>80</td><td>$45</td><td>$3,600</td><td>First row, nothing to compare</td></tr>
              <tr><td>100</td><td>$42</td><td>$4,200</td><td>($4,200 − $3,600) ÷ 20 = $30</td></tr>
              <tr><td>120</td><td>$35</td><td>$4,200</td><td>($4,200 − $4,200) ÷ 20 = $0</td></tr>
              <tr><td>140</td><td>$28</td><td>$3,920</td><td>($3,920 − $4,200) ÷ 20 = −$14</td></tr>
            </tbody>
          </table>
        </div>
        <ColumnChart
          title="Marginal revenue at each step"
          note="Example schedule above"
          cols={[
            { label: "80 to 100 units", value: 30, display: "$30" },
            { label: "100 to 120 units", value: 0, display: "$0" },
            { label: "120 to 140 units", value: -14, display: "-$14" },
          ]}
          caption="At $0 marginal revenue total revenue stops growing. Below zero, selling more shrinks total revenue, so a profit seeking firm never produces there."
        />
        <p className="copy-body">
          Read the middle row carefully. Price fell from $42 to $35 and
          twenty more units sold, yet total revenue stayed at $4,200.
          Marginal revenue of $0 is the exact point where the price cut
          eats every dollar the extra units bring in.
        </p>
        <InlineQuestions items={[
          { question: "How to calculate marginal revenue from a table?", answer: "Total revenue per row first, then divide each revenue change by its quantity change, step by step." },
          { question: "What is the difference between revenue and marginal revenue?", answer: "Revenue is the whole total. Marginal revenue is only the change in that total per extra unit." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="economics">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">METHOD 3 · CALCULUS</span>
          <h2>How to Calculate Marginal Revenue <span>in Economics</span></h2>
          <p>
            With a demand function, write total revenue as price times
            quantity, then take the derivative with respect to quantity.
            For straight line demand the shortcut is simple: marginal
            revenue keeps the same intercept and doubles the slope.
          </p>
        </div></div>
        <div className="hub-two-cards copy-gap">
          <article className="glass hub-check-card">
            <h3>Worked Example: Demand Function</h3>
            <p>Example only. Demand P = 100 − 2Q. Total revenue TR = P × Q = 100Q − 2Q². Differentiate: MR = 100 − 4Q. At Q = 10, price is $80 but marginal revenue is $60, because selling more means a lower price on all ten units.</p>
          </article>
          <article className="glass hub-check-card">
            <h3>Where Revenue Peaks</h3>
            <p>Example only. Set MR = 100 − 4Q to zero and quantity is 25 units, where total revenue reaches its maximum. Past that point marginal revenue is negative and total revenue falls, exactly like the last row of the table above.</p>
          </article>
        </div>
        <GradientCards cols={3} items={[
          [Sigma, "Marginal Revenue Curve", "Downward sloping, below demand, same intercept and twice the slope for straight line demand."],
          [TrendingDown, "Negative Marginal Revenue", "Demand is inelastic there: the price cut loses more than extra units gain. Never produce there for profit."],
          [Scale, "MR Equals MC", "Profit is highest where marginal revenue equals marginal cost, per OpenStax Principles of Economics."],
        ]} />
      </section>

      <section className="container section" id="excel">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">METHOD 4 · SPREADSHEET</span>
          <h2>How to Calculate Marginal Revenue <span>in Excel</span></h2>
          <p>
            Put quantity in column A and total revenue in column B, one
            row per sales level. Marginal revenue for each step is one
            formula copied down.
          </p>
        </div></div>
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">Excel layout using the example schedule</caption>
            <thead><tr><th>Row</th><th>A: Units sold</th><th>B: Total revenue</th><th>C: Marginal revenue formula</th><th>Result</th></tr></thead>
            <tbody>
              <tr><td>2</td><td>80</td><td>3600</td><td>Leave blank, first row</td><td>None</td></tr>
              <tr><td>3</td><td>100</td><td>4200</td><td>=(B3-B2)/(A3-A2)</td><td>$30</td></tr>
              <tr><td>4</td><td>120</td><td>4200</td><td>=(B4-B3)/(A4-A3)</td><td>$0</td></tr>
              <tr><td>5</td><td>140</td><td>3920</td><td>=(B5-B4)/(A5-A4)</td><td>−$14</td></tr>
            </tbody>
          </table>
        </div>
        <p className="copy-body">
          If your sheet has price instead of total revenue, add a total
          revenue column first with price multiplied by quantity, then
          apply the same formula. Guard the division: if two rows share
          the same quantity, Excel returns a divide by zero error, which
          is correct, because marginal revenue needs a quantity change.
        </p>
      </section>

      <section className="container section hv-light hv-light-cream" id="monopoly">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">MARKET STRUCTURE</span>
          <h2>How to Calculate Marginal Revenue <span>in a Monopoly</span></h2>
          <p>
            A monopolist faces the whole demand curve. To sell one more
            unit it cuts price, and that cut applies to every unit, not
            just the new one. That is why marginal revenue is always
            below price for a price maker.
          </p>
        </div></div>
        <SplitPanel
          goodTitle="Perfect competition: MR = price"
          good={["Firm is a price taker at the market price", "Selling more never moves the price", "Marginal revenue is flat at price", "Produce where price equals marginal cost"]}
          badTitle="Monopoly: MR below price"
          bad={["Firm faces the downward sloping demand curve", "Price cut applies to every unit sold", "Marginal revenue falls twice as fast as demand", "Read price off demand, never off the MR curve"]}
        />
        <p className="copy-body">
          Split the answer into two pieces to see it clearly. Example
          only: selling 5 units at $9 instead of 4 at $10 raises total
          revenue from $40 to $45, so marginal revenue is $5. The fifth
          unit brings $9, but the first four each lose $1, so $9 − $4 =
          $5. OpenStax Principles of Economics uses the same logic:
          choose quantity where MR = MC, then read price from demand.
        </p>
        <InlineQuestions items={[
          { question: "How to find the MR equation?", answer: "Total revenue from demand, then differentiate. P = 100 − 2Q gives MR = 100 − 4Q." },
          { question: "Can you show me a graph of marginal revenue?", answer: "Downward sloping below demand, crossing zero where total revenue peaks. Flat at price in perfect competition." },
        ]} />
      </section>

      <section className="container section" id="mc">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE PROFIT CHECK</span>
          <h2>Marginal Revenue <span>and Marginal Cost</span></h2>
          <p>
            Calculating marginal revenue is half the decision. The other
            half is marginal cost, calculated the same way from total
            cost. Extra units help profit only while marginal revenue
            stays above marginal cost.
          </p>
        </div></div>
        <div className="hub-two-cards copy-gap">
          <article className="glass hub-check-card">
            <h3>Worked Example: MR Against MC</h3>
            <p>Example only. Marginal revenue is $28 per extra unit and marginal cost is $20, so each extra unit adds $8 of profit. Keep expanding while that gap stays positive.</p>
          </article>
          <article className="glass hub-check-card">
            <h3>Worked Example: When to Stop</h3>
            <p>Example only. If marginal revenue falls to $14 while marginal cost is $20, each extra unit loses $6. Stop before that step. The best quantity is where the two are equal.</p>
          </article>
        </div>
        <ChecklistPanel title="Mistakes that ruin the calculation" items={[
          "Using price instead of marginal revenue when price had to fall",
          "Dividing by one when quantity jumped by twenty",
          "Comparing rows from different time periods or products",
          "Reading the monopoly price off the marginal revenue curve",
          "Forgetting the first table row has no marginal revenue",
          "Calling average revenue marginal revenue",
          "Producing where marginal revenue is negative",
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="mrp">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">LABOR AND INPUTS</span>
          <h2>How to Calculate <span>Marginal Revenue Product</span></h2>
          <p>
            Marginal revenue product answers a hiring question: what does
            one more worker add in revenue? Multiply the extra units the
            worker produces by the marginal revenue each unit brings in.
          </p>
        </div></div>
        <GradientCards cols={3} items={[
          [Calculator, "Marginal Product", "Extra units from one more input. Example: one more worker adds 12 units a day."],
          [Wallet, "Times Marginal Revenue", "Each extra unit adds its marginal revenue, $85 in this example, not the full price."],
          [Compass, "Compare With the Wage", "12 × $85 = $1,020 a day. Hire while marginal revenue product stays above the daily wage."],
        ]} />
        <p className="copy-body">
          In perfect competition marginal revenue equals price, so
          textbooks often write marginal revenue product as marginal
          product multiplied by price. With market power, keep using
          marginal revenue, because extra output pushes the price down
          on every unit.
        </p>
      </section>

      <section className="container section" id="calculator">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">FREE WORKING CALCULATOR</span>
          <h2>Marginal Revenue <span>Calculator</span></h2>
          <p>Enter your before and after price and quantity. Every step is shown, including the marginal cost verdict.</p>
        </div></div>
        <MrCalculator />
      </section>

      <section className="container section" id="related" aria-label="Related guides">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">KEEP READING</span>
          <h2>Related <span>Revenue Guides</span></h2>
          <p>Start with the formula guide, then the home guide to SaaS revenue metrics.</p>
        </div></div>
        <div className="tool-related-grid">
          <Link to="/marginal-revenue-formula" className="glass hub-related-card"><Sigma size={24} /><h3>Marginal Revenue Formula</h3><p>The formula explained with elasticity, marginal revenue product and a working calculator.</p><span className="text-link">Read the formula guide <ArrowRight size={15} /></span></Link>
          <Link to="/" className="glass hub-related-card"><Wallet size={24} /><h3>SaaS Revenue Metrics</h3><p>Monthly recurring revenue, annual recurring revenue, churn and deferred revenue in plain words.</p><span className="text-link">Read the SaaS guide <ArrowRight size={15} /></span></Link>
          <Link to="/cpm-calculator" className="glass hub-related-card"><Calculator size={24} /><h3>CPM Calculator</h3><p>Cost per thousand impressions worked out step by step, with examples and a free calculator.</p><span className="text-link">Use the CPM calculator <ArrowRight size={15} /></span></Link>
          <Link to="/ebay-fee-calculator" className="glass hub-related-card"><FileText size={24} /><h3>eBay Fee Calculator</h3><p>Selling fees by category with worked examples, so the margin on each sale is clear.</p><span className="text-link">Use the fee calculator <ArrowRight size={15} /></span></Link>
        </div>
      </section>

      <section className="container section hv-light hv-light-sky" id="faq" aria-label="Frequently asked questions">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">QUESTIONS, ANSWERED</span>
          <h2>How to Calculate Marginal Revenue <span>FAQ</span></h2>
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
          <span className="eyebrow">ONE DIVISION, DONE RIGHT</span>
          <h2>How to Calculate Marginal Revenue<br /><span>Steps, Table and Calculator</span></h2>
          <p>Total revenue twice, subtract, divide, then compare with marginal cost before you expand.</p>
          <a href="#calculator" className="button primary">Use the Calculator <ArrowRight size={18} /></a>
          <div className="cta-orbit" aria-hidden="true" />
        </div>
        <DisclosureNote />
      </section>
      <MascotChat pageTitle="How to Calculate Marginal Revenue" summary="How to calculate marginal revenue step by step from two periods, a table, a demand function and Excel, with a free calculator and marginal cost check." faqs={faqs} />
    </main>
  );
}
