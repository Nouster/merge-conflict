import { readFileSync } from "node:fs";
import { join } from "node:path";
import YAML from "yaml";
import { expect, type Page } from "@playwright/test";

// #214 Aides des tests du vrai ou faux : lire les affirmations d'une fiche, préparer la progression

export type Defi = { affirmation: string; reponse: "vrai" | "faux"; explication: string; phrase: string };

export function defisOf(theme: string, mot: string): Defi[] {
  const text = readFileSync(join(process.cwd(), "content", "fiches", theme, `${mot.toLowerCase()}.md`), "utf8");
  return YAML.parse(text.split("---")[1]).defis;
}

/** Texte affiché d'une affirmation (sans le Markdown). */
export const plain = (s: string) => s.replace(/`/g, "").replace(/\*\*/g, "");

/** Répond juste ou faux à la question du pipeline ; renvoie le nom de la notion et l'affirmation montrée. */
export async function answerQuestion(page: Page, theme: string, mots: string[], right: boolean): Promise<string> {
  await expect(page.locator(".np-vf")).toBeVisible();
  const flat = (t: string) => plain(t).replace(/\s+/g, " ");
  const shown = flat(await page.locator(".np-q p").innerText());
  const d = mots.flatMap((m) => defisOf(theme, m)).find((x) => shown.includes(flat(x.affirmation)));
  if (!d) throw new Error(`affirmation introuvable : ${shown}`);
  const title = await page.locator(".np-q h2").innerText();
  await page.getByRole("button", { name: (d.reponse === "vrai") === right ? "Vrai" : "Faux", exact: true }).click();
  return title;
}

/** Notions débloquées (et état du vrai ou faux) au premier chargement. */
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
