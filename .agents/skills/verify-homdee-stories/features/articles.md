# Articles

## Sub-features

The index lists articles and links to MDX article pages.

## How to get to it (user POV)

Follow the articles link from the home page. Open an article from the list.

## Driving it with Playwright

From `/articles`, find a visible link in live content whose path matches
`/articles/<slug>`. Click it. Confirm the resulting pathname and a visible
article heading in `main`. Inspect the rendered body when verifying an
editorial change.

## Gotchas

Choose the slug from the live index when the smoke only needs a working
article. Use the exact slug from the task for changes to specific content.
