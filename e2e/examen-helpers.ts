import { expect, type Page } from "@playwright/test";
import { everyGrid } from "./helpers";
import type { ExamGrid, ExamWord } from "../src/examcore";
import { thresholds } from "../src/careercore";

export const GRADES = ["Stagiaire", "Alternant·e", "Junior", "Développeur·se", "Confirmé·e", "Senior", "Expert·e", "Tech lead", "Référent·e technique", "Architecte", "Mentor", "CTO", "Core maintainer"];
/** #633 Les seuils suivent la taille du catalogue : une notion par mot des branches ouvertes, plus GIT (tutoriel). */
const CATALOGUE = new Set(everyGrid().flatMap((g) => [...g.words, g.mystery].map((w) => `${g.theme}/${w.answer}`))).size + 1;
export const AT = thresholds(CATALOGUE);
/** #781 Grilles à terminer après un refus, pour les 4 premiers examens. */
export const NEED = 2;

/** Les `n` premières notions du jeu, branche par branche. */
function notions(n: number): Record<string, string[]> {
  const out: Record<string, string[]> = {};
  const seen = new Set<string>();
  for (const g of everyGrid())
    for (const w of [...g.words, g.mystery]) {
      if (seen.size >= n) return out;
      if (seen.has(`${g.theme}/${w.answer}`)) continue;
      seen.add(`${g.theme}/${w.answer}`);
      (out[g.theme] ??= []).push(w.answer);
    }
  out.git.push("GIT"); // la seule notion sans grille : elle vient du tutoriel
  return out;
}

interface Seed {
  /** Grade visé (indice) : le joueur a le grade d'avant et les notions qu'il faut. */
  exam: number;
  refused?: { attempt: number; done: string[] };
  /** Notions en moins que le seuil. */
  missing?: number;
  /** Joueur d'avant les examens : la clé des refus n'existe pas encore. */
  before?: boolean;
  /** #659 Toutes les notions ont été prises dans le git log (mots révélés). */
  revealed?: boolean;
}

export async function seedExam(page: Page, { exam, refused, missing = 0, before, revealed }: Seed) {
  await page.addInitScript(
    ([unlocked, grade, exams, revealed]) => {
      sessionStorage.setItem("merge-conflict:intro-seen", "1");
      if (sessionStorage.getItem("seeded")) return;
      sessionStorage.setItem("seeded", "1");
      const set = (k: string, v: unknown) => localStorage.setItem(`merge-conflict:${k}`, typeof v === "string" ? v : JSON.stringify(v));
      set("notions:v1", unlocked);
      set("notions-read:v1", unlocked);
      set("grade-seen:v2", String(grade));
      if (exams) set("exams:v1", exams);
      if (revealed) set("word-history:v1", Object.fromEntries(Object.entries(unlocked).flatMap(([t, words]) => words.map((w) => [`${t}:${w}`, { last: null, how: "revealed", seen: 1, errors: 0 }]))));
    },
    [notions(AT[exam] - missing), exam - 1, before ? null : refused ? { [exam]: refused } : {}, revealed ?? false] as const,
  );
}

export const exam = {
  star: (page: Page, i: number) => page.getByRole("button", { name: `Tenter l'examen ${GRADES[i]}` }).and(page.locator("button:not(.cb-exam)")),
  resume: (page: Page) => page.getByRole("button", { name: /^Reprendre l'examen/ }).and(page.locator("button:not(.cb-exam)")),
  card: (page: Page) => page.locator(".exam-ov [role=dialog]"),
  /** L'écran de réussite : la ligne de carrière où le boss explose. */
  passed: (page: Page) => page.getByRole("dialog", { name: /^Examen réussi, tu passes / }),
};

/** La grille fabriquée, lue dans la partie en pause. */
export const examGrid = (page: Page, i: number): Promise<ExamGrid> =>
  page.evaluate((id) => JSON.parse(localStorage.getItem("merge-conflict:grid-saves:v1")!)[id].grid, `exam:${i}`);

export const stored = (page: Page, key: string) => page.evaluate((k) => JSON.parse(localStorage.getItem(`merge-conflict:${k}`) ?? "null"), key);

/** Ouvre l'examen et attend la fin du compte à rebours. */
export async function startExam(page: Page, i: number): Promise<ExamGrid> {
  await page.goto("./#/examen");
  await playable(page);
  return examGrid(page, i);
}

export async function playable(page: Page) {
  await expect(page.locator(".game.exam")).toBeVisible();
  await expect(page.locator(".exam-cd")).toHaveCount(0);
}

/** Tape un mot à sa place, sans le valider. */
export async function write(page: Page, w: ExamWord, text = w.answer) {
  const first = page.locator(`.cell[data-r="${w.row}"][data-c="${w.col}"]`);
  // un deuxième appui sur la case change de sens
  await expect(async () => {
    await first.click();
    const next = page.locator(`.cell[data-r="${w.row + (w.dir === "down" ? 1 : 0)}"][data-c="${w.col + (w.dir === "across" ? 1 : 0)}"]`);
    await expect(next).toHaveClass(/in-word/, { timeout: 200 });
    await expect(first).toHaveClass(/selected/, { timeout: 200 });
  }).toPass();
  await page.keyboard.type(text);
}

/** Validé avec Entrée. */
export async function commit(page: Page, w: ExamWord, text?: string) {
  await write(page, w, text);
  await page.keyboard.press("Enter");
}

/** Un mot faux de la bonne longueur. */
export const wrong = (w: ExamWord, letter = "Z") => letter.repeat(w.answer.length);

export async function solveAll(page: Page, g: ExamGrid) {
  for (const w of g.words) await commit(page, w);
}

/** Maintient « git merge --abort ». */
export async function holdAbort(page: Page) {
  const b = page.locator("button.abort");
  const box = (await b.boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await expect(page.locator(".abort-msg")).toContainText("examen refusé");
  await page.mouse.up();
}

/** Rien ne dépasse de l'écran en largeur. */
export const noSideScroll = (page: Page) => expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
