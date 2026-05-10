import { SectionAnimationWrapper } from "../../../../components/AnimatedContent/SectionAnimationWrapper";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";
import { navItemMap } from "../../DesktopVersion";

export const MainContentSection = (): JSX.Element => {
  // Testimonial data for mapping
  const testimonials = [
    {
      text: "Lorem Ipsum is Simply Dummy Text Of The Printing And Typesetting Industry. Lorem Ipsum Has Been The Industry's Standard Dummy Text Ever Since The 1500s, When An Unknown Printer Took A Galley Of Type And Scrambled It To Make A Type Specimen Book.",
      name: "PERSON NAME",
    },
    {
      text: "Lorem Ipsum is Simply Dummy Text Of The Printing And Typesetting Industry. Lorem Ipsum Has Been The Industry's Standard Dummy Text Ever Since The 1500s, When An Unknown Printer Took A Galley Of Type And Scrambled It To Make A Type Specimen Book.",
      name: "PERSON NAME",
    },
    {
      text: "Lorem Ipsum is Simply Dummy Text Of The Printing And Typesetting Industry. Lorem Ipsum Has Been The Industry's Standard Dummy Text Ever Since The 1500s, When An Unknown Printer Took A Galley Of Type And Scrambled It To Make A Type Specimen Book.",
      name: "PERSON NAME",
    },
  ];

  return (
    <section
      className="flex flex-col w-full items-center justify-center gap-2.5 py-12 md:py-16 lg:py-20 bg-background scroll-mt-10"
      id={navItemMap.TESTIMONIALS}
    >
      <div className="container px-4 lg:px-0">
        <SectionAnimationWrapper>
          <div className="flex flex-col w-full items-start gap-8 md:gap-[47px]">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 w-full">
              <div className="flex flex-col items-start gap-4">
                <div className="flex items-center gap-2.5">
                  <img
                    className="w-5 h-5"
                    alt="Frame"
                    src="/src/images/component_svg.svg"
                  />
                  <span className="[font-family:'Geist',Helvetica] font-medium text-[#b3b3b3] text-base">
                    TESTIMONIALS
                  </span>
                </div>

                <h2 className="lg:w-[433.76px] text-[24px] md:text-[28px] lg:text-[32px] tracking-[-0.48px] md:tracking-[-0.56px] lg:tracking-[-0.64px] leading-[31.2px] md:leading-[36.4px] lg:leading-[41.6px] [font-family:'Geist',Helvetica] text-foreground">
                  <span className="font-light tracking-[-0.20px]">
                    WORKS FROM FOUNDERS
                    <br />
                  </span>
                  <span className="font-semibold tracking-[-0.20px]">
                    I'VE PARTNERED WITH
                  </span>
                </h2>
              </div>

              <Button className="w-full lg:w-auto h-[44px] md:h-[50px] px-4 md:px-5 py-3 md:py-3.5 rounded-xl border-t border-[#0a4530] shadow-[inset_0px_2px_2px_#ffffff40,0px_0px_0px_3px_#f7f7f7] bg-[linear-gradient(180deg,rgba(13,89,62,1)_0%,rgba(10,69,48,1)_100%)]">
                <span className="[font-family:'Geist',Helvetica] font-semibold text-basewhite text-sm md:text-base leading-6 text-center">
                  BOOK FREE 30-MIN STRATEGY CALL
                </span>
              </Button>
            </div>

            <div className="flex flex-col lg:flex-row w-full gap-6 lg:gap-8">
              {testimonials.map((testimonial, index) => (
                <Card
                  key={index}
                  className="flex-1 bg-transparent border-none shadow-none"
                >
                  <CardContent className="flex flex-col gap-4 p-0">
                    <p className="[font-family:'Geist',Helvetica] font-normal text-foreground text-sm md:text-base tracking-[-0.28px] md:tracking-[-0.32px] leading-[22.4px] md:leading-[25.6px]">
                      {testimonial.text}
                    </p>
                    <strong className="[font-family:'Geist',Helvetica] font-semibold text-foreground text-base md:text-lg tracking-[-0.32px] md:tracking-[-0.36px] leading-[22.4px] md:leading-[25.2px]">
                      {testimonial.name}
                    </strong>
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
