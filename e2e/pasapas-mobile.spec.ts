import { expect, test } from "@playwright/test";
import { seed } from "./defis-helpers";

// #214 Pas à pas sur téléphone : le graphe tient dans la largeur, boutons de 44 px

for (const mot of ["MERGE", "CHERRYPICK", "REVERT"]) {
  test(`pas à pas ${mot} sur téléphone, sans débordement`, async ({ page }) => {
    await seed(page, { git: [mot] });
    await page.goto("./#/notions");
    await page.locator(`button.notion[data-mot="${mot}"]`).click();
    await page.getByRole("button", { name: /voir pas à pas/ }).click();
    const box = page.locator(".pap-box");
    await box.scrollIntoViewIfNeeded();
    await page.getByRole("button", { name: "Étape suivante" }).click();
    await page.getByRole("button", { name: "Étape suivante" }).click();
    for (const b of await box.locator("button").all()) expect((await b.boundingBox())!.height).toBeGreaterThanOrEqual(44);
    expect(await page.locator(".fiche-panel").evaluate((p) => p.scrollWidth <= p.clientWidth + 1)).toBe(true);
    expect(await box.locator(".pap-scroll").evaluate((p) => p.scrollWidth <= p.clientWidth + 1)).toBe(true);
    await page.screenshot({ path: test.info().outputPath(`${mot}.png`) });
  });
}
