import { useEffect, useRef, useState } from "react";
import { Download, MessageCircle, Printer, Send, Share2, Square, Volume2, X } from "lucide-react";
import { useLocation } from "@tanstack/react-router";
import { guides, guideSources } from "@/lib/guides";

// Value stack for the 5 sample pages (Master 50-Point Formula point 42):
// free PDF download, share, print, listen, and the SaaSly mascot chatbot.
// Answers come only from this page: its FAQ data, headed sections and
// table rows. No external API.

export type PageFaq = { question: string; answer: string };

export function speechSupported(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}
function speak(text: string, onEnd?: () => void) {
  if (!speechSupported()) { onEnd?.(); return; }
  window.speechSynthesis.cancel();
  const chunks = text.match(/[^.!?]+[.!?]+|[^.!?]+$/g) ?? [text];
  chunks.forEach((chunk, i) => {
    const utterance = new SpeechSynthesisUtterance(chunk.trim());
    utterance.rate = 1;
    if (i === chunks.length - 1) { utterance.onend = () => onEnd?.(); utterance.onerror = () => onEnd?.(); }
    window.speechSynthesis.speak(utterance);
  });
}
function pageText(title: string, summary: string) {
  const main = document.querySelector("main");
  if (!main) return `${title}. ${summary}`;
  const parts = Array.from(main.querySelectorAll("h1,h2,h3,p,li,td,th,summary"))
    .map((el) => (el as HTMLElement).innerText?.trim()).filter(Boolean);
  const unique = [...new Set(parts)];
  return unique.length > 5 ? unique.join(". ") : `${title}. ${summary}`;
}
export function RelatedGuides() {
  // Sources only. Every guide page already renders its own Related
  // section, so this must not render a second Related Guides block.
  const { pathname } = useLocation();
  const sources = guideSources[pathname] ?? [];
  if (!sources.length) return null;
  return (
    <section className="container section related-guides" aria-label="Sources checked for this guide">
      <div className="related-sources"><h2>Sources checked for this guide</h2><p>Vendor and official pages behind the named figures. Confirm current pricing and terms before you buy.</p><div className="source-links">{sources.map((x) => <a key={x.url} href={x.url} target="_blank" rel="noopener noreferrer">{x.name}</a>)}</div></div>
    </section>
  );
}

export function PageTools({
  title,
  summary,
  pdfHref,
  pdfLabel,
}: {
  title: string;
  summary: string;
  pdfHref: string;
  pdfLabel: string;
}) {
  const [note, setNote] = useState("");
  const [speaking, setSpeaking] = useState(false);
  useEffect(() => () => { if (speechSupported()) window.speechSynthesis.cancel(); }, []);
  async function share() {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, text: summary, url });
        setNote("Shared.");
        return;
      } catch (err) {
        // User cancelled the share sheet: do not silently copy instead.
        if (err instanceof DOMException && err.name === "AbortError") { setNote(""); return; }
        // other failures fall through to copy
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setNote("Link copied.");
    } catch {
      setNote(url);
    }
  }
  return (
    <div className="container page-tools" aria-label="Page tools">
      <a className="page-tool" href={pdfHref} download>
        <Download size={15} /> {pdfLabel}
      </a>
      <button type="button" className="page-tool" onClick={share}>
        <Share2 size={15} /> Share
      </button>
      <button type="button" className="page-tool" onClick={() => window.print()}>
        <Printer size={15} /> Print
      </button>
      {speaking ? (
        <button type="button" className="page-tool" onClick={() => { window.speechSynthesis?.cancel(); setSpeaking(false); }}>
          <Square size={15} /> Stop
        </button>
      ) : (
        <button type="button" className="page-tool" onClick={() => {
          if (!speechSupported()) { setNote("Listen is not supported in this browser."); return; }
          setSpeaking(true); speak(pageText(title, summary), () => setSpeaking(false));
        }}>
          <Volume2 size={15} /> Listen
        </button>
      )}
      <span className="page-tools-note">Last updated December 30, 2026</span>
      {note ? (
        <span className="page-tools-note" role="status">
          {note}
        </span>
      ) : null}
    </div>
  );
}

export function AllGuides() {
  const cats = [...new Set(guides.map((g) => g.category))];
  return (<section className="container section" aria-label="All SaaSly USA guides">
    <div className="hub-section-head"><div><span className="section-eyebrow">ALL GUIDES</span><h2>Every <span>Guide</span> by Category</h2><p>Open any guide below. Each one compares published prices or explains the formula, with checks before you hire or buy.</p></div></div>
    {cats.map((cat) => (<div key={cat}><h3>{cat}</h3><div className="related-guides-grid">{guides.filter((g) => g.category === cat).map((g) => (<a key={g.href} href={g.href} className="glass related-guide-card"><h3>{g.title}</h3><span className="text-link">Read the guide</span></a>))}</div></div>))}
  </section>);
}
type ChatMessage = { from: "mascot" | "visitor"; text: string };

const stopWords = new Set([
  "what", "when", "where", "which", "who", "does", "with", "from", "that", "this",
  "your", "have", "will", "about", "into", "than", "then", "them", "they",
  "the", "and", "for", "are", "how", "much", "many", "can", "you", "tell",
  "please", "give", "show", "any", "per", "near",
]);

// One entry the chatbot can answer from: a page FAQ, a table row, or a
// headed section. Title matches outweigh body matches, so a single keyword
// such as "cost", "worth it" or "reviews" lands on the right entry, and a
// named row such as "Footbridge price" lands on its table row.
export type PageEntry = {
  kind: "faq" | "table" | "section";
  title: string;
  text: string;
  answer: string;
  parts?: string[];
  // Table rows only: the row name (first cell), so a row whose name starts
  // with the query word outranks one that only contains it.
  name?: string;
};

function stem(word: string): string {
  if (word.length > 4 && word.endsWith("ies")) return `${word.slice(0, -3)}y`;
  if (word.length > 3 && word.endsWith("s") && !word.endsWith("ss")) return word.slice(0, -1);
  return word;
}
function tokens(text: string): Set<string> {
  return new Set(
    text.toLowerCase().replace(/[^a-z0-9 ]/g, " ").split(/\s+/)
      .filter((w) => w.length > 2).map(stem),
  );
}
const synonyms: Record<string, string[]> = {
  cost: ["price", "pricing", "fee", "charge", "monthly", "rate"],
  price: ["cost", "pricing", "fee", "charge", "monthly", "rate"],
  worth: ["value", "benefit", "return", "roi"],
  review: ["rating", "proof", "testimonial"],
  include: ["cover", "scope", "deliverable"],
  choose: ["compare", "comparison", "best"],
};

export function answerQuestion(input: string, faqs: PageFaq[], entries: PageEntry[] = []): string | null {
  const query = input.trim().toLowerCase();
  const exact = faqs.find((f) => f.question.toLowerCase() === query);
  if (exact) return exact.answer;
  const words = [...new Set(
    query.replace(/[^a-z0-9 ]/g, " ").split(/\s+/)
      .filter((w) => w.length > 2 && !stopWords.has(w)).map(stem),
  )];
  if (/\bhow much\b/.test(query) && !words.includes("cost")) words.push("cost");
  if (!words.length) return null;
  const all: PageEntry[] = [
    ...faqs.map((f) => ({ kind: "faq" as const, title: f.question, text: f.answer, answer: f.answer })),
    ...entries,
  ];
  // A worth-it question asks for a judgement, which a table row cannot give:
  // only FAQs and headed sections may answer it, never a row that merely
  // contains "worth" or a synonym such as "value".
  const worthIt = /\bworth(?:while)?\b/.test(query);
  const priceIntent = words.some((w) => ["cost", "price", "pricing", "fee", "charge", "rate"].includes(w));
  let best: PageEntry | null = null;
  let bestScore = 0;
  let bestCoverage = 0;
  // A bare "cost" or "price" asks for the page's main cost answer, which a
  // single provider row cannot give (final re-audit: it landed on a
  // "Monthly cost" row on white hat, Houston and plumber, missing the
  // entry price). Only FAQs and sections may answer it.
  const genericPriceOnly = words.every((w) => ["cost", "price", "pricing", "fee", "charge", "rate"].includes(w));
  for (const entry of all) {
    if (worthIt && entry.kind === "table") continue;
    if (genericPriceOnly && entry.kind === "table") continue;
    const titleTokens = tokens(entry.title);
    const textTokens = tokens(entry.text);
    let score = entry.kind === "faq" ? 1.5 : 0;
    const matchedWords: string[] = [];
    for (const word of words) {
      const syns = synonyms[word] ?? [];
      if (titleTokens.has(word)) { score += 6; matchedWords.push(word); }
      else if (textTokens.has(word)) { score += 2; matchedWords.push(word); }
      else if (syns.some((s) => titleTokens.has(s))) { score += 3; matchedWords.push(word); }
      else if (syns.some((s) => textTokens.has(s))) { score += 1; matchedWords.push(word); }
      else if ((word === "cost" || word === "price") && entry.text.includes("$")) { score += 2; matchedWords.push(word); }
    }
    // Re-audit 2: a question with two or more meaningful words needs two
    // matched words, and at least one match other than cost or price, so
    // "bitcoin price" and "capital of France" refuse instead of landing on
    // the page's own prices or its working capital section. "best" likewise
    // cannot be that qualifying match: it is a generic qualifier found in
    // headings everywhere, so "best phone price" refuses instead of landing
    // on a "Best ... Compared" section that happens to mention a price.
    if (words.length >= 2) {
      if (matchedWords.length < 2) continue;
      if (!matchedWords.some((w) => w !== "cost" && w !== "price" && w !== "best")) continue;
      // Final re-audit: "best phone price" still answered on 12 pages where
      // "phone" appeared only in body text (phone calls). For a price
      // question, a topic word other than best/cost/price must match the
      // entry title or row name, as "Footbridge" and "Synthesia" do.
      if (priceIntent) {
        const nameTokens = tokens(entry.name ?? "");
        const topicInTitle = words.some(
          (w) => w !== "cost" && w !== "price" && w !== "best" &&
            (titleTokens.has(w) || nameTokens.has(w)),
        );
        if (!topicInTitle) continue;
      }
    }
    // A table row whose name starts with a query word outranks a row that
    // only contains it, so "watches fee" lands on the watches row, not on
    // "Jewelry, except watches".
    if (entry.name) {
      const first = entry.name.toLowerCase().replace(/[^a-z0-9 ]/g, " ").trim().split(/\s+/)[0] ?? "";
      if (first && words.includes(stem(first))) score += 4;
    }
    // A price question about a named row prefers that row's version carrying
    // a $ figure over a same-named row without one, so "Synthesia price" on
    // the AI video creation page lands on its cost-table row ("Starter
    // $19/mo ..."), not its lane-table row, which otherwise ties on score
    // and wins by coming first. Scoped to named rows so a generic cost
    // question still lands on the cost FAQ, not on a provider row.
    if (
      priceIntent && entry.kind === "table" && entry.name &&
      `${entry.text} ${entry.answer}`.includes("$") &&
      words.some((w) => w !== "cost" && w !== "price" && tokens(entry.name ?? "").has(w))
    ) score += 6;
    const coverage = matchedWords.length / words.length;
    if (score > bestScore) { best = entry; bestScore = score; bestCoverage = coverage; }
  }
  if (!best) return null;
  // Single keywords answer on any real match; longer questions must match
  // at least half their meaningful words, so off-topic questions still refuse.
  const accepted = words.length === 1 ? bestScore >= 2 : bestCoverage >= 0.5 && bestScore >= 4;
  if (!accepted) return null;
  if (best.kind === "section" && best.parts?.length) {
    const part = best.parts
      .map((p) => ({ p, hits: words.filter((w) => tokens(p).has(w)).length }))
      .sort((a, b) => b.hits - a.hits)[0]?.p ?? best.parts[0];
    return truncate(`${best.title}: ${part}`);
  }
  return truncate(best.answer);
}
function truncate(text: string): string {
  const clean = text.replace(/\s+/g, " ").trim();
  return clean.length <= 460 ? clean : `${clean.slice(0, 457).replace(/\s+\S*$/, "")}...`;
}
function cleanText(el: Element | null | undefined): string {
  return (el?.textContent ?? "").replace(/\s+/g, " ").trim();
}

// Read the rendered page itself: headed sections and table rows, so answers
// are not limited to the FAQ list. Runs in the browser at ask time only.
export function collectPageEntries(root: ParentNode): PageEntry[] {
  const main = root.querySelector("main") ?? root;
  const entries: PageEntry[] = [];
  main.querySelectorAll("section").forEach((section) => {
    if (section.closest(".mascot-wrap, .related-guides")) return;
    const heading = cleanText(section.querySelector("h2, h3"));
    if (!heading) return;
    const parts = Array.from(section.querySelectorAll("p"))
      .filter((p) => !p.closest(".copy-widget, .mascot-wrap, .related-guides, .hub-table-wrap"))
      .map((p) => cleanText(p)).filter((p) => p.length > 40).slice(0, 6);
    if (parts.length) entries.push({ kind: "section", title: heading, text: parts.join(" "), answer: parts[0] ?? "", parts });
  });
  main.querySelectorAll("table").forEach((table) => {
    // Helper result tables hold estimates from the visitor's own inputs, so
    // they are not page answers (re-audit 2: "is it worth it" returned them).
    if (table.closest(".mascot-wrap, .copy-widget, .tool-widget")) return;
    const caption = cleanText(table.querySelector("caption"));
    const headers = Array.from(table.querySelectorAll("thead th")).map((th) => cleanText(th));
    table.querySelectorAll("tbody tr").forEach((row) => {
      const cells = Array.from(row.querySelectorAll("td, th")).map((c) => cleanText(c)).filter(Boolean);
      if (!cells.length) return;
      const answer = cells.map((c, i) => (headers[i] && i > 0 ? `${headers[i]}: ${c}` : c)).join(" · ");
      entries.push({ kind: "table", title: `${caption} ${cells[0]}`, text: `${caption} ${cells.join(" ")}`, answer, name: cells[0] ?? "" });
    });
  });
  return entries;
}

// SaaSly mascot: a small twilight cloud with a smile. SaaSly only.
function MascotFace() {
  return (
    <svg viewBox="0 0 48 48" width="34" height="34" aria-hidden="true">
      <path
        d="M14 36a8 8 0 1 1 1.6-15.8A11 11 0 0 1 37 17a9 9 0 0 1-2 17.9c-.6.1-1.2.1-1.8.1H15.8c-.6 0-1.2 0-1.8 0Z"
        fill="#c4a8ff"
      />
      <circle cx="20" cy="27" r="2" fill="#17123d" />
      <circle cx="29" cy="27" r="2" fill="#17123d" />
      <path d="M20.5 31.5c1.2 1.4 6.8 1.4 8 0" stroke="#17123d" strokeWidth="1.8" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function MascotChat({
  pageTitle,
  summary,
  faqs,
}: {
  pageTitle: string;
  summary: string;
  faqs: PageFaq[];
}) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      from: "mascot",
      text: `Hi, I am SaaSly. Ask me about ${pageTitle}. I answer only from this page.`,
    },
  ]);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [listening, setListening] = useState<number | null>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages, open]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => () => { if (speechSupported()) window.speechSynthesis.cancel(); }, []);

  function ask(question: string) {
    const q = question.trim();
    if (!q) return;
    const hit = answerQuestion(q, faqs, typeof document === "undefined" ? [] : collectPageEntries(document));
    const answer = hit ?? `I do not have that on this page yet; this page covers ${summary.replace(/\.$/, "")}, so try one of the suggested questions or read the FAQ section below.`;
    setMessages((m) => { const next: ChatMessage[] = [...m, { from: "visitor", text: q }, { from: "mascot", text: answer }]; return next.slice(-30); });
    setInput("");
  }

  return (
    <>
    <RelatedGuides />
    <div className="mascot-wrap">
      {open ? (
        <div className="mascot-panel glass" role="dialog" aria-modal="false" aria-label="SaaSly mascot chat">
          <div className="mascot-head">
            <MascotFace />
            <div>
              <strong>SaaSly</strong>
              <span>Answers from this page only</span>
            </div>
            <button type="button" className="mascot-close" aria-label="Close chat" onClick={() => setOpen(false)}>
              <X size={16} />
            </button>
          </div>
          <div className="mascot-messages" ref={listRef} aria-live="polite">
            {messages.map((m, i) => (
              <div key={i} className={`mascot-msg ${m.from}`}>
                <p>{m.text}</p>
                {m.from === "mascot" ? (
                  <button type="button" className="mascot-listen" aria-pressed={listening === i} onClick={() => {
                    if (listening === i) { window.speechSynthesis?.cancel(); setListening(null); return; }
                    if (!speechSupported()) return;
                    setListening(i); speak(m.text, () => setListening(null));
                  }}>
                    {listening === i ? <><Square size={13} /> Stop</> : <><Volume2 size={13} /> Listen</>}
                  </button>
                ) : null}
              </div>
            ))}
          </div>
          <div className="mascot-suggested">
            {faqs.slice(0, 4).map((f) => (
              <button type="button" key={f.question} onClick={() => ask(f.question)}>
                {f.question}
              </button>
            ))}
          </div>
          <form
            className="mascot-form"
            onSubmit={(e) => {
              e.preventDefault();
              ask(input);
            }}
          >
            <label className="sr-only" htmlFor="mascot-input">
              Ask SaaSly a question
            </label>
            <input
              id="mascot-input"
              ref={inputRef}
              value={input}
              maxLength={300}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about this page"
            />
            <button type="submit" aria-label="Send question">
              <Send size={15} />
            </button>
          </form>
        </div>
      ) : null}
      <button
        type="button"
        ref={buttonRef}
        className="mascot-button"
        aria-label={open ? "Close SaaSly chat" : "Open SaaSly chat"}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <X size={22} /> : <MascotFace />}
        <span className="mascot-button-label">
          <MessageCircle size={12} /> Ask SaaSly
        </span>
      </button>
    </div>
    </>
  );
}