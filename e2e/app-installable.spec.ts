import { expect, test } from "@playwright/test";

// #115 Icône de l'app : liée par la page et servie
test("la page déclare le favicon et l'icône Apple, et les fichiers sont servis", async ({ page, request }) => {
  await page.goto("./");
  const hrefs = await page.locator('link[rel="icon"], link[rel="apple-touch-icon"]').evaluateAll((els) => els.map((e) => (e as HTMLLinkElement).href));
  expect(hrefs.some((h) => h.endsWith("/icons/icon.svg"))).toBe(true);
  expect(hrefs.some((h) => h.endsWith("/icons/apple-touch-icon.png"))).toBe(true);
  for (const h of hrefs) {
    const r = await request.get(h);
    expect(r.ok(), h).toBe(true);
  }
});
