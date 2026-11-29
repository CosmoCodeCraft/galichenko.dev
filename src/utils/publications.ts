import type { CollectionEntry } from "astro:content";
import type { Locale } from "../i18n";

export type Publication = CollectionEntry<"publications">;
export type PublicationAuthor = Publication["data"]["authorsOriginal"][number];

export function authorName(author: PublicationAuthor) {
  const family = author.family.trim().replace(/\s+/g, " ");
  const given = author.given?.trim().replace(/\s+/g, " ");
  return given ? `${family} ${given}` : family;
}

export function displayAuthorName(author: PublicationAuthor) {
  const initials = Array.from(
    (author.given ?? "").matchAll(/(\p{L}\p{M}*)[\p{L}\p{M}]*/gu),
    ([, initial]) => `${initial}.`,
  );
  return authorName({ ...author, given: initials.join(" ") });
}

export function isSergey(author: PublicationAuthor) {
  return ["галиченко", "galichenko"].includes(author.family.toLowerCase());
}

export function publicationTranslation(p: Publication["data"], locale: Locale) {
  if (p.languageOriginal === locale) return undefined;
  if (locale === "ru") return p.russian;
  return {
    title: p.titleEnglish,
    abstract: p.abstractEnglish,
    keywords: p.keywordsEnglish,
  };
}

// Within a year, preserve editorial placement independently of conference dates.
const archiveOrder = new Map(
  [
    "uralcon-aeroponic-nozzle-monitoring",
    "aeroponic-irrigation-system-architecture",
    "generative-ai-physical-education",
    "economic-environmental-vertical-farms",
    "automated-mushroom-growing",
    "vertical-aeroponic-farms",
    "unmanned-airships",
    "vertical-farms",
    "excursions-patriotic-education",
    "patriotism-physical-culture",
    "growing-plants-on-mars",
    "mars-greenery-apparatus",
    "triboluminescence",
  ].map((slug, index) => [slug, index]),
);

export function comparePublicationArchiveOrder(a: Publication, b: Publication) {
  return (
    b.data.year - a.data.year ||
    (archiveOrder.get(a.data.slug) ?? Infinity) -
      (archiveOrder.get(b.data.slug) ?? Infinity) ||
    a.data.slug.localeCompare(b.data.slug)
  );
}

export function groupPublicationsByYear(publications: Publication[]) {
  return publications.reduce<
    Array<{ year: number; publications: Publication[] }>
  >((groups, publication) => {
    const group = groups.at(-1);
    if (group?.year === publication.data.year) {
      group.publications.push(publication);
    } else {
      groups.push({ year: publication.data.year, publications: [publication] });
    }
    return groups;
  }, []);
}
