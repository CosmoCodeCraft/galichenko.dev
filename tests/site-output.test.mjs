import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { load } from "cheerio";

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
      "Computer Vision for Aeroponic Irrigation Monitoring",
    ],
  );
  const cityFarmCard = $("#projects .project-card")
    .filter((_, element) => $(element).find("h3").text().trim() === "City Farm")
    .first();
  assert.match(
    cityFarmCard.find(".metadata").text(),
    /Engineer → Project Lead/,
  );
  assert.equal(
    cityFarmCard.find(".project-card-context").text().trim(),
    "Student engineering project · Moscow Polytechnic University",
  );
  assert.equal($("#projects .project-card-context").length, 1);
  assert.deepEqual(
    $("#research .publication-row h3")
      .map((_, element) => $(element).text().trim())
      .get(),
    [
      "A Computer Vision Approach to Automated Monitoring of Aeroponic Nozzle Operation",
      "Аппаратно-программная архитектура системы контроля орошения аэропонной установки с применением технического зрения",
    ],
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
    /Engineer → Project Lead/,
  );
  assert.equal(
    cityFarmEntry.find(".project-card-context").text().trim(),
    "Student engineering project · Moscow Polytechnic University",
  );
  assert.equal($(".project-archive-entry .project-card-context").length, 1);
});

test("galichenko.dev and CV emit completed release content", async () => {
  const project = await page("/projects/galichenko-dev/");
  const projectText = project("main").text();
  assert.match(projectText, /Completed/);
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
  assert.equal(
    cv('a.cv-download-control[href="/files/sergey-galichenko-resume.pdf"][download]')
      .text()
      .trim(),
    "Download PDF",
  );
  assert.doesNotMatch(cv("main").text(), /PDF coming soon/);
  const portfolio = cv(".cv-project")
    .filter((_, element) => cv(element).find("h3").text().trim() === "galichenko.dev")
    .first();
  assert.match(portfolio.text(), /Sep 2026\s*[—–-]\s*Oct 2026/);
  const sird = cv(".cv-project")
    .filter((_, element) => cv(element).find("h3").text().trim().startsWith("SIRD"))
    .first();
  assert.match(sird.text(), /Present/);

  const resume = await readFile(
    join(process.cwd(), "dist/files/sergey-galichenko-resume.pdf"),
  );
  assert.equal(resume.subarray(0, 5).toString(), "%PDF-");
});

test("About separates professional experience from project leadership", async () => {
  const $ = await page("/about/");
  assert.deepEqual(
    $(".about-page > .about-section > h2")
      .map((_, element) => $(element).text().trim())
      .get(),
    [
      "Current focus",
      "Professional experience",
      "Project leadership",
      "From control systems to infrastructure",
      "Education",
      "Research & scientific community",
      "Selected recognition",
      "Selected mentions",
      "Engineering approach",
    ],
  );
  const professional = $(
    '[aria-labelledby="about-professional-experience-heading"]',
  ).text();
  const leadership = $(
    '[aria-labelledby="about-project-leadership-heading"]',
  ).text();
  assert.doesNotMatch(professional, /City Farm/);
  assert.match(leadership, /City Farm/);
  assert.match(leadership, /Student engineering project/);
});

test("SIRD omits the placeholder evidence section", async () => {
  const $ = await page("/projects/sird/");
  const headings = $(".project-case-study h2")
    .map((_, element) => $(element).text().trim())
    .get();
  assert.ok(!headings.includes("Evidence"));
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
  assert.ok(
    article.author.some(
      (author) =>
        author["@id"] === personId && author.name.includes("Galichenko"),
    ),
  );
  assert.equal(article.about["@id"], `${siteUrl}/projects/vision/#project`);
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
