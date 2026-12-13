import { expect, test } from "@playwright/test";

// #115 Icône de l'app : liée par la page et servie
test("la page déclare le favicon et l'icône Apple, et les fichiers sont servis", async ({ page, request }) => {
  await page.goto("./");
  const hrefs = await page.locator('link[rel="icon"], link[rel="apple-touch-icon"]').evaluateAll((els) => els.map((e) => (e as HTMLLinkElement).href));
  expect(hrefs.some((h) => h.endsWith("/icons/icon.svg"))).toBe(true);
  expect(hrefs.some((h) => h.endsWith("/icons/apple-touch-icon.png"))).toBe(true);
  expect(hrefs.some((h) => h.endsWith("/favicon.ico"))).toBe(true);
  for (const h of hrefs) {
    const r = await request.get(h);
    expect(r.ok(), h).toBe(true);
  }
});

// #116 Manifeste et écrans de lancement
test("manifeste : app autonome au fond du jeu, icônes servies", async ({ page, request }) => {
  await page.goto("./");
  const href = await page.locator('link[rel="manifest"]').evaluate((e) => (e as HTMLLinkElement).href);
  const res = await request.get(href);
  expect(res.ok()).toBe(true);
  const m = await res.json();
  expect(m).toMatchObject({ name: "Merge Conflict", display: "standalone", start_url: "./", scope: "./", background_color: "#0d1117", theme_color: "#0d1117", lang: "fr" });
  expect(m.icons.map((i: { sizes: string }) => i.sizes)).toEqual(expect.arrayContaining(["192x192", "512x512"]));
  expect(m.icons.some((i: { purpose: string }) => i.purpose === "maskable")).toBe(true);
  for (const icon of m.icons) expect((await request.get(new URL(icon.src, href).href)).ok(), icon.src).toBe(true);
});

test("iPhone : balises d'app et un écran de lancement par taille d'iPhone", async ({ page, request }) => {
  await page.goto("./");
  await expect(page.locator('meta[name="apple-mobile-web-app-capable"]')).toHaveAttribute("content", "yes");
  await expect(page.locator('meta[name="apple-mobile-web-app-title"]')).toHaveAttribute("content", "Merge Conflict");
  const splash = page.locator('link[rel="apple-touch-startup-image"]');
  await expect(splash).toHaveCount(10);
  for (const l of await splash.evaluateAll((els) => els.map((e) => ({ href: (e as HTMLLinkElement).href, media: (e as HTMLLinkElement).media })))) {
    expect(l.media).toMatch(/device-width: \d+px\) and \(device-height: \d+px\) and \(-webkit-device-pixel-ratio: [23]\)/);
    expect((await request.get(l.href)).ok(), l.href).toBe(true);
  }
});

test("au lancement, l'intro se joue toujours", async ({ page }) => {
  await page.goto("./");
  await expect(page.locator(".intro")).toBeVisible();
});
