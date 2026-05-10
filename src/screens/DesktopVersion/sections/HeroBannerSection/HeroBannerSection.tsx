import { SectionAnimationWrapper } from "../../../../components/AnimatedContent/SectionAnimationWrapper";
import BlurText from "../../../../components/ui/BlurText/BlurText";
import { Button } from "../../../../components/ui/button";

export const HeroBannerSection = (): JSX.Element => {
  return (
    <section className="w-full bg-background py-12 md:py-16 lg:py-20 scroll-mt-10">
      <div className="container px-4 lg:px-0 bg-[#f7f7f7] rounded-[24px] md:rounded-[32px] overflow-hidden">
        <SectionAnimationWrapper>
          <div className="md:bg-[url(/src/images/banner_cover.png)] bg-no-repeat bg-contain m-2 w-[calc(100%-16px)] bg-center py-16 md:py-24 lg:py-32">
            <div className="flex flex-col items-center gap-4 md:gap-5 max-w-[562px] mx-auto">
              <BlurText
                text="Transform Your Saas Idea Into A Launch-ready Product With Fast, Clear, And Growth-focused Design."
                delay={50}
                animateBy="words"
                direction="top"
                className="font-semibold text-[24px] md:text-[28px] lg:text-[32px] text-foreground text-center tracking-[-0.48px] md:tracking-[-0.56px] lg:tracking-[-0.64px] leading-[1.3] font-['Geist',Helvetica]"
              />

              <p className="font-normal justify-center items-center
 text-[rgba(102,102,102,1)] text-sm md:text-base text-center tracking-[0px] leading-[22.4px] md:leading-normal font-['Geist',Helvetica]">
                It&apos;s As Simple As Three Clear Steps. No Bloated Decks, No
                Endless Calls, No Delays.&nbsp;&nbsp;You Don&apos;t Even Need A
                Dev Team To Get Started.
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-3 mt-2 w-full sm:w-auto">
                <Button className="w-full sm:w-auto h-[44px] md:h-[50px] px-4 md:px-5 py-3 md:py-3.5 rounded-xl border-t border-[#0a4530] shadow-[inset_0px_2px_2px_#ffffff40,0px_0px_0px_3px_#f7f7f7] bg-[linear-gradient(180deg,rgba(13,89,62,1)_0%,rgba(10,69,48,1)_100%)] font-semibold text-basewhite text-sm md:text-base leading-6 font-['Geist',Helvetica]">
                  BOOK FREE 30-MIN STRATEGY CALL
                </Button>

                <Button
                  variant="outline"
                  className="w-full sm:w-auto px-4 md:px-5 py-3 rounded-lg border-solid border-[#dfdfb8] shadow-shadow-xs bg-[linear-gradient(180deg,rgba(247,247,237,1)_0%,rgba(240,240,221,1)_100%)] font-semibold text-[#292929] text-sm md:text-base leading-6 font-['Geist',Helvetica]"
                >
                  SEE PRICING
                </Button>
              </div>
            </div>
          </div>
        </SectionAnimationWrapper>
      </div>
    </section>
  );
};
