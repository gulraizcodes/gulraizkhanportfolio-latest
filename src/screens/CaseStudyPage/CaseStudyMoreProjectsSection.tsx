import { Link } from "react-router-dom";

import {
  getPortfolioCaseStudyCards,
  PROJECT_SHOWCASE_BY_CARD_ID,
} from "../../data/caseStudies";

type Props = {
  /** Portfolio card ids to omit so the open case study never repeats in this grid. */
  excludeCaseStudyIds: number[];
};

/**
 * Compact project cards (same content cues as the homepage showcase) for the bottom of case study pages.
 */
export function CaseStudyMoreProjectsSection({
  excludeCaseStudyIds,
}: Props): JSX.Element {
  const excluded = new Set(
    excludeCaseStudyIds.map((id) => Number(id)).filter((n) => Number.isFinite(n)),
  );
  const cards = getPortfolioCaseStudyCards().filter((c) => !excluded.has(Number(c.id)));

  if (cards.length === 0) {
    return <></>;
  }

  return (
    <section
      className="w-full border-t border-[hsl(var(--border))] bg-background py-12 md:py-16 lg:py-20"
      aria-labelledby="case-study-more-projects-heading"
    >
      <div className="container px-4 sm:px-6 lg:px-0">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-8 md:gap-10">
          <div className="flex flex-col gap-3">
            <div className="inline-flex items-center gap-2.5">
              <img
                className="h-5 w-5"
                alt=""
                src="/images/component_svg.svg"
                aria-hidden
              />
              <span className="[font-family:'Geist',Helvetica] text-sm font-medium text-[#666666]">
                PORTFOLIO
              </span>
            </div>
            <h2
              id="case-study-more-projects-heading"
              className="[font-family:'Geist',Helvetica] text-2xl font-semibold tracking-[-0.02em] text-[#333333] md:text-[28px] lg:text-[32px]"
            >
              See more projects
            </h2>
            <p className="max-w-2xl text-base leading-relaxed text-[#666666]">
              Other work in transport, security, AI, e‑commerce, and food tech with the same rigor as the case study you
              just read.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {cards.map((card) => {
              const showcaseSrc = PROJECT_SHOWCASE_BY_CARD_ID[card.id];
              return (
                <Link
                  key={card.id}
                  to={`/case-study/${card.id}`}
                  aria-label={`View case study: ${card.title}`}
                  className="flex h-full min-h-0 flex-col rounded-2xl bg-[#f5f5f5] p-5 text-left shadow-[0px_2px_12px_rgba(0,0,0,0.06)] no-underline outline-none transition-[box-shadow,opacity] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background hover:shadow-[0px_4px_16px_rgba(0,0,0,0.09)] sm:p-6 [font-family:'Geist',Helvetica] text-[#36373a]"
                >
                  <div className="flex flex-col gap-5">
                    <div className="flex items-center justify-between gap-3">
                      {card.logoText ? (
                        <span className="shrink-0 text-[22px] font-semibold leading-none tracking-[-0.04em] text-[#2f2f2f] sm:text-[26px]">
                          {card.logoText}
                        </span>
                      ) : (
                        <img
                          className="h-auto w-[120px] shrink-0 object-contain sm:w-[135px]"
                          alt=""
                          src={card.logo}
                        />
                      )}
                      <div className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#efefef] px-2.5 py-1.5 shadow-[0px_2px_4px_rgba(0,0,0,0.06)] sm:px-3 sm:py-2">
                        <img
                          src="/images/icons/web-desktop.svg"
                          alt=""
                          className="h-3.5 w-3.5"
                          aria-hidden
                        />
                        <span className="text-xs font-medium leading-4 text-[#4d4d4d] sm:text-sm">Web</span>
                        {card.platforms.includes("Mobile") && (
                          <>
                            <span className="text-xs text-[#787878]">•</span>
                            <img
                              src="/images/icons/mobile.svg"
                              alt=""
                              className="h-3.5 w-3.5"
                              aria-hidden
                            />
                            <span className="text-xs font-medium leading-4 text-[#4d4d4d] sm:text-sm">Mobile</span>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <h3 className="h-full text-lg font-medium leading-[1.25] tracking-[-0.02em] text-[#333333] sm:text-xl">
                        {card.title}
                      </h3>
                      <p className="text-sm font-medium leading-7 tracking-[-0.04em] text-[#666666] sm:text-[15px] md:text-base">
                        {card.description}
                      </p>
                    </div>
                  </div>

                  {showcaseSrc ? (
                    <div className="mt-5 min-h-0 flex-1">
                      <img
                        className="h-[200px] w-full rounded-2xl object-cover sm:h-[220px] lg:h-[240px]"
                        alt=""
                        src={showcaseSrc}
                      />
                    </div>
                  ) : null}

                  <span className="mt-5 inline-flex w-fit items-center justify-center rounded-lg border border-solid border-[#dfdfb8] bg-[linear-gradient(180deg,rgba(247,247,237,1)_0%,rgba(240,240,221,1)_100%)] px-4 py-2.5 text-sm font-bold text-black shadow-shadow-xs sm:px-5 sm:py-3">
                    VIEW CASE STUDY
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
