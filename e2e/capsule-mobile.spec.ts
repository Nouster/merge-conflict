import { test } from "@playwright/test";
import { checkCapsule, checkReduced, checkToggle, screens, skipIntro } from "./capsule-helpers";

for (const [name, go, bar] of screens) {
  test(`#304 ${name} : une capsule son | profil de 48 px à 12 px du bord (téléphone)`, async ({ page }) => {
    await skipIntro(page);
    await go(page);
    await checkCapsule(page, bar);
    await checkToggle(page, bar, true);
  });
}

test("#304 mouvement réduit : pas d'animation, état final direct (téléphone)", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await skipIntro(page);
  await page.goto("./#/");
  await checkReduced(page, ".appnav", true);
});
