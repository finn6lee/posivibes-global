# posivibes.global

Company site for Posivibes. Currently a placeholder holding page.

## Stack

Plain `index.html`, no build step. Hosted on Cloudflare Pages.
`www.posivibes.global` is canonical; the bare domain 301s to it via `functions/_middleware.js`.

## Deploy

```sh
npx wrangler pages deploy . --project-name=posivibes --branch main
```

## DNS

Two proxied CNAME records on the `posivibes.global` zone point the site at Pages:

| Type  | Name  | Target                 |
|-------|-------|------------------------|
| CNAME | `www` | `posivibes.pages.dev`  |
| CNAME | `@`   | `posivibes.pages.dev`  |

## Email

Inbound email to `*@posivibes.global` is forwarded to `finn6lee.ai@gmail.com`
via Cloudflare Email Routing (catch-all rule). MX / SPF / DKIM records are
managed by Email Routing.
