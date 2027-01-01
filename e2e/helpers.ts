import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { expect, type Page } from "@playwright/test";
import type { Grid, Word } from "../src/types";
import { pickHoles } from "../src/holecore";

const gridDir = join(process.cwd(), "src", "grids");

/** Branches ouvertes aux joueurs : les tests couvrent automatiquement chacune d'elles. */
export const openThemes = (): string[] =>
  (JSON.parse(readFileSync(join(process.cwd(), "src", "branches.json"), "utf8")) as { id: string; available: boolean }[])
    .filter((t) => t.available)
    .map((t) => t.id);

/** Grilles jouables : celles des branches ouvertes. Le jeu ne montre que la grille 1 de chaque niveau (#260) : les grilles suivantes n'ont pas encore d'écran. */
export const allGrids = (): Grid[] =>
  readdirSync(gridDir)
    .filter((f) => f.endsWith(".json"))
    .map((f) => JSON.parse(readFileSync(join(gridDir, f), "utf8")) as Grid)
    .filter((g) => openThemes().includes(g.theme) && (g.grid ?? 1) === 1);

/** #262 Branches dont chaque niveau n'a qu'une grille : leur accueil reste une ligne par niveau (les autres se dépliées en sous-branche). */
export const singleGridThemes = (): string[] =>
  openThemes().filter((t) => !allGridsEvery().some((g) => g.theme === t && (g.grid ?? 1) > 1));
const allGridsEvery = (): Grid[] =>
  readdirSync(gridDir)
    .filter((f) => f.endsWith(".json"))
    .map((f) => JSON.parse(readFileSync(join(gridDir, f), "utf8")) as Grid);

/** #491 Toutes les grilles des branches ouvertes, dans l'ordre de l'accueil. */
export const everyGrid = (): Grid[] =>
  openThemes().flatMap((t) => allGridsEvery().filter((g) => g.theme === t).sort((a, b) => a.level - b.level || (a.grid ?? 1) - (b.grid ?? 1)));

/** #262 Les identifiants des grilles d'un niveau (poo-1, poo-1-2, …). */
export const levelIds = (theme: string, level: number): string[] =>
  allGridsEvery().filter((g) => g.theme === theme && g.level === level).sort((a, b) => (a.grid ?? 1) - (b.grid ?? 1)).map((g) => g.id);

/** Nombre total de fiches notions des branches ouvertes. */
export const ficheCount = (): number =>
  openThemes().reduce((n, t) => n + readdirSync(join(process.cwd(), "content", "fiches", t)).filter((f) => f.endsWith(".md")).length, 0);

export const loadGrid = (theme: string, level: number): Grid =>
  JSON.parse(readFileSync(join(gridDir, `${theme}-${level}.json`), "utf8")) as Grid;

/** #262 La grille k d'un niveau (poo-2-3) ; la grille 1 s'appelle poo-2. */
export const loadGridK = (theme: string, level: number, k: number): Grid =>
  JSON.parse(readFileSync(join(gridDir, k > 1 ? `${theme}-${level}-${k}.json` : `${theme}-${level}.json`), "utf8")) as Grid;

/** Mots dans l'ordre de la liste des définitions (horizontal puis vertical). */
export const ordered = (g: Grid): Word[] =>
  [...g.words].sort((a, b) => (a.dir === b.dir ? a.number - b.number : a.dir === "across" ? -1 : 1));

/** Ordre de jeu : la liste des indices. */
export const playable = ordered;

/** Premier mot sans lettre de départ (#652) ni case dorée (qui a son propre son) : pour compter les frappes ou placer une faute à une case précise. */
export const unaided = (g: Grid): Word => unaidedAll(g)[0];
export const unaidedAll = (g: Grid): Word[] => {
  const busy = new Set([...pickHoles(g).cells, ...g.mystery.cells.map((c) => c.join())]);
  return ordered(g).filter((w) => ![...w.answer].some((_, i) => busy.has(w.dir === "across" ? `${w.row},${w.col + i}` : `${w.row + i},${w.col}`)));
};

export async function open(page: Page, g: Grid) {
  await page.goto(`./#/${g.theme}/${g.level}${(g.grid ?? 1) > 1 ? `/${g.grid}` : ""}`); // #288 grille k d'un niveau : #/poo/1/2
  await expect(page.locator(".grid")).toBeVisible();
}

export const cell = (page: Page, r: number, c: number) =>
  page.locator(`.cell[data-r="${r}"][data-c="${c}"]`);

/** Sélectionne un mot et place le curseur sur sa première case. */
export async function selectWord(page: Page, g: Grid, w: Word) {
  const idx = ordered(g).indexOf(w);
  // Au doigt les listes sont masquées : on déclenche la sélection sans passer par l'affichage
  const li = page.locator(".clue-list li").nth(idx);
  if (await li.isVisible()) await li.click();
  else await li.dispatchEvent("click");
  const first = cell(page, w.row, w.col);
  if (!(await first.evaluate((el) => el.classList.contains("selected")))) await first.click();
}

export async function typeWord(page: Page, g: Grid, w: Word, text = w.answer) {
  await selectWord(page, g, w);
  await page.keyboard.type(text);
}

/** Tape le mot et le valide avec Entrée (commit du mot, à tous les niveaux). */
export async function solveWord(page: Page, g: Grid, w: Word) {
  await typeWord(page, g, w);
  await page.keyboard.press("Enter");
}

/** #671 ◆ en main, dans la jauge du haut. */
export const gems = (page: Page) => page.locator(".hc-tok .gems i.on");

/** #443 Une aide du panneau « Debug ◆ ». */
export async function joker(page: Page, name: "Lettre" | "Linter" | "Mot") {
  await page.locator(".dbg-btn").click();
  await page.locator(".dbg-item", { hasText: name }).click();
}

/** #457 Ouvre la saisie du merge final (déjà ouverte toute seule quand la grille est validée). */
export async function openMerge(page: Page) {
  const bar = page.locator(".merge-bar");
  // Grille validée : la saisie peut s'ouvrir toute seule entre la vérification et le clic, d'où le nouvel essai
  await expect(async () => {
    if (!(await bar.isVisible())) await page.locator(".merge-chip").click({ timeout: 1000 });
    await expect(bar).toBeVisible({ timeout: 1000 });
  }).toPass();
}

/** #732 Tape le mot à trous : seules les cases sans lettre dorée déjà posée. */
export async function typeGaps(page: Page, answer: string) {
  const given = await page.locator(".merge-bar .slot").evaluateAll((els) => els.map((e) => e.classList.contains("given")));
  await page.keyboard.type([...answer].filter((_, i) => !given[i]).join(""));
}

/** #723 Presse « Merge pull request » (un appui dans les 600 premières ms est ignoré). */
export async function pressMerge(page: Page) {
  const go = page.locator(".pr-go"), enabled = page.locator(".pr-go:enabled");
  let pressed = false;
  await expect(async () => {
    if (pressed && !(await enabled.count())) return; // machine lente : l'appui d'avant a compté après les 100 ms
    await go.click({ timeout: 1000 });
    pressed = true;
    // Animations réduites : la carte part tout de suite
    await expect(enabled).toHaveCount(0, { timeout: 100 });
  }).toPass({ timeout: 40_000 }); // grille validée : la carte arrive après la vague et les cascades
}

/**
 * Propose un merge final avec les touches du jeu ; après un refus, revient à la grille. Accepté, presse « Merge pull request » (#723).
 * Grille déjà validée (#732) : la carte s'ouvre seule, il ne reste qu'à presser. Trouvé avant la fin, attend que la main revienne (`wait: false` : non).
 */
export async function guessMystery(page: Page, answer: string, { wait = true } = {}) {
  await expect(page.locator(".clue-list li").first()).toBeAttached(); // grille affichée
  const solved = await page.locator(".clue-list li:not(.done)").count() === 0;
  if (!solved) {
    await openMerge(page);
    await typeGaps(page, answer);
    await page.keyboard.press("Enter");
    const back = page.getByRole("button", { name: "Retour à la grille" });
    if (await back.isVisible()) return back.click();
  }
  await pressMerge(page);
  if (wait && !solved) await expect(page.locator("html")).not.toHaveClass(/merge-cine/, { timeout: 15_000 });
}

/** Score affiché une fois son animation terminée (il défile jusqu'à sa vraie valeur). */
export async function score(page: Page) {
  const el = page.locator(".stats .stat strong").first();
  await expect
    .poll(async () => (await el.innerText()).replace(/\s/g, "") === (await el.getAttribute("data-target")), { timeout: 8000 })
    .toBe(true);
  return Number((await el.innerText()).replace(/\s/g, ""));
}

export const stat = async (page: Page, name: "score" | "erreurs") => {
  const text = await page.locator(".stats").innerText();
  // #203 sur téléphone, « erreurs » devient « ✗ »
  const m = text.match(new RegExp(`${name === "erreurs" ? "(?:erreurs|✗)" : name}\\s+(-?\\d+(?:\u202f\\d{3})*)`));
  return m ? Number(m[1].replace(/\s/g, "")) : NaN;
};

/** #818 « réponses en anglais » déjà dit : il ne retient ni les bulles ni « Encore 2 mots ». */
export const langSeen = (page: Page) => page.addInitScript(() => localStorage.setItem("merge-conflict:lang-hint:v1", "1"));
