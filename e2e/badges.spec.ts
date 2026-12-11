import { expect, test, type Page } from "@playwright/test";
import { levelIds, openThemes } from "./helpers";

// #272 Badges de branche : Contributeur·rice (un niveau mergé), Reviewer (deux), Owner (toute la branche)
const done = (ids: string[]) => Object.fromEntries(ids.map((id) => [id, { best: 500, stars: 2, plays: 1 }]));

const seed = (page: Page, progress: Record<string, unknown>) =>
  page.addInitScript((p) => {
    sessionStorage.setItem("merge-conflict:intro-seen", "1");
    if (localStorage.getItem("e2e-seeded")) return;
    localStorage.setItem("e2e-seeded", "1");
    localStorage.setItem("merge-conflict:progress:v1", JSON.stringify(p));
  }, progress);

const total = () => openThemes().length * 3;

test("profil sans progression : tous les stickers sont verrouillés, avec leur nom", async ({ page }) => {
  await seed(page, {});
  await page.goto("./#/stickers");
  await expect(page.locator("#pf-badges")).toHaveText(`STICKERS DE BRANCHE · 0/${total()}`);
  await expect(page.locator(".stw")).toHaveCount(total());
  await expect(page.locator(".stw.off")).toHaveCount(total());
  await expect(page.getByRole("img", { name: "Contributeur·rice · feature/poo (verrouillé)" })).toBeVisible();
  await expect(page.locator(".stw i")).toHaveCount(0);
});

test("un niveau mergé : Contributeur·rice gagné, sans « nouveau » à la première visite", async ({ page }) => {
  await seed(page, done(levelIds("poo", 1)));
  await page.goto("./#/stickers");
  await expect(page.locator("#pf-badges")).toHaveText(`STICKERS DE BRANCHE · 1/${total()}`);
  await expect(page.getByRole("img", { name: "Contributeur·rice · feature/poo", exact: true })).toBeVisible();
  await expect(page.getByRole("img", { name: "Reviewer · feature/poo (verrouillé)" })).toBeVisible();
  await expect(page.locator(".stw i")).toHaveCount(0);
});

test("un badge gagné ensuite « se colle » avec une étiquette « nouveau », une seule fois", async ({ page }) => {
  await seed(page, done(levelIds("poo", 1)));
  await page.goto("./#/stickers");
  await expect(page.locator("#pf-badges")).toHaveText(`STICKERS DE BRANCHE · 1/${total()}`);
  await page.evaluate((ids) => {
    const p = JSON.parse(localStorage.getItem("merge-conflict:progress:v1") ?? "{}");
    for (const id of ids) p[id] = { best: 500, stars: 2, plays: 1 };
    localStorage.setItem("merge-conflict:progress:v1", JSON.stringify(p));
  }, levelIds("poo", 2));
  await page.reload();
  await expect(page.locator("#pf-badges")).toHaveText(`STICKERS DE BRANCHE · 2/${total()}`);
  const fresh = page.getByRole("img", { name: "Reviewer · feature/poo", exact: true });
  await expect(fresh).toHaveClass(/nw/);
  await expect(fresh.locator("i")).toHaveText("nouveau");
  await page.reload();
  await expect(page.locator(".stw i")).toHaveCount(0);
});

test("toute la branche mergée : les trois stickers, dont l'écusson Owner", async ({ page }) => {
  await seed(page, done([1, 2, 3].flatMap((l) => levelIds("poo", l))));
  await page.goto("./#/stickers");
  await expect(page.locator("#pf-badges")).toHaveText(`STICKERS DE BRANCHE · 3/${total()}`);
  await expect(page.getByRole("img", { name: "Owner · feature/poo", exact: true })).toBeVisible();
});

test("détail d'un niveau : « ◉ Badge Reviewer de POO : encore K grilles »", async ({ page }) => {
  await seed(page, done(levelIds("poo", 1)));
  await page.goto("./#/");
  await expect(page.locator(".gg-detail")).toContainText(/◉ Badge Reviewer de POO : encore \d+ grilles?/);
});

test("git reset --hard efface aussi les stickers", async ({ page }) => {
  await seed(page, done(levelIds("poo", 1)));
  await page.goto("./#/stickers");
  await expect(page.locator("#pf-badges")).toHaveText(`STICKERS DE BRANCHE · 1/${total()}`);
  await page.goto("./#/reglages");
  await page.getByRole("button", { name: "git reset --hard" }).click();
  await page.getByRole("button", { name: "Confirmer : tout effacer" }).click();
  await page.goto("./#/stickers");
  await expect(page.locator("#pf-badges")).toHaveText(`STICKERS DE BRANCHE · 0/${total()}`);
});
