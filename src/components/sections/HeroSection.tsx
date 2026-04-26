import Button from "@/components/ui/Button";
import MonochromeIcon from "@/components/ui/MonochromeIcon";
import type { SiteContent } from "@/types/project";

type HeroSectionProps = {
  hero: SiteContent["hero"];
  social: SiteContent["social"];
};

export default function HeroSection({ hero, social }: HeroSectionProps) {
  const socialItems = [
    { href: social.linkedIn, label: "LinkedIn", icon: "linkedin" as const },
    { href: social.fiverr, label: "Fiverr", icon: "fiverr" as const },
    { href: `mailto:${social.email}`, label: "Email", icon: "mail" as const },
  ];

  return (
    <header className="section-spacing hero-glow pt-10 md:pt-14">
      <div className="container-shell">
        <div className="mb-6 flex items-center justify-between rounded-2xl border border-border bg-surface p-3 md:p-4">
          <p className="px-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent md:text-sm">
            Designer Portfolio
          </p>
          <span className="px-2 text-xs uppercase tracking-[0.16em] text-muted">
            UI Designer / Software Engineer
          </span>
        </div>
        <div className="glass-card rounded-3xl p-8 md:p-14">
          <div className="grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:items-center">
            <div>
              <p className="inline-flex rounded-full border border-border bg-black/20 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                Code Beyond
              </p>
              <h1 className="mt-5 max-w-4xl font-mono text-4xl font-semibold tracking-tight text-foreground md:text-7xl">
                {hero.name}
              </h1>
              <p className="mt-4 text-xl font-medium text-foreground/90 md:text-3xl">
                {hero.title}
              </p>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
                {hero.statement}
              </p>
              <div className="mt-9 flex flex-wrap gap-4">
                <Button href={hero.primaryCta.href}>{hero.primaryCta.label}</Button>
                <Button href={hero.secondaryCta.href} variant="secondary">
                  {hero.secondaryCta.label}
                </Button>
              </div>
            </div>
            <div className="grid gap-4">
              <div className="overflow-hidden rounded-2xl border border-border bg-surface">
                <div
                  className="relative aspect-square bg-cover bg-center"
                  style={{ backgroundImage: `url('${hero.profileImageUrl}')` }}
                  aria-label="Ali Shahwaiz profile photo"
                  role="img"
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <div className="absolute inset-0 flex items-end p-4">
                    <span className="rounded-md border border-white/40 bg-black/35 px-2 py-1 text-xs font-semibold tracking-[0.2em] text-white">
                      AS
                    </span>
                  </div>
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-3">
                <div className="rounded-2xl border border-border bg-surface p-4">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-muted">Experience</p>
                  <p className="mt-2 text-xl font-semibold text-foreground">2 Years</p>
                </div>
                <div className="rounded-2xl border border-border bg-surface p-4">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-muted">Projects</p>
                  <p className="mt-2 text-xl font-semibold text-foreground">10+ Delivered</p>
                </div>
                <div className="rounded-2xl border border-border bg-surface p-4">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-muted">Specialty</p>
                  <p className="mt-2 text-xl font-semibold text-foreground">Figma + Frontend</p>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-9 flex flex-wrap gap-3">
            {socialItems.map((item) => (
              <a
                key={item.label}
                className="focus-ring inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-sm text-muted hover:border-accent hover:text-accent"
                href={item.href}
                target={item.label === "Email" ? "_self" : "_blank"}
                rel={item.label === "Email" ? undefined : "noopener noreferrer"}
              >
                <MonochromeIcon name={item.icon} />
                <span className="font-medium">{item.label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
