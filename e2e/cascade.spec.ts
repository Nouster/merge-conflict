import { expect, test } from "@playwright/test";
import { cascadeTests, solveAll } from "./cascade-helpers";
import { asGrid, incident, seedHotfix, startHotfix, commitWord } from "./hotfix-helpers";
import { joker, loadGrid, open, openMerge, ordered, score, selectWord } from "./helpers";

// #481 Cascade : bonus et explosions quand un mot croise des mots déjà trouvés
cascadeTests();

const g = loadGrid("git", 1);
const word = (answer: string) => g.words.find((w) => w.answer === answer)!;

test("mot révélé : aucun bonus pour lui, mais il compte pour les mots suivants", async ({ page }) => {
  await open(page, g);
  await solveAll(page, g, ["REVERT"]);
  const before = await score(page);
  await selectWord(page, g, word("REMOVE"));
  await joker(page, "Mot");
  await expect(page.locator(".clue-list li.done")).toHaveCount(2);
  expect(await score(page)).toBe(before);
  await selectWord(page, g, word("OPTION"));
  await expect(page.locator(".cx-tag")).toHaveText("merge 1 commit +20"); // #671 le mot révélé garde le combo : ×2
});

test("grille reprise : la pastille est là, et se cache pendant la saisie du merge final", async ({ page }) => {
  await open(page, g);
  await solveAll(page, g, ["REVERT", "VERSIONING"]);
  await selectWord(page, g, word("REMOVE"));
  await expect(page.locator(".cx-tag")).toHaveText("merge 2 commits +60"); // #633 30 × 2 : 3e mot d'affilée
  await page.goto("./#/");
  await expect(page.locator(".gitgraph")).toBeVisible();
  await open(page, g);
  await expect(page.locator(".cx-tag")).toHaveText("merge 2 commits +60");
  await openMerge(page);
  await expect(page.locator(".cx-tag")).toHaveCount(0);
  await page.keyboard.press("Escape");
  await expect(page.locator(".cx-tag")).toHaveText("merge 2 commits +60");
});

test("dernier mot : la saisie du merge final attend la fin de la cascade", async ({ page }) => {
  await open(page, g);
  const answers = ordered(g).map((w) => w.answer).filter((a) => a !== "REMOVE");
  await solveAll(page, g, [...answers, "REMOVE"]);
  // grille à 32 mots : le tampon du mot d'avant peut encore être là
  await expect(page.locator(".cx-stamp .cx-name").last()).toHaveText("octopus merge");
  await expect(page.locator(".pr-card")).toHaveCount(0);
  await expect(page.locator(".checks-banner")).toHaveCount(0);
  await expect(page.locator(".pr-card")).toBeVisible({ timeout: 30_000 });
  await expect(page.locator(".cx-stamp, .cx-tag")).toHaveCount(0);
});

test("hotfix : ni pastille, ni cascade, ni bonus", async ({ page }) => {
  await seedHotfix(page);
  await page.goto("./#/");
  await startHotfix(page);
  const inc = await incident(page);
  const cells = (w: (typeof inc.words)[number]) => [...w.answer].map((_, i) => (w.dir === "across" ? `${w.row},${w.col + i}` : `${w.row + i},${w.col}`));
  const j = inc.words.findIndex((w, i) => i > 0 && cells(w).some((k) => cells(inc.words[0]).includes(k)));
  await commitWord(page, inc, 0);
  await expect(page.locator(".clue-list li.done")).toHaveCount(1);
  await selectWord(page, asGrid(inc), inc.words[j]);
  await page.waitForTimeout(1500); // une pastille arriverait après la pipeline du mot
  await expect(page.locator(".cx-tag")).toHaveCount(0);
  const before = await score(page);
  await commitWord(page, inc, j);
  await expect(page.locator(".clue-list li.done")).toHaveCount(2);
  expect(await score(page)).toBe(before + Math.round((25 + 5 * inc.words[j].answer.length) * 1.5)); // #633 niveau 1
  await expect(page.locator(".cx-layer, .cx-stamp")).toHaveCount(0);
});

test.describe("animations réduites", () => {
  test.use({ reducedMotion: "reduce" });

  test("bonus ajouté tout de suite, tampon fixe avec le total, aucune explosion", async ({ page }) => {
    await open(page, g);
    await solveAll(page, g, ["REVERT", "VERSIONING", "OPTION"]);
    const before = await score(page);
    await solveAll(page, g, ["REMOVE"]);
    await expect(page.locator(".stats .stat strong").first()).toHaveText(String(before + 138 + 150), { timeout: 300 }); // #633 REMOVE 55 × 2,5 et cascade 60 × 2,5
    await expect(page.locator(".cx-stamp.still")).toContainText("3 commits +150");
    await expect(page.locator(".cx-layer, .cx-arms, .cx-arm, .cx-glow")).toHaveCount(0);
    await expect(page.locator(".cx-stamp")).toHaveCount(0);
  });
});
