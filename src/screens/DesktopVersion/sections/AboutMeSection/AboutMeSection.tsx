import { SectionAnimationWrapper } from "../../../../components/AnimatedContent/SectionAnimationWrapper";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

export const AboutMeSection = (): JSX.Element => {
  // Card data for mapping
  const cards = [
    {
      id: 1,
      icon: "/frame-22.svg",
      category: "Real Experience",
      title: "5+ Years In Product Design",
      description:
        "From Mvps To Growth-stage Saas, I've Helped Startups Launch, Validate, And Scale With Design That Drives Results.",
      position: "col-span-1 row-span-1",
    },
    {
      id: 2,
      icon: "/frame-25.svg",
      category: "Design Partner",
      title: "One Point Of Contact",
      description:
        "Work Directly With A Senior Product Designer Who Handles Strategy, Ux, Ui, And Delivery. No Handoffs. No Fluff.",
      position: "col-span-1 row-span-1",
    },
    {
      id: 3,
      icon: "/frame-29.svg",
      category: "Client Trust",
      title: "95% Satisfaction Rate",
      description:
        "Founders Value My Async Process, Sharp Product Thinking, And Ability To Turn Ambiguity Into Clarity.",
      position: "col-span-1 row-span-1",
    },
    {
      id: 4,
      icon: "/frame-18.svg",
      category: "Projects Delivered",
      title: "12+ Products & Websites",
      description:
        "I've Designed For Startups, Solo Founders, Saas Teams, And Early-stage Accelerators Across Multiple Domains.",
      position: "col-span-1 row-span-1",
    },
    {
      id: 5,
      icon: "/frame-16.svg",
      category: "Global Reach",
      title: "Worked In 12+ Countries",
      description:
        "I Collaborate Remotely With Clients In The Us, Eu, And Apac, Wherever Fast-moving Teams Need Design Leadership.",
      position: "col-span-1 row-span-1",
    },
  ];

  return (
    <section className="w-full bg-background py-12 md:py-16 lg:py-20 scroll-mt-10">
      <div className="container px-4 lg:px-0">
        <SectionAnimationWrapper>
          <div className="flex flex-col gap-10">
            {/* Header section */}
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 w-full">
              <div className="flex flex-col gap-4 lg:max-w-[618px]">
                <div className="flex items-center gap-2.5">
                  <img
                    className="w-5 h-5"
                    alt="Frame"
                    src="/src/images/component_svg.svg"
                  />
                  <span className="font-medium text-[#b3b3b3] text-base [font-family:'Geist',Helvetica]">
                    ABOUT ME
                  </span>
                </div>

                <h2 className="[font-family:'Geist',Helvetica] text-foreground text-[24px] md:text-[28px] lg:text-[32px] tracking-[-0.48px] md:tracking-[-0.56px] lg:tracking-[-0.64px] leading-[31.2px] md:leading-[36.4px] lg:leading-[41.6px]">
                  <span className="font-light tracking-[-0.20px]">
                    SR. PRODUCT DESIGNER WITH 5+ YEARS
                    <br />
                  </span>
                  <span className="font-semibold tracking-[-0.20px]">
                    DESIGNING SAAS, MVPs & WEBSITES.
                  </span>
                </h2>
              </div>

              <Button className="w-full lg:w-auto h-[44px] md:h-[50px] px-4 md:px-5 py-3 md:py-3.5 rounded-xl border-t border-[#0a4530] shadow-[inset_0px_2px_2px_#ffffff40,0px_0px_0px_3px_#f7f7f7] bg-[linear-gradient(180deg,rgba(13,89,62,1)_0%,rgba(10,69,48,1)_100%)] text-basewhite font-semibold [font-family:'Geist',Helvetica] text-sm md:text-base">
                BOOK FREE 30-MIN STRATEGY CALL
              </Button>
            </div>

            {/* Cards grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {/* Real Experience */}
              <Card className="border border-solid border-[#191919] rounded-2xl">
                <CardContent className="flex flex-col justify-between p-6 h-full  lg:gap-16">
                  <div className="flex items-center gap-2 w-full mb-4 md:mb-5 lg:mb-0">
                    <img
                      className="w-5 h-5"
                      alt="Frame"
                      src=" /src/images/real_experience_svg.svg"
                    />
                    <span className="flex-1 [font-family:'Geist',Helvetica] font-normal text-foreground text-base tracking-[-0.32px] leading-[20.8px]">
                      {cards[0].category}
                    </span>
                  </div>
                  <div className="flex flex-col items-start gap-3 w-full mt-auto">
                    <h3 className="[font-family:'Geist',Helvetica] font-[550] text-foreground text-lg md:text-xl lg:text-2xl tracking-[-0.36px] md:tracking-[-0.40px] lg:tracking-[-0.48px] leading-[25.2px] md:leading-[28px] lg:leading-[31.2px]">
                      {cards[0].title}
                    </h3>
                    <p className="[font-family:'Geist',Helvetica] font-normal text-[#666666] text-base tracking-[-0.32px] leading-6">
                      {cards[0].description}
                    </p>
                  </div>
                </CardContent>
              </Card>
              {/* Design Partner */}
              <Card className="border border-solid border-[#191919] rounded-2xl row-span-2">
                <CardContent className="flex flex-col justify-between p-6 h-full">
                  <div className="flex items-center gap-2 w-full mb-4 md:mb-5 lg:mb-0">
                    <img
                      className="w-5 h-5"
                      alt="Frame"
                      src=" /src/images/design_partner_svg.svg"
                    />
                    <span className="flex-1 [font-family:'Geist',Helvetica] font-normal text-foreground text-base tracking-[-0.32px] leading-[20.8px]">
                      {cards[1].category}
                    </span>
                  </div>
                  <div className="flex flex-col items-start gap-3 w-full mt-auto">
                    <h3 className="[font-family:'Geist',Helvetica] font-[550] text-foreground text-lg md:text-xl lg:text-2xl tracking-[-0.36px] md:tracking-[-0.40px] lg:tracking-[-0.48px] leading-[25.2px] md:leading-[28px] lg:leading-[31.2px]">
                      {cards[1].title}
                    </h3>
                    <p className="[font-family:'Geist',Helvetica] font-normal text-[#666666] text-base tracking-[-0.32px] leading-6">
                      {cards[1].description}
                    </p>
                  </div>
                </CardContent>
              </Card>
              {/* Client Trust */}
              <Card className="border border-solid border-[#191919] rounded-2xl">
                <CardContent className="flex flex-col justify-between p-6 h-full">
                  <div className="flex items-center gap-2 w-full mb-4 md:mb-5 lg:mb-0">
                    <img
                      className="w-5 h-5"
                      alt="Frame"
                      src="src/images/client_trust_svg.svg"
                    />
                    <span className="flex-1 [font-family:'Geist',Helvetica] font-normal text-foreground text-base tracking-[-0.32px] leading-[20.8px]">
                      {cards[2].category}
                    </span>
                  </div>
                  <div className="flex flex-col items-start gap-3 w-full mt-auto">
                    <h3 className="[font-family:'Geist',Helvetica] font-[550] text-foreground text-lg md:text-xl lg:text-2xl tracking-[-0.36px] md:tracking-[-0.40px] lg:tracking-[-0.48px] leading-[25.2px] md:leading-[28px] lg:leading-[31.2px]">
                      {cards[2].title}
                    </h3>
                    <p className="[font-family:'Geist',Helvetica] font-normal text-[#666666] text-base tracking-[-0.32px] leading-6">
                      {cards[2].description}
                    </p>
                  </div>
                </CardContent>
              </Card>
              {/* Projects Delivered */}
              <Card className="border border-solid border-[#191919] rounded-2xl">
                <CardContent className="flex flex-col justify-between p-6 h-full lg:gap-16">
                  <div className="flex items-center gap-2 w-full mb-4 md:mb-5 lg:mb-0">
                    <img
                      className="w-5 h-5"
                      alt="Frame"
                      src="src/images/projects_delivered_svg.svg"
                    />
                    <span className="flex-1 [font-family:'Geist',Helvetica] font-normal text-foreground text-base tracking-[-0.32px] leading-[20.8px]">
                      {cards[3].category}
                    </span>
                  </div>
                  <div className="flex flex-col items-start gap-3 w-full mt-auto">
                    <h3 className="[font-family:'Geist',Helvetica] font-[550] text-foreground text-lg md:text-xl lg:text-2xl tracking-[-0.36px] md:tracking-[-0.40px] lg:tracking-[-0.48px] leading-[25.2px] md:leading-[28px] lg:leading-[31.2px]">
                      {cards[3].title}
                    </h3>
                    <p className="[font-family:'Geist',Helvetica] font-normal text-[#666666] text-base tracking-[-0.32px] leading-6">
                      {cards[3].description}
                    </p>
                  </div>
                </CardContent>
              </Card>
              {/* Global Reach */}
              <Card className="border border-solid border-[#191919] rounded-2xl">
                <CardContent className="flex flex-col justify-between p-6 h-full">
                  <div className="flex items-center gap-2 w-full mb-4 md:mb-5 lg:mb-0">
                    <img
                      className="w-5 h-5"
                      alt="Frame"
                      src="src/images/global_reach_svg.svg"
                    />
                    <span className="flex-1 [font-family:'Geist',Helvetica] font-normal text-foreground text-base tracking-[-0.32px] leading-[20.8px]">
                      {cards[4].category}
                    </span>
                  </div>
                  <div className="flex flex-col items-start gap-3 w-full mt-auto">
                    <h3 className="[font-family:'Geist',Helvetica] font-[550] text-foreground text-lg md:text-xl lg:text-2xl tracking-[-0.36px] md:tracking-[-0.40px] lg:tracking-[-0.48px] leading-[25.2px] md:leading-[28px] lg:leading-[31.2px]">
                      {cards[4].title}
                    </h3>
                    <p className="[font-family:'Geist',Helvetica] font-normal text-[rgba(102,102,102,1)] text-base tracking-[-0.32px] leading-6">
                      {cards[4].description}
                    </p>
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
