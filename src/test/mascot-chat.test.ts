import { describe, expect, it } from "vitest";
import { answerQuestion, collectPageEntries } from "@/components/saasly/value-stack";

// Fixture mirrors the plumber page: its cost and worth-it FAQs, its Reviews
// section heading and paragraph, and its Footbridge table row.
const faqs = [
  { question: "How much do plumber SEO services cost?", answer: "Published prices checked in December 2026 run from $249 a month at Footbridge Media with a website included and no contract, to $2,495 a month plus $5,000 setup at Plumbing and HVAC SEO, and $3,750 a month at Hook Agency." },
  { question: "Are plumber SEO services worth it?", answer: "They can be when emergency and planned plumbing searches in your towns bring profitable jobs. A $450 monthly plan at $250 profit per job needs about two extra jobs a month to cover itself." },
  { question: "What do plumber SEO services include?", answer: "Real plumber SEO services include Google Business Profile work, reviews routine, one page per job, citations, technical fixes and call reporting." },
];

function pageEntries() {
  document.body.innerHTML = `
    <main>
      <section class="container section hv-light" id="best">
        <h2>Best Plumber SEO Services Compared</h2>
        <p>Best depends on your starting point, from a small shop needing a website to an established firm buying depth.</p>
        <div class="hub-table-wrap"><table class="hub-table">
          <caption class="hub-table-caption">Plumber SEO services by published monthly price</caption>
          <thead><tr><th>Provider</th><th>Published price</th><th>What stands out</th></tr></thead>
          <tbody>
            <tr><td>Footbridge Media</td><td>$249 a month, $0 setup, no contract</td><td>Website, local SEO, profile and review tools in one bill</td></tr>
            <tr><td>Hook Agency</td><td>$3,750 a month</td><td>Local SEO plus AI search work</td></tr>
          </tbody>
        </table></div>
      </section>
      <section class="container section hv-light" id="reviews">
        <h2>Plumber SEO Services Reviews and Local Proof</h2>
        <p>Reviews settle the choice once you appear in the map pack. Recent, detailed and replied to beats a large old pile.</p>
      </section>
    </main>`;
  return collectPageEntries(document);
}

describe("SaaSly mascot matching (re-audit S1)", () => {
  it("answers the single keyword cost from the cost FAQ", () => {
    expect(answerQuestion("cost", faqs, pageEntries())).toContain("$249 a month at Footbridge Media");
  });
  it("answers worth it from the worth-it FAQ", () => {
    expect(answerQuestion("is it worth it", faqs, pageEntries())).toContain("two extra jobs a month");
  });
  it("answers reviews from the Reviews section", () => {
    expect(answerQuestion("reviews", faqs, pageEntries())).toContain("Reviews settle the choice");
  });
  it("answers Footbridge price from its table row", () => {
    const answer = answerQuestion("Footbridge price", faqs, pageEntries());
    expect(answer).toContain("Footbridge Media");
    expect(answer).toContain("$249 a month, $0 setup, no contract");
  });
  it("still refuses off-topic questions", () => {
    expect(answerQuestion("quantum banana spaceship", faqs, pageEntries())).toBeNull();
    expect(answerQuestion("best pizza delivery", faqs, pageEntries())).toBeNull();
  });
});

// Re-audit 2 chatbot leaks: each question below returned a wrong answer on
// the live site before the fix.
describe("SaaSly mascot matching (re-audit 2)", () => {
  it("refuses bitcoin price instead of returning the page's own prices", () => {
    expect(answerQuestion("bitcoin price", faqs, pageEntries())).toBeNull();
    expect(answerQuestion("bitcoin cost", faqs, pageEntries())).toBeNull();
  });
  it("refuses who is the president (who is a stop word)", () => {
    const entries = [{
      kind: "section" as const,
      title: "Who plumber SEO suits",
      text: "Owners who want the map pack and steady calls should weigh a monthly plan.",
      answer: "Owners who want the map pack and steady calls should weigh a monthly plan.",
    }];
    expect(answerQuestion("who is the president", [], entries)).toBeNull();
  });
  it("still answers a named row asked with who", () => {
    expect(answerQuestion("who is Footbridge", faqs, pageEntries())).toContain("$249 a month, $0 setup, no contract");
  });
  it("refuses capital of France instead of returning working capital", () => {
    const entries = [{
      kind: "section" as const,
      title: "Working capital and cash flow",
      text: "Working capital covers the gap between paying a bill and collecting from a customer.",
      answer: "Working capital covers the gap between paying a bill and collecting from a customer.",
    }];
    expect(answerQuestion("What is the capital of France", [], entries)).toBeNull();
  });
  it("leaves helper result tables out of the page entries", () => {
    document.body.innerHTML = `
      <main>
        <div class="glass copy-widget">
          <h3 class="copy-widget-title">AI Automation Services Payback Helper</h3>
          <table class="hub-table">
            <caption class="hub-table-caption">Payback estimate from your inputs</caption>
            <thead><tr><th>Measure</th><th>Estimate</th></tr></thead>
            <tbody><tr><td>Value of time saved per month</td><td>$1,517</td></tr></tbody>
          </table>
        </div>
        <div class="tool-widget glass">
          <table class="hub-table">
            <thead><tr><th>Measure</th><th>Estimate</th></tr></thead>
            <tbody><tr><td>Hand coding time</td><td>40.0 hrs</td></tr></tbody>
          </table>
        </div>
      </main>`;
    const entries = collectPageEntries(document);
    expect(entries.some((e) => e.answer.includes("Value of time saved"))).toBe(false);
    expect(entries.some((e) => e.answer.includes("Hand coding time"))).toBe(false);
    expect(answerQuestion("is it worth it", [], entries)).toBeNull();
  });
  it("ranks the watches row above Jewelry, except watches", () => {
    document.body.innerHTML = `
      <main>
        <section class="container section hv-light" id="fees">
          <h2>eBay Final Value Fees by Category</h2>
          <div class="hub-table-wrap"><table class="hub-table">
            <caption class="hub-table-caption">eBay final value fees by category</caption>
            <thead><tr><th>Category</th><th>Final value fee</th><th>Above the cap</th></tr></thead>
            <tbody>
              <tr><td>Jewelry, except watches</td><td>15% if total is $5,000 or less</td><td>9% on the whole sale if over $5,000</td></tr>
              <tr><td>Watches, parts and accessories</td><td>15% on first $1,000</td><td>6.5% from $1,000 to $7,500, then 3% above</td></tr>
            </tbody>
          </table></div>
        </section>
      </main>`;
    const answer = answerQuestion("watches fee", [], collectPageEntries(document));
    expect(answer).toContain("Watches, parts and accessories");
    expect(answer).toContain("6.5% from $1,000 to $7,500, then 3% above");
    expect(answer).not.toContain("Jewelry");
  });
});

// Re-audit 3 chatbot leaks: "best" as the qualifying match, a price question
// landing on a same-named row with no $ figure, and worth-it questions
// answered by table rows.
describe("SaaSly mascot matching (re-audit 3)", () => {
  it("refuses best phone price: best cannot be the qualifying matched word", () => {
    // Mirrors the leak: a "Best ... Compared" section whose text mentions a
    // price, so best + price matched while phone matched nothing.
    const entries = [{
      kind: "section" as const,
      title: "Best Plumber SEO Services Compared",
      text: "Best depends on your starting point. Plans run from $249 a month for a small shop to $3,750 a month for depth.",
      answer: "Best depends on your starting point. Plans run from $249 a month for a small shop to $3,750 a month for depth.",
    }];
    expect(answerQuestion("best phone price", [], entries)).toBeNull();
    expect(answerQuestion("best phone price", faqs, pageEntries())).toBeNull();
  });
  it("still answers a best question whose topic words match", () => {
    expect(answerQuestion("best plumber seo services", faqs, pageEntries())).toContain("Best depends on your starting point");
  });
  it("answers Synthesia price from the row with a $ figure, not the lane row", () => {
    // Mirrors ai-video-creation-tools: Synthesia appears in the lane table
    // (no $ figure, "offer pricing") before the cost table ($19/$29).
    document.body.innerHTML = `
      <main>
        <section class="container section hv-light" id="best">
          <h2>Top AI Video Creation Tools Compared</h2>
          <div class="hub-table-wrap"><table class="hub-table">
            <caption class="hub-table-caption">Which lane for which format, and the main limit</caption>
            <thead><tr><th>Tool</th><th>Best job</th><th>Main limit</th></tr></thead>
            <tbody>
              <tr><td>Synthesia</td><td>Training, onboarding, explainers</td><td>Avatar minutes metered, offer pricing</td></tr>
              <tr><td>HeyGen</td><td>Marketing avatars, dubbing</td><td>Engine choice changes minute cost</td></tr>
            </tbody>
          </table></div>
        </section>
        <section class="container section hv-light" id="cost">
          <h2>AI Video Creation Tools Cost Compared</h2>
          <div class="hub-table-wrap"><table class="hub-table">
            <caption class="hub-table-caption">What named sources say, with price differences shown</caption>
            <thead><tr><th>Tool</th><th>Entry price</th><th>Allowance and limit</th><th>Source and date</th></tr></thead>
            <tbody>
              <tr><td>Synthesia</td><td>Published prices differ: Starter $19/mo in some listings, $29 in others</td><td>1,250 credits; Pro $89 with 6,000; New Year offer pricing explains part of the difference, verify live card</td><td>Vendor December 2026 prices, checked Dec 23 to 25, 2026</td></tr>
              <tr><td>HeyGen</td><td>Creator $29/mo, Pro from $49</td><td>600 and 1,000 credits; annual Creator $24; minute cost varies by avatar engine</td><td>Vendor December 2026 prices, checked Dec 23 to 25, 2026</td></tr>
            </tbody>
          </table></div>
        </section>
      </main>`;
    const entries = collectPageEntries(document);
    for (const q of ["Synthesia price", "Synthesia cost", "how much is Synthesia"]) {
      const answer = answerQuestion(q, [], entries);
      expect(answer).toContain("Published prices differ: Starter $19/mo in some listings, $29 in others");
      expect(answer).not.toContain("Avatar minutes metered");
    }
  });
  it("keeps a generic cost question on the cost FAQ, not a $ table row", () => {
    expect(answerQuestion("plumber seo cost", faqs, pageEntries())).toContain("$249 a month at Footbridge Media");
  });
  it("does not answer worth-it questions from table rows", () => {
    document.body.innerHTML = `
      <main>
        <section class="container section hv-light" id="value">
          <h2>Plumber SEO Services by Value</h2>
          <div class="hub-table-wrap"><table class="hub-table">
            <caption class="hub-table-caption">Plumber SEO value by provider</caption>
            <thead><tr><th>Provider</th><th>Published price</th><th>What stands out</th></tr></thead>
            <tbody>
              <tr><td>Footbridge Media</td><td>$249 a month, $0 setup, no contract</td><td>Website, local SEO, profile and review tools in one bill</td></tr>
            </tbody>
          </table></div>
        </section>
      </main>`;
    const entries = collectPageEntries(document);
    expect(answerQuestion("is it worth it", [], entries)).toBeNull();
    const named = answerQuestion("is Footbridge worth it", faqs, entries);
    expect(named ?? "").not.toContain("Website, local SEO, profile and review tools in one bill");
    // The worth-it FAQ still answers the plain question.
    expect(answerQuestion("is it worth it", faqs, entries)).toContain("two extra jobs a month");
  });
});

// Final re-audit small items: bare "cost" landed on a "Monthly cost" table
// row, and "best phone price" answered where "phone" was only in body text.
describe("SaaSly mascot matching (final re-audit)", () => {
  it("answers bare cost from the cost FAQ, not a Monthly cost row", () => {
    document.body.innerHTML = `
      <main>
        <section class="container section hv-light" id="cost">
          <h2>White Hat SEO Services Cost Compared</h2>
          <div class="hub-table-wrap"><table class="hub-table">
            <caption class="hub-table-caption">Entry figures only</caption>
            <thead><tr><th>Measure</th><th>Figure</th></tr></thead>
            <tbody>
              <tr><td>Monthly cost</td><td>$500 to $1,500 entry plans</td></tr>
            </tbody>
          </table></div>
        </section>
      </main>`;
    const entries = collectPageEntries(document);
    const whiteHatFaqs = [{
      question: "How much do white hat SEO services cost?",
      answer: "Published figures range from $399 a month for a local plan to $9,200 large packages.",
    }];
    expect(answerQuestion("cost", whiteHatFaqs, entries)).toContain("$399 a month");
    expect(answerQuestion("price", whiteHatFaqs, entries)).toContain("$399 a month");
  });
  it("refuses best phone price even when phone is in body text", () => {
    const entries = [{
      kind: "section" as const,
      title: "Best Plumber SEO Services Compared",
      text: "Best plans turn phone calls into booked jobs. Prices run from $249 a month.",
      answer: "Best plans turn phone calls into booked jobs. Prices run from $249 a month.",
    }];
    expect(answerQuestion("best phone price", [], entries)).toBeNull();
    expect(answerQuestion("best phone price", faqs, pageEntries())).toBeNull();
  });
  it("still answers named price questions", () => {
    expect(answerQuestion("Footbridge price", faqs, pageEntries())).toContain("$249 a month, $0 setup, no contract");
    expect(answerQuestion("plumber seo cost", faqs, pageEntries())).toContain("$249 a month at Footbridge Media");
  });
});
