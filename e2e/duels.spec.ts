import { expect, test } from "@playwright/test";
import { DUEL_OPEN, calls, createLink, finishGrid, playDuel } from "./duels-helpers";
import { fakeSupabase } from "./online-helpers";
import { grid } from "./classement-helpers";

// #349 Duels par lien : créer le lien, l'ouvrir, jouer contre le fantôme, liens qui n'ouvrent rien
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("merge-conflict:intro-seen", "1"));
});

test("« Défier un ami » crée le lien du run envoyé", async ({ page }) => {
  const { server } = await createLink(page);
  expect(calls(server, "create_duel")[0].body).toMatchObject({ p_client_id: expect.any(String) });
  expect(calls(server, "submit_run")).toHaveLength(1);
  expect((calls(server, "submit_run")[0].body as { p_client_id: string }).p_client_id).toBe((calls(server, "create_duel")[0].body as { p_client_id: string }).p_client_id);
});

test("le lien ouvre la bonne grille avec le fantôme : en-tête, deux pistes, compteurs", async ({ page }) => {
  const server = await playDuel(page);
  await expect(page.locator(".grid")).toBeVisible();
  expect(calls(server, "get_duel")[0].body).toEqual({ p_code: "K7Q2M" });
  await expect(page.locator(".duel-card")).toContainText("@rebase_queen te propose un duel · Review request");
  await expect(page.locator(".duel-sub")).toHaveText("Son run est figé. Même grille, à toi de jouer.");
  await expect(page.getByLabel(`Grille ${grid.title}`)).toBeVisible();
  const total = grid.words.length;
  await expect(page.locator(".lane.me .cnt")).toHaveText(`0/${total}`);
  await expect(page.locator(".lane.ghost .cnt")).toBeVisible();
});

test("jouer contre le fantôme : ta piste avance, le fantôme annonce le merge final, le duel est clos", async ({ page }) => {
  await page.clock.install();
  const server = await playDuel(page);
  await expect(page.locator(".grid")).toBeVisible();
  await page.clock.runFor(2_000);
  await expect(page.locator(".lane.ghost .cnt")).toHaveText(`0/${grid.words.length}`);
  await page.clock.runFor(9_000); // 0:11 : 3 mots du fantôme
  await expect(page.locator(".lane.ghost .cnt")).toHaveText(`3/${grid.words.length}`);
  await expect(page.locator(".ghostpop")).toHaveText("");
  await page.clock.runFor(10_000); // 0:21 : merge final du fantôme à 0:20
  await expect(page.locator(".ghostpop")).toHaveText("rebase_queen a trouvé le merge final (0:20)");
  await expect(page.locator(".ghostpop")).toHaveAttribute("aria-live", "polite");
  await expect(page.locator(".lane.ghost .mark")).toHaveClass(/on/);
  await page.clock.resume();
  const end = await finishGrid(page);
  await expect(page.locator(".lane.me .cnt")).toHaveText(`${grid.words.length}/${grid.words.length}`);
  expect(calls(server, "submit_run")).toHaveLength(1);
  expect(calls(server, "close_duel")[0].body).toMatchObject({ p_code: "K7Q2M" });
  const duel = end.locator(".duel-end");
  await expect(duel.locator(".dh")).toHaveText("diff --duel rebase_queen..toi");
  await expect(duel.locator(".verdict")).toContainText("Approved · victoire au score");
  await expect(end.getByRole("button", { name: "Défier un ami" })).toHaveCount(0); // un run de duel ne relance pas de lien
});

test("mouvement réduit : les pistes sautent sans transition", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await playDuel(page);
  await expect(page.locator(".lane.me .fill")).toHaveCSS("transition-duration", "0s");
});

for (const [status, text] of [
  ["unknown", /aucun duel/],
  ["expired", /a expiré.*rebase_queen/],
  ["closed", /déjà été joué/],
  ["own", /propre lien/],
] as const) {
  test(`lien ${status} : message clair et retour à l'accueil`, async ({ page }) => {
    await playDuel(page, { get: { status, owner: "rebase_queen#2222" } });
    await expect(page.locator(".duel-msg p[role=status]")).toContainText(text);
    await expect(page.locator(".grid")).toHaveCount(0);
    await page.getByRole("link", { name: "Accueil", exact: true }).click();
    await expect(page).toHaveURL(/#\/$/);
  });
}

test("grille changée depuis la création du duel : refusé", async ({ page }) => {
  await playDuel(page, { get: { ...DUEL_OPEN, version: 99 } });
  await expect(page.locator(".duel-msg p[role=status]")).toContainText("grille a changé");
});

test("serveur injoignable : message et « Réessayer »", async ({ page }) => {
  await page.addInitScript(() => ((window as unknown as { __MC_ONLINE__: boolean }).__MC_ONLINE__ = true));
  await page.route("https://*.supabase.co/**", (r) => r.fulfill({ status: 503, body: "" }));
  await page.goto("./#/pr/K7Q2M");
  await expect(page.locator(".duel-msg p[role=status]")).toContainText("serveur");
  await expect(page.getByRole("button", { name: "Réessayer" })).toBeVisible();
});

// #350 Écran de fin : diff, verdict, bilans, Revanche, Partager, onglet Duels
test("fin de duel : diff Score / Temps / Merge final avec + et −, écart, verdict, bilans", async ({ page }) => {
  const server = await playDuel(page);
  const end = await finishGrid(page);
  const duel = end.locator(".duel-end");
  const lines = duel.locator(".dl:not(.tot)");
  await expect(lines).toHaveCount(3);
  // fixtures : toi 2 480 / 1:10 / 0:15 contre rebase_queen 2 310 / 1:30 / 0:20 → tout en mieux
  await expect(lines.nth(0)).toContainText("Score");
  await expect(lines.nth(0)).toContainText("2\u202f310");
  await expect(lines.nth(0)).toContainText("2\u202f480");
  await expect(lines.nth(0).locator(".s")).toHaveText("+");
  await expect(lines.nth(1)).toContainText("1:30");
  await expect(lines.nth(1)).toContainText("1:10");
  await expect(lines.nth(1).locator(".s")).toHaveText("+");
  await expect(lines.nth(2)).toContainText("Merge final");
  await expect(lines.nth(2).locator(".s")).toHaveText("+");
  await expect(duel.locator(".dl.tot")).toContainText("Écart A − B");
  await expect(duel.locator(".dl.tot")).toContainText("+170");
  await expect(duel.locator(".verdict")).toHaveClass(/win/);
  await expect(duel.locator(".verdict")).toContainText("Approved · victoire au score");
  await expect(duel.locator(".duel-rec")).toContainText("Contre rebase_queen : 3 V – 1 D · écart +420");
  await expect(duel.locator(".duel-rec")).toContainText("Bilan des duels : 9 V · 4 D · écart +1\u202f840");
  expect(calls(server, "duel_summary")[0].body).toEqual({ p_code: "K7Q2M" });
  await expect(duel.getByRole("button", { name: "Revanche" })).toHaveClass(/primary/);
  await expect(duel.getByRole("button", { name: "Partager" })).toBeVisible();
});

test("défaite : − rouge, « Changes requested · défaite », écart négatif", async ({ page }) => {
  const lost = { status: "ok", diff: 400, winner: "owner", owner: "rebase_queen#2222", owner_score: 2310, owner_duration_ms: 90_000, owner_mystery_ms: 20_000, guest_score: 1910, guest_duration_ms: 120_000, guest_mystery_ms: null };
  await fakeSupabase(page, { runs: { duel: { get: DUEL_OPEN, close: lost } } });
  await page.goto("./#/pr/K7Q2M");
  const end = await finishGrid(page);
  const lines = end.locator(".duel-end .dl:not(.tot)");
  await expect(lines.nth(0).locator(".s")).toHaveText("\u2212");
  await expect(lines.nth(0)).toHaveClass(/del/);
  await expect(lines.nth(1).locator(".s")).toHaveText("\u2212");
  await expect(lines.nth(2)).toContainText("\u2014"); // merge final inconnu : pas de signe
  await expect(end.locator(".dl.tot")).toContainText("\u2212400");
  await expect(end.locator(".verdict")).toHaveClass(/lose/);
  await expect(end.locator(".verdict")).toContainText("Changes requested · défaite");
});

test("Revanche crée un nouveau lien depuis ton run du duel", async ({ page }) => {
  const server = await playDuel(page);
  const end = await finishGrid(page);
  await end.getByRole("button", { name: "Revanche" }).click();
  await expect(end.locator(".duel-rematch .duel-link")).toHaveAttribute("href", /#\/pr\/K7Q2M$/);
  const run = (calls(server, "submit_run")[0].body as { p_client_id: string }).p_client_id;
  expect(calls(server, "create_duel")[0].body).toEqual({ p_client_id: run });
});

test("mouvement réduit : diff et verdict apparaissent d'un coup", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await playDuel(page);
  const end = await finishGrid(page);
  await expect(end.locator(".verdict")).toHaveClass(/sh/);
  await expect(end.locator(".dl.tot")).toHaveClass(/sh/);
  await expect(end.locator(".dl:not(.tot)").first()).toHaveClass(/sh/);
});

test("onglet Duels : tous les duels (victoires puis écart), bilan, ligne du joueur", async ({ page }) => {
  const server = await fakeSupabase(page, { runs: { duel: {} } });
  await page.goto(`./#/${grid.theme}/${grid.level}`);
  const end = await finishGrid(page);
  await end.getByRole("button", { name: "Classement" }).click();
  const lb = page.locator("dialog.lb");
  await expect(lb.locator(".lb-tab")).toHaveText(["Grille", "Branche", "Général", "Duels"]);
  await lb.getByRole("tab", { name: "Duels" }).click();
  await expect(lb.getByRole("tab", { name: "Duels" })).toHaveAttribute("aria-selected", "true");
  await expect(lb.locator(".lb-chips")).toHaveCount(0);
  await lb.getByRole("button", { name: "Classement de tous les duels ›" }).click();
  await expect(lb.getByRole("heading", { name: "Classement des duels" })).toBeVisible();
  await expect(lb.locator(".lb-sub").first()).toContainText("Victoires, puis écart cumulé");
  const rows = lb.locator(".lb-log .lb-row");
  await expect(rows).toHaveCount(4);
  await expect(rows.nth(0)).toContainText("rebase_queen#2222");
  await expect(rows.nth(0)).toContainText("14 V · +3\u202f120");
  await expect(rows.nth(3)).toContainText("6 V · \u2212210");
  await expect(lb.locator(".lb-row.me")).toContainText("ghost#4821 (toi)");
  await expect(lb.locator(".lb-bil")).toContainText("9");
  await expect(lb.locator(".lb-bil")).toContainText("victoires");
  await expect(lb.locator(".lb-bil")).toContainText("défaites");
  await expect(lb.locator(".lb-bil")).toContainText("+1\u202f840");
  expect(calls(server, "duel_leaderboard")[0].body).toEqual({ p_limit: 50 });
  await lb.getByRole("button", { name: "Retour" }).click(); // retour à la liste des adversaires, pas à la fermeture
  await expect(lb.getByRole("button", { name: /kira#4242/ })).toBeVisible();
});

// #364 Adversaires : liste, détail, revanche
test("onglet Duels : adversaires les plus serrés d'abord, détail, revanche ouvre le lien de duel", async ({ page }) => {
  const server = await fakeSupabase(page, { runs: { duel: {} } });
  await page.goto(`./#/${grid.theme}/${grid.level}`);
  const end = await finishGrid(page);
  await end.getByRole("button", { name: "Classement" }).click();
  const lb = page.locator("dialog.lb");
  await lb.getByRole("tab", { name: "Duels" }).click();
  const rows = lb.locator(".lb-rv");
  await expect(rows).toHaveCount(3);
  // lin 1–2 (écart 1), kira 3–2 (écart 1, plus récent : hier), bob 2–0 (écart 2)
  await expect(rows.nth(0)).toHaveAttribute("aria-label", "kira#4242, 3 victoires, 2 défaites");
  await expect(rows.nth(1)).toHaveAttribute("aria-label", "lin#8800, 1 victoire, 2 défaites");
  await expect(rows.nth(1)).toContainText("revanche ?");
  await expect(rows.nth(0).locator(".lb-dots i")).toHaveText(["✓", "✗", "✓", "✓", "✗"]);
  expect(calls(server, "duel_opponents")).toHaveLength(1);
  await rows.nth(0).click();
  await expect(lb.getByRole("heading", { name: "Duels · kira#4242" })).toBeVisible();
  await expect(lb.locator(".lb-vs")).toContainText("toi");
  await expect(lb.locator(".lb-vs .n.w")).toHaveText("3");
  await expect(lb.locator(".lb-vs .n.l")).toHaveText("2");
  const lines = lb.locator(".lb-du");
  await expect(lines).toHaveCount(3);
  await expect(lines.nth(0)).toContainText("4\u202f100 vs 4\u202f380");
  await expect(lines.nth(0)).toContainText("hier");
  await expect(lines.nth(0).locator(".r")).toHaveAttribute("aria-label", "Défaite");
  await lb.getByRole("button", { name: "Revanche · Défier kira#4242" }).click();
  await expect(lb.locator(".duel-link, .lb-sub a")).toHaveAttribute("href", /#\/pr\/K7Q2M$/);
  expect(calls(server, "create_duel")).toHaveLength(1);
  await lb.getByRole("button", { name: "Retour" }).click();
  await expect(lb.locator(".lb-rv")).toHaveCount(3);
});

test("onglet Duels vide : invitation à défier un ami", async ({ page }) => {
  await fakeSupabase(page, { runs: { duel: { opponents: [], board: [], summary: { wins: 0, losses: 0, gap: 0, vs: null } } } });
  await page.goto(`./#/${grid.theme}/${grid.level}`);
  const end = await finishGrid(page);
  await end.getByRole("button", { name: "Classement" }).click();
  await page.locator("dialog.lb").getByRole("tab", { name: "Duels" }).click();
  await expect(page.locator("dialog.lb .lb-sub")).toContainText("Aucun duel joué");
  await expect(page.locator("dialog.lb").getByRole("button", { name: "Classement de tous les duels ›" })).toBeVisible();
});
