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
  `/images/project-logos/logo-${cardId}.svg`;

/** Portfolio card id for EasyChef Pro (matches `getCaseStudyCards()` entry). */
export const EASYCHEF_CASE_STUDY_CARD_ID = 5;

/** Savari transport case study card id. */
export const SAVARI_CASE_STUDY_CARD_ID = 1;

/** Detection / security SaaS case study card id (see `getCaseStudyCards()`). */
export const DETECTION_ENGINEERING_CASE_STUDY_CARD_ID = 2;

/** AI platform / $1M round case study card id (dedicated hero + problem layout). */
export const AI_PLATFORM_CASE_STUDY_CARD_ID = 3;
/** Jones Road Beauty e-commerce case study card id. */
export const JAMES_ROAD_CASE_STUDY_CARD_ID = 4;

/** Showcase art per card id (responsive thumbnails in `case-study-images/All`). */
export const PROJECT_SHOWCASE_BY_CARD_ID: Record<number, string | undefined> = {
  1: "/images/case-study-images/All/savari-project-img.png",
  2: "/images/case-study-images/All/1-nda-project-img.png",
  3: "/images/case-study-images/All/1-nda-project-img.png",
  4: "/images/case-study-images/All/jamesjones-project-img.png",
  5: "/images/case-study-images/All/easychef-project-img.png",
};

export const CASE_STUDY_TAG_ICONS: Record<string, string> = {
  "Transport SaaS": "/images/icons/transport-saas.svg",
  "Cyber Security": "/images/icons/cyber-security.svg",
  "AL/ML": "/images/icons/robot-ai-ml.svg",
  eCommerce: "/images/icons/cart.svg",
  "Food Tech": "/images/icons/food-tech.svg",
};

export function getCaseStudyCards(): CaseStudyCard[] {
  const baseCard = {
    logo: "/images/logo/Savari.svg",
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
        logo: "/images/logo/nda-logo-1.png",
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
        logo: "/images/logo/nda-logo-1.png",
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

/** Homepage and “more projects” grids omit the detection-engineering card while `/case-study/2` stays valid. */
export function getPortfolioCaseStudyCards(): CaseStudyCard[] {
  return getCaseStudyCards().filter((c) => c.id !== DETECTION_ENGINEERING_CASE_STUDY_CARD_ID);
}
