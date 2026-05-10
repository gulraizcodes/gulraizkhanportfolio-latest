import { SectionAnimationWrapper } from "../../../../components/AnimatedContent/SectionAnimationWrapper";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";
import { Input } from "../../../../components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../../components/ui/select";
import { Textarea } from "../../../../components/ui/textarea";

export const ContactFormSection = (): JSX.Element => {
  // Data for the bullet points in the booking card
  const expectationItems = [
    { icon: "/src/images/bullet-point.svg", text: "A Brief Introduction" },
    { icon: "/src/images/bullet-point.svg", text: "An Overview Of Your Project" },
    { icon: "/src/images/bullet-point.svg", text: "Clarity On How I Can Help" },
  ];

  return (
    <section className="relative w-full bg-background py-12 md:py-16 lg:py-20 scroll-mt-10">
      <div className="container px-4 lg:px-0">
        <SectionAnimationWrapper>
          <div className="flex flex-col w-full items-start gap-8 md:gap-10">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 w-full">
              <div className="lg:max-w-[431.1px] flex flex-col items-start gap-4">
                <div className="inline-flex items-center gap-2.5">
                  <img
                    className="w-5 h-5"
                    alt="Frame"
                    src="/src/images/component_svg.svg"
                  />
                  <div className="w-fit [font-family:'Geist',Helvetica] font-medium text-[#b3b3b3] text-base text-center">
                    CONNECT WITH ME
                  </div>
                </div>

                <div className="[font-family:'Geist',Helvetica] text-foreground text-[24px] md:text-[28px] lg:text-[32px] tracking-[-0.48px] md:tracking-[-0.56px] lg:tracking-[-0.64px] leading-[31.2px] md:leading-[36.4px] lg:leading-[41.6px]">
                  <span className="font-light tracking-[-0.20px]">
                    I DON'T TAKE EVERY PROJECT,
                    <br />
                  </span>
                  <span className="font-semibold tracking-[-0.20px]">
                    BUT I READ EVERY MESSAGE.
                  </span>
                </div>
              </div>

              <Button className="w-full lg:w-auto h-[44px] md:h-[50px] gap-1.5 px-4 md:px-5 py-3 md:py-3.5 rounded-xl border-t [border-top-style:solid] border-[#0a4530] shadow-[inset_0px_2px_2px_#ffffff40,0px_0px_0px_3px_#f7f7f7] bg-[linear-gradient(180deg,rgba(13,89,62,1)_0%,rgba(10,69,48,1)_100%)]">
                <span className="[font-family:'Geist',Helvetica] font-semibold text-white text-sm md:text-base leading-6 text-center">
                  BOOK FREE 30-MIN STRATEGY CALL
                </span>
              </Button>
            </div>

            <div className="relative w-full flex flex-col lg:flex-row gap-6">
              {/* Contact Form Card */}
              <Card className="flex-1 flex flex-col items-start gap-4 p-4 md:p-6 bg-background rounded-xl border border-solid border-[#d9d9d9]">
                <CardContent className="p-0 w-full space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                    <div className="flex flex-col gap-2">
                      <label className="[font-family:'Geist',Helvetica] font-medium text-[#4d4d4d] text-sm md:text-sm leading-5">
                        Your Name
                      </label>
                      <Input
                        placeholder="Write Your Name"
                        className="px-3 md:px-3.5 py-2 md:py-2.5 bg-background rounded-lg border border-solid border-[#cccccc] shadow-shadow-xs [font-family:'Geist',Helvetica] text-sm md:text-base"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="[font-family:'Geist',Helvetica] font-medium text-[#4d4d4d] text-sm md:text-sm leading-5">
                        Email
                      </label>
                      <Input
                        placeholder="Write Your Email"
                        className="px-3 md:px-3.5 py-2 md:py-2.5 bg-background rounded-lg border border-solid border-[#cccccc] shadow-shadow-xs [font-family:'Geist',Helvetica] text-sm md:text-base"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                    <div className="flex flex-col gap-2">
                      <label className="[font-family:'Geist',Helvetica] font-medium text-[#4d4d4d] text-sm md:text-sm leading-5">
                        Budget
                      </label>
                      <Select>
                        <SelectTrigger className="px-3 md:px-3.5 py-2 md:py-2.5 bg-background rounded-lg border border-solid border-[#cccccc] shadow-shadow-xs [font-family:'Geist',Helvetica] text-sm md:text-base">
                          <SelectValue placeholder="$1500" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1000">$1000</SelectItem>
                          <SelectItem value="1500">$1500</SelectItem>
                          <SelectItem value="2000">$2000</SelectItem>
                          <SelectItem value="2500+">$2500+</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="[font-family:'Geist',Helvetica] font-medium text-[#4d4d4d] text-sm md:text-sm leading-5">
                        Deadline
                      </label>
                      <Select>
                        <SelectTrigger className="px-3 md:px-3.5 py-2 md:py-2.5 bg-background rounded-lg border border-solid border-[#cccccc] shadow-shadow-xs [font-family:'Geist',Helvetica] text-sm md:text-base">
                          <SelectValue placeholder="2 Weeks" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1week">1 Week</SelectItem>
                          <SelectItem value="2weeks">2 Weeks</SelectItem>
                          <SelectItem value="1month">1 Month</SelectItem>
                          <SelectItem value="flexible">Flexible</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 flex-1 w-full">
                    <label className="[font-family:'Geist',Helvetica] font-medium text-[#4d4d4d] text-sm md:text-sm leading-5">
                      Project Details
                    </label>
                    <Textarea
                      placeholder="Write Project Details"
                      className="px-3 md:px-3.5 py-2 md:py-2.5 flex-1 min-h-[100px] md:min-h-[120px] bg-background rounded-lg border border-solid border-[#cccccc] shadow-shadow-xs [font-family:'Geist',Helvetica] text-sm md:text-base"
                    />
                  </div>

                  <Button className="w-full h-[44px] md:h-[50px] gap-1.5 px-4 md:px-5 py-3 md:py-3.5 rounded-xl border-t [border-top-style:solid] border-[#0a4530] shadow-[inset_0px_2px_2px_#ffffff40,0px_0px_0px_3px_#f7f7f7] bg-[linear-gradient(180deg,rgba(13,89,62,1)_0%,rgba(10,69,48,1)_100%)]">
                    <span className="[font-family:'Geist',Helvetica] font-semibold text-white text-sm md:text-base leading-6 text-center">
                      START THE CONVERSATION
                    </span>
                  </Button>
                </CardContent>
              </Card>

              {/* Booking Card */}
              <Card className="flex-1 flex flex-col items-start gap-4 p-4 md:p-6 lg:p-8 rounded-xl shadow-[inset_0px_2px_2px_#ffffff40,0px_0px_0px_3px_#0a453033] bg-[linear-gradient(180deg,rgba(13,89,62,1)_0%,rgba(10,69,48,1)_100%)]">
                <CardContent className="p-0 w-full h-full flex flex-col justify-between gap-6">
                  <div className="flex flex-col items-start gap-4 w-full">
                    <div className="flex items-center gap-4 w-full">
                      <div className="gap-1 flex-1 flex flex-col items-start">
                        <h2 className="[font-family:'Geist',Helvetica] font-semibold text-white text-[24px] md:text-[28px] lg:text-[32px] tracking-[-0.48px] md:tracking-[-0.56px] lg:tracking-[-0.64px] leading-[31.2px] md:leading-[36.4px] lg:leading-[51.2px]">
                          Book A 30-minute Intro Call
                        </h2>
                        <p className="[font-family:'Geist',Helvetica] font-medium text-white text-base md:text-lg tracking-[-0.32px] md:tracking-[-0.36px] leading-[22.4px] md:leading-[25.2px]">
                          LET&apos;S TURN A QUICK CONVERSATION INTO REAL
                          MOMENTUM.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col items-start gap-4 w-full">
                    <h3 className="[font-family:'Geist',Helvetica] font-semibold text-white text-sm md:text-base tracking-[-0.28px] md:tracking-[-0.32px] leading-[22.4px] md:leading-[25.6px]">
                      What To Expect In ~30 Minutes:
                    </h3>

                    <div className="flex flex-col items-start gap-1.5 w-full">
                      {expectationItems.map((item, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-2.5 w-full"
                        >
                          <div className="w-6 h-[23.64px] bg-[url(${item.icon})] bg-[100%_100%]" />
                          <div className="flex-1 [font-family:'Geist',Helvetica] font-normal text-white text-base tracking-[-0.32px] leading-[25.6px]">
                            <span className="text-sm md:text-base">
                              {item.text}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Button className="w-full gap-2 px-5 py-3 rounded-lg border border-solid border-[#dfdfb8] shadow-shadow-xs bg-[linear-gradient(180deg,rgba(247,247,237,1)_0%,rgba(240,240,221,1)_100%)]">
                    <span className="[font-family:'Geist',Helvetica] font-semibold text-[#292929] text-sm md:text-base leading-6 text-center">
                      BOOK A 30 MIN FREE STARTEGY CALL
                    </span>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </SectionAnimationWrapper>
      </div>
    </section>
  );
};
