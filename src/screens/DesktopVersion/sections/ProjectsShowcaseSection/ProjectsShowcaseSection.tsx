import { useNavigate } from "react-router-dom";
import { Button } from "../../../../components/ui/button";
import {
  CASE_STUDY_TAG_ICONS,
  getCaseStudyCards,
  PROJECT_SHOWCASE_BY_CARD_ID,
} from "../../../../data/caseStudies";
import { navItemMap } from "../../DesktopVersion";
import { SectionAnimationWrapper } from "../../../../components/AnimatedContent/SectionAnimationWrapper";

export const ProjectsShowcaseSection = (): JSX.Element => {
  const navigate = useNavigate();
  const caseStudyCards = getCaseStudyCards();

  return (
    <section
      className="bg-[#0c5038] w-full mx-auto py-12 md:py-16 lg:py-[120px] scroll-mt-10"
      id={navItemMap.CASE_STUDIES}
    >
      <div className="w-full container px-5 sm:px-6 lg:px-0">
        <SectionAnimationWrapper>
          <div className="flex flex-col items-start gap-6 md:gap-9 w-full">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 w-full">
              <div className="flex flex-col items-start gap-4">
                <div className="flex items-center gap-2.5">
                  <img
                    className="w-5 h-5"
                    alt="Frame"
                    src="/src/images/component_svg.svg"
                  />
                  <span className="text-[#f7f7f7] [font-family:'Geist',Helvetica] font-medium text-base">
                    PROJECTS
                  </span>
                </div>

                <h2 className="text-[24px] md:text-[28px] lg:text-[32px] tracking-[-0.48px] md:tracking-[-0.56px] lg:tracking-[-0.64px] [font-family:'Geist',Helvetica]">
                  <span className="font-light text-[#f7f7f7] tracking-[-0.20px] leading-[0.1px]">
                    PROJECTS THAT HELPED TEAMS
                    <br />
                  </span>
                  <span className="font-semibold text-[#f7f7f7] tracking-[-0.20px] leading-[41.6px]">
                    LAUNCH, GROW, AND SHIP FASTER.
                  </span>
                </h2>
              </div>

              <Button className="w-full lg:w-auto h-[48px] px-4 md:px-5 py-3 rounded-lg border border-solid border-[#dfdfb8] shadow-shadow-xs bg-[linear-gradient(180deg,rgba(247,247,237,1)_0%,rgba(240,240,221,1)_100%)] text-[#292929] [font-family:'Geist',Helvetica] font-semibold text-sm md:text-base leading-6">
                BOOK A 30 MIN FREE STARTEGY CALL
              </Button>
            </div>

            <div className="w-full flex flex-col gap-4">
              {caseStudyCards.map((card) => (
                <div
                  key={card.id}
                  className={`w-full max-w-[1240px] mx-auto rounded-2xl bg-[#f5f5f5] px-5 py-6 sm:px-6 md:px-8 md:py-8 lg:px-12 lg:py-12 sticky top-24 h-fit shadow-[0px_2px_12px_rgba(0,0,0,0.06)] ${
                    card.id > 1 ? "mt-8 md:mt-10 lg:mt-12" : ""
                  }`}
                  style={{
                    zIndex: card.id,
                  }}
                >
                  <div className="flex flex-col lg:flex-row justify-end items-start gap-8 lg:gap-8 w-full h-fit [grid-template-columns:repeat(2,1fr)] [grid-template-rows:repeat(1,1fr)] [font-family:'Geist',Helvetica] text-[#36373a]">
                    <div className="flex flex-col gap-6 w-full md:max-w-[532px] lg:max-w-none lg:pt-2">
                      <div className="flex items-center justify-between gap-4">
                        {card.logoText ? (
                          <span className="[font-family:'Geist',Helvetica] font-semibold text-[#2f2f2f] text-[30px] leading-none tracking-[-0.04em]">
                            {card.logoText}
                          </span>
                        ) : (
                          <img
                            className="w-[135.59px] h-auto object-contain shrink-0"
                            alt="Project logo"
                            src={card.logo}
                          />
                        )}
                        <div className="inline-flex items-center gap-2 rounded-lg bg-[#efefef] px-3 py-2 shadow-[0px_2px_4px_rgba(0,0,0,0.06)]">
                          <img
                            src="/src/images/icons/web-desktop.svg"
                            alt=""
                            className="w-3.5 h-3.5"
                            aria-hidden="true"
                          />
                          <span className="text-[#4d4d4d] [font-family:'Geist',Helvetica] font-medium text-xs md:text-sm leading-4">
                            Web
                          </span>
                          {card.platforms.includes("Mobile") && (
                            <>
                              <span className="text-[#787878] text-xs">•</span>
                              <img
                                src="/src/images/icons/mobile.svg"
                                alt=""
                                className="w-3.5 h-3.5"
                                aria-hidden="true"
                              />
                              <span className="text-[#4d4d4d] [font-family:'Geist',Helvetica] font-medium text-xs md:text-sm leading-4">
                                Mobile
                              </span>
                            </>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        {card.tags.map((tag, tagIndex) => (
                          <div key={`${card.id}-${tag}`} className="inline-flex items-center gap-3">
                            <span className="inline-flex items-center gap-2 rounded-lg bg-[#f7f7f7] px-3 py-2 shadow-[0px_2px_4px_rgba(0,0,0,0.1)] [font-family:'Geist',Helvetica] font-medium text-sm tracking-[-0.04em] text-[#4d4d4d]">
                              {CASE_STUDY_TAG_ICONS[tag] && (
                                <img
                                  src={CASE_STUDY_TAG_ICONS[tag]}
                                  alt=""
                                  className="h-4 w-4"
                                  aria-hidden="true"
                                />
                              )}
                              {tag}
                            </span>
                            {tagIndex === 0 && (
                              <img
                                src="/src/images/icons/dash.svg"
                                alt=""
                                className="h-4 w-4"
                                aria-hidden="true"
                              />
                            )}
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-col gap-3">
                        <h3 className="[font-family:'Geist',Helvetica] font-medium text-[#333333] text-[26px] md:text-[30px] lg:text-[32px] leading-[1.2] lg:w-[407px]">
                          {card.title}
                        </h3>
                        <p className="[font-family:'Geist',Helvetica] font-medium text-[#666666] text-[16px] tracking-[-0.04em] leading-7">
                          {card.description}
                        </p>
                      </div>

                      <div className="grid grid-cols-3 gap-4 pt-1 max-w-[420px]">
                        {card.stats.map((stat) => (
                          <div className="flex flex-col gap-1" key={`${card.id}-${stat.label}`}>
                            <span className="[font-family:'Geist',Helvetica] font-medium text-[#4d4d4d] text-[16px]">
                              {stat.label}
                            </span>
                            <span className="[font-family:'Geist',Helvetica] font-semibold text-[#333333] text-base leading-6">
                              {stat.value}
                            </span>
                          </div>
                        ))}
                      </div>

                      <Button
                        type="button"
                        className="w-fit px-5 py-3 h-auto rounded-lg border border-solid border-[#dfdfb8] shadow-shadow-xs bg-[linear-gradient(180deg,rgba(247,247,237,1)_0%,rgba(240,240,221,1)_100%)] text-black font-bold"
                        onClick={() => navigate(`/case-study/${card.id}`)}
                      >
                        VIEW CASE STUDY
                      </Button>
                    </div>

                    {PROJECT_SHOWCASE_BY_CARD_ID[card.id] ? (
                      <img
                        className="w-full max-w-[580px] h-[320px] md:h-[400px] lg:h-[461px] lg:w-[580px] lg:flex-shrink-0 rounded-2xl object-cover mx-auto"
                        alt="Project showcase"
                        src={PROJECT_SHOWCASE_BY_CARD_ID[card.id]}
                      />
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </SectionAnimationWrapper>
      </div>
    </section>
  );
};
