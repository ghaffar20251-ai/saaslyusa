import type { ChangeEvent, FocusEvent, MouseEvent } from "react";

/**
 * Helper/calculator numeric inputs keep STRING state so the field can be
 * emptied while typing. Backspacing "3000" must reach "" — never snap to a
 * forced 0 or 1 that the next keystroke then appends to. Clamping happens
 * only in parseNumericField, which feeds the calculation, not the input,
 * and numericFieldNote discloses every clamp (empty, below min, above max,
 * decimal in a whole-number field) beside the field so a result is never
 * silently computed from a different number than the one typed.
 */
export type NumericFieldOptions = {
  /** Count fields (locations, months, impressions): whole numbers only. */
  integer?: boolean | undefined;
  /** Blank is a valid answer (optional fields): no clamp, no note. */
  optional?: boolean | undefined;
  /** Field validates and rejects instead of clamping (marginal revenue,
   * SEO PPC): the note asks for an in-range value rather than naming the
   * clamped value a result would use. */
  reject?: boolean | undefined;
};

export function sanitizeNumericText(raw: string): string {
  // Keep one leading minus so "-5" reaches validation and is rejected with
  // a note, instead of silently becoming "5". Extra dots end the number:
  // "1.2.3" becomes "1.2", never the merged "1.23".
  const negative = raw.trimStart().startsWith("-");
  const cleaned = raw.replace(/[^0-9.]/g, "");
  const [head = "", ...rest] = cleaned.split(".");
  const body = rest.length ? `${head}.${rest[0] ?? ""}` : head;
  // Collapse leading zeros ("007" -> "7", "00.5" -> "0.5") but keep a lone
  // "0", "0." and "0.5" exactly as typed.
  const [intPart = "", fracPart] = body.split(".");
  const intClean = intPart.replace(/^0+(?=\d)/, "");
  const normalized = fracPart === undefined ? intClean : `${intClean || "0"}.${fracPart}`;
  return negative ? `-${normalized}` : normalized;
}

export function parseNumericField(
  text: string,
  min: number,
  max: number,
  options: NumericFieldOptions = {},
): number {
  const trimmed = text.trim();
  if (trimmed === "" || trimmed === "." || trimmed === "-" || trimmed === "-.") return min;
  const n = Number(trimmed);
  if (!Number.isFinite(n)) return n > 0 ? max : min;
  const whole = options.integer ? Math.floor(n) : n;
  return Math.min(max, Math.max(min, whole));
}

function formatBound(n: number): string {
  return n.toLocaleString("en-US", { maximumFractionDigits: 4 });
}

/**
 * Disclosure for a clamped/adjusted field, or null when the typed value is
 * used exactly as entered. Rendered beside every numeric input.
 */
export function numericFieldNote(
  text: string,
  min: number,
  max: number,
  options: NumericFieldOptions = {},
): string | null {
  const trimmed = text.trim();
  if (trimmed === "" || trimmed === "." || trimmed === "-" || trimmed === "-.") {
    if (options.optional) return null;
    return options.reject ? "Enter a value." : `Enter a value. Until you do, the result uses ${formatBound(min)}.`;
  }
  const n = Number(trimmed);
  if (!Number.isFinite(n)) {
    if (options.reject) return n > 0 ? `Above the maximum of ${formatBound(max)}. Enter ${formatBound(max)} or less.` : `Below the minimum of ${formatBound(min)}. Enter ${formatBound(min)} or more.`;
    return n > 0
      ? `That is above the maximum. The result uses ${formatBound(max)}.`
      : `That is below the minimum. The result uses ${formatBound(min)}.`;
  }
  if (n < min) return options.reject ? `Below the minimum of ${formatBound(min)}. Enter ${formatBound(min)} or more.` : `Below the minimum of ${formatBound(min)}. The result uses ${formatBound(min)}.`;
  if (n > max) return options.reject ? `Above the maximum of ${formatBound(max)}. Enter ${formatBound(max)} or less.` : `Above the maximum of ${formatBound(max)}. The result uses ${formatBound(max)}.`;
  if (options.integer && !Number.isInteger(n)) {
    return options.reject ? "Whole numbers only here." : `Whole numbers only here. The result uses ${formatBound(Math.floor(n))}.`;
  }
  return null;
}

export function numericFieldProps(
  text: string,
  setText: (s: string) => void,
  options: NumericFieldOptions = {},
) {
  return {
    type: "text" as const,
    inputMode: options.integer ? ("numeric" as const) : ("decimal" as const),
    autoComplete: "off" as const,
    value: text,
    onChange: (e: ChangeEvent<HTMLInputElement>) => setText(sanitizeNumericText(e.target.value)),
    onFocus: (e: FocusEvent<HTMLInputElement>) => e.currentTarget.select(),
    // Mouse guard: a click that focuses the field selects all (above), but
    // the following mouseup would collapse that selection to the click
    // point, so typing then inserts instead of replacing. Preventing the
    // default mousedown on an unfocused field keeps the selection. Once
    // focused, clicks place the cursor normally.
    onMouseDown: (e: MouseEvent<HTMLInputElement>) => {
      if (document.activeElement !== e.currentTarget) {
        e.preventDefault();
        e.currentTarget.focus();
      }
    },
  };
}
