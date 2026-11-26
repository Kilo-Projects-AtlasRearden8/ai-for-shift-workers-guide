# STATUS

## What was built

A beginner manual for nurses and shift workers using AI for shift paperwork and handoffs. Education only, never medical advice. Plain English, step by step, with a printable shift-notes worksheet. Created by Asdale Dynamics, LLC.

Files:
- `idea.md` — idea record, VERDICT: BUILD
- `README.md` — project overview with Usage section (copy-paste commands) and Asdale Dynamics, LLC credit
- `LICENSE` — MIT License, Copyright (c) 2026 Asdale Dynamics, LLC
- `docs/01-introduction.md` — who this is for, education-only rule, AI capabilities
- `docs/02-using-ai-for-shift-paperwork.md` — 10-step workflow for drafting handoffs with AI
- `docs/03-shift-notes-worksheet.md` — printable shift-notes worksheet (fill before using AI)
- `docs/04-privacy-and-safety.md` — what never to paste into AI, de-identification, employer policy
- `site/index.html` — static HTML landing page linking to all four guides (works offline)
- `site/introduction.html`, `site/using-ai.html`, `site/worksheet.html`, `site/privacy.html` — HTML versions of each guide with working local links
- `site/style.css` — shared stylesheet for the static site
- `package.json` — npm project with `npm test` script (`node --test test/`)
- `test/index.test.js` — 10 automated offline checks
- `STATUS.md` — this file

## How to run it

Open the static site in any browser (works offline):

```bash
# From the project folder
open site/index.html
# or Linux:
xdg-open site/index.html
# or Windows PowerShell:
start site/index.html
```

Read the markdown docs directly in `docs/`, or print the worksheet (`docs/03-shift-notes-worksheet.md`) from your browser.

Run the automated checks:

```bash
npm test
# or directly:
node --test test/
```

## Verification results

- `npm test`: 10 tests, 10 pass, 0 fail
- Docs: 4 markdown docs, 3508 total words (>= 3000 requirement met)
- Local links: cross-links between all docs verified present
- Static site: index.html links to all 4 guide pages, style.css present
- No stubs/TODOs/placeholders detected
- No secrets or API keys detected
- LICENSE contains exact line: `Copyright (c) 2026 Asdale Dynamics, LLC`
- README contains Usage section with copy-paste commands and Asdale Dynamics, LLC credit
- idea.md contains `VERDICT: BUILD`

## Known gaps

- The static HTML site mirrors the guide content but does not include a full word-for-word reproduction of every markdown doc; users can open the markdown docs directly for the complete text.
- The guide is generic education material; facilities may have specific AI policies that override this manual — users must check with their employer first.
- No build step is required; the site is plain HTML/CSS/Markdown and runs directly from the file system.

## Credit

Created by Asdale Dynamics, LLC — beginner-friendly AI education, books, and practical tools. dylanasdale.github.io
