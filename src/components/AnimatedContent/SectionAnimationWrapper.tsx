import AnimatedContent from "./AnimatedContent";

export const SectionAnimationWrapper = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  return (
    <AnimatedContent
      direction="vertical"
      duration={1}
      ease="power1.inOut"
      initialOpacity={0.1}
      animateOpacity
      scale={0.975}
    >
      {children}
    </AnimatedContent>
  );
};
