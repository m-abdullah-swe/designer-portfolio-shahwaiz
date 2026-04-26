export type Project = {
  title: string;
  imageUrl: string;
  description: string;
  figmaUrl: string;
  liveUrl?: string;
  tags?: string[];
};

export type SiteContent = {
  hero: {
    name: string;
    title: string;
    statement: string;
    profileImageUrl: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
  };
  about: {
    heading: string;
    body: string;
    highlights: string[];
  };
  social: {
    linkedIn: string;
    fiverr: string;
    email: string;
  };
  projects: Project[];
};
