import { Lock } from "lucide-react";

const HERO_BG = "#1a1321";
const ACCENT = "#d8b4fe";
const TOP_LABEL = "rgba(255,255,255,0.75)";
const MUTED = "rgba(255,255,255,0.55)";
const CARD_BG = "rgba(255,255,255,0.06)";

const detailCards: { label: string; value: string }[] = [
  {
    label: "Project Type",
    value: "End-to-end product design, research through dev handoff",
  },
  { label: "Industry", value: "B2B Security SaaS" },
  { label: "Users", value: "Detection Engineers, SOC Managers, CISOs" },
  { label: "Role", value: "Lead Product Designer / Solo Designer" },
  { label: "Deliverables", value: "UX Research • User Flows • Wireframes • High-fi" },
];

const problemCards: { title: string; body: string }[] = [
  {
    title: "1. Rule health had no direction.",
    body: "Teams could see individual rule states but not whether detection coverage was drifting, duplicated, or degrading over time.",
  },
  {
    title: "2. Work lived in too many surfaces.",
    body: "Critical updates were split across chat, ticketing, and spreadsheets—slowing reviews and making accountability fragile.",
  },
  {
    title: "3. Signal density overwhelmed operators.",
    body: "High-volume alerts buried the few events that actually needed investigation, increasing miss rates during peak load.",
  },
];

const QUOTE_BG = "#1a121d";
const PERSONA_ICON_BG = "#f0e6eb";
const SOLUTION_TITLE_GREEN = "#22c55e";

const RESULTS_SECTION_BG = "#0f0814";
const RESULTS_CARD_BG = "#1d1422";
const RESULTS_BODY_TEXT = "#b0b0b0";
const RESULTS_MUTED = "rgba(255,255,255,0.65)";

const resultsCards: { title: string; body: string }[] = [
  {
    title: "Engagement visibly improved",
    body: "Engineers started using the detection inspector properly instead of opening rules and closing them again. The information they needed was already there. Tab switching stopped.",
  },
  {
    title: "The overlapping rules queue got cleared",
    body: "Before the redesign nobody touched the conflict queue. After the diff resolver shipped, engineers worked through it. A queue ignored for months got resolved.",
  },
  {
    title: "Compliance became part of the workflow",
    body: "The override modal changed behaviour, not just UI. Engineers started writing justifications they previously skipped. The compliance team stopped chasing people for documentation.",
  },
];

type FailureSolutionRow = {
  problemTitle: string;
  problemBody: string;
  solutionTitle: string;
  solutionBody: string;
};

const failureSolutionRows: FailureSolutionRow[] = [
  {
    problemTitle: "16.99% — one number, no direction",
    problemBody:
      "Engineers could see that a rule was unhealthy, but the single aggregate score gave no clue which of the five health dimensions was failing — so debugging became guesswork instead of diagnosis.",
    solutionTitle: "Radar chart across 5 dimensions",
    solutionBody:
      "A pentagonal radar chart maps every dimension at once so teams can see imbalance instantly and know where to focus before touching the rule logic.",
  },
  {
    problemTitle: "Documentation always in a separate tab",
    problemBody:
      "Rule JSON lived in the product while specs, examples, and health notes lived elsewhere — constant context switching slowed reviews and increased copy-paste errors.",
    solutionTitle: "Split pane — code left, context right",
    solutionBody:
      "Rule JSON stays on the left; health metrics, documentation, and supporting context stack on the right in one surface so reading the rule and its meaning never breaks flow.",
  },
  {
    problemTitle: "Overlapping rules detected, never resolved",
    problemBody:
      "The product could flag conflicts, but there was no structured path to compare versions, understand overlap, or close the loop — overlaps sat in queues for weeks.",
    solutionTitle: "Side-by-side diff with a decision flow",
    solutionBody:
      "A split diff highlights what changed between rules with clear actions like Disable or Mark as Intended so reviewers resolve one conflict at a time instead of abandoning the queue.",
  },
  {
    problemTitle: "Manual overrides with no audit trail",
    problemBody:
      "Manual acceptances happened in-line with no required reason, no owner, and no timestamp — when audits asked why a rule was approved, there was nothing defensible to show.",
    solutionTitle: "Override modal — mandatory reason, logged",
    solutionBody:
      "Every manual acceptance opens a modal that requires a reason and identity before save; the decision is logged automatically so compliance and post-incident review stay traceable.",
  },
  {
    problemTitle: "Workflow table — no default priority view",
    problemBody:
      "Every column competed for attention at once, so high-risk states like broken data sources or unauthorized edits were buried until someone rebuilt the same filters by hand each morning.",
    solutionTitle: "Tab filters — Broken, Unauthorized, Overlapping",
    solutionBody:
      "One-click tabs jump straight to Broken Rules, Unauthorized Rules, and Overlapping Rules as first-class views — not ad-hoc filter combinations that reset every session.",
  },
];

type PersonaRow = {
  name: string;
  subtitle: string;
  doing: string;
  needed: JSX.Element;
};

const personaRows: PersonaRow[] = [
  {
    name: "Detection Engineer",
    subtitle: "Writes + maintains rules daily",
    doing:
      "Spending most of their time reading detection rules and cross-referencing documentation in a separate tab. Debugging rule health by guessing which dimension was failing. Manually comparing conflicting rules in two browser windows side by side.",
    needed: (
      <>
        <strong className="font-semibold text-[#1a1a1a]">Code and context in the same view.</strong> A health breakdown
        that told them where the problem was. A structured conflict resolver that let them close the queue one decision at
        a time — not stare at a list and give up.
      </>
    ),
  },
  {
    name: "SOC Manager",
    subtitle: "Oversees detection quality",
    doing:
      "Running manual checks each morning to find broken or unauthorised rules. Building the same filters from scratch every time they opened the workflow table. Discovering broken data sources after rules had already been written against missing data.",
    needed: (
      <>
        <strong className="font-semibold text-[#1a1a1a]">One-click access to their most critical views.</strong> Broken
        Rules, Unauthorized Rules, Overlapping Rules as instant tabs — not filter combinations to reconstruct daily.
        Bulk actions to authorize or enable multiple rules at once.
      </>
    ),
  },
  {
    name: "CISO / Security Lead",
    subtitle: "Compliance + board reporting",
    doing:
      "Trying to demonstrate MITRE ATT&CK coverage to leadership with no visual coverage map. Explaining manual override decisions in audits with no logged justification. Running separate reports to find documentation completeness — nothing surfaced in the product itself.",
    needed: (
      <>
        <strong className="font-semibold text-[#1a1a1a]">Compliance built into the workflow, not added as a report.</strong>{" "}
        Every override logged with a mandatory reason. MITRE coverage visible per rule. Has Documentation status in the
        workflow table — findable without engineering help.
      </>
    ),
  },
];

export function AiPlatformCaseStudyOpening(): JSX.Element {
  return (
    <main className="w-full font-instrument-sans text-[#333333]">
      <section
        className="px-4 pb-14 pt-10 md:px-8 md:pb-16 md:pt-12 lg:px-12 lg:pb-20 lg:pt-14"
        style={{ backgroundColor: HERO_BG }}
      >
        <div className="mx-auto max-w-[1240px]">
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4 md:mb-12">
            <p className="text-[13px] font-medium tracking-wide" style={{ color: TOP_LABEL }}>
              Case Study
            </p>
            <p className="flex items-center gap-2 text-[13px] font-medium text-white">
              <Lock className="size-3.5 shrink-0 opacity-90" strokeWidth={2} aria-hidden />
              <span>Screens under NDA</span>
            </p>
          </div>

          <div className="grid gap-12 lg:grid-cols-[minmax(0,1.65fr)_minmax(260px,1fr)] lg:gap-14 xl:gap-20">
            <div className="min-w-0">
              <h1 className="text-balance text-[clamp(1.85rem,4.2vw,2.85rem)] font-normal leading-[1.1] tracking-[-0.02em]">
                <span className="text-white">AI-Powered </span>
                <span style={{ color: ACCENT }}>Detection Engineering </span>
                <span className="text-white">Platform</span>
              </h1>
              <p className="mt-6 max-w-xl text-[15px] font-light leading-[1.7] text-white md:text-[17px]">
                A platform that helps security teams ensure their threat detection systems actually work, continuously,
                automatically, and at scale.
              </p>
              <p className="mt-8 text-sm font-medium tracking-wide text-white/80" style={{ color: MUTED }}>
                137 Screens • 6 Modules • NDA Protected
              </p>
            </div>

            <div className="flex min-w-0 flex-col gap-3 lg:gap-3.5">
              {detailCards.map((row) => (
                <div
                  key={row.label}
                  className="rounded-xl px-5 py-4 backdrop-blur-sm md:rounded-2xl md:px-6 md:py-[18px]"
                  style={{ backgroundColor: CARD_BG }}
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/55">{row.label}</p>
                  <p className="mt-2 text-[15px] font-normal leading-snug text-white md:text-base">{row.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-14 md:px-8 md:py-16 lg:px-12 lg:py-20" aria-labelledby="ai-platform-problem-heading">
        <div className="mx-auto max-w-[1240px]">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between lg:gap-12">
            <div className="flex min-w-0 flex-col gap-5 sm:flex-row sm:items-start sm:gap-6">
              <div
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-[#333333]"
                style={{ backgroundColor: "#eeeeee" }}
                aria-hidden
              >
                01
              </div>
              <div className="min-w-0">
                <h2 id="ai-platform-problem-heading" className="text-[clamp(1.75rem,3vw,2.25rem)] font-normal tracking-[-0.02em] text-[#1a1a1a]">
                  The Problem
                </h2>
              </div>
            </div>
            <p className="max-w-xl text-[clamp(1.05rem,2vw,1.25rem)] leading-snug lg:max-w-[440px] lg:pt-1 lg:text-right">
              <span className="font-bold text-[#1a1a1a]">The product had the right data. </span>
              <span className="font-instrument-serif text-[1.05em] italic text-[#1a1a1a]">Wrong design.</span>
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-5">
            {problemCards.map((card) => (
              <div key={card.title} className="rounded-2xl bg-[#f5f5f5] px-5 py-6 md:px-6 md:py-7">
                <h3 className="text-base font-bold leading-snug text-[#1a1a1a] md:text-[17px]">{card.title}</h3>
                <p className="mt-3 text-[15px] font-normal leading-relaxed text-[#666666]">{card.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden px-4 py-16 md:px-8 md:py-20 lg:px-12 lg:py-24" style={{ backgroundColor: QUOTE_BG }}>
        <div className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 select-none font-instrument-serif text-[clamp(10rem,28vw,18rem)] leading-none text-white/[0.06]" aria-hidden>
          &ldquo;
        </div>
        <div className="pointer-events-none absolute bottom-0 right-0 translate-x-1/4 translate-y-1/4 select-none font-instrument-serif text-[clamp(8rem,22vw,14rem)] leading-none text-white/[0.05]" aria-hidden>
          &rdquo;
        </div>
        <div className="relative z-[1] mx-auto max-w-[900px] text-center">
          <blockquote className="font-instrument-serif text-[clamp(1.35rem,3.2vw,1.85rem)] font-normal leading-[1.45] tracking-[-0.01em] text-white">
            A detection rule that breaks silently is worse than no rule at all — it gives you false confidence while the
            attacker walks through the gap.
          </blockquote>
          <p className="mt-8 text-[13px] font-medium tracking-wide text-white/55">The core insight from research</p>
        </div>
      </section>

      <section className="bg-white px-4 py-14 md:px-8 md:py-16 lg:px-12 lg:py-20" aria-labelledby="ai-platform-personas-heading">
        <div className="mx-auto max-w-[1240px]">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between lg:gap-12">
            <div className="flex min-w-0 flex-col gap-5 sm:flex-row sm:items-start sm:gap-6">
              <div
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-[#333333]"
                style={{ backgroundColor: "#eeeeee" }}
                aria-hidden
              >
                02
              </div>
              <div className="min-w-0">
                <h2 id="ai-platform-personas-heading" className="text-[clamp(1.75rem,3vw,2.25rem)] font-normal tracking-[-0.02em] text-[#1a1a1a]">
                  Three users. <span className="font-instrument-serif font-normal italic">One product.</span>
                </h2>
              </div>
            </div>
            <p className="max-w-xl text-[15px] font-normal leading-relaxed text-[#666666] lg:max-w-[420px] lg:pt-1 lg:text-right">
              The same platform was used by three completely different people with completely different goals. The original
              design served only one of them well.
            </p>
          </div>

          <div className="mt-12 divide-y divide-[#eaeaea] lg:mt-14">
            {personaRows.map((row) => (
              <div key={row.name} className="grid gap-10 py-10 lg:grid-cols-12 lg:gap-8 lg:py-12">
                <div className="lg:col-span-3">
                  <div className="h-3 w-3 rounded-sm" style={{ backgroundColor: PERSONA_ICON_BG }} aria-hidden />
                  <h3 className="mt-4 text-lg font-bold tracking-tight text-[#1a1a1a] md:text-xl">{row.name}</h3>
                  <p className="mt-1 text-sm font-normal text-[#666666] md:text-[15px]">{row.subtitle}</p>
                </div>
                <div className="lg:col-span-4">
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#333333]">What they were doing</p>
                  <p className="mt-3 text-[15px] font-normal leading-relaxed text-[#666666]">{row.doing}</p>
                </div>
                <div className="lg:col-span-5">
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#333333]">What they actually needed</p>
                  <p className="mt-3 text-[15px] font-normal leading-relaxed text-[#333333]">{row.needed}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-14 md:px-8 md:py-16 lg:px-12 lg:py-20" aria-labelledby="ai-platform-failure-solution-heading">
        <div className="mx-auto max-w-[1240px]">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between lg:gap-12">
            <div className="flex min-w-0 flex-col gap-5 sm:flex-row sm:items-start sm:gap-6">
              <div
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-[#333333]"
                style={{ backgroundColor: "#eeeeee" }}
                aria-hidden
              >
                03
              </div>
              <div className="min-w-0 max-w-[640px]">
                <h2
                  id="ai-platform-failure-solution-heading"
                  className="text-[clamp(1.75rem,3vw,2.25rem)] font-normal tracking-[-0.02em] text-[#333333]"
                >
                  Every change tied to a specific failure.
                </h2>
              </div>
            </div>
            <p className="max-w-xl text-[15px] font-light leading-relaxed text-[#666666] lg:max-w-[440px] lg:pt-1 lg:text-right">
              Nothing was redesigned for aesthetic reasons. Each decision directly addressed a failure mode found in the
              research.
            </p>
          </div>

          <div className="mt-12 divide-y divide-[#eaeaea] font-instrument-sans lg:mt-14">
            {failureSolutionRows.map((row, index) => (
              <div
                key={row.problemTitle}
                className="grid grid-cols-[1.75rem_1fr] items-start gap-x-3 gap-y-8 py-10 lg:grid-cols-[2.5rem_1fr_1fr] lg:gap-x-14 lg:gap-y-0 lg:py-12"
              >
                <div className="pt-0.5 text-[13px] font-normal tabular-nums leading-none text-[#999999]">{index + 1}</div>
                <div className="min-w-0 lg:col-start-2">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#888888]">The problem</p>
                  <h3 className="mt-2 text-base font-bold leading-snug text-[#333333] md:text-[17px]">{row.problemTitle}</h3>
                  <p className="mt-3 text-[15px] font-light leading-relaxed text-[#666666]">{row.problemBody}</p>
                </div>
                <div className="col-span-2 col-start-1 min-w-0 lg:col-span-1 lg:col-start-3">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#888888]">The Solution</p>
                  <h3 className="mt-2 text-base font-bold leading-snug md:text-[17px]" style={{ color: SOLUTION_TITLE_GREEN }}>
                    {row.solutionTitle}
                  </h3>
                  <p className="mt-3 text-[15px] font-light leading-relaxed text-[#666666]">{row.solutionBody}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="px-4 py-14 md:px-8 md:py-16 lg:px-12 lg:py-20"
        style={{ backgroundColor: RESULTS_SECTION_BG }}
        aria-labelledby="ai-platform-results-heading"
      >
        <div className="mx-auto max-w-[1240px] font-instrument-sans">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="rounded-full bg-white px-4 py-2 text-[12px] font-bold tracking-wide text-[#0f0814]">The Results</p>
            <p className="flex items-center gap-2 text-[13px] font-medium" style={{ color: RESULTS_MUTED }}>
              <Lock className="size-3.5 shrink-0 opacity-90" strokeWidth={2} aria-hidden />
              <span>Screens under NDA</span>
            </p>
          </div>

          <div className="mt-10 flex flex-col gap-8 lg:mt-12 lg:flex-row lg:items-start lg:justify-between lg:gap-16">
            <div className="min-w-0 max-w-[720px]">
              <h2
                id="ai-platform-results-heading"
                className="text-[clamp(1.75rem,3.5vw,2.5rem)] font-normal leading-[1.12] tracking-[-0.02em] text-white"
              >
                A redesign that the team actually uses.
              </h2>
            </div>
            <p className="max-w-xl text-[15px] font-normal leading-relaxed lg:max-w-[440px] lg:pt-1" style={{ color: RESULTS_BODY_TEXT }}>
              This was a full redesign — no before-and-after traffic numbers, no conversion data. What changed was how the
              product felt to use, and whether the team believed in it.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-5">
            {resultsCards.map((card) => (
              <article
                key={card.title}
                className="flex flex-col items-start gap-4 rounded-2xl px-5 py-6 md:px-6 md:py-7"
                style={{ backgroundColor: RESULTS_CARD_BG }}
              >
                <div className="h-2.5 w-2.5 shrink-0 rounded-[1px] bg-white" aria-hidden />
                <h3 className="text-base font-normal leading-snug text-white md:text-[17px]">{card.title}</h3>
                <p className="text-[15px] font-normal leading-relaxed" style={{ color: RESULTS_BODY_TEXT }}>
                  {card.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
