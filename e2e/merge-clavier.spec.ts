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
  expect(await score(page)).toBe(0); // jamais sous 0
});

test("bon mot avant la fin : la carte attend, puis retour à la grille", async ({ page }) => {
  await open(page, g);
  await openMerge(page);
  await page.keyboard.type(answer);
  await page.keyboard.press("Enter");
  const card = page.getByRole("dialog", { name: `Pull request : ${answer}` });
  await expect(card).toBeVisible();
  await expect(card.locator(".pr-go")).toBeFocused();
  await page.keyboard.press("Escape");
  await page.waitForTimeout(2000);
  await expect(card).toBeVisible(); // aucune fermeture toute seule
  await expect(card.locator(".fx-pill")).toHaveText("Open");
  await page.keyboard.press("Enter");
  await expect(card).toHaveCount(0);
  await expect(page.locator(".pr-veil")).toHaveCount(0);
  await expect(page.locator(".merge-chip")).toBeHidden();
  await expect(page.locator("html")).not.toHaveClass(/merge-cine/);
  await solveWord(page, g, ordered(g)[0]); // la saisie est rendue à la grille
  await expect(page.locator(".clue-list li.done")).toHaveCount(1);
});

test("toutes les lettres trouvées : la carte s'ouvre seule, sans gain, puis écran de fin", async ({ page }) => {
  await open(page, g);
  for (const w of ordered(g)) await solveWord(page, g, w);
  await expect(page.locator(".pr-go")).toBeFocused({ timeout: 30_000 });
  // un appui dans les 600 premières ms est ignoré (#723)
  await expect(async () => {
    await page.keyboard.press("Space");
    await expect(page.locator(".pr-go:enabled")).toHaveCount(0, { timeout: 100 });
  }).toPass({ timeout: 10_000 });
  await expect(page.locator(".deploy")).toContainText("Deployed to production");
  await expect(page.locator("dialog.end")).toBeVisible();
});

test("animations réduites : carte sans mouvement, ni pulsation du bouton", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await open(page, g);
  await openMerge(page);
  await page.keyboard.press("Enter");
  await expect(page.locator(".push-bar")).toHaveCSS("animation-name", "none");
  await page.keyboard.type(answer);
  await page.keyboard.press("Enter");
  await expect(page.locator(".pr-card")).toHaveCSS("animation-name", "none");
});
