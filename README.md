# ulises-frias-cv

Source for [ulisesfrias.com](https://ulisesfrias.com): the portfolio and CV of Ulises Frías, applied AI deployment and creative technology.

React, Vite and TypeScript, deployed as a static site on Cloudflare Pages with one Pages Function for the contact form.

## What is in it

- **Portfolio and case studies.** Home page, selected work, and technical case studies with their evidence and limits (for example [forge-agents](https://github.com/im-ulises/forge-agents), the open-source edition of the agent infrastructure). Private or independent work is labeled as such.
- **Bilingual CV.** An English/Spanish résumé page, an ATS plain-text version, and PDFs generated at build time by `scripts/generate-resume-pdfs.mjs` (pdfkit, with a page-fit check that fails the build if a CV overflows two pages).
- **Job workspace** at `/job-workspace` (not linked from the navigation). A local-only tracker for a job search: passphrase-encrypted vault in the browser (AES-GCM, PBKDF2), CSV import, application tracking, and a CV builder that tailors the track, title, summary and focus from documented profile evidence. No server storage and no automatic submissions. Details in [JOB_WORKSPACE.md](JOB_WORKSPACE.md).
- **Contact form** (`functions/api/contact.js`): Cloudflare Turnstile plus Resend. It stays disabled until its environment variables are set (below).

Content lives in `src/data/profile.ts` (English and Spanish) and `src/CaseStudies.tsx`. Design notes are in [DESIGN_NOTES.md](DESIGN_NOTES.md) and [VISUAL_DIRECTION.md](VISUAL_DIRECTION.md).

## Run it locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Production build (also generates the CV PDFs; it downloads the Switzer font from Fontshare, so it needs network access):

```bash
npm run build
```

The static site is written to `dist/`.

Tests:

```bash
node --test tests/contact.test.js
```

## Deploy (Cloudflare Pages)

- Framework preset: Vite
- Production branch: `main`
- Build command: `npm run build`
- Build output directory: `dist`

`public/_redirects` makes client-side routes such as `/resume` work on refresh, and `public/_headers` sets baseline security headers and caching.

### Contact form variables

Set these in the Pages project to enable the form:

| Variable | Purpose |
|---|---|
| `TURNSTILE_SITE_KEY` | Turnstile widget key |
| `TURNSTILE_SECRET_KEY` | Turnstile verification secret |
| `RESEND_API_KEY` | Sending key for Resend |
| `CONTACT_FROM` | Sender address on a verified Resend domain |
| `CONTACT_TO` | Where messages are delivered |

Never commit keys. `.env` is ignored.

## Notes

- The site describes experience and projects as they are, including what is private, in progress or unproven. It does not publish client material without authorization.
- Most of the code was written with AI assistance and reviewed by the author.

## Licence

No licence is granted for the content, CV text or design. The code is shared for reference.
