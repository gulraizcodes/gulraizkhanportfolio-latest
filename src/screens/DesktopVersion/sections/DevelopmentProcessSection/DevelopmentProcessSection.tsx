import React from "react";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";
import { Separator } from "../../../../components/ui/separator";
import { SectionAnimationWrapper } from "../../../../components/AnimatedContent/SectionAnimationWrapper";

export const DevelopmentProcessSection = (): JSX.Element => {
  // Process steps data for mapping
  const processSteps = [
    {
      number: "01",
      title: "UNDERSTAND & ALIGN",
      description:
        "We Clarify The Product Goals, User Needs, And Key Flows, Aligning On What To Build, Why, And How It Fits Your Business.",
    },
    {
      number: "02",
      title: "DESIGN & BUILD",
      description:
        "I Create Clean User Flows, Design High-fidelity Screens In Figma, And Build Functional Pages In Framer If Needed, Fast And Dev-ready.",
    },
    {
      number: "03",
      title: "REFINE & DELIVER",
      description:
        "Based On Feedback, I Polish The Ux, Prep Handoff Files, Or Publish The Live Site, So You're Ready To Launch.",
    },
  ];

  return (
    <section className="flex flex-col w-full items-center justify-center gap-2.5 py-12 md:py-16 lg:py-20 relative bg-background scroll-mt-10">
      <div className=" container px-4 lg:px-0 relative w-full">
        <SectionAnimationWrapper>
          <div className="flex flex-col items-start gap-8 md:gap-[47px] relative w-full">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative w-full">
              <div className="inline-flex flex-col items-start gap-4 relative">
                <div className="inline-flex items-center gap-2.5 relative">
                  <img
                    className="relative w-5 h-5"
                    alt="Frame"
                    src="/src/images/component_svg.svg"
                  />
                  <div className="relative w-fit mt-[-1.00px] [font-family:'Geist',Helvetica] font-medium text-[#b3b3b3] text-base text-center tracking-[0] leading-[normal]">
                    PROCESS
                  </div>
                </div>

                <div className="relative lg:w-[428.44px] [font-family:'Geist',Helvetica] font-normal text-foreground text-[24px] md:text-[28px] lg:text-[32px] tracking-[-0.48px] md:tracking-[-0.56px] lg:tracking-[-0.64px] leading-[31.2px] md:leading-[36.4px] lg:leading-[41.6px]">
                  <span className="font-light tracking-[-0.20px]">
                    THE PROCESS WE USE TO
                    <br />
                  </span>
                  <span className="font-semibold tracking-[-0.20px]">
                    BUILD WORLD CLASS IDEAS
                  </span>
                </div>
              </div>

              <Button className="w-full lg:w-auto h-[44px] md:h-[50px] gap-1.5 px-4 md:px-5 py-3 md:py-3.5 rounded-xl border-t [border-top-style:solid] border-[#0a4530] shadow-[inset_0px_2px_2px_#ffffff40,0px_0px_0px_3px_#f7f7f7] bg-[linear-gradient(180deg,rgba(13,89,62,1)_0%,rgba(10,69,48,1)_100%)]">
                <span className="[font-family:'Geist',Helvetica] font-semibold text-basewhite text-sm md:text-base tracking-[0] leading-6 text-center">
                  BOOK FREE 30-MIN STRATEGY CALL
                </span>
              </Button>
            </div>

            <Card className="flex flex-col lg:flex-row lg:h-[229px] items-start lg:items-center gap-0 lg:gap-6 relative w-full rounded-2xl border border-solid border-[#cccccc]">
              <CardContent className="flex flex-col lg:flex-row lg:items-center w-full h-full p-0">
                {processSteps.map((step, index) => (
                  <React.Fragment key={`step-${index}`}>
                    <div
                      className={`flex flex-col lg:${
                        index === 1 ? "w-[409px]" : "w-[363px]"
                      } items-start justify-between p-4 md:p-6 relative self-stretch`}
                    >
                      <div className="relative self-stretch [font-family:'Geist',Helvetica] font-normal text-foreground text-sm md:text-base tracking-[-0.28px] md:tracking-[-0.32px] leading-[22.4px] md:leading-[25.6px]">
                        {step.number}
                      </div>

                      <div className="gap-2 self-stretch w-full flex-[0_0_auto] flex flex-col items-start relative mt-2 lg:mt-0">
                        <div
                          className={`relative self-stretch [font-family:'Geist',Helvetica] font-semibold text-foreground text-base md:text-lg tracking-[-0.32px] md:tracking-[-0.36px] leading-[22.4px] md:leading-[25.2px] ${
                            index === 1 ? "lg:w-fit lg:whitespace-nowrap" : ""
                          }`}
                        >
                          {step.title}
                        </div>

                        <div className="relative self-stretch [font-family:'Geist',Helvetica] font-normal text-[#666666] text-sm md:text-base tracking-[-0.28px] md:tracking-[-0.32px] leading-[22.4px] md:leading-[25.6px]">
                          {step.description}
                        </div>
                      </div>
                    </div>

                    {index < processSteps.length - 1 && (
                      <Separator
                        orientation="vertical"
                        className="hidden lg:block h-[229px]"
                      />
                    )}
                  </React.Fragment>
                ))}
              </CardContent>
            </Card>
          </div>
        </SectionAnimationWrapper>
      </div>
    </section>
  );
};
