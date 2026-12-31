import type { ChangeEvent, FocusEvent } from "react";

/**
 * Helper/calculator numeric inputs keep STRING state so the field can be
 * emptied while typing. Backspacing "3000" must reach "" — never snap to a
 * forced 0 or 1 that the next keystroke then appends to. Clamping happens
 * only in parseNumericField, which feeds the calculation, not the input.
 */
export function sanitizeNumericText(raw: string): string {
  const cleaned = raw.replace(/[^0-9.]/g, "");
  const [head = "", ...rest] = cleaned.split(".");
  return rest.length ? `${head}.${rest.join("")}` : head;
}

export function parseNumericField(text: string, min: number, max: number): number {
  const trimmed = text.trim();
  if (trimmed === "" || trimmed === ".") return min;
  const n = Number(trimmed);
  if (!Number.isFinite(n)) return min;
  return Math.min(max, Math.max(min, n));
}

export function numericFieldProps(text: string, setText: (s: string) => void) {
  return {
    type: "text" as const,
    inputMode: "decimal" as const,
    autoComplete: "off" as const,
    value: text,
    onChange: (e: ChangeEvent<HTMLInputElement>) => setText(sanitizeNumericText(e.target.value)),
    onFocus: (e: FocusEvent<HTMLInputElement>) => e.currentTarget.select(),
  };
}
