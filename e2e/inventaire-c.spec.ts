import { expect, test } from "@playwright/test";
import { newDay, noHintDuringInit, rejectedAtZero, solderFills, twoTabs, unknownAddress } from "./inventaire-c-helpers";

test("Setup : le bouton « Souder » se remplit pendant l'appui", async ({ page }) => solderFills(page));
test("Daily : la page se recalcule au changement de jour", async ({ page }) => newDay(page));
test("git init ne dépense pas le conseil sur les réponses en anglais", async ({ page }) => noHintDuringInit(page));
test("deux onglets : le mot trouvé dans l'un apparaît dans l'autre", async ({ page }) => twoTabs(page));
test("merge final raté à 0 point : rien d'annoncé comme retiré", async ({ page }) => rejectedAtZero(page));
test("une adresse inconnue revient à celle de l'accueil", async ({ page }) => unknownAddress(page));

test("Stats : « Rejouer » est sombre comme à l'accueil", async ({ page }) => {
  await page.addInitScript(() => {
    sessionStorage.setItem("merge-conflict:intro-seen", "1");
    localStorage.setItem("merge-conflict:progress:v1", JSON.stringify({ "git-1": { best: 100, plays: 1 } }));
  });
  await page.goto("./#/stats");
  await page.locator('.st-item[data-theme="git"] .st-br').click();
  await expect(page.locator(".st-go", { hasText: "Rejouer" })).toHaveCSS("background-color", "rgb(33, 38, 45)");
});
