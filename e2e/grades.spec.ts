import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { expect, test, type Page } from "@playwright/test";
import { loadGrid, open, ordered, solveWord } from "./helpers";

// #170 Grades de carrière : 13 grades de Stagiaire à Core maintainer, version vX.Y.Z, quelle que soit la branche (#272)
const g1 = loadGrid("poo", 1);

const motsOf = (theme: string, level: number) =>
  readdirSync(join(process.cwd(), "content", "fiches", theme))
    .filter((f) => f.endsWith(".md"))
    .map((f) => readFileSync(join(process.cwd(), "content", "fiches", theme, f), "utf8"))
    .filter((s) => new RegExp(`^niveau: ${level}$`, "m").test(s))
    .map((s) => s.match(/^mot: (.*)$/m)![1].trim().replace(/^"(.*)"$/, "$1")); // #260 « "NULL" » : YAML lit NULL non guillemeté comme vide

const seed = (page: Page, unlocked: Record<string, string[]>, seen?: number) =>
  page.addInitScript(
    ([u, s]) => {
      if (sessionStorage.getItem("seeded")) return;
      sessionStorage.setItem("seeded", "1");
      localStorage.setItem("merge-conflict:notions:v1", JSON.stringify(u));
      if (s !== null) localStorage.setItem("merge-conflict:grade-seen:v1", String(s));
    },
    [unlocked, seen ?? null] as const,
  );

test("sans notion : pastille « Sans grade », le menu du profil montre 0/5 notions", async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("merge-conflict:intro-seen", "1")); // #221 l'intro attend un geste
  await page.goto("./#/");
  const pill = page.locator(".ab-me");
  await expect(pill.locator(".ab-rank")).toHaveText("Sans grade · v0.0.0");
  await pill.click();
  await expect(page.locator(".ab-menu")).toContainText("Sans grade · v0.0.0 · 0/5 notions");
  await page.keyboard.press("Escape");
  await expect(page.locator(".ab-menu")).toHaveCount(0);
  await expect(pill).toBeFocused();
});

test("en jeu : la 5e notion débloquée annonce Stagiaire (#239 bulle sous l'avatar), une seule fois", async ({ page }) => {
  const first = ordered(g1)[0];
  const others = motsOf("poo", 1).filter((m) => m !== first.answer).slice(0, 4);
  await seed(page, { poo: others }, -1);
  await open(page, g1);
  await solveWord(page, g1, first);
  const bub = page.locator(".ab-bub");
  await expect(bub).toHaveText("⬆ Promu Stagiaire · v1.0.0");
  await expect(page.locator(".promo")).toHaveCount(0);
  await expect(bub).toHaveCount(0, { timeout: 6000 });
  // le mot suivant ne rejoue pas la promotion
  await solveWord(page, g1, ordered(g1)[1]);
  await page.waitForTimeout(400);
  await expect(page.locator(".ab-bub")).toHaveCount(0);
  await page.goto("./#/");
  await expect(page.locator(".ab-rank")).toHaveText("Stagiaire · v1.0.1");
});

test("joueur existant : le grade déjà atteint n'est pas rejoué, il s'affiche sur l'accueil et la page Notions", async ({ page }) => {
  await seed(page, { poo: motsOf("poo", 1).slice(0, 6), sql: motsOf("sql", 1).slice(0, 4) });
  await page.goto("./#/");
  await expect(page.locator(".ab-rank")).toHaveText("Stagiaire · v1.0.5");
  await open(page, g1);
  await page.waitForTimeout(300);
  await expect(page.locator(".promo")).toHaveCount(0);
  await page.goto("./#/notions");
  const av = page.locator(".appnav .ab-av");
  await expect(av.locator(".ab-gt")).toHaveText("v1.0.5");
  await expect(av).toHaveAttribute("aria-label", /Stagiaire v1\.0\.5/);
  await av.click();
  await expect(page.locator(".ab-menu")).toContainText(/Stagiaire · v1\.0\.5 · 10\/25 notions/);
});

test("profil : l'échelle de carrière marque les grades obtenus et la progression du suivant", async ({ page }) => {
  const l1 = motsOf("poo", 1).slice(0, 10);
  await seed(page, { poo: l1 });
  await page.goto("./#/profil");
  const steps = page.locator(".career-step");
  await expect(steps).toHaveCount(13);
  await expect(steps.nth(12)).toContainText("Core maintainer");
  await expect(page.locator(".career-step.done")).toHaveCount(1);
  const next = page.locator(".career-step.next");
  await expect(next).toContainText("Alternant·e");
  await expect(next).toContainText(`${l1.length}/25 notions`);
  // git reset --hard : on repart sans grade
  await page.getByRole("button", { name: "git reset --hard" }).click();
  await page.getByRole("button", { name: "Confirmer : tout effacer" }).click();
  await expect(page.locator(".career-step.done")).toHaveCount(0);
  await expect(page.locator(".career-step.next")).toContainText("Stagiaire");
});

test("#189 une grille qui gagne des notions ne fait pas perdre un grade déjà obtenu", async ({ page }) => {
  // Un joueur Développeur·se (ancienne échelle, index 2) avait fini git niveau 1 avant la densification : 4 notions sont nouvelles
  const nouvelles = ["INIT", "GITIGNORE", "SWITCH", "MESSAGE"];
  const avant = motsOf("git", 1).filter((m) => !nouvelles.includes(m));
  await seed(page, { git: avant }, 2);
  await page.goto("./#/profil");
  // #272 l'ancien grade Développeur·se devient le grade de même nom de l'échelle à 13, sans rétrograder
  await expect(page.locator(".career-step.done")).toHaveCount(4);
  await expect(page.locator(".career-step.next")).toContainText("Confirmé·e");
  await page.goto("./#/");
  await expect(page.locator(".ab-rank")).toHaveText(/^Développeur·se · v4\.0\.0$/);
});
