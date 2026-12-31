import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";

// #85 Page Patch notes et badge NEW
const changelog = readFileSync("CHANGELOG.md", "utf8");
// Releases with at least one line (an empty Upcoming section is not shown)
const versions = changelog
  .split(/^(?=## )/m)
  .map((s) => ({ m: s.match(/^## (.+?) · (.+)$/m), lignes: (s.match(/^- (feat|fix): /gm) ?? []).length }))
  .filter((x) => x.m && x.lignes)
  .map((x) => ({ v: x.m![1], titre: x.m![2] }));
const lines = (changelog.match(/^- (feat|fix): /gm) ?? []).length;

// Un joueur qui n'a pas encore vu la version (les autres tests partent carte vue, voir playwright.config.ts)
const done = JSON.stringify({ init: "done", hintsOff: true, tips: [], met: [], read: [] });
test.use({ storageState: { cookies: [], origins: [{ origin: "http://localhost:4173", localStorage: [{ name: "merge-conflict:onboarding:v1", value: done }] }] } });

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("merge-conflict:intro-seen", "1"));
});

// #788 Bandeau des nouveautés
const entries = JSON.parse(readFileSync("content/nouveautes.json", "utf8")) as { version: string; news?: { title: string; demo?: string }[] }[];
const news = entries.find((e) => e.version === versions[0].v)?.news ?? [];

for (const [nom, viewport] of [["ordinateur", { width: 1280, height: 800 }], ["390 px", { width: 390, height: 844 }], ["360 px", { width: 360, height: 640 }]] as const) {
  test(`#788 la carte se déplie, « Voir » joue la démo, puis elle ne revient pas (${nom})`, async ({ page }) => {
    test.skip(!news.length, "la dernière version n'a pas de nouveautés en français");
    await page.setViewportSize(viewport);
    await page.goto("./#/");
    const card = page.locator(".wn");
    const head = card.locator(".wn-head");
    await expect(head).toContainText(versions[0].titre);
    await expect(head).toHaveAttribute("aria-expanded", "false");
    await expect(card.getByRole("img", { name: `${news.length} nouveautés` })).toBeVisible();
    await page.waitForTimeout(600);
    expect(await page.evaluate(() => scrollY)).toBe(0); // la page reste en haut tant que la carte est là
    await head.click();
    await expect(head).toHaveAttribute("aria-expanded", "true");
    await expect(card.locator(".wn-row")).toHaveCount(news.length);
    await expect(card.locator("button.wn-row")).toHaveCount(news.filter((n) => n.demo).length);
    await expect(card.locator(".wn-see")).toHaveCount(news.filter((n) => n.demo).length);
    await expect(card.locator(".wn-all")).toHaveAttribute("href", "#/patch-notes");
    for (const el of await card.locator(".wn-head, button.wn-row, .wn-all").all()) expect((await el.boundingBox())!.height).toBeGreaterThanOrEqual(44);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);

    const line = card.getByRole("button", { name: new RegExp(news[0].title) });
    await line.click();
    const dialog = page.getByRole("dialog", { name: news[0].title });
    await expect(dialog.locator(".wn-week .dl-c.next")).toHaveCount(0); // la scène s'est jouée
    await dialog.getByRole("button", { name: "Rejouer la démo" }).click();
    await expect(dialog.locator(".wn-week .dl-c.next")).not.toHaveCount(0);
    await page.keyboard.press("Escape");
    await expect(dialog).toHaveCount(0);
    await expect(line).toBeFocused();
    await line.click();
    await dialog.getByRole("button", { name: "Fermer" }).click();
    await expect(dialog).toHaveCount(0);
    await expect(head).toHaveAttribute("aria-expanded", "true"); // la carte reste ouverte
    await line.click();
    await dialog.getByRole("button", { name: /essayer/ }).click();
    await expect(page).toHaveURL(/#\/daily$/);
    await page.goto("./#/");
    await expect(page.locator(".gitgraph")).toBeVisible();
    await expect(page.locator(".wn")).toHaveCount(0);
    await page.reload();
    await expect(page.locator(".gitgraph")).toBeVisible();
    await expect(page.locator(".wn")).toHaveCount(0);
  });
}

test("#788 mouvement réduit : la démo montre son état final, « essayer » ouvre la grille de HEAD", async ({ page }) => {
  test.skip(!news.some((n) => n.demo === "trou"), "pas de démo du trou dans cette version");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./#/");
  await page.locator(".wn-head").click();
  await page.getByRole("button", { name: /Le trou se remplit/ }).click();
  await expect(page.locator(".wn-clue .trou.ok")).toHaveText("COMMIT", { timeout: 500 });
  await page.locator(".wn-dlg").getByRole("button", { name: /essayer/ }).click();
  await expect(page).toHaveURL(/#\/[a-z]+\/\d\/\d+$|#\/init$/);
});

test("la page liste chaque version du CHANGELOG, sans date, avec Latest and Upcoming", async ({ page }) => {
  await page.goto("./#/patch-notes");
  await expect(page.getByRole("heading", { name: "Patch notes", level: 1 })).toBeVisible();
  await expect(page.locator(".pn-rel")).toHaveCount(versions.length);
  for (const { v, titre } of versions) await expect(page.locator(".pn-card h2", { hasText: titre })).toContainText(v);
  await expect(page.locator(".pn-card li")).toHaveCount(lines);
  await expect(page.locator(".pn-tag.latest")).toHaveCount(1);
  const firstReleased = versions.find((x) => x.v !== "Upcoming")!;
  await expect(page.locator(".pn-card h2", { has: page.locator(".pn-tag.latest") })).toContainText(firstReleased.v);
  await expect(page.locator(".pn-rel.next")).toHaveCount(versions[0].v === "Upcoming" ? 1 : 0);
  await expect(page.locator("main.patchnotes")).not.toContainText(/\b20\d\d\b/);
});

// #315 Anciennes versions repliables
test("seule la dernière version est dépliée, chaque version se replie, bouton Tout déplier / Tout replier", async ({ page }) => {
  await page.goto("./#/patch-notes");
  const cards = page.locator("details.pn-card");
  const n = await cards.count();
  expect(n).toBeGreaterThan(2);
  const opened = await cards.evaluateAll((els) => els.filter((e) => (e as HTMLDetailsElement).open).length);
  expect(opened).toBeLessThanOrEqual(2);
  await expect(page.locator(".pn-card[open]", { has: page.locator(".pn-tag.latest") })).toHaveCount(1);
  const all = page.getByRole("button", { name: /Tout (déplier|replier)/ });
  await expect(all).toHaveText("Tout déplier");
  await cards.last().locator("summary").click();
  await expect(cards.last()).toHaveAttribute("open", "");
  await all.click();
  await expect(page.locator("details.pn-card:not([open])")).toHaveCount(0);
  await expect(all).toHaveText("Tout replier");
  await all.click();
  await expect(page.locator("details.pn-card[open]")).toHaveCount(0);
  await expect(all).toHaveText("Tout déplier");
  const box = await cards.first().locator("summary").boundingBox();
  expect(box!.height).toBeGreaterThanOrEqual(44);
});
