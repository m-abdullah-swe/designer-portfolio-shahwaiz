"use client";

import ProjectCard from "@/components/projects/ProjectCard";
import Section from "@/components/ui/Section";
import type { Project } from "@/types/project";
import { useState } from "react";

type ProjectsSectionProps = {
  projects: Project[];
};

export default function ProjectsSection({ projects }: ProjectsSectionProps) {
  const [allProjects] = useState<Project[]>(() => {
    if (typeof window === "undefined") {
      return projects;
    }

    const raw = window.localStorage.getItem("portfolioProjects");
    if (!raw) {
      return projects;
    }

    try {
      const parsed = JSON.parse(raw) as Project[];
      if (Array.isArray(parsed) && parsed.length > 0) {
        return [...parsed, ...projects];
      }
      return projects;
    } catch {
      return projects;
    }
  });

  return (
    <Section
      id="projects"
      eyebrow="Selected Work"
      title="Projects that combine aesthetics and execution"
      description="Each project includes a Cloudinary image reference, concise context, and a direct Figma file link for review."
    >
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-surface px-4 py-3">
        <p className="text-sm text-muted">Curated visual and product design case studies</p>
        <p className="text-sm font-semibold text-foreground">{allProjects.length} Featured Projects</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        {allProjects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </Section>
  );
}
