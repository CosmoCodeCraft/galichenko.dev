import { test, expect } from "@playwright/test";
const sizes = [
  [1920, 1080],
  [1440, 900],
  [1280, 800],
  [900, 900],
  [844, 390],
  [390, 844],
  [320, 740],
];
for (const theme of ["light", "dark"] as const) {
  for (const [width, height] of sizes) {
    test(`${width} × ${height} / ${theme}`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await page.emulateMedia({ colorScheme: theme });
      await page.goto("/");
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBeTruthy();
      await expect(page.locator(".project-card")).toHaveCount(3);
      await expect(page.locator(".hero-visual")).toBeVisible({
        visible: width > 672,
      });
      expect(
        await page
          .locator("#projects")
          .evaluate((section) =>
            Math.round(section.getBoundingClientRect().top),
          ),
      ).toBeGreaterThanOrEqual(height);
      const positions = await page
        .locator(".project-card")
        .evaluateAll((cards) =>
          cards.map((card) =>
            [...card.children].map((el) => ({
              top: el.getBoundingClientRect().top,
              left: el.getBoundingClientRect().left,
            })),
          ),
        );
      for (let i = 1; i < positions.length; i++)
        if (Math.abs(positions[i][0].top - positions[i - 1][0].top) < 1)
          for (let j = 0; j < 5; j++)
            expect(
              Math.abs(positions[i][j].top - positions[i - 1][j].top),
            ).toBeLessThan(1);
      const columns = await page
        .locator(".projects-grid")
        .evaluate(
          (el) => getComputedStyle(el).gridTemplateColumns.split(" ").length,
        );
      expect(columns).toBe(width >= 1280 ? 3 : width >= 672 ? 2 : 1);
      if (width === 1440 || width === 390)
        await page.screenshot({
          path: `docs/screenshots/${width}x${height}-${theme}.png`,
          fullPage: true,
        });
    });
  }
}
test("Theme persistence, system changes, menu and keyboard", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.locator(".skip")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#main")).toBeFocused();
  await page.locator(".mobile-menu summary").click();
  await expect(page.locator(".drawer")).toBeVisible();
  const theme = page.locator(".drawer [data-theme-control]");
  await expect(theme).toHaveAttribute("data-theme-preference", "system");
  await theme.click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(theme).toHaveAttribute("data-theme-preference", "light");
  await theme.click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.locator(".mobile-menu summary").click();
  await page.locator(".drawer [data-theme-control]").click();
  await expect(page.locator("html")).not.toHaveAttribute("data-theme");
  await page.emulateMedia({ colorScheme: "dark" });
  await expect(page.locator("body")).toHaveCSS(
    "background-color",
    "rgb(17, 26, 39)",
  );
  await page.emulateMedia({ colorScheme: "light" });
  await expect(page.locator("body")).toHaveCSS(
    "background-color",
    "rgb(244, 245, 243)",
  );
  await page.keyboard.press("Escape");
  await expect(page.locator(".mobile-menu summary")).toBeFocused();
  await expect(page.locator(".drawer")).not.toBeVisible();
  await page.locator('a[href="#projects"]').click();
  const top = await page
    .locator("#projects")
    .evaluate((el) => el.getBoundingClientRect().top);
  expect(top).toBeGreaterThanOrEqual(66);
});
test("keyboard scroll shortcuts continue tabbing from their destinations", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const [path, width, backLink] of [
    ["/", 1280, ".footer-back-desktop"],
    ["/ru/", 390, ".footer-back-mobile"],
  ] as const) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto(path + "?focus=1#top");
    const selected = page.locator('.scroll-hint[href="#projects"]');
    const projects = page.locator("#projects");
    await selected.focus();
    await page.keyboard.press("Enter");
    await expect(projects).toBeFocused();
    await expect(page).toHaveURL(path + "?focus=1#top");
    const offset = await projects.evaluate((section) => {
      const header = document.querySelector(".site-header");
      return (
        section.getBoundingClientRect().top -
        (header?.getBoundingClientRect().height ?? 0)
      );
    });
    expect(Math.abs(offset + 14)).toBeLessThanOrEqual(1);
    await page.keyboard.press("Tab");
    await expect(projects.locator(".project-card").first()).toBeFocused();

    await page.locator(backLink).focus();
    await page.keyboard.press("Enter");
    await expect(page.locator("body")).toBeFocused();
    await expect(page).toHaveURL(path + "?focus=1");
    expect(await page.evaluate(() => scrollY)).toBe(0);
    await page.keyboard.press("Tab");
    await expect(page.locator(".skip")).toBeFocused();
  }
});

test("Permanent design defaults and theme preference persist", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");

  const root = page.locator("html");
  await expect(page.locator("[data-design-comparison]")).toHaveCount(0);
  await expect(root).not.toHaveAttribute("data-design-font");
  await expect(root).not.toHaveAttribute("data-design-dark");
  await expect(page.locator("body")).toHaveCSS("font-family", /IBM Plex Sans/);
  await expect(page.locator("body")).toHaveCSS(
    "background-color",
    "rgb(17, 26, 39)",
  );

  await page.locator(".mobile-menu summary").click();
  await page.locator(".drawer [data-theme-control]").click();
  await expect(root).toHaveAttribute("data-theme", "light");
  await expect(page.locator("body")).toHaveCSS(
    "background-color",
    "rgb(244, 245, 243)",
  );

  await page.reload();
  await expect(root).toHaveAttribute("data-theme", "light");
  await expect(page.locator("[data-design-comparison]")).toHaveCount(0);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBeTruthy();
});
test("Landscape mobile header and centered final project card", async ({
  page,
}) => {
  await page.setViewportSize({ width: 844, height: 390 });
  await page.goto("/");
  expect(
    await page.evaluate(
      () => scrollX === 0 && document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBeTruthy();
  await expect(page.locator(".site-header")).toHaveCSS("height", "66px");
  const boxes = await page
    .locator(".project-card")
    .evaluateAll((elements) =>
      elements.map((element) => element.getBoundingClientRect().toJSON()),
    );
  expect(boxes[0].y).toBe(boxes[1].y);
  expect(boxes[2].x).toBeCloseTo((844 - boxes[2].width) / 2, 0);
});
test("Clipboard success and failure", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  await page.locator("[data-copy-email]").click();
  await expect(page.locator("[data-copy-status]")).toHaveText("Email copied");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    "sagalichenko@edu.hse.ru",
  );
  await page.evaluate(() =>
    Object.defineProperty(navigator.clipboard, "writeText", {
      value: async () => {
        throw new Error("Denied");
      },
    }),
  );
  await page.locator("[data-copy-email]").click();
  await expect(page.locator("[data-copy-status]")).toHaveText(
    "Select and copy the email above.",
  );
});
test("Routes and no-JS content", async ({ browser, page }) => {
  await page.goto("/");
  const links = await page
    .locator('a[href^="/"]')
    .evaluateAll((els) => [
      ...new Set(els.map((a) => a.getAttribute("href")!)),
    ]);
  for (const link of links) {
    const response = await page.request.get(link);
    expect(response.status(), link).toBe(200);
  }
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 320, height: 740 },
    colorScheme: "dark",
  });
  const nojs = await context.newPage();
  await nojs.goto("/");
  await expect(nojs.locator("h1")).toContainText("Sergey");
  await expect(nojs.locator(".project-card")).toHaveCount(3);
  await expect(nojs.locator("[data-copy-email]")).toBeHidden();
  await nojs.locator("summary").click();
  await expect(nojs.locator(".drawer a").first()).toBeVisible();
  await expect(nojs.locator("body")).toHaveCSS(
    "background-color",
    "rgb(17, 26, 39)",
  );
  await context.close();
});

test("language links open the exact counterpart with JavaScript disabled", async ({
  browser,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    await page.goto("/projects/city-farm/");
    const desktopSwitch = page.locator(".desktop-actions .language-switch");
    await expect(desktopSwitch.locator("[aria-current=page]")).toHaveText("EN");
    const russian = desktopSwitch.getByRole("link", { name: "Русский" });
    await russian.focus();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/\/ru\/projects\/city-farm\/$/);
    await expect(page.locator("h1")).toHaveText("Сити-ферма");

    await page.setViewportSize({ width: 390, height: 844 });
    await page.locator(".mobile-menu summary").focus();
    await page.keyboard.press("Enter");
    const mobileSwitch = page.locator(".drawer .language-switch");
    await expect(mobileSwitch.locator("[aria-current=page]")).toHaveText("RU");
    await mobileSwitch.getByRole("link", { name: "English" }).click();
    await expect(page).toHaveURL(/\/projects\/city-farm\/$/);
  } finally {
    await context.close();
  }
});

test("Russian copy and navigation fit representative widths", async ({
  page,
}) => {
  for (const width of [320, 390, 1023, 1024, 1280]) {
    await page.setViewportSize({ width, height: 850 });
    for (const path of [
      "/ru/",
      "/ru/projects/vision/",
      "/ru/research/uralcon-aeroponic-nozzle-monitoring/",
      "/ru/cv/",
    ]) {
      await page.goto(path);
      const layout = await page.evaluate(async () => {
        await document.fonts.ready;
        const font = await document.fonts.load(
          '400 16px "IBM Plex Sans"',
          "Ёж",
        );
        const nav = document
          .querySelector(".desktop-nav")!
          .getBoundingClientRect();
        const actions = document
          .querySelector(".desktop-actions")!
          .getBoundingClientRect();
        return {
          overflow: document.documentElement.scrollWidth - innerWidth,
          cyrillic: font.some((face) => face.status === "loaded"),
          headerOverlap: nav.width > 0 && nav.right > actions.left,
        };
      });
      expect(layout, `${width}px ${path}`).toEqual({
        overflow: 0,
        cyrillic: true,
        headerOverlap: false,
      });
    }
  }
});

test("Russian citation dialog keeps the original payload and localizes clipboard feedback", async ({
  page,
  context,
}) => {
  await page.goto("/ru/research/uralcon-aeroponic-nozzle-monitoring/");
  await page.getByRole("button", { name: "Цитировать" }).click();
  const dialog = page.getByRole("dialog", { name: "Цитировать" });
  await expect(dialog).toBeVisible();
  await dialog
    .getByLabel("Формат библиографической ссылки")
    .selectOption("ieee");
  await expect(dialog.locator("[data-citation-preview]")).toContainText(
    "10.1109/UralCon71028.2026.11734852",
  );
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  const copy = dialog.getByRole("button", {
    name: "Скопировать библиографическую ссылку",
  });
  await copy.click();
  await expect(dialog.locator("[data-citation-status]")).toHaveText(
    "Библиографическая ссылка скопирована",
  );
  await page.evaluate(() => {
    navigator.clipboard.writeText = async () => {
      throw new Error("Clipboard unavailable");
    };
  });
  await copy.click();
  await expect(dialog.locator("[data-citation-status]")).toHaveText(
    "Выделите и скопируйте библиографическую ссылку выше.",
  );
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});
