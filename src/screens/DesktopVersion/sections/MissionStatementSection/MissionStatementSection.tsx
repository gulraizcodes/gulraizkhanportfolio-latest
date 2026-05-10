import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

export const MissionStatementSection = (): JSX.Element => {
  const missionPoints = [
    "Launching in weeks, not months",
    "Skipping handoffs and broken feedback loops",
    "Building products users actually understand and love",
  ];

  return (
    <section className="flex w-full mx-auto items-center justify-center gap-2.5 py-12 md:py-16 lg:py-[120px] relative bg-[#0c5038] scroll-mt-10">
      <div className="flex flex-col lg:flex-row lg:items-start gap-6 lg:gap-9 relative flex-1 container px-4 lg:px-0">
        <div className="flex flex-col items-start gap-6 lg:gap-8 flex-1 relative">
          <div className="flex flex-col items-start gap-4">
            <div className="flex items-center gap-2.5">
              <img
                className="w-5 h-5"
                alt="Mission icon"
                src="/src/images/component_svg.svg"
              />
              <span className="font-medium text-white text-base font-['Geist',Helvetica]">
                MISSION
              </span>
            </div>

            <h2 className="lg:w-[391.59px] font-['Geist',Helvetica] text-[24px] md:text-[28px] lg:text-[32px] tracking-[-0.48px] md:tracking-[-0.56px] lg:tracking-[-0.64px]">
              <span className="font-light text-white tracking-[-0.20px] leading-[41.6px]">
                HELPING FOUNDERS SHIP{" "}
              </span>
              <span className="font-semibold text-white tracking-[-0.20px] leading-[41.6px]">
                FASTER & SMARTER
              </span>
            </h2>
          </div>

          <Button className="w-full lg:w-auto px-4 md:px-5 py-3 rounded-lg border border-solid border-[#dfdfb8] shadow-shadow-xs bg-[linear-gradient(180deg,rgba(247,247,237,1)_0%,rgba(240,240,221,1)_100%)] text-[#292929] font-['Geist',Helvetica] font-semibold text-sm md:text-base leading-6 h-auto">
            BOOK A 30 MIN FREE STARTEGY CALL
          </Button>
        </div>

        <Card className="flex flex-col lg:w-[565.38px] gap-4 px-4 md:px-6 py-6 md:py-8 bg-[#073525] rounded-2xl border-none">
          <CardContent className="flex flex-col gap-4 p-0">
            <p className="font-['Geist',Helvetica] font-normal text-white text-base md:text-lg leading-[24px] md:leading-[27px]">
              The product design process is usually slow, unclear, and full of
              fluff.
            </p>

            <p className="font-['Geist',Helvetica] font-normal text-white text-base md:text-lg leading-[24px] md:leading-[27px]">
              Founders wait weeks for deliverables they can&apos;t test, change,
              or ship. That doesn&apos;t work when speed is survival.
            </p>

            <p className="font-['Geist',Helvetica] font-normal text-white text-base md:text-lg leading-[24px] md:leading-[27px]">
              I work with early-stage SaaS teams to deliver clean, dev-ready -
              fast. No bloated decks. No overthinking. Just flows, screens, and
              systems that are clear, usable, and ready to go live.
            </p>

            <p className="font-['Geist',Helvetica] font-normal text-white text-base md:text-lg leading-[24px] md:leading-[27px]">
              The teams I work with are:
            </p>

            <div className="flex flex-col items-start gap-1 w-full">
              {missionPoints.map((point, index) => (
                <p
                  key={index}
                  className="font-['Geist',Helvetica] font-normal text-white text-base md:text-lg leading-[24px] md:leading-[27px]"
                >
                  → {point}
                </p>
              ))}
            </div>

            <p className="font-['Geist',Helvetica] font-normal text-white text-base md:text-lg leading-[24px] md:leading-[27px]">
              If that sounds like how you want to build, I&apos;m ready when you
              are.
            </p>

            <div className="flex items-start gap-2 mt-2">
              <img
                className="w-[51px] h-[51px] shrink-0 rounded-[25.5px] bg-background object-cover"
                alt="Gulraiz Khan"
                src="/src/images/pfp.png"
              />
              <div className="flex flex-col items-start">
                <h3 className="font-['Geist',Helvetica] font-medium text-white text-base md:text-lg leading-[24px] md:leading-[27px] uppercase">
                  Gulraiz Khan
                </h3>
                <p className="font-['Geist',Helvetica] font-light text-white text-sm md:text-base leading-5 md:leading-6">
                  Senior Product Designer
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};
