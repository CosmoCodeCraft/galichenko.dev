# Citation styles

The bundled GOST R 7.0.5–2008, IEEE and APA 7 CSL files come from the [official Citation Style Language styles repository](https://github.com/citation-style-language/styles), version branch `v1.0.2`. Locale files come from the matching [CSL locales repository](https://github.com/citation-style-language/locales).

CSL styles and locales are distributed under CC BY-SA 3.0. Their embedded author and contributor metadata is preserved. They are processed locally at build time; publication pages make no runtime citation request.

The bundled GOST, IEEE and APA styles have local adaptations for accepted conference papers. The GOST style also renders DOIs. These adaptations remain under CC BY-SA 3.0 alongside their upstream styles.

Both site languages emit the same text citation for each format.

- GOST retains original-language fields. The bundled style follows [GOST R 7.0.5–2008](https://xn--h1afr.xn--p1ai/files/library/gost_7.0.5_2008.pdf) and keeps the site's convention of showing verified event details and an explicit acceptance note when proceedings are unavailable.
- APA follows [Publication Manual, seventh edition, §9.38](https://www.smu.ca/webfiles/APA%20Manual%207th%20Edition.pdf). For Russian sources, it uses romanized bibliographic text and an available English title in square brackets.
- IEEE keeps the romanized title with an English equivalent in parentheses, following [CJECE's IEEE journal guidance on non-English articles](https://www.ewh.ieee.org/reg/7/journal/alpha/authorinfo_references.html). For an untranslated Russian title, the site adds `(in Russian)` as a fallback convention. Individual IEEE venues may use different reference rules.
- APA and IEEE prefer known Latin-script author spellings. Fallbacks use the [ALA-LC modern Russian table](https://loc.gov/catdir/cpso/romanization/russian.pdf). These romanizations are citation forms, not new assertions about authors' preferred spellings.
- [BibTeX](https://mirrors.ctan.org/biblio/bibtex/base/btxdoc.pdf) exports the UTF-8 original author, title and venue fields. Accepted conference papers without a published source use `@unpublished`; the note gives the verified event and acceptance status.

The copy tool exports plain text and retains the stored title wording. It does not reproduce typography such as italics or guarantee every publisher's reference-house style. A missing title translation or unpublished proceedings data is never fabricated.
