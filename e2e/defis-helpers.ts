import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import YAML from "yaml";
import { expect, type Page } from "@playwright/test";

// #214 #562 Aides des tests du QCM des notions : retrouver la bonne réponse, préparer la progression

type Word = { answer: string; clue: string; alt?: string[] };

/** La définition attendue de chaque mot d'une branche : la seconde (`alt`) quand elle existe, sinon l'indice. */
export function definitionsOf(theme: string): Map<string, string> {
  const dir = join(process.cwd(), "src", "grids");
  const grids = readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .map((f) => JSON.parse(readFileSync(join(dir, f), "utf8")) as { theme: string; level: number; grid?: number; words: Word[]; mystery: Word })
    .filter((g) => g.theme === theme)
    .sort((a, b) => a.level - b.level || (a.grid ?? 1) - (b.grid ?? 1));
  const words = grids.flatMap((g) => [...g.words, g.mystery]);
  const out = new Map<string, string>();
  for (const w of words) {
    const alt = w.alt?.find((a) => a.trim());
    if (alt && !out.has(w.answer)) out.set(w.answer, alt);
  }
  for (const w of words) if (!out.has(w.answer)) out.set(w.answer, w.clue);
  return out;
}

export const titleOf = (theme: string, mot: string) =>
  YAML.parse(readFileSync(join(process.cwd(), "content", "fiches", theme, `${mot.toLowerCase()}.md`), "utf8").split("---")[1]).titre as string;

/** Texte affiché (sans le Markdown, espaces repliés). */
const flat = (t: string) => t.replace(/`/g, "").replace(/\s+/g, " ").trim();

/** La notion demandée par la question affichée, parmi les notions trouvées `mots`. */
export async function askedMot(page: Page, theme: string, mots: string[]): Promise<string> {
  await expect(page.locator('.np-qcm[aria-disabled="false"]')).toHaveCount(4);
  const shown = flat(await page.locator(".np-clue").innerText());
  const defs = definitionsOf(theme);
  const choices = await page.locator(".np-qcm").evaluateAll((all) => all.map((b) => (b as HTMLElement).dataset.mot!));
  const mot = mots.find((m) => choices.includes(m) && flat(defs.get(m) ?? "") === shown);
  if (!mot) throw new Error(`définition introuvable : ${shown}`);
  return mot;
}

/** Répond juste ou faux à la question du pipeline ; renvoie le nom de la notion demandée. */
export async function answerQuestion(page: Page, theme: string, mots: string[], right: boolean): Promise<string> {
  const mot = await askedMot(page, theme, mots);
  await page.locator(right ? `.np-qcm[data-mot="${mot}"]` : `.np-qcm:not([data-mot="${mot}"])`).first().click();
  return titleOf(theme, mot);
}

/** Notions débloquées (et état du test) au premier chargement. */
export const seed = (page: Page, unlocked: Record<string, string[]>, defis?: object) =>
  page.addInitScript(
    ([u, d]) => {
      if (sessionStorage.getItem("seeded")) return;
      sessionStorage.setItem("seeded", "1");
      sessionStorage.setItem("merge-conflict:intro-seen", "1");
      localStorage.setItem("merge-conflict:notions:v1", JSON.stringify(u));
      localStorage.setItem("merge-conflict:notions-branch", Object.keys(u)[0]);
      if (d) localStorage.setItem("merge-conflict:defis:v1", JSON.stringify(d));
    },
    [unlocked, defis ?? null] as const,
  );
