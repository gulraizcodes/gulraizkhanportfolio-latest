import { SectionAnimationWrapper } from "../../../../components/AnimatedContent/SectionAnimationWrapper";
import BlurText from "../../../../components/ui/BlurText/BlurText";
import { Button } from "../../../../components/ui/button";

export const HeroSection = (): JSX.Element => {
  return (
    <section id="hero" className="relative w-full py-16 md:py-24 lg:py-32 bg-background scroll-mt-10">
      <div className="container px-4 lg:px-0">
        <SectionAnimationWrapper>
          <div className="flex flex-col gap-6">
            <div className="flex flex-col max-w-[931px] gap-2 md:gap-[9px]">
              <p className="font-normal text-[#999999] text-sm md:text-base leading-[22.4px] font-['Geist',Helvetica]">
                Open for [July / Q3]
              </p>

              <BlurText
                text="I build launch-ready SaaS products in 6–8 weeks that customers love &amp; drive revenue."
                delay={100}
                animateBy="words"
                direction="top"
                className="font-medium text-foreground text-[32px] md:text-[48px] lg:text-[64px] tracking-[-1.28px] md:tracking-[-1.92px] lg:tracking-[-2.56px] leading-[36px] md:leading-[52px] lg:leading-[64px] font-['Geist',Helvetica]"
              />
            </div>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between w-full gap-6 lg:gap-4">
              <div className="flex flex-col items-start gap-4 lg:max-w-[750px]">
                <p className="font-normal text-[#999999] text-base md:text-lg leading-[22.4px] md:leading-[25.2px] font-['Geist',Helvetica]">
                  From idea to dev-ready design, I partner with founders to craft
                  fast, scalable, and conversion-focused products without the
                  need to micromanage.
                </p>

                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mt-2 w-full">
                  <Button className="w-full sm:w-auto h-[50px] px-4 md:px-5 py-3 md:py-3.5 rounded-xl border-t border-[#0a4530] shadow-[inset_0px_2px_2px_#ffffff40,0px_0px_0px_3px_#f7f7f7] bg-[linear-gradient(180deg,rgba(13,89,62,1)_0%,rgba(10,69,48,1)_100%)] font-['Geist',Helvetica] font-semibold text-basewhite text-sm md:text-base">
                    BOOK FREE 30-MIN STRATEGY CALL
                  </Button>

                  <Button
                    variant="outline"
                    className="w-full sm:w-auto h-[50px] px-4 md:px-5 py-3 rounded-lg border border-solid border-[#dfdfb8] shadow-shadow-xs bg-[linear-gradient(180deg,rgba(247,247,237,1)_0%,rgba(240,240,221,1)_100%)] font-['Geist',Helvetica] font-semibold text-[#292929] text-sm md:text-base"
                  >
                    VIEW PRICING
                  </Button>
                </div>
              </div>

              {/* Video container */}
              <div className="relative w-full lg:w-[378px] h-[200px] md:h-[234px] overflow-hidden rounded-lg bg-[#b3b3b3] lg:flex-shrink-0">
                <video
                  className="w-full h-full object-cover"
                  autoPlay
                  loop
                  muted
                  playsInline
                >
                  <source src="/placeholder-video.mp4" type="video/mp4" />
                </video>
              </div>
            </div>
          </div>
        </SectionAnimationWrapper>
      </div>
    </section>
  );
};
