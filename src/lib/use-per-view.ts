import { useEffect, useState } from "react";

/**
 * Cards visible per carousel view, matched to the CSS flex-basis
 * breakpoints (<=640px: 1 card, <=1000px: 2 cards, wider: 3 cards).
 * The track transform and the last reachable index must use the same
 * number as the layout, otherwise cards at the end are unreachable on
 * mobile and tablet.
 */
export function perViewForWidth(width: number): number {
  if (width <= 640) return 1;
  if (width <= 1000) return 2;
  return 3;
}

export function usePerView(): number {
  const [perView, setPerView] = useState(3);
  useEffect(() => {
    const update = () => setPerView(perViewForWidth(window.innerWidth));
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return perView;
}
