import type { SiteContent } from "@/types/project";

export const siteContent: SiteContent = {
  hero: {
    name: "Ali Shahwaiz",
    title: "Figma Designer & Software Engineer",
    statement:
      "I craft elegant digital experiences with a product mindset and engineering precision.",
    profileImageUrl:
      "https://res.cloudinary.com/dh8bgvf4n/image/upload/v1777230404/profile_c05fom.png",
    primaryCta: { label: "View Projects", href: "#projects" },
    secondaryCta: { label: "Contact Me", href: "#contact" },
  },
  about: {
    heading: "Design vision backed by technical depth",
    body: "I bridge product thinking, interaction design, and implementation detail. My background in software engineering helps me design interfaces that are not only beautiful, but also practical to build and scale.",
    highlights: [
      "UI/UX workflows in Figma",
      "Design systems and component thinking",
      "Frontend collaboration with developers",
      "Accessibility-aware visual design",
    ],
  },
  social: {
    linkedIn: "https://www.linkedin.com/in/ali-shahwaiz-139758282",
    fiverr: "https://www.fiverr.com/ali_shahwaizz",
    email: "shahwaizdesigner@gmail.com",
  },
  projects: [
    {
      title: "Ride Mesh",
      imageUrl:
"https://res.cloudinary.com/dh8bgvf4n/image/upload/v1777230367/RideMesh_Mockup_pfkupc.png",
      description:
        "RideMesh is a mobile app built with Expo and React Native for discovering, organizing, and tracking of roading group rides. Users onboard as riders or hosts, browse map-based events, request seats, manage active rides, chat, and edit profiles, all styled by a light/dark theme using Zustand state, React Navigation, and firebase.",
      figmaUrl:
        "https://www.figma.com/design/Y7hpQpxEIBvBkHx9QS2GhL/Ride-Mesh?node-id=0-1&p=f&t=QYPUQ8RjFSa86JmK-0",
      tags: ["Expo", "React Native", "Firebase"],
    },
    {
      title: "Happenin",
      imageUrl:
        "https://res.cloudinary.com/dh8bgvf4n/image/upload/v1762194032/Happenin_Mockup_otqebe.png",
      description:
        "A mobile event discovery and social meetup concept with map-based exploration, event detail pages, booking actions, and profile flows. The interface emphasizes fast discovery, visual hierarchy, and clear CTA patterns for community participation.",
      figmaUrl:
        "https://www.figma.com/design/Rj84RdD2h1q3H2F0D04hqD/Happenin-App-UI--Copy-?node-id=0-1&t=5F5QIsYlEiKiDVSD-0",
      tags: ["Mobile App", "Events", "UI/UX"],
    },
    {
      title: "Battle iT out",
      imageUrl:
        "https://res.cloudinary.com/dh8bgvf4n/image/upload/v1766054873/Happenin_Mockup_1_mn4z4h.png",
      description:
        "A competitive short-video social experience focused on challenges, voting loops, and creator engagement. The design includes challenge creation forms, voting cards, profile analytics, and moderation-friendly account settings in a cohesive mobile system.",
      figmaUrl:
        "https://www.figma.com/design/lXcBDS7F1DsvTeq1sY9pQD/Battle-In-Out?t=h3Kxwvh34qIUTVJb-0",
      tags: ["Social App", "Gamified UX", "Mobile UI"],
    },
  ],
};
