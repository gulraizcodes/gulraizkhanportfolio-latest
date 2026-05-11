/** Savari case study — hero: wordmark, headline, project metadata, hero visual, stat strip. */

const ACCENT_RED = "#D62828";
const STAT_CARD_BG = "#F3EFE6";
const HERO_IMAGE = "/images/case-study-images/savari/heading-background.png";
const HERO_FALLBACK_SVG = "/images/case-study-images/savari/savari-hero-bg.svg";

const metaRows: { label: string; value: string }[] = [
  { label: "Product Stage", value: "Full Product" },
  { label: "Industry", value: "Transport Tech" },
  { label: "Platform", value: "Web App" },
  { label: "Market", value: "B2B SaaS" },
  { label: "Target Market", value: "Operator, Dispatcher, Admin" },
];

const statCards: { label: string; value: string; caption: string }[] = [
  { label: "Companies live", value: "300+", caption: "Worldwide adoption" },
  { label: "Go live time", value: "Days", caption: "Avg. onboarding" },
  { label: "Quoting speed", value: "80%", caption: "Faster than before" },
  { label: "Data loss", value: "Zero", caption: "Since launch" },
];

const SAVARI_LOGO_SRC = "/images/logo/Savari.svg";

export function SavariCaseStudyHero(): JSX.Element {
  return (
    <section className="bg-white px-4 pb-20 pt-10 md:px-8 md:pb-24 md:pt-12 lg:px-12 lg:pb-28 lg:pt-14">
      <div className="mx-auto max-w-[1240px]">
        <div className="mb-10 flex items-center md:mb-12">
          <div className="aspect-[118/33] w-[148px] shrink-0 md:w-[168px]">
            <img className="h-full w-full object-contain object-left" src={SAVARI_LOGO_SRC} alt="Savari" />
          </div>
        </div>

        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(220px,280px)] lg:items-start lg:gap-16 xl:gap-24">
          <div className="min-w-0">
            <h1 className="text-balance text-[26px] font-bold leading-[1.12] tracking-[-0.02em] text-[#1a1a1a] md:text-[32px] md:leading-[1.1] lg:text-[38px] xl:text-[40px]">
              80% Faster. Zero Data Loss. 300+ Companies. How We Redesigned Savari End To End.
            </h1>
            <p className="mt-5 max-w-[52rem] text-[15px] font-normal leading-[1.55] text-[#5a5a5a] md:mt-6 md:text-base md:leading-[1.6]">
              We Redesigned Savari End-To-End — From Broken Spreadsheets And WhatsApp Groups To A Single Platform Trusted
              By 300+ Transport Companies Worldwide.
            </p>
          </div>

          <dl className="grid min-w-0 gap-5 border-t border-[#E8E8E8] pt-8 lg:border-t-0 lg:pt-0">
            {metaRows.map((row) => (
              <div key={row.label}>
                <dt className="text-[13px] font-bold leading-tight text-[#1a1a1a]">{row.label}</dt>
                <dd className="mt-1 text-[13px] font-normal leading-snug text-[#1a1a1a] md:text-[14px]">{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mt-12 md:mt-14 lg:mt-16">
          <div className="relative min-h-[260px] overflow-hidden rounded-[20px] bg-[#E8EEF4] md:min-h-[320px] md:rounded-[28px] lg:min-h-[380px] lg:rounded-[32px]">
            <img
              src={HERO_IMAGE}
              alt=""
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[center_60%] blur-[1.5px] [transform:scale(1.04)] md:blur-[2px]"
              onError={(e) => {
                const el = e.currentTarget;
                if (el.dataset.fallbackApplied !== "1") {
                  el.dataset.fallbackApplied = "1";
                  el.src = HERO_FALLBACK_SVG;
                  el.className =
                    "pointer-events-none absolute inset-0 h-full w-full object-cover object-center blur-0 [transform:scale(1)]";
                }
              }}
            />
            <div
              className="absolute inset-0 opacity-0 bg-gradient-to-b from-white from-10% via-white/88 to-white/35 md:from-15%"
              aria-hidden
            />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-white/90 to-transparent" aria-hidden />
          </div>

          <div className="relative z-[1] -mt-14 grid grid-cols-2 gap-3 px-0 sm:px-1 md:-mt-[4.5rem] md:gap-4 lg:-mt-20 lg:grid-cols-4 lg:gap-5">
            {statCards.map((card) => (
              <div
                key={card.label}
                className="rounded-[14px] px-4 py-4 shadow-[0_1px_3px_rgba(0,0,0,0.06)] md:rounded-2xl md:px-5 md:py-5"
                style={{ backgroundColor: STAT_CARD_BG }}
              >
                <p className="text-[10px] font-semibold uppercase leading-tight tracking-[0.12em] text-[#6b6b6b] md:text-[11px]">
                  {card.label}
                </p>
                <p
                  className="mt-2 text-[26px] font-bold leading-none tracking-tight md:text-[30px] lg:text-[32px]"
                  style={{ color: ACCENT_RED }}
                >
                  {card.value}
                </p>
                <p className="mt-2 text-[11px] font-normal leading-snug text-[#6b6b6b] md:text-xs">{card.caption}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
