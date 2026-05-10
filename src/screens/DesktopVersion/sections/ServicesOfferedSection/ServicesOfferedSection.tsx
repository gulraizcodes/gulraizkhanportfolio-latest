import { SectionAnimationWrapper } from "../../../../components/AnimatedContent/SectionAnimationWrapper";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";
import { navItemMap } from "../../DesktopVersion";

export const ServicesOfferedSection = (): JSX.Element => {
  // Service card data for mapping
  const serviceCards = [
    {
      icon: "/src/images/high_converting_svg.svg",
      title: "High-converting Landing Page Design",
      description:
        "Design Responsive Landing Pages In Framer Focusing on Conversions, Performance, and UX. ",
    },
    {
      icon: "/src/images/end-to-end_svg.svg",
      title: "End-to-End MVP UX/UI Design",
      description:
        "Create Ux/ui Designs For Saas Mvps, Including Wireframes And Dev-ready Figma Files For Startups.",
    },
    {
      icon: "src/images/scalable_design_system.svg",
      title: "Scalable Design Systems In Figma",
      description:
        "Develop Reusable Components And Styles In Figma For Consistent Design Across Scaling Teams.",
    },
    {
      icon: "/src/images/framer_svg.svg",
      title: "Framer Website Development",
      description:
        "Convert Figma Designs Into Responsive Framer Websites With Cms Setup And Mobile-first Layouts.",
    },
    {
      icon: "/src/images/product_strategy_svg.svg",
      title: "Product Strategy And UX Consulting",
      description:
        "Collaborate Async To Improve UX Flow And Product Structure For Founders Needing Design Direction.",
    },
    {
      icon: "/src/images/conversion_focused_svg.svg",
      title: "Conversion-focused Website Copywriting",
      description:
        "Write Clear, Persuasive Copy For Landing Pages That Drive Signups, Demos, Or Sales.",
    },
    {
      icon: "/src/images/ux_review_svg.svg",
      title: "UX Review And Improvement Plan",
      description:
        "Audit Products/mvps With Loom Walkthroughs And Figma Comments To Enhance Usability And Flow.",
    },
    {
      icon: "/src/images/pitch_deck_presentation_svg.svg",
      title: "Pitch Deck Presentation",
      description:
        "Design Investor-ready Visuals And Mockups For Pitch Decks And Fundraising.",
    },
  ];

  return (
    <section
      className="w-full bg-background py-12 md:py-16 lg:py-20 scroll-mt-10"
      id={navItemMap.SERVICES}
    >
      <div className="container px-4 lg:px-0">
        <SectionAnimationWrapper>
          <div className=" flex flex-col items-start gap-8 md:gap-10">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 w-full">
              <div className="flex flex-col items-start gap-4">
                <div className="flex items-center gap-2.5">
                  <img
                    className="w-5 h-5"
                    alt="Frame"
                    src="/src/images/component_svg.svg"
                  />
                  <div className="text-[#b3b3b3] [font-family:'Geist',Helvetica] font-medium text-base text-center">
                    SERVICES
                  </div>
                </div>

                <h2 className="[font-family:'Geist',Helvetica] text-[24px] md:text-[28px] lg:text-[32px] tracking-[-0.48px] md:tracking-[-0.56px] lg:tracking-[-0.64px]">
                  <span className="font-light text-foreground tracking-[-0.20px] leading-[0.1px]">
                    I DON'T DO EVERYTHING, <br />
                  </span>
                  <span className="font-semibold text-foreground tracking-[-0.20px] leading-[41.6px]">
                    JUST WHAT WORKS BEST.
                  </span>
                </h2>
              </div>

              <Button className="w-full lg:w-auto h-[44px] md:h-[50px] px-4 md:px-5 py-3 md:py-3.5 rounded-xl border-t border-[#0a4530] shadow-[inset_0px_2px_2px_#ffffff40,0px_0px_0px_3px_#f7f7f7] bg-[linear-gradient(180deg,rgba(13,89,62,1)_0%,rgba(10,69,48,1)_100%)]">
                <span className="[font-family:'Geist',Helvetica] font-semibold text-basewhite text-sm md:text-base leading-6 text-center">
                  BOOK FREE 30-MIN STRATEGY CALL
                </span>
              </Button>
            </div>

            <div className="flex flex-wrap w-full gap-3">
              {serviceCards.map((service, index) => (
                <Card
                  key={index}
                  className="border-none shadow-none p-3 md:p-4 flex flex-col items-start justify-between w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
                >
                  <img
                    className="w-6 h-6 mb-4"
                    alt="Service icon"
                    src={service.icon}
                  />
                  <CardContent className="p-0 flex flex-col items-start gap-2 h-[100px] mb-4 md:mb-5 lg:mb-0">
                    <h3 className="w-full [font-family:'Geist',Helvetica] font-semibold text-foreground text-base md:text-lg tracking-[-0.32px] md:tracking-[-0.36px] leading-[22.4px] md:leading-[25.2px]">
                      {service.title}
                    </h3>
                    <p className="[font-family:'Geist',Helvetica] font-normal text-foreground text-sm md:text-base tracking-[-0.28px] md:tracking-[-0.32px] leading-[22.4px] md:leading-[25.6px] w-full max-w-[376px]">
                      {service.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </SectionAnimationWrapper>
      </div>
    </section>
  );
};
