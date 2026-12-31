import { createFileRoute, Link } from "@tanstack/react-router";
import { numericFieldProps, parseNumericField } from "@/lib/numeric-field";
import { NumericFieldNote } from "@/components/saasly/numeric-note";
import { useMemo, useState } from "react";
import { ArrowRight, BookOpen, Brain, ClipboardList, Code2, FileText, GraduationCap, Mic, Presentation, Scale, Search, ShieldCheck, Sparkles, TriangleAlert, Wallet } from "lucide-react";
import { SampleHero } from "@/components/saasly/hero";
import { ImageBand } from "@/components/saasly/home-visuals";
import { BarChart, ChecklistPanel, FlowSteps, GradientCards, SplitPanel, VividCarousel } from "@/components/saasly/page-visuals";
import { MascotChat, PageTools } from "@/components/saasly/value-stack";
import { DisclosureNote } from "@/components/saasly/site";
import { breadcrumbSchema, faqSchema, jsonLdScript, pageHead } from "@/lib/catalog";

// Primary keyword: what are free ai tools for students.
// Free limits and prices checked on vendor pages Dec 30, 2026, never a quote.
const faqs = [
  { question: "What are free AI tools for students?", answer: "They are AI tools with a genuinely usable free tier for study jobs: Gemini Notebook for your own notes and readings, Perplexity for research with cited sources, ChatGPT or Claude for explaining concepts, Quizlet for flashcards, Otter for lecture transcription, GitHub Copilot Student for coding, and Canva Free for slides. Free usually means caps, not unlimited." },
  { question: "What AI tool is totally free?", answer: "Gemini Notebook, formerly NotebookLM, is closest: free with a Google account, 100 notebooks and 50 sources per notebook, checked December 2026. Khan Academy lessons are fully free too. Most other tools ration the best features by day, month or credits." },
  { question: "What are the top 5 AI tools for students?", answer: "For most students: Gemini Notebook for studying your own material, Perplexity for cited research, ChatGPT for step by step explanations, Quizlet for flashcards and practice tests, and Otter for lectures. Coding students swap in GitHub Copilot Student, which is free for verified students." },
  { question: "What are some free AI study tools for students?", answer: "Gemini Notebook turns notes into summaries, quizzes and flashcards. Quizlet makes flashcard sets and limited practice tests free. Khan Academy gives free lessons and practice, though its Khanmigo AI tutor costs $4 a month for learners. ChatGPT and Claude explain concepts on free tiers with usage limits." },
  { question: "Is there a free AI better than ChatGPT?", answer: "Better depends on the job. Gemini Notebook beats it for answers grounded in your own course files. Perplexity beats it for quick cited web research. Claude is strong for long readings and essay feedback. ChatGPT free is the broad all rounder with generous text chat." },
  { question: "What AI has no limits for free?", answer: "None is truly unlimited. ChatGPT free lists unlimited everyday text chat within abuse rules, but uploads, images and deep research are limited. Perplexity basic search is practically unlimited, with 3 Pro Searches a day. Every free tier rations something, so plan around the cap that hits your job." },
  { question: "Can I get free AI as a student?", answer: "Yes. Verified students get GitHub Copilot Student free. US college students aged 18 or older could claim Google AI Pro free for 12 months if redeemed by December 31, 2026, then $19.99 a month. Perplexity Education Pro is discounted, not free, at $10 a month. Always check the current offer page." },
  { question: "Which AI app is best for beginners?", answer: "Start with one tool for your biggest bottleneck. Drowning in readings: Gemini Notebook. Stuck on concepts: ChatGPT. Research with sources: Perplexity. Memorizing: Quizlet. Two or three tools used daily beat ten apps you never open." },
  { question: "What are the best free AI tools in 2027?", answer: "The strongest free stack in 2027 is Gemini Notebook for your own material, Perplexity for cited research, ChatGPT or Claude for explanations and drafts, Quizlet for recall practice, Otter within its 300 free minutes a month, and Copilot Student for code. Check limits before exam week, they change." },
  { question: "Is there a free AI tool for school?", answer: "Yes. Canva Education is free for K-12 students through a teacher invite, but not for college students. Khan Academy is free for school subjects. Quizlet flashcard sets are free, and teacher class sets unlock unlimited Learn and Test on those sets." },
  { question: "What AI tools can I learn for free?", answer: "Learn prompting and study workflows inside the free tiers themselves: Gemini Notebook source chat, Perplexity cited search, ChatGPT study explanations and Copilot in your editor. Your school library and Khan Academy also run free courses. Paying for a course before using free tiers is rarely needed." },
  { question: "Which tools are free for students?", answer: "Free for verified students specifically: GitHub Copilot Student. Free for everyone including students: Gemini Notebook, Perplexity basic, ChatGPT free, Claude free, Quizlet basics, Otter Basic and Canva Free. Discounted, not free: Perplexity Education Pro and Khanmigo at $4 a month for learners." },
  { question: "What are five things I should never tell ChatGPT?", answer: "Never share passwords or one time codes, bank or card details, government ID numbers, other people's private data, or unpublished exam questions and confidential research. Also keep your full home address and medical records out of any free chatbot, because you cannot verify deletion yourself." },
  { question: "What is the most trusted free AI?", answer: "Trust comes from grounding, not brand. Gemini Notebook answers from files you upload with citations to them. Perplexity links sources you can open. Khan Academy content is curriculum based. Any chatbot can invent citations, so open the source before you cite it in graded work." },
  { question: "Is Khanmigo free for students?", answer: "No. Khanmigo is free for teachers, but learners and parents pay $4 a month or $44 a year in the US, checked December 2026. Khan Academy lessons, videos and practice stay free. Some students get Khanmigo through a school district contract instead." },
];

export const Route = createFileRoute("/what-are-free-ai-tools-for-students")({
  head: () => ({
    ...pageHead(
      "What Are Free AI Tools for Students? 2027 Guide",
      "What are free AI tools for students? Gemini Notebook, Perplexity, ChatGPT, Quizlet, Otter and Copilot Student compared by exact free limits.",
      "/what-are-free-ai-tools-for-students",
    ),
    scripts: [
      jsonLdScript(breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "AI Tools", path: "/best-ai-video-generator-tools" },
        { name: "Free AI Tools for Students", path: "/what-are-free-ai-tools-for-students" },
      ])),
      jsonLdScript(faqSchema(faqs)),
      jsonLdScript({
        "@context": "https://schema.org", "@type": "ItemList",
        name: "Free AI tools for students by job",
        itemListElement: [
          "Gemini Notebook free: 100 notebooks, 50 sources per notebook",
          "Perplexity free: unlimited basic search, 3 Pro Searches a day",
          "GitHub Copilot Student: free for verified students",
          "Otter Basic free: 300 transcription minutes a month",
          "Quizlet free: flashcard sets, limited Learn and Test",
        ].map((name, i) => ({ "@type": "ListItem", position: i + 1, name })),
      }),
    ],
  }),
  component: FreeAiToolsStudents,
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

function StackHelper() {
  const [subjectsText, setSubjectsText] = useState("6"); const subjects = parseNumericField(subjectsText, 1, 100, { integer: true });
  const [sourcesText, setSourcesText] = useState("40"); const sources = parseNumericField(sourcesText, 1, 500, { integer: true });
  const [lectureWeekText, setLectureWeekText] = useState("200"); const lectureWeek = parseNumericField(lectureWeekText, 0, 5000, { integer: true });
  const [longestText, setLongestText] = useState("50"); const longest = parseNumericField(longestText, 1, 600, { integer: true });
  const r = useMemo(() => ({
    totalSources: subjects * sources,
    notebookFit: sources <= 50 && subjects <= 100,
    monthlyMinutes: lectureWeek * 4,
    otterFit: lectureWeek * 4 <= 300,
    splits: Math.max(1, Math.ceil(longest / 30)),
  }), [subjects, sources, lectureWeek, longest]);
  return (
    <div className="glass copy-widget">
      <h3 className="copy-widget-title">Free Stack Limit Helper</h3>
      <p>Enter your subjects, sources per subject and lecture minutes. The helper checks them against the free Gemini Notebook and Otter Basic limits checked in December 2026.</p>
      <label>Subjects this term
        <input {...numericFieldProps(subjectsText, setSubjectsText, { integer: true })} /><NumericFieldNote text={subjectsText} min={1} max={100} integer />
      </label>
      <label>Sources per subject
        <input {...numericFieldProps(sourcesText, setSourcesText, { integer: true })} /><NumericFieldNote text={sourcesText} min={1} max={500} integer />
      </label>
      <label>Lecture minutes per week
        <input {...numericFieldProps(lectureWeekText, setLectureWeekText, { integer: true })} /><NumericFieldNote text={lectureWeekText} min={0} max={5000} integer />
      </label>
      <label>Longest lecture, minutes
        <input {...numericFieldProps(longestText, setLongestText, { integer: true })} /><NumericFieldNote text={longestText} min={1} max={600} integer />
      </label>
      <div className="hub-table-wrap">
        <table className="hub-table">
          <caption className="hub-table-caption">Your load against free limits</caption>
          <thead><tr><th>Total sources</th><th>Gemini Notebook free</th><th>Lecture minutes a month</th><th>Otter Basic free</th><th>Recordings per lecture</th></tr></thead>
          <tbody><tr>
            <td>{r.totalSources.toLocaleString("en-US")}</td>
            <td>{r.notebookFit ? "Fits: 50 sources a notebook" : "Over 50 sources a notebook"}</td>
            <td>{r.monthlyMinutes.toLocaleString("en-US")}</td>
            <td>{r.otterFit ? "Fits 300 minutes" : "Over 300 minutes"}</td>
            <td>{r.splits} at the 30 minute cap</td>
          </tr></tbody>
        </table>
      </div>
      {longest > lectureWeek && lectureWeek > 0 ? <p className="numeric-note numeric-note-block" role="alert">Longest lecture is longer than all lecture minutes in the week, which cannot happen. Check both minute counts.</p> : null}
      <p className="tool-note">Worked check: 6 subjects at 40 sources is 240 sources, inside 50 per notebook. Lectures at 200 minutes a week is 800 minutes over 4 weeks, over the 300 free Otter minutes, and a 50 minute lecture needs 2 recordings at the 30 minute cap. Record only the lectures you will actually review.</p>
    </div>
  );
}

function FreeAiToolsStudents() {
  return (
    <main className="page-vivid">
      <SampleHero
        breadcrumb={<nav className="hub-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><ArrowRight size={12} aria-hidden="true" /><Link to="/best-ai-video-generator-tools">AI Tools</Link><ArrowRight size={12} aria-hidden="true" /><span aria-current="page">Free AI Tools for Students</span></nav>}
        eyebrow="Student Guide · 2027"
        title="What Are Free AI Tools for Students"
        subcopy="The free AI stack by study job, with exact free limits, what is not actually free, and a helper to check your load before exam week."
        primary={{ label: "Tools by Job", href: "#best" }}
        secondary={{ label: "Check Free Limits", href: "#helper" }}
        trust={["Independent guide", "No affiliate links on this page", "Limits checked Dec 2026"]}
        caption="Two or three tools used daily beat ten apps you never open."
        chip={{ label: "Free limits", detail: "Vendor pages, Dec 30, 2026" }}
      />
      <PageTools title="What Are Free AI Tools for Students" summary="Free AI tools for students compared by job and exact free limits: Gemini Notebook, Perplexity, ChatGPT, Quizlet, Otter and Copilot Student." pdfHref="/pdf/what-are-free-ai-tools-for-students-guide.pdf" pdfLabel="Free PDF: Free AI Tools for Students" />

      <section className="container section" aria-label="The short answer">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE SHORT ANSWER</span>
          <h2>What Are <span>Free AI Tools for Students?</span></h2>
          <p className="hub-direct-answer">
            Free AI tools for students cover research, note taking, exam
            prep, writing, coding and slides without a subscription.
            Gemini Notebook studies your own files, Perplexity answers
            with cited sources, ChatGPT and Claude explain concepts,
            Quizlet drills flashcards, Otter transcribes lectures and
            Copilot Student helps with code. Free means caps, so match
            each tool to one job.
          </p>
        </div></div>
        <ImageBand
          src="/pages/what-are-free-ai-tools-for-students.webp"
          alt="Student desk at twilight with glowing notebook, flashcards, lecture waveform and code window cards floating above books"
          title="One tool per study job"
          text="Research, recall, lectures, writing, code and slides each have a strong free option. The win is a small stack you actually use."
          chips={["100 free notebooks", "3 Pro Searches a day", "Copilot free for students"]}
        />
        <nav className="hub-toc" aria-label="On this page">
          <a href="#best">Tools by Job</a><a href="#limits">Free Limits</a>
          <a href="#notfree">Not Actually Free</a><a href="#stack">Build Your Stack</a>
          <a href="#integrity">Use It Honestly</a><a href="#helper">Limit Helper</a>
          <a href="#related">Related Guides</a><a href="#faq">FAQ</a>
        </nav>
        <div className="hub-problem-strip glass">
          <div><BookOpen size={22} /><strong>Your own material first</strong><span>Notebook answers cite your files.</span></div>
          <div><TriangleAlert size={22} /><strong>Caps hit at exam week</strong><span>Check limits before you depend on them.</span></div>
          <div><Wallet size={22} /><strong>Student does not mean free</strong><span>Khanmigo and Education Pro still charge.</span></div>
          <div><ShieldCheck size={22} /><strong>Syllabus is the rule</strong><span>Allowed use varies by course.</span></div>
        </div>
      </section>

      <section className="container section hv-light hv-light-cream" id="best">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">BEST BY JOB</span>
          <h2>Best <span>Free AI Tools for Students</span> by Job</h2>
          <p>
            Pick by bottleneck, not by hype. Each tool below earns its
            place on one job, with the free cap that matters stated
            plainly. Limits were checked on vendor pages in December
            2026 and change often.
          </p>
        </div></div>
        <VividCarousel
          title="Free AI tools for students by job"
          caption="Free tiers checked December 2026. Confirm current limits on each vendor page before you rely on them."
          items={[
            { name: "Gemini Notebook", tag: "Own notes and readings", text: "Formerly NotebookLM. Upload PDFs, slides and notes, then chat, quiz and make flashcards grounded in those sources with citations. Free: 100 notebooks, 50 sources each." },
            { name: "Perplexity", tag: "Research with citations", text: "Answer engine with linked sources you can open and verify. Free basic search is practically unlimited, with 3 deeper Pro Searches a day and 1 Research query a month." },
            { name: "ChatGPT and Claude", tag: "Explain and draft", text: "ChatGPT free is generous for text explanations and practice questions. Claude free suits long readings and essay feedback, with five hour and weekly usage limits." },
            { name: "Quizlet", tag: "Flashcards and recall", text: "Make and share flashcard sets free, play Match, and sample Learn and Test modes. Teacher class sets unlock unlimited Learn and Test on those sets." },
            { name: "Otter.ai", tag: "Lecture transcription", text: "Searchable lecture transcripts and summaries. Basic is free at 300 minutes a month, capped at 30 minutes per conversation, so long lectures need split recordings." },
            { name: "GitHub Copilot Student", tag: "Coding help", text: "Free for verified students with unlimited completions and an AI credit allowance, models chosen automatically. Anyone can use Copilot Free at 2,000 completions a month." },
            { name: "Canva Free", tag: "Slides and posters", text: "Templates and design tools for presentations. Canva Education is free only for K-12 through a teacher invite, college students use Canva Free or campus access." },
            { name: "Khan Academy", tag: "Lessons and practice", text: "Free courses, videos and exercises from school to early college. The Khanmigo AI tutor is the paid layer at $4 a month for learners, free for teachers." },
          ]}
        />
        <InlineQuestions items={[
          { question: "What are the top 5 AI tools for students?", answer: "Gemini Notebook, Perplexity, ChatGPT, Quizlet and Otter for most students. Coding students swap in Copilot Student." },
          { question: "Which AI app is best for beginners?", answer: "One tool for your biggest bottleneck: readings, concepts, research, memorizing or lectures. Add a second only when the first is a habit." },
          { question: "Is there a free AI better than ChatGPT?", answer: "For your own files, Gemini Notebook. For cited web research, Perplexity. For long readings, Claude. ChatGPT is the broad all rounder." },
        ]} />
      </section>

      <section className="container section" id="limits">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">EXACT FREE LIMITS</span>
          <h2>Free AI Tools for Students <span>Limits Compared</span></h2>
          <p>
            The cap is the product. A free tier that stops mid cram
            session is worse than a smaller tool you can plan around,
            so compare the limit against your real weekly load.
          </p>
        </div></div>
        <BarChart
          title="Paid entry prices if free caps bite"
          note="Monthly list prices checked December 2026. Different tools, different jobs, do not add them together."
          rows={[
            { label: "Khanmigo learner", value: 4, display: "$4/mo" },
            { label: "Google AI Plus", value: 4.99, display: "$4.99/mo" },
            { label: "Quizlet Plus monthly", value: 7.99, display: "$7.99/mo" },
            { label: "Copilot Pro", value: 10, display: "$10/mo" },
            { label: "Perplexity Education Pro", value: 10, display: "$10/mo" },
            { label: "Otter Pro monthly", value: 16.99, display: "$16.99/mo" },
            { label: "ChatGPT Plus or Claude Pro", value: 20, display: "$20/mo" },
          ]}
          caption="Most students need none of these. Pay only when a named free cap is the thing slowing you down, and check student pricing first."
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">Free limits and paid entry, with source and date</caption>
            <thead><tr><th>Tool</th><th>Free gives you</th><th>Cap that bites</th><th>Paid entry</th><th>Source and date</th></tr></thead>
            <tbody>
              <tr><td>Gemini Notebook</td><td>100 notebooks, 50 sources each</td><td>Compute usage refreshes over time</td><td>AI Plus $4.99 a month</td><td>Google help, Dec 2026</td></tr>
              <tr><td>Perplexity</td><td>Unlimited basic cited search</td><td>3 Pro Searches a day, 1 Research a month</td><td>Education Pro $10 a month</td><td>Perplexity pricing, Dec 2026</td></tr>
              <tr><td>ChatGPT</td><td>Generous everyday text chat</td><td>Uploads, images, deep research limited</td><td>Plus $20 a month</td><td>OpenAI plans, Dec 2026</td></tr>
              <tr><td>Claude</td><td>Long reading and writing help</td><td>Five hour and weekly usage limits</td><td>Pro $20 or $200 a year</td><td>Anthropic pricing, Dec 2026</td></tr>
              <tr><td>Quizlet</td><td>Sets, Match, sampled Learn and Test</td><td>Learn rounds and tests rationed</td><td>Plus $7.99 or $35.99 a year</td><td>Quizlet help, Dec 2026</td></tr>
              <tr><td>Otter Basic</td><td>300 transcription minutes a month</td><td>30 minutes per conversation</td><td>Pro $16.99 or $8.33 annual</td><td>Otter pricing, Dec 2026</td></tr>
              <tr><td>Copilot Student</td><td>Unlimited completions, verified students</td><td>Auto model selection only</td><td>Pro $10 a month</td><td>GitHub docs, Dec 2026</td></tr>
              <tr><td>Khanmigo</td><td>Free for teachers only</td><td>Learners pay, no free learner tier</td><td>$4 a month or $44 a year</td><td>Khan Academy, Dec 2026</td></tr>
            </tbody>
          </table>
        </div>
        <p className="copy-body">
          One date sensitive offer: US college students aged 18 or
          older could claim Google AI Pro free for 12 months if
          redeemed by December 31, 2026, with student verification, a
          personal Google account and a payment method, renewing at
          $19.99 a month unless canceled. If that date has passed,
          treat the offer as closed until Google publishes a new one.
        </p>
        <InlineQuestions items={[
          { question: "What AI has no limits for free?", answer: "None. ChatGPT text and Perplexity basic search are the most generous, everything else rations by time, credits or minutes." },
          { question: "Can I get free AI as a student?", answer: "Copilot Student is free for verified students. Google AI Pro had a free student year with a December 31, 2026 redeem deadline. Check current pages." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="notfree">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">READ THE FINE PRINT</span>
          <h2>Free AI Tools for Students <span>That Are Not Free</span></h2>
          <p>
            Student in the name does not mean free for students. These
            four traps catch people every term, usually the week an
            assignment is due.
          </p>
        </div></div>
        <GradientCards cols={4} items={[
          [GraduationCap, "Khanmigo learners pay", "Free for teachers, $4 a month for learners and parents in the US. Khan Academy lessons stay free."],
          [Presentation, "Canva Education is K-12", "Free through a teacher invite for school students. College students are not eligible and use Canva Free."],
          [Search, "Education Pro is a discount", "Perplexity Education Pro is $10 a month for verified students, cheaper than Pro, not free. One source lists $9 annual."],
          [Sparkles, "Free years renew paid", "Student free years need a payment method and renew at full price unless you cancel before the year ends."],
        ]} />
        <SplitPanel
          goodTitle="Genuinely free to start"
          good={["Gemini Notebook with a Google account", "Perplexity basic cited search", "ChatGPT and Claude free tiers", "Quizlet flashcard sets and Match", "Copilot Student after verification"]}
          badTitle="Free in name only"
          bad={["Khanmigo for learners at $4 a month", "Canva Education for college students", "Education Pro discounts called free", "Trials that need a card and auto renew", "Watermarked exports you cannot submit"]}
        />
      </section>

      <section className="container section" id="stack">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">BUILD YOUR STACK</span>
          <h2>Free AI Study Tools <span>Stack by Bottleneck</span></h2>
          <p>
            Start from the task eating your week. A tight stack covers
            input, understanding, recall and output without five
            overlapping chatbots.
          </p>
        </div></div>
        <FlowSteps
          title="A free student workflow that holds together"
          note="Input to recall, no subscription"
          steps={[
            [Mic, "Capture lectures", "Otter within 300 free minutes, split long lectures"],
            [BookOpen, "Ground in sources", "One Gemini Notebook per subject, cite your files"],
            [Search, "Research wider", "Perplexity for cited sources beyond the reading list"],
            [Brain, "Recall actively", "Quizlet sets and Notebook quizzes before the exam"],
            [FileText, "Write and present", "Claude or ChatGPT feedback, Canva Free slides"],
          ]}
          caption="Coding students add Copilot Student. Everyone else can stop at three tools and still cover the week."
        />
        <div className="hub-two-cards copy-gap">
          <article className="glass hub-check-card">
            <h3>Worked Example: Exam Month</h3>
            <p>Example only. Six subjects at 40 sources each is 240 sources, inside the free 50 per notebook. Quizzes from your own slides beat rereading, and Perplexity Pro Searches saved for the hardest topics stretch the 3 a day cap.</p>
          </article>
          <article className="glass hub-check-card">
            <h3>Worked Example: Lecture Heavy Term</h3>
            <p>Example only. Four 50 minute lectures a week is 800 minutes over 4 weeks, far over 300 free Otter minutes. Record the two hardest lectures, split each at 30 minutes, and take your own notes in the rest.</p>
          </article>
        </div>
        <InlineQuestions items={[
          { question: "What are some free AI study tools for students?", answer: "Gemini Notebook for source grounded study, Quizlet for recall, Khan Academy for lessons, ChatGPT or Claude for explanations." },
          { question: "Which tools are free for students?", answer: "Copilot Student is student only free. The rest are free for everyone with caps. Khanmigo and Education Pro are paid." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-cream" id="integrity">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">USE IT HONESTLY</span>
          <h2>Free AI Tools for Students <span>and Academic Integrity</span></h2>
          <p>
            The syllabus sets the real rule for graded work, and it
            differs by course. AI is safest as tutor, explainer and
            practice partner, riskiest as ghost writer.
          </p>
        </div></div>
        <ChecklistPanel title="Before you use AI on graded work" items={[
          "Does this course syllabus allow AI, and for which tasks?",
          "Am I learning from it, or submitting its words as mine?",
          "Have I opened every cited source and checked it says that?",
          "Could this citation be invented by the chatbot?",
          "Am I sharing passwords, IDs or other people's private data?",
          "Do I know the free cap before exam week depends on it?",
          "Have I canceled any student free year before renewal?",
          "Would I be comfortable showing my teacher this workflow?",
        ]} />
        <p className="copy-body">
          AI detectors also produce false positives on human writing,
          so keep drafts and notes that show your process. If a tool
          flags your own work, your version history is your evidence.
        </p>
      </section>

      <section className="container section hv-light hv-light-sky" id="helper">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">FREE WORKING HELPER</span>
          <h2>Free Stack <span>Limit Helper</span></h2>
          <p>Check your subjects and lectures against the free caps before the term starts.</p>
        </div></div>
        <StackHelper />
      </section>

      <section className="container section" id="related" aria-label="Related guides">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">KEEP READING</span>
          <h2>Related <span>AI Tool Guides</span></h2>
          <p>More tool guides compared by job, limits and published price.</p>
        </div></div>
        <div className="tool-related-grid">
          <Link to="/ai-automation-services" className="glass hub-related-card"><Sparkles size={24} /><h3>AI Automation Services</h3><p>Automation services compared by workflow, published price and payback.</p><span className="text-link">Compare services <ArrowRight size={15} /></span></Link>
          <Link to="/tool-discovery-for-ai-agents" className="glass hub-related-card"><Code2 size={24} /><h3>Tool Discovery for AI Agents</h3><p>How agents find tools without loading every definition into context.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
          <Link to="/best-ai-video-generator-tools" className="glass hub-related-card"><Presentation size={24} /><h3>Best AI Video Generator Tools</h3><p>Video generators compared by job, credits and published price.</p><span className="text-link">Compare generators <ArrowRight size={15} /></span></Link>
          <Link to="/small-tools-seo" className="glass hub-related-card"><Scale size={24} /><h3>Small Tools SEO</h3><p>Small utility tools compared by free limits, accuracy and safety.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
        </div>
      </section>

      <section className="container section hv-light hv-light-sky" id="faq" aria-label="Frequently asked questions">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">QUESTIONS, ANSWERED</span>
          <h2>Free AI Tools for Students <span>FAQ</span></h2>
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
          <span className="eyebrow">SMALL STACK, REAL STUDY</span>
          <h2>What Are Free AI Tools for Students<br /><span>Limits, Jobs and Honest Use</span></h2>
          <p>Pick two or three tools for your bottleneck and check the caps first.</p>
          <a href="#helper" className="button primary">Check Your Free Limits <ArrowRight size={18} /></a>
          <div className="cta-orbit" aria-hidden="true" />
        </div>
        <DisclosureNote />
      </section>
      <MascotChat pageTitle="What Are Free AI Tools for Students" summary="Free AI tools for students compared by job and exact free limits, with honest use guidance." faqs={faqs} />
    </main>
  );
}
