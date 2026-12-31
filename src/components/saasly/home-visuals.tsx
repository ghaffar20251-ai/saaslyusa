import { useState } from "react";
import { usePerView } from "@/lib/use-per-view";
import {
  ArrowRight, Building2, Check, ChevronLeft, ChevronRight, Cloud, CreditCard,
  Database, Globe, KeyRound, Laptop, Lock, Mail, RefreshCw, Server, ShieldCheck,
  Smartphone, TrendingUp, Users, X, Zap,
} from "lucide-react";

/* Home body infographics. All numbers labeled example are illustrative only. */

export function RentVsOwn() {
  const yes = [
    [Server, "Servers and hosting"],
    [RefreshCw, "Updates and patches"],
    [ShieldCheck, "Backups and uptime"],
    [KeyRound, "You just sign in"],
  ] as const;
  const no = [
    [CreditCard, "Buy licenses upfront"],
    [Server, "Run your own servers"],
    [ShieldCheck, "Patch and back up yourself"],
    [Zap, "Upgrade projects on you"],
  ] as const;
  return (
    <div className="hv-panel hv-rentown" role="img" aria-label="Diagram comparing renting SaaS software with owning installed software">
      <div className="hv-rentown-col hv-rentown-yes">
        <div className="hv-rentown-head hv-rentown-head-yes">
          <span className="hv-rentown-bigicon"><Cloud size={40} /></span>
          <span className="hv-tag hv-tag-mint">SaaS: you rent it</span>
          <strong>Provider runs everything</strong>
        </div>
        <ul>
          {yes.map(([Icon, text]) => (
            <li key={text}><span className="hv-rentown-rowicon"><Icon size={16} /></span>{text}<Check className="hv-rentown-mark" size={16} /></li>
          ))}
        </ul>
        <div className="hv-costbars" aria-hidden="true">
          <span>Cost shape</span>
          <div className="hv-costbar-row"><em>Monthly</em><div className="hv-costbar-track"><i className="hv-costbar hv-costbar-monthly" /></div></div>
          <div className="hv-costbar-row"><em>Upfront</em><div className="hv-costbar-track"><i className="hv-costbar hv-costbar-none" /></div></div>
        </div>
        <span className="hv-rentown-foot">Monthly subscription, small and predictable</span>
      </div>
      <div className="hv-vs">VS</div>
      <div className="hv-rentown-col hv-rentown-no">
        <div className="hv-rentown-head hv-rentown-head-no">
          <span className="hv-rentown-bigicon"><Server size={40} /></span>
          <span className="hv-tag hv-tag-pink">Installed: you own it</span>
          <strong>You run everything</strong>
        </div>
        <ul>
          {no.map(([Icon, text]) => (
            <li key={text}><span className="hv-rentown-rowicon"><Icon size={16} /></span>{text}<X className="hv-rentown-mark" size={16} /></li>
          ))}
        </ul>
        <div className="hv-costbars" aria-hidden="true">
          <span>Cost shape</span>
          <div className="hv-costbar-row"><em>Monthly</em><div className="hv-costbar-track"><i className="hv-costbar hv-costbar-maint" /></div></div>
          <div className="hv-costbar-row"><em>Upfront</em><div className="hv-costbar-track"><i className="hv-costbar hv-costbar-upfront" /></div></div>
        </div>
        <span className="hv-rentown-foot">Large upfront cost, plus maintenance</span>
      </div>
      <p className="hv-caption hv-rentown-caption">Qualitative cost shape, not measured prices. Renting spreads cost monthly; owning concentrates it upfront.</p>
    </div>
  );
}

export function HowItWorksFlow() {
  const steps = [
    [KeyRound, "Create account", "Workspace for your company"],
    [Users, "Invite team", "Roles: owner, admin, user"],
    [Zap, "Connect tools", "Email, payments, customer list"],
    [Laptop, "Work anywhere", "Browser or mobile app"],
    [RefreshCw, "Review renewal", "Remove unused seats, export data"],
  ] as const;
  return (
    <div className="hv-panel hv-flow" role="img" aria-label="Five step diagram of how SaaS works">
      {steps.map(([Icon, title, text], i) => (
        <div className={`hv-flow-step hv-flow-step-${i + 1}`} key={title}>
          <span className="hv-flow-num">{i + 1}</span>
          <span className="hv-flow-icon"><Icon size={30} /></span>
          <strong>{title}</strong>
          <span>{text}</span>
          {i < steps.length - 1 && <ArrowRight className="hv-flow-arrow" size={18} />}
        </div>
      ))}
      <p className="hv-caption">One shared application, many companies, each workspace and its data kept separate. That is multi-tenancy.</p>
    </div>
  );
}

const products = [
  ["Microsoft 365", "M", "Email and documents", "First check: storage per user and admin controls", "blue"],
  ["Google Workspace", "G", "Email and documents", "First check: storage per user and admin controls", "mint"],
  ["Slack", "S", "Team chat", "First check: message history limits", "pink"],
  ["Zoom", "Z", "Meetings", "First check: recording limits", "blue"],
  ["Salesforce", "Sf", "Sales and CRM", "First check: contact limits and automation tier", "violet"],
  ["HubSpot", "H", "Sales and marketing", "First check: contact limits and automation tier", "warm"],
  ["Zendesk", "Zd", "Customer support", "First check: agent seats and reporting depth", "mint"],
  ["Dropbox", "D", "Files and storage", "First check: sharing permissions and version history", "blue"],
  ["Shopify", "Sh", "Selling online", "First check: transaction fees on your plan", "mint"],
  ["QuickBooks Online", "Q", "Accounting", "First check: payroll and user limits", "warm"],
] as const;

export function ProductCarousel() {
  const [index, setIndex] = useState(0);
  const perView = usePerView();
  const max = Math.max(0, products.length - perView);
  const current = Math.min(index, max);
  const go = (next: number) => setIndex(Math.max(0, Math.min(max, next)));
  return (
    <div className="hv-carousel" aria-label="Top SaaS products carousel">
      <div className="hv-carousel-head">
        <strong>Well-known SaaS products, by job</strong>
        <div className="hv-carousel-btns">
          <button type="button" aria-label="Previous products" onClick={() => go(current - 1)} disabled={current === 0}><ChevronLeft size={18} /></button>
          <button type="button" aria-label="Next products" onClick={() => go(current + 1)} disabled={current === max}><ChevronRight size={18} /></button>
        </div>
      </div>
      <div className="hv-carousel-viewport">
        <div className="hv-carousel-track" style={{ transform: `translateX(-${current * (100 / perView)}%)` }}>
          {products.map(([name, initials, job, check, tone], pi) => (
            <article className="hv-product-card" key={name}>
              <CardVisual seed={pi + 2} label={job} />
              <span className={`hv-avatar hv-tone-${tone}`}>{initials}</span>
              <h3>{name}</h3>
              <span className="hv-tag">{job}</span>
              <p>{check}</p>
            </article>
          ))}
        </div>
      </div>
      <div className="hv-dots">
        {Array.from({ length: max + 1 }).map((_, i) => (
          <button key={i} type="button" aria-label={`Go to product slide ${i + 1}`} className={i === current ? "hv-dot hv-dot-on" : "hv-dot"} aria-current={i === current ? "true" : undefined} onClick={() => go(i)} />
        ))}
      </div>
      <p className="hv-caption">A coverage list, not a ranking. Confirm current plans and limits on the vendor site.</p>
    </div>
  );
}

export function PricingBars() {
  const rows = [
    ["Flat subscription", "Predictable", 90, "Flexibility", 35, "violet"],
    ["Per-seat pricing", "Predictable", 80, "Flexibility", 55, "blue"],
    ["Tiered pricing", "Predictable", 70, "Flexibility", 65, "pink"],
    ["Usage-based", "Predictable", 35, "Flexibility", 95, "warm"],
    ["Freemium", "Predictable", 60, "Flexibility", 75, "mint"],
  ] as const;
  return (
    <div className="hv-panel hv-bars" role="img" aria-label="Qualitative bar chart comparing SaaS pricing models by bill predictability and flexibility">
      <div className="hv-bars-head"><strong>Pricing models at a glance</strong><span>Qualitative guide, not measured data</span></div>
      {rows.map(([name, , predict, , flex, tone]) => (
        <div className="hv-bar-row" key={name}>
          <span className="hv-bar-name">{name}</span>
          <div className="hv-bar-pair">
            <div className="hv-bar-track"><div className={`hv-bar hv-tone-bg-${tone}`} style={{ width: `${predict}%` }} /></div>
            <div className="hv-bar-track hv-bar-track-soft"><div className="hv-bar hv-bar-soft" style={{ width: `${flex}%` }} /></div>
          </div>
        </div>
      ))}
      <div className="hv-bars-legend"><span><i className="hv-swatch hv-swatch-solid" /> Bill predictability</span><span><i className="hv-swatch hv-swatch-soft" /> Flexibility as you grow</span></div>
    </div>
  );
}

export function BenefitsSplit() {
  const good = ["Lower upfront cost, monthly bill", "Same-day setup, no servers", "Scales as the team grows", "Updates and patches handled", "Work from anywhere, any device", "One live version for everyone"];
  const bad = ["Vendor lock-in if export is weak", "No internet, no access", "Customization stops at the roadmap", "Quiet renewals bill unused tools", "Prices can rise at renewal", "Your passwords stay your problem"];
  return (
    <div className="hv-split">
      <div className="hv-panel hv-split-good">
        <h3><Check size={18} /> What you gain</h3>
        <ul>{good.map((t) => <li key={t}><Check size={15} /> {t}</li>)}</ul>
      </div>
      <div className="hv-panel hv-split-bad">
        <h3><X size={18} /> What to watch</h3>
        <ul>{bad.map((t) => <li key={t}><X size={15} /> {t}</li>)}</ul>
      </div>
    </div>
  );
}

export function CloudStack() {
  const layers = [
    ["SaaS", "Finished software, ready to use", "Gmail, Slack, Salesforce", "You manage: users, settings, data", 100, "violet"],
    ["PaaS", "Platform to build applications", "Google App Engine, Heroku", "You manage: your code and app", 78, "blue"],
    ["IaaS", "Raw computing and storage", "Amazon EC2, Azure VMs", "You manage: OS, software, security", 56, "pink"],
    ["On-premise", "Software on your own servers", "Installed office suites", "You manage: everything", 34, "warm"],
  ] as const;
  return (
    <div className="hv-panel hv-stack" role="img" aria-label="Stack diagram of SaaS, PaaS, IaaS and on-premise layers">
      {layers.map(([name, what, examples, manage, width, tone]) => (
        <div className="hv-stack-row" key={name}>
          <div className={`hv-stack-bar hv-tone-bg-${tone}`} style={{ width: `${width}%` }}>
            <strong>{name}</strong><span>{what}</span>
          </div>
          <div className="hv-stack-side"><span>{examples}</span><small>{manage}</small></div>
        </div>
      ))}
      <p className="hv-caption">Higher layer, less for you to manage. SaaS is the finished meal; on-premise is owning the restaurant.</p>
    </div>
  );
}

export function ChooseChecklist() {
  const items = ["Core job done without workarounds", "Real tier cost at your user count", "Connections to tools you already use", "Full data export in open formats", "Security controls included", "Support that answers when it breaks", "Renewal and cancellation terms clear"];
  return (
    <div className="hv-panel hv-checklist" role="img" aria-label="Seven point checklist for choosing SaaS">
      <strong>Check these seven, every time</strong>
      <ol>{items.map((t, i) => <li key={t}><span>{i + 1}</span>{t}</li>)}</ol>
    </div>
  );
}

export function MetricsDashboard() {
  return (
    <div className="hv-panel hv-dash" role="img" aria-label="Example SaaS metrics dashboard showing MRR, ARR and churn">
      <div className="hv-dash-head"><strong>Subscription dashboard</strong><span className="hv-tag hv-tag-warm">Example numbers only</span></div>
      <div className="hv-dash-grid">
        <div className="hv-dash-card"><span>MRR</span><strong>$12,400</strong><small>Monthly recurring revenue</small></div>
        <div className="hv-dash-card"><span>ARR</span><strong>$148,800</strong><small>Annual recurring revenue</small></div>
        <div className="hv-dash-card"><span>Churn</span><strong>2.0%</strong><small>Customers lost this month</small></div>
        <div className="hv-dash-card"><span>Customers</span><strong>248</strong><small>Paying accounts</small></div>
      </div>
      <svg className="hv-dash-chart" viewBox="0 0 320 90" aria-hidden="true">
        <polyline points="0,78 45,70 90,72 135,55 180,48 225,36 270,28 320,14" fill="none" stroke="var(--mint)" strokeWidth="3" strokeLinecap="round" />
        <polygon points="0,78 45,70 90,72 135,55 180,48 225,36 270,28 320,14 320,90 0,90" fill="var(--mint)" opacity="0.14" />
      </svg>
      <p className="hv-caption">Illustrative example. Growth compounds only when churn stays low.</p>
    </div>
  );
}

export function MistakeCards() {
  const items = [
    ["Yearly plan, week one", "Locked in before the tool proved itself."],
    ["Every team, own tool", "Three tools, one job, three bills."],
    ["Seats for leavers", "Paying monthly for people who left."],
    ["No tested export", "Customer data trapped in one vendor."],
    ["Weak passwords", "No two-factor, shared logins, open door."],
    ["Feature-list judging", "Bought for features, not the daily workflow."],
  ] as const;
  return (
    <div className="hv-mistakes">
      {items.map(([title, text]) => (
        <article className="hv-mistake-card" key={title}><X size={16} /><h3>{title}</h3><p>{text}</p></article>
      ))}
    </div>
  );
}

export function BuildRoadmap() {
  const steps = [
    ["Problem", "One painful job, one clear customer"],
    ["MVP", "Smallest version worth paying for"],
    ["Stack", "Web app, database, accounts, roles"],
    ["Multi-tenancy", "Many companies, data kept separate"],
    ["Billing", "Plans, trials, retries, taxes"],
    ["Launch", "Beta, one channel, fast support"],
    ["Retain", "Activation, churn, cancellation feedback"],
  ] as const;
  return (
    <div className="hv-panel hv-roadmap" role="img" aria-label="Timeline roadmap for building a SaaS product from idea to launch">
      <div className="hv-roadmap-line" />
      {steps.map(([title, text], i) => (
        <div className="hv-roadmap-step" key={title}>
          <span className="hv-roadmap-dot">{i + 1}</span>
          <strong>{title}</strong>
          <span>{text}</span>
        </div>
      ))}
    </div>
  );
}

export function ImportanceBand() {
  const items = [
    [Building2, "Small teams, big tools", "A five-person company rents the same class of software as a Fortune 500 firm."],
    [Globe, "Work from anywhere", "One live version of the truth across cities, phones and laptops."],
    [ShieldCheck, "Security handled", "Specialists patch, back up and watch uptime for you."],
    [TrendingUp, "Always improving", "The product gets better every year without a new purchase."],
  ] as const;
  return (
    <div className="hv-band">
      {items.map(([Icon, title, text]) => (
        <article className="hv-band-card" key={title}><Icon size={28} /><h3>{title}</h3><p>{text}</p></article>
      ))}
    </div>
  );
}

export function IncomeChart() {
  const bars = [["Month 1", 10], ["Month 3", 25], ["Month 6", 60], ["Month 9", 120], ["Month 12", 220]] as const;
  const max = 220;
  return (
    <div className="hv-panel hv-income" role="img" aria-label="Example bar chart of SaaS customer growth over twelve months">
      <div className="hv-dash-head"><strong>How subscription income builds</strong><span className="hv-tag hv-tag-warm">Example only</span></div>
      <div className="hv-income-bars">
        {bars.map(([label, value]) => (
          <div className="hv-income-col" key={label}>
            <span className="hv-income-val">{value}</span>
            <div className="hv-income-bar" style={{ height: `${Math.max(8, (value / max) * 150)}px` }} />
            <span className="hv-income-label">{label}</span>
          </div>
        ))}
      </div>
      <p className="hv-caption">Paying customers in an illustrative example. Real products grow slower or faster, and churn decides whether growth sticks.</p>
    </div>
  );
}

export function RenewalPanel() {
  return (
    <div className="hv-panel hv-renewal" role="img" aria-label="Illustration of a quarterly subscription review list">
      <strong>Quarterly subscription review</strong>
      {[
        ["Email and files", "Keep", "mint"],
        ["Chat tool A", "Keep", "mint"],
        ["Chat tool B", "Cancel overlap", "pink"],
        ["Trial that converted", "Check usage", "warm"],
        ["Seats for leavers", "Remove", "pink"],
      ].map(([name, action, tone]) => (
        <div className="hv-renewal-row" key={name}><span>{name}</span><span className={`hv-tag hv-tag-${tone}`}>{action}</span></div>
      ))}
      <p className="hv-caption">One owner, one list, every renewal date known.</p>
    </div>
  );
}

export function ContractPanel() {
  const items = [
    [Mail, "Monthly deliverables itemized"],
    [KeyRound, "You own Google accounts and domain"],
    [CreditCard, "Price checked against US ranges"],
    [Lock, "Short contract, clear exit"],
    [Smartphone, "Reporting tied to calls and sales"],
    [Database, "AI search visibility in the plan"],
  ] as const;
  return (
    <div className="hv-panel hv-contract" role="img" aria-label="Checklist illustration for hiring SEO services safely">
      <strong>Before you sign</strong>
      {items.map(([Icon, text]) => (
        <div className="hv-contract-row" key={text}><Icon size={17} /><span>{text}</span><Check size={15} /></div>
      ))}
    </div>
  );
}

/* Rich visual layer: real section images + extra infographics (qualitative/example labeled). */
export function ImageBand({ src, alt, title, text, chips, flip }: { src: string; alt: string; title: string; text: string; chips: string[]; flip?: boolean }) {
  return (
    <figure className={flip ? "hv-imageband hv-imageband-flip" : "hv-imageband"}>
      <img src={src} alt={alt} loading="lazy" width={1400} height={788} />
      <figcaption>
        <strong>{title}</strong>
        <span>{text}</span>
        <div className="hv-imageband-chips">{chips.map((c) => <em key={c}>{c}</em>)}</div>
      </figcaption>
    </figure>
  );
}

export function TypesDonut() {
  const segs = [
    ["Office and docs", 26, "var(--violet)"], ["Chat and meetings", 18, "var(--blue)"],
    ["Sales and marketing", 18, "var(--pink)"], ["Support and files", 14, "var(--mint)"],
    ["Money and store", 14, "var(--warm)"], ["Vertical tools", 10, "#c4a8ff"],
  ] as const;
  let acc = 0;
  const stops = segs.map(([, v, c]) => { const s = `${c} ${acc}% ${acc + v}%`; acc += v; return s; }).join(", ");
  return (
    <div className="hv-panel hv-donutwrap" role="img" aria-label="Qualitative donut infographic of SaaS types by job">
      <div className="hv-donut" style={{ background: `conic-gradient(${stops})` }}>
        <div className="hv-donut-hole"><strong>SaaS</strong><span>by job</span></div>
      </div>
      <div>
        <strong>One model, every office job</strong>
        <p className="hv-caption">Qualitative guide to the jobs SaaS covers, not market share data.</p>
        <ul className="hv-donut-legend">
          {segs.map(([name, , c]) => <li key={name}><i style={{ background: c }} />{name}</li>)}
        </ul>
      </div>
    </div>
  );
}

export function PricingInfographic() {
  const items = [
    [CreditCard, "Flat", "One fee, simple budgeting", "violet"],
    [Users, "Per seat", "Pay per user account", "blue"],
    [Database, "Tiered", "Plans step up with features", "pink"],
    [Zap, "Usage", "Pay for what you consume", "warm"],
    [SparkleIcon, "Freemium", "Free start, paid upgrades", "mint"],
  ] as const;
  return (
    <div className="hv-info-cards" role="img" aria-label="Infographic of five SaaS pricing models">
      {items.map(([Icon, name, text, tone]) => (
        <article className={`hv-info-card hv-info-${tone}`} key={name}>
          <span className="hv-info-icon"><Icon size={24} /></span>
          <h3>{name}</h3><p>{text}</p>
        </article>
      ))}
    </div>
  );
}
function SparkleIcon({ size = 24 }: { size?: number }) { return <Zap size={size} />; }

export function LifecycleInfographic() {
  const steps = [[Zap, "Trial", "Real work, real users"], [Users, "Onboard", "Accounts, roles, data in"], [Laptop, "Use daily", "Core workflow adopted"], [ShieldCheck, "Review", "Usage, seats, export test"], [RefreshCw, "Renew or leave", "Decide with evidence"]] as const;
  return (
    <div className="hv-panel hv-lifecycle" role="img" aria-label="SaaS lifecycle infographic from trial to renewal">
      <div className="hv-bars-head"><strong>The SaaS lifecycle</strong><span>Every subscription, every year</span></div>
      <div className="hv-lifecycle-track">
        {steps.map(([Icon, t, x], i) => (
          <div className="hv-lifecycle-step" key={t}>
            <span>{i + 1}</span><span className="hv-lifecycle-icon"><Icon size={26} /></span><strong>{t}</strong><small>{x}</small>
            {i < steps.length - 1 && <ArrowRight size={16} />}
          </div>
        ))}
      </div>
      <p className="hv-caption">Healthy SaaS earns the renewal at the review step, not at the sales call.</p>
    </div>
  );
}

export function MetricsInfographic() {
  const items = [
    [RefreshCw, "MRR", "Predictable income each month", "mint"],
    [TrendingUp, "ARR", "The yearly view of that stream", "violet"],
    [Users, "Churn", "Customers or revenue lost", "pink"],
    [Database, "Deferred revenue", "Cash collected, not yet earned", "blue"],
    [Zap, "Marginal revenue", "What one more sale adds", "warm"],
  ] as const;
  return (
    <div className="hv-info-cards hv-info-cards-5" role="img" aria-label="Infographic of five SaaS metrics every owner should know">
      {items.map(([Icon, name, text, tone]) => (
        <article className={`hv-info-card hv-info-${tone}`} key={name}>
          <span className="hv-info-icon"><Icon size={24} /></span>
          <h3>{name}</h3><p>{text}</p>
        </article>
      ))}
    </div>
  );
}

export function IncomeInfographic() {
  const steps = [[Users, "Customers", "Solve one painful job"], [CreditCard, "Subscription", "Monthly or yearly fee"], [TrendingUp, "MRR", "Predictable income"], [ShieldCheck, "Retention", "Keep churn low"], [Globe, "Expansion", "Seats, tiers, usage"]] as const;
  return (
    <div className="hv-panel hv-incomeflow" role="img" aria-label="Infographic showing how SaaS income builds from customers to expansion">
      <div className="hv-bars-head"><strong>Where SaaS income really comes from</strong><span>Example model, no promised numbers</span></div>
      <div className="hv-lifecycle-track">
        {steps.map(([Icon, t, x], i) => (
          <div className="hv-lifecycle-step" key={t}>
            <span>{i + 1}</span><span className="hv-lifecycle-icon"><Icon size={26} /></span><strong>{t}</strong><small>{x}</small>
            {i < steps.length - 1 && <ArrowRight size={16} />}
          </div>
        ))}
      </div>
      <p className="hv-caption">Revenue repeats only while customers stay. Retention is the engine, sales is the fuel.</p>
    </div>
  );
}

export function ChooseDecision() {
  return (
    <div className="hv-panel hv-decision" role="img" aria-label="Decision infographic for choosing SaaS">
      <div className="hv-decision-q"><strong>Does it do the core job without workarounds?</strong></div>
      <div className="hv-decision-row">
        <div className="hv-decision-no"><X size={16} /> No: keep looking, feature lists do not fix fit.</div>
        <div className="hv-decision-yes"><Check size={16} /> Yes: test export, total cost and support in the trial.</div>
      </div>
      <div className="hv-decision-row">
        <div className="hv-decision-no"><X size={16} /> Export weak or terms locked: walk away before data moves in.</div>
        <div className="hv-decision-yes"><Check size={16} /> Export works and cost is clear: start monthly, earn the yearly plan.</div>
      </div>
    </div>
  );
}

export function CardVisual({ seed, label }: { seed: number; label: string }) {
  const tones = ["violet", "blue", "pink", "warm", "mint", "lavender"];
  const tone = tones[seed % tones.length];
  const bars = [38, 62, 48, 78, 58, 88].map((v, i) => 24 + ((v + seed * 13 + i * 7) % 58));
  return (
    <span className={`hv-cardvisual hv-cardvisual-${tone}`} aria-hidden="true">
      <span className="hv-cardvisual-dots"><i /><i /><i /></span>
      <svg viewBox="0 0 220 74" preserveAspectRatio="none">
        {bars.map((h, i) => <rect key={i} x={14 + i * 34} y={70 - h} width="20" height={h} rx="5" />)}
        <polyline points="14,52 48,38 82,44 116,26 150,32 184,14 212,20" fill="none" strokeWidth="3" strokeLinecap="round" />
      </svg>
      <em>{label}</em>
    </span>
  );
}
