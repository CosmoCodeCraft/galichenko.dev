# Targeted dependency maintenance — 1 December 2026

Baseline: `434e5d4aa4c63e7b16faf7260741e39df9b03d94`. This review covers the three failed Dependabot jobs from 30 November and repository reuse notices. It is not a complete dependency or publication-rights audit.

## Dependabot failures and resolution

| Package         | Failure evidence                                                                                                                                                                                                                                                                                                               | Resolution                                                                                                                                                   |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `source-map-js` | [Job 46365364677](https://github.com/CosmoCodeCraft/galichenko.dev/actions/runs/46365364677): `dependency_file_not_resolvable`; pnpm resolved `1.3.0`, above the updater's requested `1.2.4`, for a transitive dependency.                                                                                                     | `1.2.1` → `1.3.0`, within existing parent ranges.                                                                                                            |
| `undici`        | [Job 46365364334](https://github.com/CosmoCodeCraft/galichenko.dev/actions/runs/46365364334): the same error; pnpm resolved `8.14.0` while the updater expected `7.30.2`. The tree contains both major versions.                                                                                                               | Cheerio's `7.30.0` → `7.30.2`; unifont's `8.11.2` → `8.14.0`, preserving each parent's major range.                                                          |
| `minimatch`     | [Job 46365364231](https://github.com/CosmoCodeCraft/galichenko.dev/actions/runs/46365364231): `security_update_not_possible`, reporting latest resolvable `3.1.5` against patched `11.0.1`. The vulnerable instance was actually `10.2.6` under typescript-eslint; ESLint's separate `3.1.5` is outside this advisory's range. | `typescript-eslint` and its coupled packages `8.71.0` → `8.73.0`, whose parser declares `minimatch ^11.0.1`; resolves to `11.0.9`. ESLint's `3.1.5` remains. |

The logs also show the updater attempting release-age overrides. Those overrides were not copied into this repository or used for the local fix. No pnpm safeguards, Dependabot settings, workflow permissions or immutable action pins were changed. No major-version dependency override was introduced.

## Applicability

- [GHSA-68fv-2mgg-jv7q](https://github.com/advisories/GHSA-68fv-2mgg-jv7q) affects `source-map-js <1.2.2`: crafted indexed source-map offsets can block the event loop. Here it is reached through Astro's PostCSS, magicast and CSS/SVG tooling, plus the Astro ESLint plugin. These process build inputs; there is no visitor-facing source-map service.
- `undici` is installed through `cheerio` (tests/audit tooling) and `astro → unifont` (font tooling). The installed versions matched advisories for TLS, content decoding, SRI, caches, EventSource and WebSocket handling. [Undici's security releases](https://github.com/nodejs/undici/releases) fix the relevant 7.x and 8.x lines. The site uses self-hosted fonts and static output; repository scripts use Cheerio's local HTML parser, not `fromURL`. No site code configures the redirect/shared-cache combination described by [GHSA-4w7w-5xrc-9h26](https://github.com/nodejs/undici/security/advisories/GHSA-4w7w-5xrc-9h26). These observations reduce current exposure but do not justify keeping vulnerable versions.
- [GHSA-g3hv-75wg-m249](https://github.com/isaacs/minimatch/security/advisories/GHSA-g3hv-75wg-m249) concerns pattern amplification with `optimizationLevel >= 2`. The affected package was in the lint parser, not the browser bundle. The inspected caller supplies `{ dot: true }`, and the repository does not accept visitor-provided glob patterns or enable the vulnerable optimization level. Updating the supported parent still removes the affected version.

## Verification and remaining findings

Executed with the repository's Node 24 and pnpm 11.25:

- `pnpm why source-map-js undici minimatch --json`, before and after.
- `pnpm audit --json`, before and after: 32 → 14 reported findings; none remain for the three target packages. Audit still exits nonzero because of the other findings.
- `pnpm install --frozen-lockfile --offline`.
- `pnpm format:check` and `pnpm deploy:build`: security, lint, type checking, 58-page production build, 9 citation tests and 31 generated-site tests passed.
- `pnpm test:audit`: 5 tests passed, exercising the Cheerio-based extraction tooling without generating an audit bundle.

The remaining findings concern Vite (6), Zod (1), fast-uri (4), Astro (2) and cross-spawn (1): 4 low, 7 moderate, 2 high and 1 critical. Their packages were not updated as part of the three-package task, and their alerts were not dismissed. This is not a claim of a clean full audit. The critical [cross-spawn advisory](https://github.com/advisories/GHSA-ghv9-86vm-4v8m) requires Windows batch execution with untrusted arguments; this workspace uses macOS and deployment runs on Ubuntu. Astro's reported image-endpoint issue requires on-demand rendering with `@astrojs/node`, which is absent from this static deployment. The other findings require separate triage before broader dependency maintenance or a change in deployment model.

## Licensing boundary

No root license was present or returned by GitHub's license endpoint. README now distinguishes original code/content from third-party works, without granting an open license. IBM Plex's OFL 1.1 notice and CSL's embedded CC BY-SA 3.0 attribution remain intact; local adaptations of all three CSL styles are documented. The installed `citeproc` LICENSE offers CPAL 1.0 or AGPL 3.0-or-later, while its npm expression incorrectly names AGPL 1.0; README points to the actual license text. Inspection found no citeproc processor in the emitted browser JavaScript.

Photographs, scientific PDFs, accepted manuscripts and external source materials were not relicensed or modified. Their individual reuse permissions cannot all be established from the repository alone. The README therefore grants no general reuse permission for them; any future code license needs an explicit scope and separate treatment of these works.
