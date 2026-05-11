import { SectionAnimationWrapper } from "../../../../components/AnimatedContent/SectionAnimationWrapper";
import { Avatar, AvatarImage } from "../../../../components/ui/avatar";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

const ff = "[font-family:'Geist',Helvetica]";

/** Laptop / product mock — `src/images/project-images/footer-image.png` */
const FOOTER_IMAGE = "/src/images/project-images/footer-image.png";

/** Gradient “gulraiz” wordmark below the footer card row */
const FOOTER_GRADIENT = "/src/images/footer-gradient.svg";

export const FooterSection = (): JSX.Element => {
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
    <footer className={`flex w-full flex-col bg-[#0a4530] scroll-mt-10 ${ff}`}>
      <SectionAnimationWrapper>
        <div className="flex w-full flex-col">
          {/* Top CTA */}
          <div className="w-full">
            <div className="container flex flex-col justify-between gap-6 px-4 py-8 md:py-10 lg:flex-row lg:items-center lg:px-0">
              <div className="flex max-w-[466px] flex-col justify-center gap-4">
                <div className="flex items-center gap-2.5">
                  <img className="h-5 w-5 shrink-0" alt="" src="/src/images/component_svg.svg" decoding="async" />
                  <p className="text-sm font-medium text-white md:text-base">SCROLLED THIS FAR? LET&apos;S TALK</p>
                </div>

                <div className="text-[24px] font-sans leading-[1.25] tracking-[-0.02em] text-white md:text-[28px] lg:text-[32px]">
                  <span className="font-light">GREAT IDEAS DESERVE</span>
                  <br />
                  <span className="font-semibold">GREAT EXECUTION. LET&apos;S TALK.</span>
                </div>
              </div>

              <Button
                className="w-full rounded-lg border border-solid border-[#dfdfb8] px-4 shadow-shadow-xs lg:w-auto bg-[linear-gradient(180deg,rgba(247,247,237,1)_0%,rgba(240,240,221,1)_100%)]"
                variant="outline"
              >
                <span className="text-center text-sm font-bold uppercase tracking-wide text-[#292929] md:text-base">
                  BOOK A 30 MIN FREE STRATEGY CALL
                </span>
              </Button>
            </div>
          </div>

          {/* Single wrapper: contact card + laptop mockup (side by side) */}
          <div className="container px-4 pb-6 lg:px-0 lg:pb-8">
            <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2 lg:gap-8">
              <Card className="min-w-0 flex-1 rounded-2xl border border-white/10 bg-[#083928] shadow-none">
                <CardContent className="p-4 md:p-6">
                  <div className="flex flex-col items-start gap-4 md:gap-6 lg:max-w-[400px]">
                    <div className="flex w-full flex-col gap-4">
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                        <Avatar className="h-[55px] w-[55px] shrink-0 rounded-full bg-[#d9d9d9]">
                          <AvatarImage className="object-cover" alt="Gulraiz Khan" src="/src/images/pfp.png" />
                        </Avatar>
                        <div className="flex flex-col gap-[3px]">
                          <p className="text-xl font-medium text-white md:text-2xl">Gulraiz Khan</p>
                          <p className="text-sm font-medium text-white/85 md:text-base">Product (UX.UI) Designer</p>
                        </div>
                      </div>

                      <p className="text-sm font-normal leading-relaxed text-white md:text-base">
                        Reach out if you need a quick, fast web designer ready to help your business.
                      </p>
                    </div>

                    <div className="flex flex-col gap-2">
                      <p className="text-sm font-medium text-white md:text-base">Contact me</p>
                      <a
                        className="w-fit break-all text-lg font-medium text-white transition-opacity hover:opacity-80 md:text-xl lg:text-2xl"
                        href="mailto:hello@gulraiz.design"
                      >
                        hello@gulraiz.design
                      </a>
                    </div>

                    <div className="flex w-full flex-col gap-2">
                      <p className="text-sm font-medium text-white md:text-base">My socials</p>
                      <div className="flex flex-wrap gap-2">
                        {socialMediaLinks.map((social, index) => (
                          <div
                            key={`social-${social.alt}-${index}`}
                            className="group relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0a4530]/95 ring-1 ring-white/15 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-[#0d593e] hover:shadow-[0_8px_24px_rgba(0,0,0,0.2)] focus-within:-translate-y-0.5 focus-within:bg-[#0d593e]"
                          >
                            <span className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 -translate-x-1/2 rounded-md bg-white px-2 py-1 text-xs font-medium text-[#083928] opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100">
                              {social.alt}
                            </span>
                            <img className="h-5 w-5" alt="" src={social.src} decoding="async" />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="flex min-h-[clamp(220px,52vw,420px)] min-w-0 w-full lg:h-full lg:min-h-0">
                <div className="relative min-h-0 w-full flex-1 overflow-hidden rounded-2xl bg-[#141414] ring-1 ring-white/10">
                  <img
                    className="absolute inset-0 h-full w-full object-cover object-center drop-shadow-[0_20px_40px_rgba(0,0,0,0.35)]"
                    alt="Portfolio website preview"
                    src={FOOTER_IMAGE}
                    decoding="async"
                    sizes="(max-width: 1023px) 100vw, min(640px, 50vw)"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Gradient “gulraiz” wordmark — same horizontal max as container above; scales down on small screens */}
          <div className="container px-4 pt-4 lg:px-0 lg:pt-6" aria-hidden>
            <img
              className="mx-auto block aspect-[1240/275] h-auto w-full max-w-full object-contain object-center select-none opacity-[0.45]"
              alt=""
              src={FOOTER_GRADIENT}
              decoding="async"
            />
          </div>
        </div>
      </SectionAnimationWrapper>
    </footer>
  );
};
