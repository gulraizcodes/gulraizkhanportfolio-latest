import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { CaseStudyCard } from "../../data/caseStudies";
import {
  AI_PLATFORM_CASE_STUDY_CARD_ID,
  DETECTION_ENGINEERING_CASE_STUDY_CARD_ID,
  EASYCHEF_CASE_STUDY_CARD_ID,
  getCaseStudyById,
  JAMES_ROAD_CASE_STUDY_CARD_ID,
  PROJECT_SHOWCASE_BY_CARD_ID,
  SAVARI_CASE_STUDY_CARD_ID,
} from "../../data/caseStudies";
import { Button } from "../../components/ui/button";
import { ContactFormSection } from "../DesktopVersion/sections/ContactFormSection";
import { FooterSection } from "../DesktopVersion/sections/FooterSection";
import { CaseStudyBackToMainSection } from "./CaseStudyBackToMainSection";
import { CaseStudyMoreProjectsSection } from "./CaseStudyMoreProjectsSection";
import { JalsaaCaseStudy } from "./JalsaaCaseStudy";
import {
  SavariCaseStudyHero,
  SavariClosingThought,
  SavariDesignPrinciplePersonas,
  SavariInformationArchitecture,
  SavariResultsAndNext,
  SavariScreenShowcases,
} from "./SavariCaseStudy";
import { AiPlatformCaseStudyOpening } from "./AiPlatformCaseStudyOpening";
import { DetectionEngineeringCaseStudyMain } from "./DetectionEngineeringCaseStudyMain";
import { JamesRoadCaseStudy } from "./JamesRoadCaseStudy/JamesRoadCaseStudy";

function CaseStudyDefaultMainBody({ study }: { study: CaseStudyCard }): JSX.Element {
  const showcaseSrc = PROJECT_SHOWCASE_BY_CARD_ID[study.id];
  const isBeautyCaseStudy = study.id === 4;

  return (
    <main
      className={`mx-auto w-full max-w-[920px] px-5 py-10 sm:px-6 md:py-14 lg:px-8 ${
        isBeautyCaseStudy
          ? "bg-[#1A1410] text-[#918D89] [font-family:'Geist',Helvetica] rounded-2xl"
          : ""
      }`}
    >
      <div className="flex flex-col gap-8 md:gap-10">
        <div className="flex flex-wrap items-start justify-between gap-6">
          {study.logoText ? (
            <span
              className={`text-3xl font-semibold tracking-[-0.04em] ${
                isBeautyCaseStudy ? "text-[#C4956A]" : "text-[#2f2f2f]"
              }`}
            >
              {study.logoText}
            </span>
          ) : (
            <div className="aspect-[118/33] w-[135.59px] shrink-0">
              <img className="h-full w-full object-contain object-left" alt="" src={study.logo} />
            </div>
          )}
        </div>

        <div className="flex flex-col gap-4">
          <p className={`text-sm font-medium uppercase tracking-wide ${isBeautyCaseStudy ? "text-[#C4956A]" : "text-[#666666]"}`}>
            Case study
          </p>
          <h1
            className={`text-[28px] font-medium leading-[1.15] tracking-[-0.02em] md:text-[36px] lg:text-[40px] ${
              isBeautyCaseStudy ? "text-[#C4956A]" : "text-[#333333]"
            }`}
          >
            {study.title}
          </h1>
          <p className={`text-base font-medium leading-7 tracking-[-0.04em] md:text-lg ${isBeautyCaseStudy ? "text-[#918D89]" : "text-[#666666]"}`}>
            {study.description}
          </p>
        </div>

        <div className={`grid grid-cols-3 gap-4 border-y py-8 ${isBeautyCaseStudy ? "border-[#3A322C]" : "border-[#e5e5e5]"}`}>
          {study.stats.map((stat) => (
            <div className="flex flex-col gap-1" key={`case-${study.id}-${stat.label}`}>
              <span className={`text-sm font-medium ${isBeautyCaseStudy ? "text-[#918D89]" : "text-[#4d4d4d]"}`}>{stat.label}</span>
              <span className={`text-lg font-semibold ${isBeautyCaseStudy ? "text-[#C4956A]" : "text-[#333333]"}`}>{stat.value}</span>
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

export const CaseStudyPage = (): JSX.Element => {
  const { caseStudyId } = useParams();
  const navigate = useNavigate();
  const id = Number(caseStudyId);
  const study = Number.isFinite(id) ? getCaseStudyById(id) : undefined;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [caseStudyId]);

  useEffect(() => {
    if (!study) {
      navigate("/", { replace: true });
    }
  }, [study, navigate]);

  if (!study) {
    return null;
  }

  const navItems = ["Services", "Case Studies", "Testimonials", "Who I Work With", "Pricing"];

  const generalHeader = (
    <header className="sticky top-0 z-[10] flex w-full items-center justify-center border-b border-[hsl(var(--border))] bg-background py-4 md:py-6 lg:py-4">
      <div className="container flex w-full items-center justify-between px-4 lg:px-0">
        <button
          type="button"
          aria-label="Go to home"
          onClick={() => navigate("/")}
          className="relative h-[35.33px] w-[36.42px] shrink-0 cursor-pointer rounded-sm border-0 bg-[url(/src/images/logo_main.svg)] bg-[length:100%_100%] bg-center bg-no-repeat p-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        />

        <div className="hidden items-center gap-16 lg:flex">
          <nav className="flex items-center gap-6">
            {navItems.map((label) => (
              <Button
                key={label}
                type="button"
                variant="ghost"
                className="px-1"
                onClick={() => navigate("/")}
              >
                <span className="[font-family:'Geist',Helvetica] text-base font-normal text-foreground">{label}</span>
              </Button>
            ))}
          </nav>

          <div className="flex items-center gap-8">
            <Button
              type="button"
              onClick={() => navigate("/")}
              className="rounded-lg border border-solid border-[#dfdfb8] bg-[linear-gradient(180deg,rgba(247,247,237,1)_0%,rgba(240,240,221,1)_100%)] px-5 shadow-shadow-xs"
            >
              <span className="[font-family:'Geist',Helvetica] text-base font-bold leading-6 text-[#292929]">
                HIRE ME
              </span>
            </Button>
          </div>
        </div>

        <div className="flex items-center gap-4 lg:hidden">
          <Button
            type="button"
            onClick={() => navigate("/")}
            className="rounded-lg border border-solid border-[#dfdfb8] bg-[linear-gradient(180deg,rgba(247,247,237,1)_0%,rgba(240,240,221,1)_100%)] px-3 shadow-shadow-xs"
          >
            <span className="[font-family:'Geist',Helvetica] text-sm font-bold leading-5 text-[#292929]">HIRE ME</span>
          </Button>
        </div>
      </div>
    </header>
  );

  if (study.id === SAVARI_CASE_STUDY_CARD_ID) {
    return (
      <div className="min-h-screen w-full bg-background font-geist text-[#36373a]">
        {generalHeader}

        <CaseStudyBackToMainSection />
        <SavariCaseStudyHero />

        <SavariDesignPrinciplePersonas />

        <SavariInformationArchitecture />

        <SavariScreenShowcases />

        <SavariResultsAndNext />

        <SavariClosingThought />

        <CaseStudyMoreProjectsSection excludeCaseStudyIds={[SAVARI_CASE_STUDY_CARD_ID]} />
        <ContactFormSection />
        <FooterSection />
      </div>
    );
  }

  if (study.id === 5) {
    return (
      <div className="min-h-screen w-full bg-background [font-family:'Geist',Helvetica] text-[#36373a]">
        {generalHeader}

        <JalsaaCaseStudy />

        <CaseStudyMoreProjectsSection excludeCaseStudyIds={[EASYCHEF_CASE_STUDY_CARD_ID]} />
        <ContactFormSection />
        <FooterSection />
      </div>
    );
  }

  if (study.id === JAMES_ROAD_CASE_STUDY_CARD_ID) {
    return (
      <div className="min-h-screen w-full bg-background [font-family:'Geist',Helvetica] text-[#36373a]">
        {generalHeader}

        <CaseStudyBackToMainSection />
        <JamesRoadCaseStudy />

        <CaseStudyMoreProjectsSection excludeCaseStudyIds={[JAMES_ROAD_CASE_STUDY_CARD_ID]} />
        <ContactFormSection />
        <FooterSection />
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-background [font-family:'Geist',Helvetica] text-[#36373a]">
      {generalHeader}

      {study.id === DETECTION_ENGINEERING_CASE_STUDY_CARD_ID ? (
        <>
          <CaseStudyBackToMainSection />
          <DetectionEngineeringCaseStudyMain study={study} />
        </>
      ) : study.id === AI_PLATFORM_CASE_STUDY_CARD_ID ? (
        <>
          <CaseStudyBackToMainSection />
          <AiPlatformCaseStudyOpening />
        </>
      ) : (
        <CaseStudyDefaultMainBody study={study} />
      )}

      <CaseStudyMoreProjectsSection excludeCaseStudyIds={[study.id]} />
      <ContactFormSection />
      <FooterSection />
    </div>
  );
};
