export type CaseStudyStat = { label: string; value: string };

export type CaseStudyCard = {
  id: number;
  logo: string;
  logoText: string;
  platforms: string[];
  tags: string[];
  title: string;
  description: string;
  stats: CaseStudyStat[];
};

export const projectLogoSrc = (cardId: number) =>
  `/src/images/project-logos/logo-${cardId}.svg`;

/** Showcase art per card id; third card keeps previous showcase asset */
export const PROJECT_SHOWCASE_BY_CARD_ID: Record<number, string | undefined> = {
  1: "/src/images/project-images/project-1.webp",
  2: "/src/images/project-images/image-1.webp",
  3: "/savari-shots-webp",
  4: "/src/images/project-images/project-4.webp",
  5: "/src/images/project-images/project-5.webp",
};

export const CASE_STUDY_TAG_ICONS: Record<string, string> = {
  "Transport SaaS": "/src/images/icons/transport-saas.svg",
  "Cyber Security": "/src/images/icons/cyber-security.svg",
  "AL/ML": "/src/images/icons/robot-ai-ml.svg",
  eCommerce: "/src/images/icons/cart.svg",
  "Food Tech": "/src/images/icons/food-tech.svg",
};

export function getCaseStudyCards(): CaseStudyCard[] {
  const baseCard = {
    logo: projectLogoSrc(1),
    logoText: "",
    platforms: ["Web", "Mobile"],
    tags: ["Transport SaaS", "UX Research", "User Flows"],
    title: "Savari: Replacing WhatsApp With A Platform 300+ Companies Trust",
    description:
      "End-to-end redesign of a transport management SaaS, quote builder, dispatcher timeline, PDF output, and fleet management.",
    stats: [
      { label: "Companies Live", value: "300+" },
      { label: "Modules", value: "7" },
      { label: "My Role", value: "Lead" },
    ],
  };

  return Array.from({ length: 5 }, (_, index) => {
    if (index === 1) {
      return {
        id: index + 1,
        ...baseCard,
        logo: projectLogoSrc(2),
        platforms: ["Web"],
        tags: ["Cyber Security", "Interaction Design", "UX Research"],
        title:
          "Full Product Redesign For A Detection Engineering Platform Used By Enterprise Security Teams",
        description:
          "End-to-end redesign of an enterprise AI platform covering model creation, memoryset editing, concept clustering, and a design system.",
        stats: [
          { label: "Screens", value: "117" },
          { label: "Modules", value: "5" },
          { label: "My Role", value: "Lead" },
        ],
      };
    }

    if (index === 2) {
      return {
        id: index + 1,
        ...baseCard,
        logo: projectLogoSrc(3),
        platforms: ["Web"],
        tags: ["AL/ML", "User Personas", "UX Research"],
        title: "Designing The AI Platform That Helped Close A $1M Round",
        description:
          "End-to-end redesign of an enterprise AI platform covering model creation, memoryset editing, concept clustering, and a design system.",
        stats: [
          { label: "Screens", value: "117" },
          { label: "Modules", value: "5" },
          { label: "My Role", value: "Lead" },
        ],
      };
    }

    if (index === 3) {
      return {
        id: index + 1,
        ...baseCard,
        logo: projectLogoSrc(4),
        logoText: "",
        platforms: ["Web", "Mobile"],
        tags: ["eCommerce", "UX Audit", "Competitive Analysis", "UI Design"],
        title: "A Homepage That Converts Without Compromising The Brand",
        description:
          "Strategic homepage redesign for a clean beauty brand — improving conversion, content hierarchy, and user trust across a 25 to 75 age range.",
        stats: [
          { label: "Screens", value: "117" },
          { label: "Modules", value: "5" },
          { label: "My Role", value: "Lead" },
        ],
      };
    }

    if (index === 4) {
      return {
        id: index + 1,
        ...baseCard,
        logo: projectLogoSrc(5),
        platforms: ["Web", "Mobile"],
        tags: ["Food Tech", "UX Research", "Dev Handoff"],
        title: "Designed An AI Cooking App That Hit 1K Users In 6 Weeks",
        description:
          "0 to 1 product design for a bootstrapped AI food app, recipe engine, pantry manager, meal planner, and full design system. Zero paid marketing.",
        stats: [
          { label: "Screens", value: "117" },
          { label: "Users In Week 1", value: "1K+" },
          { label: "My Role", value: "Lead Designer" },
        ],
      };
    }

    return {
      id: index + 1,
      ...baseCard,
    };
  });
}

export function getCaseStudyById(id: number): CaseStudyCard | undefined {
  return getCaseStudyCards().find((c) => c.id === id);
}
