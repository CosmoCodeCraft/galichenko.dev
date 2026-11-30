# GitHub Pages deployment

Status: **deployed**. GitHub Pages serves the static Astro build in `dist/`, including 58 public pages in 29 English–Russian pairs. GitHub Actions deploys `main` to `sergeygalichenko.dev`.

On a push to `main`, `withastro/action` installs the locked pnpm dependencies and runs `pnpm deploy:build`. That command runs security checks, lint, type checking and the production build, then the citation and generated-site tests. The workflow uploads and deploys the Pages artifact only after those steps pass. Run relevant Playwright tests locally when interactions change. [Astro GitHub Pages guide](https://docs.astro.build/en/guides/deploy/github/)

## Current GitHub setup

- Repository source is `main`; Pages uses **GitHub Actions**.
- GitHub Pages reports `sergeygalichenko.dev` as verified, with an approved certificate and **Enforce HTTPS** enabled, as checked on 30 November 2026.
- The public HTTP URL responds with a permanent redirect to HTTPS. The Phase 1 validation record reflects the settings at the time of that release.

GitHub documents the required permissions and artifact flow in [Using custom workflows with GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

Before a later deployment, confirm that the local repository is on `main` and that `origin` points to `CosmoCodeCraft/galichenko.dev`.

## Domain and base path

`astro.config.mjs` is already correct for the intended production URL:

```js
site: "https://sergeygalichenko.dev";
```

With the custom apex domain, `base` must remain unset. Assets, root-relative internal routes, canonical URLs, hreflang links, Open Graph URLs, robots and sitemap then all resolve from `https://sergeygalichenko.dev`.

Before the custom domain is connected, a normal project Pages URL would be `https://<account>.github.io/<repository>/`. That temporary URL requires `site: "https://<account>.github.io"`, `base: "/<repository>"`, and base-aware internal links. The current site intentionally does not support that temporary subpath. Configure the custom domain before treating the Pages deployment as public; do not add a temporary base and then remove it.

GitHub's current documentation says a `CNAME` file is ignored and is not required when publishing with a custom Actions workflow. Configure the domain in repository settings instead.

## DNS for `sergeygalichenko.dev`

GitHub Pages supports apex domains. At the DNS provider, use either an apex `ALIAS`/`ANAME` to `<account>.github.io`, or GitHub's four documented `A` records:

```text
185.199.108.153
185.199.109.153
185.199.110.153
185.199.111.153
```

GitHub also publishes optional IPv6 `AAAA` records. Add `www` as a `CNAME` to `<account>.github.io` if the `www` redirect is wanted. Avoid wildcard DNS records. Verify the domain in GitHub before changing DNS when practical. Follow the current [custom-domain instructions](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site) rather than copying stale DNS values from this file.

## Before production

- Confirm the repository default branch is `main` and Pages uses GitHub Actions.
- Confirm the custom domain and DNS checks pass, HTTPS enforcement is enabled, and the HTTP URL redirects to HTTPS.
- Open the deployed English and Russian Home pages and at least one Russian detail page.
- Verify `https://sergeygalichenko.dev/robots.txt`, `/sitemap-index.xml` and the linked page sitemap. The v1.1 release contains 58 public content pages.
- Check self-canonical URLs, reciprocal hreflang and language switcher targets in rendered HTML.

## Repository hygiene

`node_modules`, `dist`, `.astro`, Playwright results/reports and `.DS_Store` are ignored. The lockfile and the four visual-review screenshots are suitable to commit. The two standalone design-research HTML files are not shipped in `dist`; keep them if the public repository should preserve design rationale, or move them to `docs/reference/` before the first commit. No source material was deleted or moved during this audit.
