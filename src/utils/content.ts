import { getCollection, type CollectionEntry } from "astro:content";
import { enabledLocales, route, type Locale } from "../i18n";
import { validateContent } from "./validate-content";
export type Entry =
  | CollectionEntry<"projects">
  | CollectionEntry<"publications">
  | CollectionEntry<"notes">;
export async function entries(validate = false) {
  const all = [
    ...(await getCollection("projects")),
    ...(await getCollection("publications")),
    ...(await getCollection("notes")),
  ];
  if (validate) validateContent(all);
  return all.filter(
    (e) => !e.data.draft && enabledLocales.includes(e.data.locale),
  );
}
export function entryPath(e: Entry, locale = e.data.locale) {
  return route(
    locale,
    `${e.collection === "publications" ? "research" : e.collection}/${e.data.slug}`,
  );
}
export async function featured<C extends "projects" | "publications">(
  collection: C,
  locale: Locale,
) {
  return (await getCollection(collection))
    .filter(
      (e) =>
        !e.data.draft &&
        (collection === "publications" || e.data.locale === locale) &&
        e.data.featured,
    )
    .sort(
      (a, b) =>
        (a.data.featuredOrder ?? Infinity) - (b.data.featuredOrder ?? Infinity),
    )
    .slice(0, 3);
}
export function chronological(a: Entry, b: Entry) {
  const key = (e: Entry) =>
    "year" in e.data
      ? String(e.data.year)
      : "date" in e.data
        ? e.data.date
        : e.data.present
          ? "9999"
          : (e.data.endDate ?? e.data.startDate ?? "");
  return key(b).localeCompare(key(a)) || a.data.slug.localeCompare(b.data.slug);
}

export function projectChronological(
  a: CollectionEntry<"projects">,
  b: CollectionEntry<"projects">,
) {
  const key = (entry: CollectionEntry<"projects">) =>
    entry.data.present
      ? "9999"
      : (entry.data.endDate ?? entry.data.startDate ?? "");
  return (
    key(b).localeCompare(key(a)) ||
    (a.data.archiveOrder ?? Infinity) - (b.data.archiveOrder ?? Infinity) ||
    a.data.slug.localeCompare(b.data.slug)
  );
}
