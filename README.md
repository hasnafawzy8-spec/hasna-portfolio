# Hasna Fawzy – Portfolio

React + Vite + Tailwind CSS portfolio for Business Analyst Intern applications.

## Run locally
```
npm install
npm run dev
```
Open the address shown in the terminal (usually http://localhost:5173).

## Edit content
All text (about, skills, projects, experience, links) is in `src/data.js`.
To update your CV, replace `public/Hasna_Fawzy_CV.pdf` (keep the same file name).
Replace the favicon in `public/favicon.svg` if you want.

## Deploy on Vercel
1. Push this whole folder to your GitHub repo (`package.json` must be at the top level).
2. In Vercel: Add New → Project → import the repo.
3. Framework Preset: **Vite** (auto-detected). Build command `npm run build`, output `dist`.
4. Click Deploy. Every later push to `main` redeploys automatically.

The site is a single page with anchor links, so no rewrites are needed.
