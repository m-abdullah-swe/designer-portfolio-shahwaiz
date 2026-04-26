import Section from "@/components/ui/Section";
import type { SiteContent } from "@/types/project";

type AboutSectionProps = {
  about: SiteContent["about"];
};

export default function AboutSection({ about }: AboutSectionProps) {
  return (
    <Section
      id="about"
      eyebrow="About"
      title={about.heading}
      description={about.body}
    >
      <ul className="grid gap-4 sm:grid-cols-2">
        {about.highlights.map((highlight) => (
          <li
            key={highlight}
            className="glass-card rounded-xl border border-border px-4 py-4 text-sm font-medium text-foreground"
          >
            {highlight}
          </li>
        ))}
      </ul>
    </Section>
  );
}
