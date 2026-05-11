const ff = "[font-family:'Geist',Helvetica]";

export type SavariScreenHeadingProps = {
  /** Small muted label above the title (e.g. Screen#2). */
  screenLabel?: string;
  /** Semibold primary heading (e.g. Quote Creation). */
  title?: string;
};

/**
 * **Screen heading for Savari** — reusable section header: muted screen label + semibold title on light grey band.
 */
export function SavariScreenHeading({
  screenLabel = "Placeholder screen label",
  title = "Placeholder heading",
}: SavariScreenHeadingProps): JSX.Element {
  return (
    <div className={`w-full bg-[#F5F5F5] ${ff}`}>
      <div className="mx-auto max-w-[1240px] px-6 py-10 md:px-10 md:py-12 lg:px-12 lg:py-14">
        <p className="text-sm font-medium text-[#999999] md:text-[15px]">{screenLabel}</p>
        <h2 className="mt-1 text-2xl leading-[32px] font-semibold tracking-[-0.03em] text-[#1a1a1a]">
          {title}
        </h2>
      </div>
    </div>
  );
}
