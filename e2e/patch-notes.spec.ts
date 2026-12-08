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

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("merge-conflict:intro-seen", "1"));
});

test("badge NEW et bandeau tant que la dernière version n'a pas été vue, puis plus rien", async ({ page }) => {
  await page.goto("./#/");
  const btn = page.getByRole("link", { name: /Patch notes/ });
  await expect(btn.locator(".pn-badge")).toHaveText("NEW");
  const banner = page.locator(".pn-banner");
  await expect(banner).toContainText(versions[0].titre);
  await banner.click();
  await expect(page).toHaveURL(/#\/patch-notes$/);
  await page.getByRole("link", { name: "Retour à l'accueil" }).click();
  await expect(page.locator(".gitgraph")).toBeVisible();
  await expect(page.locator(".pn-badge")).toHaveCount(0);
  await expect(page.locator(".pn-banner")).toHaveCount(0);
  await page.reload();
  await expect(page.locator(".pn-badge")).toHaveCount(0);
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
