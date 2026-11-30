import { expect, test } from "@playwright/test";

test("bilingual profile pages remain readable on desktop and mobile", async ({
  page,
}) => {
  for (const width of [320, 390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const prefix of ["", "/ru"]) {
      for (const slug of ["about", "cv"]) {
        const route = prefix + "/" + slug + "/";
        await page.goto(route);
        await page.evaluate(() => document.fonts.ready.then(() => undefined));
        await expect(page.locator("main h1")).toBeVisible();
        expect(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
          route + " at " + width + "px",
        ).toBe(true);
      }
    }
  }
});

test.use({ javaScriptEnabled: false });
test("both résumé downloads work through the keyboard without JavaScript", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const [route, first, second] of [
    ["/cv/", "en", "ru"],
    ["/ru/cv/", "ru", "en"],
  ]) {
    await page.goto(route);
    const links = page.locator(".cv-download a");
    await links.first().focus();
    for (const [index, language] of [first, second].entries()) {
      await expect(links.nth(index)).toBeFocused();
      const downloadEvent = page.waitForEvent("download");
      await page.keyboard.press("Enter");
      const download = await downloadEvent;
      expect(download.suggestedFilename()).toBe(
        `sergey-galichenko-resume-${language}.pdf`,
      );
      expect(await download.failure()).toBeNull();
      if (index === 0) await page.keyboard.press("Tab");
    }
  }
});
