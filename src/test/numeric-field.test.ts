import { describe, expect, it } from "vitest";
import { numericFieldProps, parseNumericField, sanitizeNumericText } from "@/lib/numeric-field";

describe("numeric helper inputs (Ghaffar backspace bug)", () => {
  it("backspacing 3000 reaches empty, never a forced 0 or 1", () => {
    let text = "3000";
    const setText = (s: string) => { text = s; };
    for (const next of ["300", "30", "3", ""]) {
      numericFieldProps(text, setText).onChange({ target: { value: next } } as never);
      expect(text).toBe(next);
    }
    expect(text).toBe("");
  });

  it("typing after empty starts fresh, not appended to a forced 1", () => {
    let text = "";
    const setText = (s: string) => { text = s; };
    numericFieldProps(text, setText).onChange({ target: { value: "4" } } as never);
    numericFieldProps(text, setText).onChange({ target: { value: "40" } } as never);
    expect(text).toBe("40");
  });

  it("empty or partial text parses to min for calculation only", () => {
    expect(parseNumericField("", 1, 100000)).toBe(1);
    expect(parseNumericField("", 0, 100000)).toBe(0);
    expect(parseNumericField(".", 1, 100)).toBe(1);
    expect(parseNumericField("3000", 1, 100000)).toBe(3000);
    expect(parseNumericField("999999", 1, 100000)).toBe(100000);
    expect(parseNumericField("2.5", 0, 100)).toBe(2.5);
  });

  it("sanitizes stray characters and extra dots", () => {
    expect(sanitizeNumericText("3,000")).toBe("3000");
    expect(sanitizeNumericText("1.2.3")).toBe("1.2");
    expect(sanitizeNumericText("abc")).toBe("");
  });

  it("selects all on focus so typing replaces the old value", () => {
    let selected = false;
    numericFieldProps("3000", () => {}).onFocus({ currentTarget: { select: () => { selected = true; } } } as never);
    expect(selected).toBe(true);
  });
});

import { numericFieldNote } from "@/lib/numeric-field";
import { perViewForWidth } from "@/lib/use-per-view";

describe("audit fixes: sanitizer, clamp disclosure, integer counts", () => {
  it("keeps a leading minus so validation can reject it, never flips sign", () => {
    expect(sanitizeNumericText("-5")).toBe("-5");
    expect(sanitizeNumericText("-2.5")).toBe("-2.5");
    expect(parseNumericField("-5", 0, 100)).toBe(0);
    expect(numericFieldNote("-5", 0, 100)).toContain("Below the minimum");
  });

  it("extra dots end the number instead of merging digits", () => {
    expect(sanitizeNumericText("1.2.3")).toBe("1.2");
    expect(sanitizeNumericText("1..2")).toBe("1.");
  });

  it("collapses leading zeros but keeps 0 and 0.5", () => {
    expect(sanitizeNumericText("007")).toBe("7");
    expect(sanitizeNumericText("00.5")).toBe("0.5");
    expect(sanitizeNumericText("0")).toBe("0");
    expect(sanitizeNumericText("0.5")).toBe("0.5");
    expect(sanitizeNumericText("10")).toBe("10");
  });

  it("discloses empty, below-min and above-max clamps", () => {
    expect(numericFieldNote("", 1, 50)).toContain("result uses 1");
    expect(numericFieldNote("0", 1, 50)).toContain("Below the minimum of 1");
    expect(numericFieldNote("999", 1, 50)).toContain("Above the maximum of 50");
    expect(numericFieldNote("25", 1, 50)).toBeNull();
    expect(numericFieldNote("", 0, 50, { optional: true })).toBeNull();
    expect(numericFieldNote("999", 1, 50, { reject: true })).toContain("Enter 50 or less");
  });

  it("whole-number count fields floor decimals and disclose it", () => {
    expect(parseNumericField("2.5", 1, 50, { integer: true })).toBe(2);
    expect(numericFieldNote("2.5", 1, 50, { integer: true })).toContain("Whole numbers only");
    expect(numericFieldNote("2", 1, 50, { integer: true })).toBeNull();
    expect(numericFieldProps("2", () => {}, { integer: true }).inputMode).toBe("numeric");
  });

  it("mouse guard: mousedown on unfocused field keeps select-all", () => {
    let prevented = false;
    let focused = false;
    const el = { focus: () => { focused = true; } };
    numericFieldProps("3000", () => {}).onMouseDown({
      currentTarget: el,
      preventDefault: () => { prevented = true; },
    } as never);
    // jsdom activeElement is body, not el, so the guard engages.
    expect(prevented).toBe(true);
    expect(focused).toBe(true);
  });

  it("carousel per-view matches CSS breakpoints", () => {
    expect(perViewForWidth(390)).toBe(1);
    expect(perViewForWidth(640)).toBe(1);
    expect(perViewForWidth(768)).toBe(2);
    expect(perViewForWidth(1000)).toBe(2);
    expect(perViewForWidth(1280)).toBe(3);
  });
});
