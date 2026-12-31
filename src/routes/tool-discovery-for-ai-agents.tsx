import { createFileRoute, Link } from "@tanstack/react-router";
import { numericFieldProps, parseNumericField } from "@/lib/numeric-field";
import { NumericFieldNote } from "@/components/saasly/numeric-note";
import { useMemo, useState } from "react";
import {
  ArrowRight, BadgeCheck, Bot, ClipboardList, Compass, Database,
  FileText, KeyRound, Network, Scale, Search, ShieldCheck,
  TriangleAlert, Wallet, Wrench, Zap,
} from "lucide-react";
import { SampleHero } from "@/components/saasly/hero";
import { ImageBand } from "@/components/saasly/home-visuals";
import {
  BarChart, ChecklistPanel, FlowSteps, GradientCards, SplitPanel, VividCarousel,
} from "@/components/saasly/page-visuals";
import { MascotChat, PageTools } from "@/components/saasly/value-stack";
import { DisclosureNote } from "@/components/saasly/site";
import { breadcrumbSchema, faqSchema, jsonLdScript, pageHead } from "@/lib/catalog";

// Primary keyword: tool discovery for ai agents. Independent guide.
// Figures come from named official or vendor pages checked Dec 30, 2026,
// never from a search summary. Vendor benchmarks are labeled as such.
const faqs = [
  { question: "How to discover AI agent tools?", answer: "Register every tool with a clear name, description, input schema, owner and permission scope, then let the agent search that registry at runtime and load only the few schemas that match the task. Keep a small core set always loaded, authorize before anything surfaces, validate inputs and outputs, and log the full chain from discovery to execution." },
  { question: "What tools to use for AI agents?", answer: "Use tools that match the job: a model with tool calling, an MCP client or agent framework, a registry or tool search layer once the catalog grows, sandboxed execution for code and file actions, and observability for every call. Start with the smallest set that completes real tasks, then add discovery when definitions start crowding the context window." },
  { question: "Who has the best AI agent discovery capabilities?", answer: "There is no single verified winner. Anthropic publishes a Tool Search Tool with measured token savings on its own evaluations, MCP standardizes listing and calling tools across servers, and vendors such as StackOne sell semantic tool search across enterprise apps. Judge any claim on your own catalog: selection accuracy, tokens loaded, latency and permission control." },
  { question: "What are the 5 components of an AI agent?", answer: "A practical split is model, memory, planning, tools and guardrails. Tool discovery sits inside the tools component: it decides which capabilities the model can see for the current task, while execution, permissions and logging decide whether a discovered tool may actually run." },
  { question: "What are the 7 types of AI agents?", answer: "Common labels include simple reflex, model based, goal based, utility based, learning, multi agent and autonomous workflow agents. The label matters less than the tool surface: the more tools an agent can reach, the more it needs discovery, authorization and audit trails instead of one giant static list." },
  { question: "Can ChatGPT do AI agents?", answer: "ChatGPT and similar assistants can plan steps and call connected tools inside their product limits. Building your own agent gives you control over the tool catalog, discovery method, permissions, data residency and logs. For a business workflow with many internal tools, that control is usually the deciding factor." },
  { question: "What are the top 3 AI agents?", answer: "Rankings change monthly and depend on the job, so treat any top three list as opinion. Compare agents on tasks like yours: tool selection accuracy, recovery from failed calls, permission handling, cost per completed task and how clearly each run can be audited afterwards." },
  { question: "Is ChatGPT an agent or LLM?", answer: "ChatGPT is a product built on large language models, with agent features layered on top for browsing, code and connected tools. An LLM predicts text; an agent wraps a model with tools, memory, planning and guardrails so it can act. Tool discovery is one of the layers that turns a model into a usable agent." },
  { question: "What are the 5 types of AI agents?", answer: "A shorter taxonomy is reflex, model based, goal based, utility based and learning agents. Whichever type you build, keep the visible tool set small and task specific. A goal based agent with hundreds of loaded schemas still picks worse tools than one searching a governed registry." },
  { question: "Which AI agent is better than ChatGPT?", answer: "Better depends on your tools and data. An agent connected to your CRM, docs and billing system with strict permissions can beat a general assistant for your workflow, even on a smaller model. Test on real tasks with real failure cases before believing any comparison chart." },
  { question: "Which database is best for AI agents?", answer: "For tool discovery you need a registry you can search: a relational database for metadata and permissions, plus keyword or vector search over names and descriptions. Hybrid search usually wins, because exact terms like invoice and refund matter as much as semantic similarity. Keep schemas versioned beside the index." },
  { question: "Is there a repository for AI agents?", answer: "There are MCP server registries, framework catalogs and vendor connector libraries, but no single trusted repository for every agent tool. Treat any third party registry as untrusted input: pin versions, review descriptions and schemas, scope permissions, and test in a sandbox before production use." },
  { question: "What are the four pillars of an AI agent?", answer: "One useful framing is perception, reasoning, action and learning. Tool discovery strengthens action: the agent finds the right capability at the moment of need instead of carrying every schema. Permissions and logging are the guardrails that keep that action safe." },
  { question: "How much do AI agents cost?", answer: "Cost is model tokens plus tool calls, infrastructure and human review. Tool definitions loaded on every turn are a silent line item: Anthropic reports an 85 percent token reduction in its Tool Search example, checked December 30, 2026. Estimate your own catalog with the context estimator on this page before scaling." },
  { question: "How do I create an AI agent?", answer: "Pick one narrow workflow, connect the few tools it needs, write clear tool descriptions and schemas, add permission checks and logging, then test failure cases. Add tool discovery when the catalog outgrows a short static list, not before. A small agent that finishes tasks beats a broad one that misroutes calls." },
];

export const Route = createFileRoute("/tool-discovery-for-ai-agents")({
  head: () => ({
    ...pageHead(
      "Tool Discovery for AI Agents Compared 2027",
      "Tool discovery for AI agents explained: MCP listing, tool search, registries, context cost, permissions and a free estimator.",
      "/tool-discovery-for-ai-agents",
    ),
    scripts: [
      jsonLdScript(breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "AI Tools and Services", path: "/ai-automation-services" },
        { name: "Tool Discovery for AI Agents", path: "/tool-discovery-for-ai-agents" },
      ])),
      jsonLdScript(faqSchema(faqs)),
      jsonLdScript({
        "@context": "https://schema.org", "@type": "ItemList",
        name: "Tool discovery patterns for AI agents compared",
        itemListElement: [
          "Static curated tool list",
          "MCP protocol listing with tools/list",
          "Search based tool discovery with keyword, semantic or hybrid retrieval",
          "Code based tool discovery in a sandbox",
          "Registry and connector governance",
        ].map((name, i) => ({ "@type": "ListItem", position: i + 1, name })),
      }),
    ],
  }),
  component: ToolDiscoveryForAiAgents,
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

function ContextEstimator() {
  const [toolsText, setToolsText] = useState("58"); const tools = parseNumericField(toolsText, 1, 10000, { integer: true });
  const [avgTokensText, setAvgTokensText] = useState("950"); const avgTokens = parseNumericField(avgTokensText, 10, 10000, { integer: true });
  const [shortlistText, setShortlistText] = useState("5"); const shortlist = parseNumericField(shortlistText, 1, 50, { integer: true });
  const result = useMemo(() => {
    const t = Math.max(1, tools);
    const a = Math.max(1, avgTokens);
    const s = Math.min(t, Math.max(1, shortlist));
    const upfront = t * a;
    const discovery = 500 + s * a;
    const saving = Math.max(0, upfront - discovery);
    const pct = upfront > 0 ? (saving / upfront) * 100 : 0;
    return { upfront, discovery, saving, pct };
  }, [tools, avgTokens, shortlist]);
  return (
    <div className="glass copy-widget">
      <h3 className="copy-widget-title">Tool Discovery for AI Agents Context Estimator</h3>
      <p>Estimate only. Enter your catalog size and average tool definition size. Discovery load assumes a 500 token search tool plus your shortlist, the shape Anthropic describes for its Tool Search Tool. Measure your real schemas before budgeting.</p>
      <label>
        Tools in catalog
        <input {...numericFieldProps(toolsText, setToolsText, { integer: true })} /><NumericFieldNote text={toolsText} min={1} max={10000} integer />
      </label>
      <label>
        Average tokens per tool definition
        <input {...numericFieldProps(avgTokensText, setAvgTokensText, { integer: true })} /><NumericFieldNote text={avgTokensText} min={10} max={10000} integer />
      </label>
      <label>
        Tools loaded per task
        <input {...numericFieldProps(shortlistText, setShortlistText, { integer: true })} /><NumericFieldNote text={shortlistText} min={1} max={50} integer />
      </label>
      <div className="hub-table-wrap">
        <table className="hub-table">
          <caption className="hub-table-caption">Context loaded upfront compared with discovery on demand</caption>
          <thead><tr><th>Approach</th><th>Tokens in context</th><th>Saving</th></tr></thead>
          <tbody>
            <tr><td>Load every tool upfront</td><td>{result.upfront.toLocaleString("en-US")}</td><td>Baseline</td></tr>
            <tr><td>Search, then load shortlist</td><td>{result.discovery.toLocaleString("en-US")}</td><td>{result.saving.toLocaleString("en-US")} tokens, {result.pct.toFixed(1)}%</td></tr>
          </tbody>
        </table>
      </div>
      {shortlist > tools ? <p className="numeric-note numeric-note-block" role="alert">Shortlist size is larger than the number of tools, so it cannot be filled. Lower the shortlist or raise the tool count.</p> : null}
      <p className="tool-note">Worked check: 58 tools at 950 tokens load 55,100 tokens upfront. Discovery loads 500 plus 5 times 950, which is 5,250 tokens, saving 49,850 tokens or 90.5%.</p>
    </div>
  );
}

function ToolDiscoveryForAiAgents() {
  return (
    <main className="page-vivid">
      <SampleHero
        breadcrumb={<nav className="hub-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><ArrowRight size={12} aria-hidden="true" /><Link to="/ai-automation-services">AI Tools and Services</Link><ArrowRight size={12} aria-hidden="true" /><span aria-current="page">Tool Discovery for AI Agents</span></nav>}
        eyebrow="AI Tools Guide · 2027"
        title="Tool Discovery for AI Agents"
        subcopy="How AI agents find, filter and load the right tools at runtime, with MCP listing, tool search, registries, permissions and context cost compared honestly."
        primary={{ label: "Compare Discovery Patterns", href: "#best" }}
        secondary={{ label: "Estimate Context Cost", href: "#estimator" }}
        trust={["Independent guide", "Official sources named", "No affiliate links on this page"]}
        caption="Find the tool first. Load only what the task needs."
        chip={{ label: "Sources checked", detail: "Anthropic and MCP, December 30, 2026" }}
      />
      <PageTools title="Tool Discovery for AI Agents" summary="Tool discovery for AI agents explained with MCP listing, tool search, registries, permissions, context cost and a free estimator." pdfHref="/pdf/tool-discovery-for-ai-agents-guide.pdf" pdfLabel="Free PDF: Tool Discovery Guide" />

      <section className="container section" aria-label="The short answer">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE SHORT ANSWER</span>
          <h2>What Is <span>Tool Discovery for AI Agents?</span></h2>
          <p className="hub-direct-answer">
            Tool discovery for AI agents is the mechanism that lets an agent
            find, filter and load relevant APIs, functions or MCP actions on
            demand instead of carrying every tool schema in its context
            window. Finding a capability stays separate from executing it,
            which cuts token cost, reduces wrong tool picks and keeps
            permissions enforceable as catalogs grow.
          </p>
        </div></div>
        <ImageBand
          src="/pages/tool-discovery-ai-agents.webp"
          alt="Glowing AI agent core selecting a few bright tool cards from a large constellation of connector nodes"
          title="A shortlist beats a warehouse"
          text="Anthropic reports an 85 percent token reduction in its Tool Search example, with better tool selection on its internal MCP evaluations. Your catalog still needs its own measurement."
          chips={["Search before loading", "Authorize before surfacing", "Log every call"]}
        />
        <nav className="hub-toc" aria-label="On this page">
          <a href="#best">Patterns Compared</a><a href="#mcp">MCP Discovery</a>
          <a href="#how">How It Works</a><a href="#estimator">Context Estimator</a>
          <a href="#choose">How to Choose</a><a href="#related">Related Guides</a>
          <a href="#faq">FAQ</a>
        </nav>
        <div className="hub-problem-strip glass">
          <div><Database size={22} /><strong>Catalog bloat</strong><span>Hundreds of schemas crowd out the actual task.</span></div>
          <div><Search size={22} /><strong>Wrong tool picks</strong><span>Near duplicate descriptions misroute calls.</span></div>
          <div><KeyRound size={22} /><strong>Permission leakage</strong><span>Unauthorized tools must never surface.</span></div>
          <div><TriangleAlert size={22} /><strong>Untrusted metadata</strong><span>Registry text can carry prompt injection.</span></div>
        </div>
      </section>

      <section className="container section hv-light hv-light-cream" id="best">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">COMPARE THE PATTERNS</span>
          <h2>Best <span>Tool Discovery for AI Agents</span> Compared</h2>
          <p>
            Best depends on catalog size and risk. A static list is honest
            for a narrow agent. Protocol listing suits a few MCP servers.
            Search based discovery earns its complexity when definitions
            crowd context or selection errors appear. SaaSly USA has not
            bought these platforms and takes no affiliate fee on this page.
          </p>
        </div></div>
        <VividCarousel
          title="Tool discovery patterns on this page"
          caption="Patterns compared by fit and trade-off. Vendor benchmark claims are labeled vendor reported and need testing on your own catalog."
          items={[
            { name: "Static Curated List", tag: "Small, narrow agents", text: "Hardcode a fixed tool set per agent. Simplest to audit, but every addition costs context and manual upkeep." },
            { name: "MCP Protocol Listing", tag: "tools/list at runtime", text: "Query connected MCP servers for their tools and refresh on list changed notifications. Still loads everything listed unless you filter." },
            { name: "Search Based Discovery", tag: "Keyword, semantic or hybrid", text: "The agent calls a search tool first and loads only top matching schemas. Best for large catalogs, sensitive to description quality." },
            { name: "Code Based Discovery", tag: "Sandbox required", text: "The agent browses tool definitions as files and writes code to invoke them. Powerful for multi step workflows, needs tight permissions." },
            { name: "Registry and Connectors", tag: "Governance layer", text: "A governed catalog with owners, versions and approved access across enterprise apps. Vendor claims need your own accuracy test." },
          ]}
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">Tool discovery patterns by how they work, best fit and main trade-off</caption>
            <thead><tr><th>Pattern</th><th>How it works</th><th>Best fit</th><th>Main trade-off</th></tr></thead>
            <tbody>
              <tr><td>Static curated list</td><td>Fixed tools bound to the agent at build time</td><td>Small, narrow agents with stable tasks</td><td>Does not scale; manual upkeep</td></tr>
              <tr><td>Protocol listing</td><td>MCP tools/list queried at runtime, refreshed on change</td><td>Small to medium dynamic server sets</td><td>Loads everything listed unless filtered</td></tr>
              <tr><td>Search based discovery</td><td>Keyword, semantic or hybrid search returns a shortlist</td><td>Large catalogs, hundreds to thousands of tools</td><td>Extra round trip; description quality decides</td></tr>
              <tr><td>Code based discovery</td><td>Agent reads definitions and writes invocation code</td><td>Multi step workflows over big APIs</td><td>Needs sandbox, runtime limits and review</td></tr>
              <tr><td>Governed registry</td><td>Approved catalog with owners, versions and access policy</td><td>Enterprise apps and shared agent platforms</td><td>Platform cost and vendor lock in risk</td></tr>
            </tbody>
          </table>
        </div>
        <InlineQuestions items={[
          { question: "How to discover AI agent tools?", answer: "Register tools with clear metadata, search the registry at runtime, authorize before surfacing, load a shortlist, validate and log every call." },
          { question: "Who has the best AI agent discovery capabilities?", answer: "No verified single winner. Test Anthropic Tool Search, MCP listing and vendor registries on your catalog for accuracy, tokens, latency and permissions." },
          { question: "Is there a repository for AI agents?", answer: "MCP registries and vendor catalogs exist, but none is a single trusted source. Pin versions and review schemas before production use." },
        ]} />
      </section>

      <section className="container section" id="mcp">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE PROTOCOL LAYER</span>
          <h2>MCP Tool Discovery <span>for AI Agents</span></h2>
          <p>
            The Model Context Protocol standardizes how a client lists and
            calls tools on a server: tools/list returns names, descriptions
            and input schemas, tools/call executes, and a list changed
            notification tells the client to refresh. Listing is discovery
            of what exists. It is not, by itself, filtering, ranking or
            authorization, so large deployments add search and policy on
            top of the protocol.
          </p>
        </div></div>
        <BarChart
          title="Anthropic Tool Search example, context before work"
          note="Tokens, vendor published example"
          rows={[
            { label: "Definitions loaded upfront in the example", value: 77000, display: "About 77,000" },
            { label: "With Tool Search and shortlist loaded", value: 8700, display: "About 8,700" },
          ]}
          caption="Anthropic advanced tool use article, checked December 30, 2026. Anthropic reports an 85 percent token reduction and internal MCP evaluation accuracy gains. Your catalog will differ."
        />
        <div className="hub-table-wrap">
          <table className="hub-table">
            <caption className="hub-table-caption">What named sources say, with limits shown</caption>
            <thead><tr><th>Source</th><th>Claim or mechanism</th><th>Limit</th><th>Source and date</th></tr></thead>
            <tbody>
              <tr><td>Anthropic Tool Search Tool</td><td>Deferred tools stay out of context until searched; 85 percent token reduction in the published example; Opus 4 accuracy 49% to 74% and Opus 4.5 79.5% to 88.1% on internal MCP evaluations</td><td>Vendor internal evaluations; extra search round trip adds latency</td><td><a href="https://www.anthropic.com/research/advanced-tool-use" rel="nofollow noopener" target="_blank">Anthropic advanced tool use</a>, checked Dec 30, 2026</td></tr>
              <tr><td>Model Context Protocol</td><td>tools/list for listing, tools/call for execution, list changed notifications, user consent in the interaction model</td><td>Protocol defines listing and calling, not ranking or enterprise authorization</td><td><a href="https://modelcontextprotocol.io/specification/2025-06-18/server/tools" rel="nofollow noopener" target="_blank">MCP specification, tools</a>, checked Dec 30, 2026</td></tr>
              <tr><td>StackOne tool discovery</td><td>Semantic tool search across enterprise apps with approved access and deferred loading</td><td>Vendor reported benchmarks; test accuracy on your own tools</td><td>StackOne platform page, checked Dec 30, 2026</td></tr>
            </tbody>
          </table>
        </div>
        <InlineQuestions items={[
          { question: "Which database is best for AI agents?", answer: "A registry with relational metadata and permissions plus hybrid keyword and vector search over names and descriptions, schemas versioned beside the index." },
          { question: "How much do AI agents cost?", answer: "Tokens, tool calls, infrastructure and review. Definitions loaded every turn are a silent cost; estimate your catalog before scaling." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-sky" id="how">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">THE PIPELINE</span>
          <h2>How Tool Discovery <span>for AI Agents Works</span></h2>
          <p>
            A solid pipeline registers metadata once, authorizes before
            surfacing, retrieves a shortlist, then validates and executes
            with a full audit trail. Skipping authorization or validation
            turns discovery into a faster way to make unsafe calls.
          </p>
        </div></div>
        <FlowSteps
          title="A safe discovery pipeline"
          note="From registry to audited execution"
          steps={[
            [ClipboardList, "Register and index", "Name, description, schema, version, owner, permission scope"],
            [KeyRound, "Authorize first", "Filter by user, workspace and policy before surfacing"],
            [Search, "Retrieve a shortlist", "Core tools always loaded, the rest found by search"],
            [BadgeCheck, "Validate and execute", "Check inputs, run the call, verify the output shape"],
            [Compass, "Log and learn", "Record discovery to execution for audit and tuning"],
          ]}
          caption="Discovery decides what the agent can see. Authorization and validation decide what it may do."
        />
        <GradientCards cols={4} items={[
          [FileText, "Descriptions are the index", "Write names and descriptions that separate near duplicates, with constraints and examples where usage is ambiguous."],
          [Zap, "Cap the search loop", "Limit lookups per run and cache stable shortlists so discovery does not become latency creep."],
          [ShieldCheck, "Treat metadata as untrusted", "Third party descriptions and tool outputs can carry prompt injection. Review, pin and sandbox."],
          [Network, "Version every schema", "Refresh on list changed events and pin versions so a silent server update cannot break calls."],
        ]} />
        <SplitPanel
          goodTitle="Discovery that helps"
          good={["Shortlist matched to the task, not the whole catalog", "Permissions filtered before tools surface", "Descriptions that separate similar tools clearly", "Full log from search query to executed call", "Accuracy measured on your own failure cases"]}
          badTitle="Discovery that harms"
          bad={["Every schema loaded on every turn", "Unauthorized tools visible to the model", "Vague duplicate descriptions that misroute calls", "Untrusted registry text followed as instructions", "Vendor benchmark accepted without your own test"]}
        />
      </section>

      <section className="container section" id="estimator">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">FREE WORKING HELPER</span>
          <h2>Tool Discovery for AI Agents <span>Context Estimator</span></h2>
          <p>Turn catalog size into context cost, then decide whether search based discovery has earned its complexity.</p>
        </div></div>
        <ContextEstimator />
        <div className="hub-two-cards copy-gap">
          <article className="glass hub-check-card">
            <h3>Worked Example: 200 Tool Catalog</h3>
            <p>Example only. 200 tools at 800 tokens each load 160,000 tokens upfront. Discovery loads 500 plus 5 times 800, which is 4,500 tokens, saving 155,500 tokens or 97.2% of definition context. Latency and search quality still need measuring.</p>
          </article>
          <article className="glass hub-check-card">
            <h3>When Discovery Is Not Worth It</h3>
            <p>A narrow agent with a handful of short definitions gains little and pays an extra search round trip. Keep the static list, write excellent descriptions, and revisit discovery when definitions crowd context or wrong picks appear in logs.</p>
          </article>
        </div>
        <InlineQuestions items={[
          { question: "What tools to use for AI agents?", answer: "Model with tool calling, MCP client or framework, registry or tool search at scale, sandboxed execution and observability for every call." },
          { question: "How do I create an AI agent?", answer: "One narrow workflow, few tools, clear schemas, permission checks, logging and failure tests. Add discovery when the catalog outgrows a static list." },
        ]} />
      </section>

      <section className="container section hv-light hv-light-cream" id="choose">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">CHOOSE WELL</span>
          <h2>How to Choose <span>Tool Discovery for AI Agents</span></h2>
          <p>
            Test every approach on the same real tasks: selection accuracy,
            tokens loaded, added latency, permission behavior and audit
            quality. A pattern that wins a vendor benchmark can still fail
            on your descriptions, your permissions and your failure cases.
          </p>
        </div></div>
        <ChecklistPanel title="Questions to ask before you adopt" items={[
          "How many tools and definition tokens do we load today, measured not guessed?",
          "What selection accuracy do we get on our own tasks, including near duplicate tools?",
          "Are unauthorized tools filtered before the model can see them?",
          "How are schemas versioned, refreshed and rolled back when a server changes?",
          "What latency does the search step add, and what is capped or cached?",
          "How are third party descriptions and tool outputs screened for prompt injection?",
          "Can we audit one run from search query to executed call and output?",
          "What happens when discovery returns nothing or the wrong shortlist?",
        ]} />
        <GradientCards cols={3} items={[
          [Bot, "Best Tool Discovery for AI Agents", "Best is measured on your catalog: accuracy, tokens, latency, permissions and audit, not a vendor ranking."],
          [Wrench, "AI Agent Connectors", "Connectors supply the tools. Discovery decides which connector actions surface for each task and user."],
          [Wallet, "Is Tool Discovery Free?", "MCP listing and open frameworks can be free to run. Registries, search infrastructure and review time still cost money."],
        ]} />
      </section>

      <section className="container section" id="related" aria-label="Related guides">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">KEEP READING</span>
          <h2>Related <span>AI Tools Guides</span></h2>
          <p>Start with the home guide, then compare agentic tools and SEO and PPC tooling.</p>
        </div></div>
        <div className="tool-related-grid">
          <Link to="/" className="glass hub-related-card"><Bot size={24} /><h3>SaaS Guide</h3><p>What SaaS is, examples by job, pricing models and how SaaS products are built and sold.</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>
          <Link to="/seo-ppc-tools" className="glass hub-related-card"><Search size={24} /><h3>SEO PPC Tools</h3><p>Platforms compared by job with a budget split calculator and competitor workflow.</p><span className="text-link">Compare tools <ArrowRight size={15} /></span></Link>
          <Link to="/top-ai-agentic-tools-twitter-discussions" className="glass hub-related-card"><Scale size={24} /><h3>Top AI Agentic Tools</h3><p>Agentic builders, schedulers and publishing tools compared with X automation rules and credit costs.</p><span className="text-link">Compare agentic tools <ArrowRight size={15} /></span></Link>
          <Link to="/marginal-revenue-formula" className="glass hub-related-card"><FileText size={24} /><h3>Marginal Revenue Formula</h3><p>Formula, worked examples, calculator and the MR equals MC decision rule.</p><span className="text-link">Read the formula <ArrowRight size={15} /></span></Link>
        </div>
      </section>

      <section className="container section hv-light hv-light-sky" id="faq" aria-label="Frequently asked questions">
        <div className="hub-section-head"><div>
          <span className="section-eyebrow">QUESTIONS, ANSWERED</span>
          <h2>Tool Discovery for AI Agents <span>FAQ</span></h2>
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
          <span className="eyebrow">SMALL SHORTLIST, FULL AUDIT</span>
          <h2>Tool Discovery for AI Agents<br /><span>Pattern and Context Comparison</span></h2>
          <p>Measure your catalog, test selection accuracy on real tasks, and authorize before anything surfaces.</p>
          <a href="#estimator" className="button primary">Estimate Context Cost <ArrowRight size={18} /></a>
          <div className="cta-orbit" aria-hidden="true" />
        </div>
        <DisclosureNote />
      </section>
      <MascotChat pageTitle="Tool Discovery for AI Agents" summary="Tool discovery for AI agents explained with MCP listing, tool search, registries, permissions, context cost and a free estimator." faqs={faqs} />
    </main>
  );
}
