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
