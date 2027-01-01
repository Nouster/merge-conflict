import { expect, test, type Page } from "@playwright/test";
import type { ExamGrid, ExamWord } from "../src/examcore";
import { EXAMS } from "../src/examcore";
import { GRADES, NEED, commit, exam, examGrid, holdAbort, noSideScroll, playable, seedExam, solveAll, startExam, stored, write, wrong } from "./examen-helpers";
import { everyGrid, guessMystery, loadGrid, open, ordered, solveWord } from "./helpers";

// #550 Examens de promotion : les mêmes parcours sur ordinateur et sur téléphone
const errors = (page: Page) => page.locator(".hc-err");
const refused = (page: Page) => expect(exam.card(page)).toHaveAccessibleName(/^Examen .* refusé$/);
const succeeded = (page: Page) => expect(exam.passed(page)).toBeVisible({ timeout: 30_000 }); // une grille validée d'un coup enchaîne ses 20 animations avant la séquence
const left = async (page: Page) => {
  const [m, s] = (await page.locator(".hf-clock").innerText()).split(":").map(Number);
  return m * 60 + s;
};
const ids = (n: number) => everyGrid().slice(0, n).map((g) => g.id);
/** Les cases d'un mot. */
const cellsOf = (w: ExamWord) => [...w.answer].map((_, k) => (w.dir === "across" ? `${w.row},${w.col + k}` : `${w.row + k},${w.col}`));

export function examJourneys() {
  test("réussir : ★ sur l'accueil, consigne, grille, le boss explose ; le grade est gagné", async ({ page }) => {
    await seedExam(page, { exam: 1 });
    await page.goto("./#/");
    await expect(page.locator(".appnav .ab-av")).toHaveAccessibleName(/, Stagiaire/); // le seuil ne donne pas le grade
    await exam.star(page, 1).click();
    const brief = exam.card(page);
    await expect(brief).toHaveAccessibleName("Examen Alternant·e");
    await expect(brief).toContainText("Code review");
    await expect(brief).toContainText("Trouve les 16 mots.");
    await expect(brief).toContainText(`Échec : ${NEED} grilles avant de réessayer`);
    // « Plus tard » ne coûte rien
    await brief.getByRole("button", { name: "Plus tard" }).click();
    await expect(brief).toHaveCount(0);
    await exam.star(page, 1).click();
    const start = brief.getByRole("button", { name: "Commencer l'examen Alternant·e" });
    await expect(start).toBeFocused();
    await expect(start).not.toHaveAttribute("aria-disabled", "true"); // protégé 0,6 s contre un double appui
    await start.click();
    await playable(page);
    await expect(page).toHaveURL(/#\/examen$/);
    // ni score, ni jeton, ni « Le savais-tu »
    await expect(page.locator(".hc-score")).toBeHidden();
    await expect(page.locator(".hc-tok")).toBeHidden();
    const g = await examGrid(page, 1);
    expect(g.words).toHaveLength(16);
    await solveAll(page, g);
    await succeeded(page);
    // le grade est acquis avant même d'avoir fermé la carte
    expect(await stored(page, "grade-seen:v2")).toBe(1);
    expect((await stored(page, "grid-saves:v1"))?.["exam:1"]).toBeUndefined();
    expect(await stored(page, "points-history:v1")).toBeNull();
    const go = exam.passed(page).getByRole("button", { name: "Continuer" });
    await expect(go).toContainText("continuer");
    await expect(go).not.toHaveAttribute("aria-disabled", "true");
    await go.click();
    await expect(page.locator(".home")).toBeVisible();
    await expect(page.locator(".appnav .ab-av")).toHaveAccessibleName(/, Alternant·e v2\./);
    await expect(exam.star(page, 2)).toHaveCount(0); // 50 notions : l'examen suivant n'est pas ouvert
  });

  test("échouer : la 4ᵉ erreur refuse, les mots manqués ouvrent leur fiche, l'accueil fait attendre", async ({ page }) => {
    await seedExam(page, { exam: 1 });
    const g = await startExam(page, 1);
    await commit(page, g.words[0]);
    for (const [k, l] of ["Z", "Y", "X", "W"].entries()) {
      await commit(page, g.words[15], wrong(g.words[15], l));
      await expect(errors(page)).toContainText(`${k + 1}/4`);
    }
    await refused(page);
    await expect(exam.card(page)).toContainText("4 erreurs · 1/16 mots");
    await expect(exam.card(page)).toContainText(`Nouvel essai dans ${NEED} grilles`);
    await expect(exam.card(page).getByRole("button", { name: /voir la fiche$/ })).toHaveCount(15);
    // #683 « git show » est sur la ligne du mot, l'indice dessous garde toute la largeur
    const row = exam.card(page).locator(".exam-w").first();
    const [word, show, clue] = await Promise.all([".exam-wt b", ".gitshow", ".hf-pmc > .muted"].map(async (s) => (await row.locator(s).boundingBox())!));
    await expect(row.locator(".gitshow")).toHaveText("git show");
    expect(Math.abs(word.y + word.height / 2 - show.y - show.height / 2)).toBeLessThan(2);
    expect(clue.y).toBeGreaterThanOrEqual(show.y + show.height);
    expect(Math.abs(clue.x + clue.width - show.x - show.width)).toBeLessThan(2);
    await noSideScroll(page);
    const mot = await row.locator("b").innerText();
    await row.locator(".gitshow").click();
    await expect(page.locator(".fiche-panel")).toBeVisible();
    await expect(page.locator(".fiche-panel")).toContainText(new RegExp(mot, "i"));
    await page.getByRole("button", { name: "Fermer la fiche" }).click();
    await expect(page.locator(".fiche-panel")).toHaveCount(0);
    expect(await stored(page, "exams:v1")).toEqual({ 1: { attempt: 1, done: [] } });
    expect(await stored(page, "grade-seen:v2")).toBe(0);
    // #718 la prochaine grille à jouer en principal, puis la tuile de retour
    const go = exam.card(page).getByRole("button", { name: /^Grille suivante : / });
    await expect(go).toBeInViewport();
    await expect(go).toContainText("git switch");
    await exam.card(page).getByRole("button", { name: "Retour aux branches" }).click();
    await expect(page.getByRole("region", { name: "Examen Alternant·e" })).toBeVisible();
    await expect(exam.star(page, 1)).toHaveCount(0);
    // l'adresse de l'examen ne contourne pas l'attente
    await page.goto("./#/examen");
    await expect(page.locator(".home")).toBeVisible();
    await expect(page.locator(".game")).toHaveCount(0);
  });

  test("#659 des notions toutes trouvées avec aide ouvrent l'examen, à partir de Développeur·se aussi", async ({ page }) => {
    await seedExam(page, { exam: 3, revealed: true });
    await page.goto("./#/");
    await expect(exam.star(page, 3)).toBeVisible();
  });

  test("pause et reprise : ‹ garde les mots, les erreurs et le temps ; recharger la page aussi", async ({ page }) => {
    await seedExam(page, { exam: 3 });
    const g = await startExam(page, 3);
    await commit(page, g.words[0]);
    await commit(page, g.words[13], wrong(g.words[13]));
    await expect(errors(page)).toContainText("1/4");
    await page.getByRole("link", { name: /Retour/ }).first().click();
    await expect(exam.resume(page)).toContainText("En pause · 1/18");
    await expect(exam.resume(page)).toHaveAccessibleName(/^Reprendre l'examen Développeur·se, .+, 1 mot sur 18$/);
    const paused = (await stored(page, "grid-saves:v1"))["exam:3"];
    expect(paused).toMatchObject({ attempt: 1, found: 1, errors: 1 });
    await page.waitForTimeout(1500); // le temps ne passe pas pendant la pause
    await exam.resume(page).click();
    await playable(page); // pas de consigne à la reprise
    await expect(errors(page)).toContainText("1/4");
    await expect(page.locator(".hf-count")).toHaveText("1/18");
    expect(Math.abs((await left(page)) - paused.left)).toBeLessThan(3);
    expect(await examGrid(page, 3)).toEqual(g);
    await page.reload();
    await playable(page);
    await expect(page.locator(".hf-count")).toHaveText("1/18");
    expect(await examGrid(page, 3)).toEqual(g);
    expect(await stored(page, "exams:v1")).toEqual({});
  });

  test("maintenir git merge --abort refuse l'examen", async ({ page }) => {
    await seedExam(page, { exam: 1 });
    await startExam(page, 1);
    await holdAbort(page);
    await refused(page);
    await expect(exam.card(page)).toContainText("abandonné · 0/16 mots");
    expect(await stored(page, "exams:v1")).toEqual({ 1: { attempt: 1, done: [] } });
    expect((await stored(page, "grid-saves:v1"))?.["exam:1"]).toBeUndefined();
  });

  test("nouvel essai : une grille finie compte une fois, la dernière rouvre l'examen avec une autre grille", async ({ page }) => {
    test.setTimeout(150_000); // git-1 compte 32 mots (#615), jouée deux fois puis une troisième
    const git = loadGrid("git", 1);
    const others = ids(NEED + 5).filter((id) => id !== git.id);
    await seedExam(page, { exam: 1, refused: { attempt: 1, done: others.slice(0, NEED - 2) } });
    const finish = async () => {
      await open(page, git);
      for (const w of ordered(git)) await solveWord(page, git, w);
      await guessMystery(page, git.mystery.answer);
    };
    await finish();
    await expect(page.locator(".exam-row")).toContainText("Encore 1 grille");
    await page.goto("./#/");
    await finish();
    await expect(page.locator(".exam-row")).toContainText("Encore 1 grille"); // rejouée : elle ne compte pas deux fois
    await page.evaluate(([id]) => {
      const all = JSON.parse(localStorage.getItem("merge-conflict:exams:v1")!);
      all[1].done.push(id);
      localStorage.setItem("merge-conflict:exams:v1", JSON.stringify(all));
    }, [others[NEED]]);
    await page.goto("./#/");
    await page.reload();
    await expect(exam.star(page, 1)).toBeVisible({ timeout: 20_000 }); // après l'animation d'attente
    await exam.star(page, 1).click();
    await expect(exam.card(page)).toContainText("Code review");
  });

  test("#781 l'attente est de 3 grilles à partir du 5ᵉ examen", async ({ page }) => {
    await seedExam(page, { exam: 5, refused: { attempt: 1, done: ids(1) } });
    await page.goto("./#/");
    const wait = page.getByRole("region", { name: "Examen Senior" });
    await expect(wait).toContainText("Encore 2 grilles");
    await expect(wait.locator(".wx-n")).toHaveCount(3);
    await noSideScroll(page);
  });

  test("#781 déjà en attente avec l'ancienne règle : les grilles finies comptent, l'examen rouvre", async ({ page }) => {
    await seedExam(page, { exam: 4, refused: { attempt: 1, done: ids(5) } });
    await page.goto("./#/");
    await expect(exam.star(page, 4)).toBeVisible({ timeout: 20_000 });
  });

  test("un seul examen à la fois : plusieurs seuils passés n'ouvrent que le grade suivant", async ({ page }) => {
    await seedExam(page, { exam: 4 });
    await page.addInitScript(() => localStorage.setItem("merge-conflict:grade-seen:v2", "0"));
    await page.goto("./#/");
    await expect(exam.star(page, 1)).toBeVisible();
    await expect(page.locator(".exam-boss, .exam-pill:is(button)")).toHaveCount(1);
    await page.goto("./#/profil");
    await expect(page.locator(".career-step.next")).toContainText("Alternant·e");
    await expect(exam.star(page, 1)).toBeVisible();
  });

  test("joueur d'avant les examens : il garde le grade de ses notions et ne repasse rien", async ({ page }) => {
    await seedExam(page, { exam: 4, missing: 1, before: true });
    await page.addInitScript(() => sessionStorage.getItem("old") || (sessionStorage.setItem("old", "1"), localStorage.setItem("merge-conflict:grade-seen:v2", "1")));
    await page.goto("./#/");
    await expect(page.locator(".appnav .ab-av")).toHaveAccessibleName(/, Développeur·se v4\./);
    await expect(page.locator(".exam-boss, .exam-pill:is(button)")).toHaveCount(0);
    expect(await stored(page, "grade-seen:v2")).toBe(3);
    await page.reload();
    await expect(page.locator(".appnav .ab-av")).toHaveAccessibleName(/, Développeur·se v4\./);
  });

  // ── une règle par examen

  test("Sans détail : le commit dit faux sans montrer les lettres", async ({ page }) => {
    await seedExam(page, { exam: 2 });
    const g = await startExam(page, 2);
    await commit(page, g.words[0], wrong(g.words[0]));
    await expect(errors(page)).toContainText("1/4");
    await expect(page.locator(".cell.wrong")).toHaveCount(0);
  });

  test("Code review : les lettres fausses se voient", async ({ page }) => {
    await seedExam(page, { exam: 1 });
    const g = await startExam(page, 1);
    await commit(page, g.words[0], wrong(g.words[0]));
    await expect(page.locator(".cell.wrong").first()).toBeVisible();
  });

  test("Contre-la-montre : à zéro, l'examen est refusé", async ({ page }) => {
    await page.clock.install();
    await seedExam(page, { exam: 3 });
    await page.goto("./#/examen");
    await expect(page.locator(".hf-clock")).toHaveText(/^03:3\d$/);
    await page.clock.runFor(3000);
    await playable(page);
    await page.clock.runFor(218_000);
    await refused(page);
    await expect(exam.card(page)).toContainText("temps écoulé · 0/18 mots");
  });

  test("Un seul commit : la grille se valide d'un coup, quand elle est pleine", async ({ page }) => {
    await seedExam(page, { exam: 4 });
    const g = await startExam(page, 4);
    await commit(page, g.words[0]);
    await expect(page.locator(".toast")).toContainText("Remplis toute la grille");
    await expect(page.locator(".hf-count")).toHaveText("0/20");
    for (const w of g.words.slice(1)) await write(page, w);
    const last = g.words[19];
    await commit(page, last, wrong(last));
    await expect(errors(page)).toContainText("1/4");
    await expect(page.locator(".toast")).toContainText(/faux dans la grille/);
    await expect(page.locator(".cell.wrong")).toHaveCount(0);
    for (const w of g.words.filter((x) => x === last || cellsOf(x).some((c) => cellsOf(last).includes(c)))) await write(page, w);
    await page.keyboard.press("Enter");
    // les 20 mots se valident un à un : bien plus long sur une machine chargée
    await expect(page.locator(".hf-count")).toHaveText("20/20", { timeout: 45_000 });
    await succeeded(page);
    expect(await stored(page, "grade-seen:v2")).toBe(4);
  });

  for (const i of [5, 12])
    test(`${i === 5 ? "En code" : "Release finale"} : que des extraits de code, sans une phrase`, async ({ page }) => {
      await seedExam(page, { exam: i });
      const g = await startExam(page, i);
      expect(g.words).toHaveLength(i === 5 ? 24 : 40);
      for (const w of g.words) expect(w.clue).toMatch(/^`[^`]*___[^`]*`$/);
      await expect(page.locator(".clue-main code").first()).toBeVisible();
      if (i === 12) expect(await left(page)).toBeGreaterThan(570);
    });

  test("Une sur deux : 12 mots n'ont pas de définition, et l'examen se réussit", async ({ page }) => {
    await seedExam(page, { exam: 6 });
    const g = await startExam(page, 6);
    expect(g.words.filter((w) => w.blank)).toHaveLength(12);
    const blank = g.words.find((w) => w.blank)!;
    await write(page, blank, "");
    await expect(page.locator(".clue-main")).toContainText("Pas de définition");
    await solveAll(page, g);
    await succeeded(page);
  });

  test("Zéro erreur : le premier mot faux arrête l'examen", async ({ page }) => {
    await seedExam(page, { exam: 7 });
    const g = await startExam(page, 7);
    await commit(page, g.words[0], wrong(g.words[0]));
    await refused(page);
    await expect(exam.card(page)).toContainText("1 erreur · 0/26 mots");
  });

  test("Flux tendu : chaque mot trouvé relance le chrono, 12 secondes sans mot et c'est fini", async ({ page }) => {
    await page.clock.install();
    await seedExam(page, { exam: 8 });
    await page.goto("./#/examen");
    await expect(page.locator(".hf-clock")).toHaveText(/^00:/);
    await page.clock.runFor(3000);
    await playable(page);
    const g = await examGrid(page, 8);
    await page.clock.runFor(6000);
    expect(await left(page)).toBeLessThan(7);
    await commit(page, g.words[0]);
    await expect(page.locator(".hf-count")).toHaveText("1/28");
    expect(await left(page)).toBeGreaterThan(9);
    await page.clock.runFor(13_000);
    await refused(page);
    await expect(exam.card(page)).toContainText("temps écoulé · 1/28 mots");
  });

  test("Plan perdu : les définitions sont des lettres, sans lien avec les cases", async ({ page }) => {
    await seedExam(page, { exam: 9 });
    const g = await startExam(page, 9);
    const bar = page.locator(".clue-main .n");
    await expect(bar).toHaveText("A");
    await write(page, g.words[3], "");
    await expect(bar).toHaveText("A"); // choisir un mot dans la grille ne dit rien
    await page.getByRole("button", { name: "Définition suivante" }).click();
    await expect(bar).toHaveText("B");
    await expect(page.locator(".cell .num:visible")).toHaveCount(0);
    await page.getByRole("button", { name: "Définition précédente" }).click();
    await page.getByRole("button", { name: "Définition précédente" }).click();
    await expect(bar).toHaveText("AF"); // 32 définitions : après Z, AA, AB…
    // le trou d'une définition reste un trait : ses tirets donneraient la longueur du mot
    const trou = page.locator(".cluebar .trou");
    for (let k = 0; k < 31 && !(await trou.count()); k++) await page.getByRole("button", { name: "Définition suivante" }).click();
    await expect(page.locator(".cluebar .trou i")).toHaveCount(0);
    await commit(page, g.words[3]);
    await expect(page.locator(".hf-count")).toHaveText("1/32");
  });

  test("Copie à corriger : la grille est pleine, 8 mots sont faux", async ({ page }) => {
    await seedExam(page, { exam: 10 });
    const g: ExamGrid = await startExam(page, 10);
    const bad = g.words.filter((w) => w.bad);
    expect(bad).toHaveLength(8);
    // un mot juste se valide tel quel, un mot faux est une erreur tant qu'il n'est pas corrigé
    const fine = g.words.find((w) => !w.bad)!;
    const wasBad = new Set(bad.flatMap(cellsOf));
    const clean = g.words.find((w) => !w.bad && !cellsOf(w).some((c) => wasBad.has(c))) ?? fine;
    await commit(page, clean, clean === fine && cellsOf(fine).some((c) => wasBad.has(c)) ? fine.answer : "");
    await expect(page.locator(".hf-count")).toHaveText(`1/${g.words.length}`);
    await commit(page, bad[0], "");
    await expect(errors(page)).toContainText("1/6");
    await commit(page, bad[0]);
    await expect(page.locator(".hf-count")).toHaveText(`2/${g.words.length}`);
  });

  test("Astreinte : la troisième erreur refuse l'examen", async ({ page }) => {
    await seedExam(page, { exam: 11 });
    const g = await startExam(page, 11);
    expect(await left(page)).toBeGreaterThan(300);
    await commit(page, g.words[0], wrong(g.words[0]));
    await expect(errors(page)).toContainText("1/3");
    await commit(page, g.words[0], wrong(g.words[0], "Y"));
    await commit(page, g.words[0], wrong(g.words[0], "X"));
    await refused(page);
  });

  // ── écran et animations

  test("animations réduites : l'attente et les cartes sont là sans mouvement", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await seedExam(page, { exam: 1, refused: { attempt: 1, done: ids(1) } });
    await page.goto("./#/");
    const wait = page.getByRole("region", { name: "Examen Alternant·e" });
    await expect(wait).toContainText("Encore 1 grille");
    const moving = () => page.evaluate(() => document.getAnimations().filter((a) => (a.effect as KeyframeEffect).target?.closest(".exam-card, .exam-ov") && a.playState === "running" && Number(a.effect!.getComputedTiming().duration) > 50).length);
    expect(await moving()).toBe(0);
    await page.evaluate((done) => localStorage.setItem("merge-conflict:exams:v1", JSON.stringify({ 1: { attempt: 1, done } })), ids(NEED));
    await page.reload();
    await exam.star(page, 1).click();
    expect(await moving()).toBe(0);
  });

  test("360 px : accueil, consigne, partie, refus et profil tiennent en largeur", async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await seedExam(page, { exam: 9 }); // le plus long nom de grade : Architecte vient après Référent·e technique
    await page.goto("./#/");
    await noSideScroll(page);
    await exam.star(page, 9).click();
    const card = exam.card(page);
    await expect(card.getByRole("button", { name: /Commencer/ })).toBeInViewport();
    expect(await card.evaluate((el) => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(0);
    await page.goto("./#/profil");
    await noSideScroll(page);
    await startExam(page, 9);
    await noSideScroll(page);
    await holdAbort(page);
    await refused(page);
    expect(await card.evaluate((el) => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(0);
    await page.goto("./#/");
    await expect(page.getByRole("region", { name: `Examen ${GRADES[9]}` })).toBeVisible();
    await noSideScroll(page);
  });

  // #813 La règle de chaque examen se relit pendant la partie
  for (const [i, rule] of EXAMS.entries()) {
    if (!rule) continue;
    test(`la pastille « ${rule.name} » explique la règle au toucher`, async ({ page }) => {
      if (page.viewportSize()!.width < 640) await page.setViewportSize({ width: 360, height: 740 });
      await seedExam(page, { exam: i });
      const g = await startExam(page, i);
      const chip = page.getByRole("button", { name: `Règle de l'examen : ${rule.name}` });
      const tip = page.locator(".hud-tip");
      await chip.click();
      await expect(tip).toBeVisible();
      await expect(tip).toContainText(rule.name);
      await expect(tip).toContainText(rule.say(g.words.length));
      const box = (await tip.boundingBox())!;
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width).toBeLessThanOrEqual(page.viewportSize()!.width);
      await noSideScroll(page);
      await chip.click();
      await expect(chip).toHaveAttribute("aria-expanded", "false");
      // ailleurs ferme aussi
      await chip.click();
      await expect(tip).toBeVisible();
      await page.locator(".hf-ref").click();
      await expect(tip).toBeHidden();
    });
  }
}
