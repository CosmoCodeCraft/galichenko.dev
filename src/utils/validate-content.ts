import type { Entry } from "./content";

export function validateContent(entries: Entry[]) {
  const identifiers = new Set<string>();
  const translationKeys = new Map<string, string>();
  const pairs = new Map<string, Entry>();
  const published = entries.filter((entry) => !entry.data.draft);
  const projects = new Set(
    published
      .filter((entry) => entry.collection === "projects")
      .map((entry) => entry.data.id),
  );
  const publications = new Set(
    published
      .filter((entry) => entry.collection === "publications")
      .map((entry) => entry.data.id),
  );

  for (const entry of entries) {
    const { collection, data } = entry;
    if (collection === "publications" && data.locale !== "en") {
      throw new Error(
        `Store publication ${data.id} once, in the canonical collection locale (en).`,
      );
    }
    for (const field of ["id", "slug", "translationKey"] as const) {
      const key = `${collection}/${data.locale}/${field}:${data[field]}`;
      if (identifiers.has(key))
        throw new Error(`Duplicate content identifier: ${key}`);
      identifiers.add(key);
    }
    if (data.draft) continue;
    for (const field of ["id", "slug"] as const) {
      const identity = `${collection}/${field}:${data[field]}`;
      const existing = translationKeys.get(identity);
      if (existing && existing !== data.translationKey) {
        throw new Error(`Mismatched translation key for ${identity}`);
      }
      translationKeys.set(identity, data.translationKey);
    }

    if (entry.collection === "projects") {
      for (const id of entry.data.relatedProjects ?? []) {
        if (!projects.has(id))
          throw new Error(`Project ${data.id} links to unknown project ${id}`);
      }
      for (const id of entry.data.relatedPublications ?? []) {
        if (!publications.has(id))
          throw new Error(
            `Project ${data.id} links to unknown publication ${id}`,
          );
      }
    } else if (entry.collection === "publications") {
      const id = entry.data.relatedProject;
      if (id && !projects.has(id))
        throw new Error(
          `Publication ${data.id} links to unknown project ${id}`,
        );
    }

    const pairKey = `${collection}/${data.translationKey}`;
    const counterpart = pairs.get(pairKey);
    if (!counterpart) {
      pairs.set(pairKey, entry);
      continue;
    }
    const otherFacts = sharedFacts(counterpart);
    for (const [field, value] of Object.entries(sharedFacts(entry))) {
      if (JSON.stringify(value) !== JSON.stringify(otherFacts[field])) {
        throw new Error(`Mismatched shared metadata for ${pairKey}: ${field}`);
      }
    }
  }
}

function sharedFacts(entry: Entry): Record<string, unknown> {
  const { id, slug, featured } = entry.data;
  const identity = { id, slug, featured };
  if (entry.collection === "projects") {
    const p = entry.data;
    return {
      ...identity,
      startDate: p.startDate,
      endDate: p.endDate,
      updatedAt: p.updatedAt,
      present: p.present,
      status: p.status,
      outcomeLabel: p.outcomeLabel,
      featuredOrder: p.featuredOrder,
      archiveOrder: p.archiveOrder,
      technologies: p.technologies,
      detailStack: p.detailStack,
      relatedProjects: p.relatedProjects ?? [],
      relatedPublications: p.relatedPublications ?? [],
      links: p.links?.map((link) => link.url) ?? [],
      evidence: p.evidence?.map(({ state, url }) => ({ state, url })) ?? [],
      toc: p.toc?.map((item) => item.id) ?? [],
    };
  }
  if (entry.collection === "notes") {
    const { date, endDate, updatedAt } = entry.data;
    return { ...identity, date, endDate, updatedAt };
  }
  return identity;
}
