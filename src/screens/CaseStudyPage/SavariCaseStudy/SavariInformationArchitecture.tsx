import savariInformationArchitecture from "../../../images/case-study-images/savari/Information-architecture.png";

const ff = "[font-family:'Geist',Helvetica]";

export function SavariInformationArchitecture(): JSX.Element {
  return (
    <section
      className={`border-t border-[#EEEEEE] bg-white py-14 md:py-16 lg:py-20 ${ff}`}
      aria-labelledby="savari-ia-heading"
    >
      <div className="mx-auto max-w-[1240px] px-6 md:px-10 lg:px-12">
        <p className="text-sm font-medium text-[#999999] md:text-[15px]">Structure</p>
        <h2
          id="savari-ia-heading"
          className="mt-1 text-2xl leading-[32px] font-semibold tracking-[-0.03em] text-[#1a1a1a]"
        >
          Information Architecture
        </h2>
        <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-[#555555] md:text-base">
          Site map and module hierarchy for operator, dispatcher, and admin flows — how navigation and entities connect
          across quotes, scheduling, fleet, and workshop.
        </p>

        <div className="mt-10 lg:mt-12">
          <figure className="overflow-hidden rounded-2xl border border-[#EEEEEE] bg-[#FAFAFA] shadow-[0px_2px_12px_rgba(0,0,0,0.06)]">
            <img
              src={savariInformationArchitecture}
              alt="Savari information architecture diagram"
              className="h-auto w-full object-contain"
              loading="eager"
              decoding="async"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}
