import { isPreviewPath } from "../src/config/indexing.mjs";
import test from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { join } from "node:path";
import { load } from "cheerio";
import { en } from "../src/i18n/en.ts";
import { ru } from "../src/i18n/ru.ts";
import { serializeJsonLd } from "../src/utils/json-ld.ts";
import { validateContent } from "../src/utils/validate-content.ts";

const siteUrl = "https://sergeygalichenko.dev";
const personId = `${siteUrl}/#person`;

async function page(route) {
  const path =
    route === "/"
      ? join(process.cwd(), "dist/index.html")
      : join(process.cwd(), "dist", route.replace(/^\//, ""), "index.html");
  return load(await readFile(path, "utf8"));
}

function jsonLd($) {
  return $('script[type="application/ld+json"]')
    .map((_, element) => JSON.parse($(element).text()))
    .get();
}

test("vision pages use the supplied locale-specific diagrams and complete plots", async () => {
  for (const [prefix, locale] of [
    ["", "en"],
    ["/ru", "ru"],
  ]) {
    const $ = await page(prefix + "/projects/vision/");
    const main = $(".project-case-study");
    assert.equal(main.find("h2").length, 8);
    assert.equal(main.find("h3[id]").length, 4);
    for (const name of [
      "mcu-synchronization",
      "raspberry-pi-synchronization",
      "image-processing",
      "system-workflow",
      "system-architecture",
      "frame-values-all-cycles",
      "modes-auc-all",
      "cycle-index-all",
    ]) {
      const image = main.find("img").filter((_, element) =>
        $(element)
          .attr("src")
          ?.includes(name + "." + locale),
      );
      assert.equal(image.length, 1, name + " " + locale);
      const link = image.closest("a").attr("href");
      assert.ok(link, name);
      assert.ok((await readFile(join("dist", link))).length);
    }
    assert.equal(
      main.find('a[href="' + prefix + '/projects/city-farm"]').length,
      1,
    );
    assert.equal(main.find('img[src*="processing-pipeline"]').length, 0);
    assert.equal(main.find("#operator-interface").length, 1);
    assert.equal(
      main.find('img[src*="operator-metrics"], img[src*="operator-frames"]')
        .length,
      2,
    );
    for (const name of ["operator-metrics", "operator-frames"]) {
      const image = main.find(`img[src*="${name}"]`);
      const expected =
        locale === "ru"
          ? /штатной работе всех пяти форсунок/
          : /normal operation with all five nozzles/;
      assert.match(image.attr("alt"), expected);
      assert.match(image.closest("figure").find("figcaption").text(), expected);
    }
    assert.match(
      main.text(),
      locale === "ru" ? /43 были полными/ : /43 complete cycles/,
    );
    assert.match(main.text(), locale === "ru" ? /13,34 мс/ : /13\.34 ms/);
  }
});

test("workflow diagrams select one state at the 60% and 85% boundaries in both languages", async () => {
  const graphs = [];
  for (const locale of ["en", "ru"]) {
    const source = await readFile(
      "src/assets/projects/vision/media/system-workflow." + locale + ".svg",
      "utf8",
    );
    const svg = load(source, { xml: true });
    const edges = svg("#diagnostic-states path[data-from]")
      .map((_, edge) => ({
        id: svg(edge).attr("id"),
        from: svg(edge).attr("data-from"),
        to: svg(edge).attr("data-to"),
        geometry: svg(edge).attr("d"),
      }))
      .get();
    graphs.push(edges);
    for (const [value, expected] of [
      [0, "critical-state"],
      [59.999, "critical-state"],
      [60, "warning-state"],
      [84.999, "warning-state"],
      [85, "normal-state"],
      [100, "normal-state"],
    ]) {
      let node = "diagnostic-at-least-60";
      while (node.startsWith("diagnostic-at-least-")) {
        const text = svg("#" + node).text();
        const threshold = Number(text.match(/η\s*≥\s*(\d+)%/)[1]);
        node = edges.find(
          (edge) =>
            edge.id === threshold + (value >= threshold ? "-yes" : "-no"),
        ).to;
      }
      assert.equal(node, expected, locale + " η=" + value);
      assert.equal(
        edges.find((edge) => edge.from === node).to,
        "diagnostic-merge",
      );
    }
    assert.equal(svg("script, foreignObject, metadata").length, 0);
    assert.equal(svg("#diagnostic-states circle").length, 0);
    for (const edge of svg("#diagnostic-states path[data-from]").toArray()) {
      assert.equal(svg(edge).attr("class"), "st6");
      assert.equal(svg(edge).attr("marker-end"), undefined);
    }
    assert.match(
      svg("style").text(),
      /\.st6\s*\{[^}]*marker-end:url\(#mrkr4-30\)/,
    );
    assert.doesNotMatch(source, /GOST|GTRS|file:|\/Users\//);
  }
  assert.deepEqual(graphs[0], graphs[1]);
});

test("localized architecture diagrams preserve geometry and editable labels", async () => {
  const geometry = [];
  for (const locale of ["en", "ru"]) {
    const source = await readFile(
      `src/assets/projects/vision/media/system-architecture.${locale}.svg`,
      "utf8",
    );
    const svg = load(source, { xml: true });
    assert.equal(svg("script, foreignObject, metadata, image").length, 0);
    assert.equal(svg("text").length, 32);
    assert.doesNotMatch(source, /file:|\/Users\/|data:image|onload=/);
    if (locale === "en") {
      assert.doesNotMatch(svg("text").text(), /[А-Яа-яЁё]/);
      assert.match(svg("text").text(), /Microcontroller/);
    } else {
      assert.match(svg("text").text(), /Микроконтроллер/);
    }
    geometry.push(
      svg("path, rect, ellipse, polygon, polyline, line")
        .map((_, element) => ({
          tag: element.tagName,
          attributes: element.attribs,
        }))
        .get(),
    );
  }
  assert.deepEqual(geometry[0], geometry[1]);
});

test("Home uses the requested project and research selections", async () => {
  const $ = await page("/");
  assert.equal(
    $(".hero .role").text().trim(),
    "DevOps & Systems Integration Engineer",
  );
  assert.deepEqual(
    $("#projects .project-card h3")
      .map((_, element) => $(element).text().trim())
      .get(),
    [
      "SIRD: Integrating a Distributed Document Recognition System",
      "City Farm",
      "Machine Vision System for Irrigation Monitoring in Aeroponic Farms",
    ],
  );
  const cityFarmCard = $("#projects .project-card")
    .filter((_, element) => $(element).find("h3").text().trim() === "City Farm")
    .first();
  assert.match(
    cityFarmCard.find(".metadata").text(),
    /Engineer, later Project Lead/,
  );
  assert.equal(
    cityFarmCard.find(".project-card-context").text().trim(),
    "Student engineering project · Moscow Polytechnic University",
  );
  assert.equal($("#projects .project-card-context").length, 1);
  assert.equal($(".contact h2").text(), "Let’s work together!");
  assert.equal($(".contact h2 + p").text().trim(), en.contactIntro);
  assert.deepEqual(
    $("#research .publication-row h3")
      .map((_, element) => $(element).text().trim())
      .get(),
    [
      "A Computer Vision Approach to Automated Monitoring of Aeroponic Nozzle Operation",
      "Аппаратно-программная архитектура системы контроля орошения аэропонной установки с применением технического зрения",
    ],
  );
  assert.doesNotMatch(
    $("#research .publication-row").text(),
    /Published|Accepted for publication/,
  );
});

test("Home keeps its project anchor and external chrome links semantic", async () => {
  const $ = await page("/");
  const projectsTarget = $("#projects");
  assert.equal(projectsTarget.length, 1);
  assert.equal(projectsTarget.hasClass("home-projects"), true);
  assert.equal(projectsTarget.is("section"), true);
  assert.equal($('.scroll-hint[href="#projects"]').length, 1);

  const githubLinks = $('a[href="https://github.com/CosmoCodeCraft"]');
  assert.equal(githubLinks.length, 3);
  githubLinks.each((_, element) => {
    assert.equal($(element).attr("target"), "_blank");
    assert.equal($(element).attr("rel"), "noopener noreferrer");
  });
});

test("In-page navigation preserves deep links without polluting enhanced URLs", async () => {
  const source = await readFile(
    join(process.cwd(), "src/utils/interactions.ts"),
    "utf8",
  );
  assert.doesNotMatch(source, /PerformanceNavigationTiming|pageshow/);
  assert.match(source, /footer-back-desktop\[href=/);
  assert.match(source, /location\.hash === "#top"/);
  assert.match(source, /history\.replaceState/);
  assert.match(source, /getBoundingClientRect\(\)\.top - headerHeight \+ 14/);
  assert.doesNotMatch(source, /scrollRestoration/);
});

test("Hero exposes only its two production controls and route metadata", async () => {
  const $ = await page("/");
  assert.equal($(".hero-visual").attr("aria-hidden"), undefined);
  assert.equal($("[data-hero-system]").attr("role"), "group");
  assert.deepEqual(
    $("[data-hero-action]")
      .map((_, element) => ({
        action: $(element).attr("data-hero-action"),
        label: $(element).attr("data-hero-control-label"),
      }))
      .get(),
    [
      { action: "source", label: "Send request through system" },
      { action: "observe", label: "Inspect latest system trace" },
    ],
  );
  assert.equal($("[data-hero-route][data-hero-connects]").length, 16);
  assert.equal($("[data-hero-pulse-template]").length, 7);
  assert.equal($("[data-hero-pulse-instance]").length, 0);
});

test("Projects archive retains City Farm's role and project context", async () => {
  const $ = await page("/projects/");
  const cityFarmEntry = $(".project-archive-entry")
    .filter((_, element) => $(element).find("h2").text().trim() === "City Farm")
    .first();
  assert.match(
    cityFarmEntry.find(".metadata").text(),
    /Engineer, later Project Lead/,
  );
  assert.equal(
    cityFarmEntry.find(".project-card-context").text().trim(),
    "Student engineering project · Moscow Polytechnic University",
  );
  assert.equal($(".project-archive-entry .project-card-context").length, 1);
});

test("City Farm links to its controller and experimental research", async () => {
  const project = await page("/projects/city-farm/");
  const repository =
    "https://github.com/CosmoCodeCraft/esp32-aeroponics-controller";
  const publication = "/research/vertical-aeroponic-farms";
  assert.equal(
    project(`.project-case-study a[href="${repository}"]`).text(),
    "GitHub",
  );
  assert.equal(
    project(`.project-resource-links a[href="${repository}"]`).text().trim(),
    "ESP32 Aeroponics Controller — GitHub",
  );
  assert.equal(
    project(`.project-resource-links a[href="${publication}"]`).length,
    1,
  );
  const paper = await page(publication);
  assert.equal(
    paper('.publication-links a[href="/projects/city-farm"]').text().trim(),
    "Related project",
  );
});

test("both City Farm case studies share the full-resolution planning board", async () => {
  const english = await page("/projects/city-farm/");
  const russian = await page("/ru/projects/city-farm/");
  const board = ($) =>
    $(".project-case-study img").filter((_, image) =>
      $(image).attr("src")?.includes("/city-farm-planning-board."),
    );
  const englishBoard = board(english);
  const russianBoard = board(russian);
  assert.equal(englishBoard.length, 1);
  assert.equal(russianBoard.length, 1);
  const imagePath = englishBoard.attr("src");
  assert.equal(russianBoard.attr("src"), imagePath);
  assert.equal(englishBoard.attr("width"), "2894");
  assert.equal(englishBoard.attr("height"), "1334");
  assert.match(imagePath, /\.webp$/);
  assert.ok((await readFile(join("dist", imagePath))).length > 0);
  assert.match(englishBoard.attr("alt"), /Project planning board/);
  assert.match(russianBoard.attr("alt"), /Рабочая доска проекта/);
  assert.match(
    englishBoard.closest("figure").find("figcaption").text(),
    /An early City Farm planning board/,
  );
  assert.match(
    russianBoard.closest("figure").find("figcaption").text(),
    /на этапе формирования процессов/,
  );

  for (const [$, prefix] of [
    [english, ""],
    [russian, "/ru"],
  ]) {
    assert.equal(
      $(`.project-related a[href="${prefix}/projects/vision"]`).length,
      1,
    );
  }
});

test("the portfolio case study stays in the archive and the web CV lists the approved projects", async () => {
  const archive = await page("/projects/");
  assert.equal(
    archive('.project-archive-entry[href="/projects/galichenko-dev"]').length,
    1,
  );
  const project = await page("/projects/galichenko-dev/");
  const projectText = project("main").text();
  assert.match(projectText, /Completed/);
  assert.match(
    projectText,
    /Version 1\.1 introduced a complete Russian-language version/,
  );
  const russianProject = await page("/ru/projects/galichenko-dev/");
  assert.match(
    russianProject("main").text(),
    /В версии 1\.1 была добавлена полноценная поддержка русского языка/,
  );
  assert.deepEqual(
    [project, russianProject].map(($) =>
      $(".project-quick-facts dd").first().text().trim(),
    ),
    ["Product Owner · Software Architect", "Product Owner · Архитектор ПО"],
  );
  const expectedSections = [
    "context-and-requirements",
    "content-architecture",
    "static-system-architecture",
    "research-and-publication-tooling",
    "development-coordination-and-quality-control",
    "validation-and-delivery",
    "a-small-resilient-system-model",
    "outcome",
  ];
  for (const $ of [project, russianProject]) {
    assert.deepEqual(
      $(".project-case-study h2")
        .map((_, h) => $(h).attr("id"))
        .get(),
      expectedSections,
    );
    assert.deepEqual(
      $(".project-toc a")
        .map((_, link) => $(link).attr("href"))
        .get(),
      expectedSections.map((id) => "#" + id),
    );
    assert.equal($('.project-related a[href$="/projects/sird"]').length, 0);
  }
  assert.match(projectText, /Sep 2026\s*[—–-]\s*Oct 2026/);
  assert.doesNotMatch(projectText, /Project and research detail interface/);
  assert.equal(
    project(
      'img[alt="Projects and Research archive interfaces with the citation tool for structured publication content"]',
    ).length,
    1,
  );

  const cv = await page("/cv/");
  assert.equal(cv('meta[name="robots"]').length, 0);
  const projects = cv(".cv-project");
  assert.deepEqual(
    projects
      .find("h3")
      .map((_, element) => cv(element).text().trim())
      .get(),
    [
      "SIRD — Distributed Document Recognition System",
      "City Farm",
      "Computer Vision for Aeroponic Irrigation Monitoring",
    ],
  );
  assert.deepEqual(
    projects
      .find(".cv-entry-links a")
      .map((_, element) => cv(element).attr("href"))
      .get(),
    [
      "/projects/sird",
      "/projects/city-farm",
      "/projects/vision",
      "https://doi.org/10.1109/UralCon71028.2026.11734852",
    ],
  );
  assert.match(
    projects.first().find(".cv-period").text(),
    /September–October 2026/,
  );
});

test("About presents the trajectory, teamwork and research in the same order in both languages", async () => {
  for (const prefix of ["", "/ru"]) {
    const $ = await page(prefix + "/about/");
    assert.deepEqual(
      $(".about-page > .about-section > h2")
        .map((_, element) => $(element).attr("id"))
        .get(),
      [
        "trajectory",
        "focus",
        "principles",
        "team",
        "research",
        "education",
        "recognition",
        "mentions",
      ].map((id) => "about-" + id + "-heading"),
    );
    assert.deepEqual(
      $('section[aria-labelledby="about-trajectory-heading"] p > a')
        .map((_, element) => $(element).attr("href"))
        .get(),
      ["city-farm", "vision", "sird"].map(
        (slug) => prefix + "/projects/" + slug,
      ),
    );
    assert.equal(
      $(
        'section[aria-labelledby="about-research-heading"] a[href="' +
          prefix +
          '/research/uralcon-aeroponic-nozzle-monitoring"]',
      ).length,
      1,
    );
    assert.equal($(".about-portrait img").length, 1);
    assert.deepEqual(
      $(".about-recognition-grid .about-date")
        .map((_, item) => $(item).text())
        .get(),
      ["2026", "2025", "2025", "2024"],
    );
    assert.equal($(".about-mentions h3[lang=ru]").length, 3);
    assert.equal($(".about-mentions a[hreflang=ru]").length, 3);
    if (!prefix)
      assert.equal(
        $(".about-mentions a").filter((_, link) =>
          $(link).text().includes("(in Russian)"),
        ).length,
        3,
      );
  }
});

test("both CVs offer both language PDFs and the old URL serves the current English file", async () => {
  const englishPath = "/files/sergey-galichenko-resume-en.pdf";
  const russianPath = "/files/sergey-galichenko-resume-ru.pdf";
  const [english, russian] = await Promise.all(
    [englishPath, russianPath].map(async (path) => {
      const bytes = await readFile("dist" + path);
      assert.equal(bytes.subarray(0, 5).toString(), "%PDF-");
      assert.deepEqual(bytes, await readFile("public" + path));
      return bytes;
    }),
  );
  assert.notDeepEqual(english, russian);
  assert.deepEqual(
    await readFile("dist/files/sergey-galichenko-resume.pdf"),
    english,
  );
  for (const [path, expected] of [
    [
      "/cv/",
      [
        [englishPath, "en", "Download Resume (EN)"],
        [russianPath, "ru", "Download Resume (RU)"],
      ],
    ],
    [
      "/ru/cv/",
      [
        [russianPath, "ru", "Скачать резюме (RU)"],
        [englishPath, "en", "Скачать резюме (EN)"],
      ],
    ],
  ]) {
    const $ = await page(path);
    const links = $(".cv-download a[download]");
    assert.deepEqual(
      links
        .map((_, element) => [
          [
            $(element).attr("href"),
            $(element).attr("hreflang"),
            $(element).text().trim(),
          ],
        ])
        .get(),
      expected,
    );
    assert.equal(links.first().hasClass("cv-download-secondary"), false);
    assert.equal(links.last().hasClass("cv-download-secondary"), true);
    assert.equal($(".cv-summary p").length, 2);
    assert.equal($(".cv-additional-skills dt").length, 3);
    assert.equal($(".cv-education").length, 3);
    assert.equal($(".cv-education a.cv-degree").length, 2);
  }
});

test("SIRD records the completed defence and keeps technical limitations", async () => {
  const $ = await page("/projects/sird/");
  const headings = $(".project-case-study h2")
    .map((_, element) => $(element).text().trim())
    .get();
  assert.ok(!headings.includes("Evidence"));
  assert.match(
    $(".project-detail-eyebrow").text(),
    /Completed · Sep 2026 — Oct 2026/,
  );
  assert.match(
    $(".project-case-study").text(),
    /successfully presented the completed project at the final defence/,
  );
  assert.doesNotMatch($(".project-case-study").text(), /grade of 9\/10/);
  const russian = await page("/ru/projects/sird/");
  assert.match(
    russian(".project-case-study").text(),
    /успешно представила завершённый проект на итоговой защите/,
  );
  assert.doesNotMatch(russian(".project-case-study").text(), /оценку 9 из 10/);
  assert.match(
    $(".project-case-study").text(),
    /did not establish the full 5,000-document workload target/,
  );
});

test("detail pages emit project and publication structured data", async () => {
  const project$ = await page("/projects/sird/");
  const projectData = jsonLd(project$);
  assert.ok(projectData.some((entity) => entity["@id"] === personId));
  const project = projectData.find(
    (entity) => entity["@type"] === "CreativeWork",
  );
  assert.equal(project["@id"], `${siteUrl}/projects/sird/#project`);
  assert.deepEqual(project.contributor, { "@id": personId });
  assert.equal(project.creativeWorkStatus, "Completed");

  const publication$ = await page(
    "/research/uralcon-aeroponic-nozzle-monitoring/",
  );
  const articleData = jsonLd(publication$);
  assert.ok(articleData.some((entity) => entity["@id"] === personId));
  const article = articleData.find(
    (entity) => entity["@type"] === "ScholarlyArticle",
  );
  assert.equal(
    article["@id"],
    `${siteUrl}/research/uralcon-aeroponic-nozzle-monitoring/#article`,
  );
  assert.equal(article.creativeWorkStatus, "Published");
  assert.equal(article.datePublished, "2026");
  assert.equal(article.publisher.name, "IEEE");
  const doi = "10.1109/UralCon71028.2026.11734852";
  assert.deepEqual(article.identifier, {
    "@type": "PropertyValue",
    propertyID: "DOI",
    value: doi,
  });
  assert.equal(publication$(`a[href="https://doi.org/${doi}"]`).text(), doi);
  assert.ok(
    article.author.some(
      (author) =>
        author["@id"] === personId && author.name.includes("Galichenko"),
    ),
  );
  assert.equal(article.about["@id"], `${siteUrl}/projects/vision/#project`);

  const accepted$ = await page(
    "/research/aeroponic-irrigation-system-architecture",
  );
  const accepted = jsonLd(accepted$).find(
    (entity) => entity["@type"] === "ScholarlyArticle",
  );
  assert.equal(accepted.creativeWorkStatus, "Accepted for publication");
  assert.equal(accepted.datePublished, undefined);
  assert.equal(accepted.isPartOf, undefined);
});

test("UralCon is published wherever its status is displayed and preserves both versions", async () => {
  const path = "/research/uralcon-aeroponic-nozzle-monitoring";
  const paper = await page(path);
  const research = await page("/research/");
  const project = await page("/projects/vision/");
  assert.equal(project('a[href*="Optical-analyzer-of-nozzle"]').length, 0);
  assert.equal(paper(".publication-detail-meta span").text(), "Published");
  assert.match(
    research(`a[href="${path}"] .research-publication-state`).text(),
    /Published/,
  );
  assert.equal(
    project(`.project-publications a[href="${path}"] + span`).text(),
    "Published",
  );
  assert.equal(
    paper(".publication-links a")
      .filter(
        (_, element) => paper(element).text().trim() === "View on IEEE Xplore",
      )
      .attr("href"),
    "https://ieeexplore.ieee.org/document/11734852/",
  );
  assert.equal(
    paper(
      '.publication-links a[aria-describedby="accepted-manuscript-note"]',
    ).attr("href"),
    "https://papers.sergeygalichenko.dev/uralcon-aeroponic-nozzle-monitoring-aam.pdf",
  );
});

test("Research archive retains its editorial order from 49ca442", async () => {
  const research = await page("/research/");
  assert.deepEqual(
    research(".research-archive-entry")
      .map((_, entry) => research(entry).attr("href").split("/").at(-1))
      .get(),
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
    ],
  );
});

test("the archive, detail pages and structured data use the corrected author order", async () => {
  const research = await page("/research/");
  const authors = {
    triboluminescence: ["Галиченко С. А.", "Кичиханова Э. И."],
    "aeroponic-irrigation-system-architecture": [
      "Пикалов Е. В.",
      "Галиченко С. А.",
    ],
  };
  for (const [slug, names] of Object.entries(authors)) {
    const path = `/research/${slug}`;
    const detail = await page(path);
    const article = jsonLd(detail).find(
      (entity) => entity["@type"] === "ScholarlyArticle",
    );
    assert.equal(
      research(`.research-archive-entry[href="${path}"] .authors`)
        .text()
        .trim(),
      names.join(", "),
    );
    assert.equal(
      detail(".publication-detail-authors").text().trim(),
      names.join(", "),
    );
    assert.deepEqual(
      article.author.map((author) => author.name),
      names,
    );
  }
});

test("translated titles appear below the original titles in the archive and details", async () => {
  const research = await page("/research/");
  for (const slug of [
    "mars-greenery-apparatus",
    "growing-plants-on-mars",
    "triboluminescence",
  ]) {
    const path = `/research/${slug}`;
    const paper = await page(path);
    const entry = research(`a[href="${path}"]`);
    const original = paper("h1[lang=ru]").text();
    const translated = paper("h1 + .publication-english-title[lang=en]")
      .text()
      .trim();
    assert.ok(original);
    assert.ok(translated);
    assert.equal(entry.find("h2[lang=ru]").text().trim(), original);
    assert.equal(
      entry.find("h2 + .research-english-title[lang=en]").text().trim(),
      translated,
    );
  }
});

test("collection descriptions and alternate URLs match canonical form", async () => {
  const descriptions = {
    "/projects/":
      "Engineering projects spanning systems integration, Linux infrastructure, embedded control, and applied research.",
    "/research/":
      "Publications and accepted work in engineering systems, aeroponics, computer vision, sustainable technologies, and interdisciplinary research.",
    "/notes/":
      "Short notes on engineering projects, research, education, and professional milestones.",
  };

  for (const [route, description] of Object.entries(descriptions)) {
    const $ = await page(route);
    assert.equal($('meta[name="description"]').attr("content"), description);
  }

  for (const route of [
    "/projects/",
    "/projects/sird/",
    "/research/uralcon-aeroponic-nozzle-monitoring/",
  ]) {
    const $ = await page(route);
    const canonical = $('link[rel="canonical"]').attr("href");
    const alternate = $('link[rel="alternate"][hreflang="en"]').attr("href");
    assert.equal(canonical, `${siteUrl}${route}`);
    assert.equal(alternate, canonical);
  }
});

test("production output self-hosts the required IBM Plex subsets", async () => {
  const $ = await page("/");
  assert.equal(
    $('link[rel="preload"][as="font"]').attr("href"),
    "/fonts/ibm-plex/IBMPlexSans-Regular-Latin1.woff2",
  );

  const stylesheetPaths = $('link[rel="stylesheet"]')
    .map((_, element) => $(element).attr("href"))
    .get()
    .filter((href) => href?.startsWith("/"));
  const css = (
    await Promise.all(
      stylesheetPaths.map((href) =>
        readFile(join(process.cwd(), "dist", href.slice(1)), "utf8"),
      ),
    )
  ).join("\n");
  const fontPaths = [
    ...new Set(
      [...css.matchAll(/url\(["']?(\/fonts\/ibm-plex\/[^)"']+\.woff2)/g)].map(
        (match) => match[1],
      ),
    ),
  ];

  assert.equal(fontPaths.length, 10);
  assert.match(css, /font-family:["']?IBM Plex Sans/);
  assert.match(css, /font-family:["']?IBM Plex Mono/);
  assert.doesNotMatch(css, /fonts\.googleapis|fonts\.gstatic|use\.typekit/);

  const fontAssets = await Promise.all(
    fontPaths.map((path) =>
      readFile(join(process.cwd(), "dist", path.slice(1))),
    ),
  );
  assert.equal(
    fontAssets.reduce((total, asset) => total + asset.byteLength, 0),
    194892,
  );
});

test("social previews use the localized cover or the shared site fallback", async () => {
  const previews = await Promise.all(
    [
      "/",
      "/ru/",
      "/research/unmanned-airships/",
      "/projects/city-farm/",
      "/ru/projects/city-farm/",
      "/ru/notes/uralcon-2026/",
    ].map(async (path) => {
      const $ = await page(path);
      return {
        image: $('meta[property="og:image"]').attr("content"),
        alt: $('meta[property="og:image:alt"]').attr("content"),
      };
    }),
  );
  const [home, russianHome, publication, cityFarm, russianCityFarm, note] =
    previews;
  assert.equal(home.image, russianHome.image);
  assert.equal(home.image, publication.image);
  assert.notEqual(home.alt, russianHome.alt);
  assert.notEqual(cityFarm.image, home.image);
  assert.equal(cityFarm.image, russianCityFarm.image);
  assert.notEqual(cityFarm.alt, russianCityFarm.alt);
  assert.match(note.image, /uralcon-2026/);
});

test("production output uses permanent Plex and Navy design defaults", async () => {
  const $ = await page("/");
  assert.equal($("[data-design-comparison]").length, 0);
  assert.equal($("[data-design-font-option]").length, 0);
  assert.equal($("[data-design-dark-option]").length, 0);
  const inlineScripts = $("script:not([src])")
    .map((_, element) => $(element).text())
    .get()
    .join("\n");
  assert.doesNotMatch(inlineScripts, /sg-design-font/);
  assert.doesNotMatch(inlineScripts, /sg-design-dark/);
  assert.doesNotMatch(inlineScripts, /sg-hero-visual/);
  const styles = await readFile(
    join(process.cwd(), "src/styles/global.css"),
    "utf8",
  );
  assert.match(styles, /"IBM Plex Sans"/);
  assert.match(styles, /--background: #111a27/);
  assert.doesNotMatch(styles, /data-design-font|data-design-dark/);
});

test("bilingual production routes have reciprocal alternates, working internal links and complete discovery", async () => {
  const files = await readdir("dist", { recursive: true });
  const paths = files
    .filter((file) => file.endsWith("index.html"))
    .map((file) => "/" + file.slice(0, -"index.html".length));
  const releasePaths = [
    "/",
    "/projects/",
    "/research/",
    "/notes/",
    "/about/",
    "/cv/",
    "/projects/sird/",
    "/projects/city-farm/",
    "/projects/vision/",
    "/projects/galichenko-dev/",
    "/notes/alfa-future-scholarship-2025/",
    "/notes/impulse-t1-2026/",
    "/notes/innopolis-winter-school-2025/",
    "/notes/moscow-polytech-graduation-2026/",
    "/notes/starting-msc-at-hse-2026/",
    "/notes/uralcon-2026/",
    "/research/aeroponic-irrigation-system-architecture/",
    "/research/automated-mushroom-growing/",
    "/research/economic-environmental-vertical-farms/",
    "/research/excursions-patriotic-education/",
    "/research/generative-ai-physical-education/",
    "/research/growing-plants-on-mars/",
    "/research/mars-greenery-apparatus/",
    "/research/patriotism-physical-culture/",
    "/research/triboluminescence/",
    "/research/unmanned-airships/",
    "/research/uralcon-aeroponic-nozzle-monitoring/",
    "/research/vertical-aeroponic-farms/",
    "/research/vertical-farms/",
  ];
  for (const path of releasePaths) {
    assert.ok(paths.includes(path), path);
    assert.ok(paths.includes("/ru" + path), path);
  }
  const xml = load(await readFile("dist/sitemap-0.xml", "utf8"), { xml: true });
  assert.deepEqual(
    xml("url > loc")
      .map((_, loc) => xml(loc).text())
      .get()
      .sort(),
    paths
      .filter((path) => !isPreviewPath(path))
      .map((path) => siteUrl + path)
      .sort(),
  );
  const rendered = new Map(
    await Promise.all(paths.map(async (path) => [path, await page(path)])),
  );
  for (const [path, $] of rendered) {
    const locale = path.startsWith("/ru/") ? "ru" : "en";
    const enPath = locale === "en" ? path : path.slice(3);
    const alternate = (language) =>
      $(`link[rel=alternate][hreflang="${language}"]`).attr("href");
    assert.equal($("html").attr("lang"), locale, path);
    if (isPreviewPath(path)) {
      assert.equal(
        $('meta[name="robots"]').attr("content"),
        "noindex,follow",
        path,
      );
    } else {
      assert.equal($('meta[name="robots"]').length, 0, path);
    }
    assert.equal($('link[rel="canonical"]').attr("href"), siteUrl + path);
    assert.equal($('meta[property="og:url"]').attr("content"), siteUrl + path);
    assert.equal(
      $('meta[property="og:title"]').attr("content"),
      $("title").text().trim(),
      path,
    );
    assert.equal(
      $('meta[property="og:description"]').attr("content"),
      $('meta[name="description"]').attr("content"),
      path,
    );
    assert.equal(
      $('meta[property="og:locale"]').attr("content"),
      locale === "ru" ? "ru_RU" : "en_US",
    );
    const image = new URL($('meta[property="og:image"]').attr("content"));
    assert.equal(image.origin, siteUrl, path);
    assert.ok(files.includes(image.pathname.slice(1)), path);
    assert.equal(
      $('meta[property="og:image:type"]').attr("content"),
      "image/jpeg",
      path,
    );
    assert.ok(
      Number($('meta[property="og:image:width"]').attr("content")) > 0,
      path,
    );
    assert.ok(
      Number($('meta[property="og:image:height"]').attr("content")) > 0,
      path,
    );
    assert.ok($('meta[property="og:image:alt"]').attr("content")?.trim(), path);
    const enExists = rendered.has(enPath);
    const ruExists = rendered.has("/ru" + enPath);
    const paired = enExists && ruExists;
    assert.equal(alternate("en"), enExists ? siteUrl + enPath : undefined);
    assert.equal(alternate("x-default"), paired ? siteUrl + enPath : undefined);
    assert.equal(
      alternate("ru"),
      ruExists ? siteUrl + "/ru" + enPath : undefined,
    );
    const other = locale === "ru" ? "en" : "ru";
    for (const link of $(".language-switch a").toArray()) {
      assert.equal($(link).attr("hreflang"), other);
      assert.equal($(link).attr("lang"), other);
      assert.equal($(link).attr("href"), new URL(alternate(other)).pathname);
    }
    assert.equal($(".language-switch a").length, paired ? 2 : 0);
    const headings = $(".project-case-study h2, .project-case-study h3");
    if (locale === "ru" && enExists && headings.length) {
      assert.deepEqual(
        headings.map((_, h) => $(h).attr("id")).get(),
        rendered
          .get(enPath)(".project-case-study h2, .project-case-study h3")
          .map((_, h) => rendered.get(enPath)(h).attr("id"))
          .get(),
      );
    }
    for (const link of $("a[href]").toArray()) {
      const url = new URL($(link).attr("href"), siteUrl + path);
      if (url.origin !== siteUrl) continue;
      const target = url.pathname.endsWith("/")
        ? url.pathname
        : url.pathname + "/";
      const targetPage = rendered.get(target);
      if (!targetPage) {
        assert.ok(
          files.includes(decodeURI(url.pathname).slice(1)),
          `${path} → ${url.pathname}`,
        );
        continue;
      }
      if (url.hash)
        assert.ok(
          targetPage(`[id="${decodeURIComponent(url.hash.slice(1))}"]`).length,
          `${path} → ${url.pathname}${url.hash}`,
        );
    }
  }
});

test("Research locale changes presentation without changing scholarly records or citations", async () => {
  const enArchive = await page("/research/");
  const ruArchive = await page("/ru/research/");
  const paths = ($) =>
    $(".research-archive-entry")
      .map((_, link) => $(link).attr("href").replace(/^\/ru/, ""))
      .get();
  assert.deepEqual(paths(ruArchive), paths(enArchive));
  const home = await page("/ru/");
  assert.deepEqual(
    home("#research .publication-row")
      .map((_, link) => home(link).attr("href"))
      .get(),
    [
      "/ru/research/uralcon-aeroponic-nozzle-monitoring",
      "/ru/research/aeroponic-irrigation-system-architecture",
    ],
  );
  assert.doesNotMatch(
    home("#research").text(),
    /Опубликовано|Принято к публикации/,
  );
  for (const path of paths(enArchive)) {
    const english = await page(path);
    const russian = await page("/ru" + path);
    const article = ($) =>
      jsonLd($).find((e) => e["@type"] === "ScholarlyArticle");
    assert.deepEqual(article(english), article(russian));
    assert.equal(
      russian("[data-citation-data]").text(),
      english("[data-citation-data]").text(),
    );
    assert.equal(russian("h1").text(), english("h1").text());
    const store = jsonLd(russian).find((e) => e["@type"] === "WebPage");
    assert.equal(store.mainEntity["@id"], article(russian)["@id"]);
    assert.equal(store.inLanguage, "ru");
    if (english("h1").attr("lang") === "ru") {
      assert.equal(russian(".publication-english-title").length, 0, path);
      assert.equal(russian(".publication-reading p[lang=en]").length, 0, path);
      assert.equal(
        russian(".original-abstract p").text(),
        english(".original-abstract p").text(),
        path,
      );
    } else {
      assert.match(
        russian(".publication-english-title[lang=ru]").text(),
        /^Применение компьютерного зрения/,
      );
      assert.equal(english(".publication-reading p[lang=ru]").length, 0);
      assert.equal(russian("#publication-abstract ~ p[lang=ru]").length, 1);
      assert.equal(
        russian(".original-abstract p[lang=en]").text(),
        english(".original-abstract p[lang=en]").text(),
      );
      const resources = russian(".publication-links a")
        .map((_, link) => russian(link).text().trim())
        .get();
      assert.deepEqual(resources.slice(0, 3), [
        "Скачать принятую авторскую рукопись (PDF)",
        "Открыть в IEEE Xplore",
        "Запросить полный текст в ResearchGate",
      ]);
      assert.equal(
        russian(".original-abstract h3").text(),
        "Оригинальная аннотация",
      );
      assert.equal(
        russian("#publication-keywords").parent().find("h3").length,
        0,
      );
      assert.equal(
        russian("[aria-describedby=accepted-manuscript-note]").length,
        1,
      );
    }
    if (path.includes("mars"))
      assert.equal(russian("#publication-abstract").length, 0);
  }
});

test("interface dictionaries have matching nonempty keys and localized controls", async () => {
  assert.deepEqual(Object.keys(ru).sort(), Object.keys(en).sort());
  assert.ok(Object.values(ru).every((text) => text.trim()));
  const home = await page("/ru/");
  assert.equal(home("[data-hero-system]").attr("aria-label"), ru.heroTopology);
  assert.equal(home("#hero-system-description").text(), ru.heroDescription);
  assert.equal(home("[data-copy-email]").attr("data-success"), ru.copied);
  assert.equal(home(".contact h2").text(), "Давайте работать вместе!");
  assert.equal(home(".contact h2 + p").text().trim(), ru.contactIntro);
  for (const file of await readdir("public/publications/pdfs")) {
    assert.deepEqual(
      await readFile("dist/publications/pdfs/" + file),
      await readFile("public/publications/pdfs/" + file),
    );
  }
});

test("content validation rejects identity collisions, metadata drift and unknown relations", () => {
  const project = (locale, extra = {}) => ({
    collection: "projects",
    data: {
      locale,
      id: "test",
      slug: "test",
      translationKey: "test",
      status: "completed",
      ...extra,
    },
  });
  assert.doesNotThrow(() => validateContent([project("en"), project("ru")]));
  assert.throws(
    () => validateContent([project("en"), project("en")]),
    /Duplicate content identifier/,
  );
  assert.throws(
    () =>
      validateContent([
        project("en"),
        project("ru", { translationKey: "wrong" }),
      ]),
    /Mismatched translation key/,
  );
  assert.throws(
    () =>
      validateContent([project("en"), project("ru", { status: "ongoing" })]),
    /Mismatched shared metadata.*status/,
  );
  assert.throws(
    () => validateContent([project("en", { relatedProjects: ["missing"] })]),
    /unknown project/,
  );
  assert.doesNotThrow(() =>
    validateContent([
      project("en"),
      project("ru", { draft: true, status: "ongoing" }),
    ]),
  );
});

test("publication names use original-script initials in each listing and detail page", async () => {
  const id = "uralcon-aeroponic-nozzle-monitoring";
  const display = "Galichenko S. A., Pikalov E. V.";
  for (const prefix of ["", "/ru"]) {
    const path = `${prefix}/research/${id}`;
    const home = await page(prefix + "/");
    const archive = await page(prefix + "/research/");
    const detail = await page(path);
    assert.equal(home("#research .section-heading p").length, 0);
    for (const [$, selector] of [
      [home, `.publication-row[href="${path}"] .authors`],
      [archive, `.research-archive-entry[href="${path}"] .authors`],
      [detail, ".publication-detail-authors"],
    ]) {
      assert.equal($(selector).text().trim(), display);
      assert.equal($(selector).attr("lang"), "en");
      assert.equal($(selector).find("strong").text(), "Galichenko S. A.");
    }
    const author = jsonLd(detail).find(
      (entity) => entity["@type"] === "ScholarlyArticle",
    ).author;
    assert.deepEqual(
      author.map((person) => person.name),
      ["Galichenko Sergey A.", "Pikalov Evgeniy V."],
    );
  }
});

test("the web CV names its author and City Farm uses the approved role wording", async () => {
  for (const [prefix, name, role] of [
    ["", "Sergey Galichenko", "Engineer, later Project Lead"],
    ["/ru", "Сергей Галиченко", "Инженер, впоследствии руководитель проекта"],
  ]) {
    const cv = await page(prefix + "/cv/");
    assert.equal(cv(".cv-header h1").text(), name);
    const home = await page(prefix + "/");
    const projects = await page(prefix + "/projects/");
    const detail = await page(prefix + "/projects/city-farm/");
    for (const roleText of [
      home(
        `.project-card[href="${prefix}/projects/city-farm"] .metadata`,
      ).text(),
      projects(
        `.project-archive-entry[href="${prefix}/projects/city-farm"] .metadata`,
      ).text(),
      detail(".project-quick-facts dd").first().text(),
    ])
      assert.ok(roleText.includes(role), JSON.stringify(roleText));
    const cvRole = prefix ? "Инженер, затем руководитель проекта" : role;
    assert.ok(
      cv(".cv-project").eq(1).find(".cv-entry-context").text().includes(cvRole),
    );
  }
});

test("Russian dates keep components together while allowing breaks in ranges", async () => {
  const project = await page("/ru/projects/sird/");
  assert.ok(
    project(".project-detail-eyebrow")
      .text()
      .includes("сент.\u00a02026 — окт.\u00a02026"),
  );
  const paper = await page("/ru/research/uralcon-aeroponic-nozzle-monitoring/");
  assert.equal(
    paper('time[datetime="2026-09-24"]').text().trim(),
    "24\u00a0сентября\u00a02026",
  );
  const note = await page("/ru/notes/innopolis-winter-school-2025/");
  const end = note(".note-date time").last().text().trim();
  assert.match(end, /^1\u00a0\S+\u00a02025$/);
});

test("JSON-LD embedded in HTML escapes less-than characters without changing its decoded data", () => {
  for (const type of ["Person", "ScholarlyArticle", "WebPage"]) {
    const data = { "@type": type, name: "Before </script><p>after" };
    const serialized = serializeJsonLd(data);
    assert.ok(serialized.includes("\\u003c/script>\\u003cp>"));
    assert.ok(!serialized.includes("<"));
    const $ = load(`<script type="application/ld+json">${serialized}</script>`);
    assert.deepEqual(jsonLd($), [data]);
    assert.equal($("p").length, 0);
  }
});
