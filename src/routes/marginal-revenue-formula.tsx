import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  Calculator,
  Check,
  Compass,
  Layers,
  PiggyBank,
  Scale,
  Search,
  Sparkles,
  TrendingDown,
  TrendingUp,
  TriangleAlert,
  Wallet,
  X,
} from "lucide-react";
import { SampleHero } from "@/components/saasly/hero";
import { ImageBand } from "@/components/saasly/home-visuals";
import {
  ChecklistPanel,
  ColumnChart,
  FlowSteps,
  FormulaBand,
  GradientCards,
  SplitPanel,
  VividCarousel,
} from "@/components/saasly/page-visuals";
import { MascotChat, PageTools } from "@/components/saasly/value-stack";
import { PreviewNote } from "@/components/saasly/site";
import { breadcrumbSchema, faqSchema, jsonLdScript, pageHead } from "@/lib/catalog";

// Info sample, local only. Primary keyword: marginal revenue formula.
// Secondaries: formula for marginal revenue, marginal cost vs marginal
// revenue, accrued vs deferred revenue (adjacent revenue recognition intent,
// covered as one honest bridge section). Tertiaries and related terms are
// mapped in the evidence pack. Every number on this page is a labelled
// hypothetical example or calculator output. No invented statistics.
const faqs = [
  {
    question: "What is the formula for marginal revenue?",
    answer:
      "Marginal Revenue = Change in Total Revenue / Change in Quantity Sold, written MR = ΔTR / ΔQ. Take total revenue at the new quantity, subtract total revenue at the old quantity, then divide by how many extra units were sold. For one extra unit, marginal revenue is simply the change in total revenue.",
  },
  {
    question: "How does marginal revenue differ from total revenue?",
    answer:
      "Total revenue is all the money from every unit sold, price times quantity. Marginal revenue is only the change in that total when quantity changes. Total revenue can still be rising while marginal revenue falls, and total revenue is at its maximum where marginal revenue reaches zero.",
  },
  {
    question: "When does marginal revenue equal zero?",
    answer:
      "Marginal revenue equals zero at the quantity where total revenue is at its maximum. Selling one more unit beyond that point adds nothing to total revenue, and selling further makes marginal revenue negative because total revenue starts to fall.",
  },
  {
    question: "Why does marginal revenue decrease as output increases?",
    answer:
      "When a seller must lower the price to sell more, and the lower price applies to every unit, each extra sale gains the new price but loses a little revenue on all earlier units. That price effect grows as quantity grows, so marginal revenue falls. This is a demand side effect, not diminishing marginal returns, which is about production and pushes marginal cost up.",
  },
  {
    question: "Is marginal revenue always less than price?",
    answer:
      "No. If you can sell more units at the same price, as a price taker in perfect competition does, marginal revenue equals price. Marginal revenue falls below price only when selling more requires lowering the price on units you were already selling, as with a single price monopoly.",
  },
  {
    question: "Why is marginal revenue less than price for a monopolist?",
    answer:
      "A single price monopolist must lower the price on every unit to sell one more. The extra unit brings in the new price, but every earlier unit now sells for less. Marginal revenue is the new sale minus that loss, so it comes out below the price charged.",
  },
  {
    question: "When is marginal revenue negative?",
    answer:
      "Marginal revenue is negative when cutting the price to sell more lowers total revenue. The revenue lost on earlier units is bigger than the price of the extra unit. A profit maximising firm with positive marginal cost never chooses that output, because the unit adds cost while subtracting revenue.",
  },
  {
    question: "Can marginal revenue be higher than price?",
    answer:
      "Not under a single price with downward sloping demand, where marginal revenue is at most equal to price, and not in perfect competition, where it equals price. If each buyer pays a different price, as in perfect price discrimination, the extra unit can add its full price because earlier prices do not fall.",
  },
  {
    question: "What is the difference between marginal revenue and average revenue?",
    answer:
      "Average revenue is total revenue divided by units sold, revenue per unit across all sales. When every unit sells at one price, average revenue equals that price. Marginal revenue is the change from the last units sold, which can be well below average revenue when price had to fall to sell them.",
  },
  {
    question: "What is the difference between marginal revenue and profit?",
    answer:
      "Marginal revenue counts income only and ignores what the extra unit costs. Marginal profit is marginal revenue minus marginal cost. A unit that adds $100 of revenue and $80 of cost adds $20 of profit. The same unit at a $110 cost loses $10, even though marginal revenue is unchanged.",
  },
  {
    question: "How do I calculate marginal revenue from a table?",
    answer:
      "First multiply price by quantity in each row to get total revenue. Then subtract the earlier row total revenue from the later row, and divide by the change in quantity between the rows. If the table jumps by more than one unit, the result is the average marginal revenue across that block.",
  },
  {
    question: "How do I use marginal revenue to make hiring decisions?",
    answer:
      "Estimate the extra revenue the new hire makes possible, such as extra clients served or extra units produced and sold, then compare it with the full marginal cost of the hire, including wages, payroll taxes and benefits. The hire adds profit only while the extra revenue is at least the extra cost.",
  },
  {
    question: "How to find TR, MR, and AR?",
    answer:
      "Total revenue is price times quantity, TR = P × Q. Average revenue is total revenue divided by quantity, AR = TR / Q, which equals the price when every unit sells at one price. Marginal revenue is the change in total revenue divided by the change in quantity, MR = ΔTR / ΔQ. Example: at 6 units priced at $18, TR is $108, AR is $108 / 6 = $18, and if total revenue was $100 at 5 units, MR for the sixth unit is ($108 - $100) / (6 - 5) = $8.",
  },
  {
    question: "Why is MR less than AR?",
    answer:
      "Average revenue is revenue per unit across all sales, and at a single price it equals that price. Marginal revenue is only what the extra units add. When selling more requires lowering the price on every unit, the extra sale gains the new price but earlier units lose revenue, so marginal revenue falls below average revenue. In the example on this page, AR at 6 units is $18 while MR for the sixth unit is $8. The exception is perfect competition, where price does not fall and MR equals AR equals price.",
  },
  {
    question: "What is the MRP formula?",
    answer:
      "Marginal revenue product is the extra revenue from one more unit of an input, such as one more worker. The formula is MRP = Change in Total Revenue / Change in Input, which also equals marginal revenue times marginal product, MRP = MR × MP, where marginal product is the extra output the input produces. If a worker adds 10 units of output and marginal revenue is $8 per unit, MRP is $80. Hire while MRP is at least the full cost of the worker.",
  },
  {
    question: "What are the four types of revenue?",
    answer:
      "There is no single universal list of four. In economics the three core measures are total revenue, average revenue and marginal revenue. Lists that name a fourth usually add a business accounting category, such as operating revenue versus other income, or recurring revenue in subscription businesses, and the fourth item changes from source to source. For formula questions, TR, AR and MR are the three that matter, and this page defines all three together.",
  },
  {
    question: "What is the difference between accrued revenue and deferred revenue?",
    answer:
      "Accrued revenue is earned before payment arrives, so it is recorded as an asset because the customer owes you. Deferred revenue is paid before the service is delivered, so it is recorded as a liability because you owe the customer the service. One is work done and not yet paid for, the other is cash received and not yet earned.",
  },
  {
    question: "Is annual recurring revenue the same as marginal revenue?",
    answer:
      "No. Annual recurring revenue, or ARR, is the yearly value of active subscriptions, usually monthly recurring revenue times 12. It describes the size of a subscription base at a point in time. Marginal revenue describes how total revenue changes when quantity sold changes. They answer different questions.",
  },
];

export const Route = createFileRoute("/marginal-revenue-formula")({
  head: () => ({
    ...pageHead(
      "Marginal Revenue Formula With Example 2027",
      "Marginal revenue formula explained: MR equals change in total revenue divided by change in quantity sold, with a worked example and free calculator.",
      "/marginal-revenue-formula",
    ),
    scripts: [
      jsonLdScript(
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Marginal Revenue Formula", path: "/marginal-revenue-formula" },
        ]),
      ),
      jsonLdScript(faqSchema(faqs)),
      jsonLdScript({
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: "Marginal Revenue Calculator",
        url: "https://saaslyusa.com/marginal-revenue-formula",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      }),
    ],
  }),
  component: MarginalRevenueFormula,
});

function InlineQuestions({ items }: { items: { question: string; answer: string }[] }) {
  return (
    <div className="hub-inline-questions">
      {items.map((item) => (
        <details className="glass hub-inline-question" key={item.question}>
          <summary>{item.question}</summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </div>
  );
}

function money(n: number) {
  const sign = n < 0 ? "-" : "";
  return `${sign}$${Math.abs(n).toLocaleString("en-US", {
    minimumFractionDigits: Number.isInteger(n) ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;
}

function MarginalRevenueCalculator() {
  const [mode, setMode] = useState<"revenue" | "price">("revenue");
  const [oldRevenue, setOldRevenue] = useState("100");
  const [newRevenue, setNewRevenue] = useState("108");
  const [oldPrice, setOldPrice] = useState("20");
  const [newPrice, setNewPrice] = useState("18");
  const [oldQuantity, setOldQuantity] = useState("5");
  const [newQuantity, setNewQuantity] = useState("6");
  const [marginalCost, setMarginalCost] = useState("");

  const result = useMemo(() => {
    const oldQ = Number(oldQuantity);
    const newQ = Number(newQuantity);
    const errors: string[] = [];
    let oldTr = Number(oldRevenue);
    let newTr = Number(newRevenue);
    if (mode === "revenue") {
      if (oldRevenue.trim() === "" || !Number.isFinite(oldTr) || oldTr < 0)
        errors.push("Enter old total revenue of zero or more.");
      if (newRevenue.trim() === "" || !Number.isFinite(newTr) || newTr < 0)
        errors.push("Enter new total revenue of zero or more.");
    } else {
      const oldP = Number(oldPrice);
      const newP = Number(newPrice);
      if (oldPrice.trim() === "" || !Number.isFinite(oldP) || oldP < 0)
        errors.push("Enter old price per unit of zero or more.");
      if (newPrice.trim() === "" || !Number.isFinite(newP) || newP < 0)
        errors.push("Enter new price per unit of zero or more.");
      if (!errors.length) {
        // Total revenue at each level: TR = P × Q, using the price that
        // applies to every unit at that level.
        oldTr = oldP * oldQ;
        newTr = newP * newQ;
      }
    }
    if (oldQuantity.trim() === "" || !Number.isFinite(oldQ) || oldQ < 0)
      errors.push("Enter old quantity sold of zero or more.");
    if (newQuantity.trim() === "" || !Number.isFinite(newQ) || newQ < 0)
      errors.push("Enter new quantity sold of zero or more.");
    const hasMc = marginalCost.trim() !== "";
    const mc = Number(marginalCost);
    if (hasMc && (!Number.isFinite(mc) || mc < 0))
      errors.push("Marginal cost is optional. Leave it blank, or enter zero or more.");
    if (errors.length) return { errors };
    const changeRevenue = newTr - oldTr;
    const changeQuantity = newQ - oldQ;
    if (changeQuantity === 0) {
      errors.push(
        "Quantity did not change, so marginal revenue cannot be calculated. Division by zero has no answer. Enter a new quantity that is higher than the old quantity.",
      );
      return { errors };
    }
    if (changeQuantity < 0) {
      errors.push(
        "New quantity is lower than old quantity. This calculator measures the extra units sold, so enter the smaller quantity first and the larger quantity second.",
      );
      return { errors };
    }
    const mr = changeRevenue / changeQuantity;
    const verdict =
      mr > 0
        ? "Positive marginal revenue. Total revenue rose as quantity rose. Compare this figure with marginal cost before you produce more, because revenue alone does not prove the extra units are profitable."
        : mr === 0
          ? "Marginal revenue is zero. Total revenue did not change, which is the point where total revenue is at its maximum in the standard model. Extra units beyond here add cost without adding revenue."
          : "Negative marginal revenue. Total revenue fell even though quantity rose, which happens when a price cut loses more on earlier units than the extra sales bring in. With positive marginal cost, these extra units reduce profit twice over.";
    const mcVerdict = !hasMc
      ? null
      : mr > mc
        ? `Marginal revenue of ${money(mr)} is above marginal cost of ${money(mc)}, so each extra unit adds ${money(mr - mc)} of marginal profit. Producing these units adds profit. Keep expanding only while marginal revenue stays at or above marginal cost.`
        : mr === mc
          ? `Marginal revenue equals marginal cost at ${money(mc)} per unit. This is the profit maximising point in the standard model: the last unit adds as much cost as revenue, and further units would need marginal revenue to stay at or above marginal cost to add profit.`
          : `Marginal revenue of ${money(mr)} is below marginal cost of ${money(mc)}, so each extra unit loses ${money(mc - mr)}. Do not produce these units at this cost, even if marginal revenue is positive.`;
    return {
      errors,
      oldTr,
      newTr,
      changeRevenue,
      changeQuantity,
      mr,
      verdict,
      mc: hasMc ? mc : null,
      mcVerdict,
    };
  }, [mode, oldRevenue, newRevenue, oldPrice, newPrice, oldQuantity, newQuantity, marginalCost]);

  return (
    <div className="tool-widget glass mr-widget">
      <div className="tool-widget-grid">
        <form
          className="tool-form"
          onSubmit={(e) => e.preventDefault()}
          aria-label="Marginal revenue calculator"
        >
          <div>
            <span>How do you want to enter the numbers?</span>
            <div>
              <button
                type="button"
                className={mode === "revenue" ? "button small primary" : "button small ghost"}
                aria-pressed={mode === "revenue"}
                onClick={() => setMode("revenue")}
              >
                Total revenue and quantity
              </button>{" "}
              <button
                type="button"
                className={mode === "price" ? "button small primary" : "button small ghost"}
                aria-pressed={mode === "price"}
                onClick={() => setMode("price")}
              >
                Price and quantity
              </button>
            </div>
          </div>
          {mode === "revenue" ? (
            <>
              <label>
                Old total revenue in dollars
                <input
                  inputMode="decimal"
                  value={oldRevenue}
                  onChange={(e) => setOldRevenue(e.target.value)}
                />
                <span>Total revenue before the change, price times quantity at the old level.</span>
              </label>
              <label>
                New total revenue in dollars
                <input
                  inputMode="decimal"
                  value={newRevenue}
                  onChange={(e) => setNewRevenue(e.target.value)}
                />
                <span>Total revenue after the change, at the new price and quantity.</span>
              </label>
            </>
          ) : (
            <>
              <label>
                Old price per unit in dollars
                <input
                  inputMode="decimal"
                  value={oldPrice}
                  onChange={(e) => setOldPrice(e.target.value)}
                />
                <span>
                  Price charged at the old quantity. The calculator works out total revenue as price
                  times quantity.
                </span>
              </label>
              <label>
                New price per unit in dollars
                <input
                  inputMode="decimal"
                  value={newPrice}
                  onChange={(e) => setNewPrice(e.target.value)}
                />
                <span>
                  Price charged at the new quantity, applied to every unit, so a price cut shows up
                  in marginal revenue.
                </span>
              </label>
            </>
          )}
          <label>
            Old quantity sold
            <input
              inputMode="decimal"
              value={oldQuantity}
              onChange={(e) => setOldQuantity(e.target.value)}
            />
            <span>
              Units sold at the old level. Zero is fine if you are starting from no sales.
            </span>
          </label>
          <label>
            New quantity sold
            <input
              inputMode="decimal"
              value={newQuantity}
              onChange={(e) => setNewQuantity(e.target.value)}
            />
            <span>Units sold at the new level. It must be higher than the old quantity.</span>
          </label>
          <label>
            Marginal cost per unit in dollars (optional)
            <input
              inputMode="decimal"
              value={marginalCost}
              onChange={(e) => setMarginalCost(e.target.value)}
              placeholder="Leave blank to skip"
            />
            <span>
              Cost of producing one more unit. Add it to get the produce or stop verdict, marginal
              revenue against marginal cost.
            </span>
          </label>
        </form>
        <div className="tool-results" aria-live="polite">
          {result.errors.length > 0 ? (
            <div className="tool-errors" role="alert">
              <TriangleAlert size={18} />
              <ul>
                {result.errors.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="mr-result">
              <span className="mr-result-label">Marginal revenue</span>
              <strong className="mr-result-value">{money(result.mr ?? 0)} per unit</strong>
              <p className="mr-result-working">
                ({money(result.newTr ?? 0)} - {money(result.oldTr ?? 0)}) / (
                {Number(newQuantity).toLocaleString("en-US")} -{" "}
                {Number(oldQuantity).toLocaleString("en-US")}) = {money(result.changeRevenue ?? 0)}{" "}
                / {(result.changeQuantity ?? 0).toLocaleString("en-US")} = {money(result.mr ?? 0)}{" "}
                per unit
              </p>
              <dl className="mr-result-grid">
                <div>
                  <dt>Change in total revenue</dt>
                  <dd>{money(result.changeRevenue ?? 0)}</dd>
                </div>
                <div>
                  <dt>Change in quantity sold</dt>
                  <dd>{(result.changeQuantity ?? 0).toLocaleString("en-US")} units</dd>
                </div>
                {result.mc !== null && result.mc !== undefined ? (
                  <div>
                    <dt>Marginal profit per unit (MR - MC)</dt>
                    <dd>{money((result.mr ?? 0) - result.mc)}</dd>
                  </div>
                ) : null}
              </dl>
              <p className="tool-why">{result.verdict}</p>
              {result.mcVerdict ? <p className="tool-why">{result.mcVerdict}</p> : null}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Hypothetical schedule: one price for all buyers, price falls by $2 per
// extra unit. Total revenue is price times quantity. Marginal revenue is
// the change in total revenue for that one-unit step.
const schedule = [
  { quantity: 0, price: 30, totalRevenue: 0, marginalRevenue: null },
  { quantity: 1, price: 28, totalRevenue: 28, marginalRevenue: 28 },
  { quantity: 2, price: 26, totalRevenue: 52, marginalRevenue: 24 },
  { quantity: 3, price: 24, totalRevenue: 72, marginalRevenue: 20 },
  { quantity: 4, price: 22, totalRevenue: 88, marginalRevenue: 16 },
  { quantity: 5, price: 20, totalRevenue: 100, marginalRevenue: 12 },
  { quantity: 6, price: 18, totalRevenue: 108, marginalRevenue: 8 },
  { quantity: 7, price: 16, totalRevenue: 112, marginalRevenue: 4 },
  { quantity: 8, price: 14, totalRevenue: 112, marginalRevenue: 0 },
  { quantity: 9, price: 12, totalRevenue: 108, marginalRevenue: -4 },
] as const;

// Curve view of the same hypothetical example. Inverse demand is
// P = 30 - 2Q, so the demand and average revenue line runs from
// (Q 0, $30) down to (Q 10, $10). Marginal revenue is MR = 30 - 4Q,
// the same intercept with twice the slope, reaching zero at Q 7.5.
// Marginal cost is a constant $8. MR = MC where 30 - 4Q = 8, so
// Q = 5.5, and price is read off demand at that quantity:
// P = 30 - 2 x 5.5 = $19. Plot mapping: x = 70 + 65Q,
// y = 40 + (32 - P) x 7, so every point below is computed, not drawn
// by eye.
function MarginalRevenueCurveChart() {
  return (
    <figure className="glass mr-chart">
      <svg
        viewBox="0 0 760 380"
        role="img"
        aria-label="Line chart for the example demand P equals 30 minus 2Q: the demand and average revenue line falls from 30 dollars, the marginal revenue line falls twice as fast and reaches zero at quantity 7.5, and a flat marginal cost line at 8 dollars crosses marginal revenue at quantity 5.5, where price read off demand is 19 dollars"
      >
        <title>Marginal revenue curve against demand and marginal cost</title>
        <desc>
          Demand and average revenue share one line. Marginal revenue sits below it and falls twice
          as fast. Profit is maximised where marginal revenue equals the 8 dollar marginal cost, at
          quantity 5.5, and the price of 19 dollars is read off the demand line, not the marginal
          revenue line.
        </desc>
        {/* Axes: price axis at Q 0, quantity axis at P 0 (y = 264) */}
        <line x1="70" y1="40" x2="70" y2="320" stroke="currentColor" strokeOpacity="0.45" />
        <line x1="70" y1="264" x2="720" y2="264" stroke="currentColor" strokeOpacity="0.45" />
        {/* Price ticks: $30 y54, $20 y124, $10 y194, $0 y264 */}
        {[
          { label: "$30", y: 54 },
          { label: "$20", y: 124 },
          { label: "$10", y: 194 },
          { label: "$0", y: 264 },
        ].map((tick) => (
          <text
            key={tick.label}
            x="58"
            y={tick.y + 5}
            textAnchor="end"
            fontSize="14"
            fill="currentColor"
            opacity="0.75"
          >
            {tick.label}
          </text>
        ))}
        {/* Quantity ticks: x = 70 + 65Q */}
        {[0, 2, 4, 6, 8, 10].map((q) => (
          <text
            key={q}
            x={70 + 65 * q}
            y="292"
            textAnchor="middle"
            fontSize="14"
            fill="currentColor"
            opacity="0.75"
          >
            {q}
          </text>
        ))}
        <text
          x="395"
          y="322"
          textAnchor="middle"
          fontSize="15"
          fontWeight="700"
          fill="currentColor"
        >
          Quantity sold (Q)
        </text>
        <text
          x="24"
          y="180"
          textAnchor="middle"
          fontSize="15"
          fontWeight="700"
          fill="currentColor"
          transform="rotate(-90 24 180)"
        >
          Price and revenue per unit
        </text>
        {/* Demand / AR: (0, $30) to (10, $10) */}
        <line x1="70" y1="54" x2="720" y2="194" stroke="#7dd3c8" strokeWidth="3.5" />
        {/* MR: (0, $30) to (9, -$6), crossing zero at Q 7.5 */}
        <line x1="70" y1="54" x2="655" y2="306" stroke="#f2b33d" strokeWidth="3.5" />
        {/* MC: flat at $8, y = 208 */}
        <line
          x1="70"
          y1="208"
          x2="720"
          y2="208"
          stroke="#f28ba8"
          strokeWidth="3"
          strokeDasharray="8 6"
        />
        {/* Dashed guides at Q 5.5 (x 427.5): up to price $19 on demand (y 131) */}
        <line
          x1="427.5"
          y1="131"
          x2="427.5"
          y2="264"
          stroke="currentColor"
          strokeOpacity="0.5"
          strokeDasharray="5 5"
        />
        <line
          x1="70"
          y1="131"
          x2="427.5"
          y2="131"
          stroke="currentColor"
          strokeOpacity="0.5"
          strokeDasharray="5 5"
        />
        <circle cx="427.5" cy="208" r="6" fill="#f28ba8" />
        <circle cx="427.5" cy="131" r="6" fill="#7dd3c8" />
        <circle cx="557.5" cy="264" r="5" fill="#f2b33d" />
        <text x="600" y="168" fontSize="16" fontWeight="700" fill="currentColor">
          Demand = AR
        </text>
        <text x="520" y="248" fontSize="16" fontWeight="700" fill="currentColor">
          MR
        </text>
        <text x="640" y="196" fontSize="16" fontWeight="700" fill="currentColor">
          MC = $8
        </text>
        <text x="442" y="200" fontSize="15" fontWeight="700" fill="currentColor">
          MR = MC at Q = 5.5
        </text>
        <text x="442" y="124" fontSize="15" fontWeight="700" fill="currentColor">
          Price $19 on demand
        </text>
        <text
          x="557.5"
          y="316"
          textAnchor="middle"
          fontSize="14"
          fill="currentColor"
          opacity="0.85"
        >
          MR = $0 at Q = 7.5
        </text>
      </svg>
      <figcaption>
        Original curve chart of the same hypothetical example, demand P = 30 - 2Q. Marginal revenue
        MR = 30 - 4Q sits below demand and falls twice as fast, reaching $0 at Q = 7.5 where total
        revenue peaks. With marginal cost held at $8, MR = MC at Q = 5.5 and the price is $19 read
        off the demand line. The table above moves in whole units, so there the sixth unit, with
        marginal revenue of exactly $8, is the last unit worth producing, sold at the $18 table
        price.
      </figcaption>
    </figure>
  );
}

function MarginalRevenueFormula() {
  return (
    <main className="page-vivid">
      <SampleHero
        breadcrumb={
          <nav className="hub-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ArrowRight size={12} aria-hidden="true" />
            <span aria-current="page">Marginal Revenue Formula</span>
          </nav>
        }
        eyebrow="Revenue Guide · 2027"
        title="Marginal Revenue Formula"
        subcopy="The marginal revenue formula, the formula for marginal revenue in plain words, with a worked example, a free marginal revenue calculator and the price effect most guides skip."
        primary={{ label: "Use the Calculator", href: "#calculator" }}
        secondary={{ label: "See the Example", href: "#example" }}
        trust={["Formula first", "Worked numbers you can check", "No invented statistics"]}
        caption="What one more sale really adds."
        chip={{ label: "MR = change in revenue", detail: "Divided by change in quantity sold" }}
      />
      <PageTools title="Marginal Revenue Formula" summary="Marginal revenue is the change in total revenue divided by the change in quantity sold. This guide shows the formula, worked examples, a calculator, and how marginal revenue compares with marginal cost." pdfHref="/pdf/marginal-revenue-formula-guide.pdf" pdfLabel="Free PDF: Formula Guide" />

      <section className="container section" aria-label="The short answer">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">THE SHORT ANSWER</span>
            <h2>
              One division, <span>checked step by step.</span>
            </h2>
            <p className="hub-direct-answer">
              The marginal revenue formula is Marginal Revenue = Change in Total Revenue / Change in
              Quantity Sold, written MR = ΔTR / ΔQ. It measures how much total revenue changes when
              you sell more units. If total revenue rises from $100 at 5 units to $108 at 6 units,
              marginal revenue is ($108 - $100) / (6 - 5) = $8 per unit.
            </p>
          </div>
        </div>
        <ImageBand
          src="/pages/marginal-revenue.webp"
          alt="Marginal revenue guide visual: what one more sale really adds to total revenue"
          title="What one more sale really adds"
          text="Marginal revenue is not the price tag. It is the change in total revenue when quantity sold changes, after any price cut on units you were already selling."
          chips={["MR = ΔTR / ΔQ", "Example: $8 per unit", "Compare with marginal cost"]}
        />
        <FormulaBand
          formula="MR = ΔTR / ΔQ"
          parts={[
            ["MR", "Marginal revenue per extra unit"],
            ["ΔTR", "Change in total revenue, new total minus old total"],
            ["ΔQ", "Change in quantity sold, new quantity minus old quantity"],
          ]}
          caption="Worked check from the example on this page: ($108 - $100) / (6 - 5) = $8 / 1 = $8 per unit."
        />
        <h3 className="tool-subhead copy-subhead">
          Total Revenue, Average Revenue and Marginal Revenue Formulas
        </h3>
        <div className="three-grid hub-card-grid">
          {[
            {
              icon: Wallet,
              tone: "blue",
              title: "Total revenue: TR = P × Q",
              text: "Price per unit times quantity sold. At 6 units priced at $18 each, total revenue is 6 × $18 = $108. This is the total the other two formulas are built from.",
            },
            {
              icon: Scale,
              tone: "violet",
              title: "Average revenue: AR = TR / Q",
              text: "Total revenue divided by quantity sold, revenue per unit across all sales. At 6 units, AR is $108 / 6 = $18. When every unit sells at one price, average revenue equals that price, so the average revenue curve is the demand curve.",
            },
            {
              icon: TrendingUp,
              tone: "mint",
              title: "Marginal revenue: MR = ΔTR / ΔQ",
              text: "Change in total revenue divided by change in quantity sold. For a single extra unit this is MR = TRn - TRn-1, total revenue at the new quantity minus total revenue one unit earlier. From $100 at 5 units to $108 at 6 units, MR is $8 for the sixth unit, well below the $18 average revenue.",
            },
          ].map((card) => (
            <article className="glass hub-type-card" key={card.title}>
              <span className={`category-icon tone-${card.tone}`}>
                <card.icon size={26} strokeWidth={1.6} />
              </span>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
            </article>
          ))}
        </div>
        <nav className="hub-toc" aria-label="On this page">
          <a href="#calculator">Calculator</a>
          <a href="#example">Worked Example</a>
          <a href="#elasticity-calculus">Elasticity, Calculus and MRP</a>
          <a href="#marginal-cost">Marginal Cost vs Marginal Revenue</a>
          <a href="#accrued-deferred">Accrued vs Deferred Revenue</a>
          <a href="#mistakes">Mistakes to Avoid</a>
          <a href="#related">Related Guides</a>
          <a href="#faq">FAQ</a>
        </nav>
        <div className="hub-problem-strip glass">
          <div>
            <Calculator size={22} />
            <strong>Formula memorised, meaning unclear</strong>
            <span>See what each part of the division stands for.</span>
          </div>
          <div>
            <TrendingDown size={22} />
            <strong>Marginal revenue below the price</strong>
            <span>The price cut on earlier units explains the gap.</span>
          </div>
          <div>
            <Scale size={22} />
            <strong>Not sure when to stop producing</strong>
            <span>Compare marginal revenue with marginal cost.</span>
          </div>
          <div>
            <Wallet size={22} />
            <strong>Cash received is not revenue yet</strong>
            <span>Accrued and deferred timing changes the input.</span>
          </div>
        </div>
      </section>

      <section className="container section" id="calculator">
        <div className="hub-section-head">
          <div>
            <span className="section-eyebrow">FORMULA AND FREE CALCULATOR</span>
            <h2>
              Formula for <span>Marginal Revenue</span>
            </h2>
            <p>
              Marginal revenue is the extra total revenue from selling more units. Total revenue is
              price times quantity. The formula for marginal revenue takes the change in that total
              and divides it by the change in quantity sold, so the answer is always revenue per
              extra unit. Enter your old and new totals below and the calculator shows every step,
              including the cases where marginal revenue is zero or negative.
            </p>
          </div>
          <img
            className="hub-section-image copy-svg-image"
            src="/marginal-revenue/price-effect.svg"
            width={768}
            height={432}
            loading="lazy"
            alt="Diagram showing why marginal revenue can sit below price: an 18 dollar output effect minus a 10 dollar price effect equals 8 dollars"
          />
        </div>
        <MarginalRevenueCalculator />
        <ChecklistPanel
          title="How to use the marginal revenue calculator"
          items={[
            "Choose total revenue and quantity, or price and quantity if you only know the price at each level.",
            "Enter the old level first, then the new level, with the new quantity higher than the old quantity.",
            "Read marginal revenue per unit and the working shown under it, including zero or negative results.",
            "Add marginal cost per unit, optional, to get the produce or stop verdict before expanding.",
          ]}
        />
        <h3 className="tool-subhead">What Is Marginal Revenue Formula</h3>
        <p className="copy-body">
          What is marginal revenue formula in words? It is the change in total revenue divided by
          the change in quantity sold. The Greek letter delta, written Δ, simply means change, so MR
          = ΔTR / ΔQ reads as marginal revenue equals change in total revenue over change in
          quantity. University economics texts define it the same way and use it with marginal cost
          to find the profit maximising quantity. The formula measures income only. It is the
          revenue form of marginal benefit, the benefit of one more unit, measured here in money
          earned rather than usefulness. It says nothing about what the extra units cost to make or
          deliver, which is why it must be paired with marginal cost before any production decision.
        </p>
        <h3 className="tool-subhead copy-subhead">How to Calculate Marginal Revenue Formula</h3>
        <div className="three-grid hub-card-grid">
          {[
            {
              icon: Search,
              tone: "violet",
              title: "Step 1: Total revenue at each quantity",
              text: "Multiply price by quantity at the old level and at the new level, using the price buyers actually pay at each level. If a discount applies to every unit, the new price applies to every unit in the new total.",
            },
            {
              icon: Calculator,
              tone: "blue",
              title: "Step 2: Subtract, then divide",
              text: "New total revenue minus old total revenue gives the change in total revenue. Divide by new quantity minus old quantity. With one extra unit the division changes nothing, so marginal revenue is the change in total revenue itself.",
            },
            {
              icon: PiggyBank,
              tone: "mint",
              title: "Step 3: Read the sign, then check cost",
              text: "Positive means total revenue rose, zero means it peaked, negative means it fell. Then compare marginal revenue with marginal cost. Produce the extra units only while marginal revenue is at least marginal cost.",
            },
          ].map((card) => (
            <article className="glass hub-type-card" key={card.title}>
              <span className={`category-icon tone-${card.tone}`}>
                <card.icon size={26} strokeWidth={1.6} />
              </span>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
            </article>
          ))}
        </div>
        <p className="copy-body copy-gap">
          A simple units example: total revenue rises from $800 at 40 units to $950 at 50 units.
          Marginal revenue is ($950 - $800) / (50 - 40) = $150 / 10 = $15 per unit. Because the step
          covers ten units at once, $15 is the average marginal revenue across that block, smoothing
          any variation inside it. Smaller steps give a sharper picture, which is why tables usually
          move one unit at a time.
        </p>
        <InlineQuestions
          items={[
            {
              question: "What if quantity does not change?",
              answer:
                "Then marginal revenue cannot be calculated, because the change in quantity is zero and division by zero has no answer. A price change with no quantity change moves total revenue, but it is not marginal revenue. The calculator above explains this instead of showing an error number.",
            },
            {
              question: "Does the formula work for services and subscriptions?",
              answer:
                "Yes, with quantity read as clients, appointments, seats or contracts. The same logic applies: extra revenue from the extra units, divided by how many extra units there are. For subscriptions, use recognised revenue for the period, not cash collected up front.",
            },
            {
              question: "Which form of the formula should I use?",
              answer:
                "Use the division form, change in total revenue over change in quantity, for tables, sales periods and the calculator above. Use the calculus form, dTR/dQ by differentiation, when demand is given as an equation. Use MR = P(1 + 1/e) when you know price and price elasticity of demand. All three measure the same thing, and the elasticity and calculus section below shows them agreeing on one set of numbers.",
            },
          ]}
        />
      </section>

      <section className="container section hv-light hv-light-sky" id="example">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">WORKED EXAMPLE</span>
            <h2 className="mr-example-heading">
              Marginal Revenue <span>Formula Example</span>
            </h2>
            <p>
              Hypothetical numbers, labelled as such so you can check the arithmetic. One price
              applies to all buyers, and the price falls by $2 for each extra unit sold. Total
              revenue is price times quantity, and marginal revenue is the change in total revenue
              for that one-unit step.
            </p>
          </div>
        </div>
        <ColumnChart
          title="Marginal revenue per unit in the worked example"
          note="Hypothetical example, price falls by $2 per extra unit"
          cols={[
            { label: "Unit 1", value: 28, display: "$28" },
            { label: "Unit 2", value: 24, display: "$24" },
            { label: "Unit 3", value: 20, display: "$20" },
            { label: "Unit 4", value: 16, display: "$16" },
            { label: "Unit 5", value: 12, display: "$12" },
            { label: "Unit 6", value: 8, display: "$8" },
            { label: "Unit 7", value: 4, display: "$4" },
            { label: "Unit 8", value: 0, display: "$0" },
            { label: "Unit 9", value: -4, display: "-$4" },
          ]}
          caption="Each column is the marginal revenue of that unit from the table below: total revenue peaks at $112 where marginal revenue reaches $0 at unit 8, then marginal revenue turns negative at unit 9."
        />
        <div className="table-wrap hub-table-wrap glass mr-table-wrap">
          <table className="comparison-table hub-table mr-table">
            <caption className="hub-table-caption">
              Marginal revenue formula example. Price falls by $2 per extra unit, total revenue
              peaks at $112 where marginal revenue reaches $0, then marginal revenue turns negative.
            </caption>
            <thead>
              <tr>
                <th scope="col">Quantity sold</th>
                <th scope="col">Price per unit</th>
                <th scope="col">Total revenue</th>
                <th scope="col">Marginal revenue of this unit</th>
                <th scope="col">What to notice</th>
              </tr>
            </thead>
            <tbody>
              {schedule.map((row) => (
                <tr key={row.quantity}>
                  <th scope="row">{row.quantity}</th>
                  <td>{money(row.price)}</td>
                  <td>{money(row.totalRevenue)}</td>
                  <td>
                    {row.marginalRevenue === null ? "Starting point" : money(row.marginalRevenue)}
                  </td>
                  <td>
                    {row.quantity === 0
                      ? "Starting point, no units sold yet"
                      : row.quantity === 6
                        ? "Price cut example: $18 sale minus $10 lost on 5 earlier units"
                        : row.quantity === 8
                          ? "Total revenue peaks, marginal revenue is $0"
                          : row.quantity === 9
                            ? "Negative: the $12 sale is smaller than the $16 given up"
                            : row.quantity === 1
                              ? "First unit, marginal revenue equals its price"
                              : "Marginal revenue below price, and falling"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="hub-two-cards copy-gap">
          <article className="glass hub-check-card">
            <h3>The Price Cut, Step by Step</h3>
            <p>
              At 5 units the price is $20, so total revenue is 5 times $20, which is $100. To sell a
              6th unit the price falls to $18 for every buyer, so total revenue is 6 times $18,
              which is $108. Marginal revenue is ($108 - $100) / (6 - 5) = $8. The same answer comes
              from the two effects: the new unit adds $18, the five earlier units each lose $2, a
              loss of $10, and $18 - $10 = $8. Marginal revenue of $8 sits well below the $18 price,
              and that gap is correct, not an error.
            </p>
          </article>
          <article className="glass hub-check-card">
            <h3>Where Total Revenue Peaks</h3>
            <p>
              Total revenue climbs to $112 at 7 units and stays at $112 at 8 units, because the 8th
              unit adds exactly $0 of marginal revenue. The 9th unit sells for $12, but the eight
              earlier units each lose $2, a loss of $16, so marginal revenue is $12 - $16 = -$4 and
              total revenue falls back to $108. In elasticity terms, marginal revenue is positive
              where demand is elastic, zero where it is unit elastic, and negative where it is
              inelastic.
            </p>
          </article>
        </div>
        <h3 className="tool-subhead copy-subhead">
          The Marginal Revenue Curve Against Demand and Marginal Cost
        </h3>
        <p className="copy-body">
          The bars above show marginal revenue unit by unit. The curve view shows why it behaves
          that way. Demand and average revenue are the same line at a single price, P = 30 - 2Q in
          this example. Marginal revenue starts at the same $30 intercept but falls twice as fast,
          MR = 30 - 4Q, so it sits below demand at every quantity after the first and crosses zero
          at Q = 7.5, where total revenue peaks. A flat marginal cost line at $8 crosses marginal
          revenue at Q = 5.5. That crossing picks the quantity, and the $19 price is read off the
          demand line above it, never off the marginal revenue line.
        </p>
        <MarginalRevenueCurveChart />
        <InlineQuestions
          items={[
            {
              question: "Why does marginal revenue fall by $4 while price falls by $2?",
              answer:
                "Because each step loses the $2 price cut on one more earlier unit than the step before. With straight line demand this is the twice the slope rule: the marginal revenue line has the same intercept as demand and falls twice as fast.",
            },
            {
              question: "Table marginal revenue or formula marginal revenue, which is right?",
              answer:
                "Both, for different questions. A table measures the change across a whole step between two quantities. The derivative form measures the rate at one exact quantity, which matches the table at the halfway point of the step. Use differences for tables and the equation form for demand functions.",
            },
          ]}
        />
      </section>

      <section className="container section" id="elasticity-calculus">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">ELASTICITY, CALCULUS AND MRP</span>
            <h2>
              Marginal Revenue, <span>Elasticity and Calculus</span>
            </h2>
            <p>
              The division formula is the working tool. Two further forms answer the questions
              students and pricing teams ask next: how marginal revenue relates to price elasticity
              of demand, and how it is found by differentiation when demand is given as an equation.
              A short marginal revenue product section follows, because the same idea decides
              hiring.
            </p>
          </div>
        </div>

        <h3 className="tool-subhead copy-subhead">
          Marginal Revenue and Price Elasticity: MR = P(1 + 1/e)
        </h3>
        <p className="copy-body">
          Price elasticity of demand, written e, is the percentage change in quantity demanded
          divided by the percentage change in price. It is normally negative, because quantity falls
          when price rises. The elasticity form of the formula is MR = P(1 + 1/e), where P is the
          price at that quantity. Checked against this page example, demand P = 30 - 2Q at Q = 6
          gives price $18 and elasticity e = -1.5, so MR = $18 × (1 + 1/-1.5) = $18 × (1 - 2/3) =
          $18 × 1/3 = $6. That $6 is the marginal revenue rate at exactly Q = 6. The table value of
          $8 is the change across the whole step from 5 to 6 units, which matches the rate at the
          halfway point, Q = 5.5. Both are correct, for the step and for the point respectively.
        </p>
        <GradientCards
          cols={3}
          items={[
            [TrendingUp, "Elastic: MR positive", "At Q = 5 and P = $20, elasticity e is -2, so MR = $20 x (1 - 1/2) = $10. Cutting price to sell more raises total revenue."],
            [Scale, "Unit elastic: MR is $0", "At Q = 7.5 and P = $15, elasticity e is -1, so MR = $15 x (1 - 1) = $0. Total revenue is at its maximum."],
            [TrendingDown, "Inelastic: MR negative", "At Q = 9 and P = $12, elasticity e is -2/3, so MR = $12 x (1 - 3/2) = -$6. Cutting price to sell more lowers total revenue."],
          ]}
        />
        <div className="table-wrap hub-table-wrap glass">
          <table className="comparison-table hub-table mr-table">
            <caption className="hub-table-caption">
              Elasticity sign check on the example demand P = 30 - 2Q. Every marginal revenue value
              below is MR = P(1 + 1/e), recomputed from the price and elasticity in its row.
            </caption>
            <thead>
              <tr>
                <th scope="col">Demand at that point</th>
                <th scope="col">Example point</th>
                <th scope="col">Elasticity e</th>
                <th scope="col">MR = P(1 + 1/e)</th>
                <th scope="col">What it means</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Elastic, |e| above 1</th>
                <td>Q = 5, P = $20</td>
                <td>-2</td>
                <td>$20 × (1 - 1/2) = $10</td>
                <td>Positive. Cutting price to sell more raises total revenue.</td>
              </tr>
              <tr>
                <th scope="row">Unit elastic, |e| equals 1</th>
                <td>Q = 7.5, P = $15</td>
                <td>-1</td>
                <td>$15 × (1 - 1) = $0</td>
                <td>Zero. Total revenue is at its maximum, $112.50 in the smooth model.</td>
              </tr>
              <tr>
                <th scope="row">Inelastic, |e| below 1</th>
                <td>Q = 9, P = $12</td>
                <td>-2/3</td>
                <td>$12 × (1 - 3/2) = -$6</td>
                <td>Negative. Cutting price to sell more lowers total revenue.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="copy-body copy-gap">
          The same relationship prices a markup. Where marginal revenue equals marginal cost, the
          markup share of price is (P - MC) / P = -1/e, the Lerner index form. In the curve example,
          price $19 and marginal cost $8 give (19 - 8) / 19 = 11/19, about 0.58, and elasticity at Q
          = 5.5 is about -1.73, so -1/e is also about 0.58. The two routes agree, which is the check
          that the elasticity form and the MR = MC rule are the same decision written two ways. In
          perfect competition elasticity facing the firm is effectively infinite, 1/e is zero, and
          the formula returns MR = P, as it should.
        </p>

        <h3 className="tool-subhead copy-subhead">
          Marginal Revenue Formula in Calculus: Differentiation and the Product Rule
        </h3>
        <p className="copy-body">
          When quantity is treated as smooth rather than whole units, marginal revenue is found by
          differentiation: MR = dTR/dQ, the derivative of total revenue with respect to quantity.
          Start from inverse demand, price as a function of quantity, written P(Q). Total revenue is
          R(Q) = P(Q) × Q. The product rule gives MR = P(Q) + Q × dP/dQ. The first term is the
          quantity effect, the price earned on the extra unit. The second term is the price effect,
          the price change applied to all units already being sold, and it is negative when price
          must fall to sell more.
        </p>
        <p className="copy-body">
          Worked once with this page numbers: inverse demand is P = 30 - 2Q, so total revenue is
          R(Q) = (30 - 2Q) × Q = 30Q - 2Q². Differentiating gives MR = 30 - 4Q. The product rule
          route agrees: P(Q) + Q × dP/dQ = (30 - 2Q) + Q × (-2) = 30 - 4Q. At Q = 6 the quantity
          effect is the $18 price, the price effect is 6 × (-$2) = -$12, and marginal revenue is $18
          - $12 = $6, the same $6 the elasticity formula gave at that point. For any straight line
          demand P = a - bQ, marginal revenue is MR = a - 2bQ: same intercept, twice the slope,
          which is why the marginal revenue curve above falls twice as fast as demand.
        </p>

        <h3 className="tool-subhead copy-subhead">Marginal Revenue Product (MRP) Formula</h3>
        <p className="copy-body">
          Marginal revenue product is the input side of the same idea: the extra revenue from one
          more unit of an input, most often one more worker. The formula is MRP = ΔTR / Δinput, and
          it can also be built from its two parts, MRP = MR × marginal product, where marginal
          product is the extra output the input produces. Hypothetical check: if one more worker
          adds 10 units of output and marginal revenue is $8 per unit, MRP is 10 × $8 = $80. Against
          a full worker cost of $65 for the same period, the hire adds $80 - $65 = $15. Against a
          cost of $90, the same hire loses $10. The hiring rule is to add the input while MRP is at
          least its full marginal cost, wages plus payroll taxes, benefits and supervision, and to
          stop where the two meet. This assumes marginal revenue stays near $8 across those 10
          units, so recheck it when the extra output is large enough to move the price.
        </p>
      </section>

      <section className="container section" id="marginal-cost">
        <div className="hub-section-head">
          <div>
            <span className="section-eyebrow">THE DECISION RULE</span>
            <h2>
              Marginal Cost vs <span>Marginal Revenue</span>
            </h2>
            <p>
              Marginal cost vs marginal revenue is the comparison that turns a formula into a
              decision. Marginal revenue is the money earned from selling one more unit. Marginal
              cost is the money paid to produce one more unit, including materials, labour and other
              variable inputs. They sit on opposite sides of the same choice, and confusing them is
              the most common error with this topic.
            </p>
          </div>
          <img
            className="hub-section-image copy-svg-image"
            src="/marginal-revenue/mr-mc-rule.svg"
            width={768}
            height={432}
            loading="lazy"
            alt="Diagram of the marginal revenue and marginal cost rule: produce while marginal revenue is above marginal cost, stop where they are equal"
          />
        </div>
        <div className="table-wrap hub-table-wrap glass">
          <table className="comparison-table hub-table mr-table">
            <caption className="hub-table-caption">
              Marginal cost vs marginal revenue, side by side. Sources: university economics texts
              listed at the end of this page.
            </caption>
            <thead>
              <tr>
                <th scope="col">Question</th>
                <th scope="col">Marginal revenue</th>
                <th scope="col">Marginal cost</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Plain meaning</th>
                <td>Money earned from selling one more unit</td>
                <td>Money paid to produce one more unit</td>
              </tr>
              <tr>
                <th scope="row">Formula</th>
                <td>Change in total revenue / change in quantity</td>
                <td>Change in total cost / change in quantity</td>
              </tr>
              <tr>
                <th scope="row">Comes from</th>
                <td>The demand curve the firm faces</td>
                <td>The firm costs and input productivity</td>
              </tr>
              <tr>
                <th scope="row">Can it be negative?</th>
                <td>Yes, when a price cut lowers total revenue</td>
                <td>Not in the standard model, extra output costs something</td>
              </tr>
              <tr>
                <th scope="row">Decision use</th>
                <td>Produce while it is at least marginal cost</td>
                <td>Stop where it rises to meet marginal revenue</td>
              </tr>
            </tbody>
          </table>
        </div>
        <h3 className="tool-subhead copy-subhead">Why Is Marginal Revenue Formula Important</h3>
        <p className="copy-body">
          Why is marginal revenue formula important outside an exam? Because it prices the next unit
          honestly. A volume discount, a promotional price or a push for more clients should be
          judged by what the extra sales actually add, after any price concession on existing
          volume, not by the headline price. The same comparison guides hiring, where the extra
          revenue a hire makes possible is set against the full cost of the hire, and service
          capacity, where each extra client must add more revenue than the cost of delivering to
          them. When marginal revenue sinks toward marginal cost, growth stops adding profit even
          while total revenue still looks healthy.
        </p>
        <div className="hub-two-cards">
          <article className="glass hub-check-card">
            <h3>Marginal Revenue and Price in Perfect Competition</h3>
            <p>
              A perfectly competitive firm is a price taker. The market sets the price and the firm
              can sell its output at that price without lowering it, so every extra unit adds
              exactly the price to total revenue. Marginal revenue equals price, and also equals
              average revenue, at every quantity. The profit rule then reads price equals marginal
              cost. Berkeley Economics teaching material states this directly: marginal revenue for
              a perfectly competitive firm is constant and equal to the prevailing market price.
            </p>
          </article>
          <article className="glass hub-check-card">
            <h3>Marginal Revenue and Price Under Monopoly</h3>
            <p>
              A single price monopoly, and any firm facing downward sloping demand, must lower the
              price to sell more, and the lower price applies to every unit. Marginal revenue is
              therefore below price at every quantity after the first, and the marginal revenue
              curve sits below the demand curve. Price is read off the demand curve at the chosen
              quantity, never off the marginal revenue curve. Reading price from marginal revenue is
              a classic error carried over from perfect competition, where the two happen to be the
              same number.
            </p>
          </article>
        </div>
        <h3 className="tool-subhead copy-subhead">
          The Profit Rule, Marginal Revenue Equals Marginal Cost
        </h3>
        <p className="copy-body">
          Profit is total revenue minus total cost, so profit rises while an extra unit adds more
          revenue than cost and falls once it adds less. The profit maximising quantity is where
          marginal revenue equals marginal cost, the first order condition in university texts such
          as CORE Econ. In the example table, suppose each unit costs a constant $8 to produce.
          Units one to five each add more than $8 of marginal revenue, the sixth adds exactly $8,
          and the seventh adds only $4 against an $8 cost. The firm stops at six units, sells at the
          $18 price from the table, and never reaches the negative marginal revenue region.
          Investopedia, a secondary source, states the same rule in plain words: produce additional
          units until marginal revenue equals the cost of one additional unit.
        </p>
        <FlowSteps
          title="The MR = MC decision in the example table"
          note="Constant marginal cost of $8 per unit"
          steps={[
            [TrendingUp, "Units 1 to 5: produce", "Marginal revenue runs from $28 down to $12, above the $8 marginal cost, so each unit adds profit."],
            [Scale, "Unit 6: the stop point", "Marginal revenue is exactly $8, equal to marginal cost. This is the last unit worth producing."],
            [X, "Unit 7 onward: stop", "Unit 7 adds only $4 of marginal revenue against an $8 cost, and unit 9 is negative at -$4."],
            [Wallet, "Price from the table", "Six units sell at the $18 table price, read from demand at that quantity, never from marginal revenue."],
          ]}
          caption="Produce while marginal revenue is at least marginal cost, and stop where the two meet."
        />
        <InlineQuestions
          items={[
            {
              question: "Does marginal revenue equal to marginal cost mean zero profit?",
              answer:
                "No. It means profit is at its maximum, not that profit is zero. Total profit depends on total revenue against total cost, including fixed costs. The marginal rule only picks the best quantity. A firm can maximise profit and still make a loss if fixed costs are high enough.",
            },
            {
              question: "What shifts the marginal revenue curve?",
              answer:
                "Anything that moves demand moves marginal revenue with it: buyer income, the price of substitutes and complements, population and market size, and tastes, as well as a change in market price for a price taker. Cost changes do not shift marginal revenue. A per unit tax shifts marginal cost up and leaves marginal revenue where it was.",
            },
          ]}
        />
      </section>

      <section className="container section" id="accrued-deferred">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">WHICH REVENUE NUMBER</span>
            <h2>
              Accrued vs <span>Deferred Revenue</span>
            </h2>
            <p>
              Accrued vs deferred revenue is a revenue recognition question, not part of the formula
              itself, and it belongs here for one honest reason: the formula is only as good as the
              total revenue you feed into it. Cash received and revenue earned are different events,
              and mixing them up distorts every marginal revenue result for subscription and service
              businesses.
            </p>
          </div>
        </div>
        <div className="table-wrap hub-table-wrap glass">
          <table className="comparison-table hub-table mr-table">
            <caption className="hub-table-caption">
              Accrued vs deferred revenue. Timing of cash against timing of earning, following the
              Stripe explainer listed in the sources.
            </caption>
            <thead>
              <tr>
                <th scope="col">Feature</th>
                <th scope="col">Accrued revenue</th>
                <th scope="col">Deferred revenue</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">What happened first</th>
                <td>The work was delivered, payment comes later</td>
                <td>Cash arrived, delivery comes later</td>
              </tr>
              <tr>
                <th scope="row">Revenue recognised</th>
                <td>Before cash is received, when earned</td>
                <td>After cash is received, as service is delivered</td>
              </tr>
              <tr>
                <th scope="row">Balance sheet</th>
                <td>Current asset, a receivable</td>
                <td>Current liability, unearned revenue</td>
              </tr>
              <tr>
                <th scope="row">Typical source</th>
                <td>Unbilled work, usage fees billed in arrears</td>
                <td>Annual subscriptions paid up front, retainers</td>
              </tr>
            </tbody>
          </table>
        </div>
        <SplitPanel
          goodTitle="Accrued revenue: earned first"
          good={[
            "Work delivered, payment comes later",
            "Revenue recognised when earned, before cash arrives",
            "Current asset on the balance sheet, a receivable",
            "Typical source: unbilled work and usage fees billed in arrears",
          ]}
          badTitle="Deferred revenue: paid first"
          bad={[
            "Cash arrived, delivery comes later",
            "Revenue recognised as the service is delivered, after cash arrives",
            "Current liability on the balance sheet, unearned revenue",
            "Typical source: annual subscriptions paid up front and retainers",
          ]}
        />
        <h3 className="tool-subhead copy-subhead">ARR Revenue Meaning</h3>
        <p className="copy-body">
          ARR revenue meaning, in software, is annual recurring revenue: the yearly value of active
          subscriptions, usually calculated as monthly recurring revenue multiplied by 12, with
          one-time fees and services left out. SaaS metrics guides such as Baremetrics and
          Founderpath define it that way and warn that it is a run rate snapshot, not recognised
          revenue and not cash collected. ARR describes how big a subscription base is today.
          Marginal revenue describes what selling more adds. A growing ARR can hide weak marginal
          revenue if discounts on existing customers are doing the growing, which is exactly the
          price effect in subscription form.
        </p>
        <h3 className="tool-subhead copy-subhead">Which Revenue Number Goes Into the Formula</h3>
        <div className="three-grid hub-card-grid">
          {[
            {
              icon: Check,
              tone: "mint",
              title: "Use recognised revenue",
              text: "Feed the calculator total revenue earned in the period at each quantity level. Deferred cash from annual plans is earned month by month, so counting it all at signing overstates the revenue the extra units added.",
            },
            {
              icon: TrendingUp,
              tone: "blue",
              title: "Count accrued work once",
              text: "Work delivered but not yet billed is already revenue. When the invoice later goes out, it becomes a receivable, not new revenue. Counting both moments double counts the same units.",
            },
            {
              icon: X,
              tone: "pink",
              title: "Keep ARR out of the division",
              text: "ARR annualises a subscription base. Putting ARR into a marginal revenue calculation mixes a yearly run rate with a per unit change and produces a number with no clear meaning.",
            },
          ].map((card) => (
            <article className="glass hub-type-card" key={card.title}>
              <span className={`category-icon tone-${card.tone}`}>
                <card.icon size={26} strokeWidth={1.6} />
              </span>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container section hv-light hv-light-cream" id="mistakes">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">CHECK YOUR WORK</span>
            <h2>
              Common Mistakes With the <span>Marginal Revenue Formula</span>
            </h2>
            <p>
              Most wrong answers come from a short list of habits: treating marginal revenue as the
              price, forgetting the price cut on earlier units, dividing by the wrong quantity
              change, or stopping at revenue without checking cost. Each one is easy to catch before
              the number drives a decision.
            </p>
          </div>
        </div>
        <GradientCards
          cols={3}
          items={[
            [TriangleAlert, "Calling the price marginal revenue", "True only for a price taker. If selling more required a lower price for everyone, marginal revenue is the new sale minus the loss on earlier units, and it sits below price."],
            [Calculator, "Forgetting to divide by the quantity change", "When a table or a sales period jumps by more than one unit, the change in total revenue alone is not marginal revenue per unit. Divide by how many extra units were sold."],
            [Scale, "Reading price off the marginal revenue curve", "Find quantity where marginal revenue equals marginal cost, then read price from the demand curve at that quantity. The marginal revenue height is not the price a monopolist charges."],
            [TrendingDown, "Blaming diminishing returns for falling marginal revenue", "Falling marginal revenue comes from the demand side, the price cuts needed to sell more. Diminishing marginal returns is a production concept that pushes marginal cost up. They are separate effects."],
            [Wallet, "Using cash collected as total revenue", "Up front subscription cash is deferred revenue until the service is delivered. Using cash in the formula front loads revenue and flatters the marginal result in the signing period."],
            [PiggyBank, "Producing on revenue alone", "Positive marginal revenue does not prove profit. An extra unit that adds $8 of revenue and $10 of cost loses $2. Always set marginal revenue against marginal cost before expanding."],
          ]}
        />
        <p className="tool-note">
          Sources checked for this guide: CORE Econ Leibniz on marginal revenue and marginal cost,
          Berkeley Economics lecture material on profit maximisation, Open Oregon Principles of
          Economics, the Stripe explainer on accrued and deferred revenue, and Baremetrics and
          Founderpath on annual recurring revenue. Investopedia is used only as a labelled secondary
          source for the plain words rule. Competitor guides informed structure and gaps, never the
          facts.{" "}
          <a href="https://books.core-econ.org/the-economy-south-asia/book/text/leibniz-07-06-01.html">
            CORE Econ source
          </a>
          {" · "}
          <a href="https://stripe.com/ae/resources/more/accrued-revenue-vs-deferred-revenue-what-businesses-need-to-know">
            Stripe source
          </a>
          {" · "}
          <a href="https://www.investopedia.com/terms/m/marginal-revenue-mr.asp">
            Investopedia, secondary
          </a>
        </p>
      </section>

      <section className="container section" id="related" aria-label="Related guides">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">KEEP READING</span>
            <h2>
              Related <span>Marginal Revenue Guides</span>
            </h2>
            <p>
              Guides in this cluster are being built and checked one by one. Until each page is
              ready, use the live links below. Nothing here points to a page that does not exist
              yet.
            </p>
          </div>
        </div>
        <VividCarousel
          title="Marginal revenue guides in this cluster"
          caption="These guides are being built and checked one by one. The live guides below are ready to read now."
          items={[
            { name: "Marginal Revenue", tag: "Guide in preparation", text: "The concept in full: what marginal revenue is, how it behaves under different market structures and where it misleads." },
            { name: "What Is Marginal Revenue", tag: "Guide in preparation", text: "A plain words definition with the three revenue concepts, total, average and marginal, kept separate." },
            { name: "Marginal Revenue Product", tag: "Guide in preparation", text: "What one more worker or input adds to revenue, and how it guides hiring against the wage or input cost." },
            { name: "Marginal Revenue Calculator", tag: "Guide in preparation", text: "The same division as the calculator on this page, with price and quantity inputs and the price effect shown." },
            { name: "Marginal Revenue Curve", tag: "Guide in preparation", text: "How marginal revenue changes as quantity grows, why it sits below demand for a price maker and where it crosses zero." },
          ]}
        />
        <div className="mr-related-grid">
          <Link to="/" className="glass hub-related-card">
            <Sparkles size={24} />
            <h4>SaaSly USA Home</h4>
            <p>
              Every category in one place: SEO services, AI tools, software development, metrics and
              calculators.
            </p>
            <span className="text-link">
              Back to home <ArrowRight size={15} />
            </span>
          </Link>
          <Link to="/category/seo-services" className="glass hub-related-card">
            <Compass size={24} />
            <h4>SEO Services Hub</h4>
            <p>
              Service types compared, red flags and questions to ask before you hire any provider.
            </p>
            <span className="text-link">
              Read the hub <ArrowRight size={15} />
            </span>
          </Link>
          <Link to="/seo-ppc-tools" className="glass hub-related-card">
            <Calculator size={24} />
            <h4>SEO PPC Tools</h4>
            <p>
              Paid and organic search tools compared, with a free budget split calculator for your
              own numbers.
            </p>
            <span className="text-link">
              Compare tools <ArrowRight size={15} />
            </span>
          </Link>
          <Link to="/seo-copywriting-services" className="glass hub-related-card">
            <Layers size={24} />
            <h4>SEO Copywriting Services</h4>
            <p>
              What a complete copywriting service includes, published price claims with sources, and
              how to choose a provider.
            </p>
            <span className="text-link">
              Read the guide <ArrowRight size={15} />
            </span>
          </Link>
        </div>
      </section>

      <section className="container section hv-light hv-light-lavender" id="faq" aria-label="Frequently asked questions">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">QUESTIONS, ANSWERED</span>
            <h2>
              Marginal Revenue Formula <span>FAQ</span>
            </h2>
          </div>
        </div>
        <div className="faq-list">
          {faqs.map((f) => (
            <details className="glass faq-item" key={f.question}>
              <summary>{f.question}</summary>
              <p>{f.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="container">
        <div className="final-cta">
          <span className="eyebrow">CHECK THE NEXT UNIT</span>
          <h2>
            Run Your Numbers.
            <br />
            <span>Then Compare With Cost.</span>
          </h2>
          <p>
            Enter old and new total revenue and quantity above, read the marginal revenue per unit,
            and produce more only while it covers marginal cost.
          </p>
          <a href="#calculator" className="button primary">
            Use the Calculator <ArrowRight size={18} />
          </a>
          <div className="cta-orbit" aria-hidden="true" />
        </div>
        <PreviewNote />
      </section>
      <MascotChat pageTitle="Marginal Revenue Formula" summary="Marginal revenue is the change in total revenue divided by the change in quantity sold. This guide shows the formula, worked examples, a calculator, and how marginal revenue compares with marginal cost." faqs={faqs} />
    </main>
  );
}
