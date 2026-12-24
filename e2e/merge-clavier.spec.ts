import { expect, test } from "@playwright/test";
import { loadGrid, open, openMerge, ordered, score, solveWord } from "./helpers";

// #457 Le merge final se tape avec le clavier du jeu, puis sa carte passe au premier plan
const g = loadGrid("poo", 1);
const answer = g.mystery.answer;
const wrong = "Z".repeat(answer.length);

test("saisie : ouverte par la pastille, « git push » actif une fois les cases pleines", async ({ page }) => {
  await open(page, g);
  await openMerge(page);
  const push = page.locator(".push-bar");
  await expect(page.locator(".cluebar")).toBeHidden();
  await expect(page.locator(".mystery input")).toHaveCount(0);
  await page.keyboard.type(answer.slice(0, 2));
  await page.keyboard.press("Backspace");
  await expect(page.locator(".merge-bar .slot").first()).toHaveText(answer[0]);
  await expect(page.locator(".merge-bar .slot").nth(1)).toHaveText("");
  await expect(push).toHaveAttribute("aria-disabled", "true");
  await page.keyboard.press("Enter");
  await expect(push).toHaveClass(/nudge/);
  await expect(page.locator(".merge-bar .slot").first()).toHaveText(answer[0]); // rien n'est parti
  await page.keyboard.type(answer.slice(1));
  await expect(push).toHaveAttribute("aria-disabled", "false");
  await page.keyboard.press("Escape");
  await expect(page.locator(".merge-bar")).toBeHidden();
  await expect(page.locator(".cluebar")).toBeVisible();
  await expect(page.locator(".merge-chip")).toBeVisible();
});

test("mauvais mot : −200, ligne « rejected » dans la saisie, qui reste ouverte", async ({ page }) => {
  await open(page, g);
  await openMerge(page);
  await page.keyboard.type(wrong);
  await page.locator(".push-bar").click();
  await expect(page.locator(".merge-err")).toHaveText(`! [rejected] (${wrong}) · −200`);
  await expect(page.locator(".merge-bar")).toBeVisible();
  expect(await score(page)).toBe(-200);
});

test("bon mot avant la fin : carte au premier plan, puis retour à la grille", async ({ page }) => {
  await open(page, g);
  await openMerge(page);
  await page.keyboard.type(answer);
  await page.keyboard.press("Enter");
  const card = page.getByRole("dialog", { name: "Merge final" });
  await expect(card).toBeVisible();
  await expect(card).toBeFocused();
  await expect(card.locator(".push-term")).toContainText("$ git push origin feature/poo/niveau-1");
  await expect(card.locator(".fx-pill")).toHaveText("Merged");
  await expect(card).toHaveCount(0); // se referme seule
  await expect(page.locator(".merge-backdrop")).toHaveCount(0);
  await expect(page.locator(".merge-chip")).toBeHidden();
  await solveWord(page, g, ordered(g)[0]); // la saisie est rendue à la grille
  await expect(page.locator(".clue-list li.done")).toHaveCount(1);
});

test("bon mot : Échap ferme la carte sans attendre", async ({ page }) => {
  await open(page, g);
  await openMerge(page);
  await page.keyboard.type(answer);
  await page.keyboard.press("Enter");
  await expect(page.locator(".mystery.as-overlay")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator(".mystery.as-overlay")).toHaveCount(0);
});

test("grille finie d'abord : la saisie s'ouvre seule, carte « Deployed », puis écran de fin", async ({ page }) => {
  await open(page, g);
  for (const w of ordered(g)) await solveWord(page, g, w);
  await expect(page.locator(".merge-bar")).toBeFocused();
  // on peut revenir à la grille puis rouvrir
  await page.keyboard.press("Escape");
  await openMerge(page);
  await page.keyboard.type(answer);
  await page.keyboard.press("Enter");
  const card = page.getByRole("dialog", { name: "Merge final" });
  await expect(card.locator(".deploy")).toContainText("Deployed to production");
  await expect(page.locator("dialog.end")).toBeVisible();
  await expect(page.locator(".mystery.as-overlay")).toHaveCount(0);
});

test("grille finie : toucher la carte passe tout de suite à l'écran de fin", async ({ page }) => {
  await open(page, g);
  for (const w of ordered(g)) await solveWord(page, g, w);
  await expect(page.locator(".merge-bar")).toBeFocused();
  await page.keyboard.type(answer);
  await page.keyboard.press("Enter");
  const card = page.getByRole("dialog", { name: "Merge final" });
  await card.click();
  await expect(page.locator("dialog.end")).toBeVisible({ timeout: 1000 });
  await expect(card).toHaveCount(0);
});

test("animations réduites : ni entrée animée de la carte ni pulsation du bouton", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await open(page, g);
  await openMerge(page);
  await page.keyboard.press("Enter");
  await expect(page.locator(".push-bar")).toHaveCSS("animation-name", "none");
  await page.keyboard.type(answer);
  await page.keyboard.press("Enter");
  await expect(page.locator(".mystery.as-overlay")).toHaveCSS("animation-name", "none");
});

test("#461 la carte sous la grille ouvre aussi la saisie", async ({ page }) => {
  await open(page, g);
  await page.locator(".mystery .slot").first().click();
  await expect(page.locator(".merge-bar")).toBeInViewport();
  await page.keyboard.type(answer);
  await page.keyboard.press("Enter");
  const card = page.locator(".mystery.as-overlay");
  await card.click();
  await expect(card).toHaveCount(0);
  await page.locator(".mystery").click(); // trouvé : plus rien à saisir
  await expect(page.locator(".merge-bar")).toBeHidden();
});
