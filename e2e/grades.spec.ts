import { AT } from "./examen-helpers";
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

test("#591 sans grade : la ligne propose git init, pas d'examen Stagiaire", async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("merge-conflict:intro-seen", "1"));
  await page.goto("./#/profil");
  await expect(page.locator(".exam-boss, button.exam-pill")).toHaveCount(0);
  await page.getByRole("button", { name: "git init, Faire le tutoriel" }).click();
  await expect(page).toHaveURL(/#\/init$/);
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
  await expect(page.locator(".ab-menu")).toContainText(/Stagiaire · v1\.0\.5 · 10\/60 notions/);
});

test("#586 profil : la ligne montre les 13 grades et s'arrête au grade du joueur", async ({ page }) => {
  await seed(page, { poo: motsOf("poo", 1).slice(0, 10) });
  await page.goto("./#/profil");
  await expect(page.locator("#pf-career")).toHaveText('$ git tag --list "carriere/*"');
  const steps = page.locator(".career-step");
  await expect(page.locator(".career-step:visible")).toHaveCount(13);
  await expect(steps.nth(12)).toContainText("Core maintainer");
  const cur = page.locator(".career-step.cur");
  await expect(cur).toContainText("Stagiaire");
  await expect(cur).toHaveAttribute("aria-current", "true");
  await expect(cur.locator(".cl-me")).toBeVisible();
  await expect(page.locator(".career-step.next")).toContainText("Alternant·e");
  // les textes et la carte retirés
  await expect(page.locator(".profile")).not.toContainText(/Prochain tag|Chaque notion|git log --author|v\d+\.\d+\.\d+|\/20/);
  // git reset --hard (#300 dans Réglages) : on repart sans grade
  await page.goto("./#/reglages");
  await page.getByRole("button", { name: "git reset --hard" }).click();
  await page.getByRole("button", { name: "Confirmer : tout effacer" }).click();
  await page.goto("./#/profil");
  await expect(page.locator(".career-step")).toHaveCount(14);
  await expect(page.locator(".career-step.cur")).toContainText("Sans grade");
  await expect(page.locator(".career-step.next")).toContainText("Stagiaire");
  await expect(page.locator(".career-step.done")).toHaveCount(0);
});

test("#586 un seul examen déplié à la fois : à venir avec sa jauge, puis seulement le seuil", async ({ page }) => {
  await seed(page, { poo: motsOf("poo", 1).slice(0, 10) });
  await page.goto("./#/profil");
  const panel = page.locator(".cl-panel");
  const boss = (name: string) => page.getByRole("button", { name: new RegExp(`^Examen ${name} :`) });
  await expect(panel).toHaveCount(0);
  await expect(page.getByRole("button", { name: /^Examen Stagiaire/ })).toHaveCount(0);
  await boss("Alternant·e").click();
  await expect(panel).toContainText("Examen à venirCode review10 / 60 notions");
  await expect(boss("Alternant·e")).toHaveAttribute("aria-expanded", "true");
  await boss("Senior").click();
  await expect(panel).toHaveCount(1);
  await expect(panel).toHaveText(`Examen à venir${AT[5]} notions`); // #633 le seuil suit le catalogue
  await expect(boss("Alternant·e")).toHaveAttribute("aria-expanded", "false");
  await boss("Core maintainer").click();
  await expect(panel).toHaveText(`Examen à venir${AT[12]} notions`);
  await boss("Core maintainer").click();
  await expect(panel).toHaveCount(0);
  await expect(page.locator(".exam-boss, button.exam-pill")).toHaveCount(0);
});

test("#586 ouverture : la page suit la ligne jusqu'au grade, un geste l'arrête", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 600 });
  await seed(page, { git: motsOf("git", 1), poo: motsOf("poo", 1), sql: motsOf("sql", 1) }, 4);
  await page.goto("./#/profil");
  const cur = page.locator(".career-step.cur");
  await expect(cur).toHaveClass(/here/);
  await expect(cur).toBeInViewport();
  await expect(page.locator(".career-step.lit")).toHaveCount(await page.locator(".career-step.done").count());
  expect(await page.evaluate(() => document.activeElement?.tagName)).toBe("BODY");
  // on rouvre le profil (un rechargement laisserait le navigateur restaurer le défilement)
  await page.goto("./#/");
  await page.goto("./#/profil");
  await expect(page.locator(".pf-career")).toHaveClass(/running/);
  await page.evaluate(() => new Promise((ok) => requestAnimationFrame(() => requestAnimationFrame(ok))));
  await page.mouse.click(5, 300); // un geste : la ligne est posée, la page ne défile plus
  await expect(cur).toHaveClass(/here/);
  const y = await page.evaluate(() => window.scrollY);
  await page.waitForTimeout(1200);
  expect(await page.evaluate(() => window.scrollY)).toBe(y);
});

test("#586 la fête d'arrivée ne joue qu'après une promotion", async ({ page }) => {
  await seed(page, { poo: motsOf("poo", 1).slice(0, 10) });
  await page.goto("./#/profil");
  await expect(page.locator(".career-step.cur")).toHaveClass(/here/);
  await expect(page.locator(".cl-party")).toHaveCount(0);
  await page.evaluate(() => localStorage.setItem("merge-conflict:seen-values:v1", JSON.stringify({ career: -1 })));
  await page.reload();
  await expect(page.locator(".cl-party")).toHaveCount(1);
  await expect(page.locator(".cl-party")).toHaveCount(0, { timeout: 4000 });
});

test("#586 mouvement réduit : la page s'ouvre directement au grade, rien ne bouge", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 360, height: 600 });
  await seed(page, { git: motsOf("git", 1), poo: motsOf("poo", 1), sql: motsOf("sql", 1) }, 4);
  await page.goto("./#/profil");
  await expect(page.locator(".career-step.cur")).toHaveClass(/here/);
  await expect(page.locator(".career-step.cur")).toBeInViewport();
  await expect(page.locator(".cl-party, .career-step.tip")).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
});

test("#189 une grille qui gagne des notions ne fait pas perdre un grade déjà obtenu", async ({ page }) => {
  // Un joueur Développeur·se (ancienne échelle, index 2) avait fini git niveau 1 avant la densification : 4 notions sont nouvelles
  const nouvelles = ["INIT", "SHORT", "RESOLVE", "MENTION"];
  const avant = motsOf("git", 1).filter((m) => !nouvelles.includes(m));
  await seed(page, { git: avant }, 2);
  await page.goto("./#/profil");
  // #272 l'ancien grade Développeur·se devient le grade de même nom de l'échelle à 13, sans rétrograder
  await expect(page.locator(".career-step.done")).toHaveCount(3);
  await expect(page.locator(".career-step.cur")).toContainText("Développeur·se");
  await expect(page.locator(".career-step.next")).toContainText("Confirmé·e");
  await page.goto("./#/");
  await expect(page.locator(".ab-rank")).toHaveText(/^Développeur·se · v4\.\d+\.\d+$/); // le nombre de notions de git niveau 1 fixe le reste de la version
});

test("#272 en jeu : chaque notion fait avancer la version de la puce, le chiffre qui change monte en vert", async ({ page }) => {
  const first = ordered(g1)[0];
  await seed(page, { poo: motsOf("poo", 1).filter((m) => m !== first.answer).slice(0, 10) }, 0);
  await open(page, g1);
  const gt = page.locator(".topbar .ab-av .ab-gt");
  await expect(gt).toHaveText("v1.0.5");
  await expect(gt.locator(".dg")).toHaveCount(0);
  await solveWord(page, g1, first);
  await expect(gt).toHaveText("v1.0.6");
  await expect(gt.locator(".dg.up")).toHaveText("6");
  await expect(gt.locator(".dg.up")).toHaveCount(0, { timeout: 3000 });
  await expect(page.locator(".ab-bub")).toHaveCount(0); // pas de promotion : seule la version bouge
});

test("les notions débloquées ne sont pas reparsées pour chaque fiche (blocage à haut grade)", async ({ page }) => {
  const raw = JSON.stringify({ poo: ["CLASSE"] });
  await page.addInitScript((seeded) => {
    sessionStorage.setItem("merge-conflict:intro-seen", "1");
    localStorage.setItem("merge-conflict:notions:v1", seeded);
    const parse = JSON.parse;
    const w = window as unknown as { notionParses: number };
    w.notionParses = 0;
    JSON.parse = (text, reviver) => {
      if (text === seeded) w.notionParses++;
      return parse(text, reviver);
    };
  }, raw);
  await page.goto("/");
  await expect(page.locator(".themes")).toBeVisible();
  expect(await page.evaluate(() => (window as unknown as { notionParses: number }).notionParses)).toBeLessThanOrEqual(2);
});
