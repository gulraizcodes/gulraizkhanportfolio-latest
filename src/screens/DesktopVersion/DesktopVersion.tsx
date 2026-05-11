import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Button } from "../../components/ui/button";
import { AboutMeSection } from "./sections/AboutMeSection";
import { ClientPartnershipsSection } from "./sections/ClientPartnershipsSection";
import { ContactFormSection } from "./sections/ContactFormSection";
import { DevelopmentProcessSection } from "./sections/DevelopmentProcessSection";
import { FooterSection } from "./sections/FooterSection";
import { HeroBannerSection } from "./sections/HeroBannerSection";
import { HeroSection } from "./sections/HeroSection";
import { MainContentSection } from "./sections/MainContentSection";
import { MissionStatementSection } from "./sections/MissionStatementSection";
import { PricingPlansSection } from "./sections/PricingPlansSection";
import { ProjectsShowcaseSection } from "./sections/ProjectsShowcaseSection";
import { ServicesOfferedSection } from "./sections/ServicesOfferedSection";
import { ClientsGrid } from "./sections/ClientsGrid";

function useScrollDirection(threshold = 10, throttleDelay = 200) {
  const [direction, setDirection] = useState<"up" | "down" | null>(null);
  const [lastScroll, setLastScroll] = useState(0);

  useEffect(() => {
    let timeoutId: number | null = null;

    const handleScroll = () => {
      const current = window.pageYOffset;
      const diff = current - lastScroll;

      if (Math.abs(diff) > threshold) {
        setDirection(diff > 0 ? "down" : "up");
        setLastScroll(current);
      }

      timeoutId = null;
    };

    const listener = () => {
      if (timeoutId === null) {
        timeoutId = window.setTimeout(handleScroll, throttleDelay);
      }
    };

    window.addEventListener("scroll", listener);
    return () => {
      window.removeEventListener("scroll", listener);
      if (timeoutId !== null) window.clearTimeout(timeoutId);
    };
  }, [lastScroll, threshold, throttleDelay]);

  return direction;
}

export const navItemMap = {
  SERVICES: "services",
  CASE_STUDIES: "case-studies",
  TESTIMONIALS: "testimonials",
  WHO_I_WORK_WITH: "who-i-work-with",
  PRICING: "pricing",
};

const navItems = [
  {
    key: navItemMap.SERVICES,
    label: "Services",
  },
  {
    key: navItemMap.CASE_STUDIES,
    label: "Case Studies",
  },
  {
    key: navItemMap.TESTIMONIALS,
    label: "Testimonials",
  },
  {
    key: navItemMap.WHO_I_WORK_WITH,
    label: "Who I Work With",
  },
  {
    key: navItemMap.PRICING,
    label: "Pricing",
  },
];

const scrolltoHash = (id: string) => {
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }
};

export const DesktopVersion = (): JSX.Element => {
  const scrollDir = useScrollDirection();
  const location = useLocation();

  useEffect(() => {
    const state = location.state as { scrollTo?: string } | null;
    if (state?.scrollTo) {
      // Wait one frame so sections are laid out before smooth scroll.
      window.requestAnimationFrame(() => scrolltoHash(state.scrollTo as string));
    }
  }, [location.state]);

  return (
    <div className="flex flex-col w-full items-start relative mx-auto 2xl:px-0 relative">
      <header
        className={`flex w-full items-center justify-center py-4 lg:py-4 md:py-6 bg-background border-b border-[hsl(var(--border))] sticky top-0 z-[10] transform transition-transform duration-300 ${
          scrollDir === "down" ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <div className="container px-4 lg:px-0 flex items-center justify-between w-full ">
          {/* Logo — scroll to hero */}
          <button
            type="button"
            aria-label="Scroll to top of page"
            onClick={() => scrolltoHash("hero")}
            className="relative w-[36.42px] h-[35.33px] shrink-0 border-0 p-0 cursor-pointer bg-[url(/src/images/logo_main.svg)] bg-[length:100%_100%] bg-no-repeat bg-center rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          />

          <div className="hidden lg:flex items-center gap-16">
            {/* Navigation */}
            <nav className="flex items-center gap-6">
              {navItems.map((item, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  className="px-1"
                  onClick={() => scrolltoHash(item.key)}
                >
                  <span className="[font-family:'Geist',Helvetica] font-normal text-foreground text-base">
                    {item.label}
                  </span>
                </Button>
              ))}
            </nav>

            <div className="flex items-center gap-8">
              {/* CTA Button */}
              <Button className="rounded-lg border border-solid border-[#dfdfb8] px-5 shadow-shadow-xs bg-[linear-gradient(180deg,rgba(247,247,237,1)_0%,rgba(240,240,221,1)_100%)]">
                <span className="[font-family:'Geist',Helvetica] font-bold text-[#292929] text-base leading-6">
                  HIRE ME
                </span>
              </Button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center gap-4">
            {/* Mobile CTA Button */}
            <Button className="rounded-lg border border-solid border-[#dfdfb8] px-3 shadow-shadow-xs bg-[linear-gradient(180deg,rgba(247,247,237,1)_0%,rgba(240,240,221,1)_100%)]">
              <span className="[font-family:'Geist',Helvetica] font-bold text-[#292929] text-sm leading-5">
                HIRE ME
              </span>
            </Button>
          </div>
        </div>
      </header>

      {/* Main content sections in the order shown in the image */}
      <HeroSection />
      <ClientsGrid />
      <AboutMeSection />
      <ServicesOfferedSection />
      <ProjectsShowcaseSection />
      <DevelopmentProcessSection />
      <MainContentSection />
      <ClientPartnershipsSection />
      <MissionStatementSection />
      <PricingPlansSection />
      <HeroBannerSection />
      <ContactFormSection />
      <FooterSection />
      

    </div>
  );
};
