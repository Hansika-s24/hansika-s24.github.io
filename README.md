# hansika-s24.github.io

Portfolio of Sravya Hansika Samayamantri. Next.js (App Router) + TypeScript + Tailwind CSS + Framer Motion, exported as a static site.

## Edit content

All text lives in `content/`. Components only lay it out.

| File | What's in it |
| --- | --- |
| `content/profile.ts` | name, tagline, status pill, links, about, education, quick stats |
| `content/projects.ts` | case studies (stat strip, problem/approach/result, security notes) and smaller projects |
| `content/experience.ts` | timeline entries, newest first |
| `content/skills.ts` | Arsenal chips by category |
| `content/recognition.ts` | publication and awards |

Wrap a phrase in `**double asterisks**` to bold it. The résumé is `public/Hansika_Samayamantri_Resume.pdf`; replace the file to update it.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in out/
```

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds and publishes `out/` to GitHub Pages. One-time setup: repo **Settings → Pages → Source: GitHub Actions**.

The build is static, so it also deploys to Vercel with no changes (import the repo; framework preset Next.js).
