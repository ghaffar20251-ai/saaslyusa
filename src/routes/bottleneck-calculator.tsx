import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowRight, BadgeCheck, Calculator, ClipboardList, Cpu, Gauge, MemoryStick, Monitor, Scale, ShieldCheck, TriangleAlert, Zap } from "lucide-react";
import { SampleHero } from "@/components/saasly/hero";
import { ImageBand } from "@/components/saasly/home-visuals";
import { BarChart, ChecklistPanel, FlowSteps, GradientCards, SplitPanel, VividCarousel } from "@/components/saasly/page-visuals";
import { MascotChat, PageTools } from "@/components/saasly/value-stack";
import { DisclosureNote } from "@/components/saasly/site";
import { breadcrumbSchema, faqSchema, jsonLdScript, pageHead } from "@/lib/catalog";

// Primary keyword: bottleneck calculator. Transparent ceiling model:
// the visitor enters benchmark frame rate ceilings, the formula is
// shown, and no hidden part scores are invented.
const faqs = [
  { question: "What is a bottleneck calculator?", answer: "A bottleneck calculator estimates whether your CPU or your GPU limits frame rate in games. It compares what each part can deliver at your resolution and settings, then reports the gap as a percentage. Treat that percentage as a balance estimate, not a measured frame rate loss." },
  { question: "How do I calculate a CPU bottleneck?", answer: "Take the frame rate your CPU can sustain and the frame rate your GPU can sustain at the same resolution. If the CPU figure is lower, unused GPU capability equals GPU ceiling minus CPU ceiling, divided by GPU ceiling, times 100. A 110 FPS CPU ceiling against a 180 FPS GPU ceiling is a 38.9 percent CPU limit." },
  { question: "What is a good bottleneck percentage?", answer: "Sources disagree on the bands. IObit calls below 10 percent good and 10 to 20 percent acceptable. Other published models call under 10 percent balanced and 10 to 25 percent mild. Below about 10 percent, most players notice nothing; above 20 percent, check real usage before spending." },
  { question: "Is a 20 percent bottleneck bad?", answer: "Not automatically. A 20 percent GPU limit at high resolution is normal gaming, because the graphics card should be the busy part. A 20 percent CPU limit at 1080p with high refresh targets matters more, because frame rate stops rising when you lower settings." },
  { question: "Are bottleneck calculators accurate?", answer: "Only as a rough balance check. Calculators compare stored average scores, while real limits move with the game engine, settings, frame caps, thermals, background apps and memory speed. Different sites regularly give different percentages for the same pair, so never buy a part from one decimal place." },
  { question: "Why do bottleneck calculators disagree?", answer: "Each site hides different part scores, resolution weights and band thresholds. One model may call 15 percent normal while another calls it a warning. The direction, CPU limit or GPU limit, is usually more trustworthy than the exact number." },
  { question: "How can I tell if my CPU is bottlenecking my GPU?", answer: "Play a demanding scene with an overlay such as MSI Afterburner and watch GPU usage with no frame cap. GPU usage well below 95 percent while one CPU core sits near 100 percent points to a CPU limit. Confirm by lowering resolution: if frame rate barely moves, the CPU is the ceiling." },
  { question: "What GPU usage is normal while gaming?", answer: "GPU usage of 95 to 99 percent in a demanding, uncapped game is normal and healthy: the graphics card is the limit and the CPU is keeping up. Low GPU usage is only a warning when frame rate is lower than you want and no cap or sync limit explains it." },
  { question: "Does resolution change the bottleneck?", answer: "Yes, more than almost anything else. At 1080p the CPU prepares frames quickly and often limits high frame rates. At 1440p and 4K each frame costs the GPU far more, so most systems become GPU limited and the CPU matters less." },
  { question: "Can RAM cause a bottleneck?", answer: "Yes. Too little system memory causes stutter, paging and long loads, and slow or single channel memory can hold back CPU frame preparation. A RAM bottleneck calculator result only means something alongside capacity, speed and channel checks in your real games." },
  { question: "Does a laptop bottleneck calculator work the same way?", answer: "Not reliably. Laptop parts share names with desktop parts but run at lower power limits with tighter cooling, so desktop scores mislead. For a gaming laptop, measure GPU usage and temperatures in your own games instead of trusting a desktop database." },
  { question: "Is this bottleneck calculator free?", answer: "Yes. The ceiling calculator on this page is free, needs no signup and runs in your browser. You enter benchmark frame rate ceilings from reviews or your own testing, and the maths is shown in full." },
  { question: "Should I upgrade my CPU or GPU first?", answer: "Upgrade the part that limits the games you actually play. GPU pinned near 100 percent and you want higher settings or resolution: GPU first. GPU usage low, one CPU core pinned, settings changes do not help: CPU first, after checking memory, cooling and background apps." },
  { question: "Can settings fix a bottleneck without buying parts?", answer: "Often, partly. For a GPU limit, lower resolution, shadows, ray tracing or use upscaling. For a CPU limit, reduce crowd density, view distance, physics and background apps, and cap frame rate near what the CPU can sustain for steadier frame times." },
  { question: "What is the difference between CPU bound and GPU bound?", answer: "CPU bound means the processor cannot prepare frames fast enough, so the GPU waits and its usage drops. GPU bound means the graphics card renders as fast as it can, usage sits near maximum, and raising settings costs frame rate while CPU strain barely changes." },
];

export const Route = createFileRoute("/bottleneck-calculator")({
  head: () => ({
    ...pageHead(
      "Bottleneck Calculator: CPU and GPU Check 2027",
      "Use this bottleneck calculator with real benchmark ceilings to see CPU or GPU limits, good percentage bands and the usage test that confirms it.",
      "/bottleneck-calculator",
    ),
    scripts: [
      jsonLdScript(breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Calculators and Templates", path: "/" },
        { name: "Bottleneck Calculator", path: "/bottleneck-calculator" },
      ])),
      jsonLdScript(faqSchema(faqs)),
      jsonLdScript({
        "@context": "https://schema.org", "@type": "WebApplication",
        name: "Bottleneck Calculator",
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Any",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        description: "Free CPU and GPU bottleneck calculator using benchmark frame rate ceilings, with the formula shown and no signup.",
      }),
    ],
  }),
  component: BottleneckCalculator,
});

function InlineQuestions({ items }: { items: { question: string; answer: string }[] }) {
  return (
    <div className="hub-inline-questions">
      {items.map((item) => (
        <details className="glass hub-inline-question" key={item.question}>
          <summary>{item.question}</summary><p>{item.answer}</p>
        </details>
      ))}
    </div>
  );
}

function CeilingCalculator() {
  const [cpu, setCpu] = useState(110);
  const [gpu, setGpu] = useState(180);
  const [target, setTarget] = useState(144);
  const result = useMemo(() => {
    const delivered = Math.min(cpu, gpu);
    const faster = Math.max(cpu, gpu);
    const unused = faster > 0 ? ((faster - delivered) / faster) * 100 : 0;
    const limiter = cpu === gpu ? "Balanced" : cpu < gpu ? "CPU limit" : "GPU limit";
    const band = unused < 10 ? "Balanced range" : unused < 20 ? "Minor mismatch" : unused < 35 ? "Noticeable mismatch" : "Severe mismatch";
    return { delivered, unused, limiter, band, meetsTarget: delivered >= target };
  }, [cpu, gpu, target]);
  return (
    <div className="glass copy-widget">
      <h3 className="copy-widget-title">CPU and GPU Ceiling Calculator</h3>
      <p>Enter frame rate ceilings from benchmarks at your resolution: the CPU figure from CPU tests with a very fast graphics card, the GPU figure from GPU tests with a very fast processor. No hidden scores, the formula is below.</p>
      <label>CPU ceiling in frames per second
        <input type="number" min={1} max={2000} step="1" value={cpu}
          onChange={(e) => setCpu(Math.min(2000, Math.max(1, Number(e.target.value) || 1)))} />
      </label>
      <label>GPU ceiling in frames per second
        <input type="number" min={1} max={2000} step="1" value={gpu}
          onChange={(e) => setGpu(Math.min(2000, Math.max(1, Number(e.target.value) || 1)))} />
      </label>
      <label>Your target frame rate
        <input type="number" min={1} max={1000} step="1" value={target}
          onChange={(e) => setTarget(Math.min(1000, Math.max(1, Number(e.target.value) || 1)))} />
      </label>
      <div className="hub-table-wrap">
        <table className="hub-table">
          <caption className="hub-table-caption">Your bottleneck result at these ceilings</caption>
          <thead><tr><th>Delivered FPS</th><th>Limiter</th><th>Unused capability</th><th>Band</th><th>Target</th></tr></thead>
          <tbody>
            <tr><td>{result.delivered}</td><td>{result.limiter}</td><td>{result.unused.toFixed(1)}%</td><td>{result.band}</td><td>{result.meetsTarget ? "Met" : "Not met"}</td></tr>
          </tbody>
        </table>
      </div>
      <p className="tool-note">Worked check: CPU ceiling 110 and GPU ceiling 180 delivers 110 FPS. Unused capability is (180 minus 110) divided by 180, which is 38.9 percent, a CPU limit. Swap the numbers and the same 38.9 percent becomes a GPU limit. Equal ceilings give 0 percent.</p>
    </div>
  );
}

function BottleneckCalculator() {
  return (
    <main className="page-vivid">
      <SampleHero
        breadcrumb={<nav className="hub-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><ArrowRight size={12} aria-hidden="true" /><span aria-current="page">Bottleneck Calculator</span></nav>}
        eyebrow="Calculator Guide · 2027"
        title="Bottleneck Calculator"
        subcopy="A bottleneck calculator with the formula in the open: enter real benchmark ceilings for your CPU and GPU, read the percentage bands honestly, then confirm with live usage before you buy anything."
        primary={{ label: "Calculate My Bottleneck", href: "#calculator" }}
        secondary={{ label: "Good Percentage Bands", href: "#bands" }}
        trust={["Free, no signup", "Formula shown in full", "No hidden part scores"]}
        caption="Every system is limited by something. The useful question is which part, at your resolution, in your games."
        chip={{ label: "Method", detail: "Benchmark ceilings, December 2026" }}
      />
      <PageTools title="Bottleneck Calculator" summary="Use this bottleneck calculator with real benchmark ceilings to see CPU or GPU limits, good percentage bands and the usage test that confirms it." pdfHref="/pdf/bottleneck-calculator-guide.pdf" pdfLabel="Free PDF: Bottleneck Guide" />

      <section className="container section" aria-label="The short answer">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE SHORT ANSWER</span>
          <h2>What Is a <span>Bottleneck Calculator?</span></h2>
          <p className="hub-direct-answer">
            A bottleneck calculator estimates whether your CPU or GPU
            limits frame rate at a chosen resolution. This one uses
            benchmark frame rate ceilings you enter, so the maths is
            visible: delivered frame rate is the lower ceiling, and
            the percentage is the faster part capability left unused.
            Below about 10 percent is balanced; above 20 percent,
            confirm with live usage before upgrading.
          </p>
        </div></div>
        <ImageBand
          src="/pages/bottleneck-calculator.webp"
          alt="Glowing CPU chip and graphics card joined by a narrowed stream of light inside a twilight gaming PC"
          title="One part always sets the ceiling"
          text="The CPU prepares frames, the GPU renders them. Whichever ceiling is lower is your frame rate, and the gap is the bottleneck percentage."
          chips={["CPU ceiling vs GPU ceiling", "Resolution changes the answer", "Confirm with GPU usage"]}
        />
        <nav className="hub-toc" aria-label="On this page">
          <a href="#calculator">Calculator</a><a href="#formula">Formula</a>
          <a href="#bands">Good Percentage</a><a href="#cpu-gpu">CPU vs GPU</a>
          <a href="#resolution">Resolution</a><a href="#tools">Tools Compared</a>
          <a href="#accuracy">Accuracy</a><a href="#test">Real Usage Test</a>
          <a href="#related">Related Guides</a><a href="#faq">FAQ</a>
        </nav>
        <div className="hub-problem-strip glass">
          <div><Cpu size={22} /><strong>CPU limit at 1080p</strong><span>GPU usage drops, settings changes stop helping.</span></div>
          <div><Monitor size={22} /><strong>GPU limit at 4K</strong><span>Normal gaming. The card should be the busy part.</span></div>
          <div><TriangleAlert size={22} /><strong>Decimal point theatre</strong><span>One percentage cannot know your game or thermals.</span></div>
          <div><Gauge size={22} /><strong>Measure before buying</strong><span>GPU usage in your games beats any database.</span></div>
        </div>
      </section>

      <section className="container section hv-light hv-light-cream" id="calculator">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">FREE WORKING CALCULATOR</span>
          <h2>CPU and GPU <span>Bottleneck Calculator</span></h2>
          <p>
            Find ceilings in published benchmarks: CPU reviews test
            with a flagship graphics card at 1080p to expose the CPU
            ceiling, GPU reviews test with a flagship processor at
            your resolution to expose the GPU ceiling. Enter both for
            the same class of game and read the result as a balance
            estimate with a range, not a promise.
          </p>
        </div></div>
        <CeilingCalculator />
        <InlineQuestions items={[
          { question: "Is this bottleneck calculator free?", answer: "Yes, free with no signup. It runs in your browser on ceilings you enter, with the formula shown." },
          { question: "How do I calculate a CPU bottleneck?", answer: "GPU ceiling minus CPU ceiling, divided by GPU ceiling, times 100, when the CPU figure is lower. 110 against 180 is 38.9 percent." },
          { question: "What is a good bottleneck percentage?", answer: "Below about 10 percent is balanced in most published bands. Sources disagree above that, so check the band table below." },
        ]} />
      </section>

      <section className="container section" id="formula">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE MATHS, IN THE OPEN</span>
          <h2>Bottleneck Calculator <span>Formula</span></h2>
          <p>
            Every frame is made twice: the CPU works out logic,
            physics and draw calls, then the GPU renders pixels. Each
            part has a frame rate ceiling for a given game and
            resolution, and you receive the lower one.
          </p>
        </div></div>
        <GradientCards cols={4} items={[
          [Cpu, "CPU ceiling", "Frames per second the processor can prepare with an unlimited graphics card. Falls in simulation, strategy and busy open world games."],
          [Monitor, "GPU ceiling", "Frames per second the graphics card can render with an unlimited processor. Falls fast as resolution, ray tracing and effects rise."],
          [Calculator, "Unused capability", "Faster ceiling minus slower ceiling, divided by the faster ceiling, times 100. That gap is the bottleneck percentage."],
          [Scale, "Direction matters", "A GPU limit at 1440p or 4K is healthy. A CPU limit at 1080p high refresh is the one that wastes a new graphics card."],
        ]} />
        <div className="hub-two-cards copy-gap">
          <article className="glass hub-check-card">
            <h3>Worked Example: CPU Limit</h3>
            <p>Example ceilings only. CPU 110 FPS, GPU 180 FPS: delivered 110 FPS, unused GPU capability 38.9 percent. Lowering graphics settings barely helps, because the processor ceiling does not move. A faster CPU, faster memory or lower crowd and view distance settings are the levers.</p>
          </article>
          <article className="glass hub-check-card">
            <h3>Worked Example: GPU Limit</h3>
            <p>Example ceilings only. CPU 180 FPS, GPU 110 FPS: delivered 110 FPS, unused CPU capability 38.9 percent. This is normal at high resolution. Lower resolution, effects or ray tracing, or use upscaling, and frame rate rises until the CPU ceiling approaches.</p>
          </article>
        </div>
      </section>

      <section className="container section hv-light hv-light-sky" id="bands">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">BANDS DISAGREE, SHOWN PLAINLY</span>
          <h2>What Is a Good <span>Bottleneck Percentage?</span></h2>
          <p>
            There is no industry standard band table. Published models
            agree under 10 percent and drift apart after that, which
            is exactly why one site warning can be another site
            balanced result for the same parts.
          </p>
        </div></div>
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">Published bottleneck bands compared, read December 2026</caption>
            <thead><tr><th>Source</th><th>Balanced</th><th>Minor</th><th>Noticeable</th><th>Severe</th></tr></thead>
            <tbody>
              <tr><td>IObit calculator page</td><td>Below 10%</td><td>10 to 20% acceptable</td><td>Not stated</td><td>Not stated</td></tr>
              <tr><td>BottleneckCalculator.si model</td><td>0 to 10%</td><td>10 to 20%</td><td>20 to 35%</td><td>35% and above</td></tr>
              <tr><td>PCPartGuide methodology, Sep 2026</td><td>Under 10%</td><td>10 to 25% mild</td><td>25 to 45% significant</td><td>Over 45%</td></tr>
              <tr><td>This page calculator</td><td>Under 10%</td><td>10 to 20%</td><td>20 to 35%</td><td>35% and above</td></tr>
            </tbody>
          </table>
        </div>
        <BarChart
          title="Where the published bands start warning"
          note="Upper edge of the minor band, percent"
          rows={[
            { label: "IObit acceptable up to", value: 20, display: "20%" },
            { label: "BottleneckCalculator.si minor up to", value: 20, display: "20%" },
            { label: "PCPartGuide mild up to", value: 25, display: "25%" },
          ]}
          caption="Same parts, different verdicts. Use bands for direction, then measure GPU usage in your own games before spending."
        />
        <InlineQuestions items={[
          { question: "Is a 20 percent bottleneck bad?", answer: "A 20 percent GPU limit at high resolution is normal. A 20 percent CPU limit at 1080p high refresh deserves a usage check." },
          { question: "Why do bottleneck calculators disagree?", answer: "Different hidden scores, resolution weights and band thresholds. Direction is more trustworthy than the exact number." },
        ]} />
      </section>

      <section className="container section" id="cpu-gpu">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">WHICH SIDE IS WAITING</span>
          <h2>CPU Bottleneck vs <span>GPU Bottleneck</span></h2>
          <p>
            A CPU bottleneck calculator result and a GPU bottleneck
            calculator result can show the same percentage with
            opposite meanings. One wastes a graphics card, the other
            is simply gaming working as designed.
          </p>
        </div></div>
        <SplitPanel
          goodTitle="GPU bottleneck signs, usually healthy"
          good={["GPU usage sits at 95 to 99 percent in demanding scenes", "Lowering resolution or effects raises frame rate clearly", "Raising settings costs frame rate, CPU strain barely moves", "Common at 1440p, 4K, ray tracing and ultra settings", "Fix only if frame rate is below your target"]}
          badTitle="CPU bottleneck signs, worth fixing"
          bad={["GPU usage drops well below 95 percent with low frame rate", "One CPU core pinned near 100 percent, total usage looks calm", "Lowering graphics settings barely changes frame rate", "Common at 1080p, esports, simulation and open world games", "Stutter and weak 1 percent lows in busy scenes"]}
        />
        <GradientCards cols={3} items={[
          [MemoryStick, "RAM bottleneck calculator limits", "Capacity shortage stutters and pages; slow or single channel memory drags the CPU ceiling. Check usage, speed and channels in game, not just a percentage."],
          [Zap, "Storage and loading", "Slow drives stretch loading and asset streaming, which feels like a bottleneck but rarely caps average frame rate once a scene is loaded."],
          [ShieldCheck, "Thermals and power limits", "A hot CPU or GPU throttles itself. Laptop power limits do the same. No desktop database knows your cooling, so measure temperatures with usage."],
        ]} />
      </section>

      <section className="container section hv-light hv-light-cream" id="resolution">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">RESOLUTION MOVES THE CEILING</span>
          <h2>Bottleneck Calculator by <span>Resolution</span></h2>
          <p>
            Resolution is the strongest single lever. The CPU ceiling
            barely moves with resolution, while the GPU ceiling falls
            as pixels multiply: 1440p has about 1.78 times the pixels
            of 1080p, and 4K has exactly 4 times. That pixel maths is
            why the same pair flips limiter between monitors.
          </p>
        </div></div>
        <BarChart
          title="Pixels per frame by resolution"
          note="Megapixels, exact pixel counts"
          rows={[
            { label: "1080p, 1920 by 1080", value: 2.07, display: "2.07 MP" },
            { label: "1440p, 2560 by 1440", value: 3.69, display: "3.69 MP" },
            { label: "4K, 3840 by 2160", value: 8.29, display: "8.29 MP" },
          ]}
          caption="Exact pixel counts: 2,073,600 at 1080p, 3,686,400 at 1440p and 8,294,400 at 4K. More pixels per frame means more GPU work per frame."
        />
        <div className="hub-two-cards copy-gap">
          <article className="glass hub-check-card">
            <h3>1080p and High Refresh</h3>
            <p>Frame targets of 144 to 240 FPS push the CPU ceiling into view. Esports and simulation titles expose weak single core performance, slow memory and background apps first.</p>
          </article>
          <article className="glass hub-check-card">
            <h3>1440p and 4K</h3>
            <p>The GPU ceiling falls below most modern CPU ceilings, so balance percentages look dramatic while gaming feels fine. Judge by delivered frame rate against your target, not unused CPU capability.</p>
          </article>
        </div>
      </section>

      <section className="container section" id="tools">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">PART PICKER TOOLS COMPARED</span>
          <h2>Best <span>Bottleneck Calculator</span> Tools Compared</h2>
          <p>
            Part picker calculators are fast for a first sanity check
            before buying. Their weakness is hidden scores. Use one
            for direction, a second for disagreement, and live usage
            for the verdict. SaaSly USA takes no affiliate fee here.
          </p>
        </div></div>
        <VividCarousel
          title="Bottleneck tools on this page"
          caption="Vendor pages read December 2026. Accuracy claims are vendor claims, labelled as such."
          items={[
            { name: "PC-Builds", tag: "CPU and GPU at 1080p, 1440p, 4K", text: "Estimates which component limits gaming performance. States the percentage is balance guidance, not guaranteed FPS loss, and says data covers 100 popular games." },
            { name: "IObit", tag: "Adds RAM, storage and use case", text: "Free browser check with resolution, memory, storage and workload inputs. Vendor claims 90 to 95 percent accuracy; treat that as marketing, not measurement." },
            { name: "TweakFa", tag: "Game presets and toggles", text: "Aimed at CPU heavy versus GPU heavy titles with upscaling and ray tracing options, closer to how real settings move the ceiling." },
            { name: "Will It Bottleneck", tag: "Pair checker with upgrade advice", text: "Pick processor and graphics card for a personalised upgrade recommendation. Cross-check any buy advice against benchmarks." },
            { name: "ZAP-Hosting", tag: "Simple percent checker", text: "Free, no signup: processor, graphics card and resolution in, bottleneck percent out. Simple inputs mean simple assumptions." },
            { name: "This page", tag: "Transparent ceiling maths", text: "You bring benchmark ceilings, the formula is shown, bands disagreement is printed, and the usage test below settles arguments." },
          ]}
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">What each approach can and cannot tell you</caption>
            <thead><tr><th>Approach</th><th>Inputs</th><th>Strength</th><th>Watch out</th><th>Source and date</th></tr></thead>
            <tbody>
              <tr><td>PC-Builds</td><td>CPU, GPU, resolution</td><td>Clear accuracy disclaimer</td><td>Scores and game weights hidden</td><td>Vendor page read Dec 2026</td></tr>
              <tr><td>IObit</td><td>CPU, GPU, RAM, storage, use</td><td>Wider system inputs</td><td>90 to 95% accuracy is a vendor claim</td><td>Vendor page read 30 Dec 2026</td></tr>
              <tr><td>Methodology models</td><td>Part indexes, game, resolution</td><td>Formula and bands published</td><td>Laptops and VRAM overflow often excluded</td><td>PCPartGuide, Sep 2026</td></tr>
              <tr><td>Ceiling calculator here</td><td>Your benchmark FPS ceilings</td><td>Every number traceable</td><td>Needs benchmark figures from reviews</td><td>Formula on this page</td></tr>
              <tr><td>Live usage overlay</td><td>Your PC, your game, your settings</td><td>Actual measurement</td><td>Only after you own the parts</td><td>MSI Afterburner method</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="container section hv-light hv-light-sky" id="accuracy">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">HONEST LIMITS</span>
          <h2>Are Bottleneck Calculators <span>Accurate?</span></h2>
          <p>
            As balance sanity checks, yes. As precise frame rate
            predictions, no. A calculator divides stored average
            scores; your game engine, frame cap, thermals, background
            apps, driver version and memory speed move the real limit
            further than the decimal point it prints.
          </p>
        </div></div>
        <SplitPanel
          goodTitle="A calculator can tell you"
          good={["Whether a pairing is roughly balanced before you buy", "Which direction the limit likely sits at your resolution", "Whether an upgrade target makes sense at all", "How resolution choice changes who limits frame rate", "When to stop worrying below about 10 percent"]}
          badTitle="A calculator cannot tell you"
          bad={["Exact frame rate in one named game and scene", "1 percent lows, stutter or frame time quality", "Your cooling, power limit or laptop behaviour", "Background apps, drivers or memory timing effects", "Whether the upgrade is worth your money"]}
        />
        <InlineQuestions items={[
          { question: "Are bottleneck calculators accurate?", answer: "Rough balance yes, precise prediction no. Averages in, estimate out. Confirm with GPU usage in your games." },
          { question: "Does a laptop bottleneck calculator work the same way?", answer: "No. Laptop power and cooling limits break desktop scores. Measure usage and temperatures on the laptop itself." },
        ]} />
      </section>

      <section className="container section" id="test">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE MEASUREMENT THAT SETTLES IT</span>
          <h2>How to Check a Bottleneck <span>With GPU Usage</span></h2>
          <p>
            MSI Afterburner with RivaTuner Statistics Server draws a
            free in-game overlay; NVIDIA App and AMD Adrenalin have
            built-in overlays too. Download Afterburner only from MSI
            or Guru3D, since fake installers circulate.
          </p>
        </div></div>
        <FlowSteps
          title="Five minute bottleneck test"
          note="No frame caps, busy scene"
          steps={[
            [Gauge, "Show the overlay", "GPU usage, per core CPU usage, frame rate, frame time"],
            [Zap, "Remove every cap", "V-Sync, in-game limiter and overlay limit all off"],
            [Monitor, "Play a busy scene", "Three to five minutes where frame rate struggles"],
            [Cpu, "Read the pair", "GPU 95 to 99 percent is GPU bound; low GPU plus pinned core is CPU bound"],
            [BadgeCheck, "Confirm by resolution", "Drop resolution: frame rate jumps means GPU, barely moves means CPU"],
          ]}
          caption="Read the busiest CPU core, not total CPU usage. One pinned core can limit a game while total usage reads 40 percent."
        />
        <ChecklistPanel title="Before you upgrade either part" items={[
          "GPU usage measured uncapped in a demanding scene, not a menu",
          "Busiest CPU core checked, not only total CPU percentage",
          "Frame caps, V-Sync and sync limits ruled out as the ceiling",
          "Temperatures checked for CPU and GPU throttling",
          "Memory capacity, speed and dual channel confirmed",
          "Background apps, recording and streaming load accounted for",
          "Resolution test done: drop one step, watch frame rate response",
          "Delivered frame rate compared with your actual target first",
          "Same limiter seen across several games you play",
        ]} />
        <InlineQuestions items={[
          { question: "How can I tell if my CPU is bottlenecking my GPU?", answer: "GPU usage well below 95 percent uncapped, one CPU core near 100 percent, and lowering resolution barely moves frame rate." },
          { question: "What GPU usage is normal while gaming?", answer: "95 to 99 percent in a demanding uncapped game is healthy. Low usage only warns when frame rate disappoints with no cap explaining it." },
        ]} />
      </section>

      <section className="container section" id="related" aria-label="Related guides">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">KEEP READING</span>
          <h2>Related <span>Calculator and Tool Guides</span></h2>
          <p>More guides built the same way: formula shown, sources named, watch outs printed.</p>
        </div></div>
        <div className="tool-related-grid">
          <Link to="/marginal-revenue-formula" className="glass hub-related-card"><Calculator size={24} /><h3>Marginal Revenue Formula</h3><p>Formula, worked schedule and calculator with every step recomputed.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
          <Link to="/seo-ppc-tools" className="glass hub-related-card"><Gauge size={24} /><h3>SEO PPC Tools</h3><p>Tools compared with a working budget split calculator.</p><span className="text-link">Compare tools <ArrowRight size={15} /></span></Link>
          <Link to="/ai-invoice-generator" className="glass hub-related-card"><ClipboardList size={24} /><h3>AI Invoice Generator</h3><p>Free tools compared with an invoice total helper.</p><span className="text-link">Compare tools <ArrowRight size={15} /></span></Link>
          <Link to="/small-tools-seo" className="glass hub-related-card"><Scale size={24} /><h3>Small Tools SEO</h3><p>Lightweight SEO tools compared by job and free limits.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
        </div>
      </section>

      <section className="container section hv-light hv-light-sky" id="faq" aria-label="Frequently asked questions">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">QUESTIONS, ANSWERED</span>
          <h2>Bottleneck Calculator <span>FAQ</span></h2>
        </div></div>
        <div className="faq-list">
          {faqs.map((f) => (
            <details className="glass faq-item" key={f.question}>
              <summary>{f.question}</summary><p>{f.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="container">
        <div className="final-cta">
          <span className="eyebrow">BALANCE FIRST, BUY SECOND</span>
          <h2>Bottleneck Calculator<br /><span>Check Before You Upgrade</span></h2>
          <p>Run the ceilings, read the bands, then measure GPU usage in your own games.</p>
          <a href="#calculator" className="button primary">Calculate My Bottleneck <ArrowRight size={18} /></a>
          <div className="cta-orbit" aria-hidden="true" />
        </div>
        <DisclosureNote />
      </section>
      <MascotChat pageTitle="Bottleneck Calculator" summary="Use this bottleneck calculator with real benchmark ceilings to see CPU or GPU limits, good percentage bands and the usage test that confirms it." faqs={faqs} />
    </main>
  );
}
