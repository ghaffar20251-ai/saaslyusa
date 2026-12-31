import { createFileRoute, Link } from "@tanstack/react-router";
import { numericFieldProps, parseNumericField } from "@/lib/numeric-field";
import { NumericFieldNote } from "@/components/saasly/numeric-note";
import { useMemo, useState } from "react";
import { ArrowRight, BadgeCheck, Calculator, ClipboardList, Coins, Eye, Gauge, MousePointerClick, Percent, Scale, ShieldCheck, TriangleAlert, Users } from "lucide-react";
import { SampleHero } from "@/components/saasly/hero";
import { ImageBand } from "@/components/saasly/home-visuals";
import { BarChart, ChecklistPanel, FlowSteps, GradientCards, SplitPanel, VividCarousel } from "@/components/saasly/page-visuals";
import { MascotChat, PageTools } from "@/components/saasly/value-stack";
import { DisclosureNote } from "@/components/saasly/site";
import { breadcrumbSchema, faqSchema, jsonLdScript, pageHead } from "@/lib/catalog";

// Primary keyword: cpm calculator. Definitions from Meta and Google
// Ads help pages, benchmarks from named 2026 sources, checked
// Dec 30, 2026. No figure taken from a search summary.
const faqs = [
  { question: "How do you calculate CPM?", answer: "Divide total ad spend by total impressions, then multiply by 1,000. If you spent $500 and received 50,000 impressions, CPM is $500 divided by 50,000, times 1,000, which equals $10.00. Meta defines CPM the same way: the average cost for 1,000 impressions, with its own example of $50 for 10,000 impressions giving a $5 CPM." },
  { question: "What is the CPM formula for cost and impressions?", answer: "Turn the same formula around. Total cost equals CPM times impressions divided by 1,000, so a $10 CPM on 50,000 impressions costs $500. Impressions equal total cost divided by CPM, times 1,000, so a $300 budget at a $15 CPM buys 20,000 impressions. Enter any two values in the calculator above and it solves the third." },
  { question: "What is a good CPM in 2027?", answer: "It depends on platform, audience and objective, and published benchmarks disagree. As a planning guide from named 2026 sources: Google Display often sits near $2 to $6, TikTok near $4 to $10, Meta near $8 to $20, YouTube near $4 to $15 for most campaigns, and LinkedIn far higher. A good CPM is one that still produces clicks and sales at a profit, not simply the lowest number." },
  { question: "What does CPM stand for?", answer: "CPM stands for cost per mille. Mille is Latin for thousand, so CPM is the cost of 1,000 ad impressions. It is also written as cost per thousand impressions. In advertising quotes and ad platform reports, CPM always prices impressions, not clicks, leads or sales." },
  { question: "Is a $10 CPM good or bad?", answer: "On Meta or YouTube, $10 is a fairly ordinary planning figure. On Google Display it would be expensive, and on LinkedIn it would be cheap. Judge it downstream: at a 1 percent click rate, a $10 CPM means about $1.00 per click. If those clicks convert profitably, the CPM is good whatever the benchmark table says." },
  { question: "What is the difference between CPM and CPC?", answer: "CPM prices 1,000 impressions, whether anyone clicks or not. CPC prices one click. They connect through click through rate: CPC equals CPM divided by 1,000 times CTR. A $10 CPM at 1 percent CTR gives a $1.00 CPC. CPM suits reach and awareness; CPC suits traffic you can count." },
  { question: "What is eCPM and how is it calculated?", answer: "eCPM is effective CPM: any campaign, however it was bought, restated as cost per 1,000 impressions so channels can be compared. From click buying, eCPM equals CPC times CTR times 1,000. A $1.00 CPC at 1 percent CTR is a $10.00 eCPM, exactly matching the CPM example on this page." },
  { question: "What is viewable CPM (vCPM)?", answer: "Viewable CPM prices only impressions measured as viewable. In Google Ads, a display ad counts as viewable when at least 50 percent of it is on screen for at least 1 second, and a video ad when at least 50 percent plays on screen for at least 2 seconds. Because viewable impressions are fewer, vCPM is higher than plain CPM for the same campaign." },
  { question: "Does 1,000 impressions mean 1,000 people?", answer: "No. An impression is one showing of the ad, and the same person can generate several. People reached is reach, and impressions divided by reach is frequency. 50,000 impressions at a frequency of 2.5 reach about 20,000 people. Meta reports cost per 1,000 accounts reached separately from CPM for this reason." },
  { question: "Why is my CPM so high?", answer: "Common causes are a narrow audience many advertisers want, retargeting pools, premium placements, the fourth quarter auction rush, and tired creative that platforms rank lower. Check whether cost per click and cost per result rose with it. If results held, you may be buying better inventory; if everything rose, widen targeting, refresh creative and test placements." },
  { question: "How much does 100,000 impressions cost?", answer: "Multiply the CPM by 100. At a $5 CPM, 100,000 impressions cost $500. At $10 CPM they cost $1,000, and at $20 CPM they cost $2,000. Use the calculator in cost mode with your platform CPM to price any impression volume before you commit budget." },
  { question: "What is a good CPM on YouTube?", answer: "For advertisers, named 2026 benchmarks put most YouTube campaigns around $4 to $15 CPM, with finance and premium formats far higher. Creator earnings are a different number: YouTube pays creators through RPM after its revenue share, so a creator CPM in analytics is not the advertiser price and not take home pay per 1,000 views." },
  { question: "What is a good CPM for Facebook and Meta ads?", answer: "Published 2026 ranges disagree because objectives and placements differ: one guide reports $8 to $20 for US Meta campaigns, another benchmark set averages Facebook near $18.42, and another reports a $7.50 Facebook average. Treat $8 to $20 as a planning band, then replace it with your own Ads Manager CPM within the first weeks." },
  { question: "Can CPM be too low?", answer: "Yes. Very cheap impressions often mean weak placements, broad untargeted reach, low viewability or an audience that never buys. A $2 CPM with no clicks costs more per result than a $15 CPM that sells. Always read CPM beside click through rate, cost per click and cost per result." },
  { question: "Is this CPM calculator free?", answer: "Yes. This CPM calculator is free, needs no signup and runs in your browser. It solves CPM, total cost or impressions from any two values, and adds click through rate, cost per click, effective CPM and reach from frequency so you can judge the number, not just compute it." },
];

export const Route = createFileRoute("/cpm-calculator")({
  head: () => ({
    ...pageHead(
      "CPM Calculator: Cost Per 1,000 Impressions 2027",
      "Use this free CPM calculator to solve CPM, total cost or impressions, with CTR, CPC, benchmarks by platform and worked examples.",
      "/cpm-calculator",
    ),
    scripts: [
      jsonLdScript(breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Calculators and Templates", path: "/" },
        { name: "CPM Calculator", path: "/cpm-calculator" },
      ])),
      jsonLdScript(faqSchema(faqs)),
      jsonLdScript({
        "@context": "https://schema.org", "@type": "WebApplication",
        name: "CPM Calculator",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Any",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        description: "Free CPM calculator solving cost per 1,000 impressions, total cost and impressions, with CTR, CPC and effective CPM.",
      }),
    ],
  }),
  component: CpmCalculator,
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

function money(n: number) { return `$${n.toFixed(2)}`; }
function whole(n: number) { return Math.round(n).toLocaleString("en-US"); }

function Solver() {
  const [mode, setMode] = useState("cpm");
  const [costText, setCostText] = useState("500"); const cost = parseNumericField(costText, 0, 100000000);
  const [impressionsText, setImpressionsText] = useState("50000"); const impressions = parseNumericField(impressionsText, 0, 1000000000, { integer: true });
  const [cpmText, setCpmText] = useState("10"); const cpm = parseNumericField(cpmText, 0, 100000);
  const [clicksText, setClicksText] = useState("500"); const clicks = parseNumericField(clicksText, 0, 1000000000, { integer: true });
  const [frequencyText, setFrequencyText] = useState("2.5"); const frequency = parseNumericField(frequencyText, 0, 100);
  // Optional fields: blank means "not entered", so CTR, CPC, eCPM and
  // reach stay blank instead of computing from a forced zero.
  const hasClicks = clicksText.trim() !== "";
  const hasFrequency = frequencyText.trim() !== "";
  const r = useMemo(() => {
    let outCost = cost, outImp = impressions, outCpm = cpm;
    if (mode === "cpm") outCpm = impressions > 0 ? (cost / impressions) * 1000 : 0;
    if (mode === "cost") outCost = (cpm * impressions) / 1000;
    if (mode === "impressions") outImp = cpm > 0 ? (cost / cpm) * 1000 : 0;
    const ctr = hasClicks && outImp > 0 ? (clicks / outImp) * 100 : null;
    const cpc = hasClicks && clicks > 0 ? outCost / clicks : null;
    const ecpm = cpc !== null && ctr !== null ? cpc * (ctr / 100) * 1000 : null;
    const reach = hasFrequency && frequency > 0 ? outImp / frequency : null;
    // Impossible combinations are named, not silently computed.
    const warnings: string[] = [];
    if (mode === "cpm" && impressions === 0) warnings.push("Impressions are zero, so CPM cannot be calculated. Enter impressions above zero.");
    if (mode === "impressions" && cpm === 0) warnings.push("CPM is zero, so impressions cannot be calculated. Enter a CPM above zero.");
    if (mode === "cost" && (cpm === 0 || impressions === 0)) warnings.push("With a CPM or impressions of zero, total cost is $0. Enter both values above zero for a real quote.");
    if (hasClicks && clicks > outImp && outImp > 0) warnings.push("Clicks are higher than impressions, which cannot happen: one impression can produce at most one click in this count, so CTR above 100 percent means one of the two numbers is wrong.");
    if (hasClicks && clicks > 0 && outImp === 0) warnings.push("Clicks with zero impressions cannot happen. Enter the impressions those clicks came from.");
    if (hasFrequency && frequency > 0 && frequency < 1) warnings.push("Average frequency below 1 cannot happen for people reached: everyone reached saw the ad at least once, so frequency is 1 or more.");
    if (hasFrequency && frequency > outImp && outImp > 0) warnings.push("Frequency is higher than impressions, so reach would be under one person. Check both numbers.");
    return { outCost, outImp, outCpm, ctr, cpc, ecpm, reach, warnings };
  }, [mode, cost, impressions, cpm, clicks, frequency, hasClicks, hasFrequency]);
  return (
    <div className="glass copy-widget">
      <h3 className="copy-widget-title">CPM, Cost and Impressions Calculator</h3>
      <p>Pick what you want to solve, enter the other two values. Definitions follow Meta and Google Ads help pages, checked December 30, 2026.</p>
      <label>Calculate
        <select value={mode} onChange={(e) => setMode(e.target.value)} aria-label="What to calculate">
          <option value="cpm">CPM from cost and impressions</option>
          <option value="cost">Total cost from CPM and impressions</option>
          <option value="impressions">Impressions from budget and CPM</option>
        </select>
      </label>
      {mode !== "cost" && (
        <label>Total cost or budget in dollars
          <input {...numericFieldProps(costText, setCostText)} /><NumericFieldNote text={costText} min={0} max={100000000} />
        </label>
      )}
      {mode !== "impressions" && (
        <label>Impressions
          <input {...numericFieldProps(impressionsText, setImpressionsText, { integer: true })} /><NumericFieldNote text={impressionsText} min={0} max={1000000000} integer />
        </label>
      )}
      {mode !== "cpm" && (
        <label>CPM in dollars per 1,000 impressions
          <input {...numericFieldProps(cpmText, setCpmText)} /><NumericFieldNote text={cpmText} min={0} max={100000} />
        </label>
      )}
      <label>Clicks, optional for CTR and CPC
        <input {...numericFieldProps(clicksText, setClicksText, { integer: true })} /><NumericFieldNote text={clicksText} min={0} max={1000000000} integer optional />
      </label>
      <label>Average frequency, optional for reach
        <input {...numericFieldProps(frequencyText, setFrequencyText)} /><NumericFieldNote text={frequencyText} min={0} max={100} optional />
      </label>
      <div className="hub-table-wrap">
        <table className="hub-table">
          <caption className="hub-table-caption">Your CPM result</caption>
          <thead><tr><th>CPM</th><th>Total cost</th><th>Impressions</th><th>CTR</th><th>CPC</th><th>eCPM</th><th>Reach</th></tr></thead>
          <tbody><tr><td>{money(r.outCpm)}</td><td>{money(r.outCost)}</td><td>{whole(r.outImp)}</td><td>{r.ctr === null ? "—" : `${r.ctr.toFixed(2)}%`}</td><td>{r.cpc === null ? "—" : money(r.cpc)}</td><td>{r.ecpm === null ? "—" : money(r.ecpm)}</td><td>{r.reach === null ? "—" : whole(r.reach)}</td></tr></tbody>
        </table>
      </div>
      {r.warnings.map((w) => <p className="numeric-note numeric-note-block" role="alert" key={w}>{w}</p>)}
      <p className="tool-note">Worked check: $500 cost and 50,000 impressions give a $10.00 CPM. With 500 clicks, click through rate is 1.00 percent and cost per click is $1.00. At frequency 2.5, reach is about 20,000 people.</p>
    </div>
  );
}

function CpmCalculator() {
  return (
    <main className="page-vivid">
      <SampleHero
        breadcrumb={<nav className="hub-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><ArrowRight size={12} aria-hidden="true" /><span aria-current="page">CPM Calculator</span></nav>}
        eyebrow="Calculator Guide · 2027"
        title="CPM Calculator"
        subcopy="A free CPM calculator that solves cost per 1,000 impressions, total cost or impressions from any two values, then shows click through rate, cost per click and reach so the number means something."
        primary={{ label: "Calculate My CPM", href: "#calculator" }}
        secondary={{ label: "Platform Benchmarks", href: "#benchmarks" }}
        trust={["Free, no signup", "Meta and Google definitions", "Benchmarks with sources"]}
        caption="CPM prices being seen. It says nothing about clicks or sales until you read it beside CTR and cost per result."
        chip={{ label: "Definitions checked", detail: "Meta and Google Ads, Dec 30, 2026" }}
      />
      <PageTools title="CPM Calculator" summary="Use this free CPM calculator to solve CPM, total cost or impressions, with CTR, CPC, benchmarks by platform and worked examples." pdfHref="/pdf/cpm-calculator-guide.pdf" pdfLabel="Free PDF: CPM Guide" />

      <section className="container section" aria-label="The short answer">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE SHORT ANSWER</span>
          <h2>What Is a <span>CPM Calculator?</span></h2>
          <p className="hub-direct-answer">
            A CPM calculator works out the cost of 1,000 ad
            impressions. CPM means cost per mille, and the formula
            is total cost divided by impressions, multiplied by
            1,000. Spend $500 for 50,000 impressions and your CPM
            is $10.00. Turned around, the same math prices a
            campaign from a quoted CPM, or tells you how many
            impressions a budget buys on Meta, Google, YouTube or
            TikTok.
          </p>
        </div></div>
        <ImageBand
          src="/pages/cpm-calculator.webp"
          alt="Glowing advertising dashboard, glass megaphone, rising chart and coins in twilight light"
          title="The price of being seen, per thousand"
          text="One impression is one showing, not one person. Frequency and viewability decide what a cheap CPM is really worth."
          chips={["CPM = cost / impressions x 1,000", "$50 for 10,000 = $5 CPM", "Reach is not impressions"]}
        />
        <nav className="hub-toc" aria-label="On this page">
          <a href="#calculator">Calculator</a><a href="#formula">Formula</a>
          <a href="#examples">Examples</a><a href="#benchmarks">Benchmarks</a>
          <a href="#good">Good CPM</a><a href="#vs-cpc">CPM vs CPC</a>
          <a href="#viewable">Viewable CPM</a><a href="#platforms">By Platform</a>
          <a href="#mistakes">Mistakes</a><a href="#related">Related Guides</a>
          <a href="#faq">FAQ</a>
        </nav>
        <div className="hub-problem-strip glass">
          <div><Eye size={22} /><strong>Seen, not clicked</strong><span>CPM prices showings, never results.</span></div>
          <div><Users size={22} /><strong>Repeat viewers</strong><span>Impressions count people more than once.</span></div>
          <div><TriangleAlert size={22} /><strong>Cheap can lose</strong><span>Low CPM with no clicks is dear per sale.</span></div>
          <div><Coins size={22} /><strong>Creator confusion</strong><span>YouTube RPM is not advertiser CPM.</span></div>
        </div>
      </section>

      <section className="container section hv-light hv-light-cream" id="calculator">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">FREE WORKING CALCULATOR</span>
          <h2>Free <span>CPM Calculator</span> Online</h2>
          <p>
            Reviewing a finished campaign, solve CPM from spend
            and impressions. Planning one, solve impressions from
            budget and an expected CPM, or total cost from a
            publisher quote. Add clicks and frequency to see the
            click rate, click cost and people behind the
            impressions.
          </p>
        </div></div>
        <Solver />
        <InlineQuestions items={[
          { question: "Is this CPM calculator free?", answer: "Yes, free with no signup. It runs in your browser and solves CPM, cost or impressions from any two values." },
          { question: "How much does 100,000 impressions cost?", answer: "CPM times 100. At $5 CPM it is $500, at $10 CPM $1,000, at $20 CPM $2,000." },
          { question: "Does 1,000 impressions mean 1,000 people?", answer: "No. Repeat showings count again. Reach is people, and impressions divided by reach is frequency." },
        ]} />
      </section>

      <section className="container section" id="formula">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE MATH, IN THE OPEN</span>
          <h2>CPM Calculator <span>Formula</span></h2>
          <p>
            One equation, three directions. CPM equals total cost
            divided by impressions, times 1,000. Total cost equals
            CPM times impressions, divided by 1,000. Impressions
            equal total cost divided by CPM, times 1,000. Meta
            states the same definition, average cost for 1,000
            impressions, and Google Ads reports it as average CPM.
          </p>
        </div></div>
        <GradientCards cols={4} items={[
          [Coins, "Total cost", "Money spent on the campaign in one currency, from the same report and date range as the impressions. Mixing periods breaks the ratio."],
          [Eye, "Impressions", "Times the ad was shown. On Meta, an impression counts the first time an instance of the ad is on screen. Scrolling back to it does not add another."],
          [Percent, "The 1,000", "Mille means thousand. The multiplier restates a tiny per showing price, like $0.01, as a readable $10.00 per thousand."],
          [MousePointerClick, "Clicks, separately", "Clicks never enter CPM. They enter click through rate and cost per click, which is how you judge whether the impressions were worth buying."],
        ]} />
        <div className="hub-two-cards copy-gap">
          <article className="glass hub-check-card">
            <h3>Worked Example: Meta Own Numbers</h3>
            <p>Meta example: $50 spent for 10,000 impressions. $50 divided by 10,000 is $0.005 per impression, times 1,000 gives a $5.00 CPM. If 100 of those impressions clicked, click through rate is 1.00 percent and cost per click is $0.50.</p>
          </article>
          <article className="glass hub-check-card">
            <h3>Worked Example: Budget Planning</h3>
            <p>Example only. A $300 budget at an expected $15 CPM buys $300 divided by $15, times 1,000, which is 20,000 impressions. At frequency 2, that reaches about 10,000 people. If the auction clears at $20 instead, the same budget buys 15,000 impressions.</p>
          </article>
        </div>
      </section>

      <section className="container section hv-light hv-light-sky" id="examples">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">NUMBERS PEOPLE ASK ABOUT</span>
          <h2>CPM Calculator <span>Examples</span></h2>
          <p>
            Every figure below is recomputed from the formula, not
            copied from a benchmark. Use them as a mental scale
            before you open an ad account.
          </p>
        </div></div>
        <VividCarousel
          title="Spend, impressions, CPM"
          caption="Computed examples. Your auction price will differ by platform, audience, placement and season."
          items={[
            { name: "$50, 10,000 impressions", tag: "CPM $5.00", text: "Meta own worked example. A typical planning figure for broad display or cheap social reach." },
            { name: "$500, 50,000 impressions", tag: "CPM $10.00", text: "The calculator default. At 500 clicks, CTR is 1.00 percent and CPC is $1.00." },
            { name: "$1,200, 80,000 impressions", tag: "CPM $15.00", text: "$1,200 divided by 80,000, times 1,000. Common territory for targeted Meta or YouTube campaigns." },
            { name: "$300 budget, $15 CPM", tag: "20,000 impressions", text: "Budget divided by CPM, times 1,000. At frequency 2, about 10,000 people reached." },
            { name: "100,000 impressions, $20 CPM", tag: "Cost $2,000", text: "CPM times impressions divided by 1,000. Premium audiences and fourth quarter auctions live here." },
            { name: "$10 CPM, 60% viewable", tag: "vCPM $16.67", text: "Only 600 of each 1,000 impressions were viewable, so each viewable thousand really cost $16.67." },
          ]}
        />
        <InlineQuestions items={[
          { question: "How do you calculate CPM?", answer: "Spend divided by impressions, times 1,000. $500 for 50,000 impressions is a $10.00 CPM." },
          { question: "What does CPM stand for?", answer: "Cost per mille, Latin for thousand: the cost of 1,000 ad impressions." },
        ]} />
      </section>

      <section className="container section" id="benchmarks">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">SOURCED, WITH DISAGREEMENT SHOWN</span>
          <h2>Average CPM Rates <span>by Platform</span></h2>
          <p>
            Benchmark publishers measure different accounts,
            objectives and placements, so their numbers disagree.
            That disagreement is printed here on purpose. Use the
            band for planning, then replace it with your own
            account CPM.
          </p>
        </div></div>
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">Published CPM benchmarks, named sources checked Dec 30, 2026. Methods differ; read as planning bands.</caption>
            <thead><tr><th>Platform</th><th>UtilityCal, Nov 30, 2026</th><th>BenchMarketing, Dec 2025 to Nov 2026</th><th>CPMKit, 2026 averages</th></tr></thead>
            <tbody>
              <tr><td>Google Display</td><td>$2 to $6</td><td>Display $4.66 average</td><td>$2.50 average</td></tr>
              <tr><td>TikTok</td><td>$4 to $10</td><td>$9.67 average</td><td>$6.50 average</td></tr>
              <tr><td>Facebook and Meta</td><td>$8 to $20, median near $13 to $14</td><td>Facebook $18.42, Meta $19.64</td><td>Facebook $7.50, Instagram $8.00</td></tr>
              <tr><td>YouTube</td><td>$4 to $12 most campaigns</td><td>$13.95 average</td><td>$9.50 average</td></tr>
              <tr><td>LinkedIn</td><td>$25 to $60</td><td>Not in this table</td><td>$13.00 average</td></tr>
            </tbody>
          </table>
        </div>
        <BarChart
          title="BenchMarketing average CPM by channel"
          note="Dollars per 1,000 impressions, Dec 2025 to Nov 2026"
          rows={[
            { label: "Display Ads", value: 4.66, display: "$4.66" },
            { label: "TikTok Ads", value: 9.67, display: "$9.67" },
            { label: "YouTube Ads", value: 13.95, display: "$13.95" },
            { label: "Facebook Ads", value: 18.42, display: "$18.42" },
            { label: "Meta Ads", value: 19.64, display: "$19.64" },
          ]}
          caption="Source: BenchMarketing CPM benchmarks, twelve month industry average to November 2026. Other publishers report lower Meta and YouTube figures; see the table."
        />
      </section>

      <section className="container section hv-light hv-light-cream" id="good">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">JUDGING THE NUMBER</span>
          <h2>What Is a <span>Good CPM?</span></h2>
          <p>
            A good CPM buys the right audience at a price your
            click and conversion rates can carry. Work backwards:
            if a click is worth $2 to you and 1 percent of
            impressions click, you can pay up to about $20 CPM
            before clicks alone break even. Season matters too:
            fourth quarter auctions push CPM up across social
            platforms, and January usually lets it fall.
          </p>
        </div></div>
        <SplitPanel
          goodTitle="A healthy CPM usually has"
          good={["Click through rate holding as spend scales", "Cost per result inside your margin", "Frequency controlled, creative still fresh", "Placements you would choose on purpose", "Viewability high enough to trust the reach"]}
          badTitle="Warning signs"
          bad={["CPM rising while CTR and sales fall", "Cheap impressions from placements nobody sees", "Retargeting pool so small frequency explodes", "Benchmark envy: chasing another industry number", "Judging CPM without cost per result beside it"]}
        />
        <InlineQuestions items={[
          { question: "Is a $10 CPM good or bad?", answer: "Ordinary on Meta or YouTube, dear on Display, cheap on LinkedIn. At 1 percent CTR it means about $1.00 per click; profit decides." },
          { question: "Can CPM be too low?", answer: "Yes. Very cheap impressions often mean weak placements or the wrong audience. Read CPM beside CTR and cost per result." },
        ]} />
      </section>

      <section className="container section" id="vs-cpc">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">PRICING MODELS COMPARED</span>
          <h2>CPM vs CPC <span>vs CPA</span></h2>
          <p>
            CPM buys showings, CPC buys clicks, CPA buys actions
            like leads or sales. The models convert through rates:
            CPC equals CPM divided by 1,000 times CTR, and
            effective CPM equals CPC times CTR times 1,000. Search
            ads are bought by click, so their CPM is only a
            derived comparison figure, and a very high one because
            every impression is a person actively searching.
          </p>
        </div></div>
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">Same $500 campaign read four ways: 50,000 impressions, 500 clicks, 25 sales</caption>
            <thead><tr><th>Metric</th><th>Formula</th><th>This example</th><th>Answers</th></tr></thead>
            <tbody>
              <tr><td>CPM</td><td>Cost / impressions x 1,000</td><td>$10.00</td><td>What reach costs</td></tr>
              <tr><td>CTR</td><td>Clicks / impressions</td><td>1.00%</td><td>Whether the ad earns attention</td></tr>
              <tr><td>CPC</td><td>Cost / clicks</td><td>$1.00</td><td>What traffic costs</td></tr>
              <tr><td>CPA</td><td>Cost / sales</td><td>$20.00</td><td>What a customer costs</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="container section hv-light hv-light-sky" id="viewable">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">SEEN VERSUS SERVED</span>
          <h2>Viewable CPM <span>and Reach</span></h2>
          <p>
            A served impression can sit below the fold unseen.
            Google viewable CPM charges only when at least 50
            percent of a display ad is on screen for 1 second, or
            50 percent of a video ad plays on screen for 2
            seconds, and plain CPM bids on Display were converted
            to viewable CPM. At 60 percent viewability, a $10 CPM
            is really $16.67 per viewable thousand.
          </p>
        </div></div>
        <FlowSteps
          title="Read a CPM report in five steps"
          note="Before you change budget"
          steps={[
            [Coins, "Same period spend", "Cost and impressions from one report"],
            [Eye, "Check viewability", "Served or viewable impressions?"],
            [Users, "Split reach", "Impressions divided by frequency"],
            [MousePointerClick, "Add CTR and CPC", "Attention and traffic cost together"],
            [BadgeCheck, "Judge cost per result", "The number that pays the bills"],
          ]}
          caption="Platforms count impressions differently, so cross platform CPM is a comparison, not an identity."
        />
      </section>

      <section className="container section" id="platforms">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">WHERE YOU WILL MEET IT</span>
          <h2>CPM Calculator for <span>YouTube, Facebook and TikTok</span></h2>
          <p>
            The formula never changes; the meaning of an
            impression does. On Meta, CPM sits in Ads Manager
            columns and charging is usually by impressions. On
            Google Display it is viewable CPM, and on YouTube
            video campaigns target CPM sets an average per
            thousand. Creator dashboards show a different CPM
            again, before revenue share, which is why creator RPM
            is the honest earnings figure.
          </p>
        </div></div>
        <GradientCards cols={3} items={[
          [Users, "Facebook and Meta CPM", "Average cost for 1,000 impressions across placements. Narrow audiences, retargeting and fourth quarter demand push it up; broad prospecting pulls it down."],
          [Eye, "YouTube CPM", "Advertisers pay for impressions on video inventory; creators see playback based CPM and RPM after share. Never compare the two as one number."],
          [Gauge, "TikTok CPM", "Short video reach is usually cheaper than Meta in published benchmarks, but creative wears out fast, so CTR decay can erase the saving."],
          [ShieldCheck, "Google Display vCPM", "You pay for viewable impressions only, measured by Active View. Expect the rate to look higher than served CPM for the same sites."],
          [Scale, "Publisher and sponsorship CPM", "Newsletters, podcasts and creators quote CPM on expected views. Price the audience quality, not just the thousand."],
          [Calculator, "Spreadsheet check", "Cost in one cell, impressions in the next: CPM is cost divided by impressions, times 1,000. Keep currency and dates matched."],
        ]} />
      </section>

      <section className="container section hv-light hv-light-cream" id="mistakes">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">WHERE THE MATH MISLEADS</span>
          <h2>CPM <span>Mistakes to Avoid</span></h2>
          <p>
            Most CPM arguments are definition arguments in
            disguise: different periods, different impression
            counts, or a creator number held against an advertiser
            number.
          </p>
        </div></div>
        <GradientCards cols={3} items={[
          [TriangleAlert, "Mixing date ranges", "Spend from one week divided by impressions from another invents a CPM that never existed."],
          [Users, "Impressions as people", "Frequency hides inside impressions. Report reach beside CPM or the audience looks bigger than it is."],
          [Eye, "Ignoring viewability", "Cheap served impressions below the fold are not reach. Compare viewable CPM where it is offered."],
          [Coins, "Creator CPM as earnings", "YouTube creator CPM is before revenue share and counts monetized playbacks. RPM is the take home rate."],
          [Percent, "Forgetting the 1,000", "$0.01 per impression and $10 CPM are the same price. Dropping the multiplier understates cost a thousandfold."],
          [Gauge, "Benchmark without context", "Industry, objective, placement and season move CPM more than platform choice. Your account history beats a table."],
        ]} />
        <ChecklistPanel title="Before you trust a CPM" items={[
          "Spend and impressions from the same report and dates",
          "Impression definition known: served, viewable or playback",
          "Reach and frequency read beside impressions",
          "CTR, CPC and cost per result on the same screen",
          "Benchmark source named, with its date and method",
          "Season noted, especially fourth quarter auctions",
          "Creator CPM never compared with advertiser CPM",
          "Budget solved both ways: cost and impressions",
          "Decision made on profit per result, not CPM alone",
        ]} />
      </section>

      <section className="container section" id="related" aria-label="Related guides">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">KEEP READING</span>
          <h2>Related <span>Calculator and Tool Guides</span></h2>
          <p>More guides built the same way: formula shown, sources named, watch outs printed.</p>
        </div></div>
        <div className="tool-related-grid">
          <Link to="/ebay-fee-calculator" className="glass hub-related-card"><Coins size={24} /><h3>eBay Fee Calculator</h3><p>Category fees, payout and profit before you list.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
          <Link to="/seo-ppc-tools" className="glass hub-related-card"><Gauge size={24} /><h3>SEO PPC Tools</h3><p>Compare tools and split a search and paid budget.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
          <Link to="/marginal-revenue-formula" className="glass hub-related-card"><Calculator size={24} /><h3>Marginal Revenue Formula</h3><p>Formula, worked schedule and calculator recomputed.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
          <Link to="/bottleneck-calculator" className="glass hub-related-card"><ClipboardList size={24} /><h3>Bottleneck Calculator</h3><p>CPU and GPU balance with transparent ceiling math.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
        </div>
      </section>

      <section className="container section hv-light hv-light-sky" id="faq" aria-label="Frequently asked questions">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">QUESTIONS, ANSWERED</span>
          <h2>CPM Calculator <span>FAQ</span></h2>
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
          <span className="eyebrow">PRICE THE THOUSAND, JUDGE THE RESULT</span>
          <h2>CPM Calculator<br /><span>Check Before You Spend</span></h2>
          <p>Solve CPM, cost or impressions, then read CTR and cost per result before the budget moves.</p>
          <a href="#calculator" className="button primary">Calculate My CPM <ArrowRight size={18} /></a>
          <div className="cta-orbit" aria-hidden="true" />
        </div>
        <DisclosureNote />
      </section>
      <MascotChat pageTitle="CPM Calculator" summary="Use this free CPM calculator to solve CPM, total cost or impressions, with CTR, CPC, benchmarks by platform and worked examples." faqs={faqs} />
    </main>
  );
}
