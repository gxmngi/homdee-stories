# Paused workshop

## Sub-features

While the workshop flag is off, both its page and registration route are
disabled. See [the project workshop note](../../../../docs/WORKSHOP_PAUSED.md).

## How to get to it (user POV)

Try the old direct `/workshop` URL. It shows the site's not-found state.

## Driving it with Playwright

Use only the loopback instance started with
`NEXT_PUBLIC_WORKSHOP_ENABLED=false`. Check that the home page has no
`/workshop` link, `GET /workshop` returns 404, and an empty local
`POST /api/workshop-register` returns 404 and `ok: false`.

## Gotchas

This flow covers the paused state. The flag is embedded in the client bundle
at compile time, so set it when you start the local server.
