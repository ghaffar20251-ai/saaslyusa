import { describe, expect, it } from "vitest";
import { answerQuestion, collectPageEntries } from "@/components/saasly/value-stack";

// Fixture mirrors the plumber page: its cost and worth-it FAQs, its Reviews
// section heading and paragraph, and its Footbridge table row.
const faqs = [
  { question: "How much do plumber SEO services cost?", answer: "Published prices read in December 2026 run from $249 a month at Footbridge Media with a website included and no contract, to $2,495 a month plus $5,000 setup at Plumbing and HVAC SEO, and $3,750 a month at Hook Agency." },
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
