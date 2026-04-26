import Button from "@/components/ui/Button";
import MonochromeIcon from "@/components/ui/MonochromeIcon";
import Section from "@/components/ui/Section";
import type { SiteContent } from "@/types/project";

type ContactSectionProps = {
  social: SiteContent["social"];
};

export default function ContactSection({ social }: ContactSectionProps) {
  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let us build your next digital experience"
      description="Open to freelance opportunities, product collaborations, and design-driven engineering projects."
      className="pb-20"
    >
      <div className="glass-card flex flex-col gap-5 rounded-2xl border border-border p-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm text-muted">Reach out directly</p>
          <a
            className="focus-ring mt-1 inline-block text-lg font-semibold text-foreground hover:text-accent"
            href={`mailto:${social.email}`}
          >
            {social.email}
          </a>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button
            href={social.linkedIn}
            target="_blank"
            rel="noopener noreferrer"
            variant="secondary"
            className="gap-2"
          >
            <MonochromeIcon name="linkedin" />
            LinkedIn
          </Button>
          <Button
            href={social.fiverr}
            target="_blank"
            rel="noopener noreferrer"
            variant="secondary"
            className="gap-2"
          >
            <MonochromeIcon name="fiverr" />
            Fiverr
          </Button>
        </div>
      </div>
    </Section>
  );
}
