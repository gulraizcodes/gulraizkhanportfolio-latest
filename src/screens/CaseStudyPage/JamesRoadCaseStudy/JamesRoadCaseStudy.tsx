import fullPageAuditImage from "../../../images/case-study-images/JamesJones/full-page-audit.png";

export const JamesRoadCaseStudy = (): JSX.Element => {
  const briefCards = [
    {
      label: "Challenge",
      title: "Clarity vs. Aesthetics",
      body: "The existing homepage blends product-first shopping with brand storytelling but visitors struggle to find intent actions quickly.",
    },
    {
      label: "Opportunity",
      title: "Trust-Led Conversion",
      body: "The brand has strong editorial credibility and a refined visual language that can be turned into clearer hierarchy and stronger conversion.",
    },
    {
      label: "Constraint",
      title: "Brand Fidelity",
      body: "Any update must respect the brand DNA - neutral palette, editorial typography, and clean composition.",
    },
  ];
  const jamesJonesImages = [
    "/src/images/case-study-images/JamesJones/1.png",
    "/src/images/case-study-images/JamesJones/2.png",
    "/src/images/case-study-images/JamesJones/3.png",
    "/src/images/case-study-images/JamesJones/4.png",
    "/src/images/case-study-images/JamesJones/5.png",
    "/src/images/case-study-images/JamesJones/6.png",
    "/src/images/case-study-images/JamesJones/7.png",
    "/src/images/case-study-images/JamesJones/8.png",
    "/src/images/case-study-images/JamesJones/9.png",
  ];
  const auditIssues = [
    {
      title: "Hero lacks singular focus",
      body: "You model not fitting ur persona. Messaging seems very product focused, which isn't the goal. The hero image actually shows the eye-liner and not natural confidence as per the requirement.",
    },
    {
      title: "Shade finder buried mid-scroll",
      body: "The 30-second shade-match tool - one of JRB's most differentiating features - appears below the fold and below a press strip, reducing its discoverability significantly.",
    },
    {
      title: "Quiz, but at the wrong position",
      body: "This is very important but located at very long, because of it the user will leave page immediately. Also, too much white space and poor visibility of text, and bad copy.",
    },
  ];
  const heuristicScores = [
    { score: "6/10", label: "Visual Hierarchy" },
    { score: "5/10", label: "CTA Clarity" },
    { score: "7/10", label: "Brand Alignment" },
    { score: "5/10", label: "Mobile UX" },
    { score: "6/10", label: "Accessibility" },
  ];
  const accessibilityIssues = [
    {
      title: "Colour contrast - all text meets AA",
      body: "Body text on background: 7.2:1 contrast ratio. CTA buttons 4.8:1. Hero text on image 5.1:1 with dark overlay. All pass WCAG 2.1 AA minimum of 4.5:1.",
    },
    {
      title: "Minimum font size 16px for body",
      body: "No body copy below 16px. Labels and badges at 18px are supplementary only and not the primary carrier of information. Product names remain at 14-16px minimum.",
    },
    {
      title: "Focus indicators on all elements",
      body: "Custom focus ring using 2px offset, brand accent color outline on buttons, links, and form inputs. Visible and distinctive without disrupting aesthetics.",
    },
    {
      title: "Alt text guidelines for all images",
      body: "Hero images, product photos, and campaign imagery all include descriptive alt attributes. Decorative images marked aria-hidden='true' to avoid screen reader noise.",
    },
    {
      title: "Touch target minimum 44 x 44px",
      body: "All buttons, navigation links, wishlist icons, and category tiles meet Apple and Google minimum touch target guidelines. Especially critical for Grace (55-75) and mobile users.",
    },
    {
      title: "Keyboard navigation order",
      body: "DOM order matches visual reading order. Skip-to-content link included. Modal dialogs (shade finder) trap focus correctly and return to trigger on close.",
    },
    {
      title: "No information conveyed by color alone",
      body: "\"New\" and \"Bestseller\" badges use both color and text label. Form validation errors include icon + text. Star ratings use numeric value in accessible text.",
    },
    {
      title: "Motion & animation preference",
      body: "All animations respect prefers-reduced-motion media query. Hover transitions set to 0ms when user has indicated reduced motion preference in their OS settings.",
    },
  ];
  const successMetrics = [
    {
      value: "+18%",
      text: "Target: Hero CTA click-through rate improvement from shade finder repositioning",
    },
    {
      value: "-24%",
      text: "Target: Bounce rate reduction from clearer homepage hierarchy and trust signals",
    },
    {
      value: "+12%",
      text: "Target: Add-to-cart rate from improved product card visibility and tap targets",
    },
    {
      value: "4.5+",
      text: "Target: Accessibility audit score (WAVE / axe) - up from estimated 3.1",
    },
  ];

  return (
    <main className="mx-auto w-full max-w-[1440px] [font-family:'Geist',Helvetica]">
      <section className="w-full bg-[#1A1410] px-5 py-10 sm:px-8 md:px-12 lg:px-16 lg:py-16">
        <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-7">
          <p className="text-sm font-medium text-[#C4956A]">UX / UI Case Study - E-commerce Redesign</p>

          <div className="flex flex-col gap-3">
            <h1 className="text-[36px] leading-[1.02] tracking-[-0.04em] text-[#F4EFEA] md:text-[56px]">
              Jones Road <span className="text-[#C4956A]">Beauty</span>
            </h1>
            <p className="max-w-[560px] text-base leading-7 text-[#918D89] md:text-lg">
              A strategic homepage redesign for a clean beauty brand built on editorial credibility - designed
              to convert, connect, and resonate.
            </p>
          </div>

          <div className="grid w-full max-w-[780px] grid-cols-1 gap-5 text-sm sm:grid-cols-2">
            <div className="flex flex-col gap-1">
              <span className="text-[#918D89]">Client</span>
              <span className="font-medium text-[#F3EEE9]">Jones Road Beauty</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[#918D89]">Deliverables</span>
              <span className="font-medium text-[#F3EEE9]">Redesign + Hero Banner + Rationale</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[#918D89]">Scope</span>
              <span className="font-medium text-[#F3EEE9]">Homepage - Desktop & Mobile</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[#918D89]">Breakpoints</span>
              <span className="font-medium text-[#F3EEE9]">1440px and 393px</span>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-[#FBFAF8] px-5 py-10 sm:px-8 md:px-12 lg:px-16 lg:py-14">
        <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-8">
          <div className="flex max-w-[640px] flex-col gap-3">
            <p className="text-sm font-medium text-[#C4956A]">Overview</p>
            <h2 className="text-[36px] leading-[0.95] tracking-[-0.04em] text-[#B57D53] md:text-[64px]">The Brief</h2>
            <p className="text-base leading-7 text-[#746F6A] md:text-lg">
              Jones Road Beauty approached the design team for homepage redesign proposals. The goal: align the
              digital experience with premium brand identity while improving conversion, content clarity, and user
              trust.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {briefCards.map((card) => (
              <article key={card.label} className="border border-[#E8E2DB] bg-[#F7F4F0] p-5">
                <p className="border-l-2 border-[#C4956A] pl-2 text-xs font-semibold uppercase tracking-wide text-[#2F2F2F]">
                  {card.label}
                </p>
                <h3 className="mt-3 text-[20px] leading-[0.92] tracking-[-0.03em] text-[#B57D53]">{card.title}</h3>
                <p className="mt-3 text-[15px] leading-6 text-[#45413D]">{card.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full bg-[#1A1410] px-5 py-10 sm:px-8 md:px-12 lg:px-16 lg:py-14">
        <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-4">
          <p className="text-[42px] leading-[1.12] tracking-normal text-[#F3EEE9] [font-family:'Instrument_Serif'] md:text-[32px]">
            Clean, strategic, high-grade formulations that work on every skin type and tone - as simple to use as
            they are to master.
          </p>
        </div>
      </section>

      <section className="w-full bg-white px-5 py-8 sm:px-8 md:px-12 lg:px-16 lg:py-10">
        <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-2">
          <p className="text-xs text-[#C4956A]">Problem</p>
          <h3 className="text-[44px] leading-[1.05] tracking-normal text-[#B57D53] [font-family:'Instrument_Serif'] md:text-[32px]">
            What&apos;s wrong?
          </h3>
        </div>
      </section>

      <section className="w-full bg-white px-5 pb-10 sm:px-8 md:px-12 lg:px-16 lg:pb-14">
        <div className="mx-auto grid w-full max-w-[1240px] grid-cols-1 gap-4">
          {jamesJonesImages.map((image, index) => (
            <img
              key={`james-jones-${index + 1}`}
              src={image}
              alt={`James Jones case study screen ${index + 1}`}
              className="h-auto w-full"
              loading="lazy"
            />
          ))}
        </div>
      </section>

      <section className="relative w-full overflow-hidden bg-[#13110F] px-5 py-14 sm:px-8 md:px-12 lg:px-16 lg:py-20">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.08)_0%,rgba(19,17,15,0.98)_65%)]" />
        <div className="relative mx-auto flex w-full max-w-[1240px] flex-col items-center">
          <p className="text-base font-medium text-[#7F7A73]">The design principle</p>
          <div className="relative mt-3 max-w-[860px] text-center">
            <span className="absolute -left-2 -top-10 text-[120px] leading-none text-[#2A2622]">“</span>
            <h3 className="[font-family:'Instrument_Serif'] text-[42px] leading-[1.06] tracking-normal text-[#F2EDE7] md:text-[42px]">
              Every woman deserves to look and feel like herself, only better.
            </h3>
          </div>
          <p className="mt-5 text-[28px] leading-none text-[#2A2622]">•</p>
          <p className="mt-1 text-[16px] font-normal text-[#8A847D]">Bobbi Brown, Founder • Jones Road Beauty</p>
          <p className="mt-5 max-w-[720px] text-center text-[16px] leading-[1.35] text-[#7F7A73]">
            This philosophy became our north star for every design decision. A homepage that doesn&apos;t feel
            effortless, inclusive, and honest, isn&apos;t aligned with what JRB stands for. Every change we made traced
            back to this single line.
          </p>

          <p className="mt-10 text-[16px] font-normal text-[#6D6862]">How the quote shaped the work</p>

          <div className="mt-6 grid w-full grid-cols-1 gap-4 md:grid-cols-3">
            <article className="border border-[#2A2622] bg-[#191613]/85 p-5">
              <h4 className="[font-family:'Instrument_Serif'] text-[32px] text-[#D1A27C]">"Every woman"</h4>
              <p className="mt-3 text-[16px] leading-[1.45] text-[#9B958E]">
                Accessibility first, 16px minimum text, 44px touch targets, WCAG AA contrast throughout. Grace at 70
                and Milie at 25 both deserve a frictionless experience.
              </p>
            </article>
            <article className="border border-[#2A2622] bg-[#191613]/85 p-5">
              <h4 className="[font-family:'Instrument_Serif'] text-[32px] text-[#D1A27C]">"Like herself"</h4>
              <p className="mt-3 text-[16px] leading-[1.45] text-[#9B958E]">
                Inclusive imagery, diverse age ranges, real skin. No over-touched hero shots. The homepage should
                mirror the customer, not an unattainable ideal.
              </p>
            </article>
            <article className="border border-[#2A2622] bg-[#191613]/85 p-5">
              <h4 className="[font-family:'Instrument_Serif'] text-[32px] text-[#D1A27C]">"Only better"</h4>
              <p className="mt-3 text-[16px] leading-[1.45] text-[#9B958E]">
                The shade finder and product cards should make choosing feel easy and confident, not overwhelming.
                Enhancement without complexity is the UX mandate.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="w-full bg-[#FBFAF9] px-5 py-10 text-white sm:px-8 md:px-12 lg:px-16 lg:py-14">
        <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-3">
          <p className="text-[16px] text-[#B57D53]">Solution</p>
          <h2 className="[font-family:'Instrument_Serif'] text-[36px] leading-[0.95] tracking-normal text-[#8E643F] md:text-[32px]">
            What we improved?
          </h2>
        </div>
      </section>

      <section className="w-full bg-[#FBFAF9] px-5 pb-10 sm:px-8 md:px-12 lg:px-16 lg:pb-14">
        <div className="mx-auto w-full max-w-[1240px]">
          <img src={fullPageAuditImage} alt="Full page audit" className="h-auto w-full" loading="lazy" />
        </div>
      </section>

      <section className="w-full bg-[#FBFAF9] px-5 pb-12 sm:px-8 md:px-12 lg:px-16 lg:pb-16">
        <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-8">
          <div className="max-w-[720px]">
            <p className="text-[16px] text-[#C39A73]">Research &amp; Heuristic Audit</p>
            <h2 className="mt-2 [font-family:'Instrument_Serif'] text-[36px] leading-[1] text-[#3D3D3D] md:text-[42px]">
              What the Current Site Tells Us
            </h2>
            <p className="mt-5 max-w-[620px] text-[16px] leading-[1.45] text-[#7E7770]">
              Before designing anything new, a structured audit of the existing homepage was conducted against
              usability heuristics, brand consistency, and accessibility standards.
            </p>
          </div>

          <div className="border border-[#EEE8E1] bg-[#FDFBF7] p-5 md:p-7">
            <div className="mx-auto mb-6 w-fit border-b border-[#C39A73] pb-1 text-[13px] font-semibold uppercase tracking-[0.03em] text-[#3B3835]">
              Issues Identified
            </div>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
              {auditIssues.map((issue) => (
                <article key={issue.title}>
                  <h3 className="[font-family:'Instrument_Serif'] text-[24px] leading-[1] text-[#8E643F]">
                    {issue.title}
                  </h3>
                  <p className="mt-3 text-[16px] leading-[1.45] text-[#4E4B47]">{issue.body}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="border border-[#EEE8E1] bg-[#FDFBF7] p-5 md:p-7">
            <div className="mx-auto mb-6 w-fit border-b border-[#C39A73] pb-1 text-[13px] font-semibold uppercase tracking-[0.03em] text-[#3B3835]">
              Heuristic Score Summary
            </div>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-5 md:gap-0">
              {heuristicScores.map((item, index) => (
                <div
                  key={item.label}
                  className={`flex flex-col items-center justify-center gap-1 px-3 py-1 text-center ${
                    index > 0 ? "md:border-l md:border-[#EEE8E1]" : ""
                  }`}
                >
                  <p className="[font-family:'Instrument_Serif'] text-[40px] leading-none text-[#B0835E]">{item.score}</p>
                  <p className="text-[16px] font-medium text-[#3F3C39]">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-[#FBFAF9] px-5 pb-14 sm:px-8 md:px-12 lg:px-16 lg:pb-20">
        <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-8">
          <div className="max-w-[760px]">
            <p className="text-[16px] text-[#C39A73]">Accessibility</p>
            <h2 className="mt-2 [font-family:'Instrument_Serif'] text-[36px] leading-[1] text-[#2E2D2A] md:text-[64px]">
              Inclusive Design Principles Applied
            </h2>
            <p className="mt-5 max-w-[680px] text-[16px] leading-[1.45] text-[#7E7770]">
              With a core audience spanning ages 22-75, accessibility is not optional. The redesign applies WCAG
              2.1 AA standards throughout.
            </p>
          </div>

          <div className="border border-[#EEE8E1] bg-[#FDFBF7] p-5 md:p-7">
            <div className="mx-auto mb-6 w-fit border-b border-[#C39A73] pb-1 text-[13px] font-semibold uppercase tracking-[0.03em] text-[#3B3835]">
              Issues Identified
            </div>

            <div className="grid grid-cols-1 gap-x-6 gap-y-7 md:grid-cols-3">
              {accessibilityIssues.map((item) => (
                <article key={item.title}>
                  <h3 className="flex items-center gap-2 [font-family:'Instrument_Serif'] text-[40px] leading-[1] text-[#A97B57]">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[#C39A73] px-2 text-[14px] leading-none text-[#C39A73]">
                      ✓
                    </span>
                    <span className="text-[24px]">{item.title}</span>
                  </h3>
                  <p className="mt-2 text-[16px] leading-[1.45] text-[#4E4B47]">{item.body}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="w-full bg-[#FBFAF9] px-5 pb-14 sm:px-8 md:px-12 lg:px-16 lg:pb-20">
        <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-8">
          <div className="max-w-[760px]">
            <p className="text-[16px] text-[#C39A73]">Success Metrics</p>
            <h2 className="mt-2 [font-family:'Instrument_Serif'] text-[36px] leading-[1] text-[#2E2D2A] md:text-[42px]">
              How We Know It&apos;s Working
            </h2>
            <p className="mt-5 max-w-[620px] text-[16px] leading-[1.45] text-[#7E7770]">
              The redesign should be evaluated against measurable outcomes. These KPIs map directly to the brief&apos;s
              goal of increasing conversions and sales while improving user experience.
            </p>
          </div>
          <div className="border border-[#EEE8E1] bg-[#FDFBF7] p-5 md:p-7">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-4 md:gap-0">
              {successMetrics.map((metric, index) => (
                <article
                  key={`${metric.value}-${metric.text}`}
                  className={`flex flex-col items-center px-3 text-center ${index > 0 ? "md:border-l md:border-[#EEE8E1]" : ""}`}
                >
                  <p className="[font-family:'Instrument_Serif'] text-[32px] leading-none text-[#8E643F]">{metric.value}</p>
                  <p className="mt-2 text-[16px] leading-[1.4] text-[#4E4B47]">{metric.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
