import savariScreen1 from "../../../images/case-study-images/savari/images/screen-1.png";
import savariScreen2 from "../../../images/case-study-images/savari/images/screen-2.png";
import savariScreen3 from "../../../images/case-study-images/savari/images/screen-3.png";
import { SavariScreenHeading } from "./SavariScreenHeading";

const ff = "[font-family:'Geist',Helvetica]";

const screens: { screenLabel: string; title: string; src: string; alt: string }[] = [
  {
    screenLabel: "Screen#1",
    title: "Multi-journey Quoting Impossible",
    src: savariScreen1,
    alt: "Savari multi-journey quoting screens",
  },
  {
    screenLabel: "Screen#2",
    title: "Quote Creation",
    src: savariScreen2,
    alt: "Savari quote creation screen",
  },
  {
    screenLabel: "Screen#3",
    title: "Dispatch Scheduling",
    src: savariScreen3,
    alt: "Savari dispatch scheduling screen",
  },
];

export function SavariScreenShowcases(): JSX.Element {
  return (
    <div className={`w-full ${ff}`}>
      {screens.map((screen, index) => (
        <section
          key={screen.screenLabel}
          aria-label={`${screen.screenLabel}: ${screen.title}`}
        >
          <SavariScreenHeading screenLabel={screen.screenLabel} title={screen.title} />
          <div className="border-t border-[#EEEEEE] bg-white px-6 pb-12 pt-8 md:px-10 md:pb-14 md:pt-10 lg:px-12">
            <figure className="mx-auto max-w-[1240px] overflow-hidden rounded-2xl border border-[#EEEEEE] bg-[#FAFAFA] shadow-[0px_2px_12px_rgba(0,0,0,0.06)]">
              <img
                src={screen.src}
                alt={screen.alt}
                className="h-auto w-full object-contain"
                loading={index === 0 ? "eager" : "lazy"}
                decoding="async"
              />
            </figure>
          </div>
        </section>
      ))}
    </div>
  );
}
