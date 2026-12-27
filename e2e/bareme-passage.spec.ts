import { expect, test } from "@playwright/test";

// #633 Passage au barème v5 : un appareil resté au barème v4 repart de zéro en points, une seule fois.
const done = JSON.stringify({ init: "done", hintsOff: true, tips: [], met: [], read: [] });
test.use({ storageState: { cookies: [], origins: [{ origin: "http://localhost:4173", localStorage: [{ name: "merge-conflict:onboarding:v1", value: done }] }] } });

const K = (name: string) => `merge-conflict:${name}`;
const read = (page: import("@playwright/test").Page, name: string) => page.evaluate((k) => JSON.parse(localStorage.getItem(k) ?? "null"), K(name));

test("records, historique, achats et grilles en pause d'avant repartent de zéro ; notions et grilles finies restent", async ({ page }) => {
  await page.addInitScript(() => {
    if (sessionStorage.getItem("seeded")) return;
    sessionStorage.setItem("seeded", "1");
    const k = (name: string) => `merge-conflict:${name}`;
    localStorage.setItem(k("progress:v1"), JSON.stringify({ "git-1": { best: 23000, stars: 3, plays: 2 } }));
    localStorage.setItem(k("points-history:v1"), JSON.stringify([{ id: "a0", at: 5, grid: "git-1", pts: 23000 }]));
    localStorage.setItem(k("setup:v1"), JSON.stringify({ owned: { "frappe-prod": 3 }, plugged: { frappe: { v: "prod", at: 4 } } }));
    localStorage.setItem(k("grid-saves:v1"), JSON.stringify({ "git-2": { v: 1, score: 900 } }));
    localStorage.setItem(k("notions:v1"), JSON.stringify({ git: ["COMMIT"] }));
  });
  await page.goto("/");
  await expect(page.locator("#app")).not.toBeEmpty();
  expect(await read(page, "progress:v1")).toEqual({ "git-1": { best: 0, stars: 3, plays: 2 } });
  expect(await read(page, "points-history:v1")).toEqual([]);
  expect((await read(page, "setup:v1")).owned).toEqual({});
  expect(await read(page, "grid-saves:v1")).toBeNull();
  expect(await read(page, "notions:v1")).toEqual({ git: ["COMMIT"] });
  expect(await read(page, "points-scale:v1")).toBe(5);

  // une seule fois : un record du barème v5 reste au rechargement
  await page.evaluate((k) => localStorage.setItem(k, JSON.stringify({ "git-1": { best: 9000, stars: 3, plays: 3 } })), K("progress:v1"));
  await page.reload();
  await expect(page.locator("#app")).not.toBeEmpty();
  expect((await read(page, "progress:v1"))["git-1"].best).toBe(9000);
});
