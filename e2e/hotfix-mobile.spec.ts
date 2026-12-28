import { expect, test, type Locator } from "@playwright/test";
import { commitWord, seedHotfix, startHotfix } from "./hotfix-helpers";

// #173 Mode Hotfix sur téléphone : cibles tactiles et branche du graph qui rouvre l'alerte

/** Taille une fois l'entrée animée finie (les cartes arrivent légèrement réduites). */
const big = async (l: Locator) => {
  await expect.poll(async () => (await l.boundingBox())?.height ?? 0, { message: await l.innerText() }).toBeGreaterThanOrEqual(44);
  expect((await l.boundingBox())!.width).toBeGreaterThanOrEqual(44);
};

test("téléphone : toucher la branche ouvre la carte sous sa ligne sans lancer le hotfix", async ({ page }) => {
  await seedHotfix(page);
  await page.goto("./#/");
  await expect(page.locator(".hf-pager")).toHaveCount(0);
  await expect(page.locator(".hf-card")).toHaveCount(0);
  await page.locator("button.gg-hotfix").tap();
  await expect(page.locator(".hf-card")).toBeVisible();
  await expect(page).toHaveURL(/#\/$/);
  const g = (await page.locator("button.gg-hotfix").boundingBox())!;
  const c = (await page.locator(".hf-card").boundingBox())!;
  expect(c.y).toBeGreaterThanOrEqual(g.y + g.height - 1);
  await page.locator(".hf-card .hf-go").tap();
  await expect(page).toHaveURL(/#\/hotfix\/12$/);
});

test("téléphone : la pastille Incident apparaît quand la branche est hors de l'écran et ouvre la carte", async ({ page }) => {
  await seedHotfix(page);
  await page.goto("./#/");
  const pill = page.locator(".hf-pill");
  await expect(page.locator("button.gg-hotfix")).toBeVisible();
  await page.evaluate(() => window.scrollTo(0, 0));
  const inView = await page.locator("button.gg-hotfix").evaluate((el) => el.getBoundingClientRect().bottom < innerHeight);
  if (inView) await expect(pill).toBeHidden();
  else {
    await expect(pill).toBeVisible();
    await expect(pill).toContainText("Incident");
    await expect(pill).toHaveAttribute("aria-label", "Ouvrir l'incident");
    await big(pill);
    await pill.tap();
    await expect(page.locator(".hf-card")).toBeVisible();
  }
});

test("téléphone : boutons de 44 px au moins, de l'alerte à la fin du hotfix", async ({ page }) => {
  await seedHotfix(page);
  await page.goto("./#/");
  await page.locator("button.gg-hotfix").tap();
  await big(page.locator(".hf-card .hf-go"));
  await big(page.locator(".hf-close"));
  const inc = await startHotfix(page);
  await big(page.locator(".topbar .back"));
  await big(page.locator(".key.enter"));
  const key = (await page.locator(".key").first().boundingBox())!;
  expect(key.height).toBeGreaterThanOrEqual(46);
  await commitWord(page, inc, 0);
  await page.locator(".topbar .back").tap();
  await big(page.getByRole("button", { name: "Continuer le fix" }));
  await big(page.getByRole("button", { name: "git revert" }));
  await page.getByRole("button", { name: "git revert" }).tap();
  await big(page.getByRole("button", { name: "git checkout main" }));
});

// #198 Sur iPhone, la barre de définition du hotfix recouvrait la 1re rangée du clavier
for (const [name, vp] of [
  ["360 px", { width: 360, height: 740 }],
  ["iPhone SE", { width: 320, height: 568 }],
  ["iPhone 17", { width: 402, height: 874 }],
] as const) {
  test(`téléphone ${name} : aucune touche du clavier n'est cachée pendant un hotfix`, async ({ page }) => {
    await page.setViewportSize(vp);
    await seedHotfix(page);
    await page.goto("./#/");
    const inc = await startHotfix(page);
    const bar = (await page.locator(".typing .cluebar").boundingBox())!;
    for (const key of await page.locator(".typing .key").all()) {
      const k = (await key.boundingBox())!;
      expect(k.y, await key.innerText()).toBeGreaterThanOrEqual(bar.y + bar.height);
      expect(k.y + k.height).toBeLessThanOrEqual(vp.height);
    }
    // Une touche de la 1re rangée se tape bien
    expect(inc.words.length).toBeGreaterThan(0);
    await page.locator(".key", { hasText: /^A$/ }).tap();
    await expect(page.locator(".cell .letter").filter({ hasText: /^A$/ })).toHaveCount(1);
  });
}
