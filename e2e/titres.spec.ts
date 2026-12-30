import { expect, test, type Page } from "@playwright/test";
import { seed } from "./defis-helpers";

// #257 Titres de fiche animés par niveau : machine à écrire (1), ligne de diff (2), décodage (3)
const CARDS = [
  { mot: "COMMIT", niveau: 1, kind: "typewriter", sound: "title1", title: "Commit" },
  { mot: "ABORT", niveau: 2, kind: "diff", sound: "title2", title: "--abort" },
  { mot: "REFLOG", niveau: 3, kind: "decode", sound: "title3", title: "git reflog" },
] as const;
const events = (page: Page) => page.evaluate(() => (window as unknown as { __mcSound: { events: string[] } }).__mcSound.events);

async function setup(page: Page) {
  await page.addInitScript(() => localStorage.setItem("merge-conflict:sound:v1", JSON.stringify({ ambiance: false, effets: true, asked: true, hinted: true })));
  await seed(page, { git: ["COMMIT", "ABORT", "REFLOG"] });
  await page.goto("./#/notions");
}
async function openCard(page: Page, c: (typeof CARDS)[number]) {
  await page.getByText(`Niveau ${c.niveau}`).first().click();
  await page.locator(`button.notion[data-mot="${c.mot}"]`).click();
  await expect(page.locator(".fiche-panel")).toBeVisible();
}

for (const c of CARDS) {
  test(`niveau ${c.niveau} : ${c.kind}, version longue la première fois, courte ensuite`, async ({ page }) => {
    await setup(page);
    await openCard(page, c);
    const fx = page.locator(".tt-fx");
    await expect(fx).toHaveClass(new RegExp(`tt-${c.kind}`));
    await expect(fx).toHaveClass(/\blong\b/);
    await expect(fx).toHaveAttribute("aria-hidden", "true");
    // le vrai titre est dans le DOM dès le départ, une seule fois
    await expect(page.locator(".fiche-panel h2")).toHaveText(c.title);
    await expect(page.locator(".fiche-kicker .tt-pulse")).toHaveText(`niveau ${c.niveau}`);
    expect(await events(page)).toContain(c.sound);
    await expect(fx).toHaveCount(0, { timeout: 4000 });
    await expect(page.locator(".fiche-kicker .tt-pulse")).toHaveCount(0);
    await expect(page.locator(".fiche-body.tt-run")).toHaveCount(0);
    // deuxième ouverture : version courte, 600 ms au plus
    await page.keyboard.press("Escape");
    await page.locator(`button.notion[data-mot="${c.mot}"]`).click();
    const short = page.locator(".tt-fx");
    await expect(short).toHaveClass(new RegExp(`tt-${c.kind}`));
    await expect(short).not.toHaveClass(/\blong\b/);
    await expect(page.locator(".fiche-body .tt-p, .fiche-body .tt-h")).toHaveCount(0); // rubriques et paragraphes d'un coup
    await expect(short).toHaveCount(0, { timeout: 1500 });
    await expect(page.locator(".fiche-panel h2")).toHaveText(c.title);
  });
}

test("un tap sur la fiche termine l'animation, tout est affiché", async ({ page }) => {
  await setup(page);
  await openCard(page, CARDS[2]);
  await expect(page.locator(".tt-fx")).toBeVisible();
  await page.locator(".fiche-panel").click({ position: { x: 20, y: 300 } });
  await expect(page.locator(".tt-fx")).toHaveCount(0);
  await expect(page.locator(".fiche-body .tt-p, .fiche-body .tt-h")).toHaveCount(0);
  await expect(page.locator(".fiche-panel h2")).toHaveText("git reflog");
});

test("mouvement réduit : le titre est affiché d'un coup, sans calque ni pulsation", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await setup(page);
  await openCard(page, CARDS[0]);
  await expect(page.locator(".fiche-panel h2")).toHaveText("Commit");
  await expect(page.locator(".tt-fx, .tt-pulse, .tt-cur")).toHaveCount(0);
  expect(await events(page)).not.toContain("title1");
});

test("son coupé : l'animation joue, sans son", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("merge-conflict:sound:v1", JSON.stringify({ ambiance: false, effets: false, asked: true, hinted: true })));
  await seed(page, { git: ["COMMIT"] });
  await page.goto("./#/notions");
  await page.getByText("Niveau 1").first().click();
  await page.locator('button.notion[data-mot="COMMIT"]').click();
  await expect(page.locator(".tt-fx")).toBeVisible();
  expect(await events(page)).not.toContain("title1");
});
