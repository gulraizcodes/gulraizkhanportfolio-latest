import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  getCaseStudyById,
  PROJECT_SHOWCASE_BY_CARD_ID,
} from "../../data/caseStudies";
import { EasyChefProHeroFrame } from "./EasyChefProHeroFrame";
import { JalsaaCaseStudy } from "./JalsaaCaseStudy";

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

  if (study.id === 1) {
    return (
      <div className="min-h-screen w-full bg-background font-geist text-[#36373a]">
        <header className="sticky top-0 z-[10] flex w-full items-center justify-center border-b border-[hsl(var(--border))] bg-background py-4 md:py-6">
          <div className="container flex items-center justify-between gap-4 px-4 lg:px-0">
            <button
              type="button"
              onClick={() => navigate("/")}
              className="rounded-lg px-3 py-2 text-sm font-medium text-foreground hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              ← Back to portfolio
            </button>
            <button
              type="button"
              aria-label="Go to home"
              onClick={() => navigate("/")}
              className="relative h-[35.33px] w-[36.42px] shrink-0 cursor-pointer border-0 bg-[url(/src/images/logo_main.svg)] bg-[length:100%_100%] bg-center bg-no-repeat p-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            />
          </div>
        </header>

        <JalsaaCaseStudy />

        <div className="flex justify-center border-t border-[hsl(var(--border))] bg-background px-4 py-6">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="rounded-lg border border-solid border-[#dfdfb8] bg-[linear-gradient(180deg,rgba(247,247,237,1)_0%,rgba(240,240,221,1)_100%)] px-5 py-3 text-sm font-semibold text-[#292929] shadow-shadow-xs hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            View more projects
          </button>
        </div>
      </div>
    );
  }

  if (study.id === 5) {
    return (
      <div className="min-h-screen w-full bg-background [font-family:'Geist',Helvetica] text-[#36373a]">
        <header className="sticky top-0 z-[10] flex w-full items-center justify-center border-b border-[hsl(var(--border))] bg-background py-4 md:py-6">
          <div className="container flex items-center justify-between gap-4 px-4 lg:px-0">
            <button
              type="button"
              onClick={() => navigate("/")}
              className="rounded-lg px-3 py-2 text-sm font-medium text-foreground hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              ← Back to portfolio
            </button>
            <button
              type="button"
              aria-label="Go to home"
              onClick={() => navigate("/")}
              className="relative h-[35.33px] w-[36.42px] shrink-0 cursor-pointer border-0 bg-[url(/src/images/logo_main.svg)] bg-[length:100%_100%] bg-center bg-no-repeat p-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            />
          </div>
        </header>

        <div className="w-full overflow-x-auto bg-white">
          <div className="mx-auto flex min-h-[min(100vh,1080px)] min-w-[1400px] justify-center">
            <EasyChefProHeroFrame />
          </div>
        </div>

        <div className="flex justify-center border-t border-[hsl(var(--border))] bg-background px-4 py-6">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="rounded-lg border border-solid border-[#dfdfb8] bg-[linear-gradient(180deg,rgba(247,247,237,1)_0%,rgba(240,240,221,1)_100%)] px-5 py-3 text-sm font-semibold text-[#292929] shadow-shadow-xs hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            View more projects
          </button>
        </div>
      </div>
    );
  }

  const showcaseSrc = PROJECT_SHOWCASE_BY_CARD_ID[study.id];

  return (
    <div className="min-h-screen w-full bg-background [font-family:'Geist',Helvetica] text-[#36373a]">
      <header className="sticky top-0 z-[10] flex w-full items-center justify-center border-b border-[hsl(var(--border))] bg-background py-4 md:py-6">
        <div className="container flex items-center justify-between gap-4 px-4 lg:px-0">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="rounded-lg px-3 py-2 text-sm font-medium text-foreground hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            ← Back to portfolio
          </button>
          <button
            type="button"
            aria-label="Go to home"
            onClick={() => navigate("/")}
            className="relative h-[35.33px] w-[36.42px] shrink-0 cursor-pointer border-0 bg-[url(/src/images/logo_main.svg)] bg-[length:100%_100%] bg-center bg-no-repeat p-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          />
        </div>
      </header>

      <main className="mx-auto w-full max-w-[920px] px-5 py-10 sm:px-6 md:py-14 lg:px-8">
        <div className="flex flex-col gap-8 md:gap-10">
          <div className="flex flex-wrap items-start justify-between gap-6">
            {study.logoText ? (
              <span className="font-semibold text-[#2f2f2f] text-3xl tracking-[-0.04em]">
                {study.logoText}
              </span>
            ) : (
              <img
                className="h-auto w-[135.59px] shrink-0 object-contain"
                alt=""
                src={study.logo}
              />
            )}
          </div>

          <div className="flex flex-col gap-4">
            <p className="text-sm font-medium uppercase tracking-wide text-[#666666]">
              Case study
            </p>
            <h1 className="text-[28px] font-medium leading-[1.15] tracking-[-0.02em] text-[#333333] md:text-[36px] lg:text-[40px]">
              {study.title}
            </h1>
            <p className="text-base font-medium leading-7 tracking-[-0.04em] text-[#666666] md:text-lg">
              {study.description}
            </p>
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
              className="w-full rounded-2xl object-cover shadow-[0px_2px_12px_rgba(0,0,0,0.06)] max-h-[520px]"
              alt={`${study.title} showcase`}
              src={showcaseSrc}
            />
          ) : null}

          <div className="flex justify-start pb-8">
            <button
              type="button"
              onClick={() => navigate("/")}
              className="rounded-lg border border-solid border-[#dfdfb8] bg-[linear-gradient(180deg,rgba(247,247,237,1)_0%,rgba(240,240,221,1)_100%)] px-5 py-3 text-sm font-semibold text-[#292929] shadow-shadow-xs hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              View more projects
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};
