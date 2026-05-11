const ff = "[font-family:'Geist',Helvetica]";

type OutcomeCard = {
  variant: "dark" | "light";
  stat: string;
  subtitle: string;
  body: string;
};

const outcomeCards: OutcomeCard[] = [
  {
    variant: "dark",
    stat: "300+",
    subtitle: "Companies Onboarded",
    body: "Coach, minibus, taxi, private hire, corporate, shuttle, school and multi-depot operators worldwide.",
  },
  {
    variant: "light",
    stat: "80%",
    subtitle: "Faster Quote Preparation",
    body: "From 30–60 min manual Word documents to branded, calculated, sent in under 5 minutes.",
  },
  {
    variant: "dark",
    stat: "Days",
    subtitle: "Average go-live time",
    body: "Non-technical users, driver-owners, family fleets, needed zero training. It works the way operators think.",
  },
  {
    variant: "light",
    stat: "Zero",
    subtitle: "Data loss incidents",
    body: "The persistent save bar on every form eliminated the most painful failure in transport operations software.",
  },
];

type NextCard = {
  title: string;
  body: string;
};

const nextCards: NextCard[] = [
  {
    title: "Client booking portal",
    body: "Corporate clients repeat the same request cycle every week. A self-service portal where they can submit bookings, track job status, and view history removes the phone-email loop entirely.",
  },
  {
    title: "Analytics dashboard",
    body: "Revenue by job type, driver utilisation, fleet downtime, quote conversion rates. The data is all there. A reporting layer would help operators make decisions based on numbers rather than gut feel.",
  },
  {
    title: "Multi-depot management",
    body: "Operators running multiple locations need cross-depot scheduling, vehicle transfers, and depot-level reporting. The architecture supports it. The UX layer needs to follow.",
  },
];

function OutcomeStatCard({ card }: { card: OutcomeCard }): JSX.Element {
  const isDark = card.variant === "dark";
  return (
    <article
      className={`flex flex-col rounded-2xl p-6 md:p-7 ${
        isDark
          ? "bg-[#1a1a1a] text-white"
          : "border border-[#EEEEEE] bg-white text-[#1a1a1a] shadow-[0px_2px_12px_rgba(0,0,0,0.04)]"
      }`}
    >
      <p className={`text-[24px] font-normal leading-[24px] tracking-tight ${isDark ? "text-white" : "text-[#1a1a1a]"}`}>
        {card.stat}
      </p>
      <p className={`mt-3 text-[15px] font-semibold leading-snug md:text-base ${isDark ? "text-white/95" : "text-[#1a1a1a]"}`}>
        {card.subtitle}
      </p>
      <p className={`mt-3 text-sm leading-relaxed md:text-[15px] ${isDark ? "text-white/75" : "text-[#555555]"}`}>{card.body}</p>
    </article>
  );
}

export function SavariResultsAndNext(): JSX.Element {
  return (
    <div className={`w-full ${ff}`}>
      <section className="bg-[#F5F5F5]" aria-labelledby="savari-results-heading">
        <div className="mx-auto max-w-[1240px] px-6 py-14 md:px-10 md:py-16 lg:px-12 lg:py-20">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#888888] md:text-xs">Results &amp; Outcomes</p>
          <h2 id="savari-results-heading" className="mt-1 text-2xl leading-[32px] font-semibold tracking-[-0.03em] text-[#1a1a1a]">
            What Changed
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-5">
            {outcomeCards.map((c) => (
              <OutcomeStatCard key={c.subtitle} card={c} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#1a1a1a]" aria-labelledby="savari-next-heading">
        <div className="mx-auto max-w-[1240px] px-6 py-14 md:px-10 md:py-16 lg:px-12 lg:py-20">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#999999] md:text-xs">What&apos;s Next</p>
          <h2 id="savari-next-heading" className="mt-1 text-2xl leading-[32px] font-semibold tracking-[-0.03em] text-white">
            V2 Directions
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3 lg:mt-12 lg:gap-5">
            {nextCards.map((c) => (
              <article
                key={c.title}
                className="flex flex-col rounded-2xl border border-[#292929] bg-transparent p-6 md:p-7"
              >
                <h3 className="text-[15px] font-semibold leading-snug text-white md:text-base">{c.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#b3b3b3] md:text-[15px]">{c.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
