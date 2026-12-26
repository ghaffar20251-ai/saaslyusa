import { describe, expect, it } from "vitest";
import { filterTools } from "@/lib/catalog";
describe("Software discovery", () => {
  it("matches software names without regard to case or surrounding spaces", () => {
    expect(filterTools("  HUBSPOT  ").map((t) => t.slug)).toEqual(["hubspot-crm-review"]);
  });
  it("only returns the chosen category", () => {
    expect(filterTools("", "Accounting").map((t) => t.slug)).toEqual(["quickbooks-online-review", "xero-review"]);
  });
  it("combines search with category rather than ignoring either", () => {
    expect(filterTools("HubSpot", "Accounting")).toEqual([]);
  });
  it("returns no results for unknown searches", () => {
    expect(filterTools("unlisted-software")).toEqual([]);
  });
});
