import { exam, examGrid, playable, seedExam } from "../examen-helpers";
import { guessMystery, selectWord } from "../helpers";
import type { Grid } from "../../src/types";
import { checkScreen, expect, quiet, safeAreas, submit, test, typeText } from "./sweep-helpers";

// #200 Balayage : git init, git help et examens sur chaque taille d'écran

test("git init : le tutoriel joué jusqu'au Build #1", async ({ page }, info) => {
  await quiet(page);
  await safeAreas(page, info);
  await page.context().clearCookies();
  await page.addInitScript(() => {
    if (sessionStorage.getItem("sweep-init")) return;
    sessionStorage.setItem("sweep-init", "1");
    localStorage.removeItem("merge-conflict:onboarding:v1");
  });
  await page.goto("./#/");
  await expect(page).toHaveURL(/#\/init$/);
  const bubble = page.locator(".tip-bubble");
  const word = async (w: string) => {
    await typeText(page, info, w);
    await submit(page, info);
  };
  await expect(bubble).toContainText("Tape le mot");
  await checkScreen(page, info, "init-1", { shot: true });
  await word("COMMIT");
  await expect(page.locator(".cell.it-share")).toHaveCount(1);
  await checkScreen(page, info, "init-2");
  await word("GIT");
  await expect(bubble).toContainText("mot doré");
  await checkScreen(page, info, "init-merge", { shot: true });
  await word("BRANCH");
  await expect(bubble).toContainText("Debug ◆");
  await checkScreen(page, info, "init-debug", { shot: true });
  await word("HEAD");
  await checkScreen(page, info, "init-cascade", { shot: true });
  await word("ERGE");
  await guessMystery(page, "INIT");
  const card = page.getByRole("dialog", { name: "Build #1 · git init" });
  await expect(card).toBeVisible({ timeout: 20_000 });
  await checkScreen(page, info, "init-build", { shot: true });
  await card.getByRole("button", { name: "Retour aux branches" }).click();
  await expect(page.locator(".gg-init")).toBeVisible();
  await page.getByRole("button", { name: "Continuer" }).click();
  await expect(bubble).toContainText("Ta première grille est ici.");
  await checkScreen(page, info, "init-accueil", { shot: true });
});

test("git help : ouvert depuis l'accueil et depuis une partie", async ({ page }, info) => {
  await quiet(page);
  await safeAreas(page, info);
  await page.goto("./#/");
  // #300 git help s'ouvre depuis le menu de l'avatar
  await page.locator(".appnav .ab-av").click();
  await page.getByRole("menuitem", { name: "git help" }).click();
  const term = page.getByRole("dialog", { name: "git help" });
  await expect(term).toBeVisible();
  await term.getByRole("button", { name: /^Compter/ }).click();
  await checkScreen(page, info, "help-accueil", { shot: true });
  const close = (await term.getByRole("button", { name: "Fermer git help" }).boundingBox())!;
  expect(close.x + close.width).toBeLessThanOrEqual(page.viewportSize()!.width);
  await page.keyboard.press("Escape");
  await page.goto("./#/poo/1");
  await expect(page.locator(".grid")).toBeVisible();
  // #619 Sur téléphone, la barre d'une partie n'a plus de menu du profil : git help s'ouvre depuis l'accueil
  if (await page.locator(".topbar.compact").count()) {
    await expect(page.locator(".topbar .ab-av")).toHaveCount(0);
    return;
  }
  await page.locator(".topbar .ab-av").click();
  await page.getByRole("menuitem", { name: "git help" }).click();
  await expect(term).toBeVisible();
  await checkScreen(page, info, "help-partie", { shot: true });
});

// #550 Le grade au nom le plus long, avec un chrono dans la barre
test("examen de promotion : bouton, consigne, partie, refus et attente", async ({ page }, info) => {
  await safeAreas(page, info);
  await seedExam(page, { exam: 8 });
  await page.goto("./#/");
  await exam.star(page, 8).click();
  await expect(exam.card(page)).toBeVisible();
  await checkScreen(page, info, "examen-consigne", { shot: true });
  const go = exam.card(page).getByRole("button", { name: /Commencer/ });
  await expect(go).not.toHaveAttribute("aria-disabled", "true");
  await go.click();
  await playable(page);
  await checkScreen(page, info, "examen-partie", { shot: true });
  expect((await examGrid(page, 8)).words).toHaveLength(28);
  await expect(exam.card(page)).toBeVisible({ timeout: 20_000 }); // 12 secondes sans un mot
  await checkScreen(page, info, "examen-refuse", { shot: true });
  await exam.card(page).getByRole("button", { name: "Retour aux branches" }).click(); // #718
  await expect(page.getByRole("region", { name: /^Examen/ })).toBeVisible();
  await checkScreen(page, info, "examen-attente", { shot: true });
});

test("daily : la page, une bulle et une grille du jour", async ({ page }, info) => {
  await quiet(page);
  await safeAreas(page, info);
  await page.clock.setFixedTime(new Date(2026, 11, 30, 12));
  await page.addInitScript(() => localStorage.setItem("merge-conflict:daily:v1", JSON.stringify({ "2026-12-28": { t: "react", g: 1, pts: 2701, errors: 1, on: "2026-12-28", at: 1 } })));
  await page.goto("./#/daily");
  await expect(page.locator(".dl-play")).toBeVisible();
  await checkScreen(page, info, "daily", { shot: true });
  await page.locator('.dl-wall [data-day="2026-12-28"]').click();
  await expect(page.locator(".dl-tip")).toBeVisible();
  await checkScreen(page, info, "daily-bulle", { shot: true });
  await page.locator(".dl-play").click();
  await expect(page.locator(".game.daily")).toBeVisible();
  await checkScreen(page, info, "daily-grille", { shot: true });
});
