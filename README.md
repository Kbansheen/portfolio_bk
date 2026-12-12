# Bansheen Kaur • Portfolio

A local Next.js App Router portfolio built with React, strict TypeScript, Tailwind CSS, Motion, Lucide and Recharts. It combines the dark Connections homepage with an editorial research index and an interactive dissertation figure. The site is statically generated with Next image optimisation. No database, contact service or API keys are required.

## Run locally

Use Node.js 24 with npm. The tested local environment used Node 24.16.0 and npm 11.13.0. From the extracted project directory run

```sh
npm ci
npm run dev
```

Open [the development site](http://127.0.0.1:4318). Stop the process with Ctrl+C. On Windows use npm.cmd if PowerShell blocks npm.ps1.

For a production preview run

```sh
npm run lint
npm run typecheck
npm run build
npm run preview
```

Open [the production preview](http://127.0.0.1:4317). Only one preview can occupy that port. The existing desktop checkout already has dependencies installed. The source ZIP intentionally excludes generated files, dependencies, Git history and the old phone-bearing résumé.

## Content guide

- Edit **content/portfolio.ts** for profile, professional impact, roles, education, papers, projects and expertise. The first two roles are featured. Later roles appear under Earlier experience. Keep evidence, simulation results and future targets distinct.
- Edit **app/page.tsx** for section introductions and presentation. The first four project illustrations follow their display order. The selected-work grid, route list, next links and sitemap derive from the projects array.
- To add a project, append a Project entry with a unique lowercase hyphenated slug, category, title, summary, problem, approach, challenge, result, flow and stack. Use a GitHub repository name only when it belongs to the configured account. Omit unavailable links. Add a custom illustration in the preview branch of app/page.tsx for new entries. Add image and alt together, put the file in public and set its correct dimensions in app/work/[slug]/page.tsx. Inspect the page at /work/your-slug. Keep existing slugs stable.
- To add a paper, append title, ordered authors, venue, publisher, year, DOI suffix including the 10. prefix, pages, summary and keywords to papers. This collection is for published work only. Check the publisher record before adding to it. A project’s optional paper field references the zero-based index, so update references if reordering. The research index, citations and structured data use the same record.
- Keep the numerical example in components/Trust.tsx labelled illustrative. The detection-time plot in public/fig_mttd.png comes from the simulation repository. The PDF analyser capture comes from its public repository. The portrait uses the original bansh2.jpg. Manrope comes from the installed Fontsource package. The network graphic is original artwork.
- Use only a reviewed, phone-free PDF at public/Bansheen-Kaur.pdf. Inspect text extraction, metadata and embedded links before publishing future versions. The email action opens a local email client. Copy buttons use the Clipboard API on HTTPS or localhost and provide a selectable fallback.
- Change colour tokens and breakpoints in app/globals.css, shared navigation in components/Controls.tsx, and metadata in app/layout.tsx and content/site.ts. Update public/social.png when the brand changes. Run build and manual checks after edits.

## Publish updates to GitHub Pages

The public site is [Bansheen Kaur](https://kbansheen.github.io/portfolio_bk/). GitHub Pages serves the repository root from main. Edit the source in app/, components/, content/ and public/. The checked-in root HTML, static assets, _next/ and work/ are exported files. Keep .nojekyll so GitHub serves the Next.js bundles.

1. Run npm run lint and npm run typecheck.
2. Run npm run build:pages. This sets the public base path and domain and copies the export to the repository root. Review the diff. Remove obsolete exported routes when retiring a project.
3. Commit the source and updated export together. Pushing main publishes the changes. Check the Pages deployment and test the site in a signed-out browser.

The local backup/pre-redesign branch preserves the earlier static site. Commit 1daf412 is the last revision before the public redesign. The QA scores describe the Next.js server build before static export.
