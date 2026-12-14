---
name: verify-homdee-stories
description: Drive the local Homdee Stories Next.js site to verify navigation, article pages, quiz behavior, and the paused workshop. Use when proving a change on those user-facing surfaces.
---

# Verify Homdee Stories

Run from the repository root. The [feature map](features/README.md) has the
user-facing paths and expected outcomes. Use the browser smoke below for the
default paths, then drive the relevant feature directly for a targeted change.

## Launch

Use a free local port. Keep the workshop paused for the smoke. In PowerShell:

```powershell
$env:NEXT_PUBLIC_WORKSHOP_ENABLED = 'false'
$env:WORKSHOP_REGISTRATION_WEBHOOK_URL = ''
npm run dev -- --hostname 127.0.0.1 --port 3174
```

Keep the launch terminal or its owned process ID. Wait for Next.js to report
ready, then check for the app title and homepage content at
`http://127.0.0.1:3174/`. Other development servers for the same checkout can
share Next.js build state, so use the one you own or an isolated checkout.

## Doctor and drive

Use the bundled [browser smoke](scripts/smoke.mjs), with Playwright Core
provided by the caller. To use an installed Chrome or Edge without changing
project dependencies, install Playwright Core in a temporary prefix and run:

```powershell
$deps = Join-Path ([IO.Path]::GetTempPath()) 'homdee-playwright'
npm install --prefix $deps --no-save --no-package-lock playwright-core
$env:HOMDEE_PLAYWRIGHT_PREFIX = $deps
$env:HOMDEE_BROWSER_CHANNEL = 'chrome'  # 'msedge' also works
node .agents/skills/verify-homdee-stories/scripts/smoke.mjs http://127.0.0.1:3174 <evidence-directory>
```

Use an actual writable path for the evidence directory. The script checks the
homepage first, follows the article navigation, answers the quiz, checks the
result and restart, and checks the paused workshop responses. A local browser
tool can follow the same [feature map](features/README.md) when Playwright Core
is unavailable. Keep all clicks on local routes. The public LINE link can be
inspected on the page without opening it.

## Evidence and cleanup

Keep the script's stdout and the PNGs in the evidence directory. For a manual
browser run, capture the action and resulting state, including the quiz result
or article heading. End the development server you launched from its terminal
or by its saved process tree and confirm its port is released. Leave the
evidence available for review.
