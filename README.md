# Olumide Akinwumi · Portfolio

Personal portfolio built with Next.js 14 (App Router) and Tailwind CSS.

Every page is prerendered as static HTML. No content is fetched from a server or API at runtime, so projects and experience show up as soon as the page loads.

## Editing content

All text, projects, experience, skills and CV links live in [`lib/data.js`](lib/data.js). Images are in `public/img`, CV PDFs in `public/cv`.

## Scripts

```bash
npm run dev        # local dev server
npm run build      # production build
npm run test:e2e   # Playwright tests (desktop + mobile); builds and starts the site on :3100
```
