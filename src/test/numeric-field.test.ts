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
    expect(sanitizeNumericText("1.2.3")).toBe("1.23");
    expect(sanitizeNumericText("abc")).toBe("");
  });

  it("selects all on focus so typing replaces the old value", () => {
    let selected = false;
    numericFieldProps("3000", () => {}).onFocus({ currentTarget: { select: () => { selected = true; } } } as never);
    expect(selected).toBe(true);
  });
});
