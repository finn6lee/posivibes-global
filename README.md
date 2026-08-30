# posivibes.global

Company site for Posivibes. Currently a placeholder holding page.

## Stack

Plain `index.html`, no build step. Hosted on Cloudflare Pages.
`www.posivibes.global` is canonical; the bare domain 301s to it via `functions/_middleware.js`.

## Deploy

```sh
npx wrangler pages deploy . --project-name=posivibes --branch main
```

## Email

Inbound email to `*@posivibes.global` is forwarded to Gmail via Cloudflare Email Routing (catch-all).
