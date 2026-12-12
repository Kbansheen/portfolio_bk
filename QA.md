# Local verification • 13 December 2026

## Production homepage

Lighthouse 13.8.0 ran against the local Next production server in headless Chrome. Scores reflect one final run per preset, with simulated throttling. They do not establish field performance or WCAG conformance.

| Preset | Performance | Accessibility | Best practices | SEO | LCP |
| --- | ---: | ---: | ---: | ---: | ---: |
| Mobile | 99 | 100 | 100 | 100 | 2.3 s |
| Desktop | 100 | 100 | 100 | 100 | 0.5 s |

The initial mobile performance score was 91. Responsive image sizing, higher request priority and selective prefetching helped lower the largest contentful paint time. The logo now has a matching accessible name, and scroll animations maintain contrast. Future optimisation opportunities include unused JavaScript and image delivery.

## Checks completed

- The development server returned HTTP 200. TypeScript, ESLint and the production build passed. All four project pages were generated.
- Chrome viewport checks included widths of 320, 360, 390, 820, 1366 and 1440 CSS pixels. Checks included screenshots, horizontal overflow, both colour schemes, saved theme, reduced motion and standard motion.
- Automated axe checks reported no violations in the tested rule sets for the homepage in both themes, mobile, the four project routes and the expanded trust explorer. The selected tags were wcag2a, wcag2aa, wcag21aa and wcag22aa. Physical devices, Safari, Firefox and screen-reader testing remain unverified.
- Confirmed all six active navigation states, mobile menu and Escape, back to top, graph navigation, cross-route anchors, counters, disclosures, copy email, copy citation, résumé download, arrow-key chart selection, previous event, data table, sitemap, robots, favicon, social image and 404 response. Download bytes matched the redacted local file.
- The public résumé was rendered and checked. Its phone number was removed, and email, LinkedIn, GitHub and two DOI links are present. The original file is unchanged. No email was sent.

## External checks and editorial limits

The GitHub profile and four linked repositories returned HTTP 200. LinkedIn returned an authentication wall (999). Both DOI links redirected to their publishers. AIP returned 403, while IEEE returned an empty 202 response. The DOI registration metadata was reviewed earlier. Access to the publisher pages could not be independently confirmed.

The AIP registration and existing project materials disagree on the proceedings volume and conference. The site and short citation omit those fields. The supplied résumé retains its conference wording. The PDF project uses SvelteKit in the public client. React is listed in the résumé and its precise role remains unverified. The site uses a research plot and an explicitly illustrative chart in place of an unavailable dashboard screenshot. The professional case study uses a high-level flow and no internal screenshots.

The employer figures are résumé-reported. The ticket resolution goal is not presented as an achieved outcome. Confirm employer permissions and review the publication discrepancy before release. No live site, GitHub remote or Vercel project was changed.
