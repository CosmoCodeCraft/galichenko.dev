import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { formatCitations } from "../src/utils/citations.ts";
import { romanizeRussian } from "../src/utils/romanize-russian.ts";

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");
const assets = {
  styles: {
    gost: await read("src/citation/styles/gost-r-7-0-5-2008.csl"),
    ieee: await read("src/citation/styles/ieee.csl"),
    apa: await read("src/citation/styles/apa-7.csl"),
  },
  locales: {
    ru: await read("src/citation/locales/locales-ru-RU.xml"),
    en: await read("src/citation/locales/locales-en-US.xml"),
  },
};

async function publication(slug) {
  const source = await read(`src/content/publications/en/${slug}.md`);
  const frontmatter = source
    .match(/^---\n([\s\S]*?)\n---/)[1]
    .replace(/,\s*([}\]])/g, "$1");
  return JSON.parse(frontmatter);
}

function assertComplete(citations, entryType) {
  for (const value of Object.values(citations)) {
    assert.ok(value.length > 20);
    assert.doesNotMatch(value, /undefined|null/);
  }
  assert.match(citations.bibtex, new RegExp(`^@${entryType}\\{`));
}

test("formats a multi-author conference paper", async () => {
  const citations = formatCitations(
    await publication("generative-ai-physical-education"),
    assets,
  );
  assertComplete(citations, "inproceedings");
  assert.equal(
    citations.gost,
    "1. Александрова Г. А. и др. Применение генеративного искусственного интеллекта для обучения физической культуре // Перспективные направления в области физической культуры, спорта и туризма. Нижневартовск: Нижневартовский государственный университет, 2025. С. 17–21.",
  );
  assert.match(citations.ieee, /G\. A\. Alexandrova, S\. A\. Galichenko/);
  assert.match(citations.apa, /Alexandrova, G\. A\., Galichenko, S\. A\./);
});

test("formats a single-author conference paper", async () => {
  const citations = formatCitations(
    await publication("patriotism-physical-culture"),
    assets,
  );
  assertComplete(citations, "inproceedings");
  assert.equal(
    citations.gost,
    "1. Галиченко С. А. Формирование чувства патриотизма среди молодёжи при помощи физической культуры и спорта // Методики и практики патриотического воспитания молодежи. Москва: Московский Политех, 2023. С. 176–178.",
  );
});

test("formats a conference abstract", async () => {
  const citations = formatCitations(
    await publication("growing-plants-on-mars"),
    assets,
  );
  assertComplete(citations, "inproceedings");
  assert.equal(
    citations.gost,
    "1. Галиченко С. А., Багрянцев О. М. Аппарат для исследования возможности выращивания сельскохозяйственных растений на Марсе // Гагаринские чтения — 2023. Москва: Издательство «Перо», 2023. С. 484–485.",
  );
});

test("formats a journal article", async () => {
  const citations = formatCitations(
    await publication("triboluminescence"),
    assets,
  );
  assertComplete(citations, "article");
  assert.equal(
    citations.gost,
    "1. Галиченко С. А., Кичиханова Э. И. Явление триболюминесценции. Что заставляет кристаллы светиться // Юный ученый. 2021. № 11 (52). С. 43–46.",
  );
  assert.match(citations.ieee, /S\. A\. Galichenko and Ė\. I\. Kichikhanova/);
  assert.match(citations.apa, /Galichenko, S\. A\., & Kichikhanova, Ė\. I\./);
  assert.doesNotMatch(citations.ieee + citations.apa, /\p{Script=Cyrillic}/u);
  assert.match(
    citations.bibtex,
    /author = \{Галиченко, С\. А\. and Кичиханова, Э\. И\.\}/,
  );
});

test("formats the published UralCon paper with its proceedings metadata", async () => {
  const citations = formatCitations(
    await publication("uralcon-aeroponic-nozzle-monitoring"),
    assets,
  );
  assertComplete(citations, "inproceedings");
  assert.match(citations.gost, /Galichenko S\. A\., Pikalov E\. V\./);
  assert.match(citations.gost, /DOI: 10\.1109\/UralCon71028\.2026\.11734852/);
  assert.match(citations.ieee, /10\.1109\/UralCon71028\.2026\.11734852/i);
  assert.match(
    citations.apa,
    /https:\/\/doi\.org\/10\.1109\/UralCon71028\.2026\.11734852/i,
  );
  assert.match(citations.bibtex, /pages = \{637--642\}/);
  assert.match(citations.bibtex, /publisher = \{IEEE\}/);
  assert.match(
    citations.bibtex,
    /doi = \{10\.1109\/UralCon71028\.2026\.11734852\}/,
  );
  assert.doesNotMatch(citations.bibtex, /Accepted for publication/);
});

test("formats INFO-2026 as accepted without invented proceedings data", async () => {
  const paper = await publication("aeroponic-irrigation-system-architecture");
  const citations = formatCitations(paper, assets);
  assertComplete(citations, "unpublished");
  assert.match(citations.gost, /Пикалов Е\. В\., Галиченко С\. А\./);
  assert.match(citations.gost, /ИНФО-2026\. Принято к публикации/);
  assert.match(citations.ieee, /INFO-2026, 2026, Accepted for publication/);
  assert.match(citations.ieee, /E\. V\. Pikalov and S\. A\. Galichenko/);
  assert.doesNotMatch(citations.ieee, /presented at|in INFO/i);
  assert.match(citations.apa, /Accepted for publication/);
  assert.match(citations.apa, /Pikalov, E\. V\., & Galichenko, S\. A\./);
  assert.match(citations.apa, /INFO-2026, October 1–10, 2026/);
  assert.match(
    citations.bibtex,
    /note = \{ИНФО-2026\. Accepted for publication\}/,
  );
  assert.match(
    citations.bibtex,
    /author = \{Пикалов, Е\. В\. and Галиченко, С\. А\.\}/,
  );
  assert.doesNotMatch(
    citations.bibtex,
    /^\s*(booktitle|pages|publisher|doi) =/im,
  );
});

test("keeps translated display titles distinct from original bibliographic titles", async () => {
  for (const slug of [
    "mars-greenery-apparatus",
    "growing-plants-on-mars",
    "triboluminescence",
  ]) {
    const paper = await publication(slug);
    const citations = formatCitations(paper, assets);
    const romanizedTitle = romanizeRussian(paper.titleOriginal);
    assert.ok(citations.gost.includes(paper.titleOriginal));
    assert.ok(!citations.gost.includes(paper.titleEnglish));
    assert.ok(
      citations.ieee.includes(`${romanizedTitle} (${paper.titleEnglish})`),
    );
    assert.ok(
      citations.apa.includes(`${romanizedTitle} [${paper.titleEnglish}]`),
    );
    assert.ok(citations.bibtex.includes(`title = {${paper.titleOriginal}}`));
  }
});

test("romanizes names, hard signs and uppercase abbreviations", () => {
  assert.equal(
    romanizeRussian("Явление, Щука, ИНФО, съёмка"),
    "I͡avlenie, Shchuka, INFO, sʺëmka",
  );
});

test("an English journal citation stays in English when a Russian display translation exists", async () => {
  const paper = await publication("triboluminescence");
  const { issue, pages, year } = paper;
  const citations = formatCitations(
    {
      id: "english-article-fixture",
      slug: "english-article-fixture",
      publicationType: "journal-article",
      status: "published",
      languageOriginal: "en",
      titleOriginal: "Crystal luminescence",
      authorsOriginal: [{ family: "Galichenko", given: "S. A." }],
      sourceTitle: "Example Journal",
      russian: { title: "Свечение кристаллов" },
      issue,
      pages,
      year,
    },
    assets,
  );
  assertComplete(citations, "article");
  for (const citation of Object.values(citations)) {
    assert.match(citation, /Crystal luminescence/);
    assert.doesNotMatch(citation, /Свечение кристаллов/);
  }
  assert.match(citations.apa, /Example Journal.*43–46/);
});
