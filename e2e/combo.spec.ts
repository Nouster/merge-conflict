import { expect, test } from "@playwright/test";
import { joker, guessMystery, loadGrid, open, ordered, solveWord, typeWord } from "./helpers";

// #127 Jauge du combo : une chaîne de commits et des paliers git
const g = loadGrid("poo", 2);
const gauge = (page: import("@playwright/test").Page) => page.locator(".cluebar .combo-gauge");

test("la chaîne se remplit mot après mot, avec le nom du palier", async ({ page }) => {
  const words = ordered(g);
  await open(page, g);
  await expect(gauge(page).locator(".cg-dot")).toHaveCount(5);
  await expect(gauge(page).locator(".cg-lbl")).toHaveText("combo"); // #137 on sait ce que mesure la chaîne
  await expect(gauge(page).locator(".cg-dot.on")).toHaveCount(0);
  await expect(gauge(page).locator(".cg-tier")).toBeHidden();

  const expected = [
    ["", 1],
    ["fast-forward", 2],
    ["--amend", 3],
    ["--no-verify", 4],
    ["git push --force", 5],
    ["git push --force", 5], // la chaîne est pleine : elle le reste
  ] as const;
  for (let i = 0; i < expected.length; i++) {
    await solveWord(page, g, words[i]);
    const [tier, dots] = expected[i];
    await expect(gauge(page).locator(".cg-dot.on")).toHaveCount(dots);
    if (tier) await expect(gauge(page).locator(".cg-tier")).toHaveText(tier);
  }
  await expect(gauge(page).locator(".cg-dot.max")).toHaveCount(1);
  await expect(gauge(page)).toHaveAttribute("aria-label", /palier git push --force/);
});

test("en montant d'un palier, un message court qui disparaît", async ({ page }) => {
  const [a, b, c] = ordered(g);
  await open(page, g);
  await solveWord(page, g, a);
  await expect(gauge(page).locator(".cg-msg.show")).toHaveCount(0); // ×1 : pas de palier
  await solveWord(page, g, b);
  await expect(gauge(page).locator(".cg-msg.show")).toHaveText("combo ×1.5");
  await expect(gauge(page).locator(".cg-msg.show")).toHaveCount(0, { timeout: 5000 });
  await solveWord(page, g, c);
  await expect(gauge(page).locator(".cg-msg.show")).toHaveText("combo ×2");
});

test("une erreur vide la chaîne", async ({ page }) => {
  const [a, b, c] = ordered(g);
  await open(page, g);
  await solveWord(page, g, a);
  await solveWord(page, g, b);
  await expect(gauge(page).locator(".cg-dot.on")).toHaveCount(2);
  await typeWord(page, g, c, "X".repeat(c.answer.length));
  await page.keyboard.press("Enter");
  await expect(gauge(page).locator(".cg-dot.on")).toHaveCount(0, { timeout: 3000 });
  await expect(gauge(page).locator(".cg-tier")).toBeHidden();
});

// #130 Série perdue : git reset --hard
test("série de 2 ou plus perdue : la chaîne tremble, puis « git reset --hard » avec la longueur perdue", async ({ page }) => {
  const [a, b, c, d] = ordered(g);
  await open(page, g);
  for (const w of [a, b, c]) await solveWord(page, g, w);
  await typeWord(page, g, d, "X".repeat(d.answer.length));
  await page.keyboard.press("Enter");
  await expect(gauge(page)).toHaveClass(/broken/);
  await expect(gauge(page).locator(".cg-msg.show")).toHaveText("git reset --hard · série de 3 perdue");
  await expect(gauge(page).locator(".cg-dot.on")).toHaveCount(0, { timeout: 3000 });
  await page.waitForTimeout(700); // le message de palier du mot précédent, encore en attente, ne l'écrase pas
  await expect(gauge(page).locator(".cg-msg")).toHaveText("git reset --hard · série de 3 perdue");
  await expect(page.locator(".fx-float", { hasText: "combo perdu" })).toHaveCount(0);
});

test("un mot faux sans série : pas de message de série perdue", async ({ page }) => {
  const [a] = ordered(g);
  await open(page, g);
  await typeWord(page, g, a, "X".repeat(a.answer.length));
  await page.keyboard.press("Enter");
  await expect(page.locator(".cf-frame")).toHaveCount(1);
  await page.waitForTimeout(800);
  await expect(gauge(page).locator(".cg-msg.show")).toHaveCount(0);
  await expect(gauge(page)).not.toHaveClass(/broken/);
});

test("un mot révélé casse aussi la série", async ({ page }) => {
  const [a, b, c] = ordered(g);
  await open(page, g);
  await solveWord(page, g, a);
  await solveWord(page, g, b);
  await page.locator(".clue-list li").nth(2).click();
  await joker(page, "Mot");
  await expect(gauge(page).locator(".cg-msg.show")).toHaveText("git reset --hard · série de 2 perdue");
});

// #129 Les points s'envolent vers le score, qui défile
test("les points du mot s'envolent avec le multiplicateur, et le score finit sur le bon total", async ({ page }) => {
  const [a, b] = ordered(g);
  await open(page, g);
  await solveWord(page, g, a);
  const ptsA = 80 + 10 * a.answer.length; // #497 niveau 2
  await expect(page.locator(".pfx-tag", { hasText: `+${ptsA}` })).toBeVisible();
  await expect(page.locator(".pfx-tag .fx-mult")).toHaveCount(0); // ×1 : pas de multiplicateur affiché
  await solveWord(page, g, b);
  const ptsB = Math.round((80 + 10 * b.answer.length) * 1.5);
  const fly = page.locator(".pfx-tag", { hasText: `+${ptsB}` });
  await expect(fly).toBeVisible();
  await expect(fly.locator(".fx-mult")).toHaveText("×1.5");
  await expect(page.locator(".stat", { hasText: "score" }).locator("strong").first()).toHaveText(String(ptsA + ptsB), { timeout: 4000 });
});

// #131 Meilleure série sur l'écran de fin
test("écran de fin : la plus longue série de la partie, avec son palier", async ({ page }) => {
  const g1 = loadGrid("poo", 1);
  const words = ordered(g1);
  await open(page, g1);
  await solveWord(page, g1, words[0]);
  await solveWord(page, g1, words[1]);
  await solveWord(page, g1, words[2]);
  // une erreur casse la série de 3
  await typeWord(page, g1, words[3], "X".repeat(words[3].answer.length));
  await page.keyboard.press("Enter");
  await guessMystery(page, g1.mystery.answer);
  for (const w of words.slice(3)) await solveWord(page, g1, w);
  const rest = words.length - 3;
  const best = Math.max(3, rest);
  const tiers: Record<number, string> = { 2: "fast-forward", 3: "--amend", 4: "--no-verify" };
  const line = page.locator("dialog.end .ci-streak");
  await expect(line.locator("b")).toContainText(String(best));
  await expect(line).toContainText("commits d'affilée · meilleure série");
  await expect(line.locator(".cg-tier")).toHaveText(best >= 5 ? "git push --force" : tiers[best]);
  // le palier le plus long reste entier sur un petit téléphone
  for (const width of [320, 390]) {
    await page.setViewportSize({ width, height: 700 });
    const tier = line.locator(".cg-tier");
    await tier.evaluate((el) => (el.textContent = "git push --force"));
    expect(await tier.evaluate((el) => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(0);
  }
});

// #128 Tenir git push --force pendant 2 mots rend un jeton de debug
test("2 mots validés à ×3 : +1 jeton, puis le compte repart", async ({ page }) => {
  const words = ordered(g);
  await open(page, g);
  const tokens = page.locator(".hc-tok strong");
  const count = async () => [...((await tokens.textContent()) ?? "")].filter((c) => c === "◆").length;
  const start = await count();
  for (const w of words.slice(0, 5)) await solveWord(page, g, w); // 5ᵉ mot : ×3, 1er mot au sommet
  await page.waitForTimeout(1500);
  expect(await count()).toBe(start);
  await solveWord(page, g, words[5]); // 2ᵉ mot au sommet : jeton
  await expect(gauge(page).locator(".cg-msg.show")).toHaveText("git push --force tenu 2 mots : +1 jeton ◆");
  await expect.poll(count).toBe(start + 1);
  await solveWord(page, g, words[6]); // le compte repart : pas de nouveau jeton
  await page.waitForTimeout(1500);
  expect(await count()).toBe(start + 1);
});

test("une série perdue au sommet remet le compte du jeton à zéro", async ({ page }) => {
  const words = ordered(g);
  await open(page, g);
  const tokens = page.locator(".hc-tok strong");
  const count = async () => [...((await tokens.textContent()) ?? "")].filter((c) => c === "◆").length;
  const start = await count();
  for (const w of words.slice(0, 5)) await solveWord(page, g, w); // 1 mot au sommet
  await typeWord(page, g, words[5], "X".repeat(words[5].answer.length));
  await page.keyboard.press("Enter");
  for (const w of words.slice(6, 8)) await solveWord(page, g, w);
  await page.waitForTimeout(1500);
  expect(await count()).toBe(start);
});

test("la règle est expliquée dans git help", async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("merge-conflict:intro-seen", "1"));
  await page.goto("./#/");
  await page.locator(".appnav .ab-me").click(); // #300 git help est dans le menu de l'avatar
  await page.getByRole("menuitem", { name: "git help" }).click();
  await expect(page.locator("#gh-jouer")).toContainText("des mots justes d'affilée valent plus");
  await expect(page.locator(".gx-s")).toHaveText(["×1", "×1,5", "×2", "×2,5", "×3"]);
});

// #138 La flamme grandit avec le palier et s'éteint en fumée
test("la flamme du combo suit le palier, souffle en montant, fume quand la série est perdue", async ({ page }) => {
  const words = ordered(g);
  const stat = page.locator(".stat.combo");
  await open(page, g);
  await expect(stat).toHaveClass(/\bt0\b/);
  const tiers = ["t0", "t1", "t2", "t3", "t4"];
  for (let i = 0; i < 5; i++) {
    await solveWord(page, g, words[i]);
    await expect(stat).toHaveClass(new RegExp(`\\b${tiers[i]}\\b`));
    if (i >= 1) await expect(stat).toHaveClass(/surge/);
  }
  const size = async () => (await stat.locator(".flame").boundingBox())!.height;
  expect(await size()).toBeGreaterThan(24); // ×3 : grande flamme
  await expect(stat.locator(".flame .sp")).toHaveCount(3);
  await typeWord(page, g, words[5], "X".repeat(words[5].answer.length));
  await page.keyboard.press("Enter");
  await expect(stat).toHaveClass(/\bout\b/);
  await expect(stat.locator(".flame .smoke").first()).toHaveCSS("animation-name", "fl-smoke");
  await expect(stat).not.toHaveClass(/\bout\b/, { timeout: 4000 });
  await expect(stat).toHaveClass(/\bt0\b/);
});
