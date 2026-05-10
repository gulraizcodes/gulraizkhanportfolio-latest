import { SectionAnimationWrapper } from "../../../../components/AnimatedContent/SectionAnimationWrapper";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";
import { Separator } from "../../../../components/ui/separator";
import { navItemMap } from "../../DesktopVersion";

export const PricingPlansSection = (): JSX.Element => {
  // Feature data for Monthly Retainer plan
  const monthlyRetainerFeatures = [
    "Work Directly With A Senior Product Designer",
    "Async-first Collaboration (slack, Notion, Loom)",
    "Unlimited Design Requests In A Task Queue",
    "Dev-ready Figma Files & Framer Builds",
    "Prioritized Weekly Delivery",
    "Ux Feedback, Product Strategy, And Micro-consulting Included",
  ];

  // Feature data for Custom One-time Project plan
  const customProjectFeatures = [
    "Fixed Scope, Timeline, And Price.",
    "Strategy, Flows, Wireframes, And Polished Ui.",
    "Dev-ready Figma Files Or Framer-built Websites.",
    "Weekly Async Reviews With Loom Walkthroughs.",
    "Handoff Support Or Live Publishing Included.",
    "One Project. One Payment. No Surprises.",
  ];

  return (
    <section
      className="relative w-full bg-background py-12 md:py-16 lg:py-20 scroll-mt-10"
      id={navItemMap.PRICING}
    >
      <div className="container px-4 lg:px-0">
        <SectionAnimationWrapper>
          <div className="flex flex-col items-start gap-8 md:gap-10">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 w-full">
              <div className="flex flex-col items-start gap-4">
                <div className="inline-flex items-center gap-2.5">
                  <img
                    className="w-5 h-5"
                    alt="Frame"
                    src="/src/images/component_svg.svg"
                  />
                  <div className="[font-family:'Geist',Helvetica] font-medium text-[#b3b3b3] text-base">
                    PRICING
                  </div>
                </div>

                <h2 className="w-full lg:max-w-[484px] [font-family:'Geist',Helvetica] text-foreground text-[24px] md:text-[28px] lg:text-[32px] tracking-[-0.48px] md:tracking-[-0.56px] lg:tracking-[-0.64px] leading-[31.2px] md:leading-[36.4px] lg:leading-[41.6px]">
                  <span className="font-light tracking-[-0.20px]">
                    YOU'RE NOT PAYING FOR TIME
                    <br />
                  </span>
                  <span className="font-semibold tracking-[-0.20px]">
                    YOU'RE INVESTING IN RESULTS
                  </span>
                </h2>
              </div>

              <Button className="w-full lg:w-auto h-[44px] md:h-[50px] gap-1.5 px-4 md:px-5 py-3 md:py-3.5 rounded-xl shadow-[inset_0px_2px_2px_#ffffff40,0px_0px_0px_3px_#0a453033] bg-[linear-gradient(180deg,rgba(13,89,62,1)_0%,rgba(10,69,48,1)_100%)] opacity-0">
                <span className="[font-family:'Geist',Helvetica] font-semibold text-white text-sm md:text-base leading-6 text-center">
                  Book a 30-min free call
                </span>
              </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-4 w-full">
              {/* Monthly Retainer Card */}
              <Card className="w-full rounded-xl shadow-[inset_0px_2px_2px_#ffffff40,0px_0px_0px_3px_#0a453033] bg-[linear-gradient(180deg,rgba(13,89,62,1)_0%,rgba(10,69,48,1)_100%)] border-none">
                <CardContent className="p-4 md:p-6 pt-6 md:pt-8">
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-col gap-4">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex flex-col gap-1">
                          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-2.5">
                            <h3 className="[font-family:'Geist',Helvetica] font-semibold text-white text-[24px] md:text-[28px] lg:text-[32px] tracking-[-0.48px] md:tracking-[-0.56px] lg:tracking-[-0.64px] leading-[31.2px] md:leading-[36.4px] lg:leading-[51.2px]">
                              Monthly Retainer
                            </h3>
                            <Badge className="bg-background text-black px-3 md:px-4 py-1 rounded-[50px] w-fit">
                              <span className="[font-family:'Geist',Helvetica] font-normal text-sm md:text-base tracking-[-0.28px] md:tracking-[-0.32px] leading-[22.4px] md:leading-[25.6px]">
                                Popular
                              </span>
                            </Badge>
                          </div>
                          <p className="[font-family:'Geist',Helvetica] font-medium text-white text-base md:text-lg tracking-[-0.32px] md:tracking-[-0.36px] leading-[22.4px] md:leading-[25.2px]">
                            YOUR ON-DEMAND PRODUCT DESIGNER
                          </p>
                        </div>
                        <div className="relative flex flex-col items-start md:items-end justify-end w-[149px] h-[58px]">
                          <p className="[font-family:'Geist',Helvetica] font-semibold text-white text-[32px] md:text-[38px] lg:text-[44px] tracking-[-0.64px] md:tracking-[-0.76px] lg:tracking-[-0.88px] leading-[1]">
                            $2,999
                          </p>
                          <span className=" top-0 right-0 text-sm md:text-base lg:text-lg font-normal tracking-[-0.28px] md:tracking-[-0.32px] leading-[1] text-white">
                            /month
                          </span>
                        </div>
                      </div>

                      <Separator className="bg-background/20 h-px" />

                      <p className="[font-family:'Geist',Helvetica] font-normal text-white text-sm md:text-base tracking-[-0.28px] md:tracking-[-0.32px] leading-[22.4px] md:leading-[25.6px]">
                        For Teams That Need Quick, Consistent Design Without The
                        Overhead.
                      </p>
                    </div>

                    <Button
                      variant="outline"
                      className="w-full sm:w-auto h-[50px] px-4 md:px-5 py-3 rounded-lg border border-solid border-[#dfdfb8] shadow-shadow-xs bg-[linear-gradient(180deg,rgba(247,247,237,1)_0%,rgba(240,240,221,1)_100%)] font-['Geist',Helvetica] font-semibold text-[#292929] text-sm md:text-base"
                    >
                      BOOK FREE 30-MIN STRATEGY CALL
                    </Button>

                    <p className="[font-family:'Geist',Helvetica] font-semibold text-white text-sm md:text-base tracking-[-0.28px] md:tracking-[-0.32px] leading-[22.4px] md:leading-[25.6px]">
                      Includes:
                    </p>

                    <div className="flex flex-col gap-1.5">
                      {monthlyRetainerFeatures.map((feature, index) => (
                        <div key={index} className="flex items-center gap-2.5">
                          <div className="w-6 h-[23.64px] bg-[url(/src/images/bullet_point_svg.svg)] bg-[100%_100%] shrink-0" />
                          <p className="[font-family:'Geist',Helvetica] font-normal text-white text-sm md:text-base tracking-[-0.28px] md:tracking-[-0.32px] leading-[22.4px] md:leading-[25.6px]">
                            {feature}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Custom One-time Project Card */}
              <Card className="w-full rounded-xl border border-solid border-[#d9d9d9] bg-background">
                <CardContent className="p-4 md:p-6 pt-6 md:pt-8">
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-col gap-4">
                      <div className="flex items-center gap-4">
                        <div className="flex flex-col gap-1">
                          <h3 className="[font-family:'Geist',Helvetica] font-semibold text-foreground text-[24px] md:text-[28px] lg:text-[32px] tracking-[-0.48px] md:tracking-[-0.56px] lg:tracking-[-0.64px] leading-[31.2px] md:leading-[36.4px] lg:leading-[51.2px]">
                            Custom One-time Project
                          </h3>
                          <p className="[font-family:'Geist',Helvetica] font-medium text-foreground text-base md:text-lg tracking-[-0.32px] md:tracking-[-0.36px] leading-[22.4px] md:leading-[25.2px]">
                            LAUNCH-READY DESIGN, NO STRINGS ATTACHED
                          </p>
                        </div>
                      </div>

                      <Separator className="bg-gray-200 h-px" />

                      <p className="[font-family:'Geist',Helvetica] font-normal text-foreground text-sm md:text-base tracking-[-0.28px] md:tracking-[-0.32px] leading-[22.4px] md:leading-[25.6px]">
                        For Founders Shipping Mvps, Landing Pages, Or Redesigns.
                      </p>
                    </div>

                    <Button className="w-full h-[44px] md:h-[50px] py-3 md:py-3.5 px-4 md:px-5 rounded-xl border-t border-[#0a4530] shadow-[inset_0px_2px_2px_#ffffff40,0px_0px_0px_3px_#f7f7f7] bg-[linear-gradient(180deg,rgba(13,89,62,1)_0%,rgba(10,69,48,1)_100%)] text-basewhite">
                      <span className="[font-family:'Geist',Helvetica] font-semibold text-sm md:text-base tracking-[0] leading-6 text-center">
                        BOOK FREE 30-MIN STRATEGY CALL
                      </span>
                    </Button>

                    <p className="[font-family:'Geist',Helvetica] font-semibold text-foreground text-sm md:text-base tracking-[-0.28px] md:tracking-[-0.32px] leading-[22.4px] md:leading-[25.6px]">
                      Includes:
                    </p>

                    <div className="flex flex-col gap-1.5">
                      {customProjectFeatures.map((feature, index) => (
                        <div key={index} className="flex items-center gap-2.5">
                          <div className="w-6 h-[23.64px] bg-[url(/src/images/bullet_point_svg.svg)] bg-[100%_100%] shrink-0" />
                          <p className="[font-family:'Geist',Helvetica] font-normal text-foreground text-sm md:text-base tracking-[-0.28px] md:tracking-[-0.32px] leading-[22.4px] md:leading-[25.6px]">
                            {feature}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </SectionAnimationWrapper>
      </div>
    </section>
  );
};
