# Nida Fatima — Portfolio

Personal developer portfolio for **Nida Fatima**, Full-Stack Software Developer.

Built with React 19, Vite, TypeScript, Tailwind CSS v4, Framer Motion and Lucide icons. Dark/light lavender theme, animated intro loader, interactive tech orbit, and fully responsive layouts.

## Run locally

Requires **Node.js 20.19+ or 22+**.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build at http://localhost:4173
npm run lint       # oxlint
```

## Deploy on Render

The site is static: `npm run build` outputs plain HTML/CSS/JS into `dist/`. It's deployed on Render as a **Static Site** (free tier).

### Option A: Blueprint (uses `render.yaml`)

1. Push this repo to GitHub.
2. In the Render dashboard, choose **New → Blueprint** and connect the repository.
3. Render reads [`render.yaml`](render.yaml) and creates the static site. Click **Apply**.

### Option B: Manual static site

1. In the Render dashboard, choose **New → Static Site** and connect the repository.
2. Use these settings:

   | Setting | Value |
   | --- | --- |
   | Branch | `main` |
   | Build Command | `npm ci && npm run build` |
   | Publish Directory | `dist` |
   | Environment variable | `NODE_VERSION` = `22` |

3. Under **Redirects/Rewrites**, add a rewrite: source `/*` → destination `/index.html`.
4. Click **Create Static Site**.

Every push to `main` triggers an automatic redeploy. The site is served at `https://<service-name>.onrender.com`; a custom domain can be added under **Settings → Custom Domains**.

After the first deploy, add your final URL to `index.html` as `<link rel="canonical" href="...">` and `<meta property="og:url" content="...">` for better SEO and link previews.

## Editing content

| What | Where |
| --- | --- |
| All text, links, skills, experience, projects | [`src/data/profile.ts`](src/data/profile.ts) |
| Downloadable resume | `public/Nida_Fatima_Resume.pdf` (replace, keep the same name) |
| Avatar | `src/assets/avatar.webp` |
| Theme colours and fonts | [`src/index.css`](src/index.css) (`:root` = light, `.dark` = dark) |

To add a GitHub or live link to a project, set `github` / `live` on that project in `profile.ts`. The buttons appear automatically.

## Structure

```
src/
  data/profile.ts            content (single source of truth)
  hooks/                     useTheme, useActiveSection
  components/
    Loader.tsx               animated intro screen
    HeroOrbit.tsx            interactive tech-stack orbit in the hero
    ProjectVisual.tsx        project card illustrations
    layout/                  Navbar, Footer
    ui/                      Section, Reveal, Badge, Button, Spotlight, BrandIcons
  sections/                  Hero, About, Skills, Experience, Projects, Education, Contact
public/                      favicon, robots.txt, resume PDF
render.yaml                  Render deployment blueprint
```
