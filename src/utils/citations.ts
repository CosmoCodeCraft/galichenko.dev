import CSL from "citeproc";
import { romanizeRussian } from "./romanize-russian.ts";

export interface CitationAuthor {
  family: string;
  given?: string;
}

export interface CitationPublication {
  id: string;
  slug: string;
  publicationType:
    "conference-paper" | "conference-abstract" | "journal-article";
  titleOriginal: string;
  languageOriginal: "en" | "ru";
  titleEnglish?: string;
  authorsOriginal: CitationAuthor[];
  authorsEnglish?: CitationAuthor[];
  year: number;
  sourceTitle?: string;
  sourceTitleEnglish?: string;
  publicationPlace?: string;
  publisher?: string;
  pages?: string;
  issue?: string;
  conferenceTitle?: string;
  conferenceDate?: string;
  conferenceEndDate?: string;
  status: "published" | "accepted" | "submitted" | "unknown";
  elibraryUrl?: string;
  publisherUrl?: string;
  externalFullTextUrl?: string;
  doi?: string;
}

export interface CitationAssets {
  styles: { gost: string; ieee: string; apa: string };
  locales: { ru: string; en: string };
}

export interface CitationSet {
  gost: string;
  ieee: string;
  apa: string;
  bibtex: string;
}

function cslType(type: CitationPublication["publicationType"]) {
  return type === "journal-article" ? "article-journal" : "paper-conference";
}

type CslFormat = "gost" | "ieee" | "apa";

function toCslItem(publication: CitationPublication, format: CslFormat) {
  const international = format !== "gost";
  const romanize = international && publication.languageOriginal === "ru";
  const bibliographicText = (value?: string) =>
    romanize && value ? romanizeRussian(value) : value;
  const authors = romanize
    ? publication.authorsOriginal.map(
        (author, index) =>
          publication.authorsEnglish?.[index] ?? {
            family:
              author.family === "Галиченко"
                ? "Galichenko"
                : romanizeRussian(author.family),
            given: bibliographicText(author.given),
          },
      )
    : publication.authorsOriginal;
  const translation = publication.titleEnglish;
  const subtitle =
    romanize && translation
      ? format === "apa"
        ? ` [${translation}]`
        : ` (${translation})`
      : romanize && format === "ieee"
        ? " (in Russian)"
        : "";
  const title = bibliographicText(publication.titleOriginal) + subtitle;
  const source =
    format === "ieee" && publication.sourceTitleEnglish
      ? publication.sourceTitleEnglish
      : bibliographicText(publication.sourceTitle);
  const event = bibliographicText(publication.conferenceTitle);
  const eventDates = [publication.conferenceDate, publication.conferenceEndDate]
    .filter((date): date is string => Boolean(date))
    .map((date) => date.split("-").map(Number));
  return {
    id: publication.id,
    type: cslType(publication.publicationType),
    title,
    author: authors,
    issued: { "date-parts": [[publication.year]] },
    "container-title": source,
    "event-title": event && event !== source ? event : undefined,
    "event-date": eventDates.length ? { "date-parts": eventDates } : undefined,
    "publisher-place": bibliographicText(publication.publicationPlace),
    publisher: bibliographicText(publication.publisher),
    page: publication.pages?.replace("–", "-"),
    issue: publication.issue,
    DOI: publication.doi,
    URL:
      publication.publisherUrl ??
      publication.externalFullTextUrl ??
      publication.elibraryUrl,
    status:
      publication.status === "accepted"
        ? international
          ? "Accepted for publication"
          : "Принято к публикации"
        : undefined,
  };
}

function renderCsl(
  publication: CitationPublication,
  style: string,
  locale: string,
  format: CslFormat,
) {
  const item = toCslItem(publication, format);
  const system = {
    retrieveLocale: () => locale,
    retrieveItem: () => item,
  };
  const engine = new CSL.Engine(
    system,
    style,
    format === "gost" ? "ru-RU" : "en-US",
    true,
  );
  engine.setOutputFormat("text");
  engine.updateItems([publication.id]);
  const bibliography = engine.makeBibliography();
  if (!bibliography) throw new Error(`Unable to cite ${publication.id}`);
  return bibliography[1][0].replace(/\s+/g, " ").trim();
}

function bibtexValue(value: string) {
  return value
    .replaceAll("\\", "\\textbackslash{}")
    .replaceAll("{", "\\{")
    .replaceAll("}", "\\}");
}

function renderBibtex(publication: CitationPublication) {
  const authors = publication.authorsOriginal;
  const source = publication.sourceTitle;
  const isJournalArticle = publication.publicationType === "journal-article";
  const isAccepted = publication.status === "accepted";
  const isUnpublishedConferencePaper =
    isAccepted && !isJournalArticle && !source;
  const entryType = isUnpublishedConferencePaper
    ? "unpublished"
    : isJournalArticle
      ? "article"
      : "inproceedings";
  const note = isAccepted
    ? [
        publication.conferenceTitle === source
          ? undefined
          : publication.conferenceTitle,
        "Accepted for publication",
      ]
        .filter(Boolean)
        .join(". ")
    : undefined;
  const fields: Array<[string, string | undefined]> = [
    [
      "author",
      authors.length
        ? authors
            .map((author) =>
              author.given
                ? `${author.family}, ${author.given}`
                : author.family,
            )
            .join(" and ")
        : undefined,
    ],
    ["title", publication.titleOriginal],
    [isJournalArticle ? "journal" : "booktitle", source],
    ["year", String(publication.year)],
    ["pages", publication.pages?.replace("–", "--")],
    ["publisher", publication.publisher],
    ["address", publication.publicationPlace],
    ["number", publication.issue],
    ["doi", publication.doi],
    [
      "url",
      publication.publisherUrl ??
        publication.externalFullTextUrl ??
        publication.elibraryUrl,
    ],
    ["note", note],
  ];
  const body = fields
    .filter((field): field is [string, string] => Boolean(field[1]))
    .map(([key, value]) => `  ${key} = {${bibtexValue(value)}},`)
    .join("\n");
  return `@${entryType}{${publication.slug.replaceAll("-", "_")},\n${body}\n}`;
}

export function formatCitations(
  publication: CitationPublication,
  assets: CitationAssets,
): CitationSet {
  return {
    gost: renderCsl(publication, assets.styles.gost, assets.locales.ru, "gost"),
    ieee: renderCsl(publication, assets.styles.ieee, assets.locales.en, "ieee"),
    apa: renderCsl(publication, assets.styles.apa, assets.locales.en, "apa"),
    bibtex: renderBibtex(publication),
  };
}
