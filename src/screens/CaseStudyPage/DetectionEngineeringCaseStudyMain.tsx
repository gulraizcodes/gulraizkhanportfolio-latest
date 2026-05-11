import type { CaseStudyCard } from "../../data/caseStudies";
import { PROJECT_SHOWCASE_BY_CARD_ID } from "../../data/caseStudies";

/** Placeholder main body until a dedicated detection case study layout ships. */
export function DetectionEngineeringCaseStudyMain({ study }: { study: CaseStudyCard }): JSX.Element {
  const showcaseSrc = PROJECT_SHOWCASE_BY_CARD_ID[study.id];

  return (
    <main className="mx-auto w-full max-w-[920px] px-5 py-10 sm:px-6 md:py-14 lg:px-8">
      <div className="flex flex-col gap-8 md:gap-10">
        <div className="flex flex-wrap items-start justify-between gap-6">
          {study.logoText ? (
            <span className="text-3xl font-semibold tracking-[-0.04em] text-[#2f2f2f]">{study.logoText}</span>
          ) : (
            <div className="aspect-[118/33] w-[135.59px] shrink-0">
              <img className="h-full w-full object-contain object-left" alt="" src={study.logo} />
            </div>
          )}
        </div>

        <div className="flex flex-col gap-4">
          <h1 className="text-[28px] font-medium leading-[1.15] tracking-[-0.02em] text-[#333333] md:text-[36px] lg:text-[40px]">
            {study.title}
          </h1>
          <p className="text-base font-medium leading-7 tracking-[-0.04em] text-[#666666] md:text-lg">{study.description}</p>
        </div>

        <div className="grid grid-cols-3 gap-4 border-y border-[#e5e5e5] py-8">
          {study.stats.map((stat) => (
            <div className="flex flex-col gap-1" key={`case-${study.id}-${stat.label}`}>
              <span className="text-sm font-medium text-[#4d4d4d]">{stat.label}</span>
              <span className="text-lg font-semibold text-[#333333]">{stat.value}</span>
            </div>
          ))}
        </div>

        {showcaseSrc ? (
          <img
            className="max-h-[520px] w-full rounded-2xl object-cover shadow-[0px_2px_12px_rgba(0,0,0,0.06)]"
            alt={`${study.title} showcase`}
            src={showcaseSrc}
          />
        ) : null}
      </div>
    </main>
  );
}
