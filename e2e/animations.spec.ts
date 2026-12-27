import { expect, test, type Page } from "@playwright/test";
import { cell, guessMystery, loadGrid, open, ordered, score, selectWord, solveWord, typeWord } from "./helpers";
import { pickHoles } from "../src/holecore";

const g1 = loadGrid("poo", 1);
const g2 = loadGrid("poo", 2);
const g3 = loadGrid("poo", 3);

test.describe("#9 Animations", () => {
  test("mot validé : la pipeline de CI passe au vert, badge build passing, puis tout se nettoie", async ({ page }) => {
    const w = ordered(g1)[0];
    await open(page, g1);
    await solveWord(page, g1, w);
    const first = cell(page, w.row, w.col);
    await expect(first).toHaveClass(/fx-job/);
    await expect(first.locator(".fx-spin")).toHaveCount(1);
    await expect(page.locator(".fx-chip")).toContainText("CI");
    await expect(page.locator(".fx-chip")).toContainText("passing");
    expect(await score(page)).toBe(50 + 10 * w.answer.length);
    // Après l'animation : plus de classes ni d'éléments d'effet
    await expect(page.locator(".cell.fx-job")).toHaveCount(0);
    await expect(page.locator(".fx-chip")).toHaveCount(0);
    await expect(page.locator(".fx-spin, .fx-tick")).toHaveCount(0);
  });

  test("niveau 1, lettre fausse : la pipeline échoue sur la première lettre fausse", async ({ page }) => {
    const given = pickHoles(g1).cells; // #652 une lettre posée au départ ne peut pas être fausse
    const w = ordered(g1).find((x) => !given.includes(x.dir === "across" ? `${x.row},${x.col + 2}` : `${x.row + 2},${x.col}`))!;
    const bad = w.answer.slice(0, 2) + "Z" + w.answer.slice(3); // 3e lettre fausse
    await open(page, g1);
    await typeWord(page, g1, w, bad);
    await page.keyboard.press("Enter");
    const third = w.dir === "across" ? cell(page, w.row, w.col + 2) : cell(page, w.row + 2, w.col);
    await expect(third.locator(".fx-tick.ko")).toHaveText("✗");
    await expect(page.locator(".cell.fx-skip")).toHaveCount(w.answer.length - 3);
    await expect(page.locator(".fx-chip")).toContainText("failing");
    await expect(third).toHaveClass(/wrong/);
  });

  test("niveau 3, mot faux : marqueurs de conflit git autour du mot", async ({ page }) => {
    const w = ordered(g3)[0];
    await open(page, g3);
    await typeWord(page, g3, w, "X".repeat(w.answer.length));
    await page.keyboard.press("Enter");
    await expect(page.locator(".fx-marker.ours")).toHaveText(/^<<<<<<< HEAD/);
    await expect(page.locator(".fx-marker.theirs")).toHaveText(/^>>>>>>> main/);
    await expect(page.locator(".cell.fx-conflict")).toHaveCount(w.answer.length);
    await expect(page.locator(".fx-marker")).toHaveCount(0); // disparaissent ensuite
  });

  test("combo : flamme dès ×1.5, fissure quand on le perd", async ({ page }) => {
    const [a, b, c] = ordered(g2);
    await open(page, g2);
    await solveWord(page, g2, a);
    await solveWord(page, g2, b);
    const combo = page.locator(".stat.combo");
    await expect(combo).toHaveClass(/hot/);
    await expect(combo.locator(".flame")).toBeVisible();
    await typeWord(page, g2, c, "X".repeat(c.answer.length));
    await page.keyboard.press("Enter");
    await expect(combo.locator(".combo-val")).toHaveClass(/crack/);
    await expect(combo).not.toHaveClass(/hot/);
    await expect(combo.locator(".combo-val")).toHaveText("×1");
  });

  test("la saisie n'attend pas la fin des animations", async ({ page }) => {
    const [a, b] = ordered(g1);
    await open(page, g1);
    await solveWord(page, g1, a);
    await solveWord(page, g1, b); // tout de suite, pendant la pipeline du premier mot
    await expect(page.locator(".clue-list li.done")).toHaveCount(2);
  });

  test("merge final trouvé tôt : la pull request passe de Open à Merged dans la carte", async ({ page }) => {
    await open(page, g1);
    await guessMystery(page, g1.mystery.answer, { wait: false });
    const pr = page.locator(".mystery .pr-head");
    await expect(pr.locator(".fx-pill")).toHaveText("Open");
    // Le mot n'apparaît qu'au moment du merge, comme un diff
    await expect(page.locator(".mystery .slots")).not.toContainText(g1.mystery.answer);
    await expect(pr.locator(".fx-pill")).toHaveText("Merged");
    await expect(page.locator(".slot.fx-diff")).toHaveCount(g1.mystery.answer.length);
    await expect(page.locator(".mystery .slots")).toContainText(g1.mystery.answer);
    expect(await score(page)).toBeGreaterThan(900);
  });

  test("fin de grille : les checks passent un à un, sans terminal git merge (#145)", async ({ page }) => {
    await open(page, g1);
    await guessMystery(page, g1.mystery.answer);
    for (const w of ordered(g1)) await solveWord(page, g1, w);
    const end = page.locator("dialog.end");
    await expect(end.locator(".end-checks li.run")).toHaveCount(1);
    await expect(end.locator(".end-count")).toHaveText("3/3");
    await expect(end.locator(".end-checks li.ok")).toHaveCount(3);
    await expect(end.locator(".term")).toHaveCount(0);
  });
});

test.describe("Merge final trouvé avant la fin de la grille", () => {
  // Écart entre la grille et sa place idéale : centrée sous la barre du haut, sauf si la page ne peut pas défiler plus
  const offCenter = (page: Page) =>
    page.evaluate(() => {
      const r = document.querySelector(".board-wrap")!.getBoundingClientRect();
      const top = document.querySelector<HTMLElement>(".topbar")!.offsetHeight;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ideal = window.scrollY + r.top - top - Math.max(8, (window.innerHeight - top - r.height) / 2);
      return Math.abs(window.scrollY - Math.min(max, Math.max(0, ideal)));
    });

  for (const [width, height] of [[1920, 1080], [1280, 600], [1024, 500], [800, 900]]) {
    for (const skip of [false, true]) {
      test(`${width}×${height}${skip ? ", carte passée tout de suite" : ""} : la grille est centrée`, async ({ page }) => {
        await page.setViewportSize({ width, height });
        await open(page, g1);
        await page.locator(".mystery .mystery-head").click();
        await page.keyboard.type(g1.mystery.answer);
        await page.keyboard.press("Enter");
        if (skip) {
          await expect(page.locator(".mystery.as-overlay")).toBeVisible();
          await page.keyboard.press("Escape");
        }
        await expect(page.locator(".deploy-wait")).toBeAttached();
        await expect(page.locator(".mystery.as-overlay")).toHaveCount(0, { timeout: 15_000 });
        await page.waitForTimeout(600); // un défilement doux aurait eu le temps de partir
        expect(await offCenter(page)).toBeLessThanOrEqual(2);
      });
    }
  }
});

test.describe("#9 Réglage « réduire les animations »", () => {
  test.use({ reducedMotion: "reduce" });

  test("grille complète jouable, sans effet par-dessus la grille, score immédiat", async ({ page }) => {
    await open(page, g1);
    const w = ordered(g1)[0];
    await solveWord(page, g1, w);
    await expect(page.locator(".fx-chip, .fx-spin")).toHaveCount(0);
    await expect(page.locator(".stats .stat strong").first()).toHaveText(String(50 + 10 * w.answer.length));
    await guessMystery(page, g1.mystery.answer);
    await expect(page.locator(".fx-pr")).toHaveCount(0);
    await expect(page.locator(".mystery .slots")).toContainText(g1.mystery.answer);
    for (const x of ordered(g1).slice(1)) await solveWord(page, g1, x);
    await expect(page.locator("dialog.end .end-count")).toHaveText("3/3", { timeout: 2000 });
  });
});

// Le calque d'effets ne doit jamais bloquer un clic sur la grille
test("les effets ne bloquent pas les clics sur les cases", async ({ page }) => {
  const [a, b] = ordered(g1);
  await open(page, g1);
  await solveWord(page, g1, a);
  await selectWord(page, g1, b);
  await cell(page, b.row, b.col).click();
  await expect(cell(page, b.row, b.col)).toHaveClass(/selected/);
});

// #144 Cases validées : l'icône git-merge de GitHub à la place du ✓ de la pipeline
const crossing = (g: typeof g1) => {
  const cellsOf = (w: (typeof g1.words)[number]) =>
    [...w.answer].map((_, i) => (w.dir === "across" ? `${w.row},${w.col + i}` : `${w.row + i},${w.col}`));
  for (const a of g.words.filter((w) => w.dir === "across"))
    for (const b of g.words.filter((w) => w.dir === "down")) {
      const shared = cellsOf(a).filter((k) => cellsOf(b).includes(k));
      if (shared.length) return { a, b, shared: shared[0], cells: new Set([...cellsOf(a), ...cellsOf(b)]) };
    }
  throw new Error("pas de mots croisés");
};

test.describe("#144 Icône merge sur les cases validées", () => {
  test("chaque case du mot reçoit l'icône, qui naît au centre puis reste dans le coin", async ({ page }) => {
    const w = ordered(g1)[0];
    await open(page, g1);
    await solveWord(page, g1, w);
    const icons = page.locator(".cell .mi");
    await expect(icons).toHaveCount(w.answer.length);
    await expect(page.locator(".cell .mi.born")).toHaveCount(w.answer.length); // animation en cours
    await expect(page.locator(".fx-tick")).toHaveCount(0); // plus de ✓ temporaire
    await expect(icons.first().locator("svg path")).toHaveAttribute("d", /^M5\.45 5\.154/); // git-merge d'Octicons
    expect(await icons.first().evaluate((el) => getComputedStyle(el).color)).toBe("rgb(137, 87, 229)"); // #8957e5
    // ordre du mot : chaque icône part après la précédente
    const delays = await icons.evaluateAll((els) => els.map((el) => parseInt((el as HTMLElement).style.getPropertyValue("--dl"))));
    for (let i = 1; i < delays.length; i++) expect(delays[i]).toBeGreaterThan(delays[i - 1]);
    // l'animation finie, les icônes restent dans le coin
    await expect(page.locator(".cell .mi.born")).toHaveCount(0);
    await expect(page.locator(".cell.fx-job")).toHaveCount(0);
    await expect(icons).toHaveCount(w.answer.length);
    const c = (await cell(page, w.row, w.col).boundingBox())!;
    const m = (await cell(page, w.row, w.col).locator(".mi").boundingBox())!;
    expect(m.width).toBeLessThan(c.width * 0.4);
    expect(m.x + m.width).toBeGreaterThan(c.x + c.width * 0.8); // en haut à droite
    expect(m.y).toBeLessThan(c.y + c.height * 0.2);
  });

  test("une case partagée par deux mots garde une seule icône", async ({ page }) => {
    const { a, b, shared, cells } = crossing(g1);
    await open(page, g1);
    await solveWord(page, g1, a);
    await solveWord(page, g1, b);
    const [r, c] = shared.split(",").map(Number);
    await expect(cell(page, r, c).locator(".mi")).toHaveCount(1);
    await expect(page.locator(".cell .mi")).toHaveCount(cells.size);
  });

  test("mot faux : pas d'icône, le ✗ et les marqueurs restent", async ({ page }) => {
    const w = ordered(g1)[0];
    await open(page, g1);
    await typeWord(page, g1, w, w.answer.slice(0, 2) + "Z" + w.answer.slice(3));
    await page.keyboard.press("Enter");
    await expect(page.locator(".fx-tick.ko")).toHaveText("✗");
    await expect(page.locator(".cell .mi")).toHaveCount(0);
    const w2 = ordered(g2)[0];
    await open(page, g2);
    await typeWord(page, g2, w2, "X".repeat(w2.answer.length));
    await page.keyboard.press("Enter");
    await expect(page.locator(".cf-mark.ours")).toBeVisible();
    await expect(page.locator(".cell .mi")).toHaveCount(0);
  });

  test("animations réduites : l'icône est directement dans le coin", async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem("merge-conflict:settings:v1", JSON.stringify({ reducedMotion: true })));
    const w = ordered(g1)[0];
    await open(page, g1);
    await solveWord(page, g1, w);
    await expect(page.locator(".cell .mi")).toHaveCount(w.answer.length);
    await expect(page.locator(".cell .mi.born")).toHaveCount(0);
  });
});

// #141 Merge final : sortie du git push dans un terminal, puis la PR est mergée
test.describe("#141 git push et merge de la PR", () => {
  const solveAll = async (page: import("@playwright/test").Page, g: typeof g1) => {
    for (const w of ordered(g)) await solveWord(page, g, w);
    await expect(page.locator(".mystery.pr-ready")).toBeVisible();
    await expect(page.locator(".cell.fx-goldon")).toHaveCount(0);
  };

  test("grille validée : terminal du push, puis Merge pull request pressé tout seul, sans rejouer les checks", async ({ page }) => {
    await open(page, g1);
    await solveAll(page, g1);
    const n = g1.mystery.answer.length;
    const waves = await page.locator(".cell.fx-wave").count();
    // le bouton « Merge pull request » se presse tout seul (le temps d'un instant)
    await page.evaluate(() => {
      new MutationObserver(() => {
        if (document.querySelector(".pr-mergebtn.press")) (window as unknown as { pressed: boolean }).pressed = true;
      }).observe(document.body, { subtree: true, attributes: true, attributeFilter: ["class"] });
    });
    await guessMystery(page, g1.mystery.answer);
    const term = page.locator(".mystery .push-term");
    await expect(term.locator(".pt-line").first()).toHaveText("$ git push origin feat/fondations");
    await expect(term).toContainText(`Enumerating objects: ${n}, done.`);
    await expect(term).toContainText(`Writing objects: 100% (${n}/${n})`);
    await expect(term).toContainText("To github.com:dev/merge-conflict.git");
    await expect(term.locator(".pt-line.ref")).toHaveText(/^\s+[0-9a-f]{7}\.\.[0-9a-f]{7}  feat\/fondations -> feat\/fondations$/);
    const pr = page.locator(".mystery .pr-head");
    await expect(pr.locator(".pr-mergebtn")).toHaveText("Merge pull request");
    await expect(pr.locator(".fx-pill")).toHaveText("Merged");
    expect(await page.evaluate(() => (window as unknown as { pressed?: boolean }).pressed)).toBe(true);
    await expect(pr.locator(".pr-mergebtn")).toHaveText("Pull request merged");
    // rien n'est rejoué : une seule PR, pas de nouvelle vague, pas de cases dorées rallumées
    await expect(page.locator(".pr-head")).toHaveCount(1);
    await expect(page.locator(".checks-banner")).toHaveCount(1);
    await expect(page.locator(".cell.fx-goldon, .cell.fx-gold")).toHaveCount(0);
    expect(await page.locator(".cell.fx-wave").count()).toBeLessThanOrEqual(waves);
    await expect(page.locator(".toast")).toBeHidden(); // le terminal remplace le message
  });

  test("trouvé tôt : la PR s'ouvre et se merge tout de suite, ses checks attendent la grille", async ({ page }) => {
    await open(page, g1);
    await guessMystery(page, g1.mystery.answer);
    const pr = page.locator(".mystery .pr-head");
    await expect(page.locator(".mystery .push-term")).toContainText("$ git push origin feat/fondations");
    await expect(pr).toContainText("Checks en attente : la grille n'est pas finie");
    await expect(pr.locator(".fx-pill")).toHaveText("Merged");
    await expect(pr).not.toContainText("lint · test · build");
    await expect(page.locator(".cell.fx-gold")).toHaveCount(0);
  });

  test("animations réduites : état final tout de suite", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await open(page, g1);
    await guessMystery(page, g1.mystery.answer);
    await expect(page.locator(".mystery .push-term")).toContainText("Writing objects: 100%", { timeout: 300 });
    await expect(page.locator(".mystery .push-term")).toContainText("feat/fondations -> feat/fondations", { timeout: 300 });
    await expect(page.locator(".mystery .pr-head .fx-pill")).toHaveText("Merged", { timeout: 300 });
  });
});
