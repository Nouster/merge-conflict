import { expect, type Page } from "@playwright/test";
import type { Word } from "../src/types";
import { cell, loadGrid, open, ordered, selectWord, typeWord } from "./helpers";

const at = (w: Word, i: number) => [w.row + (w.dir === "down" ? i : 0), w.col + (w.dir === "across" ? i : 0)] as const;
const keys = (w: Word) => [...w.answer].map((_, i) => at(w, i).join(","));
const name = (w: Word) => `Mot ${w.number} ${w.dir === "down" ? "vertical" : "horizontal"}`;
const shown = (w: Word) => w.clue.replace(/`/g, "");

// #652 Des lettres sont posées au départ : le curseur va à la première case restée vide
async function firstFree(page: Page, w: Word) {
  for (let i = 0; i < w.answer.length; i++)
    if (!(await cell(page, ...at(w, i)).getAttribute("class"))!.includes("given")) return at(w, i);
  throw new Error(`${w.answer} : aucune case libre`);
}

export async function checkSense(page: Page) {
  const g = loadGrid("git", 1);
  const words = ordered(g);
  const count = new Map<string, number>();
  for (const k of words.flatMap(keys)) count.set(k, (count.get(k) ?? 0) + 1);
  const lone = (w: Word) => keys(w).findIndex((k) => count.get(k) === 1);
  // Un croisement ailleurs qu'en première case du mot vertical, pour voir le curseur bouger
  const across = words.find((a) => a.dir === "across" && words.some((d) => d.dir === "down" && keys(d).slice(1).some((k) => keys(a).slice(1).includes(k))) && lone(a) >= 0)!;
  const down = words.find((d) => d.dir === "down" && keys(d).slice(1).some((k) => keys(across).slice(1).includes(k)))!;
  const cross = keys(down).slice(1).find((k) => keys(across).slice(1).includes(k))!.split(",").map(Number) as [number, number];

  await open(page, g);
  await selectWord(page, g, across);
  await cell(page, ...cross).click();
  const bar = page.locator(".clue-text");
  const group = bar.getByRole("group", { name: "Sens de lecture" });
  const a = group.getByRole("button", { name: name(across) });
  const d = group.getByRole("button", { name: name(down) });
  await expect(group.getByRole("button")).toHaveCount(2);
  await expect(group.getByRole("button").first()).toHaveAccessibleName(name(across));
  await expect(a).toHaveAttribute("aria-pressed", "true");
  await expect(d).toHaveAttribute("aria-pressed", "false");
  for (const b of [a, d]) expect((await b.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  // La zone tactile dépasse bien vers l'extérieur à l'extérieur
  for (const [b, side] of [[a, -1], [d, 1]] as const) {
    const r = (await b.boundingBox())!;
    const x = side < 0 ? r.x - 3 : r.x + r.width + 8;
    expect(await b.evaluate((el, p) => document.elementFromPoint(p[0], p[1]) === el, [x, r.y + r.height / 2])).toBe(true);
  }

  // Toucher l'autre numéro : sa définition, curseur sur sa première case vide
  await d.click();
  await expect(bar).toContainText(shown(down));
  await expect(d).toHaveAttribute("aria-pressed", "true");
  await expect(cell(page, ...(await firstFree(page, down)))).toHaveClass(/selected/);
  // La paire reste, même sur une case simple, et permet de revenir
  await expect(group.getByRole("button")).toHaveCount(2);
  await a.click();
  await expect(a).toHaveAttribute("aria-pressed", "true");
  await expect(cell(page, ...(await firstFree(page, across)))).toHaveClass(/selected/);

  // Un toucher sur la grille l'oublie : case simple, numéro seul
  await cell(page, ...at(across, lone(across))).click();
  await expect(group).toHaveCount(0);
  await expect(bar.locator(".n")).toHaveText(`${across.number}→`);

  // Les flèches ‹ › aussi
  await cell(page, ...cross).click();
  await d.click();
  await page.getByRole("button", { name: "Définition suivante" }).click();
  await expect(bar).not.toContainText(shown(down));

  // Deuxième toucher sur un croisement : change toujours de sens
  await cell(page, ...cross).click();
  const before = await a.getAttribute("aria-pressed");
  await cell(page, ...cross).click();
  await expect(a).toHaveAttribute("aria-pressed", before === "true" ? "false" : "true");

  // Mot validé : toucher son numéro le sélectionne sans rouvrir « Le savais-tu ? »
  await typeWord(page, g, across);
  await page.keyboard.press("Enter");
  await typeWord(page, g, down);
  await page.keyboard.press("Enter");
  const fact = page.locator(".fact h3, .fact-title").first();
  await expect(fact).toContainText(down.answer);
  await selectWord(page, g, words.find((w) => w !== across && w !== down && !keys(w).includes(cross.join(",")))!);
  await selectWord(page, g, down);
  await cell(page, ...cross).click();
  await expect(a).toBeVisible();
  const title = await fact.textContent();
  const other = title!.includes(across.answer) ? d : a;
  await other.click();
  await expect(other).toHaveAttribute("aria-pressed", "true");
  await expect(fact).toHaveText(title!);
}
