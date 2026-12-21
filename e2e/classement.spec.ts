import { expect, test } from "@playwright/test";
import { BOARD, fakeSupabase } from "./online-helpers";
import { RUN_KEYS, SCOPE_RUNS, grid, playToEnd } from "./classement-helpers";

// #347 Envoi des runs, classement d'une grille (git log --rank), historique (git reflog), file hors ligne
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("merge-conflict:intro-seen", "1"));
});

const submits = (server: Awaited<ReturnType<typeof fakeSupabase>>) => server.calls.filter((c) => c.path.endsWith("/submit_run"));
const queue = (page: import("@playwright/test").Page) => page.evaluate(() => JSON.parse(localStorage.getItem("merge-conflict:runs-queue:v1") ?? "[]") as { gridId: string }[]);

test("la partie finie envoie son run : score, durée, merge final, heure de chaque mot", async ({ page }) => {
  const server = await fakeSupabase(page, { runs: {} });
  const end = await playToEnd(page);
  await expect.poll(() => submits(server).length).toBe(1);
  const body = submits(server)[0].body as Record<string, unknown>;
  expect(Object.keys(body).sort()).toEqual([...RUN_KEYS].sort());
  expect(body).toMatchObject({ p_grid_id: grid.id, p_grid_version: 1, p_checks: 3 });
  expect(body.p_score as number).toBeGreaterThan(0);
  expect(body.p_duration_ms as number).toBeGreaterThan(0);
  expect(body.p_mystery_ms as number).toBeLessThanOrEqual(body.p_duration_ms as number);
  expect((body.p_word_times_ms as number[]).length).toBe(grid.words.length);
  expect(submits(server)[0].auth).toBe("Bearer jwt-1");
  await expect(end.getByRole("button", { name: "Classement" })).toBeVisible();
  expect(await queue(page)).toEqual([]); // envoyé : la file est vide
});

test("classement : lignes en commits, ligne du joueur en vert, #1 doré, trois métriques", async ({ page }) => {
  const server = await fakeSupabase(page, {
    runs: {
      board: {
        score: BOARD,
        time: [{ rank: 1, hash: "1f7a9c3", pseudo: "kernel_panic", tag: "5555", value: 125_000, is_me: false, total: 128 }],
        mystery: [{ rank: 1, hash: "b88c0e2", pseudo: "404_brain", tag: "6666", value: 44_000, is_me: false, total: 128 }],
      },
    },
  });
  const end = await playToEnd(page);
  await end.getByRole("button", { name: "Classement" }).click();
  const lb = page.locator("dialog.lb");
  await expect(lb.getByRole("heading", { name: "git log --rank" })).toBeVisible();
  await expect(lb.locator(".lb-sub").first()).toContainText("128 joueur·se·s · premier essai");
  const rows = lb.locator(".lb-log .lb-row");
  await expect(rows).toHaveCount(5); // 4 lignes + coupure « plus bas » avant la ligne du joueur
  await expect(rows.nth(0)).toContainText("#1");
  await expect(rows.nth(0)).toContainText("segfault#1111");
  await expect(rows.nth(0)).toContainText("2\u202f480");
  await expect(rows.nth(0)).toHaveClass(/p1/);
  await expect(lb.locator(".lb-row.gap")).toContainText("plus bas");
  await expect(lb.locator(".lb-row.me")).toContainText("ghost#4821 (toi)");
  expect(await server.calls.filter((c) => c.path.endsWith("grid_leaderboard")).at(-1)?.body).toMatchObject({ p_grid_id: grid.id, p_metric: "score" });

  // chips : aria-pressed, Temps (m:ss) puis Merge final
  const score = lb.getByRole("button", { name: "Score" }), time = lb.getByRole("button", { name: "Temps" }), mystery = lb.getByRole("button", { name: "Merge final" });
  await expect(score).toHaveAttribute("aria-pressed", "true");
  await time.click();
  await expect(time).toHaveAttribute("aria-pressed", "true");
  await expect(score).toHaveAttribute("aria-pressed", "false");
  await expect(lb.locator(".lb-row").first()).toContainText("kernel_panic#5555");
  await expect(lb.locator(".lb-row").first()).toContainText("2:05");
  await mystery.click();
  await expect(lb.locator(".lb-row").first()).toContainText("0:44");

  await lb.getByRole("button", { name: "Retour" }).click();
  await expect(lb).toHaveCount(0);
});

test("rebase : un premier essai qui double des joueurs affiche le toast, la ligne remonte", async ({ page }) => {
  await fakeSupabase(page, { runs: { submit: { reply: { attempt: 1, ranked: true, rank: 2, total: 9, beaten: 3, nearest: "null_ptr#3333" } }, board: { score: BOARD } } });
  const end = await playToEnd(page);
  const toast = page.getByRole("status").filter({ hasText: "rebase +3 ↑ tu doubles null_ptr" });
  await expect(toast).toBeVisible();
  await expect(toast).toHaveCount(0, { timeout: 5000 }); // ~2,4 s
  await end.getByRole("button", { name: "Classement" }).click();
  await expect(page.locator("dialog.lb .lb-row.me")).toBeVisible();
});

test("pas de toast quand le run n'est pas un premier essai classé", async ({ page }) => {
  const server = await fakeSupabase(page, { runs: { submit: { reply: { attempt: 2, ranked: false } } } });
  await playToEnd(page);
  await expect.poll(() => submits(server).length).toBe(1);
  await expect(page.getByText("rebase +")).toHaveCount(0);
});

test("mouvement réduit : le toast s'affiche sans glisser", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await fakeSupabase(page, { runs: { submit: { reply: { attempt: 1, ranked: true, rank: 1, total: 3, beaten: 2, nearest: "null_ptr#3333" } }, board: { score: BOARD } } });
  const end = await playToEnd(page);
  const toast = page.locator(".rebase-toast");
  await expect(toast).toBeVisible();
  expect(await toast.evaluate((el) => getComputedStyle(el).animationName)).toBe("lbfade");
  await end.getByRole("button", { name: "Classement" }).click();
  expect(await page.locator("dialog.lb .lb-row.me").evaluate((el) => el.getAnimations().length)).toBe(0);
});

test("historique : HEAD@{n}, étiquettes classé, record et duel, texte d'explication", async ({ page }) => {
  await fakeSupabase(page, {
    runs: {
      history: [
        { attempt: 4, score: 2610, duration_ms: 185_000, mystery_ms: 44_000, is_duel: false },
        { attempt: 3, score: 2480, duration_ms: 238_000, mystery_ms: 51_000, is_duel: true },
        { attempt: 2, score: 2120, duration_ms: 241_000, mystery_ms: 80_000, is_duel: false },
        { attempt: 1, score: 1870, duration_ms: 262_000, mystery_ms: null, is_duel: false },
      ],
    },
  });
  const end = await playToEnd(page);
  await end.getByRole("button", { name: "Classement" }).click();
  const lb = page.locator("dialog.lb");
  await lb.getByRole("button", { name: /Voir mon historique/ }).click();
  await expect(lb.getByRole("heading", { name: /git reflog · .* grille 1/ })).toBeVisible();
  await expect(lb.locator(".lb-sub").first()).toHaveText("Tous tes essais sont gardés. Le classement de la grille retient le premier, ton record reste visible ici.");
  const rows = lb.locator(".lb-log .lb-row");
  await expect(rows).toHaveCount(4);
  await expect(rows.nth(0)).toContainText("HEAD@{0} Essai 4");
  await expect(rows.nth(0).locator(".lb-tag")).toHaveText(["record"]);
  await expect(rows.nth(0)).toContainText("3:05 · merge final 0:44");
  await expect(rows.nth(0)).toContainText("2\u202f610");
  await expect(rows.nth(1)).toContainText("HEAD@{1} Duel");
  await expect(rows.nth(1).locator(".lb-tag")).toHaveText(["duel"]);
  await expect(rows.nth(3).locator(".lb-tag")).toHaveText(["classé"]);
  await expect(rows.nth(3)).toContainText("merge final —");
  await lb.getByRole("button", { name: /Voir le classement/ }).click();
  await expect(lb.getByRole("heading", { name: "git log --rank" })).toBeVisible();
});

test("hors ligne : le run reste en file, part au retour du réseau, une seule fois", async ({ page }) => {
  const server = await fakeSupabase(page, { runs: { submit: { status: 503 } } });
  const end = await playToEnd(page);
  await expect.poll(() => submits(server).length).toBeGreaterThanOrEqual(1);
  expect((await queue(page)).map((r) => r.gridId)).toEqual([grid.id]);
  // Le classement le dit : l'essai est en attente (et l'historique l'affiche numéroté, « en attente »)
  await end.getByRole("button", { name: "Classement" }).click();
  await page.locator("dialog.lb").getByRole("button", { name: /Voir mon historique/ }).click();
  await expect(page.locator("dialog.lb .lb-row").first()).toContainText("HEAD@{0} Essai 1");
  await expect(page.locator("dialog.lb .lb-tag.wait")).toHaveText("en attente");
  const first = (submits(server)[0].body as { p_client_id: string }).p_client_id;

  // Le réseau revient : la page est rechargée, le run part avec le même identifiant d'envoi
  await page.unroute("https://*.supabase.co/**");
  const back = await fakeSupabase(page, { runs: {} });
  await page.reload();
  await expect.poll(() => submits(back).length).toBe(1);
  expect((submits(back)[0].body as { p_client_id: string }).p_client_id).toBe(first);
  await expect.poll(() => queue(page)).toEqual([]);
  await page.reload();
  await page.waitForTimeout(300);
  expect(submits(back)).toHaveLength(1); // plus rien en file
});

test("un run refusé par une règle du serveur est abandonné, pas renvoyé en boucle", async ({ page }) => {
  const server = await fakeSupabase(page, { runs: { submit: { status: 400, body: JSON.stringify({ message: "score out of bounds" }) } } });
  await playToEnd(page);
  await expect.poll(() => submits(server).length).toBe(1);
  await expect.poll(() => queue(page)).toEqual([]);
});

test("données en ligne supprimées : aucun run n'est envoyé ni gardé", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("merge-conflict:online:v1", JSON.stringify({ deleted: true })));
  const server = await fakeSupabase(page, { runs: {} });
  const end = await playToEnd(page);
  await expect(end.getByRole("button", { name: "Classement" })).toHaveCount(0);
  await page.waitForTimeout(300);
  expect(submits(server)).toHaveLength(0);
  expect(await queue(page)).toEqual([]);
});

test("serveur indisponible : le classement le dit et propose de réessayer", async ({ page }) => {
  await fakeSupabase(page, { runs: { submit: { status: 503 } }, down: true });
  const end = await playToEnd(page);
  await end.getByRole("button", { name: "Classement" }).click();
  const lb = page.locator("dialog.lb");
  await expect(lb.getByRole("status")).toContainText("Classement indisponible");
  await expect(lb.getByRole("button", { name: "Réessayer" })).toBeVisible();
});

test("git reset --hard efface aussi la file d'envoi", async ({ page }) => {
  await fakeSupabase(page, { runs: { submit: { status: 503 } } });
  await playToEnd(page);
  await expect.poll(async () => (await queue(page)).length).toBe(1);
  await page.keyboard.press("Escape"); // ferme l'écran de fin
  await page.goto("./#/reglages");
  await page.getByRole("button", { name: "git reset --hard" }).click();
  await page.getByRole("button", { name: "Confirmer : tout effacer" }).click();
  await expect.poll(async () => (await queue(page)).length).toBe(0);
});

// #348 Classements Branche et Général
test("onglets Grille, Branche, Général : roles, sommes, ligne du joueur, métriques", async ({ page }) => {
  const server = await fakeSupabase(page, { runs: { ...SCOPE_RUNS, board: { score: BOARD } } });
  const end = await playToEnd(page);
  await end.getByRole("button", { name: "Classement" }).click();
  const lb = page.locator("dialog.lb");
  const tabs = lb.getByRole("tab");
  await expect(tabs).toHaveText(["Grille", "Branche", "Général", "Duels"]);
  await expect(lb.getByRole("tab", { name: "Grille" })).toHaveAttribute("aria-selected", "true");

  await lb.getByRole("tab", { name: "Branche" }).click();
  await expect(lb.getByRole("tab", { name: "Branche" })).toHaveAttribute("aria-selected", "true");
  await expect(lb.getByRole("tab", { name: "Grille" })).toHaveAttribute("aria-selected", "false");
  await expect(lb.locator(".lb-sub").first()).toContainText("Branche POO · 5 grilles · 412 joueur·se·s");
  await expect(lb.locator(".lb-row.p1")).toContainText("segfault#1111");
  await expect(lb.locator(".lb-row.p1")).toContainText("12\u202f015");
  await expect(lb.locator(".lb-row.me")).toContainText("ghost#4821 (toi)");
  expect(server.calls.filter((c) => c.path.endsWith("scope_leaderboard")).at(-1)?.body).toMatchObject({ p_branch: grid.theme, p_metric: "score" });

  await lb.getByRole("button", { name: "Temps" }).click(); // la métrique reste choisie en changeant d'onglet
  await expect(lb.locator(".lb-row").first()).toContainText("kernel_panic#5555");
  await expect(lb.locator(".lb-row").first()).toContainText("10:10");

  await lb.getByRole("button", { name: "Score" }).click();
  await lb.getByRole("tab", { name: "Général" }).click();
  await expect(lb.locator(".lb-sub").first()).toContainText("Toutes les branches · 1\u202f306 joueur·se·s");
  await expect(lb.locator(".lb-row").first()).toContainText("41\u202f200");
  expect(server.calls.filter((c) => c.path.endsWith("scope_leaderboard")).at(-1)?.body).toMatchObject({ p_branch: null });

  await lb.getByRole("tab", { name: "Grille" }).click();
  await expect(lb.locator(".lb-row").first()).toContainText("segfault#1111");
  await expect(lb.locator(".lb-row").first()).toContainText("2\u202f480");
});

test("onglets : flèches du clavier, onglet vide et serveur indisponible", async ({ page }) => {
  await fakeSupabase(page, { runs: { board: { score: BOARD }, scope: { branch: { score: [] } } } });
  const end = await playToEnd(page);
  await end.getByRole("button", { name: "Classement" }).click();
  const lb = page.locator("dialog.lb");
  await lb.getByRole("tab", { name: "Grille" }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(lb.getByRole("tab", { name: "Branche" })).toHaveAttribute("aria-selected", "true");
  await expect(lb.getByRole("tab", { name: "Branche" })).toBeFocused();
  await expect(lb.getByText("Personne n'est encore classé ici")).toBeVisible();
  await page.keyboard.press("ArrowLeft");
  await expect(lb.getByRole("tab", { name: "Grille" })).toHaveAttribute("aria-selected", "true");
});
