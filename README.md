# Designer Portfolio Website

A premium portfolio for a Figma designer with a software engineering background, built with Next.js and Tailwind CSS.

## Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS v4

## Project Structure

- `src/app/page.tsx`: page composition and semantic layout.
- `src/data/siteContent.ts`: editable profile, social, and project content.
- `src/types/project.ts`: typed content model.
- `src/components/sections/*`: Hero, About, Projects, Contact sections.
- `src/components/projects/ProjectCard.tsx`: reusable project card with Cloudinary image + links.
- `src/components/ui/*`: shared section and button primitives.

## Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Content Editing Guide

Update `src/data/siteContent.ts`:

- `social.linkedIn` and `social.fiverr` for profile links.
- `projects[]` for portfolio cards.

Each project requires:

- `imageUrl` (Cloudinary URL)
- `description`
- `figmaUrl`

Optional per project:

- `liveUrl`
- `tags`

## Build & QA

```bash
npm run lint
npm run build -- --webpack
```

`--webpack` is used here for compatibility with restricted Windows environments where Turbopack native bindings may be blocked.

## Netlify Deployment (Later)

This repo includes `netlify.toml` with a compatible build command:

- Build command: `npm run build -- --webpack`
- Publish directory: `.next`

For deployment:

1. Push this project to GitHub.
2. Import the repo into Netlify.
3. Ensure Node version is set to 20.
4. Deploy.
