import { readFileSync } from "node:fs";
import { join } from "node:path";
import YAML from "yaml";
import type { Page } from "@playwright/test";

// #214 Aides des tests du vrai ou faux : lire les affirmations d'une fiche, préparer la progression

export type Defi = { affirmation: string; reponse: "vrai" | "faux"; explication: string; phrase: string };

export function defisOf(theme: string, mot: string): Defi[] {
  const text = readFileSync(join(process.cwd(), "content", "fiches", theme, `${mot.toLowerCase()}.md`), "utf8");
  return YAML.parse(text.split("---")[1]).defis;
}

/** Texte affiché d'une affirmation (sans le Markdown). */
export const plain = (s: string) => s.replace(/`/g, "").replace(/\*\*/g, "");

/** La bonne (ou la mauvaise) réponse à l'affirmation affichée dans la fiche ouverte. */
export async function choiceFor(page: Page, theme: string, mot: string, right = true): Promise<{ label: "Vrai" | "Faux"; idx: number }> {
  const shown = (await page.locator(".defi-q").innerText()).replace(/\s+/g, " ");
  const defis = defisOf(theme, mot);
  const idx = defis.findIndex((d) => shown.includes(plain(d.affirmation).replace(/\s+/g, " ")));
  if (idx < 0) throw new Error(`affirmation introuvable : ${shown}`);
  const good = defis[idx].reponse === "vrai";
  return { label: good === right ? "Vrai" : "Faux", idx };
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
