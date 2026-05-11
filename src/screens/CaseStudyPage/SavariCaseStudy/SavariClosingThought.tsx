import { Calendar } from "lucide-react";
import { Button } from "../../../components/ui/button";

const ff = "[font-family:'Geist',Helvetica]";
const SAVARI_CLOSING_BG = "/src/images/case-study-images/savari/savari-hero-bg.svg";
const BOOKING_HREF = "mailto:hello@gulraiz.design";

export function SavariClosingThought(): JSX.Element {
  return (
    <section className={`relative w-full overflow-hidden bg-white ${ff}`} aria-labelledby="savari-closing-heading">
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-[center_bottom] bg-no-repeat"
        style={{ backgroundImage: `url(${SAVARI_CLOSING_BG})` }}
        aria-hidden
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white from-[18%] via-white/92 to-white/65" aria-hidden />

      <div className="relative mx-auto max-w-[1240px] px-6 py-14 md:px-10 md:py-16 lg:px-12 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-20 lg:items-start">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#888888] md:text-xs">A closing thought</p>
            <h2
              id="savari-closing-heading"
              className="mt-3 text-balance text-[clamp(1.35rem,3vw,1.85rem)] font-bold leading-snug tracking-tight text-[#1a1a1a] md:text-[1.85rem] lg:text-[2rem]"
            >
              The Best Transport Software Is The Kind Operators Stop Noticing, Because Everything Just Works.
            </h2>
            <div className="mt-5 h-[3px] w-14 rounded-full bg-[#F8334F]" aria-hidden />
            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-[#555555] md:text-base">
              <strong className="font-semibold text-[#1a1a1a]">300+ companies</strong> chose Savari not because it&apos;s powerful,
              but because it&apos;s the first platform that finally understood how a transport business actually runs.
              That&apos;s the only metric that matters.
            </p>
          </div>

          <div className="lg:pt-1">
            <h3 className="flex flex-wrap items-center gap-2 text-lg font-bold tracking-tight text-[#1a1a1a] md:text-xl">
              <span aria-hidden>🤝</span>
              <span>Let&apos;s Work Together</span>
            </h3>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#888888] md:text-base">
              Got a complex product that needs to be designed from the ground up? I work with early-stage and scaling teams to turn
              operational chaos into products people actually use.
            </p>

            <div className="mt-8 rounded-2xl bg-[#1a1a1a] p-6 text-white shadow-[0px_8px_32px_rgba(0,0,0,0.12)] md:p-8">
              <Calendar className="h-7 w-7 shrink-0 text-white md:h-8 md:w-8" strokeWidth={1.25} aria-hidden />
              <p className="mt-5 text-lg font-bold leading-snug md:text-xl">Book A Discovery Call</p>
              <p className="mt-2 text-sm leading-relaxed text-white/85 md:text-[15px]">
                30 Minutes To Explore Your Product Challenges And See If We&apos;re A Fit.
              </p>
              <Button
                type="button"
                className="mt-8 w-full gap-1.5 rounded-xl border-t [border-top-style:solid] border-[#0a4530] px-4 shadow-[inset_0px_2px_2px_#ffffff40,0px_0px_0px_3px_#f7f7f7] bg-[linear-gradient(180deg,rgba(13,89,62,1)_0%,rgba(10,69,48,1)_100%)] md:px-5"
                onClick={() => window.location.assign(BOOKING_HREF)}
              >
                <span className="text-center text-sm font-bold leading-6 text-white md:text-base [font-family:'Geist',Helvetica]">
                  CLAIM YOUR FREE DISCOVERY CALL
                </span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
