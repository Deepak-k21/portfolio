# Deepak K · Portfolio

My personal site: full-stack, AI/ML and 3D web work, with a 3D avatar of me that follows your cursor.

## What's inside

- **3D avatar of me**, built entirely in code with React Three Fiber (no model files). Curly hair, beard, the lavender shirt from my photo. It follows the cursor, blinks, breathes and reacts when you hover or click.
- **Projects with analysis.** Three featured case studies and a filterable grid. Every project opens a short write-up: the problem, what I built, highlights and why it matters. The data lives in [`src/data/projects.ts`](src/data/projects.ts).
- **Motion everywhere, but calm:** Lenis smooth scrolling, Motion reveals and layout animations, rising light lines at the bottom of the page, and a full `prefers-reduced-motion` fallback.
- Responsive from 360px phones to wide desktops, keyboard accessible, with Escape to close dialogs.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check and production build into dist/
```

## Add or edit a project

Add an entry to `projects` in `src/data/projects.ts`. Put a 1200×750 screenshot in `public/projects/` and set `image`, or leave `image` out to get a generated cover in the project's `accent` colours. Set `featured: true` to show it as a large case study.

## Stack

React 18 · TypeScript · Vite · Three.js / React Three Fiber / drei · Motion · Lenis · Vercel Analytics

## License

© 2026 Deepak K. All rights reserved. See [LICENSE](LICENSE).
