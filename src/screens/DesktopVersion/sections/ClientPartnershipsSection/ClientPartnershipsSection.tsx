import { SectionAnimationWrapper } from "../../../../components/AnimatedContent/SectionAnimationWrapper";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";
import { navItemMap } from "../../DesktopVersion";

export const ClientPartnershipsSection = (): JSX.Element => {
  // Client type data for mapping
  const clientTypes = [
    {
      icon: "/src/images/startup_teams_svg.svg",
      title: "STARTUP TEAMS",
      subtitle: "Moving Fast And Wearing Multiple Hats",
      description:
        "I Simplify Design Decisions So Your Team Can Build, Test, And Grow Faster.",
    },
    {
      icon: "/src/images/solo_tech_founder_svg.svg",
      isImage: true,
      title: "SOLO TECH FOUNDERS",
      subtitle: "You Can Build, But Need Strong Design",
      description:
        "I Turn Your Logic Into Intuitive User Experiences That Make Sense Instantly.",
    },
    {
      icon: "/src/images/saas_founders_svg.svg",
      isBackground: true,
      title: "SAAS FOUNDERS",
      subtitle: "Building Something From 0 To 1",
      description:
        "I Turn Early-stage Ideas Into Launch-ready, Scalable, And Usable Product Experiences.",
    },
    {
      icon: "src/images/product_managers_svg.svg",
      title: "PRODUCT MANAGERS",
      subtitle: "Need Execution Without Hand-holding",
      description:
        "I Deliver Clean Design Systems, Flows, And Files That Your Devs Can Ship Easily.",
    },
    {
      icon: "/src/images/early_state_startups.svg",
      isImage: true,
      iconStyles: "w-[25px] h-[31px] left-[3px] absolute top-0",
      title: "EARLY-STAGE STARTUPS",
      subtitle: "Pre-mvp, Pre-funding, Full Chaos Mode",
      description:
        "I Bring Clarity, Structure, And Speed To Help You Move From Chaos To Launch.",
    },
    {
      icon: "/src/images/remote_product_teams.svg",
      title: "REMOTE PRODUCT TEAMS",
      subtitle: "Async-first And Globally Distributed",
      description:
        "I Fit Into Your Workflow With Clean Files, Looms, And Clear Async Collaboration.",
    },
  ];

  return (
    <section
      className="w-full bg-background py-12 md:py-16 lg:py-20 scroll-mt-10"
      id={navItemMap.WHO_I_WORK_WITH}
    >
      <div className="container px-4 lg:px-0">
        <SectionAnimationWrapper>
          {/* Header section */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-12 md:mb-16">
            <div className="flex flex-col items-start gap-4">
              <div className="inline-flex items-center gap-2.5">
                <img
                  className="w-5 h-5"
                  alt="Frame"
                  src="/src/images/component_svg.svg"
                />
                <div className="font-medium text-[#b3b3b3] text-base [font-family:'Geist',Helvetica]">
                  WHO I WORK WITH
                </div>
              </div>

              <div className="lg:max-w-[433.76px] [font-family:'Geist',Helvetica] text-foreground text-[24px] md:text-[28px] lg:text-[32px] tracking-[-0.48px] md:tracking-[-0.56px] lg:tracking-[-0.64px] leading-[31.2px] md:leading-[36.4px] lg:leading-[41.6px]">
                <span className="font-light tracking-[-0.20px]">
                  I HELP TEAMS TURN
                  <br />
                </span>
                <span className="font-semibold tracking-[-0.20px]">
                  IDEAS INTO PRODUCTS
                </span>
              </div>
            </div>

            <Button className="w-full lg:w-auto h-[44px] md:h-[50px] px-4 md:px-5 py-3 md:py-3.5 rounded-xl border-t border-[#0a4530] shadow-[inset_0px_2px_2px_#ffffff40,0px_0px_0px_3px_#f7f7f7] bg-[linear-gradient(180deg,rgba(13,89,62,1)_0%,rgba(10,69,48,1)_100%)]">
              <span className="font-semibold text-basewhite text-sm md:text-base leading-6 [font-family:'Geist',Helvetica] text-center">
                BOOK FREE 30-MIN STRATEGY CALL
              </span>
            </Button>
          </div>

          {/* Client types grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-x-[24px] md:gap-y-[40px]">
            {clientTypes.map((client, index) => (
              <Card
                key={index}
                className="border-none shadow-none bg-transparent"
              >
                <CardContent className="p-0 flex flex-col items-start gap-3 md:gap-4">
                  {/* Icon rendering based on type */}
                  {client.isBackground ? (
                    <img
                      className="w-[31.62px] h-[31.62px]"
                      alt="Group"
                      src={client.icon}
                    />
                  ) : client.isImage ? (
                    <div className="relative w-8 h-8">
                      <img
                        className={
                          client.iconStyles ||
                          "w-[31px] h-8 left-0 absolute top-0"
                        }
                        alt="Group"
                        src={client.icon}
                      />
                    </div>
                  ) : (
                    <img className="w-8 h-8" alt="Frame" src={client.icon} />
                  )}

                  <div className="flex flex-col items-start gap-2 md:gap-3 w-full">
                    <div className="flex flex-col items-start gap-1 w-full">
                      <div className="w-full [font-family:'Geist',Helvetica] font-semibold text-foreground text-base md:text-lg tracking-[-0.32px] md:tracking-[-0.36px] leading-[22.4px] md:leading-[25.2px]">
                        {client.title}
                      </div>
                      <div className="w-full [font-family:'Geist',Helvetica] font-light text-foreground text-sm md:text-base tracking-[-0.28px] md:tracking-[-0.32px] leading-[22.4px] md:leading-[25.6px]">
                        {client.subtitle}
                      </div>
                    </div>
                    <div className="w-full [font-family:'Geist',Helvetica] font-normal text-[rgba(102,102,102,1)] text-sm md:text-base tracking-[-0.28px] md:tracking-[-0.32px] leading-[22.4px] md:leading-[25.6px]">
                      {client.description}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </SectionAnimationWrapper>
      </div>
    </section>
  );
};
