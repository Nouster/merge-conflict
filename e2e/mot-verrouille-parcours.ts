// #601 #602 Mot verrouillé (docs/mot-verrouille.md) : parcours communs à l'ordinateur et au téléphone
import { expect, test, type Page } from "@playwright/test";
import { cell, everyGrid, loadGridK, open, ordered, stat } from "./helpers";
import type { Grid, Word } from "../src/types";

const locked = (g: Grid) => g.words[g.lock!.word];
const keys = (g: Grid) => g.lock!.keys.map((i) => g.words[i]);
const cellsOf = (w: Word) => [...w.answer].map((_, i) => (w.dir === "across" ? [w.row, w.col + i] : [w.row + i, w.col]) as [number, number]);
const plate = (page: Page) => page.locator(".lw-plate");
const keyButtons = (page: Page) => page.locator(".lw-key");
const live = (page: Page) => page.locator(".game > .sr-only[aria-live]");
const joker = async (page: Page, name: string) => {
  await page.locator(".dbg-btn").click();
  await page.locator(".dbg-item", { hasText: name }).click();
};

/** Sélectionne un mot par sa définition (même cachée sous le clavier du téléphone). */
async function select(page: Page, g: Grid, w: Word) {
  await page.locator(".clue-list li").nth(ordered(g).indexOf(w)).dispatchEvent("click");
}

async function write(page: Page, g: Grid, w: Word) {
  await select(page, g, w);
  const first = cell(page, w.row, w.col);
  if (!(await first.evaluate((el) => el.classList.contains("selected")))) await first.dispatchEvent("click");
  await page.keyboard.type(w.answer);
}

async function solve(page: Page, g: Grid, w: Word) {
  await write(page, g, w);
  await page.keyboard.press("Enter");
}

/** Note les éléments « lw-… » ajoutés à la page : certains ne durent qu'un instant. */
const watch = (page: Page) =>
  page.evaluate(() => {
    const seen: string[] = ((window as unknown as { seen: string[] }).seen = []);
    new MutationObserver((list) => list.forEach((m) => m.addedNodes.forEach((n) => n instanceof Element && seen.push(...n.classList)))).observe(document.body, { childList: true, subtree: true });
  });
const seen = (page: Page, cls: string) => page.evaluate((c) => (window as unknown as { seen: string[] }).seen.filter((x) => x === c).length, cls);

/** L'élément tient entre la barre du haut et le clavier fixe. */
const inView = (page: Page, selector: string) =>
  page.evaluate((s) => {
    const r = document.querySelector(s)!.getBoundingClientRect(), typing = document.querySelector(".typing")!;
    const bottom = getComputedStyle(typing).position === "fixed" ? typing.getBoundingClientRect().top : innerHeight;
    return r.top >= document.querySelector(".topbar")!.getBoundingClientRect().bottom && r.bottom <= bottom;
  }, selector);
const plateInView = (page: Page) => inView(page, ".cf-frame");

export function lockTests({ phone }: { phone: boolean }) {
  const two = loadGridK("git", 1, 3), three = loadGridK("git", 1, 5);

  test.beforeEach(({ page }) =>
    page.addInitScript(() => {
      sessionStorage.setItem("merge-conflict:intro-seen", "1");
      localStorage.setItem("merge-conflict:onboarding:v1", JSON.stringify({ init: "done", hintsOff: true, tips: [], met: [], read: [] }));
    }),
  );

  for (const g of [two, three])
    test(`${keys(g).length} mots clés : le mot se libère au dernier, sans changer la sélection, et « ✓ resolved » attend qu'il soit trouvé`, async ({ page }) => {
      const n = keys(g).length;
      await open(page, g);
      await watch(page);
      await expect(plate(page)).toBeVisible();
      await expect(page.locator(".cf-mark")).toHaveText(["<<<<<<< HEAD", ">>>>>>> main"]);
      const clue = page.locator(".clue-list li").nth(ordered(g).indexOf(locked(g)));
      await expect(clue).toContainText("verrouillé");

      await select(page, g, locked(g));
      await expect(page.locator(".clue-text")).toContainText(phone && n === 3 ? "Trouve" : "Conflit : trouve");
      await expect(keyButtons(page)).toHaveCount(n);
      for (const b of await keyButtons(page).all()) expect((await b.boundingBox())!.height).toBeGreaterThanOrEqual(48);
      await expect(page.locator(".cell.lw-a").first()).toBeVisible();
      await keyButtons(page).first().click(); // le bouton mène au mot clé
      await expect(cell(page, keys(g)[0].row, keys(g)[0].col)).toHaveClass(/selected|in-word/);
      await expect(keyButtons(page)).toHaveCount(0);

      for (const [i, w] of keys(g).entries()) {
        await expect(clue).toContainText("verrouillé");
        await solve(page, g, w);
        await expect(live(page)).toContainText(i === n - 1 ? "est libre" : "Le conflit");
      }
      // Accessible dès la validation, avant la fin de l'animation ; la sélection n'a pas bougé
      await expect(clue).not.toContainText("verrouillé");
      const last = keys(g)[n - 1];
      expect(await page.locator(".cell.in-word").count()).toBe(last.answer.length);
      await expect(cell(page, last.row, last.col)).toHaveClass(/in-word/);
      await expect(plate(page)).toHaveCount(0);
      await expect(page.locator(".cf-frame, .cf-mark, .lw-layer")).toHaveCount(0);
      expect(await seen(page, "lw-done")).toBe(0);
      await expect(page.locator(".toast")).toBeHidden();

      // Hors cascade : ni pastille ni explosion sur le mot libéré
      await select(page, g, locked(g));
      await page.waitForTimeout(300);
      await expect(page.locator(".cx-tag")).toHaveCount(0);
      await solve(page, g, locked(g));
      await expect(clue).toHaveClass(/done/);
      await expect.poll(() => seen(page, "lw-done")).toBe(1);
      expect(await seen(page, "lw-join")).toBe(2);
      await expect(page.locator(".lw-done, .lw-join")).toHaveCount(0);
      expect(await stat(page, "erreurs")).toBe(0);
    });

  test("trouvé avant la fin de l'explosion : tout s'arrête proprement", async ({ page }) => {
    await open(page, two);
    for (const w of [...keys(two), locked(two)]) await solve(page, two, w);
    await expect(plate(page)).toHaveCount(0);
    await expect(page.locator(".lw-layer, .lw-free, .cf-frame")).toHaveCount(0);
    await expect(page.locator(".clue-list li.done")).toHaveCount(keys(two).length + 1);
  });

  test("verrouillé : écrire, valider et Debug sont refusés sans rien coûter", async ({ page }) => {
    await open(page, two);
    await solve(page, two, keys(two)[0]);
    const combo = await page.locator(".combo-val").innerText(), tokens = await page.locator(".hc-tok").innerText();
    await select(page, two, locked(two));
    await page.keyboard.type(locked(two).answer);
    await page.keyboard.press("Enter");
    await page.keyboard.press("Backspace");
    await joker(page, "Lettre");
    await joker(page, "Mot");
    await expect(live(page)).toContainText("Mot en conflit");
    const filled = await Promise.all(cellsOf(locked(two)).map(([r, c]) => cell(page, r, c).locator(".letter").innerText()));
    expect(filled.filter(Boolean)).toHaveLength(1); // seulement le croisement trouvé
    expect(await stat(page, "erreurs")).toBe(0);
    expect(await page.locator(".combo-val").innerText()).toBe(combo);
    expect(await page.locator(".hc-tok").innerText()).toBe(tokens);
    await expect(page.locator(".conflict-log")).toHaveCount(0);
    await expect(keyButtons(page).first()).toContainText("✓");
  });

  test("partie reprise : l'avancement revient sans rejouer l'animation", async ({ page }) => {
    await open(page, three);
    await solve(page, three, keys(three)[0]);
    await page.reload();
    await expect(plate(page)).toBeVisible();
    await watch(page);
    await select(page, three, locked(three));
    await expect(page.locator(".lw-key.ok")).toHaveCount(1);
    for (const w of keys(three).slice(1)) await solve(page, three, w);
    await expect(plate(page)).toHaveCount(0);
    await page.reload();
    await expect(page.locator(".grid")).toBeVisible();
    await expect(page.locator(".lw-plate, .cf-frame, .lw-clue")).toHaveCount(0);
    await solve(page, three, locked(three));
    await expect(page.locator(".clue-list li.done")).toHaveCount(4);
  });

  test("libéré puis faux : le conflit habituel, compté comme une erreur", async ({ page }) => {
    await open(page, two);
    for (const w of keys(two)) await solve(page, two, w);
    await select(page, two, locked(two));
    const free = cellsOf(locked(two)).filter(([r, c]) => !keys(two).some((w) => cellsOf(w).some(([a, b]) => a === r && b === c)));
    for (const [r, c] of free) {
      await cell(page, r, c).dispatchEvent("click");
      await page.keyboard.type("Z");
    }
    await page.keyboard.press("Enter");
    expect(await stat(page, "erreurs")).toBe(1);
    await expect(plate(page)).toHaveCount(0);
    await expect(page.locator(".cf-frame")).toHaveCount(1);
  });

  test("grilles 1 et 2 : aucun mot verrouillé", async ({ page }) => {
    for (const k of [1, 2]) {
      await open(page, loadGridK("git", 1, k));
      await expect(page.locator(".lw-plate, .lw-clue")).toHaveCount(0);
    }
  });

  test("animations réduites : la barre change sans mouvement, puis disparaît", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await open(page, two);
    await watch(page);
    for (const w of keys(two)) await solve(page, two, w);
    await expect(plate(page)).toHaveCount(0);
    expect(await seen(page, "lw-layer")).toBe(0);
    await solve(page, two, locked(two));
    await expect(page.locator(".lw-done")).toBeVisible();
    expect(await seen(page, "lw-join")).toBe(0);
    await expect(page.locator(".lw-done")).toHaveCount(0);
  });

  test("une cascade de 4 mots reste entière dans une grille à mot verrouillé", async ({ page }) => {
    const crossing = (g: Grid, w: Word) => g.words.filter((x) => x !== w && cellsOf(x).some(([r, c]) => cellsOf(w).some(([a, b]) => a === r && b === c)));
    const found = everyGrid().filter((g) => g.lock).flatMap((g) => g.words.map((w) => ({ g, w, by: crossing(g, w) }))).find((x) => x.by.length === 4)!;
    await open(page, found.g);
    for (const w of found.by) await solve(page, found.g, w);
    await watch(page);
    await solve(page, found.g, found.w);
    await expect.poll(() => seen(page, "cx-stamp"), { timeout: 15_000 }).toBe(1);
    await expect(live(page)).toContainText("Merge de 4 commits");
  });

  // #602 L'habillage suit la puce Cascade du Setup
  for (const u of ["prod", "os98", "zero", "kernel", "silicium", "reseau", "ia", "quantique"])
    test(`univers ${u} : son objet couvre le mot, puis se rompt au dernier mot clé`, async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));
      await page.addInitScript((v) => localStorage.setItem("merge-conflict:setup:v1", JSON.stringify({ owned: { [`cascade-${v}`]: 1 }, plugged: { cascade: { v, at: 1 } } })), u);
      await open(page, three);
      await watch(page);
      await expect(plate(page)).toHaveAttribute("data-world", u);
      const drawn = () => plate(page).evaluate((c: HTMLCanvasElement) => c.toDataURL());
      const views = [await drawn()];
      await select(page, three, locked(three));
      await page.keyboard.type("A");
      expect(await seen(page, "lw-note")).toBe(u === "kernel" ? 1 : 0);
      for (const w of keys(three).slice(0, -1)) {
        await solve(page, three, w);
        await page.waitForTimeout(2000);
        views.push(await drawn());
      }
      expect(new Set(views).size, "un état par étape").toBe(3);
      await solve(page, three, keys(three)[2]);
      await expect(plate(page)).toHaveCount(0);
      await expect(page.locator(".lw-layer, .cf-frame, .lw-note")).toHaveCount(0);
      expect(await seen(page, "lw-layer")).toBe(1);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
      expect(errors).toEqual([]);
    });

  if (!phone) return;

  /** Écrit le premier mot clé sans le valider, la barre cachée hors de l'écran. */
  async function hidden(page: Page) {
    await page.setViewportSize({ width: 390, height: 560 });
    await open(page, three);
    await write(page, three, keys(three)[0]);
    await page.locator(".game").evaluate((el) => (el.scrollTop = el.scrollHeight));
    expect(await plateInView(page)).toBe(false);
  }
  const enter = () => document.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true, cancelable: true }));

  test("petit téléphone : la barre revient à l'écran, et la vue suit la case active dès qu'on écrit", async ({ page }) => {
    await hidden(page);
    await page.evaluate(enter);
    await expect.poll(() => plateInView(page)).toBe(true);
    await page.waitForTimeout(1500);
    expect(await plateInView(page), "aucun retour programmé").toBe(true);
    await page.locator(".game").evaluate((el) => (el.scrollTop = el.scrollHeight));
    await page.keyboard.press("Tab");
    expect(await inView(page, ".cell.selected"), "la case active revient dès que le joueur choisit").toBe(true);
  });

  test("petit téléphone : un toucher arrête le défilement", async ({ page }) => {
    await hidden(page);
    const [start, stop, later] = await page.evaluate(async (run) => {
      const box = document.querySelector(".game")!, wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
      const start = box.scrollTop;
      (0, eval)(`(${run})()`);
      for (let i = 0; i < 60 && box.scrollTop === start; i++) await new Promise(requestAnimationFrame);
      dispatchEvent(new PointerEvent("pointerdown"));
      const stop = box.scrollTop;
      await wait(600);
      return [start, stop, box.scrollTop];
    }, enter.toString());
    expect(stop).not.toBe(start);
    expect(later).toBe(stop);
    expect(await plateInView(page)).toBe(false);
  });
}
