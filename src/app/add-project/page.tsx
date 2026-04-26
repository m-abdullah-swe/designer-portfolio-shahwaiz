"use client";

import { useState } from "react";
import type { Project } from "@/types/project";

const emptyForm = {
  title: "",
  imageUrl: "",
  description: "",
  figmaUrl: "",
  tags: "",
};

export default function AddProjectPage() {
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState("");

  const updateField = (field: keyof typeof emptyForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const newProject: Project = {
      title: form.title.trim(),
      imageUrl: form.imageUrl.trim(),
      description: form.description.trim(),
      figmaUrl: form.figmaUrl.trim(),
      tags: form.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
    };

    const raw = window.localStorage.getItem("portfolioProjects");
    const existing = raw ? ((JSON.parse(raw) as Project[]) ?? []) : [];
    window.localStorage.setItem(
      "portfolioProjects",
      JSON.stringify([newProject, ...existing]),
    );

    setForm(emptyForm);
    setMessage("Project added successfully. Open home page to view it.");
  };

  return (
    <main className="section-spacing min-h-screen bg-background">
      <div className="container-shell">
        <div className="glass-card mx-auto max-w-3xl rounded-2xl border border-border p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
            Portfolio Admin
          </p>
          <h1 className="mt-3 font-mono text-3xl font-semibold text-foreground">
            Add New Project
          </h1>
          <p className="mt-3 text-sm text-muted">
            Use this URL directly to add projects. These are saved in your browser.
          </p>

          <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-foreground">
                Project Title
              </span>
              <input
                required
                value={form.title}
                onChange={(event) => updateField("title", event.target.value)}
                className="focus-ring w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-foreground">
                Image URL (Cloudinary)
              </span>
              <input
                required
                value={form.imageUrl}
                onChange={(event) => updateField("imageUrl", event.target.value)}
                className="focus-ring w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-foreground">
                Figma Link
              </span>
              <input
                required
                value={form.figmaUrl}
                onChange={(event) => updateField("figmaUrl", event.target.value)}
                className="focus-ring w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-foreground">
                Description
              </span>
              <textarea
                required
                rows={5}
                value={form.description}
                onChange={(event) => updateField("description", event.target.value)}
                className="focus-ring w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-foreground">
                Tags (comma separated)
              </span>
              <input
                value={form.tags}
                onChange={(event) => updateField("tags", event.target.value)}
                className="focus-ring w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm"
              />
            </label>

            <button
              type="submit"
              className="focus-ring inline-flex rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-white hover:bg-black"
            >
              Save Project
            </button>
          </form>

          {message ? <p className="mt-4 text-sm font-medium text-foreground">{message}</p> : null}
        </div>
      </div>
    </main>
  );
}
