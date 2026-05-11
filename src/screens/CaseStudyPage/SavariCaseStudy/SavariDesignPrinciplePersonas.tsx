const ff = "[font-family:'Geist',Helvetica]";

type Persona = {
  title: string;
  subtitle: string;
  jobToBeDone: string;
  painPoints: string[];
  needs: string[];
  tags: string[];
};

const personas: Persona[] = [
  {
    title: "The Operator",
    subtitle: "Business owner / manager",
    jobToBeDone:
      "When I check in on the business, I need to see what's happening across all jobs, vehicles, and revenue — so I can feel confident nothing is falling through the cracks.",
    painPoints: [
      "No real-time visibility into running jobs",
      "Finds out about problems from drivers, not the system",
      "Compliance risk invisible until it becomes a crisis",
      "Revenue tracking requires manual spreadsheet work",
    ],
    needs: [
      "Live dashboard with business overview",
      "Fleet and compliance status at a glance",
      "No learning curve — uses it twice a day, briefly",
    ],
    tags: ["Dashboard KPIs", "Fleet Overview", "Tracking"],
  },
  {
    title: "The Dispatcher",
    subtitle: "Operations / scheduling",
    jobToBeDone:
      "When I have 20 jobs to assign before 8am, I need to see every driver, every gap, and every unassigned job on one screen — so I can make decisions in seconds, not minutes.",
    painPoints: [
      "WhatsApp threads make availability invisible",
      "No colour-coded job types — everything looks the same.",
      "Last-minute changes require calling multiple drivers",
      "Unassigned jobs get missed during busy periods",
    ],
    needs: [
      "Timeline view — driver rows, job chips, time axis",
      "Unassigned job queue always visible",
      "Colour-coded job types for instant pattern reading",
    ],
    tags: ["Timeline View", "Live Assignment", "Updates"],
  },
  {
    title: "The Admin",
    subtitle: "Office / quotes team",
    jobToBeDone:
      "When a client calls for a quote, I need to build a professional, accurate, multi-journey quote and send it in under 5 minutes — without making pricing mistakes or losing the work.",
    painPoints: [
      "Rebuilding every quote from scratch in Word",
      "VAT and multi-stop pricing done manually",
      "No customer history — searches old emails",
      "Losing work when tabs close or browsers crash",
    ],
    needs: [
      "Structured 2-tab form — Customer + Job Info",
      "VAT auto-calculated, PDF auto-generated",
      "Data never lost — persistent save state",
    ],
    tags: ["Quote builder", "Customer CRM", "PDF output"],
  },
];

function PersonaCard({ persona }: { persona: Persona }): JSX.Element {
  return (
    <article
      className={`flex flex-col gap-6 rounded-2xl bg-[#F5F5F5] p-6 md:p-8 ${ff}`}
    >
      <div>
        <h3 className="text-xl font-bold tracking-tight text-black md:text-[1.35rem]">{persona.title}</h3>
        <p className="mt-1 text-sm font-medium text-[#666666] md:text-[15px]">{persona.subtitle}</p>
      </div>

      <div className="rounded-xl border border-[#EEEEEE] bg-white p-4 md:p-5">
        <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#888888]">Job to be done</p>
        <p className="mt-3 text-sm leading-relaxed text-[#333333] md:text-[15px]">{persona.jobToBeDone}</p>
      </div>

      <div>
        <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#888888]">Pain points</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#444444] marker:text-[#333333] md:text-[15px]">
          {persona.painPoints.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </div>

      <div>
        <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#888888]">Needs</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#444444] marker:text-[#333333] md:text-[15px]">
          {persona.needs.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      </div>

      <div className="mt-auto flex flex-wrap gap-2 pt-1">
        {persona.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-[#E3F2FD] px-3 py-1.5 text-xs font-semibold text-[#1565C0] md:text-[13px]"
          >
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}

export function SavariDesignPrinciplePersonas(): JSX.Element {
  return (
    <div className={`w-full ${ff}`}>
      {/* Design principle — solid dark band */}
      <section
        className="bg-[#1a1a1a]"
        aria-labelledby="savari-design-principle-heading"
      >
        <div className="relative mx-auto max-w-[1240px] px-6 py-14 md:px-10 md:py-20 lg:px-12 lg:py-24">
          <span
            className="mb-6 block font-serif text-[clamp(4.5rem,14vw,7.5rem)] font-bold leading-none text-[#6B7280] md:mb-8"
            aria-hidden
          >
            &ldquo;
          </span>

          <div className="relative max-w-4xl">
            <h2
              id="savari-design-principle-heading"
              className="text-balance text-2xl font-bold leading-snug tracking-tight text-white md:text-3xl lg:text-[clamp(1.75rem,3.2vw,2.35rem)]"
            >
              Transport Operators Don&apos;t Want Powerful Software. They Want Software That Disappears, And Lets Them
              Run Their Business.
            </h2>
            <p className="mt-8 max-w-3xl text-[11px] font-bold uppercase leading-relaxed tracking-[0.2em] text-[#999999] md:text-xs">
              Design principle that drove every decision on this project
            </p>
          </div>
        </div>
      </section>

      {/* Personas */}
      <section className="bg-[#FAFAFA] py-14 md:py-16 lg:py-20" aria-labelledby="savari-personas-heading">
        <div className="mx-auto max-w-[1240px] px-6 md:px-10 lg:px-12">
          <p className="text-sm font-medium text-[#999999] md:text-[15px]">Personas</p>
          <h2
            id="savari-personas-heading"
            className="mt-1 text-2xl leading-[32px] font-semibold tracking-[-0.03em] text-[#1a1a1a]"
          >
            3 Distinct Users
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-7">
            {personas.map((p) => (
              <PersonaCard key={p.title} persona={p} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
