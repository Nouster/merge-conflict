import { expect, test } from "@playwright/test";
import { DAY, KEY, MIDNIGHT, T0, T1, asGrid, commitWord, incident, seedHotfix, startHotfix, stored, wrong } from "./hotfix-helpers";
import { endOfDay } from "../src/hotfixcore";
import { joker, selectWord } from "./helpers";

// #173 Mode Hotfix : incidents de prod, grille de 6 mots chronométrée (ordinateur)

test("pas de hotfix avant le grade Alternant·e", async ({ page }) => {
  await seedHotfix(page, { few: true, at: T1 + 60_000 });
  await page.goto("./#/");
  await expect(page.locator(".gitgraph")).toBeVisible();
  await expect(page.locator("button.gg-hotfix")).toHaveCount(0);
  await expect(page.locator(".gg-hf")).toHaveCount(0);
  await expect(page.locator(".hf-note")).toHaveCount(0);
  expect((await stored(page)).count).toBe(11);
});

test("rien avant l'heure de l'incident, puis l'alerte apparaît sur l'accueil ouvert", async ({ page }) => {
  await seedHotfix(page, { at: T0 - 5_000 });
  await page.goto("./#/");
  await expect(page.locator(".gitgraph")).toBeVisible();
  await expect(page.locator("button.gg-hotfix")).toHaveCount(0);
  await page.clock.fastForward(20_000);
  await expect(page.locator("button.gg-hotfix")).toBeVisible();
});

test("alerte sobre : plus de bandeau, la branche porte l'incident, la carte donne le texte, la branche reste jusqu'à minuit", async ({ page }) => {
  await seedHotfix(page);
  await page.goto("./#/");
  await expect(page.locator(".hf-pager")).toHaveCount(0);
  const inc = await incident(page);
  const clock = { 1: "2:00", 2: "1:45", 3: "1:30" }[inc.level];
  const row = page.locator("button.gg-hotfix");
  await expect(row).toContainText("hotfix/incident-12");
  await expect(row).toContainText(`niveau ${inc.level} · ${clock}`);
  await expect(row).toHaveAttribute("aria-label", /Incident #12/);
  await expect(page.locator(".hf-card")).toHaveCount(0);
  await row.click();
  const card = page.locator(".hf-card");
  await expect(card).toHaveAttribute("role", "alert");
  await expect(card).toContainText("INCIDENT EN PROD");
  await expect(card).toContainText("Incident #12 : la prod est tombée !");
  await expect(card).toContainText(`Niveau ${inc.level} · 6 mots à corriger · ${clock}. Disponible jusqu'à minuit.`);
  await expect(card).toContainText("Deux incidents par jour au maximum.");
  await expect(card.getByRole("button")).toHaveCount(2); // fermer + Fixer la prod : plus de Snooze
  await expect(page.locator(".hf-snooze")).toHaveCount(0);
  await card.getByRole("button", { name: "Fermer" }).click();
  await expect(card).toHaveCount(0);
  await expect(row).toBeVisible();
  await page.reload();
  await expect(page.locator(".gitgraph")).toBeVisible();
  await expect(page.locator(".hf-pager")).toHaveCount(0);
  await expect(page.locator("button.gg-hotfix")).toBeVisible();
  expect(await page.content()).not.toMatch(/astreinte/i);
});

test("arrivée : le nœud bat 3 fois puis reste immobile ; animations réduites : nœud statique", async ({ page }) => {
  await seedHotfix(page, { sound: true });
  await page.goto("./#/");
  const node = page.locator("button.gg-hotfix .gg-node");
  await expect(page.locator("button.gg-hotfix")).toHaveClass(/hf-beat/);
  expect(await node.evaluate((el) => getComputedStyle(el).animationIterationCount)).toBe("3");
  await page.clock.fastForward(3_500);
  await expect(page.locator("button.gg-hotfix")).not.toHaveClass(/hf-beat/);
  expect(await node.evaluate((el) => getComputedStyle(el).animationName)).not.toContain("hf-pend");
});

test("animations réduites : pas de battement du nœud", async ({ page }) => {
  await seedHotfix(page, { prefs: { reducedMotion: true } });
  await page.goto("./#/");
  await expect(page.locator("button.gg-hotfix")).toBeVisible();
  expect(await page.locator("button.gg-hotfix .gg-node").evaluate((el) => getComputedStyle(el).animationName)).toBe("none");
});

test("conseil « hint: » au premier incident seulement, et git config advice.hotfix false le masque", async ({ page }) => {
  await seedHotfix(page);
  await page.goto("./#/");
  const hint = page.locator(".hf-hint");
  await expect(hint).toBeVisible();
  await expect(hint).toContainText("hint: Les incidents tombent sans prévenir : touche la branche rouge du graph.");
  await expect(hint).toContainText("hint: Mot juste +10 s, erreur −5 s. Merge avant la fin du chrono !");
  await expect(hint).toContainText("hint: Le hotfix part d'un niveau déjà joué : plus il est haut, moins tu as de temps.");
  await hint.getByRole("button", { name: "git config advice.hotfix false" }).click();
  await expect(hint).toHaveCount(0);
  await page.reload();
  await expect(page.locator("button.gg-hotfix")).toBeVisible();
  await expect(page.locator(".hf-hint")).toHaveCount(0);
});

test("ordinateur : un clic sur la branche ouvre la carte, Fixer la prod lance le compte à rebours", async ({ page }) => {
  await seedHotfix(page);
  await page.goto("./#/");
  await page.locator("button.gg-hotfix").click();
  const side = page.locator(".gg-detail");
  const inc = await incident(page);
  await expect(side).toContainText("Incident #12 : la prod est tombée !");
  await expect(side).toContainText("INCIDENT EN PROD");
  await side.getByRole("button", { name: "Fixer la prod" }).click();
  await expect(page).toHaveURL(/#\/hotfix\/12$/);
  await expect(page.locator(".hf-cdn")).toHaveText("3");
  await expect(page.locator(".hf-cdn")).toHaveText("git checkout -b hotfix", { timeout: 4000 });
  await expect(page.locator(".hf-cd")).toHaveCount(0, { timeout: 4000 });
  await expect(page.locator(".topbar .hf-ref")).toHaveText("hotfix/incident-12");
  await expect(page.locator(".hf-count")).toHaveText("0/6");
  // une définition par mot, chacune avec la pastille de sa branche
  await expect(page.locator(".clue-list li .hf-dot")).toHaveCount(6);
  await expect(page.locator(".clue-text .hf-th")).toBeVisible();
});

test("+10 s par mot juste, −5 s par erreur, et « Dernier bug ! » au 5e mot", async ({ page }) => {
  await seedHotfix(page, { sound: true });
  await page.goto("./#/");
  const sounds = () => page.evaluate(() => (window as unknown as { __mcSound: { events: string[] } }).__mcSound.events);
  await expect.poll(sounds).toContain("pager");
  const inc = await startHotfix(page);
  expect(await sounds()).toEqual(expect.arrayContaining(["tick", "go"]));
  const d0 = (await incident(page)).deadline!;
  await commitWord(page, inc, 0, wrong(inc.words[0]));
  await expect(page.locator(".hf-delta.neg")).toHaveText("−5 s");
  expect((await incident(page)).deadline).toBe(d0 - 5000);
  await commitWord(page, inc, 0);
  await expect(page.locator(".hf-delta.pos")).toHaveText("+10 s");
  expect((await incident(page)).deadline).toBe(d0 + 5000);
  await expect(page.locator(".hf-count")).toHaveText("1/6");
  expect(await sounds()).toEqual(expect.arrayContaining(["miss", "hit"]));
  for (const i of [1, 2, 3, 4]) await commitWord(page, inc, i);
  await expect(page.locator(".hf-flash")).toHaveText("Dernier bug !");
  await expect(page.locator(".sr-only[aria-live='assertive']")).toHaveText("Plus qu'un mot.");
});

test("victoire : PR mergée, tag et SLA, puis la branche mergée sur le graph", async ({ page }) => {
  await seedHotfix(page);
  await page.goto("./#/");
  const inc = await startHotfix(page);
  for (let i = 0; i < 6; i++) await commitWord(page, inc, i);
  const card = page.locator(".hf-pr.merged");
  await expect(card).toBeVisible();
  await expect(card.locator(".hf-badge")).toHaveText("Merged");
  await expect(card).toContainText("fix: incident #12");
  await expect(card).toContainText("hotfix/incident-12 → main");
  await expect(card).toContainText("6/6 bugs corrigés");
  await expect(card).toContainText("deploy production · v1.0.9");
  await expect(card).toContainText(/SLA P1 · résolu en \d+ s/);
  await card.getByRole("button", { name: "git checkout main" }).click();
  await expect(page).toHaveURL(/#\/$/);
  const row = page.locator(".gg-hf-won");
  await expect(row).toContainText("fix(prod): incident #12");
  await expect(row).toContainText("v1.0.9 · SLA P1");
  await expect(page.locator("button.gg-hotfix")).toHaveCount(0);
  const s = await stored(page);
  expect(s.patch).toBe(9);
  expect(s.count).toBe(12);
});

test("chrono écoulé : PR annulée avec post-mortem, croix sur le graph, pas de nouvel essai", async ({ page }) => {
  await seedHotfix(page);
  await page.goto("./#/");
  const inc = await startHotfix(page);
  await commitWord(page, inc, 0);
  await page.clock.fastForward(200_000);
  const card = page.locator(".hf-pr.reverted");
  await expect(card).toBeVisible();
  await expect(card.locator(".hf-badge")).toHaveText("Reverted");
  await expect(card).toContainText("timeout · rollback de la prod");
  await expect(card).toContainText("## Post-mortem");
  await expect(card.locator(".hf-pmr")).toHaveCount(5);
  await expect(card.locator(".hf-pmr").first()).toContainText(inc.words[1].answer);
  await expect(card.getByRole("button")).toHaveCount(1);
  await card.getByRole("button", { name: "git checkout main" }).click();
  const row = page.locator(".gg-hf-lost");
  await expect(row).toContainText("reverted");
  await expect(row.locator("s")).toHaveText("hotfix/incident-12");
  await expect(row.locator(".gg-hf-x")).toBeVisible();
  expect((await stored(page)).patch).toBe(8);
  // pas de nouvel essai
  await page.goto("./#/hotfix/12");
  await expect(page).toHaveURL(/#\/$/);
  await expect(page.locator(".gitgraph")).toBeVisible();
  await expect(page.locator("button.gg-hotfix")).toHaveCount(0);
});

test("retour pendant le hotfix : confirmation, le chrono continue ; git revert donne la défaite", async ({ page }) => {
  await seedHotfix(page);
  await page.goto("./#/");
  await startHotfix(page);
  await page.locator(".topbar .back").click();
  const dlg = page.getByRole("alertdialog");
  await expect(dlg).toContainText("Abandonner le hotfix ?");
  await expect(dlg).toContainText("Le chrono continue pendant que tu hésites. Abandonner, c'est un rollback de la prod, sans nouvel essai.");
  await expect(dlg.locator(".hf-rest")).toHaveText(/^reste 0[12]:\d\d$/);
  const before = await page.locator(".hf-clock").innerText();
  await page.clock.fastForward(5_000);
  await expect(page.locator(".hf-clock")).not.toHaveText(before);
  await dlg.getByRole("button", { name: "Continuer le fix" }).click();
  await expect(dlg).toHaveCount(0);
  await expect(page).toHaveURL(/#\/hotfix\/12$/);
  // le bouton retour du navigateur demande aussi confirmation
  await page.goBack();
  await expect(page.getByRole("alertdialog")).toBeVisible();
  await expect(page).toHaveURL(/#\/hotfix\/12$/);
  await page.getByRole("button", { name: "git revert" }).click();
  await expect(page.locator(".hf-pr.reverted")).toContainText("git revert · rollback de la prod");
  expect((await incident(page)).status).toBe("lost");
});

test("incident manqué à minuit : branche grise « incident manqué », ni victoire ni défaite", async ({ page }) => {
  await seedHotfix(page, { at: T0 + 60_000 });
  await page.goto("./#/");
  await expect(page.locator("button.gg-hotfix")).toBeVisible();
  await page.clock.setSystemTime(MIDNIGHT + 60_000);
  await page.reload();
  await expect(page.locator(".gitgraph")).toBeVisible();
  await expect(page.locator("button.gg-hotfix")).toHaveCount(0);
  await expect(page.locator(".gg-hf-missed").first()).toContainText("incident manqué");
  const s = await stored(page);
  expect(s.incidents.every((i: { status: string }) => i.status === "missed")).toBe(true);
  expect(s.patch).toBe(8);
  expect(endOfDay(DAY)).toBe(MIDNIGHT);
});

test("jetons de debug du hotfix : 1 au grade Alternant·e", async ({ page }) => {
  await seedHotfix(page);
  await page.goto("./#/");
  await startHotfix(page);
  await expect(page.locator(".stats .hc-tok strong")).toHaveText("◆");
});

test("animations réduites : le flash et le −5 s disparaissent après 1,5 s", async ({ page }) => {
  await seedHotfix(page, { prefs: { reducedMotion: true } });
  await page.goto("./#/");
  const inc = await startHotfix(page);
  await commitWord(page, inc, 0, wrong(inc.words[0]));
  await expect(page.locator(".hf-delta")).toBeVisible();
  await page.clock.fastForward(1_500);
  await expect(page.locator(".hf-delta")).toHaveCount(0);
  for (const i of [0, 1, 2, 3, 4]) await commitWord(page, inc, i);
  await expect(page.locator(".hf-flash")).toBeVisible();
  await page.clock.fastForward(1_500);
  await expect(page.locator(".hf-flash")).toHaveCount(0);
});

test("anneau de focus visible au clavier sur les boutons", async ({ page }) => {
  await seedHotfix(page);
  await page.goto("./#/");
  await page.locator("button.gg-hotfix").focus();
  await page.keyboard.press("Enter");
  const go = page.locator(".hf-card .hf-go");
  await expect(go).toBeFocused();
  const outline = await go.evaluate((el) => getComputedStyle(el));
  expect(outline.outlineStyle).toBe("solid");
  expect(outline.outlineWidth).toBe("2px");
  expect(outline.outlineColor).toBe("rgb(88, 166, 255)");
});

test("git reset --hard remet les compteurs d'incident à zéro", async ({ page }) => {
  await seedHotfix(page);
  await page.goto("./#/");
  await expect(page.locator("button.gg-hotfix")).toBeVisible();
  await page.goto("./#/reglages");
  await page.locator(".pf-reset").click();
  await page.locator(".pf-reset").click();
  const s = await stored(page);
  expect(s.count).toBe(0);
  expect(s.patch).toBe(0);
  expect(s.incidents).toEqual([]);
});

test("notifications d'incident : coupées par défaut, la permission n'est demandée qu'à l'activation", async ({ page }) => {
  await seedHotfix(page);
  await page.addInitScript(() => {
    const w = window as unknown as { __asked: number };
    w.__asked = 0;
    Object.defineProperty(Notification, "permission", { get: () => "default" });
    Notification.requestPermission = (() => {
      w.__asked++;
      return Promise.resolve("denied");
    }) as typeof Notification.requestPermission;
  });
  await page.goto("./#/reglages");
  const sw = page.getByRole("switch", { name: "Notifications d'incident" });
  await expect(sw).toHaveAttribute("aria-checked", "false");
  expect(await page.evaluate(() => (window as unknown as { __asked: number }).__asked)).toBe(0);
  await sw.click();
  await expect.poll(() => page.evaluate(() => (window as unknown as { __asked: number }).__asked)).toBe(1);
  // permission refusée : l'interrupteur revient sur non
  await expect(sw).toHaveAttribute("aria-checked", "false");
});

test("#443 le linter ne se paie qu'en jetons : sans jeton il est grisé, et le score ne bouge pas", async ({ page }) => {
  await seedHotfix(page);
  await page.goto("./#/");
  await expect(page.locator("button.gg-hotfix")).toBeVisible();
  // Incident du jour passé au niveau 2 : le niveau 1 n'a pas de linter
  await page.evaluate((key) => {
    const s = JSON.parse(localStorage.getItem(key)!);
    for (const i of s.incidents) i.level = 2;
    localStorage.setItem(key, JSON.stringify(s));
  }, KEY);
  await page.reload();
  const inc = await startHotfix(page);
  expect(inc.level).toBe(2);
  await selectWord(page, asGrid(inc), inc.words[0]);
  await page.keyboard.type(inc.words[0].answer[0]);
  await joker(page, "Linter"); // Alternant·e : un seul jeton
  await expect(page.locator(".hc-tok strong")).toHaveText("◇");
  await page.locator(".dbg-btn").click();
  const lint = page.locator(".dbg-item", { hasText: "Linter" });
  await expect(lint).toBeDisabled();
  await expect(lint).toContainText("◆1");
  await expect(page.locator(".hc-score strong")).toHaveAttribute("data-target", "0");
});
