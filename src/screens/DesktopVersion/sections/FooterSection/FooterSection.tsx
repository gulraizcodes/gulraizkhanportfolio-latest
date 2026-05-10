import { SectionAnimationWrapper } from "../../../../components/AnimatedContent/SectionAnimationWrapper";
import { Avatar, AvatarImage } from "../../../../components/ui/avatar";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

export const FooterSection = (): JSX.Element => {
  // Social media data for mapping
  // Replace the icon file names below with your social media icons from /src/images
  const socialMediaLinks = [
    { src: "/src/images/facebook_svg.svg", alt: "Facebook" },
    { src: "/src/images/dribbble_svg.svg", alt: "Dribbble" },
    { src: "/src/images/figma_svg.svg", alt: "Figma" },
    { src: "/src/images/Instagram_svg.svg", alt: "Instagram" },
    { src: "/src/images/linkedin_svg.svg", alt: "LinkedIn" },
    { src: "/src/images/X_svg.svg", alt: "Twitter" },
    { src: "/src/images/youtube_svg.svg", alt: "YouTube" },
  ];

  return (
    <footer className="flex flex-col w-full items-start gap-2.5 bg-[#0a4530] scroll-mt-10">
      <SectionAnimationWrapper>
        <div className="flex flex-col items-start w-full">
          <div className="w-full">
            <div className="container px-4 lg:px-0 py-8 md:py-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="flex flex-col lg:max-w-[466.01px] items-start justify-center gap-4">
                <div className="flex items-center gap-2.5">
                  <img
                    className="w-5 h-5"
                    alt="Frame"
                    src="/src/images/component_svg.svg"
                  />
                  <div className="w-fit font-medium text-white text-sm md:text-base text-center tracking-[0] leading-normal font-sans">
                    SCROLLED THIS FAR? LET&apos;S TALK
                  </div>
                </div>

                <div className="lg:w-[466.01px] font-sans text-white text-[24px] md:text-[28px] lg:text-[32px] tracking-[-0.48px] md:tracking-[-0.56px] lg:tracking-[-0.64px] leading-[31.2px] md:leading-[36.4px] lg:leading-[41.6px]">
                  <span className="font-light tracking-[-0.20px]">
                    GREAT IDEAS DESERVE
                    <br />
                  </span>
                  <span className="font-semibold tracking-[-0.20px]">
                    GREAT EXECUTION.
                  </span>
                </div>
              </div>

              <Button
                className="w-full lg:w-auto px-4 md:px-5 py-3 rounded-lg border border-solid border-[#dfdfb8] shadow-shadow-xs bg-[linear-gradient(180deg,rgba(247,247,237,1)_0%,rgba(240,240,221,1)_100%)]"
                variant="outline"
              >
                <span className="font-semibold text-[#292929] text-sm md:text-base leading-6 text-center font-sans">
                  BOOK A 30 MIN FREE STARTEGY CALL
                </span>
              </Button>
            </div>
          </div>

          <div className="w-full -mt-0.5">
            <div className="container px-4 lg:px-0 flex flex-col lg:flex-row lg:items-end gap-6">
              <Card className="flex-1 bg-[#083928] rounded-2xl border-none">
                <CardContent className="p-4 md:p-6">
                  <div className="flex flex-col lg:w-[356px] items-start gap-4 md:gap-6">
                    <div className="flex flex-col items-start gap-4 w-full">
                      <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
                        <Avatar className="w-[55.06px] h-[55.06px] bg-[#d9d9d9] rounded-[27.53px]">
                          <AvatarImage
                            className="object-cover"
                            alt="Gulraiz Khan"
                            src="/src/images/pfp.png"
                          />
                        </Avatar>
                        <div className="flex flex-col items-start gap-[3px]">
                          <div className="w-fit font-medium text-white text-xl md:text-2xl leading-normal font-sans">
                            Gulraiz Khan
                          </div>
                          <div className="w-fit font-medium text-white text-sm md:text-base leading-normal font-sans">
                            Product (UX.UI) Designer
                          </div>
                        </div>
                      </div>

                      <div className="w-full font-normal text-white text-sm md:text-base leading-normal font-sans">
                        Reach out if you need a quick, fast web designer ready
                        to your help business.
                      </div>
                    </div>

                    <div className="flex flex-col lg:w-[309px] items-start gap-2">
                      <div className="w-full font-medium text-white text-sm md:text-base leading-normal [font-family:'Geist',Helvetica]">
                        Contact me
                      </div>
                      <a
                        className="w-fit font-medium text-white text-lg md:text-xl lg:text-2xl leading-normal font-['Geist',Helvetica] break-all transition-opacity duration-200 hover:opacity-80"
                        href="mailto:hello@gulraiz.design"
                      >
                        hello@gulraiz.design
                      </a>
                    </div>

                    <div className="flex flex-col lg:w-[356px] items-start gap-2">
                      <div className="w-full font-medium text-white text-sm md:text-base leading-normal [font-family:'Geist',Helvetica]">
                        My socials
                      </div>
                      <div className="flex items-center gap-2 w-full flex-wrap">
                        {socialMediaLinks.map((social, index) => (
                          <div
                            key={`social-${index}`}
                            className="group relative flex items-center gap-2.5 p-2 md:p-2.5 bg-[#0a4530] rounded-2xl transition-all duration-300 ease-out hover:-translate-y-1 hover:bg-[#0d593e] hover:shadow-[0_8px_24px_rgba(0,0,0,0.18)] focus-within:-translate-y-1 focus-within:bg-[#0d593e] focus-within:shadow-[0_8px_24px_rgba(0,0,0,0.18)]"
                          >
                            <span className="pointer-events-none absolute left-1/2 bottom-full mb-2 -translate-x-1/2 rounded-md bg-white px-2 py-1 text-xs font-medium text-[#083928] opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100">
                              {social.alt}
                            </span>
                            <img
                              className="w-5 h-5 md:w-6 md:h-6"
                              alt={social.alt}
                              src={social.src}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <img
                className="w-full h-[200px] md:h-[250px] lg:h-[299px] -mt-0.5"
                alt="Frame"
                src="/src/images/footer-bottom-text.svg"
              />
            </div>
          </div>
        </div>
      </SectionAnimationWrapper>
    </footer>
  );
};
