# Content authoring

The baseline workflow is one content record plus any local images, followed by commit and push. Components do not change. Astro validates frontmatter, generates routes, builds responsive raster assets and includes non-draft records in the relevant listing.

## Fast start

Run the dependency-free local scaffolder:

```sh
pnpm content:new note my-note
pnpm content:new project my-project
pnpm content:new publication my-paper
pnpm content:new note my-note --locale ru
pnpm content:new project my-project --locale ru
```

The default scaffolder creates a draft under `src/content/...`. For a Russian project or note, first create the English record. The `--locale ru` command copies its frontmatter into a draft counterpart and points to the same media. Translate its display fields and write the MDX body before setting `draft: false`.

## Note

A Note needs one MD/MDX record with title, summary, date and tags. Cover is optional. Put body images in the generated record's `assets/` folder and import them from MDX. For example, from `src/content/notes/en/my-note/index.mdx`:

```mdx
import Figure from "../../../../components/Figure.astro";
import diagram from "./assets/diagram.png";

<Figure src={diagram} alt="What the diagram communicates" role="diagram" />
```

`draft: true` excludes the Note from routes and listings. With `draft: false`, the route and chronological Notes listing are generated automatically. A missing cover is valid.

## Project

A Project is one MDX record plus a required cover. The scaffolder copies the selected original into the Project folder. Add further body images beside it. `featured: true` makes it eligible for Home; `featuredOrder` controls the Home order, and Home currently shows the first three. The Projects listing remains reverse chronological independently of featured status.

Technologies require an explicit state: `planned`, `implemented`, or `verified`. Planned technologies are retained as metadata but are not displayed as used. Use a cover when available and share the source asset between languages.

For photographs, screenshots and other shared evidence, import the same asset in both project MDX records and localize the alt text and caption. For a diagram with localized labels, import the appropriate asset in each record and pass it to the same media component. Cover and detail hero paths can also differ by locale. Keep the matching heading IDs and shared factual metadata.

## Publication

A publication is one record in `src/content/publications/en/`. The site builds both page languages from that record. Set `languageOriginal` independently of its collection locale, and preserve the original title, author order, abstract, keywords and venue. Use `titleEnglish` and `abstractEnglish` for English equivalents, distinguishing original and editorial text in the display. Use `authorsEnglish` only for verified Latin-script names in the original order. A publication originally in English can expose its Russian equivalent through the optional `russian` display fields. Keep missing abstracts absent. `publicationType` distinguishes a conference paper, conference abstract or journal article.

Use the structured bibliographic fields that the source actually provides: `sourceTitle`, `publicationPlace`, `publisher`, `pages`, `issue`, conference title/date, abstracts, keywords, eLIBRARY ID, EDN and RINC inclusion. Resources stay distinct: `localPdf` is a file under `public/publications/pdfs/`, `externalFullTextUrl` opens verified full text, `publisherUrl` opens the publisher page, and `elibraryUrl` / `ednUrl` point to scholarly records. Use `pdfKind: publication-extract` for the site’s article/abstract extracts. Missing fields stay omitted. Publication detail routes, resource actions and citations are generated from this metadata without component edits. `featured: false` keeps an entry out of Home but not out of the chronological Research archive.

## Localization and validation

Pair projects and notes by `translationKey` and keep the same `id` and Latin `slug`. Translate prose, captions, alt text and display labels. Keep structured dates, statuses, featured placement, technology states and relationships aligned. The build validates those fields. Review numeric results, roles, attribution and limitations against the English version. Keep matching project heading IDs and translate the visible titles and contents labels. Review literal internal links in each new MDX file.

Keep incomplete or outdated translations in draft. Published pages never advertise draft counterparts through the language switcher or hreflang. Mark the English CV PDF with `(EN)` on the Russian CV. Use resource-type labels for scholarly links. Update shared facts in both versions in the same change, or withdraw a stale counterpart until it is reviewed. Correct scholarly facts once in the canonical publication record. Russian and English presentation copy for Home, About and CV lives in the same typed modules, and shared interface strings go in both dictionaries.

Before publishing, run the [local release checks](../README.md#current-validation), then review both languages with `pnpm preview`. The output tests validate published routes, sitemap URLs, reciprocal alternates, internal links and anchors, archive order, publication displays, and locale-independent citations. The browser tests cover keyboard navigation, no-JavaScript switching, clipboard feedback and representative Russian layouts.

## Publishing flow

```text
MD/MDX + images → local validation → git commit → push main
→ GitHub Actions checks, build, citation and site-output tests
→ GitHub Pages → galichenko.dev
```

This is the recommended workflow for the current content volume. A CMS, database or admin panel would add more maintenance than it removes.
