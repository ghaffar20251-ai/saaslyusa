import { createFileRoute, Link } from "@tanstack/react-router";
import { numericFieldProps, parseNumericField } from "@/lib/numeric-field";
import { NumericFieldNote } from "@/components/saasly/numeric-note";
import { useMemo, useState } from "react";
import { ArrowRight, BadgeCheck, Bot, Camera, ClipboardList, Coins, FileText, Image as ImageIcon, Network, Scale, ScanLine, ShieldCheck, TriangleAlert, Wallet, Wand2, Zap } from "lucide-react";
import { SampleHero } from "@/components/saasly/hero";
import { ImageBand } from "@/components/saasly/home-visuals";
import { BarChart, ChecklistPanel, FlowSteps, GradientCards, SplitPanel, VividCarousel } from "@/components/saasly/page-visuals";
import { MascotChat, PageTools } from "@/components/saasly/value-stack";
import { DisclosureNote } from "@/components/saasly/site";
import { breadcrumbSchema, faqSchema, jsonLdScript, pageHead } from "@/lib/catalog";

// Primary keyword: best ai photo restoration tools 2027. Independent guide.
// Prices from named sources checked December 2026, none from AI Overview.
const faqs = [
  { question: "Which AI is best at restoring photos?", answer: "It depends on the damage. Topaz Photo leads desktop repair and print enlargements, Google Gemini is praised for color and face recovery through prompts, MyHeritage suits family archives, Remini suits one tap phone face fixes, and Palette.fm specializes in colorizing black and white photos. Test your hardest photo first." },
  { question: "What is the best AI photo editor in 2027?", answer: "For restoration specifically, shortlist Topaz Photo, ON1 Photo RAW MAX with Restore AI, Photoshop for manual control, and web tools such as VanceAI or ImageColorizer for batches. A general editor is not automatically a good restorer, so judge scratch, tear and face repair separately." },
  { question: "Which AI is best for photo improvement?", answer: "For sharpening and upscaling small scans, Topaz style desktop tools lead. For blurry faces on a phone, Remini is fastest. For faded color, Gemini and dedicated colorizers do better. Improvement that invents detail can change a face, so keep the original scan untouched." },
  { question: "Is ChatGPT good for restoring photos?", answer: "ChatGPT can guide settings, write restoration prompts and help plan a workflow, and its image tools can attempt cleanup. For repeatable repair of scratches, tears and tiny faces, dedicated tools such as Topaz, VanceAI or MyHeritage give more control and predictable output sizes." },
  { question: "Is there a free AI tool for restoring old photos?", answer: "Yes, with limits. MyHeritage repairs a few photos free, VanceAI and LetsEnhance give 10 free credits on December 2026 plans, Palette.fm gives a free full resolution trial credit, ImageColorizer gives monthly free credits with ads, and Remini gives limited daily enhancements. Watermarks and caps apply." },
  { question: "Which AI is better than ChatGPT for pictures?", answer: "For restoration, dedicated models beat a general chatbot: Topaz Dust and Scratch and Recover Faces, ON1 Restore AI, Gemini image editing for color, and Remini for faces. ChatGPT remains useful for prompts, captions and organizing the family archive around the restored files." },
  { question: "Can ChatGPT AI edit photos?", answer: "Yes, ChatGPT image features can edit and restyle uploaded photos within its limits. Output size, face fidelity and repeatability vary, which matters for print restoration. Compare one damaged photo across ChatGPT, Gemini and a dedicated restorer before paying for a batch." },
  { question: "What is the best AI photo editor right now?", answer: "Right now the practical shortlist is Topaz Photo for desktop quality, ON1 Photo RAW MAX if you want to own software with Restore AI, Photoshop for manual repair, Gemini for prompt based color fixes, and Remini or MyHeritage for quick family photos." },
  { question: "Can ChatGPT improve a photograph?", answer: "It can brighten, clean and restyle a photograph, and sometimes recover a face well. It can also invent detail that was never there. For a family record, save the untouched scan, label the AI version as restored, and never overwrite the original file." },
  { question: "Can ChatGPT edit photos for free?", answer: "Free ChatGPT access includes limited image features that change by plan and region. Free dedicated routes also exist: MyHeritage free repairs, Palette.fm trial credit, ImageColorizer free credits and Remini daily limits. Check watermark and output size before relying on any free route." },
  { question: "What is the absolute best AI photo generator?", answer: "Generation and restoration are different jobs. A generator creates a new image, a restorer repairs your scan. For restoring old photos, judge tools on scratch removal, face fidelity, color honesty and print size, not on how dramatic a generated demo looks." },
  { question: "Is ChatGPT still the best AI?", answer: "For writing and planning it remains a leading assistant, but photo restoration has specialist winners. Use ChatGPT for prompts and archive notes, Gemini for prompt based color repair, and Topaz, ON1, MyHeritage or Remini depending on damage, batch size and print target." },
  { question: "What AI is absolutely free?", answer: "No serious restorer is unlimited and free. The honest free routes are capped: a few MyHeritage repairs, 10 credit trials at VanceAI or LetsEnhance, one Palette.fm trial photo, ImageColorizer monthly credits with ads, and Remini daily enhancements. Budget credits for a full album." },
  { question: "What is the best app to restore old photos free on iPhone or Android?", answer: "Remini is the fastest one tap face fix on phones, MyHeritage suits family archives, and ImageColorizer has app pricing that differs from its website. Watch weekly billing: a weekly plan left running can cost several times the annual price." },
  { question: "How much does AI photo restoration cost per photo?", answer: "Credit tools run from about $0.06 to $0.30 a photo at December 2026 prices: ImageColorizer about $0.06 at V2 rates, Palette.fm about $0.15, VanceAI about $0.23 a photo inside one 260 credit month at $15 billed annually, or $0.30 across two monthly allocations for 100 photos, with unused credits rolling over while subscribed. Desktop subscriptions suit large batches and print work." },
];

export const Route = createFileRoute("/best-ai-photo-restoration-tools")({
  head: () => ({
    ...pageHead("Best AI Photo Restoration Tools 2027 Compared", "Best AI photo restoration tools in 2027 by job: Topaz, ON1, Gemini, MyHeritage, Remini, Palette.fm, free tiers, per photo costs and a credit helper.", "/best-ai-photo-restoration-tools"),
    scripts: [
      jsonLdScript(breadcrumbSchema([{ name: "Home", path: "/" }, { name: "AI Tools and Services", path: "/ai-automation-services" }, { name: "Best AI Photo Restoration Tools 2027", path: "/best-ai-photo-restoration-tools" }])),
      jsonLdScript(faqSchema(faqs)),
      jsonLdScript({ "@context": "https://schema.org", "@type": "ItemList", name: "Best AI photo restoration tools by job", itemListElement: ["Topaz Photo for desktop repair and print enlargements", "ON1 Photo RAW MAX for owned software with Restore AI", "Google Gemini for prompt based color and face recovery", "MyHeritage for family archives and genealogy", "Remini for one tap phone face repair", "Palette.fm for colorizing black and white photos", "VanceAI and ImageColorizer for credit priced batches"].map((name, i) => ({ "@type": "ListItem", position: i + 1, name })) }),
    ],
  }),
  component: Page,
});

function InlineQuestions({ items }: { items: { question: string; answer: string }[] }) {
  return <div className="hub-inline-questions">{items.map((item) => <details className="glass hub-inline-question" key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div>;
}

function CreditHelper() {
  const [photosText, setPhotosText] = useState("100"); const photos = parseNumericField(photosText, 0, 100000, { integer: true });
  const [perPhotoText, setPerPhotoText] = useState("4"); const perPhoto = parseNumericField(perPhotoText, 0, 1000);
  const [packCreditsText, setPackCreditsText] = useState("260"); const packCredits = parseNumericField(packCreditsText, 1, 1000000, { integer: true });
  const [packPriceText, setPackPriceText] = useState("15"); const packPrice = parseNumericField(packPriceText, 0, 10000);
  const r = useMemo(() => {
    const p = Math.max(0, photos); const c = Math.max(0, perPhoto);
    const needed = p * c;
    const packs = packCredits > 0 ? Math.ceil(needed / packCredits) : 0;
    const cost = packs * Math.max(0, packPrice);
    return { needed, packs, cost, each: p > 0 ? cost / p : 0, covered: packCredits > 0 && c > 0 ? Math.floor(packCredits / c) : 0 };
  }, [photos, perPhoto, packCredits, packPrice]);
  const money = (n: number) => "$" + n.toFixed(2);
  return (
    <div className="glass copy-widget">
      <h3 className="copy-widget-title">Restoration Credit Helper</h3>
      <p>Estimate only. Enter photos to restore, credits charged per photo, and one pack or monthly plan with its credits. Defaults use VanceAI pricing checked December 30, 2026: 4 credits a restoration and a 260 credit Starter month at $15 a month billed annually, $180 upfront. Unused subscription credits roll over while you stay subscribed, so the helper shows monthly equivalent cost, not the upfront annual payment.</p>
      <label>Photos to restore<input {...numericFieldProps(photosText, setPhotosText, { integer: true })} /><NumericFieldNote text={photosText} min={0} max={100000} integer /></label>
      <label>Credits per photo<input {...numericFieldProps(perPhotoText, setPerPhotoText)} /><NumericFieldNote text={perPhotoText} min={0} max={1000} /></label>
      <label>Credits in one pack or month<input {...numericFieldProps(packCreditsText, setPackCreditsText, { integer: true })} /><NumericFieldNote text={packCreditsText} min={1} max={1000000} integer /></label>
      <label>Pack or month price in dollars<input {...numericFieldProps(packPriceText, setPackPriceText)} /><NumericFieldNote text={packPriceText} min={0} max={10000} /></label>
      <div className="hub-table-wrap"><table className="hub-table"><caption className="hub-table-caption">Credit and cost estimate from your inputs</caption>
        <thead><tr><th>Measure</th><th>Estimate</th></tr></thead>
        <tbody>
          <tr><td>Credits needed</td><td>{r.needed.toLocaleString()}</td></tr>
          <tr><td>Photos one pack covers</td><td>{r.covered.toLocaleString()}</td></tr>
          <tr><td>Packs or months needed</td><td>{r.packs}</td></tr>
          <tr><td>Total cost</td><td>{money(r.cost)}</td></tr>
          <tr><td>Cost per restored photo</td><td>{money(r.each)}</td></tr>
        </tbody></table></div>
      <p className="tool-note">Worked check: 100 photos times 4 credits is 400 credits. One 260 credit month covers 65 photos, so 2 monthly allocations at $15 cost $30, which is $0.30 per photo. That $15 rate is billed annually at $180 upfront, and unused credits roll over while you stay subscribed.</p>
    </div>
  );
}

function Page() {
  return (
    <main className="page-vivid">
      <SampleHero
        breadcrumb={<nav className="hub-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><ArrowRight size={12} aria-hidden="true" /><Link to="/ai-automation-services">AI Tools and Services</Link><ArrowRight size={12} aria-hidden="true" /><span aria-current="page">Best AI Photo Restoration Tools 2027</span></nav>}
        eyebrow="AI Tools Guide · 2027"
        title="Best AI Photo Restoration Tools 2027"
        subcopy="Desktop, web, phone and credit tools compared by damage type, with free tier reality, per photo costs, scan first workflow and prices from named sources."
        primary={{ label: "Compare Tools by Job", href: "#best" }}
        secondary={{ label: "Estimate Photo Cost", href: "#helper" }}
        trust={["Independent guide", "Sources named and dated", "No affiliate links on this page"]}
        caption="Keep the original scan untouched."
        chip={{ label: "Sources checked", detail: "Vendor and review December 2026 prices" }}
      />
      <PageTools title="Best AI Photo Restoration Tools 2027" summary="Best AI photo restoration tools compared by job with free tiers, per photo costs, scan workflow and a credit helper." pdfHref="/pdf/best-ai-photo-restoration-tools-guide.pdf" pdfLabel="Free PDF: Restoration Tools Guide" />

      <section className="container section" aria-label="The short answer">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE SHORT ANSWER</span>
          <h2>Best <span>AI Photo Restoration Tools</span> by Job</h2>
          <p className="hub-direct-answer">The best AI photo restoration tools in 2027 split by damage. Topaz Photo leads desktop repair and print enlargements, ON1 Photo RAW MAX suits buyers who want owned software, Gemini is strong for prompt based color and faces, MyHeritage fits family archives, Remini fixes phone faces fast, and Palette.fm colorizes black and white prints.</p>
        </div></div>
        <ImageBand src="/pages/best-ai-photo-restoration-tools.webp" alt="Glowing glass photo frames showing a faded family portrait becoming clear and colorized under a twilight sky" title="Scan first, restore a copy" text="Generative restoration invents detail. A restored face is the model best guess, not a record, so keep the untouched scan and label every AI version." chips={["Faces can be invented", "Credits roll over while subscribed", "Weekly billing traps"]} />
        <nav className="hub-toc" aria-label="On this page"><a href="#best">Tools by Job</a><a href="#free">Free Tools</a><a href="#cost">Cost</a><a href="#helper">Credit Helper</a><a href="#scan">Scan Workflow</a><a href="#choose">How to Choose</a><a href="#related">Related Guides</a><a href="#faq">FAQ</a></nav>
        <div className="hub-problem-strip glass">
          <div><Camera size={22} /><strong>Stranger faces</strong><span>Tiny faces can be rebuilt wrong.</span></div>
          <div><Coins size={22} /><strong>Credit math</strong><span>Credits per photo decide real cost.</span></div>
          <div><ShieldCheck size={22} /><strong>Family privacy</strong><span>Uploads leave your computer.</span></div>
          <div><Zap size={22} /><strong>Output caps</strong><span>Free exports may not print.</span></div>
        </div>
      </section>

      <section className="container section hv-light hv-light-cream" id="best">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">COMPARE BY JOB</span>
          <h2>Top <span>AI Photo Restoration Tools</span> Compared</h2>
          <p>SaaSly USA takes no affiliate fee on this page and does not claim hands on testing. Tools are grouped by the job current rankings and forum discussion assign them, with limits shown.</p>
        </div></div>
        <VividCarousel title="AI photo restoration tools by job" caption="Grouped by job from current rankings and vendor pages. Not ranked or endorsed." items={[
          { name: "Topaz Photo", tag: "Desktop repair and prints", text: "Dust and Scratch plus Recover Faces models with unlimited rendering on December 2026 plans. Best for large scans and enlargements." },
          { name: "ON1 Photo RAW MAX", tag: "Owned software", text: "Restore AI sits in the MAX edition, not the base license. Check the edition before buying a one time license." },
          { name: "Google Gemini", tag: "Prompt color repair", text: "Praised for color accuracy and face recovery. Prompt work takes trial and error and output caps vary by tier." },
          { name: "MyHeritage", tag: "Family archives", text: "Repair, enhance, colorize and animate beside a family tree. Unlimited use sits in pricier plans, Reimagine is separate." },
          { name: "Remini", tag: "Phone face fix", text: "Fastest one tap face rebuild on a phone. Weekly billing left running is the expensive mistake." },
          { name: "Palette.fm", tag: "Colorization specialist", text: "Black and white to color with filters to steer shades. Colorization only, it does not repair scratches." },
          { name: "VanceAI", tag: "Credit batch web tool", text: "Dedicated restorer at 4 credits a photo on December 2026 plans, with batch processing for albums." },
          { name: "ImageColorizer", tag: "Low cost batches", text: "Repair and colorize tools with monthly free credits. V2 colorization uses 4 credits, so credits are not photos." },
        ]} />
        <div className="hub-table-wrap"><table className="hub-table"><caption className="hub-table-caption">Which tool for which damage, and the main limit</caption>
          <thead><tr><th>Tool</th><th>Best job</th><th>Main limit</th></tr></thead>
          <tbody>
            <tr><td>Topaz Photo</td><td>Scratches, faces, print enlargements</td><td>Subscription, no free plan listed</td></tr>
            <tr><td>ON1 Photo RAW MAX</td><td>Owned desktop editor plus Restore AI</td><td>Base license excludes Restore AI</td></tr>
            <tr><td>Google Gemini</td><td>Faded color, prompt cleanup</td><td>Trial and error, output caps</td></tr>
            <tr><td>MyHeritage</td><td>Family archive repair and color</td><td>Genealogy bundle pricing confusion</td></tr>
            <tr><td>Remini</td><td>Blurry phone faces</td><td>Weekly billing, billing complaints</td></tr>
            <tr><td>Palette.fm</td><td>Colorizing black and white</td><td>No scratch or tear repair</td></tr>
            <tr><td>VanceAI</td><td>Album batches on the web</td><td>4 credits a photo; unused credits roll over while subscribed</td></tr>
            <tr><td>ImageColorizer</td><td>Cheap repair and color batches</td><td>App and web pricing differ</td></tr>
          </tbody></table></div>
        <InlineQuestions items={[
          { question: "Which AI is best at restoring photos?", answer: "Topaz for desktop prints, Gemini for color prompts, MyHeritage for family archives, Remini for phone faces, Palette.fm for colorization." },
          { question: "Is ChatGPT good for restoring photos?", answer: "Useful for prompts and light cleanup. Dedicated restorers give more control for scratches, tears and print sizes." },
          { question: "What is the best app to restore old photos free on iPhone or Android?", answer: "Remini for faces, MyHeritage for family photos, ImageColorizer for batches. Watch weekly billing and watermarks." },
        ]} />
      </section>

      <section className="container section" id="free">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">FREE, HONESTLY</span>
          <h2>Free <span>AI Photo Restoration Tools</span></h2>
          <p>Free tiers are for judging faces on your hardest photo, not for a whole album. Watermarks, ads, daily caps and small outputs are the price of free.</p>
        </div></div>
        <SplitPanel goodTitle="Free routes worth testing" good={["MyHeritage a few free repairs before any plan", "VanceAI and LetsEnhance 10 free credits on December 2026 plans", "Palette.fm one free full resolution trial photo", "ImageColorizer monthly free credits with ads", "Remini limited daily enhancements on a phone"]} badTitle="Free tier traps" bad={["No sign up sites with unclear privacy and rights", "Watermarked exports printed for family gifts", "Free output too small for the frame you planned", "Weekly trial converting to weekly billing", "Uploading sensitive family photos without reading data terms"]} />
        <FlowSteps title="A safe restoration workflow" note="From print box to labeled restored file" steps={[
          [ScanLine, "Scan the master", "300 dpi for standard prints, 400 to 600 dpi to enlarge"],
          [FileText, "Save TIFF master", "Keep the untouched scan, share JPEG copies"],
          [Wand2, "Test hardest photo", "Tiny faces and tears reveal invented detail"],
          [BadgeCheck, "Compare at 100 percent", "Check eyes, hands, uniforms and skin shades"],
          [ClipboardList, "Label and back up", "Name AI versions restored, keep three copies"],
        ]} caption="Library of Congress guidance: edit a copy, never the master scan." />
        <InlineQuestions items={[
          { question: "Is there a free AI tool for restoring old photos?", answer: "Yes, capped: MyHeritage free repairs, 10 credit trials, Palette.fm trial photo, ImageColorizer free credits, Remini daily limits." },
          { question: "What AI is absolutely free?", answer: "None unlimited. Every serious restorer caps free use by credits, watermarks, ads or output size." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="cost">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">PRICED HONESTLY</span>
          <h2>AI Photo Restoration Tools <span>Cost</span> Compared</h2>
          <p>Prices below come from named vendor and review prices from November and December 2026. Credits are not photos, so compare cost per restored photo with the helper.</p>
        </div></div>
        <BarChart title="Entry prices compared" note="US dollars, entry paid route as labeled" rows={[
          { label: "ImageColorizer monthly", value: 6.9, display: "$6.90/mo" },
          { label: "Palette.fm annual per month", value: 6, display: "$6/mo annual" },
          { label: "VanceAI annual per month", value: 15, display: "$15/mo annual" },
          { label: "Topaz Photo web monthly", value: 19, display: "$19/mo" },
          { label: "Topaz Photo desktop monthly", value: 39, display: "$39/mo" },
          { label: "MyHeritage Reimagine yearly", value: 49.99, display: "$49.99/yr" },
          { label: "ON1 MAX one time", value: 169.99, display: "$169.99 once" },
          { label: "Remini web yearly", value: 179.99, display: "$179.99/yr" },
        ]} caption="Named Nov to Dec 2026 prices. Monthly and yearly figures are not directly comparable, see table for billing terms." />
        <div className="hub-table-wrap"><table className="hub-table"><caption className="hub-table-caption">What named sources say, with price differences shown</caption>
          <thead><tr><th>Tool</th><th>Entry price</th><th>Allowance and limit</th><th>Source and date</th></tr></thead>
          <tbody>
            <tr><td>Topaz Photo</td><td>$19/mo web, $39/mo desktop</td><td>Dust and Scratch, Recover Faces, unlimited rendering; annual desktop price $199/yr</td><td>Cysoro and pricing tracker listings, Dec 2026</td></tr>
            <tr><td>ON1 Photo RAW MAX</td><td>$169.99 one time, or $79.99 to $89.99/yr</td><td>Restore AI in MAX only; base $99.99 license excludes it; sale prices varied</td><td>ON1 Nov to Dec 2026 prices</td></tr>
            <tr><td>MyHeritage</td><td>Reimagine $49.99/yr; Complete $299/yr</td><td>A few free repairs; unlimited photo tools in Complete; two products, do not mix prices</td><td>Cysoro and WPLegible listings, Nov to Dec 2026</td></tr>
            <tr><td>Remini</td><td>$179.99/yr web; weekly prices $6.99 to $9.99</td><td>Web Personal $17.99/mo with weekly cap; weekly billing is the trap</td><td>App Store and review December 2026 prices</td></tr>
            <tr><td>VanceAI</td><td>$15/mo billed annually, $180 upfront</td><td>260 Starter credits a month, 4 credits a photo, about 65 restorations; unused credits roll over while subscribed; 10 free credits</td><td><a href="https://vanceai.com/pricing/" className="text-link">VanceAI pricing page</a>, checked Dec 30, 2026</td></tr>
            <tr><td>Palette.fm</td><td>$72/yr for 480 credits</td><td>About $0.15 a photo; Hobby $10/mo billed annually for 80 photos in some listings; one time packs also sold</td><td>Colorizer Oct to Dec 2026 prices</td></tr>
            <tr><td>ImageColorizer</td><td>$6.90/mo for 500 credits</td><td>V2 uses 4 credits a photo, about 125 photos; 50 free credits monthly with ads; iOS prices differ</td><td>Colorizer Oct to Dec 2026 prices</td></tr>
            <tr><td>LetsEnhance</td><td>$9/mo Starter</td><td>100 credits at 1 credit an image; 10 free credits watermarked</td><td>GoodListicle listing, Dec 8, 2026</td></tr>
          </tbody></table></div>
        <InlineQuestions items={[
          { question: "How much does AI photo restoration cost per photo?", answer: "About $0.06 to $0.30 on credit tools at December 2026 prices. Desktop subscriptions win on large batches and prints." },
          { question: "Which AI is better than ChatGPT for pictures?", answer: "Dedicated restorers: Topaz, ON1 Restore AI, Gemini for color, Remini for faces. ChatGPT helps with prompts and notes." },
        ]} />
      </section>

      <section className="container section" id="helper">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">FREE WORKING HELPER</span>
          <h2>AI Photo Restoration Tools <span>for Small Businesses</span></h2>
          <p>Studios, sellers and family historians should budget restored photos, not credits. Enter album size and credits per photo before choosing a pack or subscription.</p>
        </div></div>
        <CreditHelper />
        <div className="hub-two-cards copy-gap">
          <article className="glass hub-check-card"><h3>Worked Example: Family Album</h3><p>Example only. A 200 photo album at Palette.fm annual rates costs about $30 at $0.15 a photo for colorization, while VanceAI repair at 4 credits a photo needs 800 credits, about four 260 credit monthly allocations, with unused credits rolling over while you stay subscribed. Repair and colorize are separate jobs.</p></article>
          <article className="glass hub-check-card"><h3>When Desktop Wins</h3><p>If you restore every week, print large, or cannot upload family photos to web tools, Topaz Photo or ON1 MAX on your own computer beats credit tools on privacy, output size and batch control.</p></article>
        </div>
      </section>

      <section className="container section hv-light hv-light-cream" id="scan">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">SCAN BEFORE YOU RESTORE</span>
          <h2>Best AI Photo Restoration <span>Workflow</span></h2>
          <p>Restoration cannot recover detail the scan never captured. A 4 by 6 inch print at 600 dpi gives 2,400 by 3,600 pixels, enough to enlarge, while a phone photo of a print adds glare and perspective.</p>
        </div></div>
        <GradientCards cols={3} items={[
          [ScanLine, "Scan Settings", "Library of Congress guidance: 300 dpi for standard prints, 400 to 600 dpi if you may enlarge, TIFF master plus JPEG share copy."],
          [ImageIcon, "Damage Order", "Repair scratches and tears first, then faces, then color. Colorize last so wrong shades do not hide repair errors."],
          [ShieldCheck, "Privacy and Labels", "Web tools upload family photos. Read data terms, keep originals, and label AI versions so nobody mistakes invention for record."],
        ]} />
        <GradientCards cols={4} items={[
          [TriangleAlert, "Invented Detail", "Generative repair guesses missing faces and textures. Compare eyes and hands at 100 percent before printing."],
          [Wallet, "Weekly Billing Trap", "Remini weekly price of $9.99 works out to about $519 a year if left running, against the $179.99 annual web price."],
          [Camera, "Tiny Face Limit", "Group photos with tiny faces are hit or miss in every tool. Crop faces separately or accept a softer result."],
          [Bot, "Gemini and ChatGPT Route", "Prompt tools are strong for color and cleanup, weaker for repeatable batches. Test output size before an album project."],
        ]} />
      </section>

      <section className="container section" id="choose">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">CHOOSE WELL</span>
          <h2>How to Choose <span>AI Photo Restoration Tools</span></h2>
          <p>Choose by damage, batch size, print target and privacy. The prettiest demo rarely predicts your album cost.</p>
        </div></div>
        <ChecklistPanel title="Questions to ask before you subscribe" items={[
          "Which damage: scratches and tears, faded color, blurry faces, or black and white colorization?",
          "Did your hardest photo keep the same face at 100 percent zoom?",
          "How many credits does one photo cost, and do unused credits roll over or expire?",
          "What output size do free and paid exports give, in pixels?",
          "Are family uploads stored, used for training, or deletable?",
          "Is billing weekly, monthly, annual or one time, and how do you cancel?",
          "Does the edition you are buying include the restoration feature, as with ON1 MAX?",
          "Can you keep the untouched TIFF master and label the AI version restored?",
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="related" aria-label="Related guides">
        <div className="hub-section-head"><div><span className="section-eyebrow">KEEP READING</span><h2>Related <span>AI Tools Guides</span></h2><p>Video generators, HR tools, student tools and the SaaS home guide.</p></div></div>
        <div className="tool-related-grid">
          <Link to="/best-ai-video-generator-tools" className="glass hub-related-card"><Zap size={24} /><h3>Best AI Video Generator Tools 2027</h3><p>Generators, avatars and editors compared by job with credit costs.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
          <Link to="/ai-tools-for-hr" className="glass hub-related-card"><Bot size={24} /><h3>AI Tools for HR</h3><p>Recruiting, service agents and assistants compared with privacy checks.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
          <Link to="/what-are-free-ai-tools-for-students" className="glass hub-related-card"><ClipboardList size={24} /><h3>Free AI Tools for Students</h3><p>Research, writing and flashcard tools with free limits shown.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
          <Link to="/" className="glass hub-related-card"><Scale size={24} /><h3>SaaS Guide</h3><p>What SaaS is, examples by job, pricing models and how products are built.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
        </div>
      </section>

      <section className="container section" id="faq" aria-label="Frequently asked questions">
        <div className="hub-section-head"><div><span className="section-eyebrow">QUESTIONS, ANSWERED</span><h2>Best AI Photo Restoration Tools <span>FAQ</span></h2></div></div>
        <div className="faq-list">{faqs.map((f) => <details className="glass faq-item" key={f.question}><summary>{f.question}</summary><p>{f.answer}</p></details>)}</div>
      </section>

      <section className="container">
        <div className="final-cta"><span className="eyebrow">SCAN, TEST, THEN PAY</span><h2>Best AI Photo Restoration Tools<br /><span>2027, Compared by Job</span></h2><p>Test your hardest photo, count credits per restored photo, and keep the original scan untouched.</p><a href="#helper" className="button primary">Estimate Photo Cost <ArrowRight size={18} /></a><div className="cta-orbit" aria-hidden="true" /></div>
        <DisclosureNote />
      </section>
      <MascotChat pageTitle="Best AI Photo Restoration Tools 2027" summary="Best AI photo restoration tools compared by job with free tiers, per photo costs, scan workflow and a credit helper." faqs={faqs} />
    </main>
  );
}
