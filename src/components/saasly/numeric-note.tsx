import { numericFieldNote, type NumericFieldOptions } from "@/lib/numeric-field";

/**
 * Visible disclosure beside a numeric input whenever the calculation uses
 * a different value than the one typed (empty, below min, above max, or a
 * decimal in a whole-number count field). Renders nothing when the typed
 * value is used exactly.
 */
export function NumericFieldNote({
  text,
  min,
  max,
  integer,
  optional,
  reject,
}: { text: string; min: number; max: number } & NumericFieldOptions) {
  const note = numericFieldNote(text, min, max, { integer, optional, reject });
  if (!note) return null;
  return (
    <span className="numeric-note" role="status">
      {note}
    </span>
  );
}
