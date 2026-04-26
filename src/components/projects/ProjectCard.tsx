import Image from "next/image";
import type { Project } from "@/types/project";
import Button from "@/components/ui/Button";

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="glass-card group overflow-hidden rounded-2xl border border-border">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={project.imageUrl}
          alt={`${project.title} preview`}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-black/5 to-transparent opacity-80" />
      </div>
      <div className="space-y-5 p-6">
        <div>
          <h3 className="text-xl font-semibold tracking-tight text-foreground">
            {project.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            {project.description}
          </p>
        </div>
        {project.tags?.length ? (
          <ul className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent"
              >
                {tag}
              </li>
            ))}
          </ul>
        ) : null}
        <div className="flex flex-wrap gap-3">
          <Button
            href={project.figmaUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
            className="px-4 py-2"
          >
            View Figma
          </Button>
        </div>
      </div>
    </article>
  );
}
