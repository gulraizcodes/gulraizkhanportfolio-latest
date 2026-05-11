import { Lock } from "lucide-react";

const BG = "#1a0b1c";
const CARD_BG = "rgba(255,255,255,0.06)";
const ACCENT = "#c9b8e8";
const TOP_LABEL = "rgba(255,255,255,0.75)";
const MUTED = "rgba(255,255,255,0.55)";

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

export function SavariCaseStudyHero(): JSX.Element {
  return (
    <section
      className="px-4 pb-14 pt-10 md:px-8 md:pb-16 md:pt-12 lg:px-12 lg:pb-20 lg:pt-14"
      style={{ backgroundColor: BG }}
    >
      <div className="mx-auto max-w-[1240px]">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 md:mb-12">
          <p className="text-[13px] font-medium" style={{ color: TOP_LABEL }}>
            Case Study
          </p>
          <p className="flex items-center gap-2 text-[13px] font-medium text-white">
            <Lock className="size-3.5 shrink-0 opacity-90" strokeWidth={2} aria-hidden />
            <span>Screens under NDA</span>
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.65fr)_minmax(260px,1fr)] lg:gap-14 xl:gap-20">
          <div className="min-w-0">
            <h1 className="text-balance text-[clamp(1.75rem,4vw,2.75rem)] font-normal leading-[1.12] tracking-tight">
              <span style={{ color: ACCENT }}>AI-Powered </span>
              <span className="text-white">Detection </span>
              <span style={{ color: ACCENT }}>Engineering </span>
              <span className="text-white">Platform</span>
            </h1>
            <p className="mt-6 max-w-xl text-[15px] font-light leading-[1.65] text-white md:text-base">
              A platform that helps security teams ensure their threat detection systems actually work, continuously,
              automatically, and at scale.
            </p>
            <p className="mt-8 text-sm font-medium" style={{ color: MUTED }}>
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
                <p className="text-[11px] font-medium uppercase tracking-[0.12em]" style={{ color: MUTED }}>
                  {row.label}
                </p>
                <p className="mt-2 text-[15px] font-normal leading-snug text-white md:text-base">{row.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
