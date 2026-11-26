# AI for Shift Paperwork and Handoffs

A beginner-friendly manual for nurses and shift workers who want to use artificial intelligence (AI) to help with shift paperwork and handoffs. Plain English, step by step, education only — never medical advice.

Created by **Asdale Dynamics, LLC** (Indiana, formed October 2026), an AI education publisher founded by Dylan Asdale, a registered nurse turned AI author. Learn more at dylanasdale.github.io.

## What this is

This guide teaches healthcare shift workers — nurses, CNAs, and others — how to draft clear shift handoff notes and paperwork with the help of AI. It includes:

- A step-by-step workflow for using AI with shift notes
- A printable shift-notes worksheet
- Privacy and safety rules for handling patient information
- A static HTML site you can open offline in any browser

It is education only. It is not medical advice, not clinical guidance, and not a substitute for your employer's policies or your nursing license.

## Usage

Open the guide in your browser:

```bash
# From this folder, open the static HTML site
open site/index.html
```

Or, if you do not have the `open` command:

```bash
# Linux
xdg-open site/index.html

# macOS
open site/index.html

# Windows (PowerShell)
start site/index.html
```

Read the markdown docs directly:

```bash
# View the docs folder
ls docs/

# Read any doc (example)
cat docs/01-introduction.md
```

Print the worksheet:

```bash
# Open the worksheet and print from your browser (Ctrl+P)
xdg-open docs/03-shift-notes-worksheet.md
```

Run the automated checks:

```bash
# Requires Node.js
node --test test/

# Or, if npm is available
npm test
```

## What's inside

| Folder | Contents |
|---|---|
| `docs/` | Four markdown guides: introduction, step-by-step workflow, printable worksheet, privacy & safety |
| `site/` | Static HTML site — open `site/index.html` in any browser, works offline |
| `test/` | Automated checks that run offline with Node.js |
| `LICENSE` | MIT License, Copyright (c) 2026 Asdale Dynamics, LLC |
| `idea.md` | The idea record for this project |
| `STATUS.md` | What was built, how to run it, verification results, known gaps |

## Safety reminders

- This guide is education only, never medical advice.
- Never paste real patient names, IDs, or identifying details into a public AI chatbot.
- Review every line of AI output before charting it.
- Follow your facility's privacy policies at all times.

## Credit

Created by Asdale Dynamics, LLC — beginner-friendly AI education, books, and practical tools. dylanasdale.github.io
