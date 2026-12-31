import { useState, type ComponentType } from "react";
import { ArrowRight, Check, ChevronLeft, ChevronRight, X } from "lucide-react";
import { CardVisual } from "@/components/saasly/home-visuals";
import { usePerView } from "@/lib/use-per-view";

/* Shared vivid visuals for sample pages, home standard. Example numbers labeled. */
export type Icon = ComponentType<{ size?: number }>;

export function FlowSteps({ title, note, steps, caption }: {
  title: string; note?: string;
  steps: readonly (readonly [Icon, string, string])[]; caption?: string;
}) {
  return (
    <div className="pv-panel pv-flow" role="img" aria-label={title}>
      <div className="pv-head"><strong>{title}</strong>{note && <span>{note}</span>}</div>
      <div className="pv-flow-track" style={{ gridTemplateColumns: `repeat(${steps.length},minmax(0,1fr))` }}>
        {steps.map(([IconCmp, t, x], i) => (
          <div className="pv-flow-step" key={t}>
            <span className="pv-flow-num">{i + 1}</span>
            <span className="pv-flow-icon"><IconCmp size={27} /></span>
            <strong>{t}</strong><small>{x}</small>
            {i < steps.length - 1 && <ArrowRight className="pv-flow-arrow" size={16} />}
          </div>
        ))}
      </div>
      {caption && <p className="pv-caption">{caption}</p>}
    </div>
  );
}

export function GradientCards({ items, cols = 4 }: {
  items: readonly (readonly [Icon, string, string])[]; cols?: number;
}) {
  return (
    <div className="pv-cards" style={{ gridTemplateColumns: `repeat(${cols},minmax(0,1fr))` }}>
      {items.map(([IconCmp, t, x]) => (
        <article className="pv-card" key={t}>
          <span className="pv-card-icon"><IconCmp size={27} /></span>
          <h3>{t}</h3><p>{x}</p>
        </article>
      ))}
    </div>
  );
}

export function VividCarousel({ title, caption, items }: {
  title: string; caption?: string;
  items: readonly { name: string; tag: string; text: string; href?: string }[];
}) {
  const [index, setIndex] = useState(0);
  const perView = usePerView();
  const max = Math.max(0, items.length - perView);
  const current = Math.min(index, max);
  const go = (n: number) => setIndex(Math.max(0, Math.min(max, n)));
  return (
    <div className="pv-panel pv-carousel" aria-label={title}>
      <div className="pv-head">
        <strong>{title}</strong>
        <div className="pv-carousel-btns">
          <button type="button" aria-label="Previous" onClick={() => go(current - 1)} disabled={current === 0}><ChevronLeft size={18} /></button>
          <button type="button" aria-label="Next" onClick={() => go(current + 1)} disabled={current === max}><ChevronRight size={18} /></button>
        </div>
      </div>
      <div className="pv-carousel-viewport">
        <div className="pv-carousel-track" style={{ transform: `translateX(-${current * (100 / perView)}%)` }}>
          {items.map((it, i) => {
            const inner = (<>
              <CardVisual seed={i + 3} label={it.tag} />
              <h3>{it.name}</h3><span className="pv-tag">{it.tag}</span><p>{it.text}</p>
              {it.href && <span className="text-link">Read the guide <ArrowRight size={15} /></span>}
            </>);
            return it.href
              ? <a className="pv-product-card" href={it.href} key={it.name}>{inner}</a>
              : <article className="pv-product-card" key={it.name}>{inner}</article>;
          })}
        </div>
      </div>
      <div className="pv-dots">
        {Array.from({ length: max + 1 }).map((_, i) => (
          <button key={i} type="button" aria-label={`Go to slide ${i + 1}`} className={i === current ? "pv-dot pv-dot-on" : "pv-dot"} aria-current={i === current ? "true" : undefined} onClick={() => go(i)} />
        ))}
      </div>
      {caption && <p className="pv-caption">{caption}</p>}
    </div>
  );
}

export function BarChart({ title, note, rows, caption }: {
  title: string; note?: string; caption?: string;
  rows: readonly { label: string; value: number; display: string }[];
}) {
  const max = Math.max(...rows.map((r) => r.value), 1);
  return (
    <div className="pv-panel pv-barchart" role="img" aria-label={title}>
      <div className="pv-head"><strong>{title}</strong>{note && <span>{note}</span>}</div>
      {rows.map((r) => (
        <div className="pv-bar-row" key={r.label}>
          <span className="pv-bar-label">{r.label}</span>
          <div className="pv-bar-track"><div className="pv-bar" style={{ width: `${Math.max(4, (r.value / max) * 100)}%` }} /></div>
          <strong className="pv-bar-value">{r.display}</strong>
        </div>
      ))}
      {caption && <p className="pv-caption">{caption}</p>}
    </div>
  );
}

export function ColumnChart({ title, note, cols, caption }: {
  title: string; note?: string; caption?: string;
  cols: readonly { label: string; value: number; display: string }[];
}) {
  const max = Math.max(...cols.map((c) => Math.abs(c.value)), 1);
  return (
    <div className="pv-panel pv-colchart" role="img" aria-label={title}>
      <div className="pv-head"><strong>{title}</strong>{note && <span>{note}</span>}</div>
      <div className="pv-col-track">
        {cols.map((c) => (
          <div className="pv-col" key={c.label}>
            <span className="pv-col-val">{c.display}</span>
            <div className={c.value < 0 ? "pv-col-bar pv-col-neg" : "pv-col-bar"} style={{ height: `${Math.max(6, (Math.abs(c.value) / max) * 150)}px` }} />
            <span className="pv-col-label">{c.label}</span>
          </div>
        ))}
      </div>
      {caption && <p className="pv-caption">{caption}</p>}
    </div>
  );
}

export function DonutInfo({ title, center, caption, segs }: {
  title: string; center: string; caption?: string;
  segs: readonly (readonly [string, number, string])[];
}) {
  let acc = 0;
  const stops = segs.map(([, v, c]) => { const s = `${c} ${acc}% ${acc + v}%`; acc += v; return s; }).join(", ");
  return (
    <div className="pv-panel pv-donutwrap" role="img" aria-label={title}>
      <div className="pv-donut" style={{ background: `conic-gradient(${stops})` }}>
        <div className="pv-donut-hole"><strong>{center}</strong></div>
      </div>
      <div>
        <strong>{title}</strong>
        {caption && <p className="pv-caption">{caption}</p>}
        <ul className="pv-donut-legend">
          {segs.map(([name, , c]) => <li key={name}><i style={{ background: c }} />{name}</li>)}
        </ul>
      </div>
    </div>
  );
}

export function SplitPanel({ goodTitle, good, badTitle, bad, bothCheck }: {
  goodTitle: string; good: readonly string[]; badTitle: string; bad: readonly string[]; bothCheck?: boolean;
}) {
  return (
    <div className="pv-split">
      <div className="pv-panel pv-split-good">
        <h3><Check size={18} /> {goodTitle}</h3>
        <ul>{good.map((t) => <li key={t}><Check size={15} /> {t}</li>)}</ul>
      </div>
      <div className="pv-panel pv-split-bad">
        <h3>{bothCheck ? <Check size={18} /> : <X size={18} />} {badTitle}</h3>
        <ul>{bad.map((t) => <li key={t}>{bothCheck ? <Check size={15} /> : <X size={15} />} {t}</li>)}</ul>
      </div>
    </div>
  );
}

export function ChecklistPanel({ title, items }: { title: string; items: readonly string[] }) {
  return (
    <div className="pv-panel pv-checklist" role="img" aria-label={title}>
      <strong>{title}</strong>
      <ol>{items.map((t, i) => <li key={t}><span>{i + 1}</span>{t}</li>)}</ol>
    </div>
  );
}

export function FormulaBand({ formula, parts, caption }: {
  formula: string; caption?: string;
  parts: readonly (readonly [string, string])[];
}) {
  return (
    <div className="pv-formula" role="img" aria-label={`Formula: ${formula}`}>
      <div className="pv-formula-main">{formula}</div>
      <div className="pv-formula-parts">
        {parts.map(([sym, meaning]) => (
          <div className="pv-formula-part" key={sym}><strong>{sym}</strong><span>{meaning}</span></div>
        ))}
      </div>
      {caption && <p className="pv-caption">{caption}</p>}
    </div>
  );
}
