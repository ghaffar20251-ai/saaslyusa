import { useEffect, useRef, useState } from "react";
import { Download, MessageCircle, Printer, Send, Share2, Volume2, X } from "lucide-react";

// Value stack for the 5 sample pages (Master 50-Point Formula point 42):
// free PDF download, share, print, listen, and the SaaSly mascot chatbot.
// Answers come only from the page FAQ data passed in. No external API.

export type PageFaq = { question: string; answer: string };

function speak(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 1;
  window.speechSynthesis.speak(utterance);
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
  async function share() {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, text: summary, url });
        setNote("Shared.");
        return;
      } catch {
        // fall through to copy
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
      <button type="button" className="page-tool" onClick={() => speak(`${title}. ${summary}`)}>
        <Volume2 size={15} /> Listen
      </button>
      {note ? (
        <span className="page-tools-note" role="status">
          {note}
        </span>
      ) : null}
    </div>
  );
}

type ChatMessage = { from: "mascot" | "visitor"; text: string };

const stopWords = new Set([
  "what", "when", "where", "which", "does", "with", "from", "that", "this",
  "your", "have", "will", "about", "into", "than", "then", "them", "they",
]);

function matchFaq(input: string, faqs: PageFaq[]): PageFaq | null {
  const words = input
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 2 && !stopWords.has(w));
  if (!words.length) return null;
  let best: PageFaq | null = null;
  let bestScore = 0;
  for (const faq of faqs) {
    const haystack = `${faq.question} ${faq.answer}`.toLowerCase();
    const score = words.filter((w) => haystack.includes(w)).length;
    if (score > bestScore) {
      bestScore = score;
      best = faq;
    }
  }
  return bestScore > 0 ? best : null;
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

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages, open]);

  function ask(question: string) {
    const q = question.trim();
    if (!q) return;
    const hit = matchFaq(q, faqs);
    const answer = hit
      ? hit.answer
      : `I do not have that on this page yet. This page covers: ${summary} Try one of the suggested questions, or read the FAQ section below.`;
    setMessages((m) => [...m, { from: "visitor", text: q }, { from: "mascot", text: answer }]);
    setInput("");
  }

  return (
    <div className="mascot-wrap">
      {open ? (
        <div className="mascot-panel glass" role="dialog" aria-label="SaaSly mascot chat">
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
          <div className="mascot-messages" ref={listRef}>
            {messages.map((m, i) => (
              <div key={i} className={`mascot-msg ${m.from}`}>
                <p>{m.text}</p>
                {m.from === "mascot" ? (
                  <button type="button" className="mascot-listen" onClick={() => speak(m.text)}>
                    <Volume2 size={13} /> Listen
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
              value={input}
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
  );
}
