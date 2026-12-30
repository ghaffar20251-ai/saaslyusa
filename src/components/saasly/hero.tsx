import type { ReactNode } from "react";
import { ArrowRight, ShieldCheck, Sparkles } from "lucide-react";

// Locked sample hero standard (Dec 26, 2026 consistency batch).
// Every sample page uses this one component: same twilight scene, shade,
// spacing, eyebrow, H1 scale, white primary CTA, ghost secondary CTA and
// trust row. Only the words, breadcrumb and the small glass chip differ.
export function SampleHero({
  breadcrumb,
  eyebrow,
  title,
  subcopy,
  primary,
  secondary,
  trust,
  caption,
  chip,
}: {
  breadcrumb?: ReactNode;
  eyebrow: string;
  title: ReactNode;
  subcopy: ReactNode;
  primary: { label: string; href: string };
  secondary: { label: string; href: string; icon?: ReactNode };
  trust: string[];
  caption: string;
  chip: { label: string; detail: string };
}) {
  return (
    <section className="hero sample-hero">
      <img
        className="hero-scene"
        src="/hero/twilight-scene.webp"
        width={1536}
        height={864}
        alt=""
        fetchPriority="high"
      />
      <div className="hero-shade" />
      <div className="container hero-content">
        {breadcrumb}
        <span className="eyebrow hero-eyebrow">
          <span className="status-dot" /> {eyebrow}
        </span>
        <h1>{title}</h1>
        <p>{subcopy}</p>
        <div className="hero-buttons">
          <a href={primary.href} className="button primary">
            {primary.label} <ArrowRight size={18} />
          </a>
          <a href={secondary.href} className="button ghost">
            {secondary.icon}
            {secondary.label}
          </a>
        </div>
        <div className="hero-trust">
          <ShieldCheck size={15} />
          {trust.map((item, index) => (
            <span key={item} className="hero-trust-item">
              {index > 0 ? <span className="small-dot" /> : null}
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>
      <div className="hero-chip" aria-hidden="true">
        <strong>{chip.label}</strong>
        <span>{chip.detail}</span>
      </div>
      <div className="scene-caption">
        <Sparkles size={14} /> {caption}
      </div>
    </section>
  );
}
