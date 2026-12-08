# rishabh-kothari-tech.github.io

Personal portfolio of **Rishabh Kothari**: AI/ML engineer (PG Diploma in AI-ML & Agentic AI Engineering, IIT Gandhinagar) with a mechatronics and EV R&D background.

Live: https://rishabh-kothari-tech.github.io/

## Stack

React 18 · Vite 5 · Tailwind CSS 3 · Framer Motion · lucide icons. Fonts are self-hosted through Fontsource.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # fetches live GitHub data, then builds to dist/
```

## Where to edit

| What | File |
|---|---|
| Text, projects, case studies, experience, research, skills | `src/data/profile.js` |
| Live repo data (stars, languages, dates, avatar) | `src/data/github.json`, refreshed by `scripts/fetch-github.mjs` on every build |
| Colours (dark and light) | CSS variables at the top of `src/index.css` |
| Resume PDF | `public/resume/Rishabh_Kothari_Resume.pdf` |

If the GitHub API can't be reached during a build, the committed `github.json` snapshot is used, so the build never fails.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages.
The workflow also runs every Monday, so stars and dates stay current.
One-time setting: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## Features

- Ctrl/⌘ + K command palette: jump to sections, open case studies and repos, copy the email, download the resume, switch theme
- Project filters built from real repo languages and topics, with case-study pop-ups
- Interactive skills: pick a skill to light up the projects that use it
- Dark and light themes (remembered per visitor), reduced-motion support, keyboard accessible
