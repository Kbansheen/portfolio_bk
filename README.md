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

## Deployment preparation

The Next.js source lives on main. The original site is preserved locally on backup/pre-redesign at 31617c6. The root index.html, favicon.svg, css/, js/ and images/ keep the original GitHub Pages site available until the new design is deployed. Its résumé link uses the phone-free PDF in public/. Next.js uses app/page.tsx.

1. Review the main branch before connecting a deployment service. A push to an integrated repository may trigger hosting automatically.
2. Import the project root into Vercel using its Next.js preset, Node 24, npm ci and npm run build. Keep the default Next.js output setting. The application configuration is in next.config.ts. No static export or custom routing rules are needed.
3. Set SITE_URL to the final HTTPS origin with no path before the production build. This configures canonical links, Open Graph images, robots and the sitemap. The fallback is VERCEL_PROJECT_PRODUCTION_URL, then the local preview origin. Check the resulting host before public release.
4. Verify the hosted preview on mobile and desktop, including the PDF, email, social links, citations, static case-study routes, 404, sitemap and robots. Recheck Lighthouse over the deployed network. Promote only after approval.
5. The existing GitHub Pages site is separate. Plan a redirect or retirement after the replacement is verified. The old public PDF and repository history may still expose contact information.

See [QA.md](QA.md) for test results and unresolved evidence.
