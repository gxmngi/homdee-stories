# Home

## Sub-features

The home page is the entry point for the editorial site and its main navigation.

## How to get to it (user POV)

Open the site at `/`. Use the articles entry in the site navigation.

## Driving it with Playwright

Wait for the main heading and confirm the document title is หน้าแรก or the brand name. Click a visible link with `href="/articles"` and confirm `/articles`
opens. Capture the landing page or the navigation target.

## Gotchas

The mobile navigation and desktop header can expose the same link. Scope to a
visible link. Keep the workshop flag false for the standard smoke.
