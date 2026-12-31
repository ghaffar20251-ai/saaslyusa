import { createFileRoute, Link } from "@tanstack/react-router";
import { numericFieldProps, parseNumericField } from "@/lib/numeric-field";
import { NumericFieldNote } from "@/components/saasly/numeric-note";
import { useMemo, useState } from "react";
import { ArrowRight, BadgeCheck, Calculator, ClipboardList, Coins, Gauge, Package, Percent, Scale, ShieldCheck, ShoppingBag, TriangleAlert, Truck } from "lucide-react";
import { SampleHero } from "@/components/saasly/hero";
import { ImageBand } from "@/components/saasly/home-visuals";
import { BarChart, ChecklistPanel, FlowSteps, GradientCards, SplitPanel, VividCarousel } from "@/components/saasly/page-visuals";
import { MascotChat, PageTools } from "@/components/saasly/value-stack";
import { DisclosureNote } from "@/components/saasly/site";
import { breadcrumbSchema, faqSchema, jsonLdScript, pageHead } from "@/lib/catalog";

// Primary keyword: ebay fee calculator. US rates from eBay official
// seller fees pages, checked Dec 30, 2026. No fee taken from SERP.
const faqs = [
  { question: "How much does eBay take from a $100 sale?", answer: "In most categories without a Store, eBay takes $14.00 from a $100 total sale: a 13.6 percent final value fee of $13.60 plus the $0.40 per order fee. You keep $86.00 before item cost, shipping cost and any Promoted Listings rate. If the buyer also paid shipping or sales tax, the percentage applies to that larger total." },
  { question: "What percentage does eBay take on a $500 sale?", answer: "Most categories pay 13.6 percent of the total amount of the sale plus $0.40 per order. On a $500 total that is $68.00 plus $0.40, so $68.40 in fees and $431.60 kept before your costs. The effective rate is 13.68 percent of the total, falling slightly as price rises because the fixed fee spreads thinner." },
  { question: "How much does eBay charge for a fee?", answer: "There are two core charges on ebay.com: an insertion fee when you list, free for the first 250 listings a month then $0.35 each, and a final value fee when the item sells. The final value fee is a category percentage of the total sale plus $0.30 per order at $10 or less, or $0.40 above $10." },
  { question: "What are the eBay fees for a $3,000 sale?", answer: "In most categories without a Store, a $3,000 total sale pays 13.6 percent, which is $408.00, plus the $0.40 per order fee: $408.40 total, keeping $2,591.60 before costs. Category exceptions change this a lot: a guitar at 6.7 percent would pay about $201.40 on the same total." },
  { question: "What happens if I sell more than $600 on eBay?", answer: "Crossing $600 does not change your eBay fee rate. It matters for US tax reporting: payment platforms may send a Form 1099-K under rules that have changed more than once, so check current IRS guidance for the tax year. Your fee percentage, per order fee and insertion allowance stay exactly as your category and Store level set them." },
  { question: "How much will I get if I sell something for $1000 on eBay?", answer: "In most categories without a Store, a $1,000 total sale pays $136.00 in final value fee plus $0.40 per order, so you receive $863.60 before item cost, shipping cost and promotion. If shipping charged to the buyer or sales tax sits inside that $1,000, the fee is still on the whole total." },
  { question: "Is it worth selling on eBay in 2027?", answer: "It can be, where eBay buyer demand beats the fee stack: niche, used, collectible and replacement goods often sell faster there than anywhere else. Run the numbers first: category fee on the full total, per order fee, shipping, item cost and any ad rate. If margin survives without promotion, the listing is healthy." },
  { question: "If I sell something on eBay for $150, how much will I get in fees?", answer: "Most categories: 13.6 percent of $150 is $20.40, plus $0.40 per order, so $20.80 in fees and $129.20 kept before costs. Athletic shoes at $150 or more are the famous exception: 8 percent with no per order fee, which is $12.00 on $150." },
  { question: "What is the downside of selling on eBay?", answer: "The fee is charged on the total the buyer pays, including shipping you charge and sales tax, so the real bite on your item price is higher than the headline percentage. Add Promoted Listings pressure, returns, shipping cost rises and low price items where the fixed per order fee eats margin." },
  { question: "Why are sellers leaving eBay?", answer: "Seller communities most often cite the stacked cost: final value fee on shipping and tax, ad rates that feel required for visibility, postage rises and difficult buyers. Others stay because buyer demand for niche and used goods is still hard to replace. Both can be true in different categories." },
  { question: "How much are eBay fees on $1200?", answer: "Most categories without a Store: 13.6 percent of $1,200 is $163.20, plus $0.40 per order, so $163.60 in fees and $1,036.40 kept before your costs. A Basic Store or above usually pays a lower percentage in most categories, which is worth modeling at volume." },
  { question: "Are eBay fees going up in 2027?", answer: "eBay changes fees from time to time and announces updates in Seller Center. The rates on this page were checked against eBay official seller fee pages on December 30, 2026. Before listing high value items, confirm the current category rate on eBay, because your transaction history is always the final word." },
  { question: "Why is eBay selling fee so high?", answer: "The percentage bundles marketplace access, buyer traffic, payment processing through managed payments and buyer protection. There is no separate PayPal fee on eBay sales anymore: eBay states you pay one final value fee and do not worry about third party payment processing fees. Whether the bundle is worth it depends on sell through in your category." },
  { question: "How much does eBay take from a $10,000 sale?", answer: "In most categories without a Store, the tier helps: 13.6 percent on the first $7,500 is $1,020.00, then 2.35 percent on the $2,500 above is $58.75, plus $0.40 per order. Total fees $1,079.15, keeping $8,920.85 before costs. The effective rate falls to about 10.8 percent." },
  { question: "Is this eBay fee calculator free?", answer: "Yes. This eBay fee calculator is free, needs no signup and runs in your browser. It uses US category rates checked against eBay official seller fee pages on December 30, 2026, shows every fee line, and lets you add shipping, sales tax, promotion and costs to see real profit." },
];

export const Route = createFileRoute("/ebay-fee-calculator")({
  head: () => ({
    ...pageHead(
      "eBay Fee Calculator: Fees and Profit 2027",
      "Use this free eBay fee calculator for US final value fees by category, per order fee, promoted rate, payout and profit before you list.",
      "/ebay-fee-calculator",
    ),
    scripts: [
      jsonLdScript(breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Calculators and Templates", path: "/" },
        { name: "eBay Fee Calculator", path: "/ebay-fee-calculator" },
      ])),
      jsonLdScript(faqSchema(faqs)),
      jsonLdScript({
        "@context": "https://schema.org", "@type": "WebApplication",
        name: "eBay Fee Calculator",
        applicationCategory: "FinanceApplication",
        operatingSystem: "Any",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        description: "Free US eBay fee calculator with category final value fees, per order fee, promoted listings, payout and profit.",
      }),
    ],
  }),
  component: EbayFeeCalculator,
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

const categories = [
  { id: "most", label: "Most categories, 13.6%", rate: 13.6, cap: 7500, over: 2.35 },
  { id: "books", label: "Books, movies, music, 15.3%", rate: 15.3, cap: 7500, over: 2.35 },
  { id: "cards", label: "Trading cards, 13.25%", rate: 13.25, cap: 7500, over: 2.35 },
  { id: "guitars", label: "Guitars and basses, 6.7%", rate: 6.7, cap: 7500, over: 2.35 },
  { id: "sneakers", label: "Athletic shoes $150+, 8%", rate: 8, cap: 999999, over: 8 },
  { id: "heavy", label: "Heavy equipment, 3%", rate: 3, cap: 15000, over: 0.5 },
  { id: "nft", label: "NFTs, 5%", rate: 5, cap: 999999, over: 5 },
  { id: "jewelry", label: "Jewelry (not watches), 15% / 9% whole sale over $5,000", rate: 15, cap: 5000, over: 9 },
  { id: "watches", label: "Watches, 15% / 6.5% / 3% bands", rate: 15, cap: 1000, over: 6.5 },
  { id: "handbags", label: "Women's bags and handbags, 15% / 9% whole sale over $2,000", rate: 15, cap: 2000, over: 9 },
  { id: "coins", label: "Coins and paper money (not bullion), 13.25%", rate: 13.25, cap: 7500, over: 2.35 },
  { id: "bullion", label: "Bullion, 13.6% / 7% whole sale over $7,500", rate: 13.6, cap: 7500, over: 7 },
];

function money(n: number) { return `$${n.toFixed(2)}`; }

function FeeCalculator() {
  const [priceText, setPriceText] = useState("100"); const price = parseNumericField(priceText, 0, 1000000);
  const [shipChargedText, setShipChargedText] = useState("0"); const shipCharged = parseNumericField(shipChargedText, 0, 100000);
  const [taxText, setTaxText] = useState("0"); const tax = parseNumericField(taxText, 0, 100000);
  const [catId, setCatId] = useState("most");
  const [promoText, setPromoText] = useState("0"); const promo = parseNumericField(promoText, 0, 50);
  const [itemCostText, setItemCostText] = useState("40"); const itemCost = parseNumericField(itemCostText, 0, 1000000);
  const [shipCostText, setShipCostText] = useState("8"); const shipCost = parseNumericField(shipCostText, 0, 100000);
  const r = useMemo(() => {
    const cat = categories.find((c) => c.id === catId) ?? { id: "most", label: "Most categories, 13.6%", rate: 13.6, cap: 7500, over: 2.35 };
    const total = price + shipCharged + tax;
    const sneakersDeal = catId === "sneakers" && total >= 150;
    const rate = catId === "sneakers" && total < 150 ? 13.6 : cat.rate;
    const cap = catId === "sneakers" && total < 150 ? 7500 : cat.cap;
    const over = catId === "sneakers" && total < 150 ? 2.35 : cat.over;
    const wholeSale = (catId === "jewelry" && total > 5000) || (catId === "handbags" && total > 2000) || (catId === "bullion" && total > 7500);
    const fvf = catId === "watches"
      ? Math.min(total, 1000) * 0.15 + Math.max(0, Math.min(total, 7500) - 1000) * 0.065 + Math.max(0, total - 7500) * 0.03
      : wholeSale ? total * over / 100
      : Math.min(total, cap) * rate / 100 + Math.max(0, total - cap) * over / 100;
    // No sale, no fee: a $0 total must not attract the per order fee.
    const perOrder = total === 0 || sneakersDeal ? 0 : total <= 10 ? 0.3 : 0.4;
    const promoFee = total * promo / 100;
    const fees = fvf + perOrder + promoFee;
    const payout = price + shipCharged - fees;
    const profit = payout - itemCost - shipCost;
    return { total, fvf, perOrder, promoFee, fees, payout, profit, rate };
  }, [price, shipCharged, tax, catId, promo, itemCost, shipCost]);
  return (
    <div className="glass copy-widget">
      <h3 className="copy-widget-title">eBay Fee and Profit Calculator</h3>
      <p>US rates without a Store, checked December 30, 2026. The percentage applies to the total amount of the sale: item price plus shipping charged plus sales tax.</p>
      <label>Item price in dollars
        <input {...numericFieldProps(priceText, setPriceText)} /><NumericFieldNote text={priceText} min={0} max={1000000} />
      </label>
      <label>Shipping charged to buyer
        <input {...numericFieldProps(shipChargedText, setShipChargedText)} /><NumericFieldNote text={shipChargedText} min={0} max={100000} />
      </label>
      <label>Sales tax collected
        <input {...numericFieldProps(taxText, setTaxText)} /><NumericFieldNote text={taxText} min={0} max={100000} />
      </label>
      <label>Category
        <select value={catId} onChange={(e) => setCatId(e.target.value)} aria-label="eBay category">
          {categories.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
        </select>
      </label>
      <label>Promoted Listings ad rate percent
        <input {...numericFieldProps(promoText, setPromoText)} /><NumericFieldNote text={promoText} min={0} max={50} />
      </label>
      <label>Your item cost
        <input {...numericFieldProps(itemCostText, setItemCostText)} /><NumericFieldNote text={itemCostText} min={0} max={1000000} />
      </label>
      <label>Your shipping label cost
        <input {...numericFieldProps(shipCostText, setShipCostText)} /><NumericFieldNote text={shipCostText} min={0} max={100000} />
      </label>
      <div className="hub-table-wrap">
        <table className="hub-table">
          <caption className="hub-table-caption">Your eBay fees, payout and profit</caption>
          <thead><tr><th>Total sale</th><th>Final value fee</th><th>Per order</th><th>Promotion</th><th>Total fees</th><th>Payout</th><th>Profit</th></tr></thead>
          <tbody><tr><td>{money(r.total)}</td><td>{money(r.fvf)}</td><td>{money(r.perOrder)}</td><td>{money(r.promoFee)}</td><td>{money(r.fees)}</td><td>{money(r.payout)}</td><td>{money(r.profit)}</td></tr></tbody>
        </table>
      </div>
      {r.total === 0 ? <p className="numeric-note numeric-note-block" role="status">Total sale is $0, so eBay fees are $0. Enter an item price, shipping charged or tax above zero to see fees.</p> : null}
      <p className="tool-note">Worked check: $100 item, no shipping or tax, most categories. Final value fee 13.6 percent is $13.60, per order fee $0.40, total fees $14.00, payout $86.00. With $40 item cost and $8 shipping, profit is $38.00. Add shipping charged or tax and the percentage base grows.</p>
    </div>
  );
}

function EbayFeeCalculator() {
  return (
    <main className="page-vivid">
      <SampleHero
        breadcrumb={<nav className="hub-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><ArrowRight size={12} aria-hidden="true" /><span aria-current="page">eBay Fee Calculator</span></nav>}
        eyebrow="Calculator Guide · 2027"
        title="eBay Fee Calculator"
        subcopy="A free eBay fee calculator for US sellers: category final value fees on the full total, the per order fee, Promoted Listings stacking, payout and real profit before you list."
        primary={{ label: "Calculate My Fees", href: "#calculator" }}
        secondary={{ label: "Category Rates", href: "#rates" }}
        trust={["Free, no signup", "Official US rates, dated", "Profit, not just fees"]}
        caption="eBay charges its percentage on item price plus shipping charged plus sales tax. That one detail changes every margin."
        chip={{ label: "Rates checked", detail: "eBay official pages, Dec 30, 2026" }}
      />
      <PageTools title="eBay Fee Calculator" summary="Use this free eBay fee calculator for US final value fees by category, per order fee, promoted rate, payout and profit before you list." pdfHref="/pdf/ebay-fee-calculator-guide.pdf" pdfLabel="Free PDF: eBay Fee Guide" />

      <section className="container section" aria-label="The short answer">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE SHORT ANSWER</span>
          <h2>What Is an <span>eBay Fee Calculator?</span></h2>
          <p className="hub-direct-answer">
            An eBay fee calculator works out what eBay keeps from a
            sale before you list. In most US categories without a
            Store, eBay takes 13.6 percent of the total amount of
            the sale, meaning item price plus shipping charged plus
            sales tax, plus $0.40 per order over $10. On a $100
            total that is $14.00 in fees and $86.00 kept before
            your costs. Category and promotion move it.
          </p>
        </div></div>
        <ImageBand
          src="/pages/ebay-fee-calculator.webp"
          alt="Glowing marketplace parcel, price tag, calculator and coins in twilight glass light"
          title="The percentage rides on the whole total"
          text="Item price, shipping you charge and sales tax all sit inside the fee base. Price from the total, not from the tag."
          chips={["13.6% most categories", "$0.40 per order over $10", "No separate PayPal fee"]}
        />
        <nav className="hub-toc" aria-label="On this page">
          <a href="#calculator">Calculator</a><a href="#formula">Formula</a>
          <a href="#rates">Category Rates</a><a href="#examples">Examples</a>
          <a href="#store">Store vs No Store</a><a href="#promoted">Promoted Listings</a>
          <a href="#profit">Profit</a><a href="#mistakes">Mistakes</a>
          <a href="#related">Related Guides</a><a href="#faq">FAQ</a>
        </nav>
        <div className="hub-problem-strip glass">
          <div><Percent size={22} /><strong>Fee on tax too</strong><span>Sales tax sits inside the percentage base.</span></div>
          <div><Truck size={22} /><strong>Fee on shipping</strong><span>Shipping you charge is charged again by fee.</span></div>
          <div><TriangleAlert size={22} /><strong>Ads stack on top</strong><span>Promoted rate adds to the final value fee.</span></div>
          <div><Coins size={22} /><strong>Low price squeeze</strong><span>Fixed per order fee eats small sales first.</span></div>
        </div>
      </section>

      <section className="container section hv-light hv-light-cream" id="calculator">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">FREE WORKING CALCULATOR</span>
          <h2>Free <span>eBay Fee Calculator</span> USA</h2>
          <p>
            Enter the price you plan to list, shipping you will
            charge, expected sales tax and your category. Add a
            Promoted Listings rate only if you truly plan to run
            one, then your item and label costs. The result is the
            number that matters: profit after the full fee stack.
          </p>
        </div></div>
        <FeeCalculator />
        <InlineQuestions items={[
          { question: "Is this eBay fee calculator free?", answer: "Yes, free with no signup. It runs in your browser on US rates checked December 30, 2026." },
          { question: "How much does eBay take from a $100 sale?", answer: "$14.00 in most categories: $13.60 final value fee plus $0.40 per order. You keep $86.00 before costs." },
          { question: "Does eBay charge a PayPal fee too?", answer: "No. Managed payments are inside the final value fee. eBay states one final value fee and no third party payment processing fees." },
        ]} />
      </section>

      <section className="container section" id="formula">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE MATH, IN THE OPEN</span>
          <h2>eBay Fee Calculator <span>Formula</span></h2>
          <p>
            Total eBay fee equals category rate times total amount
            of the sale, plus the per order fee, plus any promoted
            rate times the same total. The total amount of the sale
            includes item price, handling, shipping collected from
            the buyer, sales tax and other applicable fees, in
            eBay own definition.
          </p>
        </div></div>
        <GradientCards cols={4} items={[
          [ShoppingBag, "Total amount of sale", "Item price plus handling plus shipping charged plus sales tax. This full figure is the percentage base, not your tag price alone."],
          [Percent, "Final value fee", "Category percentage of the total, charged when the item sells. Most categories 13.6 percent up to $7,500 per item, then 2.35 percent above."],
          [Coins, "Per order fee", "$0.30 on orders of $10 or less, $0.40 above $10, once per order. Athletic shoes at $150 or more pay no per order fee."],
          [Package, "Insertion fee", "First 250 listings a month free for most sellers, then $0.35 per listing. Paid whether the item sells or not, so dead listings cost money."],
        ]} />
        <div className="hub-two-cards copy-gap">
          <article className="glass hub-check-card">
            <h3>Worked Example: Shipping and Tax</h3>
            <p>Example only. A $25 item with $5 shipping charged and $2.10 sales tax makes a $32.10 total. At 13.6 percent the final value fee is $4.37, plus $0.40 per order: $4.77 in fees. Priced on the item alone you would have guessed $3.80 and been wrong by almost a dollar.</p>
          </article>
          <article className="glass hub-check-card">
            <h3>Worked Example: The $7,500 Tier</h3>
            <p>Example only. A $10,000 total in most categories pays 13.6 percent on the first $7,500, which is $1,020.00, then 2.35 percent on the $2,500 above, which is $58.75, plus $0.40. Total $1,079.15, an effective rate near 10.8 percent instead of 13.6.</p>
          </article>
        </div>
      </section>

      <section className="container section hv-light hv-light-sky" id="rates">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">CATEGORY IS DESTINY</span>
          <h2>eBay Final Value Fees <span>by Category</span></h2>
          <p>
            The same $450 item pays about $61.60 in most categories
            and about $30.55 as a guitar. Category selection is a
            pricing decision. Rates below are US, without a Store,
            from the <a href="https://www.ebay.com/sellercenter/selling/start-selling-on-ebay/seller-fees" className="text-link">eBay selling fees page</a> checked December 30,
            2026.
          </p>
        </div></div>
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">US final value fee rates without a Store, eBay official pages checked Dec 30, 2026</caption>
            <thead><tr><th>Category</th><th>Final value fee</th><th>Above threshold</th><th>Per order fee</th></tr></thead>
            <tbody>
              <tr><td>Most categories</td><td>13.6% up to $7,500</td><td>2.35%</td><td>$0.30 / $0.40</td></tr>
              <tr><td>Books, movies, music</td><td>15.3% up to $7,500</td><td>2.35%</td><td>$0.30 / $0.40</td></tr>
              <tr><td>Trading cards</td><td>13.25% up to $7,500</td><td>2.35%</td><td>$0.30 / $0.40</td></tr>
              <tr><td>Guitars and basses</td><td>6.7% up to $7,500</td><td>2.35%</td><td>$0.30 / $0.40</td></tr>
              <tr><td>Athletic shoes $150+</td><td>8% of total</td><td>8%</td><td>None</td></tr>
              <tr><td>Heavy equipment</td><td>3% up to $15,000</td><td>0.5%</td><td>$0.30 / $0.40</td></tr>
              <tr><td>NFTs</td><td>5% of total</td><td>5%</td><td>$0.30 / $0.40</td></tr>
              <tr><td>Jewelry, except watches</td><td>15% if total is $5,000 or less</td><td>9% on the whole sale if over $5,000</td><td>$0.30 / $0.40</td></tr>
              <tr><td>Watches, parts and accessories</td><td>15% on first $1,000</td><td>6.5% from $1,000 to $7,500, then 3% above</td><td>$0.30 / $0.40</td></tr>
              <tr><td>Women's bags and handbags</td><td>15% if total is $2,000 or less</td><td>9% on the whole sale if over $2,000</td><td>$0.30 / $0.40</td></tr>
              <tr><td>Coins and paper money, except bullion</td><td>13.25% up to $7,500</td><td>2.35% on portion above</td><td>$0.30 / $0.40</td></tr>
              <tr><td>Bullion</td><td>13.6% if total is $7,500 or less</td><td>7% on the whole sale if over $7,500</td><td>$0.30 / $0.40</td></tr>
            </tbody>
          </table>
        </div>
        <BarChart
          title="Fee on a $500 total by category"
          note="Final value fee plus per order fee, dollars"
          rows={[
            { label: "Books and media, 15.3%", value: 76.9, display: "$76.90" },
            { label: "Most categories, 13.6%", value: 68.4, display: "$68.40" },
            { label: "Trading cards, 13.25%", value: 66.65, display: "$66.65" },
            { label: "Guitars, 6.7%", value: 33.9, display: "$33.90" },
            { label: "Heavy equipment, 3%", value: 15.4, display: "$15.40" },
          ]}
          caption="Computed from the official rates above on a $500 total with the $0.40 per order fee. Category choice can halve the fee."
        />
        <InlineQuestions items={[
          { question: "What percentage does eBay take on a $500 sale?", answer: "$68.40 in most categories, 13.6 percent plus $0.40. Trading cards pay $66.65, books and media $76.90." },
          { question: "How much does eBay charge to sell trading cards?", answer: "13.25 percent of the total up to $7,500, then 2.35 percent above, plus the per order fee, without a Store." },
        ]} />
      </section>

      <section className="container section" id="examples">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">PRICE POINTS SELLERS ASK ABOUT</span>
          <h2>How Much Does eBay Take <span>by Sale Price?</span></h2>
          <p>
            Most categories, no Store, no promotion, total amount
            of the sale shown. Effective rate falls as price rises
            because the fixed per order fee spreads, then falls
            faster past the $7,500 tier.
          </p>
        </div></div>
        <VividCarousel
          title="eBay takes, you keep"
          caption="Computed from official US rates checked December 30, 2026. Before item cost, shipping cost and promotion."
          items={[
            { name: "$10 sale", tag: "Fees $1.66", text: "13.6 percent is $1.36 plus the $0.30 per order fee at $10 or less. You keep $8.34. Low price items feel the fixed fee most." },
            { name: "$100 sale", tag: "Fees $14.00", text: "$13.60 plus $0.40. You keep $86.00. The cleanest mental model: budget about 14 percent at this price." },
            { name: "$150 sale", tag: "Fees $20.80", text: "$20.40 plus $0.40, keep $129.20. Athletic shoes at this price pay 8 percent and no per order fee: $12.00." },
            { name: "$500 sale", tag: "Fees $68.40", text: "$68.00 plus $0.40, keep $431.60. Effective rate 13.68 percent of the total." },
            { name: "$1,000 sale", tag: "Fees $136.40", text: "$136.00 plus $0.40, keep $863.60 before costs. Store discounts start to matter at this volume." },
            { name: "$10,000 sale", tag: "Fees $1,079.15", text: "Tiered rate: $1,020.00 plus $58.75 plus $0.40. Keep $8,920.85, effective rate near 10.8 percent." },
          ]}
        />
      </section>

      <section className="container section hv-light hv-light-cream" id="store">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">SUBSCRIPTION MATH</span>
          <h2>eBay Store Fees vs <span>No Store</span></h2>
          <p>
            A Store subscription lowers final value fees in most
            categories and raises the free listing allowance.
            Basic Store and above commonly pay 12.7 percent in most
            categories up to $2,500, then 2.35 percent, against
            13.6 percent without a Store. The saving is about 0.9
            points: roughly $9 per $1,000 of sales, so the
            subscription must be beaten by volume, not hope.
          </p>
        </div></div>
        <SplitPanel
          goodTitle="A Store can pay when"
          good={["Monthly sales volume makes 0.9 points beat the subscription", "You list far beyond 250 items a month", "Your categories carry the deepest Store discounts", "Store tools and branding lift sell through measurably", "You model it with real last month totals first"]}
          badTitle="Skip the Store when"
          bad={["Sales are occasional or seasonal with quiet months", "Most listings sit unsold past the free allowance", "Your category rate barely moves with a Store", "The subscription would force discounting to feed it", "You have not checked your actual fee lines in Seller Hub"]}
        />
      </section>

      <section className="container section" id="promoted">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE SECOND FEE</span>
          <h2>Promoted Listings Fees <span>Stack on Top</span></h2>
          <p>
            Promoted Listings ad rate is a percentage of the same
            total amount of the sale, charged on top of the final
            value fee when the ad leads to a sale. A 5 percent ad
            rate on a $100 total adds $5.00, taking fees from
            $14.00 to $19.00. Seller communities warn against
            accepting suggested rates blindly: test low, watch
            attributed sales, and never promote a listing whose
            unpromoted margin is already thin.
          </p>
        </div></div>
        <BarChart
          title="Total fees on a $100 sale as ad rate rises"
          note="Most categories, dollars"
          rows={[
            { label: "No promotion", value: 14, display: "$14.00" },
            { label: "2% ad rate", value: 16, display: "$16.00" },
            { label: "5% ad rate", value: 19, display: "$19.00" },
            { label: "10% ad rate", value: 24, display: "$24.00" },
          ]}
          caption="Computed: $13.60 final value fee plus $0.40 per order plus ad rate on the $100 total. Ads must buy sales you would not otherwise get."
        />
        <InlineQuestions items={[
          { question: "Why is eBay selling fee so high?", answer: "It bundles traffic, payments and buyer protection, and promotion stacks on top. Judge it against sell through in your category, not the headline alone." },
          { question: "Is it worth selling on eBay now?", answer: "Where demand is strong and margin survives the full stack without heroic ad rates, yes. Run your category numbers above first." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="profit">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">FROM FEES TO PROFIT</span>
          <h2>eBay Profit Calculator <span>Break Even Price</span></h2>
          <p>
            Profit equals payout minus item cost minus shipping
            label minus packaging and returns allowance. To break
            even, your price must cover costs after the percentage
            is taken from the total, which is why dividing by one
            minus the rate beats adding the rate on top. Example:
            $48 of costs at 13.6 percent needs about $56.02 of
            total sale before the per order fee, not $54.53.
          </p>
        </div></div>
        <FlowSteps
          title="Price a listing in five steps"
          note="Before you publish"
          steps={[
            [Package, "Total the costs", "Item, label, packaging, returns allowance"],
            [Percent, "Pick category rate", "Official rate for your exact category"],
            [Calculator, "Gross up the price", "Divide by one minus fee and ad rate"],
            [Truck, "Set shipping honestly", "Charged shipping enters the fee base"],
            [BadgeCheck, "Check Seller Hub", "Compare estimate with a real transaction line"],
          ]}
          caption="Free shipping is not free: the fee percentage then applies to a price that must also carry the label."
        />
        <ChecklistPanel title="Before you list" items={[
          "Category rate confirmed on eBay official fee pages",
          "Fee computed on price plus shipping charged plus tax",
          "Per order fee included, $0.30 or $0.40 by order total",
          "Promoted rate tested low, never accepted blindly",
          "Item cost, label and packaging inside the profit line",
          "Returns allowance set for your category reality",
          "Store subscription beaten by real monthly volume",
          "Insertion allowance watched past 250 free listings",
          "Estimate compared with Seller Hub transaction history",
        ]} />
      </section>

      <section className="container section" id="mistakes">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">WHERE MARGIN LEAKS</span>
          <h2>eBay Fee <span>Mistakes to Avoid</span></h2>
          <p>
            Most fee surprises are base surprises: the percentage
            was applied to more money than the seller pictured.
            The rest are stack surprises, where promotion, returns
            and postage quietly join the final value fee.
          </p>
        </div></div>
        <GradientCards cols={3} items={[
          [TriangleAlert, "Pricing on item only", "Forgetting shipping charged and sales tax inside the fee base understates fees on every order."],
          [Percent, "Wrong category rate", "Books at 15.3 percent and guitars at 6.7 percent are different businesses. List in the accurate category."],
          [Coins, "Ignoring the fixed fee", "On a $10 sale the $0.30 per order fee plus percentage takes $1.66, over 16 percent of the total."],
          [Gauge, "Suggested ad rates", "Accepting a high suggested Promoted rate can hand back more than the final value fee itself."],
          [ShieldCheck, "Below Standard penalty", "Falling Below Standard adds extra final value fee percentage. Service metrics are fee policy."],
          [Scale, "Stale calculator rates", "PayPal era calculators double count payment fees. Managed payments sit inside the final value fee now."],
        ]} />
      </section>

      <section className="container section" id="related" aria-label="Related guides">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">KEEP READING</span>
          <h2>Related <span>Calculator and Tool Guides</span></h2>
          <p>More guides built the same way: formula shown, sources named, watch outs printed.</p>
        </div></div>
        <div className="tool-related-grid">
          <Link to="/bottleneck-calculator" className="glass hub-related-card"><Gauge size={24} /><h3>Bottleneck Calculator</h3><p>CPU and GPU balance with transparent ceiling math.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
          <Link to="/amazon-seo-services" className="glass hub-related-card"><Calculator size={24} /><h3>Amazon SEO Services</h3><p>Amazon listing SEO compared by per ASIN cost, monthly plans and ownership checks.</p><span className="text-link">Compare Amazon plans <ArrowRight size={15} /></span></Link>
          <Link to="/ai-invoice-generator" className="glass hub-related-card"><ClipboardList size={24} /><h3>AI Invoice Generator</h3><p>Free tools compared with an invoice total helper.</p><span className="text-link">Compare tools <ArrowRight size={15} /></span></Link>
          <Link to="/small-tools-seo" className="glass hub-related-card"><Scale size={24} /><h3>Small Tools SEO</h3><p>Lightweight SEO tools compared by job and free limits.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
        </div>
      </section>

      <section className="container section hv-light hv-light-sky" id="faq" aria-label="Frequently asked questions">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">QUESTIONS, ANSWERED</span>
          <h2>eBay Fee Calculator <span>FAQ</span></h2>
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
          <span className="eyebrow">PRICE FROM THE TOTAL</span>
          <h2>eBay Fee Calculator<br /><span>Check Before You List</span></h2>
          <p>Run category, shipping, tax and promotion together, then list only where profit survives.</p>
          <a href="#calculator" className="button primary">Calculate My Fees <ArrowRight size={18} /></a>
          <div className="cta-orbit" aria-hidden="true" />
        </div>
        <DisclosureNote />
      </section>
      <MascotChat pageTitle="eBay Fee Calculator" summary="Use this free eBay fee calculator for US final value fees by category, per order fee, promoted rate, payout and profit before you list." faqs={faqs} />
    </main>
  );
}
