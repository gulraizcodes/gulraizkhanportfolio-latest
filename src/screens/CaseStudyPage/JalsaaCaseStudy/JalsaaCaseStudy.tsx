import type { ReactNode } from "react";
import { AlertCircle, Calendar, Handshake, LayoutGrid } from "lucide-react";

import codeIcon from "../../../images/icons/3. Code.svg";
import easyChefCompleteFlow1 from "../../../images/case-study-images/easychef/complete-flow-1.png";
import easyChefCompetitorAnalysis from "../../../images/case-study-images/easychef/competitor-analysis.png";
import easyChefDashboardScreen1 from "../../../images/case-study-images/easychef/dashboard-screen-1.png";
import easyChefDashboardScreen2 from "../../../images/case-study-images/easychef/dashboard-screen-2.png";
import easyChefDashboardScreen3 from "../../../images/case-study-images/easychef/dashboard-screen-3.png";
import easyChefDashboardScreen4 from "../../../images/case-study-images/easychef/dashboard-screen-4.png";
import easyChefDashboardComplete from "../../../images/case-study-images/easychef/complete-dashboard.png";
import easyChefDesignProcess from "../../../images/case-study-images/easychef/design-process.png";
import easyChefInformationArchitecture from "../../../images/case-study-images/easychef/information-architecture.png";
import easyChefMealPlanning1 from "../../../images/case-study-images/easychef/meal-planning-1.png";
import easyChefMealPlanning2 from "../../../images/case-study-images/easychef/meal-planning-2.png";
import easyChefMealPlanning3 from "../../../images/case-study-images/easychef/meal-planning-3.png";
import easyChefMealPlanning4 from "../../../images/case-study-images/easychef/meal-planning-4.png";
import easyChefMealPlanningComplete from "../../../images/case-study-images/easychef/meal-planning-complete.png";
import easyChefOnboardingStep1 from "../../../images/case-study-images/easychef/onborading-step-1.png";
import easyChefOnboardingStep2 from "../../../images/case-study-images/easychef/onborading-step-2.png";
import easyChefOnboardingStep3 from "../../../images/case-study-images/easychef/onborading-step-3.png";
import easyChefOnboardingStep4 from "../../../images/case-study-images/easychef/onborading-step-4.png";
import easyChefHeadingMobileMockup from "../../../images/case-study-images/easychef/heading-mobile-mockup.png";
import easyChefWireframes from "../../../images/case-study-images/easychef/wireframes.png";
import designSystemIcon from "../../../images/icons/2. DS.svg";
import pageIcon from "../../../images/icons/4. Page.svg";
import penIcon from "../../../images/icons/1. pen.svg";
import theChatIcon from "../../../images/icons/the-chat.svg";
import theResultsIcon from "../../../images/icons/the-results.svg";
import { CaseStudyBackToMainSection } from "../CaseStudyBackToMainSection";

const CONTACT_MAIL = "mailto:hello@gulraiz.design";

function IconSectionLead({
  icon,
  title,
  eyebrow,
}: {
  icon: ReactNode;
  title: string;
  eyebrow: string;
}): JSX.Element {
  return (
    <header className="mb-8">
      <div className="flex flex-row items-start justify-start gap-4 md:gap-5">
        <div className="flex shrink-0 items-center justify-center text-[#1A1A1A]">{icon}</div>
        <div className="flex min-w-0 flex-1 flex-col flex-nowrap items-start gap-1">
          <h2 className="text-2xl font-bold tracking-tight text-[#1A1A1A] md:text-[1.75rem]">{title}</h2>
          <p className="text-sm font-medium text-[#666666]">{eyebrow}</p>
        </div>
      </div>
    </header>
  );
}

function SectionHeading({
  number,
  title,
  variant = "default",
}: {
  number: string;
  title: string;
  variant?: "default" | "meetings";
}): JSX.Element {
  const badgeClass =
    variant === "meetings"
      ? "flex h-fit w-fit shrink-0 items-center justify-center rounded-full bg-black px-4 py-2 text-sm font-semibold not-italic text-white"
      : "inline-flex h-8 shrink-0 items-center justify-center rounded-full bg-black box-content ml-0 px-3 text-sm font-semibold not-italic text-white";

  return (
    <h2 className="flex flex-wrap items-center gap-3 text-[clamp(1.125rem,2.5vw,1.5rem)] font-bold tracking-tight text-black">
      <strong className={badgeClass}>{number}</strong>
      {title}
    </h2>
  );
}

const metaItems: [string, string][] = [
  ["Product", "EasyChef Pro — Mobile App"],
  ["Stage", "MVP / Product Design Phase"],
  ["Industry", "Food Tech / Health Tech"],
  ["Target Market", "Health-conscious home cooks"],
  ["Platform", "iOS & Android"],
  ["Core Offering", "Recipe + Pantry + Meal Plan + Shop"],
];

function PantryMockScreen(): JSX.Element {
  const pill = (label: string, active?: boolean) => (
    <span
      key={label}
      className={`shrink-0 rounded-full px-3 py-1 text-[10px] font-semibold ${
        active ? "bg-[#E31E24] text-white" : "bg-white text-[#333] shadow-sm"
      }`}
    >
      {label}
    </span>
  );

  const row = (title: string, sub: string) => (
    <div
      key={title}
      className="flex items-center gap-2 border-b border-[#f0f0f0] py-2 last:border-b-0"
    >
      <div className="h-9 w-9 shrink-0 rounded-md bg-[#f5f5f5]" />
      <div className="min-w-0 flex-1">
        <p className="truncate text-[10px] font-semibold leading-tight text-[#222]">{title}</p>
        <p className="text-[9px] text-[#888]">{sub}</p>
      </div>
      <span className="text-[12px] text-[#bbb]" aria-hidden>
        ✎
      </span>
    </div>
  );

  return (
    <div className="mx-auto w-[min(100%,260px)] rounded-[2rem] border-[10px] border-[#1a1a1a] bg-[#1a1a1a] shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
      <div className="overflow-hidden rounded-[1.35rem] bg-white">
        <div className="flex items-center justify-between px-3 pb-2 pt-3">
          <span className="text-[14px] text-[#333]">☰</span>
          <span className="text-[11px] font-semibold text-[#222]">easyChef PRO</span>
          <div className="flex gap-2 text-[12px] text-[#333]">
            <span aria-hidden>⌕</span>
            <span aria-hidden>🔔</span>
          </div>
        </div>

        <div className="flex gap-1 px-3 pb-3">
          <button
            type="button"
            className="flex-1 rounded-xl bg-white py-2 text-center text-[11px] font-bold text-[#222] shadow-md ring-1 ring-black/5"
          >
            Products
          </button>
          <button
            type="button"
            className="flex-1 rounded-xl bg-[#ececec] py-2 text-center text-[11px] font-semibold text-[#777]"
          >
            Ingredients
          </button>
        </div>

        <div className="flex gap-2 overflow-x-auto px-3 pb-2 scrollbar-none">
          {pill("Sweets (8)", true)}
          {pill("Sweets (8)")}
          {pill("Vegetables")}
        </div>

        <div className="max-h-[280px] overflow-y-auto px-3 pb-14">
          <p className="py-1 text-[10px] font-bold uppercase tracking-wide text-[#999]">Sweets</p>
          {row(
            "Splenda No Calorie Sweetener, Packets",
            "Splenda No Calorie Sweetener, Packets — 10 oz",
          )}
          {row("Sweet'N Low", "Sweet'N Low — 8 oz")}
          <p className="py-2 text-[10px] font-bold uppercase tracking-wide text-[#999]">Vegetables</p>
          {row("Fresh Carrots (Loose)", "Fresh Carrots (Loose) — 1 lb")}
          {row("Dole Organic Bananas", "Dole Organic Bananas — bunch")}
        </div>

        <div className="relative border-t border-[#eee] bg-white px-2 pb-2 pt-1">
          <div className="absolute bottom-16 right-4 flex h-10 items-center gap-1 rounded-full bg-[#E31E24] px-3 text-white shadow-lg">
            <span className="text-lg leading-none">+</span>
            <span className="text-xs">↑</span>
          </div>
          <nav className="flex justify-between px-1 pt-1 text-[9px] text-[#aaa]">
            {[
              ["🏠", "Home"],
              ["📦", "Pantry"],
              ["📅", "Meal Plan"],
              ["📖", "Recipes"],
              ["🛒", "Shop"],
            ].map(([ic, lab]) => (
              <div key={lab} className="flex flex-col items-center gap-0.5">
                <span aria-hidden>{ic}</span>
                <span className={lab === "Pantry" ? "font-bold text-[#E31E24]" : ""}>{lab}</span>
              </div>
            ))}
          </nav>
        </div>
      </div>
    </div>
  );
}

const deliverables: {
  icon: string;
  title: string;
  body: string;
}[] = [
  {
    icon: penIcon,
    title: "End-to-end product design",
    body:
      "Discovery workshops, IA and flows, low-fi exploration through hi-fi UI for pantry, recipes, meal planning, and shopping — optimized for speed on mobile.",
  },
  {
    icon: designSystemIcon,
    title: "Scalable design system",
    body:
      "Components, spacing, color, and type tokens aligned to engineering constraints so new surfaces stayed consistent through a rapid MVP sprint.",
  },
  {
    icon: codeIcon,
    title: "Prototype & dev handoff",
    body:
      "Interactive prototypes for critical journeys, annotated specs, and tight iteration loops with the founder-engineer to ship TestFlight-ready builds.",
  },
  {
    icon: pageIcon,
    title: "Research & narrative",
    body:
      "Problem framing, competitive scans, and usability checkpoints packaged into a clear story for investors and early users — not just pretty screens.",
  },
];

type JalsaaCaseStudyProps = {
  showBackBar?: boolean;
};

/** Case study hero + narrative sections for EasyChef Pro (portfolio card id 5). */
export function JalsaaCaseStudy({ showBackBar = true }: JalsaaCaseStudyProps): JSX.Element {
  return (
    <div className="min-h-screen bg-white font-geist text-[#1a1a1a]">
      {showBackBar ? <CaseStudyBackToMainSection /> : null}

      <div className="w-full lg:mx-auto lg:max-w-[1240px]">
        <div className="grid min-h-[min(100vh,920px)] grid-cols-1 lg:grid-cols-2">
        <section className="relative flex flex-col justify-center px-6 py-14 md:px-14 lg:py-10 lg:pl-16 lg:pr-10">
          <div className="relative z-[1] mb-10">
            <img
              src="/images/logo/easychefpro.svg"
              alt="EasyChef Pro"
              className="h-8 w-auto md:h-9"
              width={170}
              height={25}
              decoding="async"
            />
          </div>
          <div className="relative z-[1] max-w-xl">
            <h1 className="text-balance text-3xl font-bold leading-[1.15] tracking-tight text-[#111] md:text-4xl lg:text-[2.35rem]">
              EasyChef Pro: Designed an AI cooking app that hit 1K users &amp; $1.8K ARR in 6 weeks
            </h1>
            <p className="mt-5 text-base italic leading-relaxed text-[#666] md:text-lg">
              &ldquo;Your kitchen, organized. Your meals, planned.&rdquo;
            </p>
            <dl className="mt-10 grid grid-cols-1 gap-x-10 gap-y-5 sm:grid-cols-2">
              {metaItems.map(([label, value]) => (
                <div key={label}>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-[#999]">{label}</dt>
                  <dd className="mt-1 text-sm font-medium text-[#222]">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section
          className="relative flex items-center justify-center overflow-hidden bg-white lg:bg-gradient-to-b lg:from-[#FF4D4D] lg:via-[#FF5C5C] lg:to-[#FFB4B4] lg:px-6 lg:py-10"
          aria-label="App preview"
        >
          <img
            src={easyChefHeadingMobileMockup}
            alt="EasyChef Pro — mobile app preview"
            className="block w-full max-w-none object-cover object-center lg:hidden"
            loading="eager"
            decoding="async"
          />
          <div className="hidden w-full flex-col items-center justify-center px-6 py-16 lg:flex lg:py-10">
            <PantryMockScreen />
          </div>
        </section>
        </div>
      </div>

      <article className="mx-auto max-w-[1240px] px-6 pb-24 pt-16 text-black md:px-10 lg:px-12">
        <section className="border-t border-[#EEEEEE] pt-0">
          <SectionHeading number="1" title="About the client &amp; project vision" />
          <div className="mt-8 space-y-6 text-[15px] leading-[1.7] text-[#333]">
            <p>
              EasyChef Pro began with a solo founder who saw kitchen apps optimizing for perfect meal prep
              calendars, while real families were improvising with whatever was left in the fridge. The mission was
              blunt: reduce decision fatigue and food waste without adding another subscription chore.
            </p>
            <blockquote className="border-l-4 border-black pl-6 text-lg font-bold leading-snug text-black md:text-xl">
              Build the first app that actually helps families cook with what they already have, instantly.
            </blockquote>
            <ul className="list-disc space-y-2 pl-5 marker:text-black">
              <li>Turn fridge chaos into a dinner plan in under 60 seconds.</li>
              <li>Make pantry and shopping lists feel like one continuous system, not four disconnected tabs.</li>
              <li>Ship an MVP credible enough to convert early users and support a fundraising narrative.</li>
            </ul>
            <p>
              Over six weeks I partnered directly with the founder as the sole designer, from zero defined IA to a
              TestFlight-ready experience we could put in front of cooks, friends, and investors.
            </p>
          </div>
        </section>

        <section className="mt-20 border-t border-[#EEEEEE] pt-16">
          <SectionHeading number="2" title="The problem" />
          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="space-y-6 text-[15px] leading-[1.7] text-[#333]">
              <div>
                <h3 className="mb-2 text-sm font-bold uppercase tracking-wide text-black">The core problem</h3>
                <p>
                  Most recipe and pantry tools assume people already know what they want to cook. They rarely reflect
                  the 6pm reality: tired, hungry, and staring at half-used ingredients that do not match a viral TikTok
                  recipe.
                </p>
              </div>
              <div>
                <h3 className="mb-2 text-sm font-bold uppercase tracking-wide text-black">The gap</h3>
                <p>
                  Existing experiences fragmented scanning groceries, planning meals, and checking off staples. Nothing
                  confidently answered &ldquo;What can I make tonight with what I have?&rdquo; in a flow short enough to
                  survive a notification-heavy lock screen.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <div className="rounded-xl border border-[#EBEBEB] bg-[#F5F5F5] p-6">
                <p className="text-2xl font-bold tracking-tight text-black md:text-3xl">$1,500 wasted per year</p>
                <p className="mt-3 text-sm leading-relaxed text-[#555]">
                  Household estimates for spoiled or forgotten groceries stack up when plans change and inventory lives
                  in spreadsheets, texts, and memory.
                </p>
              </div>
              <div className="rounded-xl border border-[#EBEBEB] bg-[#F5F5F5] p-6">
                <p className="text-[24px] font-medium leading-[28px] tracking-tight text-black">40% groceries landfilled</p>
                <p className="mt-3 text-sm leading-relaxed text-[#555]">
                  Poor visibility into what is on hand drives over-purchasing — especially for busy households juggling
                  diets, kids, and unpredictable weeks.
                </p>
              </div>
            </div>
          </div>
          <div className="mt-10 flex gap-4 rounded-xl border border-[#EBEBEB] bg-[#F5F5F5] p-6 md:items-start md:gap-5">
            <AlertCircle
              className="mt-0.5 h-6 w-6 shrink-0 text-[#E31E24]"
              strokeWidth={2}
              aria-hidden
            />
            <p className="text-[15px] font-medium leading-snug text-black">
              Insight: Existing apps solve for the planned cook. Nobody was solving for the real cook — the one staring
              into a half-empty fridge at 6pm.
            </p>
          </div>
        </section>

        <section className="mt-20 border-t border-[#EEEEEE] pt-0">
          <SectionHeading number="3" title="The solution" />
          <p className="mt-8 text-[15px] leading-[1.75] text-[#333]">
            EasyChef Pro unifies pantry intelligence, recipe discovery, and lightweight meal planning into one
            mobile-first loop: capture what you own, surface realistic meals from those ingredients, and turn gaps into
            a focused shop list. The UI prioritizes speed — fewer steps to answer &ldquo;what&apos;s for dinner?&rdquo;
            — while leaving room for AI-assisted suggestions without burying human control.
          </p>
        </section>

        <section className="mt-20 border-t border-[#EEEEEE] pt-16 pb-4">
          <SectionHeading number="4" title="My role" />
          <div className="mt-6 flex flex-col justify-between gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#888] sm:flex-row sm:items-center">
            <span>Senior product designer</span>
            <span className="sm:text-right">6-week 0 → 1 sprint</span>
          </div>
          <p className="mt-8 text-[15px] font-medium leading-[1.65] text-black">
            I owned product design end to end — partnering daily with the founder on scope, narrative, and visual
            quality — while keeping deliverables tight enough for a single engineer to ship continuously.
          </p>
          <h3 className="mt-12 text-sm font-bold uppercase tracking-wide text-black">
            What I designed &amp; delivered:
          </h3>
          <div className="mt-8 grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-x-12 sm:gap-y-12">
            {deliverables.map(({ icon, title, body }) => (
              <div key={title}>
                <div className="mb-4 flex h-6 w-6 items-center justify-center">
                  <img src={icon} alt="" className="h-6 w-6" aria-hidden />
                </div>
                <h4 className="text-base font-bold tracking-[0px] text-black">{title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-[#444]">{body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-20 border-t border-[#EEEEEE] pt-16">
          <SectionHeading number="5" title="Diving into the discovery" />
          <div className="mt-8 space-y-6 text-[15px] leading-[1.7] text-[#333]">
            <p className="font-medium">
              The moment I joined, there was no polished product to tweak; we were literally building EasyChef AI from
              absolute zero. Maxime had a bare-bones prototype, but it had zero users and zero momentum. My first move
              was to treat this like a true 0→1 mission: forget assumptions and go straight to the real world.
            </p>
            <img
              src={easyChefWireframes}
              alt="EasyChef wireframe explorations"
              className="w-full rounded-2xl border border-[#EEEEEE]"
              loading="lazy"
              decoding="async"
            />
            <p>
              The clock was ticking on our 6-week sprint, and I didn&apos;t want to waste days drawing perfect
              wireframes from scratch. So I did something new: I used AI to generate the very first rough wireframes.
            </p>
            <p>
              I sat down with Grok Imagine and started prompting like: &ldquo;Super messy pencil sketches of a mobile app
              that turns random fridge ingredients into recipes.&rdquo; Initially we got some layout ideas from it, but
              we wanted something custom.
            </p>
            <div className="border-t border-[#EEEEEE] pt-8">
              <h3 className="mb-4 text-sm font-bold uppercase tracking-wide text-black">My thoughts</h3>
              <p>
                AI is incredible for speed, but it still can&apos;t replace the emotional intelligence and personal touch
                a designer brings to the table. That hybrid process — AI for velocity + human hands for soul — became
                one of the most important lessons of this true 0→1 build.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-20 flex flex-col gap-0 border-t border-[#EEEEEE]">
          <div className="flex flex-col gap-[12px]">
            <SectionHeading number="6" title="Discovery meetings &amp; alignment" variant="meetings" />
            <p className="text-[15px] leading-[1.7] text-[#333]">
              In the first week of the 6-week 0→1 sprint, I conducted several focused meetings and calls with the founder
              to align on vision and validate user problems before starting any design work.
            </p>
          </div>
          <div className="mt-10 flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-14">
            <div className="flex min-w-0 flex-1 flex-col flex-nowrap gap-1">
              <h3 className="text-sm font-bold uppercase tracking-wide text-black">Meetings conducted</h3>
              <ol className="list-decimal flex flex-col flex-nowrap gap-1 pl-5 text-[15px] leading-relaxed text-[#333] marker:text-black">
                <li>Founder vision &amp; kickoff meeting with Maxime Berger</li>
                <li>1:1 user research interviews with home cooks</li>
                <li>Competitive analysis &amp; gap identification session</li>
                <li>Fridge reality &amp; pain point validation calls</li>
              </ol>
            </div>
            <div className="flex min-w-0 flex-1 flex-col flex-nowrap gap-1">
              <h3 className="text-sm font-bold uppercase tracking-wide text-black">Key discussion areas</h3>
              <ol className="list-decimal flex flex-col flex-nowrap gap-1 pl-5 text-[15px] leading-relaxed text-[#333] marker:text-black">
                <li>Daily cooking habits</li>
                <li>Major friction points in ingredient entry</li>
                <li>Trust barriers with AI recipe suggestions</li>
                <li>Speed and simplicity expectations for the MVP</li>
              </ol>
            </div>
          </div>
          <p className="mt-10 text-[15px] leading-[1.7] text-[#333]">
            These early sessions provided the critical foundation for all subsequent design decisions and ensured complete
            alignment throughout the project.
          </p>

          <div className="mt-12 flex flex-col border-t border-[#EEEEEE] pt-0">
            <div className="flex items-center gap-2.5">
              <LayoutGrid className="h-5 w-5 shrink-0 text-black" strokeWidth={2} aria-hidden />
              <h3 className="text-base font-bold tracking-tight text-black md:text-[1.125rem]">
                The Design Process
              </h3>
            </div>
            <img
              src={easyChefWireframes}
              alt="EasyChef Pro — the design process"
              className="mt-8 w-full rounded-2xl border border-[#EEEEEE]"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="mt-12 flex flex-col border-t border-[#EEEEEE] pt-0">
            <div className="flex items-center gap-2.5">
              <LayoutGrid className="h-5 w-5 shrink-0 text-black" strokeWidth={2} aria-hidden />
              <h3 className="text-base font-bold tracking-tight text-black md:text-[1.125rem]">
                Competitors Analysis
              </h3>
            </div>
            <img
              src={easyChefCompetitorAnalysis}
              alt="EasyChef Pro — competitor analysis overview"
              className="mt-8 w-full rounded-none border border-[#EEEEEE]"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="mt-12 flex flex-col border-t border-[#EEEEEE] pt-0">
            <div className="flex items-center gap-2.5">
              <LayoutGrid className="h-5 w-5 shrink-0 text-black" strokeWidth={2} aria-hidden />
              <h3 className="text-base font-bold tracking-tight text-black md:text-[1.125rem]">
                Design Process
              </h3>
            </div>
            <img
              src={easyChefDesignProcess}
              alt="EasyChef Pro — design process"
              className="mt-8 w-full rounded-none border border-[#EEEEEE]"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="mt-12 flex flex-col border-t border-[#EEEEEE] pt-0">
            <div className="flex items-center gap-2.5">
              <LayoutGrid className="h-5 w-5 shrink-0 text-black" strokeWidth={2} aria-hidden />
              <h3 className="text-base font-bold tracking-tight text-black md:text-[1.125rem]">
                Information Architecture
              </h3>
            </div>
            <img
              src={easyChefInformationArchitecture}
              alt="EasyChef Pro — information architecture"
              className="mt-8 w-full rounded-none border border-[#EEEEEE]"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="mt-12 flex flex-col border-t border-[#EEEEEE] pt-0">
            <div className="flex items-center gap-2.5">
              <LayoutGrid className="h-5 w-5 shrink-0 text-black" strokeWidth={2} aria-hidden />
              <h3 className="text-base font-bold tracking-tight text-black md:text-[1.125rem]">
                Full App Breakdown
              </h3>
            </div>
            <div className="mt-6 overflow-hidden rounded-t-xl border border-[#EEEEEE]">
              <h4 className="w-full bg-[#FF3B30] px-4 py-3 text-[15px] font-medium tracking-normal text-white sm:px-5">
                Onboarding
              </h4>
              <div className="flex w-full flex-col gap-0 leading-[0]">
                <img
                  src={easyChefOnboardingStep1}
                  alt="EasyChef Pro — onboarding 1"
                  className="block w-full"
                  loading="lazy"
                  decoding="async"
                />
                <img
                  src={easyChefOnboardingStep2}
                  alt="EasyChef Pro — onboarding 2"
                  className="block w-full"
                  loading="lazy"
                  decoding="async"
                />
                <img
                  src={easyChefOnboardingStep3}
                  alt="EasyChef Pro — onboarding 3"
                  className="block w-full"
                  loading="lazy"
                  decoding="async"
                />
                <img
                  src={easyChefOnboardingStep4}
                  alt="EasyChef Pro — onboarding 4"
                  className="block w-full"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>

            <div className="mt-6 overflow-hidden rounded-t-xl border border-[#EEEEEE]">
              <h4 className="w-full bg-[#FF3B30] px-4 py-3 text-[15px] font-medium tracking-normal text-white sm:px-5">
                Complete flow
              </h4>
              <div className="flex w-full flex-col gap-0 leading-[0]">
                <img
                  src={easyChefCompleteFlow1}
                  alt="EasyChef Pro — complete flow overview"
                  className="block w-full"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>

            <div className="mt-6 overflow-hidden rounded-t-xl border border-[#EEEEEE]">
              <h4 className="w-full bg-[#FF3B30] px-4 py-3 text-[15px] font-medium tracking-normal text-white sm:px-5">
                home/dashboard
              </h4>
              <div className="flex w-full flex-col gap-0 leading-[0]">
                <img
                  src={easyChefDashboardScreen1}
                  alt="EasyChef Pro — dashboard 1"
                  className="block w-full"
                  loading="lazy"
                  decoding="async"
                />
                <img
                  src={easyChefDashboardScreen2}
                  alt="EasyChef Pro — dashboard 2"
                  className="block w-full"
                  loading="lazy"
                  decoding="async"
                />
                <img
                  src={easyChefDashboardScreen3}
                  alt="EasyChef Pro — dashboard 3"
                  className="block w-full"
                  loading="lazy"
                  decoding="async"
                />
                <img
                  src={easyChefDashboardScreen4}
                  alt="EasyChef Pro — dashboard 4"
                  className="block w-full"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>

            <div className="mt-6 overflow-hidden rounded-t-xl border border-[#EEEEEE]">
              <h4 className="w-full bg-[#FF3B30] px-4 py-3 text-[15px] font-medium tracking-normal text-white sm:px-5">
                Complete Dashboard Flow
              </h4>
              <div className="flex w-full flex-col gap-0 leading-[0]">
                <img
                  src={easyChefDashboardComplete}
                  alt="EasyChef Pro — dashboard complete overview"
                  className="mb-8 mt-8 block w-full"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>

            <div className="mt-6 overflow-hidden rounded-t-xl border border-[#EEEEEE]">
              <h4 className="w-full bg-[#FF3B30] px-4 py-3 text-[15px] font-medium tracking-normal text-white sm:px-5">
                Meal Planning
              </h4>
              <div className="flex w-full flex-col gap-0 leading-[0]">
                <img
                  src={easyChefMealPlanning1}
                  alt="EasyChef Pro — meal planning 1"
                  className="block w-full"
                  loading="lazy"
                  decoding="async"
                />
                <img
                  src={easyChefMealPlanning2}
                  alt="EasyChef Pro — meal planning 2"
                  className="block w-full"
                  loading="lazy"
                  decoding="async"
                />
                <img
                  src={easyChefMealPlanning3}
                  alt="EasyChef Pro — meal planning 3"
                  className="block w-full"
                  loading="lazy"
                  decoding="async"
                />
                <img
                  src={easyChefMealPlanning4}
                  alt="EasyChef Pro — meal planning 4"
                  className="block w-full"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>

            <div className="mt-6 overflow-hidden rounded-t-xl border border-[#EEEEEE]">
              <h4 className="w-full bg-[#FF3B30] px-4 py-3 text-[15px] font-medium tracking-normal text-white sm:px-5">
                Complete Meal Planning
              </h4>
              <div className="flex w-full flex-col gap-0 leading-[0]">
                <img
                  src={easyChefMealPlanningComplete}
                  alt="EasyChef Pro — complete meal planning overview"
                  className="mb-8 mt-8 block w-full"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </section>

        <section aria-label="Case study scope" className="mt-24 border-t border-[#EEEEEE]">
          <div className="flex justify-center bg-[#F5F5F5] px-6 py-12 md:px-10 md:py-16 lg:px-12 lg:py-20">
            <div className="w-full max-w-3xl border border-black bg-white px-8 py-10 md:px-12 md:py-12">
              <p className="text-left text-[15px] leading-[1.7] text-black md:text-base md:leading-relaxed">
                There are several additional screens that were explored, but within the scope of this case study, only the
                key interactions and core flows have been highlighted. These experiences can be explored in greater detail
                moving forward.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-24 flex flex-col gap-0 border-t border-[#EEEEEE]">
          <IconSectionLead
            icon={<img src={theResultsIcon} alt="" className="h-7 w-7" aria-hidden />}
            title="The results"
            eyebrow="6 weeks · zero paid marketing"
          />
          <p className="max-w-3xl text-[15px] font-semibold uppercase tracking-wide text-[#1A1A1A]">
            Shipped fast, validated faster. Every metric moved in the right direction with zero paid ad spend.
          </p>
          <div className="mt-10 grid grid-cols-1 gap-10 border-y border-[#EEEEEE] py-0 sm:grid-cols-3 sm:gap-6">
            <div>
              <p className="text-3xl font-bold tracking-tight text-[#1A1A1A] md:text-4xl">1K+</p>
              <p className="mt-2 text-base font-bold text-[#1A1A1A]">Users onboarded</p>
              <p className="mt-2 text-sm leading-relaxed text-[#666666]">Within the first weeks of launch.</p>
            </div>
            <div>
              <p className="text-3xl font-bold tracking-tight text-[#1A1A1A] md:text-4xl">$1.8K</p>
              <p className="mt-2 text-base font-bold text-[#1A1A1A]">ARR in month 1</p>
              <p className="mt-2 text-sm leading-relaxed text-[#666666]">First month annual recurring revenue.</p>
            </div>
            <div>
              <p className="text-3xl font-bold tracking-tight text-[#1A1A1A] md:text-4xl">4.9/5</p>
              <p className="mt-2 text-base font-bold text-[#1A1A1A]">App Store rating</p>
              <p className="mt-2 text-sm leading-relaxed text-[#666666]">Consistent user satisfaction score.</p>
            </div>
          </div>
          <p className="mt-10 text-[15px] leading-relaxed text-[#666666]">
            The launch week saw 1000+ new sign-ups in a single day, driven entirely by organic Product Hunt traffic and
            word-of-mouth. (Newsletter helped as well.)
          </p>
        </section>

        <section className="mt-24 flex flex-col gap-0 border-t border-[#EEEEEE]" aria-labelledby="what-this-means-heading">
          <header className="mb-6">
            <div className="flex flex-row items-start justify-start gap-4 md:gap-5">
              <div className="flex shrink-0 items-center justify-center text-[#1A1A1A]">
                <img src={theChatIcon} alt="" className="h-7 w-7" aria-hidden />
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <h2
                  id="what-this-means-heading"
                  className="text-left text-2xl font-bold tracking-tight text-[#1A1A1A] md:text-[1.75rem]"
                >
                  What This Means For You
                </h2>
                <p className="text-left text-sm font-medium text-[#666666]">6 Weeks - Zero Paid Marketing</p>
              </div>
            </div>
          </header>
          <p className="max-w-3xl text-left text-[15px] leading-relaxed text-[#666666] md:text-base md:leading-relaxed">
            EasyChef AI Wasn&apos;t Just A Design Project, It Was Proof That Constraint-Driven, User-Obsessed Design Can
            Create Real Product Momentum Without A Large Team Or Budget
          </p>
          <h3 className="mt-12 text-left text-2xl font-bold tracking-tight text-[#1A1A1A] md:text-[1.75rem]">
            What I Bring To Your Product
          </h3>
          <ol className="mt-6 max-w-3xl list-decimal space-y-4 pl-5 text-left text-[15px] leading-relaxed text-[#666666] marker:text-[#1A1A1A]">
            <li className="pl-2">
              I Specialize In Making AI Feel Trustworthy, Intuitive, And Genuinely Useful, Not Just Impressive On A Demo.
            </li>
            <li className="pl-2">
              I Thrive In Fast-Moving Environments Where Decisions Need To Be Made With Incomplete Information And Tight
              Timelines.
            </li>
            <li className="pl-2">
              Building User Trust In AI-Generated Experiences Is A Craft, One I&apos;ve Applied To Both Consumer And B2B
              Contexts.
            </li>
          </ol>
        </section>

        <section className="mt-24 border-t border-[#EEEEEE] pt-20 pb-8">
          <div className="flex flex-col items-center gap-[12px]">
            <div className="flex flex-row flex-wrap items-center justify-center gap-[12px]">
              <Handshake className="h-8 w-8 shrink-0 text-[#1A1A1A]" strokeWidth={1.25} aria-hidden />
              <h2 className="text-left text-2xl font-bold tracking-tight text-[#1A1A1A] md:text-[1.75rem]">
                Let&apos;s work together
              </h2>
            </div>
            <p className="max-w-xl text-center text-[15px] leading-relaxed text-[#666666]">
              If you&apos;re building a product that needs to earn user trust, move fast, and convert — I&apos;d love to
              talk.
            </p>
          </div>
          <div className="mx-auto mt-12 grid w-full max-w-[1240px] grid-cols-2 gap-4 items-stretch sm:gap-8 lg:gap-10">
            <blockquote className="flex min-h-0 min-w-0 flex-col justify-center rounded-none border border-[#E5E5E5] border-l-2 border-l-black bg-[#F5F5F5] p-4 text-left text-sm leading-[1.65] text-[#333333] sm:p-6 sm:text-[15px] md:p-8 md:text-[17px]">
              Thoughtful, constraint-driven design doesn&apos;t just make products look better — it makes them work
              better. That&apos;s the difference between a product people try and a product people keep.
            </blockquote>
            <div className="flex min-w-0 flex-col items-start justify-center rounded-2xl bg-[#0E6245] p-4 text-left text-white shadow-lg sm:p-6 md:p-8 lg:p-10">
              <Calendar className="h-7 w-7 shrink-0 text-white sm:h-8 sm:w-8" strokeWidth={1.25} aria-hidden />
              <h3 className="mt-4 w-full text-base font-bold sm:mt-6 sm:text-xl">Book a discovery call</h3>
              <p className="mt-2 w-full text-xs leading-relaxed text-white/90 sm:mt-3 sm:text-sm">
                30 minutes to explore your product challenges and see if we&apos;re a fit.
              </p>
              <a
                href={CONTACT_MAIL}
                className="mt-6 inline-flex w-fit items-center justify-center self-start rounded-lg bg-white px-4 py-2.5 text-[10px] font-bold uppercase tracking-wide text-[#1A1A1A] no-underline transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0E6245] sm:mt-8 sm:px-6 sm:py-3 sm:text-sm"
              >
                Claim your free discovery call
              </a>
            </div>
          </div>
        </section>
      </article>
    </div>
  );
}
