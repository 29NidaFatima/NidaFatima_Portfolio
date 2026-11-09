# Nida Fatima — Portfolio

Personal developer portfolio built with React, Vite, TypeScript, Tailwind CSS v4, Framer Motion and Lucide icons.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build
```

## Editing content

All text, links, skills, experience and projects live in **`src/data/profile.ts`**.
The downloadable resume is **`public/Nida_Fatima_Resume.pdf`**. Replace the file (same name) to update it.

To add a GitHub or live-demo link to a project, set `github` / `live` on that project in `profile.ts`. The card shows the buttons automatically.

## Structure

```
src/
  data/profile.ts          content (single source of truth)
  hooks/                   useTheme, useActiveSection
  components/ui/           Section, Reveal, Badge, Button, Spotlight, BrandIcons
  components/layout/       Navbar, Footer
  components/ProjectVisual project card illustrations
  sections/                Hero, About, Skills, Experience, Projects, Education, Contact
```

## Deploy

It's a static site: the build output is `dist/`.

**Vercel:** import the repo at vercel.com/new. It auto-detects Vite (build `npm run build`, output `dist`).

**Netlify:** New site → import repo → build command `npm run build`, publish directory `dist`.

**GitHub Pages:** set `base: '/<repo-name>/'` in `vite.config.ts` (unless using a custom domain or a `<user>.github.io` repo), build, then publish `dist/` (e.g. with the `actions/deploy-pages` workflow).

After deploying, consider adding `<link rel="canonical">` and `og:url` tags with your final URL in `index.html`.
