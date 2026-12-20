# CHEKBROO portfolio

Vite + React 18 + Framer Motion. Fonts are self-hosted (Fontsource, incl. Latin Extended for Ö Ğ Ş Ç).

    npm install
    npm run dev       # local development
    npm run build     # production build -> dist/
    npm run preview   # test the production build locally

Deploy: push to GitHub and import the repo in Vercel (framework: Vite, build: npm run build, output: dist).

## Managing projects (no code redesign needed)
Everything lives in `src/projects.js` + `public/projects/`.
- Add: drop images in `public/projects/<id>/`, add an entry to `PROJECTS` (example inside the file).
- Replace: overwrite the image file, or change its path.
- Remove: delete the entry.
- While `PROJECTS` is empty, clearly marked PLACEHOLDER slots are shown; they vanish once you add a real project.
- Categories: `youtube`, `social`, `branding`. Text may be `{ en, uz }` or a plain string.
After changes: `git add . && git commit -m "update projects" && git push` — Vercel redeploys automatically.
